'use client';
import { FC, useState } from 'react';

import { useReplicaQuery } from '@/hooks';
import { cn, createReplicaThumbnailUrl } from '@/utils';

import { IConversation } from '@/types';

export const ConversationBlock: FC<{
  replica_id: IConversation['replica_id'];
  className?: string;
}> = ({ replica_id, className }) => {
  const [isError, setIsError] = useState(false);
  const { data: replica } = useReplicaQuery(replica_id as string, {
    enabled: !!replica_id,
  });

  if (!replica_id) return null;

  const { thumbnail_video_url } = replica || {};

  if (!thumbnail_video_url) return null;

  return (
    <div
      className={cn(
        'flex aspect-video max-h-60 items-center justify-center overflow-hidden rounded-md border bg-black',
        className,
      )}
    >
      {thumbnail_video_url &&
        (isError ? null : (
          <video
            className="aspect-video"
            muted
            preload="metadata"
            controls={false}
            onError={() => setIsError(true)}
          >
            <source
              src={createReplicaThumbnailUrl(thumbnail_video_url)}
              type="video/mp4"
            />
          </video>
        ))}
    </div>
  );
};
