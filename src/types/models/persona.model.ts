import { z } from 'zod';

export enum PersonaType {
  STUDIO = 'system',
  PERSONAL = 'user',
}

export enum SENSITIVITIES {
  SUPERLOW = 'superlow',
  VERYLOW = 'verylow',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum STT_ENGINES {
  TAVUS_TURBO = 'tavus-turbo',
  TAVUS_ADVANCED = 'tavus-advanced',
}

export enum PERCEPTION_MODELS {
  RAVEN_0 = 'raven-0',
  BASIC = 'basic',
  OFF = 'off',
}

export enum TTS_ENGINES {
  ELEVENLABS = 'elevenlabs',
  PLAYHT = 'playht',
  CARTESIA = 'cartesia',
  DEFAULT = 'default',
}

export enum LLM_MODELS {
  TAVUS_LLAMA = 'tavus-llama',
  TAVUS_GPT_4O = 'tavus-gpt-4o',
  TAVUS_GPT_4O_MINI = 'tavus-gpt-4o-mini',
  CUSTOM = 'custom',
}

export const IPersona = z.object({
  persona_id: z.string(),
  persona_name: z.string(),
  default_replica_id: z.string().nullish(),
  context: z.string().nullish(),
  system_prompt: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  persona_type: z.nativeEnum(PersonaType).nullish().default(PersonaType.STUDIO),
});
export type IPersona = z.infer<typeof IPersona>;
