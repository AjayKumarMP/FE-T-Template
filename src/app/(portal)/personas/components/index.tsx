'use client';

import React, { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import { ArrowRight, Layers, Loader2, User } from 'lucide-react';
import { z } from 'zod';
import { useShallow } from 'zustand/react/shallow';

import { useCases } from '@/components/ConversationalUseCases/constants';
import { LayoutWrapper } from '@/components/Layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label, LabelWithPopover } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';

import { ReplicaSelect } from '@/app/(portal)/components/ReplicaSelect';
import { useCreateConversationMutation } from '@/hooks';
import { useCreatePersonaMutation } from '@/hooks/usePersonas';
import { CreatePersonaSchema } from '@/hooks/usePersonas/schemas';
import { trackEvent } from '@/libs/analytics';
import { getErrorMessage, simpleObjectCompare } from '@/utils';

import { LayersInputs } from './LayersInputs';
import {
  defaultPerception,
  defaultSTT,
  defaultTTS,
  IPersonaFormStore,
  LLMData,
  PerceptionData,
  STTData,
  TTSData,
  usePersonaFormStore,
} from '../hooks/usePersonaFormStore';

import {
  IReplica,
  LLM_MODELS,
  PERCEPTION_MODELS,
  STT_ENGINES,
  TTS_ENGINES,
} from '@/types';

const cleanEmptyStrings = (obj: Record<string, unknown>) => {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) => value !== null && value !== undefined && value !== '',
    ),
  );
};

const prepareLLMData = (llm: LLMData | undefined) => {
  if (!llm) return {} as LLMData;
  const result = { ...llm };
  if (llm.model !== (LLM_MODELS.CUSTOM as string)) {
    delete result.base_url;
    delete result.api_key;
    delete result.customName;
  }
  if (llm.model === (LLM_MODELS.CUSTOM as string)) {
    result.model = (result.customName || '') as LLM_MODELS;
    delete result.customName;
  }
  return result;
};

const prepareTTSData = (tts: TTSData | undefined) => {
  if (!tts) return {};
  const result = { ...tts };
  if (result.tts_engine === TTS_ENGINES.DEFAULT) {
    delete result.tts_engine;
    delete result.voice_settings;
    delete result.playht_user_id;
    delete result.tts_emotion_control;
    delete result.tts_model_name;
    delete result.external_voice_id;
    delete result.api_key;
  }
  if (
    result.tts_engine === TTS_ENGINES.PLAYHT ||
    result.tts_engine === TTS_ENGINES.ELEVENLABS
  ) {
    delete result.tts_emotion_control;
  }
  if (result.tts_engine !== TTS_ENGINES.PLAYHT) {
    delete result.playht_user_id;
  }

  if (simpleObjectCompare(result, defaultTTS)) return {};
  return result;
};

const prepareSTTData = (stt: STTData | undefined) => {
  if (!stt) return {};
  const result = cleanEmptyStrings(stt);
  if (stt.stt_engine !== STT_ENGINES.TAVUS_ADVANCED) {
    delete result.hotwords;
  }
  if (simpleObjectCompare(result, defaultSTT)) return {};
  return result;
};

const preparePerceptionData = (perception: PerceptionData | undefined) => {
  if (!perception) return {};
  const result = cleanEmptyStrings(perception);
  if (result.perception_model !== PERCEPTION_MODELS.RAVEN_0) {
    delete result.perception_tool_prompt;
    delete result.ambient_awareness_queries;
    delete result.perception_tools;
  }
  if (simpleObjectCompare(result, defaultPerception)) return {};
  return result;
};

export const getCreatePersonaRequestBody = (
  state: IPersonaFormStore,
): CreatePersonaSchema => {
  const {
    default_replica_id,
    system_prompt,
    persona_name,
    context,
    tts,
    llm,
    stt,
    perception,
  } = state;

  const result: CreatePersonaSchema = {
    system_prompt: system_prompt,
  };

  const preparedLLM: LLMData = prepareLLMData(llm);
  const preparedTTS: TTSData = prepareTTSData(tts);
  const preparedSTT: STTData = prepareSTTData(stt);
  const preparedPerception: PerceptionData = preparePerceptionData(perception);

  const layers: CreatePersonaSchema['layers'] = {};

  if (Object.keys(preparedLLM).length > 0) {
    layers.llm = preparedLLM;
  }

  if (Object.keys(preparedTTS).length > 0) {
    layers.tts = preparedTTS;
  }

  if (Object.keys(preparedSTT).length > 0) {
    layers.stt = preparedSTT;
  }

  if (Object.keys(preparedPerception).length > 0) {
    layers.perception = preparedPerception;
  }

  if (Object.keys(layers).length > 0) {
    result.layers = layers;
  }

  if (state.persona_name) result.persona_name = persona_name;
  if (state.context) result.context = context as string;
  if (state.default_replica_id) result.default_replica_id = default_replica_id;

  return result;
};

