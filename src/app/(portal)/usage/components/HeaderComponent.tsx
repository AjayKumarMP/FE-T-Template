import { useCallback, useMemo, useState } from 'react';

import { UTCDate } from '@date-fns/utc';
import { format } from 'date-fns';
import { CalendarIcon, ChevronsUpDown } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';

import { cn } from '@/utils';

import { HeaderProps } from '../types';

export type TimeRange =
  | 'last 30 days'
  | 'last 7 days'
  | 'last 24 hours'
  | 'custom';

const convertTimeRangeToDates = (
  timeRange: TimeRange,
  date?: DateRange,
  isBillingService?: boolean,
) => {
  let startDate = new UTCDate();
  let endDate = new UTCDate();

  if (timeRange === 'last 30 days') {
    startDate.setUTCMonth(startDate.getUTCMonth() - 1);
  }
  if (timeRange === 'last 7 days') {
    startDate.setUTCDate(startDate.getUTCDate() - 6);
  }
  if (timeRange === 'last 24 hours') {
    startDate.setUTCDate(startDate.getUTCDate() - 1);
  }
  if (timeRange === 'custom' && date?.from && date.to) {
    startDate = new UTCDate(date.from);
    endDate = new UTCDate(date.to);

    if (isBillingService) {
      endDate.setUTCDate(endDate.getUTCDate() + 1);
    } else {
      endDate.setUTCHours(23, 59, 59, 59);
    }
  } else if (isBillingService) {
    startDate.setUTCHours(0, 0, 0, 0);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    endDate.setUTCHours(0, 0, 0, 0);
  }

  return {
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
  };
};

export const useTimeRange = (isBillingService = false) => {
  const [timeRange, setTimeRange] = useState<TimeRange>('last 30 days');

  const [date, setDate] = useState<DateRange | undefined>({
    from: new UTCDate(),
    to: new UTCDate(),
  });

  const handleSetDate = useCallback(
    (date: DateRange | undefined) => {
      setDate(date);
      setTimeRange('custom');
    },
    [setDate, setTimeRange],
  );

  const { startDate, endDate } = useMemo(() => {
    return convertTimeRangeToDates(timeRange, date, isBillingService);
  }, [timeRange, date, isBillingService]);

  return { timeRange, date, setTimeRange, handleSetDate, startDate, endDate };
};

export const HeaderComponent = ({
  title,
  description,
  timeRange,
  date,
  tabs,
  setTimeRange,
  setDate,
}: HeaderProps) => {
  const [customDate, setCustomDate] = useState<DateRange | undefined>(date);
  const label = useMemo(() => {
    if (timeRange === 'custom') {
      if (date?.from) {
        if (date.to) {
          return `${format(date.from, 'dd MMMM yyyy')} - ${format(date.to, 'dd MMMM yyyy')}`;
        } else {
          return format(date.from, 'dd MMMM yyyy');
        }
      }
    }
    return timeRange;
  }, [date, timeRange]);

  const handleCancel = useCallback(() => {
    setCustomDate(date);
  }, [date]);
  return (
    <CardHeader className="flex-row flex-wrap items-center justify-between gap-4 space-y-0 px-4 pb-5 sm:gap-3 sm:px-6 sm:pb-3 lg:flex-nowrap">
      <div className="flex flex-col gap-2 sm:gap-1">
        <CardTitle className="text-lg text-foreground">{title}</CardTitle>
        <CardDescription className="font-medium">{description}</CardDescription>
      </div>
      <div className="flex flex-wrap gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn('min-w-37.5 gap-4 text-left font-medium', {
                'gap-2': timeRange === 'custom',
              })}
            >
              {timeRange === 'custom' ? (
                <>
                  <CalendarIcon className="size-4" />
                  <span className="grow">{label}</span>
                </>
              ) : (
                <>
                  <span className="grow">{label}</span>
                  <ChevronsUpDown className="size-3" />
                </>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-37.5">
            <DropdownMenuItem onSelect={() => setTimeRange('last 30 days')}>
              last 30 days
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTimeRange('last 7 days')}>
              last 7 days
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTimeRange('last 24 hours')}>
              last 24 hours
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger showChevron={false}>
                <span>
                  <CalendarIcon className="mr-2 size-4" />
                </span>
                Custom
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="mx-2 p-0">
                  <div>
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={date?.from}
                      selected={customDate}
                      onSelect={setCustomDate}
                      className="pb-1.5"
                      numberOfMonths={2}
                      toDate={new UTCDate()}
                    />
                    <div className="flex justify-end gap-2 px-3 pb-3 align-middle">
                      <DropdownMenuItem className="p-0 focus:bg-transparent">
                        <Button
                          variant="outline"
                          className="px-3 py-2"
                          onClick={handleCancel}
                        >
                          Cancel
                        </Button>
                      </DropdownMenuItem>

                      <DropdownMenuItem className="p-0 focus:bg-transparent">
                        <Button
                          variant="default"
                          className="px-3 py-2"
                          disabled={!customDate?.from || !customDate.to}
                          onClick={() => setDate(customDate)}
                        >
                          Apply
                        </Button>
                      </DropdownMenuItem>
                    </div>
                  </div>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>

        {tabs && (
          <TabsList className="gap-0.5 border bg-transparent px-1 py-2 md:gap-0">
            {tabs.map(tab => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="px-2 py-1 data-[state=active]:shadow-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        )}
      </div>
    </CardHeader>
  );
};
