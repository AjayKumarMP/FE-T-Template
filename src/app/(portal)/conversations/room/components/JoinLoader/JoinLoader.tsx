import { useMeetingState, useParticipantIds } from '@daily-co/daily-react';
import { Loader } from 'lucide-react';

export const JoinLoader = () => {
  const remoteParticipantIds = useParticipantIds({ filter: 'remote' });
  const state = useMeetingState();

  const meetingStarted = state === 'joined-meeting';
  const meetingStarting = state === 'joining-meeting';
  if (remoteParticipantIds.length && meetingStarted) {
    return null;
  }

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4">
      <span>
        <Loader className="size-6 animate-spin text-primary" />
      </span>
      <p className="text-base font-medium">
        {meetingStarted && 'Waiting for others to join...'}
        {meetingStarting && 'Joining meeting...'}
      </p>
    </div>
  );
};
