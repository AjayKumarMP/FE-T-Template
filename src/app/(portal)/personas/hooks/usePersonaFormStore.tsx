import type { z } from 'zod';
import { temporal } from 'zundo';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_REPLICA } from '@/app/(portal)/videos/create/constants';
import {
  LLMSchema,
  PerceptionSchema,
  STTSchema,
  TTSSchema,
} from '@/hooks/usePersonas/schemas';

import {
  IReplica,
  LLM_MODELS,
  PERCEPTION_MODELS,
  SENSITIVITIES,
  STT_ENGINES,
  TTS_ENGINES,
} from '@/types';

export type LLMData = z.infer<typeof LLMSchema> & {
  customName?: string;
};
export type TTSData = z.infer<typeof TTSSchema>;
export type STTData = z.infer<typeof STTSchema>;
export type PerceptionData = z.infer<typeof PerceptionSchema>;
interface BaseFormData {
  default_replica_id?: IReplica['replica_id'];
  system_prompt: string;
  persona_name?: string;
  context?: string;
}

export interface IPersonaFormStore extends BaseFormData {
  // Nested objects
  llm?: LLMData;
  tts?: TTSData;
  stt?: STTData;
  perception?: PerceptionData;

  // Methods
  set: (data: Partial<BaseFormData>) => void;
  // Nested object methods
  setLLM: (data: Partial<LLMData>) => void;
  setTTS: (data: Partial<TTSData>) => void;
  setSTT: (data: Partial<STTData>) => void;
  setPerception: (data: Partial<PerceptionData>) => void;

  // Reset methods
  resetLLM: () => void;
  resetTTS: () => void;
  resetSTT: () => void;
  resetPerception: () => void;
  resetAll: () => void;
}

export const defaultLLM = {
  model: LLM_MODELS.TAVUS_LLAMA,
  speculative_inference: true,
};

export const defaultTTS = {
  tts_engine: TTS_ENGINES.DEFAULT,
};

export const defaultSTT = {
  stt_engine: STT_ENGINES.TAVUS_ADVANCED,
  participant_pause_sensitivity: SENSITIVITIES.MEDIUM,
  participant_interrupt_sensitivity: SENSITIVITIES.MEDIUM,
  smart_turn_detection: true,
};

export const defaultPerception = {
  perception_model: PERCEPTION_MODELS.RAVEN_0,
};

const initialState: Omit<
  IPersonaFormStore,
  | 'set'
  | 'setLLM'
  | 'setTTS'
  | 'setSTT'
  | 'setPerception'
  | 'resetLLM'
  | 'resetTTS'
  | 'resetSTT'
  | 'resetPerception'
  | 'resetAll'
> = {
  default_replica_id: DEFAULT_REPLICA.replica_id,
  system_prompt: '',
  llm: defaultLLM,
  tts: defaultTTS,
  stt: defaultSTT,
  perception: defaultPerception,
};

export const usePersonaFormStore = create<IPersonaFormStore>()(
  persist(
    temporal(
      set => ({
        ...initialState,
        // Base form method
        set: data => set(data),
        // Nested object methods
        setLLM: data =>
          set(state => ({
            llm: state.llm ? { ...state.llm, ...data } : (data as LLMData),
          })),
        setTTS: data =>
          set(state => ({
            tts: state.tts ? { ...state.tts, ...data } : (data as TTSData),
          })),
        setSTT: data =>
          set(state => ({
            stt: state.stt ? { ...state.stt, ...data } : (data as STTData),
          })),
        setPerception: data =>
          set(state => ({
            perception: state.perception
              ? { ...state.perception, ...data }
              : (data as PerceptionData),
          })),
        // Reset methods
        resetLLM: () => set({ llm: undefined }),
        resetTTS: () => set({ tts: undefined }),
        resetSTT: () => set({ stt: undefined }),
        resetPerception: () => set({ perception: undefined }),
        resetAll: () => set(initialState),
      }),
      {
        limit: 10,
      },
    ),
    {
      name: 'persona-form-store',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