const CreatePersonaReplicaSelect = () => {
  const defaultReplicaId = usePersonaFormStore(
    state => state.default_replica_id,
  );

  const onChange = (replicaId: IReplica['replica_id']) => {
    usePersonaFormStore.setState({ default_replica_id: replicaId });
  };

  return <ReplicaSelect value={defaultReplicaId} onChange={onChange} />;
};

const CreatePersonaInputs = () => {
  const [name, context, systemPrompt, set] = usePersonaFormStore(
    useShallow(state => [
      state.persona_name,
      state.context,
      state.system_prompt,

      state.set,
    ]),
  );

  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    set({ [name]: value });
  };

  const handleBlur = (
    event:
      | React.FocusEvent<HTMLInputElement>
      | React.FocusEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    set({ [name]: value.trim() });
  };

  return (
    <div className="flex h-full flex-col">
      <Label className="mb-1.5 mt-0.5 inline-block">Persona Role</Label>
      <Input
        className="mb-6"
        type="text"
        placeholder="Enter a name for your persona"
        name="persona_name"
        value={name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <LabelWithPopover
        popoverContent={
          <p>
            The system prompt is used to craft the replica&apos;s personality
            and how it will respond.
            <br />
            <br />
            Example:
            <br />
            Your role is to be a captivating storyteller influenced by classic
            literature. Focus on rich descriptions, dynamic characters, and
            compelling plots that evoke emotion and wonder.
          </p>
        }
      >
        System Prompt <span className="text-muted-foreground">(required)</span>
      </LabelWithPopover>
      <Textarea
        required
        className="mb-6 resize-none"
        placeholder="Enter System Prompt for your persona"
        value={systemPrompt}
        rows={10}
        name="system_prompt"
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <LabelWithPopover
        popoverContent={
          <p>
            The persona context is additional information that the replica is
            able to use in its responses.
            <br />
            <br />
            Example:
            <br />
            Don Quixote is a classic novel by Spanish author Miguel de
            Cervantes, first published in two parts in 1605 and 1615. The story
            follows Alonso Quixano, an elderly gentleman who becomes so enamored
            with chivalric romances that he loses his sanity, assumes the
            identity of a knight-errant named Don Quixote, and sets out on a
            series of comical and delusional adventures across Spain.
            Accompanied by his loyal squire Sancho Panza, Don Quixote&apos;s
            misadventures, including his famous tilting at windmills mistaken
            for giants, serve as a satirical critique of the romanticized
            chivalric literature of Cervantes&apos; time while exploring themes
            of reality, identity, and the nature of heroism.
          </p>
        }
      >
        Conversational Context
      </LabelWithPopover>
      <Textarea
        className="resize-none"
        rows={10}
        placeholder="Enter Context for your persona"
        value={context}
        name="context"
        onChange={handleChange}
        onBlur={handleBlur}
      />
    </div>
  );
};

const START_CONVERSATION_BUTTON_ID = 'startConversationButton';
export const CREATE_FORM_ID = 'createPersonaForm';

