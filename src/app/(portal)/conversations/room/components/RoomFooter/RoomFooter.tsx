import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  useDaily,
  useDailyEvent,
  useParticipantIds,
} from '@daily-co/daily-react';
import { AlertTriangle, Grid2X2, Grid3X3, LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import {
  useConversationQuery,
  useEndConversationMutation,
} from '@/hooks/useConversations';

import { SelectDevices } from '../SelectDevices';
import { RoomStore, useRoomStore } from '../../store/useRoomStore';

export const RoomFooter = ({ conversationId }: { conversationId: string }) => {
  const [getUserMediaError, setGetUserMediaError] = useState(false);
  const daily = useDaily();
  const remoteParticipantIds = useParticipantIds({ filter: 'remote' });
  const participantCount = remoteParticipantIds?.length;
  const { view, setView } = useRoomStore();
  const router = useRouter();
  const { mutate: endConversation } = useEndConversationMutation();
  const { data: conversation } = useConversationQuery(conversationId, {
    enabled: !!conversationId,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
  const handleLeave = async () => {
    await daily?.leave();
    endConversation(conversationId);

    router.push(`/conversations?conversation_id=${conversationId}`);
  };

  useDailyEvent(
    'camera-error',
    useCallback(() => {
      setGetUserMediaError(true);
    }, []),
  );

  return (
    <div className="grid h-19 grid-cols-1 items-center justify-between bg-background px-6 py-4 lg:grid-cols-3">
      <div className="flex items-center gap-2">
        {conversation?.conversation_name && (
          <h3 className="hidden max-w-[25ch] truncate font-semibold lg:inline">
            {conversation.conversation_name}
          </h3>
        )}
        {participantCount === 1 && (
          <Tabs
            value={view}
            onValueChange={value => setView(value as RoomStore['view'])}
            className="hidden lg:flex"
          >
            <TabsList>
              <TabsTrigger value="grid">
                <Grid2X2 className="size-4" />
              </TabsTrigger>
              <TabsTrigger value="full">
                <Grid3X3 className="size-4" />
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </div>
      <div className="relative flex items-center justify-center gap-2">
        {getUserMediaError && (
          <div className="absolute bottom-full left-1/2 mb-4 flex w-full max-w-70.5 -translate-x-1/2 items-start justify-center gap-2 rounded-md border border-error bg-background p-2">
            <span>
              <AlertTriangle className="size-4 text-error" />
            </span>
            <p className="text-sm text-error">
              There was an error accessing your camera. Please try again.
            </p>
          </div>
        )}
        <SelectDevices />
        <Button onClick={handleLeave} variant="destructive" size="icon">
          <LogOut className="size-6" />
          <span className="sr-only">Leave</span>
        </Button>
      </div>
      <div></div>
    </div>
  );
};
