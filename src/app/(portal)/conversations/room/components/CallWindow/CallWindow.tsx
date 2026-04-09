'use client';

import { useEffect } from 'react';

import {
  DailyAudio,
  useDaily,
  useLocalSessionId,
  useParticipantIds,
} from '@daily-co/daily-react';

import { cn } from '@/utils';

import { JoinLoader } from '../JoinLoader';
import { Video } from '../Video';
import { useRoomStore } from '../../store/useRoomStore';

const MAX_PARTICIPANTS = 5;
export const CallWindow = () => {
  const remoteParticipantIds = useParticipantIds({ filter: 'remote' });
  const localSessionId = useLocalSessionId();
  const { view } = useRoomStore();
  const daily = useDaily();

  useEffect(() => {
    if (!localSessionId) {
      void daily?.startCamera({ startVideoOff: false, startAudioOff: false });
    }
  }, [localSessionId, daily]);

  const remoteParticipantsCount = Math.min(
    MAX_PARTICIPANTS,
    remoteParticipantIds.length,
  );
  const totalParticipantsCount = remoteParticipantsCount + 1;

  // NOTE: styles for grid in the global.css
  return (
    <div className="size-full">
      <div
        className={cn(
          'relative grid size-full items-center justify-center gap-4',
          {
            [`grid-areas-call-${totalParticipantsCount}`]:
              view === 'grid' || remoteParticipantsCount > 1,
            'grid-rows-2 lg:grid-rows-1':
              (view === 'full' && remoteParticipantsCount === 1) ||
              (view === 'grid' && !remoteParticipantsCount),
          },
        )}
      >
        <JoinLoader />
        {remoteParticipantIds.slice(0, MAX_PARTICIPANTS).map((id, index) => (
          <Video
            key={id}
            id={id}
            wrapperClassName={cn('', {
              [`grid-in-call-${index + 1}`]: remoteParticipantsCount > 1,
              'self-end lg:self-center': remoteParticipantsCount === 1,
            })}
            videoClassName={cn({
              // check
              'lg:h-[calc(100vh-8rem)] lg:w-[calc((16/9)*(100vh-8rem))]':
                view === 'full' && remoteParticipantsCount <= 1,
            })}
          />
        ))}
        {localSessionId && (
          <Video
            id={localSessionId}
            wrapperClassName={cn('', {
              'lg:absolute bottom-2 right-2 lg:border lg:border-secondary lg:max-h-40':
                (view === 'full' && remoteParticipantsCount <= 1) ||
                (view === 'grid' && !remoteParticipantsCount),
              [`grid-in-call-${totalParticipantsCount}`]:
                remoteParticipantsCount > 1,
              'self-start lg:self-center': remoteParticipantsCount === 1,
            })}
          />
        )}
      </div>
      <DailyAudio />
    </div>
  );
};
