import { useMutation, UseMutationOptions } from '@tanstack/react-query';

import { rqhApi } from '@/utils';

import { ILipsyncVideo } from '@/types';

export type RenameLipsyncVideoDto = Pick<
  ILipsyncVideo,
  'lipsync_id' | 'lipsync_name'
>;

export const useRenameLipsyncVideoMutation = (
  options?: UseMutationOptions<void, Error, RenameLipsyncVideoDto>,
) =>
  useMutation<void, Error, RenameLipsyncVideoDto>({
    mutationFn: ({ lipsync_id, lipsync_name }: RenameLipsyncVideoDto) =>
      rqhApi.patch(`/v2/lipsync/${lipsync_id}/name`, {
        lipsync_name,
      }),
    // TODO: add cache invalidation
    ...options,
  });
