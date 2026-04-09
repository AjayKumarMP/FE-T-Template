import { DateRange } from 'react-day-picker';

import { TimeRange } from './components/HeaderComponent';

export interface ChartDataItem {
  label: string;
  value: number;
}

export interface TopUsageDataItem {
  replica_uuid: string;
  count: number;
}

export interface UsageMetricsDataItem {
  label: string;
  value: string;
}

export interface ConcurrentConversationItem {
  interval: string;
  average: number;
  max: number;
}
export interface MultilineDataItem {
  label: string;
  max: number;
  limit: number;
}
export interface HeaderProps {
  title: string;
  description: string;
  timeRange: TimeRange;
  date: DateRange | undefined;
  tabs?: {
    label: string;
    value: string;
  }[];
  setTimeRange: (timeRange: TimeRange) => void;
  setDate: (date: DateRange | undefined) => void;
}
export interface ChartProps {
  data:
    | ChartDataItem[]
    | MultilineDataItem[]
    | TopUsageDataItem[]
    | UsageMetricsDataItem[]
    | ConcurrentConversationItem[]
    | undefined;
  xAxisKey: string;
  yAxisKey: string;
}

export interface LineChartProps extends ChartProps {
  stroke: string;
  title: string;
}

export interface MultilineChartProps extends ChartProps {
  limitLineStroke: string;
  limit: number;
  format: string;
}
