import { useCallback, useRef } from 'react';

import {
  useAudioLevelObserver,
  useAudioTrack,
  useParticipantProperty,
} from '@daily-co/daily-react';
import { Mic, MicOff } from 'lucide-react';

import { cn } from '@/utils/common.utils';

export const MicVolumeVisualizer = ({ id }: { id: string }) => {
  const volRef = useRef<HTMLDivElement>(null);
  const audioTrack = useAudioTrack(id);
  const isMicOff = audioTrack.isOff;
  const participantName = useParticipantProperty(id, 'user_name') || 'Guest';

  useAudioLevelObserver(
    id,
    useCallback(volume => {
      if (!volRef.current) return;
      volRef.current.style.top = `${100 - volume * 150}%`;
    }, []),
  );

  return (
    <div className="absolute bottom-1 left-1 z-10 overflow-hidden rounded-md bg-[rgba(2,_6,_23,_0.30)] text-secondary backdrop-blur-sm">
      <div className="relative flex items-center justify-start gap-1.5 px-2 py-1">
        {isMicOff ? (
          <MicOff className="relative size-4" />
        ) : (
          <Mic className="relative z-10 size-4" />
        )}
        <span className="text-sm font-medium">{participantName}</span>
        <div
          className={cn(
            'absolute bottom-0 left-0 top-full w-7 bg-primary opacity-50 transition-all duration-300',
            {
              '!top-full': isMicOff,
            },
          )}
          ref={volRef}
        />
      </div>
    </div>
  );
};
