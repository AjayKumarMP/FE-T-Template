'use client';

import { useMemo } from 'react';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
} from 'recharts';

import { CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip } from '@/components/ui/chart';

import { TooltipLineComponent } from './TooltipLineComponent';
import { LineChartProps } from '../types';

const getGradientId = (stroke: string) =>
  `fillDesktop-${stroke.replaceAll(/[(),]/g, '')}`;

export const AreaChartComponent: React.FC<LineChartProps> = ({
  data,
  stroke,
  xAxisKey,
  yAxisKey,
  title,
}) => {
  const gradientId = useMemo(() => getGradientId(stroke), [stroke]);

  return (
    <CardContent className="overflow-x-auto">
      <ChartContainer config={{}} className="h-62.5 min-w-307.5 md:min-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{ left: 16, top: 5, right: 16 }}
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
              allowDataOverflow
              padding={{ left: 4, right: 4 }}
            />
            <ChartTooltip
              content={<TooltipLineComponent title={title} />}
              cursor={false}
            />

            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={stroke} stopOpacity={0.8} />
                <stop offset="95%" stopColor={stroke} stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area
              dataKey={yAxisKey}
              type="monotone"
              fill={`url(#${gradientId})`}
              fillOpacity={0.4}
              stroke={stroke}
              stackId="a"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </CardContent>
  );
};
