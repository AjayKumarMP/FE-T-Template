'use client';

import { ExternalLinkIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CardContent } from '@/components/ui/card';

import { useUsagePortalLinkQuery } from '@/hooks/useUsage';

export const ErrorORBComponent = () => {
  const { data: usagePortalLink } = useUsagePortalLinkQuery();

  return (
    <CardContent className="flex h-70.5 flex-col items-center justify-center gap-2">
      <p className="text-base font-semibold">Data temporarily unavailable</p>
      <p className="text-base font-normal">
        {usagePortalLink
          ? 'You can view your data directly on the ORB portal'
          : 'Please try refreshing the page or check back later'}
      </p>
      {usagePortalLink && (
        <Button
          asChild
          variant="outline"
          className="mt-2 text-accent-foreground"
        >
          <a href={usagePortalLink} target="_blank">
            Go to ORB
            <ExternalLinkIcon className="size-4" />
          </a>
        </Button>
      )}
    </CardContent>
  );
};

export const ErrorComponent = () => {
  return (
    <CardContent className="flex h-70.5 flex-col items-center justify-center gap-2">
      <p className="text-base font-semibold">Data temporarily unavailable</p>
      <p className="text-base font-normal">
        Please try refreshing the page or check back later
      </p>
    </CardContent>
  );
};
