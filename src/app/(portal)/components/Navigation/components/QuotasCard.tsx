'use client';

import Link from 'next/link';

import {
  CircleFadingArrowUp,
  Clapperboard,
  MonitorDot,
  RefreshCcwDot,
  ReplaceAll,
  UserIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import {
  DeveloperPlanIds,
  isEnterprise,
  UsageAndLimits,
} from '@/app/(portal)/(billing)/billing/types';
import { useUserQuery } from '@/hooks';
import { useUserQuotasQuery } from '@/hooks/useBilling';

import { BillingAccountStatus } from '@/types';

export default function QuotasCard({ className }: { className?: string }) {
  const { data: user } = useUserQuery();

  if (
    !user ||
    ((user?.billingAccount?.plan_id === DeveloperPlanIds.GROWTH ||
      user?.billingAccount?.plan_id === DeveloperPlanIds.STARTER ||
      user?.billingAccount?.plan_id === DeveloperPlanIds.STARTER_V2 ||
      user?.billingAccount?.plan_id === DeveloperPlanIds.GROWTH_V2 ||
      isEnterprise(user)) &&
      user?.billingAccount?.status === BillingAccountStatus.ACTIVE)
  )
    return null;

  return (
    <Button asChild variant="primary-inverted" className={className}>
      <Link href="/billing">
        {user?.billingAccount?.status === BillingAccountStatus.ACTIVE
          ? 'Upgrade Plan'
          : user?.billingAccount?.status === BillingAccountStatus.PAYMENT_FAILED
            ? 'Update payment method'
            : 'Buy Plan'}
        <span>
          <CircleFadingArrowUp className="size-4" />
        </span>
      </Link>
    </Button>
  );
}

const QuotaItem = ({
  isLoading,
  data,
  Icon,
  measure = 'quotas',
  noQuotasText = 'No quotas available',
  isShowLimit,
}: {
  isLoading: boolean;
  data?: UsageAndLimits;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  measure: string;
  noQuotasText?: string;
  isShowLimit: boolean;
}) => (
  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
    <div className="flex items-center gap-2">
      <Icon className="size-5 text-foreground" />
      <span className="text-sm font-medium text-foreground">
        {isLoading
          ? 'Loading...'
          : data?.usageLimit
            ? data.currentUsage +
              (isShowLimit ? `/${data.usageLimit}` : '') +
              ` ${measure} used`
            : noQuotasText}
      </span>
    </div>
    {!!data?.usageLimit && data.currentUsage >= data.usageLimit && (
      <div>
        <span className="text-sm font-medium text-muted-foreground">
          You&apos;ve reached the limit for this cycle.
        </span>
      </div>
    )}
  </div>
);

export const UsageProgress = () => {
  const { data: quotas, isLoading } = useUserQuotasQuery();
  const { data: user } = useUserQuery();

  const isShowLimit =
    user?.billingAccount?.plan_id !== DeveloperPlanIds.GROWTH &&
    user?.billingAccount?.plan_id !== DeveloperPlanIds.STARTER &&
    user?.billingAccount?.plan_id !== DeveloperPlanIds.STARTER_V2 &&
    user?.billingAccount?.plan_id !== DeveloperPlanIds.GROWTH_V2 &&
    !isEnterprise(user);

  return (
    <div className="space-y-4 p-0">
      <QuotaItem
        isShowLimit={isShowLimit}
        isLoading={isLoading}
        data={quotas?.video}
        Icon={Clapperboard}
        measure="video generation minutes"
        noQuotasText="No video generation minutes available"
      />
      <Separator />
      <QuotaItem
        isShowLimit={isShowLimit}
        isLoading={isLoading}
        Icon={MonitorDot}
        measure={'conversation minutes'}
        noQuotasText={'No conversation minutes available'}
        data={quotas?.conversation}
      />
      <Separator />
      <QuotaItem
        isShowLimit={isShowLimit}
        isLoading={isLoading}
        data={quotas?.replica}
        Icon={UserIcon}
        measure="replicas"
        noQuotasText="No personal replicas available"
      />
      <Separator />
      <QuotaItem
        isShowLimit={isShowLimit}
        isLoading={isLoading}
        data={quotas?.lipsync}
        Icon={RefreshCcwDot}
        measure="lipsync minutes"
        noQuotasText="No lipsync minutes available"
      />
      {quotas?.word_replacement?.isAllowed && (
        <>
          <Separator />
          <QuotaItem
            isShowLimit={isShowLimit}
            isLoading={isLoading}
            data={quotas?.word_replacement}
            Icon={ReplaceAll}
            measure="word replacement minutes"
            noQuotasText="No word replacement minutes available"
          />
        </>
      )}
    </div>
  );
};
