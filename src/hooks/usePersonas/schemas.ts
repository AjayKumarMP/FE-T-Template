import { z } from 'zod';

import {
  LLM_MODELS,
  PERCEPTION_MODELS,
  SENSITIVITIES,
  STT_ENGINES,
  TTS_ENGINES,
} from '@/types';

// PerceptionSchema
const PerceptionSchema = z.object({
  perception_model: z.nativeEnum(PERCEPTION_MODELS).optional(),
  ambient_awareness_queries: z.array(z.string()).optional(),
  perception_tool_prompt: z.string().optional(),
  perception_tools: z.array(z.record(z.any())).optional(),
});

const baseLLMs = [
  LLM_MODELS.TAVUS_LLAMA,
  LLM_MODELS.TAVUS_GPT_4O,
  LLM_MODELS.TAVUS_GPT_4O_MINI,
];
// LLMSchema
const LLMSchema = z
  .object({
    model: z.string().min(1, {
      message: 'LLM Model name is required',
    }),
    base_url: z.string().optional(),
    api_key: z.string().optional(),
    tools: z.array(z.record(z.any())).optional(),
    speculative_inference: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (!baseLLMs.includes(data.model as LLM_MODELS)) {
      if (!data.base_url || !data.api_key) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            'Please ensure both Base URL and API Key are included in order to use a custom LLM.',
          path: ['base_url', 'api_key'],
        });
      }
    }
  });

const requiredTTSFields = [
  TTS_ENGINES.CARTESIA,
  TTS_ENGINES.ELEVENLABS,
  TTS_ENGINES.PLAYHT,
];

// TTSSchema
const TTSSchema = z
  .object({
    external_voice_id: z.string().optional(),
    tts_engine: z.nativeEnum(TTS_ENGINES).optional(),
    voice_settings: z.record(z.any()).optional(),
    api_key: z.string().min(1).optional(),
    playht_user_id: z.string().optional(),
    tts_emotion_control: z.boolean().optional(),
    tts_model_name: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.tts_engine === TTS_ENGINES.PLAYHT) {
      if (!data.playht_user_id) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            'Please ensure playht_user_id is provided if using playht tts.',
          path: ['playht_user_id'],
        });
      }
    }
    if (requiredTTSFields.includes(data.tts_engine as TTS_ENGINES)) {
      if (!data.external_voice_id) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please ensure TTS external_voice_id is provided.',
          path: ['external_voice_id'],
        });
      }
      if (!data.api_key) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please ensure TTS api_key is provided.',
          path: ['api_key'],
        });
      }
    }
  });

// STTSchema
const STTSchema = z.object({
  stt_engine: z.nativeEnum(STT_ENGINES).optional(),
  participant_pause_sensitivity: z.nativeEnum(SENSITIVITIES).optional(),
  participant_interrupt_sensitivity: z.nativeEnum(SENSITIVITIES).optional(),
  smart_turn_detection: z.boolean().optional(),
  hotwords: z.string().optional(),
});

// LayersSchema
const LayersSchema = z.object({
  llm: LLMSchema.optional(),
  tts: TTSSchema.optional(),
  stt: STTSchema.optional(),
  perception: PerceptionSchema.optional(),
});

const CreatePersonaSchema = z.object({
  default_replica_id: z.string().optional(),
  system_prompt: z.string().min(1, {
    message: 'System prompt must be at least 1 character',
  }),
  persona_name: z
    .string()
    .max(255, {
      message: 'Persona role must be less than 255 characters',
    })
    .optional(),
  context: z.string().optional(),
  layers: LayersSchema.optional(),
});

export type CreatePersonaSchema = z.infer<typeof CreatePersonaSchema>;
export {
  PerceptionSchema,
  LLMSchema,
  TTSSchema,
  STTSchema,
  LayersSchema,
  CreatePersonaSchema,
};
