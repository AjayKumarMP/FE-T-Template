import React from 'react';

import { Card } from '@/components/ui/card';
import { Tabs, TabsContent } from '@/components/ui/tabs';

import { TopUsageType, useTopReplicas } from '@/hooks/useUsage';

import { BarChart } from './BarChart';
import { HeaderComponent, useTimeRange } from '../HeaderComponent';
import { UsageWrapper } from '../UsageWrapper';

const tabs = [
  { label: 'by video', value: 'video' },
  { label: 'by conversation', value: 'conversation' },
];

export const TopUsageBlock = () => {
  const { timeRange, date, setTimeRange, handleSetDate, startDate, endDate } =
    useTimeRange();
  const [selectedType, setSelectedType] = React.useState<TopUsageType>('video');

  const { data, isLoading, isError } = useTopReplicas({
    queryParams: {
      startDate: startDate,
      endDate: endDate,
      type: selectedType,
    },
    options: { enabled: !!startDate && !!endDate },
  });
  const handleTabChange = (value: string) => {
    setSelectedType(value as TopUsageType);
  };

  return (
    <Tabs defaultValue={selectedType} onValueChange={handleTabChange}>
      <Card className="rounded-md bg-background">
        <HeaderComponent
          title="Top Replicas"
          description="The most frequently used replicas over the selected period displayed in UTC."
          tabs={tabs}
          timeRange={timeRange}
          date={date}
          setTimeRange={setTimeRange}
          setDate={handleSetDate}
        />
        <UsageWrapper isLoading={isLoading} isError={isError}>
          <TabsContent value={tabs[0].value}>
            <BarChart data={data} xAxisKey="replica_uuid" yAxisKey="count" />
          </TabsContent>
          <TabsContent value={tabs[1].value}>
            <BarChart data={data} xAxisKey="replica_uuid" yAxisKey="count" />
          </TabsContent>
        </UsageWrapper>
      </Card>
    </Tabs>
  );
};
