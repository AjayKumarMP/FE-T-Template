import { FC } from 'react';

import { AlertTriangle, Loader } from 'lucide-react';

import { cn } from '@/utils';

import { ILipsyncVideo, LipsyncVideoStatus } from '@/types';

export const LipsyncBlock: FC<{
  lipsync?: ILipsyncVideo;
  className?: string;
}> = ({ lipsync, className }) => {
  if (!lipsync) return null;

  const { status, video_url, error_details } = lipsync;

  if (status === LipsyncVideoStatus.READY && !video_url) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex h-60 items-center justify-center rounded-md border',
        className,
      )}
    >
      {status === LipsyncVideoStatus.READY && video_url && (
        <video
          controls
          src={video_url}
          className="h-[inherit] w-full overflow-hidden rounded-md"
        />
      )}
      {status === LipsyncVideoStatus.GENERATING && (
        <div className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-progress-foreground p-2">
            <Loader className="size-5 text-progress" />
          </div>
          <p className="mb-1 text-sm font-semibold">Generating...</p>
        </div>
      )}
      {status === LipsyncVideoStatus.ERROR && (
        <div className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-error-foreground p-2">
            <AlertTriangle className="size-5 text-error" />
          </div>
          <p className="mb-1 text-center text-sm font-semibold">
            {error_details || 'Something went wrong...'}
          </p>
        </div>
      )}
      {status === LipsyncVideoStatus.DELETED && (
        <div className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-error-foreground p-2">
            <AlertTriangle className="size-5 text-error" />
          </div>
          <p className="mb-1 text-sm font-semibold">Deleted</p>
        </div>
      )}
    </div>
  );
};
