import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';
import { AxiosRequestConfig } from 'axios';
import { format } from 'date-fns';
import { z } from 'zod';

import { ConcurrentConversationItem } from '@/app/(portal)/usage/types';
import { portalApi, schemaParse } from '@/utils';

const ConcurrentConversationsSchema = z.object({
  data: z.object({
    granularity: z.string(),
    conversations: z.array(
      z.object({
        interval: z.string(),
        average: z.number(),
        max: z.number(),
      }),
    ),
  }),
});

export interface ConcurrentConversationsParams {
  startDate: string;
  endDate: string;
  interval: string;
}

export enum granularityType {
  Daily = 'daily',
  Weekly = 'weekly',
  Monthly = 'monthly',
}

export interface ConcurrentConversationResponse {
  granularity: granularityType;
  conversations: ConcurrentConversationItem[];
}

const fetchConcurrentConversations = (
  params: ConcurrentConversationsParams,
  config: AxiosRequestConfig,
): Promise<ConcurrentConversationResponse> => {
  return portalApi
    .get('/v2/analytics/concurrent-conversations', {
      params,
      ...config,
    })
    .then(schemaParse(ConcurrentConversationsSchema))

    .then(data => {
      const response = {
        granularity: data?.data?.granularity as granularityType,
        conversations: data?.data?.conversations,
      };

      if (response?.conversations.length === 0)
        response.conversations = [
          { interval: format(params.startDate, 'MMM dd'), max: 0, average: 0 },
          { interval: format(params.endDate, 'MMM dd'), max: 0, average: 0 },
        ];
      if (response.conversations.length === 1) {
        const placeholder = { interval: '', max: 0, average: 0 };
        response.conversations = [
          placeholder,
          ...response.conversations,
          placeholder,
        ];
      }
      return response;
    });
};

export interface UseConcurrentConversationsOptions
  extends Omit<
    UseQueryOptions<ConcurrentConversationResponse>,
    'queryKey' | 'queryFn'
  > {
  enabled?: boolean;
}

export const useConcurrentConversations = ({
  queryParams,
  options,
}: {
  queryParams: ConcurrentConversationsParams;
  options?: UseConcurrentConversationsOptions;
}): UseQueryResult<ConcurrentConversationResponse, Error> => {
  return useQuery<ConcurrentConversationResponse>({
    queryKey: ['concurrentConversations', queryParams],
    queryFn: ({ signal }) =>
      fetchConcurrentConversations(queryParams, { signal }),
    ...options,
  });
};
