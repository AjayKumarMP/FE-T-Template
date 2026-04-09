'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

import { CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip } from '@/components/ui/chart';

import { formatYAxis } from '@/app/(portal)/usage/util';

import { TooltipLineComponent } from './TooltipLineComponent';
import { LineChartProps } from '../types';

export const LineChartComponent: React.FC<LineChartProps> = ({
  data,
  stroke,
  xAxisKey,
  yAxisKey,
  title,
}) => {
  return (
    <CardContent className="overflow-x-auto pl-0">
      <ChartContainer config={{}} className="h-62.5 min-w-307.5 md:min-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ left: yAxisKey ? 0 : 44, top: 5, right: 20 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={
                data && data?.length > 25
                  ? 'equidistantPreserveStart'
                  : 'preserveStartEnd'
              }
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              dataKey={yAxisKey}
              tickMargin={8}
              interval={0}
              tickFormatter={formatYAxis}
              hide={yAxisKey === '' || data?.length === 0}
            />

            <ChartTooltip
              content={<TooltipLineComponent title={title} />}
              cursor={true}
            />
            <Line
              dataKey={yAxisKey || 'value'}
              type="monotone"
              stroke={stroke}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </CardContent>
  );
};
