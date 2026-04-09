'use client';
import { ExternalLinkIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { useUsagePortalLinkQuery } from '@/hooks/useUsage';

export const UsagePortalButton = () => {
  const { data: usagePortalLink } = useUsagePortalLinkQuery();

  if (!usagePortalLink) return null;

  return (
    <Button asChild variant="link" className="text-accent-foreground">
      <a href={usagePortalLink} target="_blank">
        Invoice History
        <ExternalLinkIcon className="size-4" />
      </a>
    </Button>
  );
};
