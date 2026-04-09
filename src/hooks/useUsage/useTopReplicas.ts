import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';
import { AxiosRequestConfig } from 'axios';
import { z } from 'zod';

import { TopUsageDataItem } from '@/app/(portal)/usage/types';
import { portalApi, schemaParse } from '@/utils';

const TopUsageSchema = z.object({
  data: z.array(
    z.object({
      replica_uuid: z.string(),
      count: z.string(),
    }),
  ),
});

export type TopUsageResponse = z.infer<typeof TopUsageSchema>;

export type TopUsageType = 'conversation' | 'video';

export interface TopUsageParams {
  startDate: string;
  endDate: string;
  type: TopUsageType;
}

const emptyItem = {};
const targetLength = 10;

const fetchTopUsage = (
  params: TopUsageParams,
  config: AxiosRequestConfig,
): Promise<TopUsageDataItem[]> => {
  return portalApi
    .get('/v2/analytics/top-usage', {
      params,
      ...config,
    })
    .then(schemaParse(TopUsageSchema))
    .then(data => {
      if (data?.data?.length === 0) {
        return [{ replica_uuid: '', count: 0 }];
      }

      const initialArr = Array(targetLength).fill(emptyItem);
      initialArr.forEach((_, index) => {
        if (data?.data[index]) {
          initialArr[index] = {
            replica_uuid: data.data[index].replica_uuid,
            count: parseInt(data.data[index].count),
          };
        }
      });

      return initialArr;
    });
};

export interface UseTopReplicasOptions
  extends Omit<UseQueryOptions<TopUsageDataItem[]>, 'queryKey' | 'queryFn'> {
  enabled?: boolean;
}

export const useTopReplicas = ({
  queryParams,
  options,
}: {
  queryParams: TopUsageParams;
  options?: UseTopReplicasOptions;
}): UseQueryResult<TopUsageDataItem[], Error> => {
  return useQuery<TopUsageDataItem[]>({
    queryKey: ['topUsage', queryParams],
    queryFn: ({ signal }) => fetchTopUsage(queryParams, { signal }),
    ...options,
  });
};
