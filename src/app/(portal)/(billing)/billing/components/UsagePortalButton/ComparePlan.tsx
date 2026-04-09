import React from 'react';
import Link from 'next/link';

import { Check, Info } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { SimpleTooltip } from '@/components/ui/tooltip';

import { cn } from '@/utils';

import { pricingPlans } from './constants';

export interface PricingPlan {
  category: string;
  features: Feature[];
  subtitle?: string;
  subtitleLink?: string;
}

export interface Feature {
  featureName: string;
  planDetails: string[];
  description?: string;
}

const PlanDetail = ({ description }: { description: string }) => {
  switch (description) {
    case 'check':
      return <Check className="size-4 text-success" strokeWidth={1.25} />;
    case '':
      return null;
    default:
      return (
        <span className="text-center text-xs font-normal sm:text-sm">
          {description}
        </span>
      );
  }
};

const ComparePlansTable = ({
  category,
  features,
  subtitle,
  subtitleLink,
}: PricingPlan) => {
  return (
    <div>
      <h3 className="mb-4 mt-6 text-lg font-semibold sm:my-4">
        {category}
        {subtitle && subtitleLink && (
          <span>
            {' | '}
            <Link
              href={subtitleLink}
              className="text-primary underline"
              target="_blank"
            >
              {subtitle}
            </Link>
          </span>
        )}
      </h3>
      <div className="border-t-2 border-t-primary">
        <div className="border border-t-0">
          <Table className="bg-background">
            <TableBody>
              {features.map((feature: Feature) => (
                <TableRow
                  key={feature.featureName}
                  className="flex flex-col lg:flex-row"
                >
                  <TableCell className="flex w-full items-center justify-between gap-3 border-b px-4 py-6 lg:w-1/4 lg:border-b-0 lg:border-r">
                    <h3 className="text-base font-medium">
                      {feature.featureName}
                    </h3>
                    {feature.description && (
                      <SimpleTooltip tooltipContent={feature.description}>
                        <span>
                          <Info className="size-4 cursor-pointer text-muted-foreground" />
                        </span>
                      </SimpleTooltip>
                    )}
                  </TableCell>
                  <TableCell className="grid grid-cols-4 divide-x p-0 lg:flex lg:flex-1">
                    {feature.planDetails.map((plan, index) => (
                      <TableCell
                        key={index}
                        className={cn(
                          'flex items-center justify-center p-4 py-6 lg:w-1/4',
                          { 'bg-muted': !plan },
                        )}
                      >
                        <PlanDetail description={plan} />
                      </TableCell>
                    ))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

const plansNames = ['Free', 'Starter', 'Growth', 'Enterprise'];

export const ComparePlans = () => (
  <div>
    <h1 className="mb-6 text-center text-xl font-semibold sm:text-2xl">
      Compare Plans
    </h1>
    <Card className="sticky top-20 z-10 ml-auto flex w-full lg:w-3/4">
      {plansNames.map((tier, index) => (
        <div
          key={tier}
          className={cn('flex-1 py-4 text-center md:px-6', {
            'border-r': index !== 3,
          })}
        >
          <h4 className="text-sm font-semibold md:text-lg">{tier}</h4>
        </div>
      ))}
    </Card>
    <div className="flex flex-col gap-8 sm:gap-6">
      {pricingPlans.map((item: PricingPlan, index: number) => (
        <ComparePlansTable key={index} {...item} />
      ))}
    </div>
  </div>
);
