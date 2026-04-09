'use client';

import {
  DailyVideo,
  useActiveSpeakerId,
  useParticipantProperty,
  useVideoTrack,
} from '@daily-co/daily-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';

import { cn } from '@/utils';

import { MicVolumeVisualizer } from '../MicVolumeVisualizer';

export const Video = ({
  id,
  wrapperClassName,
  videoClassName,
}: {
  id: string;
  wrapperClassName?: string;
  videoClassName?: string;
}) => {
  const videoState = useVideoTrack(id);
  const participantName = useParticipantProperty(id, 'user_name');
  const isActiveSpeaker = useActiveSpeakerId() === id;

  return (
    <div
      className={cn(
        'aspect-video max-h-full max-w-full overflow-hidden rounded-md bg-[linear-gradient(107deg,#FFF3F1_2.83%,#FFF2FC_96.4%)] dark:bg-[linear-gradient(111deg,#2F2429_5.65%,#262130_82.37%)]',
        wrapperClassName,
        {
          'outline outline-offset-1 outline-primary': isActiveSpeaker,
        },
      )}
    >
      <div className="relative size-full">
        <DailyVideo
          automirror
          sessionId={id}
          type="video"
          className={cn(
            'size-full max-h-full max-w-full rounded-md bg-foreground/5',
            videoClassName,
            {
              invisible: videoState.isOff,
            },
          )}
        />
        <MicVolumeVisualizer id={id} />
        {videoState.isOff && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/5">
            <Avatar className="size-20">
              <AvatarFallback className="bg-background text-lg">
                {participantName
                  ?.split(' ')
                  .map(name => name[0])
                  .join('')
                  .toUpperCase() ?? 'G'}
              </AvatarFallback>
            </Avatar>
          </div>
        )}
      </div>
    </div>
  );
};
