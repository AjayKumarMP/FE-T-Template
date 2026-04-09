import { FC } from 'react';

import { format } from 'date-fns';

import { cn } from '@/utils';

import { CopyRequestID } from '../CopyRequestID/CopyRequestID';
import { EditableTitle } from '../EditableTitle';

import { ILipsyncVideo, LipsyncVideoStatus } from '@/types';

export const LipsyncInfoBlock: FC<{
  lipsync?: ILipsyncVideo;
}> = ({ lipsync }) => {
  if (!lipsync) return null;

  const { lipsync_id, lipsync_name, created_at, status } = lipsync;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <EditableTitle lipsync_name={lipsync_name} status={status} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-full max-w-38.5">
            <p className="text-sm font-semibold">Lipsync ID</p>
          </div>
          <div>
            <CopyRequestID id={lipsync_id} />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-full max-w-38.5">
            <p className="text-sm font-semibold">Created</p>
          </div>
          <div>
            <p className="text-sm font-medium">
              {created_at && format(created_at, 'MMMM d, h:mm aaa')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-full max-w-38.5">
            <p className="text-sm font-semibold">Status</p>
          </div>
          <div>
            <p
              className={cn('text-sm font-medium capitalize', {
                'text-success': status === LipsyncVideoStatus.READY,
                'text-error': status === LipsyncVideoStatus.ERROR,
                'text-progress': status === LipsyncVideoStatus.GENERATING,
              })}
            >
              {status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
