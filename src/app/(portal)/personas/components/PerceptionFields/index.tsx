import React from 'react';

import { useShallow } from 'zustand/react/shallow';

import { LabelWithPopover } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import { CodeEditorDialog } from '../CodeEditorDialog/CodeEditorDialog';
import {
  ComponentWithSetSelectedLayerProps,
  LayerHeader,
} from '../LayerHeader';
import {
  PerceptionData,
  usePersonaFormStore,
} from '../../hooks/usePersonaFormStore';

import { PERCEPTION_MODELS } from '@/types';

const placeholder1 = [
  'Is the user showing an ID card?',
  'Does the user appear distressed or uncomfortable?',
];

const placeholder2 = [
  {
    name: 'notify_if_id_shown',
    description: 'Notify the system when an ID card is detected',
  },
];

export const PerceptionFields: React.FC<ComponentWithSetSelectedLayerProps> = ({
  setSelectedLayer,
}) => {
  const [perception, setPerception] = usePersonaFormStore(
    useShallow(state => [state.perception, state.setPerception]),
  );
  const {
    perception_model,
    perception_tool_prompt,
    ambient_awareness_queries,
    perception_tools,
  } = perception || {};

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = event.target;

    setPerception({ [name]: value });
  };

  const handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>) => {
    const { name, value } = event.target;

    setPerception({ [name]: value.trim() });
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <LayerHeader
        setSelectedLayer={setSelectedLayer}
        title="Perception"
        subtitle="The perception model to use."
      />
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              The perception model to use. Options include <b>raven-0</b> for
              advanced multimodal perception or <b>basic</b> for simpler vision
              capabilities, and <b>off</b> to disable all perception.
            </p>
          }
        >
          Perception Model
        </LabelWithPopover>
        <Select
          value={perception_model}
          onValueChange={value =>
            setPerception({ perception_model: value as PERCEPTION_MODELS })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Perception Model" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={PERCEPTION_MODELS.RAVEN_0}>Raven 0</SelectItem>
            <SelectItem value={PERCEPTION_MODELS.BASIC}>Basic</SelectItem>
            <SelectItem value={PERCEPTION_MODELS.OFF}>Off</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              A prompt that details how and when to use the tools that are
              passed to the perception layer. This helps the replica understand
              the context of the perception tools and grounds it.
            </p>
          }
        >
          Perception Tool Prompt
        </LabelWithPopover>
        <Textarea
          placeholder="Enter perception tool prompt"
          value={perception_tool_prompt}
          name="perception_tool_prompt"
          onChange={handleChange}
          onBlur={handleBlur}
          rows={6}
          disabled={perception_model !== PERCEPTION_MODELS.RAVEN_0}
        />
      </div>
      <CodeEditorDialog
        disabled={perception_model !== PERCEPTION_MODELS.RAVEN_0}
        label="Ambient Awareness Queries"
        popover="Custom queries that Raven will continuously monitor for in the visual stream. These provide ambient context without requiring explicit prompting."
        dialogTitle="Ambient Awareness Queries"
        dialogSubtitle="Custom queries that Raven will continuously monitor for in the visual stream. These provide ambient context without requiring explicit prompting."
        placeholder={JSON.stringify(placeholder1, null, 2)}
        value={ambient_awareness_queries}
        onSave={value =>
          setPerception({
            ambient_awareness_queries:
              value as PerceptionData['ambient_awareness_queries'],
          })
        }
      />
      <CodeEditorDialog
        disabled={perception_model !== PERCEPTION_MODELS.RAVEN_0}
        label="Perception Tools"
        popover="Tools that can be triggered based on visual context, enabling automated actions in response to visual cues."
        dialogTitle="Perception Tools"
        dialogSubtitle="Tools that can be triggered based on visual context, enabling automated actions in response to visual cues."
        placeholder={JSON.stringify(placeholder2, null, 2)}
        value={perception_tools}
        onSave={value =>
          setPerception({
            perception_tools: value as PerceptionData['perception_tools'],
          })
        }
      />
    </div>
  );
};
