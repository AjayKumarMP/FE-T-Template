import { FC } from 'react';

import { Close, Content } from '@radix-ui/react-dialog';
import { ChevronsRight, Loader } from 'lucide-react';
import { create } from 'zustand';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetOverlay,
  SheetPortal,
  sheetVariants,
} from '@/components/ui/sheet';

import { useLipsyncVideoQuery } from '@/hooks/useLipsyncVideos';
import { cn } from '@/utils';

import { LipsyncDetailsSheetProps, LipsyncId } from './types';
import { DeleteLipsyncBtn } from '../DeleteVideoBtn';
import { ShareFooterButtons } from '../ShareFooterButtons';
import { LipsyncBlock } from '../VideoBlock';
import { LipsyncInfoBlock } from '../VideoInfoBlock';

import { LipsyncVideoStatus } from '@/types';

export const useLipsyncDetailsSheet = create<{
  lipsync_id: LipsyncId | null;
  onOpenChange: (id?: LipsyncId | null) => void;
}>(set => ({
  lipsync_id: null,
  onOpenChange: id => set({ lipsync_id: id ?? null }),
}));

const LipsyncDetailsSheet: FC<LipsyncDetailsSheetProps> = ({
  id,
  onOpenChange,
}) => {
  const { data: lipsync, isLoading } = useLipsyncVideoQuery(id as string, {
    enabled: !!id,
    refetchOnWindowFocus: false,
  });

  return (
    <Sheet open={!!id} onOpenChange={() => onOpenChange()}>
      <SheetPortal>
        <SheetOverlay />
        <Content
          className={cn(
            sheetVariants({ side: 'right' }),
            'bottom-2 right-2 top-2 flex h-auto w-[calc(100%-1rem)] flex-col gap-0 overflow-auto rounded-md p-4 pb-0 sm:w-[460px] sm:max-w-[460px]',
          )}
        >
          {isLoading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white opacity-90">
              <Loader className="size-6 animate-spin" />
            </div>
          )}
          <div className="mb-4 flex items-center gap-2">
            <Close asChild>
              <Button variant="ghost" size="icon">
                <ChevronsRight />
              </Button>
            </Close>
            {/* <Button variant="outline" asChild>
              <Link
                target="_blank"
                href={`/lipsync/details?id=${lipsync?.lipsync_id}`}
              >
                Video Details
                <ArrowUpRight className="size-4" />
              </Link>
            </Button> */}
            {!(lipsync?.status === LipsyncVideoStatus.GENERATING) && (
              <DeleteLipsyncBtn
                id={lipsync?.lipsync_id as string}
                className="ml-auto"
                onDeleted={onOpenChange}
              />
            )}
          </div>
          <div className="mb-6">
            <LipsyncBlock lipsync={lipsync} />
          </div>
          <div className="mb-4">
            <LipsyncInfoBlock lipsync={lipsync} />
          </div>
          {/* <LipsyncDataBlock lipsync={lipsync} /> */}
          <div className="sticky bottom-0 mt-auto bg-background py-4">
            <ShareFooterButtons
              status={lipsync?.status}
              downloadUrl={lipsync?.video_url}
              hostedUrl={lipsync?.video_url}
            />
          </div>
        </Content>
      </SheetPortal>
    </Sheet>
  );
};

export { LipsyncDetailsSheet };
