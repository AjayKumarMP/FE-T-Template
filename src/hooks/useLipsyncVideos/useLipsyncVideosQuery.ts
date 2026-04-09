import { Query, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { queryClient } from '@/libs';
import { rqhApi, schemaParse } from '@/utils';

import { ILipsyncVideo, LipsyncVideoStatus, UseQueryConfig } from '@/types';

export const ILipsyncVideosResponse = z.object({
  data: z.array(ILipsyncVideo),
  total_count: z.number(),
});
export type ILipsyncVideosResponse = z.infer<typeof ILipsyncVideosResponse>;

type UseLipsyncVideosQueryParams = UseQueryConfig<ILipsyncVideosResponse>;

export const useLipsyncVideosQueryRefetchInterval = (
  query: Query<ILipsyncVideosResponse>,
) => {
  if (
    query.state.data?.data?.some(
      ({ status }) => status === LipsyncVideoStatus.GENERATING,
    )
  ) {
    return 10 * 1000;
  }

  return 5 * 60 * 1000;
};

export const useLipsyncVideoQueryRefetchInterval = (
  query: Query<ILipsyncVideo>,
) => {
  const status = query.state.data?.status;
  if (status === LipsyncVideoStatus.GENERATING) {
    return 10 * 1000;
  }

  return 5 * 60 * 1000;
};

export const useLipsyncVideosQuery = ({
  queryKey,
  queryParams,
  ...config
}: UseLipsyncVideosQueryParams = {}) =>
  useQuery<ILipsyncVideosResponse>({
    queryKey: queryKey || ['lipsync', queryParams],
    queryFn: ({ signal }) =>
      rqhApi
        .get('/v2/lipsync', { params: queryParams, signal })
        .then(schemaParse(ILipsyncVideosResponse)),
    // .then(data => {
    //   data.data.forEach(lipsync => {
    //     queryClient.setQueryData(['lipsync', lipsync.lipsync_id], lipsync);
    //   });
    //   return data;
    // }),
    ...config,
  });

export const prefetchLipsyncVideos = () => {
  return queryClient.prefetchQuery({
    queryKey: [
      'lipsync',
      {
        page: 0,
        limit: 10,
        filter_out_status: [
          LipsyncVideoStatus.GENERATING,
          LipsyncVideoStatus.DELETED,
        ].join(','),
      },
    ],
    retry: 0,
    queryFn: () =>
      rqhApi
        .get('/v2/lipsync', {
          params: {
            page: 0,
            limit: 10,
            filter_out_status: [
              LipsyncVideoStatus.GENERATING,
              LipsyncVideoStatus.DELETED,
            ].join(','),
          },
        })
        .then(schemaParse(ILipsyncVideosResponse))
        .then(data => {
          data.data.forEach(lipsync => {
            queryClient.setQueryData(['lipsync', lipsync.lipsync_id], lipsync);
          });
          return data;
        }),
  });
};
