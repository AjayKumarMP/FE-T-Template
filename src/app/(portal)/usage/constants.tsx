import { ReactNode } from 'react';
import Link from 'next/link';

import { toggleIntercom } from '@/components/Intercom';

export const tabs = [
  { value: 'day', label: 'daily' },
  { value: 'cumulative', label: 'cumulative' },
];

export const replicaTabs = [
  { value: 'all', label: 'All Replicas' },
  { value: 'personal', label: 'Personal' },
  { value: 'studio', label: 'Stock' },
];

export const ConcurrentConversationsLabel = 'Concurrent Conversations';

export const billingErrorMsg: ReactNode = (
  <>
    It looks like you&apos;ve run out of quota or your subscription is inactive.
    <br />
    Please visit your{' '}
    <Link href="/billing" className="text-blue-500 underline">
      Billing Page
    </Link>{' '}
    to resolve the issue. <br />
    If the problem persists, feel free to{' '}
    <button
      onClick={() => toggleIntercom()}
      className="cursor-pointer border-0 bg-transparent p-0 text-blue-500 underline"
    >
      contact support
    </button>{' '}
    for further assistance.
  </>
);
