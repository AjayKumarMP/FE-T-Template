'use client';

import { UTCDate } from '@date-fns/utc';
import { formatDate } from 'date-fns';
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

import { MultiLineTooltipComponent } from './MultiLineTooltipComponent';
import { MultilineChartProps } from '../types';
import { formatYAxis } from '../util';

interface CustomCursorProps {
  points?: { x: number; y: number }[];
  width?: number;
  height?: number;
  top?: number;
  left?: number;
}

export const MultilineCursor: React.FC<CustomCursorProps> = props => {
  const { points, width = 0, height = 0, top = 0, left = 0 } = props;
  if (points && points.length > 0) {
    const { x, y } = points[0];
    return (
      <g>
        <line
          x1={x}
          y1={top}
          x2={x}
          y2={top + height}
          stroke="hsl(var(--border))"
          strokeWidth={1}
          style={{ cursor: 'pointer' }}
        />
        <line
          x1={left}
          y1={y}
          x2={left + width}
          y2={y}
          stroke="hsl(var(--destructive)"
          strokeDasharray={5}
          enableBackground={0}
        />
        <circle
          cx={x}
          cy={y}
          r={4}
          fill="hsl(var(--destructive)"
          style={{ cursor: 'pointer' }}
        />
      </g>
    );
  }
  return null;
};

export const MultilineChartComponent: React.FC<MultilineChartProps> = ({
  data,
  limitLineStroke,
  xAxisKey,
  yAxisKey,
  limit,
  format,
}) => {
  return (
    <CardContent className="overflow-x-auto pl-0">
      <ChartContainer config={{}} className="h-62.5 min-w-307.5 md:min-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 0, top: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value: string) => {
                return value ? formatDate(new UTCDate(value), format) : '';
              }}
              padding={{ right: 4 }}
              interval={
                data && data?.length > 25
                  ? 'equidistantPreserveStart'
                  : 'preserveStartEnd'
              }
            />
            {data && data?.length > 0 && (
              <>
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  dataKey={yAxisKey}
                  tickMargin={10}
                  interval={0}
                  domain={[0, limit]}
                  tickFormatter={formatYAxis}
                />

                <ChartTooltip
                  content={
                    <MultiLineTooltipComponent
                      limit={limit}
                      dateFormat={format}
                    />
                  }
                  cursor={<MultilineCursor />}
                />
              </>
            )}
            <Line
              dataKey={'average'}
              type="monotone"
              stroke={'hsl(var(--foreground))'}
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey={yAxisKey}
              type="monotone"
              stroke={limitLineStroke}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </CardContent>
  );
};
