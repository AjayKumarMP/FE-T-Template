import { ILipsyncVideo } from '@/types';

export type LipsyncId = ILipsyncVideo['lipsync_id'] | null;
export type OnOpenChange = (id?: LipsyncId | null) => void;

export interface LipsyncDetailsSheetProps {
  id: LipsyncId;
  onOpenChange: OnOpenChange;
}
