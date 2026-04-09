'use client';

import { UTCDate } from '@date-fns/utc';
import { formatDate } from 'date-fns';
import { TooltipProps } from 'recharts';

interface CustomTooltipProps extends TooltipProps<number, string> {
  label?: string;
  limit?: number;
  dateFormat: string;
}

export const MultiLineTooltipComponent: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  dateFormat,
  label = '',
  limit = 0,
}) => {
  if (active && payload?.length) {
    const count = payload.find(p => p.dataKey === 'max')?.value;
    const avg = payload.find(p => p.dataKey === 'average')?.value;
    return (
      <div className="inline-flex flex-col items-start justify-center gap-1 rounded-md border border-border bg-popover px-3 py-1.5 shadow-md">
        <p className="font-bold text-muted-foreground">
          {label ? formatDate(new UTCDate(label), dateFormat) : ''}
        </p>
        <p className="text-destructive">Limit: {limit} limit</p>
        <p className="text-primary">Max: {count} max</p>
        <p className="text-foreground">Avg: {avg} average </p>
      </div>
    );
  }
  return null;
};
