import { create, StoreApi } from 'zustand';

export enum VideoMethod {
  UPLOAD = 'upload',
  RECORD = 'record',
}
export enum ConsentMethod {
  UPLOAD = 'upload',
  RECORD = 'record',
  SKIP = 'skip',
}

export type State = {
  activeStep: 'intro' | 'consent' | 'training' | 'generating';
  consentMethod: ConsentMethod;
  trainingMethod: VideoMethod;
  completedSteps: {
    intro: boolean;
    consent: boolean;
    training: boolean;
    generating: boolean;
  };
  consentFile: File | null;
  consentRecordFile: File | null;
  consentURL?: string;
  trainingFile: File | null;
  trainingRecordFile: File | null;
  trainingURL?: string;
  isSilent: boolean;
};

type Action = {
  setIsSilent: (value: boolean) => void;
  setActiveStep: (value: State['activeStep']) => void;
  completeStep: (step: keyof State['completedSteps']) => void;
  incompleteStep: (step: keyof State['completedSteps']) => void;
  set: StoreApi<State>['setState'];
};

export const useReplicaStore = create<State & Action>(set => ({
  activeStep: 'intro',
  consentMethod: ConsentMethod.RECORD,
  trainingMethod: VideoMethod.RECORD,
  completedSteps: {
    intro: false,
    consent: false,
    training: false,
    generating: false,
  },
  consentFile: null,
  consentRecordFile: null,
  trainingFile: null,
  trainingRecordFile: null,
  isSilent: false,
  setIsSilent: (value: boolean) => set({ isSilent: value }),
  setActiveStep: value => set({ activeStep: value }),
  completeStep: step => {
    set(state => ({
      completedSteps: {
        ...state.completedSteps,
        [step]: true,
      },
    }));
  },
  incompleteStep: step => {
    set(state => ({
      completedSteps: {
        ...state.completedSteps,
        [step]: false,
      },
    }));
  },
  set,
}));
