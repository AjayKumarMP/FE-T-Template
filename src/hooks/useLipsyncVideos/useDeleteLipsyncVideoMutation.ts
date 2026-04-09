import { useMutation, UseMutationOptions } from '@tanstack/react-query';

import { queryClient } from '@/libs';
import { rqhApi } from '@/utils';

import { ILipsyncVideo } from '@/types';

export const useDeleteLipsyncVideoMutation = ({
  onSuccess,
  ...options
}: UseMutationOptions<void, Error, ILipsyncVideo['lipsync_id']> = {}) =>
  useMutation<void, Error, ILipsyncVideo['lipsync_id']>({
    mutationFn: (id: ILipsyncVideo['lipsync_id']) =>
      rqhApi.delete(`/v2/lipsync/${id}`),
    onSuccess: (...data) => {
      onSuccess?.(...data);
      void queryClient.invalidateQueries({ queryKey: ['lipsync'] });
    },
    // TODO: add cache invalidation
    ...options,
  });
