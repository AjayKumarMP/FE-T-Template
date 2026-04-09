'use client';

import { TooltipProps } from 'recharts';

interface CustomTooltipProps extends TooltipProps<number, string> {
  label?: string;
  title: string;
}

export const TooltipLineComponent: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  title,
}) => {
  if (active && payload?.length) {
    return (
      <div className="space-y-1 rounded-md border border-border bg-background px-3 py-1.5 shadow-md">
        <p className="font-bold text-muted-foreground">{label}</p>
        <p>
          {title}
          <span className="ml-2 font-bold">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};
