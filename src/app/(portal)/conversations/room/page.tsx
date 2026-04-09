'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import { useDaily, useMeetingState } from '@daily-co/daily-react';
import { AlertTriangle } from 'lucide-react';

import { Layout, LayoutWrapper } from '@/components/Layout';
import { toast } from '@/components/ui/use-toast';

import { useUserQuery } from '@/hooks/useUser';

import { CallWindow } from './components/CallWindow';
import { RoomFooter } from './components/RoomFooter';

export default function ConversationalRoomPage() {
  const daily = useDaily();
  const { data: user } = useUserQuery();
  const [isError, setIsError] = useState(false);

  const searchParams = useSearchParams();
  const conversationalUrl = searchParams.get('url');
  const router = useRouter();
  const conversationId = conversationalUrl?.split('/').at(-1) ?? '';

  useEffect(() => {
    if (!conversationalUrl) {
      toast({
        title: 'No conversation URL provided',
        description: 'Please create a conversation first',
        variant: 'destructive',
      });
      // TODO: uncomment before push
      // router.push('/conversations/create');
    }
  }, [conversationalUrl, router]);

  useEffect(() => {
    const joinConversation = async () => {
      const isDestroyed = daily?.isDestroyed();
      if (conversationalUrl && daily && !isDestroyed) {
        try {
          await daily.join({
            url: conversationalUrl,
            userName: user?.first_name + ' ' + user?.last_name,
          });
        } catch (error) {
          toast({
            title: 'Error joining conversation',
            description:
              (error as { errorMsg?: string })?.errorMsg ??
              "The meeting you're trying to join does not exist.",
            variant: 'destructive',
          });
        }
      }
    };

    void joinConversation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daily, conversationalUrl]);

  useEffect(() => {
    return () => {
      void daily?.destroy();
    };
  }, [daily]);

  const state = useMeetingState();
  useEffect(() => {
    if (state === 'error') {
      setIsError(true);
    }
  }, [state, router]);

  return (
    <Layout>
      <LayoutWrapper
        wrapperClassName="h-[calc(100svh-8.25rem)] sm:h-[calc(100svh-4.75rem)] w-full max-w-full xl:p-3 bg-secondary-foreground"
        className="flex size-full max-w-full gap-2"
      >
        {isError ? (
          <div className="flex size-full flex-col items-center justify-center gap-2">
            <span className="mb-2 rounded-full bg-background p-2.5">
              <AlertTriangle className="size-5 text-error" />
            </span>
            <h3 className="text-lg font-semibold">
              Error joining conversation
            </h3>
            <p>The meeting you&apos;re trying to join does not exist.</p>
          </div>
        ) : (
          <CallWindow />
        )}
      </LayoutWrapper>
      <RoomFooter conversationId={conversationId} />
    </Layout>
  );
}
