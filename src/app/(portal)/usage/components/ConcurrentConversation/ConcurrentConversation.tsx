import React from 'react';

import { Card } from '@/components/ui/card';

import { useUserQuotasQuery } from '@/hooks/useBilling';
import { useConcurrentConversations } from '@/hooks/useUsage';

import { HeaderComponent, useTimeRange } from '../HeaderComponent';
import { MultilineChartComponent } from '../MultilineChartComponent';
import { UsageWrapper } from '../UsageWrapper';
import { ConcurrentConversationsLabel } from '../../constants';
import { timeFormatter } from '../../util';

export const ConcurrentConversation = () => {
  const { timeRange, date, setTimeRange, handleSetDate, startDate, endDate } =
    useTimeRange();
  const { data: quotas } = useUserQuotasQuery({
    refetchInterval: false,
  });
  const limitConcurrent =
    quotas?.concurrent_conversations_limit?.planLimit || 0;
  const { data, isLoading, isError } = useConcurrentConversations({
    queryParams: {
      startDate: startDate,
      endDate: endDate,
      interval: timeRange,
    },
    options: { enabled: !!startDate && !!endDate },
  });

  const format = timeFormatter(data?.granularity);

  return (
    <Card className="rounded-md bg-background">
      <HeaderComponent
        title={ConcurrentConversationsLabel}
        description="The number of concurrent conversations generated over the selected period displayed in UTC."
        timeRange={timeRange}
        date={date}
        setTimeRange={setTimeRange}
        setDate={handleSetDate}
      />
      <UsageWrapper isLoading={isLoading} isError={isError}>
        <MultilineChartComponent
          limit={limitConcurrent}
          data={data?.conversations}
          format={format}
          xAxisKey="interval"
          yAxisKey="max"
          limitLineStroke="hsl(var(--primary))"
        />
      </UsageWrapper>
    </Card>
  );
};