export const CreatePersonaForm = () => {
  const router = useRouter();
  // check for persona id in url
  const searchParams = useSearchParams();
  const personaId = searchParams?.get('persona_id');
  const set = usePersonaFormStore(state => state.set);
  const setPerception = usePersonaFormStore(state => state.setPerception);

  useEffect(() => {
    if (personaId) {
      const defaultPersona = useCases.find(uc => uc.persona_id === personaId);
      if (defaultPersona) {
        set({
          system_prompt: defaultPersona.system_prompt,
          context: defaultPersona.context,
          persona_name: defaultPersona.title,
          default_replica_id: defaultPersona.replica_id,
        });
        if (defaultPersona.ambient_awareness_questions) {
          setPerception({
            ambient_awareness_queries:
              defaultPersona.ambient_awareness_questions,
          });
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    mutateAsync: createConversation,
    isPending: isSubmittingConversation,
  } = useCreateConversationMutation({
    onError: error => {
      toast({
        variant: 'error',
        title: 'Error while creating conversation',
        description: getErrorMessage(error),
      });
    },
    onSuccess: () => {
      trackEvent('CONVERSATION_CREATED');
    },
  });
  const { mutateAsync: createPersona, isPending: isSubmitting } =
    useCreatePersonaMutation({
      onError: error => {
        toast({
          variant: 'error',
          title: 'Error while creating persona',
          description: getErrorMessage(error),
        });
      },
      onSuccess: () => {
        const state = usePersonaFormStore.getState();
        trackEvent('PERSONA_CREATED', {
          llm_engine: state.llm?.model,
          tts_engine: state.tts?.tts_engine,
        });
        toast({
          variant: 'success',
          title: 'Persona created 🚀',
        });
      },
    });

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

    const state = usePersonaFormStore.getState();
    const body = getCreatePersonaRequestBody(state);

    try {
      validateBody();

      toast({
        variant: 'progress',
        title: 'Processing persona creation request',
      });

      const persona = await createPersona(body);

      // EVENT NOT DEFINED FOR CREATE PERSONA AND START CONVERSATION
      if (!event) {
        const conversation = await createConversation({
          persona_id: persona.persona_id,
        });
        router.push(`/conversations/room?url=${conversation.conversation_url}`);
      } else {
        router.push('/personas?persona_id=' + persona.persona_id);
      }

      usePersonaFormStore.setState({
        persona_name: '',
        context: '',
        system_prompt: '',
      });
    } catch (e) {
      console.error(e);
    }

    function validateBody() {
      try {
        CreatePersonaSchema.parse(body);
      } catch (_error) {
        const { issues } = _error as z.ZodError<CreatePersonaSchema>;
        const message = (
          <p className="flex flex-col gap-1">
            {issues.map(issue => {
              return <span key={issue.message}>{issue.message}</span>;
            })}
          </p>
        );

        toast({
          variant: 'error',
          title: 'Error',
          description: message,
        });

        throw new Error('Invalid form data');
      }
    }
  };

  const isGenerating = isSubmitting || isSubmittingConversation;

  return (
    <>
      <LayoutWrapper
        wrapperClassName="flex-1 overflow-y-auto p-4 !pb-32 md:!pb-18 md:p-0 sm:p-0 xl:p-0 flex flex-col"
        className="flex h-full flex-1 flex-col"
      >
        <form
          id={CREATE_FORM_ID}
          onSubmit={handleSubmit}
          className="grid size-full flex-1 grid-cols-1 md:grid-cols-2"
        >
          <Tabs defaultValue="persona" className="md:hidden">
            <div className="px-4 pb-2 pt-4">
              <TabsList>
                <TabsTrigger value="persona">
                  <User className="mr-1.5 size-4" /> Persona
                </TabsTrigger>
                <TabsTrigger value="layers">
                  <Layers className="mr-1.5 size-4" /> Layers
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="persona" className="mt-0">
              <div className="p-4">
                <div className="mb-6 w-fit rounded-sm bg-accent px-2 py-0.5 text-sm font-medium text-muted-foreground">
                  Persona
                </div>
                <div className="flex h-full flex-col gap-6">
                  <CreatePersonaReplicaSelect />
                  <CreatePersonaInputs />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="layers" className="mt-0">
              <div className="p-4">
                <div className="mb-6 w-fit rounded-sm bg-accent px-2 py-0.5 text-sm font-medium text-muted-foreground">
                  Layers
                </div>
                <LayersInputs />
              </div>
            </TabsContent>
          </Tabs>

          <div className="hidden border-r p-6 pr-8 md:block">
            <div className="mb-6 w-fit rounded-sm bg-accent px-2 py-0.5 text-sm font-medium text-muted-foreground">
              Persona
            </div>
            <div className="flex h-full flex-col gap-6">
              <CreatePersonaReplicaSelect />
              <CreatePersonaInputs />
            </div>
          </div>
          <div className="hidden p-6 pl-8 md:block">
            <div className="mb-6 w-fit rounded-sm bg-accent px-2 py-0.5 text-sm font-medium text-muted-foreground">
              Layers
            </div>
            <LayersInputs />
          </div>
        </form>
      </LayoutWrapper>
      <footer className="fixed inset-x-0 bottom-0 border-t bg-background p-4 sm:left-18 md:px-6">
        <div className="flex flex-wrap items-end justify-end gap-4 lg:flex-nowrap">
          <Button
            variant="outline"
            id={START_CONVERSATION_BUTTON_ID}
            onClick={() => handleSubmit()}
            disabled={isGenerating}
            className="w-full text-pretty md:w-fit"
          >
            Create and Start Conversation
            {isGenerating && <Loader2 className="size-4 animate-spin" />}
          </Button>
          <Button
            type="submit"
            disabled={isGenerating}
            form={CREATE_FORM_ID}
            className="w-full md:w-fit"
          >
            Create Persona
            <span className="size-4">
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ArrowRight size={16} />
              )}
            </span>
          </Button>
        </div>
      </footer>
    </>
  );
};
