import { UTCDate } from '@date-fns/utc';
import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';
import { AxiosRequestConfig } from 'axios';
import {
  compareAsc,
  differenceInCalendarDays,
  format,
  formatDate,
  parseISO,
} from 'date-fns';
import { z } from 'zod';

import { ChartDataItem } from '@/app/(portal)/usage/types';
import { portalApi, schemaParse } from '@/utils';

const UsageMetricSchema = z.object({
  data: z.array(
    z.object({
      usage: z.array(
        z.object({
          quantity: z.number(),
          timeframe_end: z.string(),
          timeframe_start: z.string(),
        }),
      ),
      billable_metric: z.object({
        id: z.string(),
        name: z.string(),
      }),
    }),
  ),
});

const UsageMetricResponseSchema = z.object({
  data: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    }),
  ),
});

export type UsageMetricResponse = z.infer<typeof UsageMetricResponseSchema>;

export type UsageMetricGranularity = 'day' | 'cumulative';

export type UsageMetricItem = 'conversation' | 'video' | 'replica';

export interface UsageMetricParams {
  startDate: string;
  endDate: string;
  item: UsageMetricItem;
  granularity?: UsageMetricGranularity;
}

interface ParsedResponse {
  daily: ChartDataItem[];
  cumulative: ChartDataItem[];
}

const fetchUsageMetric = (
  params: UsageMetricParams,
  config: AxiosRequestConfig,
): Promise<ParsedResponse> => {
  return portalApi
    .get('/v2/billing/usage-metrics', {
      params: { ...params, granularity: 'day' },
      ...config,
    })
    .then(schemaParse(UsageMetricSchema))
    .then(resp => {
      let cumulativeTotal = 0;
      const dailyData: ChartDataItem[] = [];
      const cumulativeData: ChartDataItem[] = [];
      const usageData = resp?.data[0]?.usage || [];

      const endDate = new Date(params.endDate);
      endDate.setDate(endDate.getDate() - 1);
      const emptyArr = [
        { label: format(params.startDate, 'MMM dd'), value: 0 },
        { label: format(endDate, 'MMM dd'), value: 0 },
      ];

      const emptyResponse = {
        daily: emptyArr,
        cumulative: emptyArr,
      };

      if (usageData.length === 0) return emptyResponse;

      // When a customer's plan changes, the returned usage may not be sorted.
      // To address this, a custom sorting function has been added.
      if (params?.item === 'conversation') {
        const daysDifference = differenceInCalendarDays(
          parseISO(params.endDate),
          parseISO(params.startDate),
        );
        const firstUsageStart = usageData[0]?.timeframe_start?.slice(0, 10);
        const lastUsageStart = usageData[
          usageData.length - 1
        ]?.timeframe_start?.slice(0, 10);

        if (firstUsageStart === lastUsageStart) {
          // Sort usage array by timeframe_start
          usageData.sort((a, b) =>
            compareAsc(a.timeframe_start, b.timeframe_start),
          );
        }
        // when there are multiple plan changes for a customer,
        // need to handle multiple data point changes
        if (usageData.length > daysDifference) {
          let count = 0;
          for (let i = 0; i < usageData.length; i++) {
            const start = usageData[i].timeframe_start.slice(0, 10);
            const end = usageData[i].timeframe_end.slice(0, 10);
            if (start === end) {
              usageData[i + 1].quantity = parseFloat(
                (usageData[i + 1].quantity + usageData[i]?.quantity)?.toFixed(
                  1,
                ),
              );
              delete usageData[i];
              count++;
            }
            if (daysDifference + count === usageData.length) {
              break;
            }
          }
        }
      }

      usageData.forEach(usage => {
        cumulativeTotal = parseFloat(
          (cumulativeTotal + usage.quantity).toFixed(1),
        );

        const label = formatDate(new UTCDate(usage.timeframe_start), 'MMM dd');
        dailyData.push({ label: label, value: usage.quantity });

        cumulativeData.push({
          label: label,
          value: cumulativeTotal,
        });
      });

      if (cumulativeTotal === 0) {
        return emptyResponse;
      } else if (dailyData.length === 1) {
        const placeholder = { label: '', value: 0 };
        return {
          cumulative: [placeholder, ...cumulativeData, placeholder],
          daily: [placeholder, ...dailyData, placeholder],
        };
      }

      return { cumulative: cumulativeData, daily: dailyData };
    });
};

export interface UseTopReplicasOptions
  extends Omit<UseQueryOptions<ParsedResponse>, 'queryKey' | 'queryFn'> {
  enabled?: boolean;
}

export const useUsageMetrics = ({
  queryParams,
  options,
}: {
  queryParams: UsageMetricParams;
  options?: UseTopReplicasOptions;
}): UseQueryResult<ParsedResponse, Error> => {
  return useQuery<ParsedResponse>({
    queryKey: ['UsageMetric', queryParams],
    queryFn: ({ signal }) => fetchUsageMetric(queryParams, { signal }),
    refetchOnWindowFocus: false,
    ...options,
  });
};
