'use client';
import React from 'react';

import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';

import { ConcurrentConversation } from './components/ConcurrentConversation/ConcurrentConversation';
import { ConversationSessions } from './components/ConversationSessions/ConversationSessions';
import { GeneratedReplicas } from './components/GeneratedReplicas/GeneratedReplicas';
import { GeneratedVideos } from './components/GeneratedVideos/GeneratedVideos';
import { TopUsageBlock } from './components/TopUsage/TopUsageBlock';

export default function AnalyticsPage() {
  return (
    <Layout>
      <LayoutHeader title="Usage Analytics">
        <LayoutHeaderButtonsBlock className="gap-4">
          <ReadDocsButton to="home" />
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <LayoutWrapper className="flex flex-col gap-6">
        <TopUsageBlock />
        <ConcurrentConversation />
        <ConversationSessions />
        <GeneratedReplicas />
        <GeneratedVideos />
      </LayoutWrapper>
    </Layout>
  );
}
