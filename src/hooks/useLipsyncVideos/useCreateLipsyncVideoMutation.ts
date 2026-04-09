import {
  MutationFunction,
  useMutation,
  UseMutationOptions,
} from '@tanstack/react-query';
import { z } from 'zod';

import { rqhApi } from '@/utils';

import { ILipsyncVideo } from '@/types';

//
export const CreateLipsyncVideoSchema = z.object({
  original_video_url: z.string().url({
    message: 'Original video URL must be a valid URL',
  }),
  source_audio_url: z.string().url({
    message: 'Source audio URL must be a valid URL',
  }),
  lipsync_name: z.string().optional(),
  callback_url: z
    .string()
    .url({
      message: 'Callback URL must be a valid URL',
    })
    .optional(),
});
export type CreateLipsyncVideoSchema = z.infer<typeof CreateLipsyncVideoSchema>;

export type CreateLipsyncVideoDto = {
  original_video_url: CreateLipsyncVideoSchema['original_video_url'];
  source_audio_url: CreateLipsyncVideoSchema['source_audio_url'];
  lipsync_name?: CreateLipsyncVideoSchema['lipsync_name'];
  callback_url?: CreateLipsyncVideoSchema['callback_url'];
};

// TODO: Transform this into zod schema
export type CreateLipsyncVideoResponse = Pick<
  ILipsyncVideo,
  'lipsync_id' | 'lipsync_name' | 'status'
>;

const createLipsyncVideo: MutationFunction<
  CreateLipsyncVideoResponse,
  CreateLipsyncVideoDto
> = data => rqhApi.post('/v2/lipsync/', data);

export const useCreateLipsyncVideoMutation = (
  options?: UseMutationOptions<
    CreateLipsyncVideoResponse,
    Error,
    CreateLipsyncVideoDto
  >,
) =>
  useMutation<CreateLipsyncVideoResponse, Error, CreateLipsyncVideoDto>({
    mutationFn: createLipsyncVideo,
    // TODO: add cache invalidation
    ...options,
  });
