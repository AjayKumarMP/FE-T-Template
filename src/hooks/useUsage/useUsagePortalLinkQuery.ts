'use client';
// NOTE: Temp solution, so all functional in file file to remove after implementation usage dashboard
import { useQuery } from '@tanstack/react-query';

import { useUserQuery } from '@/hooks';
import { portalApi } from '@/utils';

import { BillingAccountStatus, IUser } from '@/types';

const hasUserUsagePortalAccess = (user?: IUser) =>
  user?.billingAccount?.status === BillingAccountStatus.ACTIVE;

export const useUsagePortalLinkQuery = () => {
  const { data: user } = useUserQuery();

  return useQuery({
    queryKey: ['usagePortalLink', user?.id],
    queryFn: (): Promise<string> =>
      portalApi.get(`/v2/billing/orb/portal/${user?.id}`),
    enabled: hasUserUsagePortalAccess(user),
  });
};
