/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import Link from 'next/link';

import { keepPreviousData } from '@tanstack/react-query';
import { ArrowRight, Loader, LoaderCircle, MessageCircle } from 'lucide-react';

import { HighTrafficBanner } from '@/components/HighTrafficBanner';
import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { useConversationsQuery } from '@/hooks/useConversations';

import {
  ConversationDetailsSheet,
  useConversationDetailsSheet,
} from './components/ConversationDetailsSheet';
import { ConversationsTable } from './components/ConversationTableComponent/ConversationsTable';
import { FooterWithPagination } from './components/ConversationTableComponent/FooterWithPagination';
import { GetConversationByIdInput } from './components/GetConversationByIdInput';

import { IConversation } from '@/types';

const LIMIT = 10;

const TableHeaderOptions = [
  'Name',
  'Persona ID',
  'Conversation ID',
  'Status',
  'Created',
];

export default function ConversationsPage() {
  const { conversationId, onOpenChange } = useConversationDetailsSheet();
  const [searchResult, setSearchResult] = useState<IConversation | null>(null);
  const [page, setPage] = useState(1);

  const {
    data: conversations,
    isLoading,
    isRefetching,
    isPlaceholderData,
  } = useConversationsQuery({
    queryParams: {
      page,
      limit: LIMIT,
    },
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: true,
  });

  const initialLoading = isLoading;
  const backgroundRefetching = !isPlaceholderData && isRefetching && !isLoading;
  const manualRefetching = isPlaceholderData && isRefetching && !isLoading;

  return (
    <Layout>
      <HighTrafficBanner />
      <LayoutHeader title="Conversation Library">
        <LayoutHeaderButtonsBlock>
          <Button asChild>
            <Link href="/conversations/create">Create Conversation</Link>
          </Button>
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <LayoutWrapper>
        <ConversationDetailsSheet
          id={conversationId}
          onOpenChange={onOpenChange}
        />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">My Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <GetConversationByIdInput setSearchResult={setSearchResult} />
            <div className="relative">
              {manualRefetching && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted opacity-50">
                  <LoaderCircle className="size-10 animate-spin" />
                </div>
              )}
              {initialLoading && (
                <div className="z-10 mt-2.5 space-y-2">
                  <Skeleton className="h-8 w-full rounded-md" />
                  <Skeleton className="h-16 w-full rounded-md" />
                  <Skeleton className="h-16 w-full rounded-md" />
                  <Skeleton className="h-16 w-full rounded-md" />
                </div>
              )}
              {backgroundRefetching && (
                <div className="absolute right-5 top-3">
                  <Loader className="size-6 animate-spin" />
                </div>
              )}

              {Boolean(searchResult || conversations?.data?.length) && (
                <ConversationsTable
                  conversations={
                    searchResult ? [searchResult] : conversations?.data
                  }
                  onOpenChange={onOpenChange}
                  HeaderOption={TableHeaderOptions}
                />
              )}
              {!conversations?.data?.length &&
                !searchResult &&
                !initialLoading && (
                  <div className="my-20 flex flex-1 flex-col items-center justify-center gap-4">
                    <div className="flex size-8 items-center justify-center rounded-full bg-primary-foreground">
                      <MessageCircle className="size-4 text-primary" />
                    </div>
                    <p className="font-medium">
                      Create your first conversation!
                    </p>
                    <Button variant="link" asChild>
                      <Link href="/conversations/create">
                        Create your first conversation
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                )}
            </div>
          </CardContent>
          {!!conversations?.total_count && !searchResult && (
            <FooterWithPagination
              totalCount={conversations.total_count}
              currentPage={page}
              perPage={LIMIT}
              setPage={setPage}
            />
          )}
        </Card>
      </LayoutWrapper>
    </Layout>
  );
}
