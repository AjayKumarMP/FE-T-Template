import { temporal, TemporalState } from 'zundo';
import { create, StoreApi } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useStoreWithEqualityFn } from 'zustand/traditional';

import { SAMPLE_AUDIOS, SAMPLE_VIDEOS } from '../constants';

export interface ICreateLipsyncVideoFilesStore {
  audio: {
    file?: File;
    url: string;
    duration?: number;
  } | null;
  video: {
    file?: File;
    url: string;
    duration?: number;
  } | null;
  set: StoreApi<ICreateLipsyncVideoFilesStore>['setState'];
}

export type Require<T> = {
  [P in keyof T]-?: T[P];
};

export interface ICreateLipsyncVideoFormStore {
  originalVideoUrl: string;
  sourceAudioUrl: string;
  lipsyncName?: string;
  callbackUrl: string;
  isAdvancedSettingsOpen: boolean;
  set: StoreApi<ICreateLipsyncVideoFormStore>['setState'];
}

export const useCreateLipsyncVideoFormStore =
  create<ICreateLipsyncVideoFormStore>()(
    persist(
      temporal(set => ({
        originalVideoUrl: SAMPLE_VIDEOS[0].url,
        sourceAudioUrl: SAMPLE_AUDIOS[0].url,
        lipsyncName: '',
        callbackUrl: '',
        isAdvancedSettingsOpen: true,
        set,
      })),
      {
        name: 'useCreateLipsyncVideoFormStore',
        storage: createJSONStorage(() => sessionStorage),
      },
    ),
  );

export const useCreateLipsyncVideoFormUndoHistory = <T,>(
  selector: (state: TemporalState<ICreateLipsyncVideoFormStore>) => T,
  equality?: (a: T, b: T) => boolean,
) =>
  useStoreWithEqualityFn(
    useCreateLipsyncVideoFormStore.temporal,
    selector,
    equality,
  );

export const useCreateLipsyncVideoFilesStore =
  create<ICreateLipsyncVideoFilesStore>(set => ({
    audio: null,
    video: null,
    set,
  }));
