'use client';
import React from 'react';

import {
  Bar,
  BarChart as ReBarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

import { CardContent } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { ChartProps } from '../../types';
import { formatYAxis } from '../../util';

export const BarChart: React.FC<ChartProps> = React.memo(
  ({ data, xAxisKey, yAxisKey }) => {
    return (
      <CardContent className="overflow-x-auto pl-0">
        <ChartContainer
          config={{}}
          className="h-62.5 min-w-307.5 md:min-w-full"
        >
          <ResponsiveContainer width="100%">
            <ReBarChart
              data={data}
              margin={{ left: data?.length ? 0 : 24, top: 8 }}
            >
              <defs>
                <linearGradient id="gradient" x1="1" y1="-2" x2="0" y2="1">
                  <stop offset="-151.31%" stopColor="hsl(var(--ring))" />
                  <stop offset="109.31%" stopColor="hsl(var(--background))" />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey={xAxisKey}
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              {data && data?.length > 0 && (
                <YAxis
                  dataKey={yAxisKey}
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  interval={0}
                  tickFormatter={formatYAxis}
                />
              )}
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideLabel
                    nameKey={xAxisKey}
                    hideIndicator
                    className="px-3 py-2"
                  />
                }
              />
              <Bar
                className="cursor-pointer"
                dataKey={yAxisKey}
                fill="url(#gradient)"
                radius={[6, 6, 0, 0]}
                barSize={61}
              />
            </ReBarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    );
  },
);

BarChart.displayName = 'TopUsageBarChart';
