import React from 'react';

import { Card } from '@/components/ui/card';
import { Tabs, TabsContent } from '@/components/ui/tabs';

import { useUsageMetrics } from '@/hooks/useAnalytics';

import { AreaChartComponent } from '../AreaChartComponent';
import { HeaderComponent, useTimeRange } from '../HeaderComponent';
import { LineChartComponent } from '../LineChartComponent';
import { UsageWrapper } from '../UsageWrapper';
import { tabs } from '../../constants';

const title = 'Conversation Minutes';
const stroke = 'hsl(var(--primary))';

export const ConversationSessions = () => {
  const { timeRange, date, setTimeRange, handleSetDate, startDate, endDate } =
    useTimeRange(true);

  const { data, isLoading, isError } = useUsageMetrics({
    queryParams: {
      startDate: startDate,
      endDate: endDate,
      item: 'conversation',
    },
    options: { enabled: !!startDate && !!endDate },
  });

  return (
    <Tabs defaultValue={tabs[0].value}>
      <Card className="rounded-md bg-background">
        <HeaderComponent
          title={title}
          description="The number of conversation minutes generated over the selected period displayed in UTC."
          tabs={tabs}
          timeRange={timeRange}
          date={date}
          setTimeRange={setTimeRange}
          setDate={handleSetDate}
        />
        <UsageWrapper isLoading={isLoading} isError={isError} showORBLink>
          <TabsContent value={tabs[0].value}>
            <LineChartComponent
              data={data?.daily}
              stroke={stroke}
              title={title}
              xAxisKey="label"
              yAxisKey=""
            />
          </TabsContent>
          <TabsContent value={tabs[1].value}>
            <AreaChartComponent
              data={data?.cumulative}
              stroke={stroke}
              title={title}
              xAxisKey="label"
              yAxisKey="value"
            />
          </TabsContent>
        </UsageWrapper>
      </Card>
    </Tabs>
  );
};
