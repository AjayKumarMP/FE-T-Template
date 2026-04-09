import { useQuery } from '@tanstack/react-query';

import { rqhApi, schemaParse } from '@/utils';

import { ILipsyncVideo, UseQueryConfig } from '@/types';

export const useLipsyncVideoQuery = (
  id?: ILipsyncVideo['lipsync_id'],
  config?: UseQueryConfig<ILipsyncVideo>,
) =>
  useQuery<ILipsyncVideo, Error>({
    queryKey: ['lipsync', id],
    queryFn: ({ signal }) =>
      rqhApi
        .get(`/v2/lipsync/${id}`, { signal })
        .then(schemaParse(ILipsyncVideo)),
    enabled: !!id,
    ...config,
  });
