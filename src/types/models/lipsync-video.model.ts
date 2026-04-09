import { z } from 'zod';

export enum LipsyncVideoStatus {
  ERROR = 'error',
  READY = 'completed',
  GENERATING = 'started',
  DELETED = 'deleted',
}

export const ILipsyncVideo = z.object({
  lipsync_id: z.string(),
  lipsync_name: z.string().nullish(),
  status: z.nativeEnum(LipsyncVideoStatus),
  video_url: z.string().url().nullish().optional(),
  callback_url: z.string().url().nullish().optional(),
  error_details: z.string().nullish().optional(),
  created_at: z.string(),
});

export type ILipsyncVideo = z.infer<typeof ILipsyncVideo>;
