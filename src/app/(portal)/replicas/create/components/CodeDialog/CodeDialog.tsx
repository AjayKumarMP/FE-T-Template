'use client';

import { useMemo } from 'react';

import { URLS } from '@/components/CopyApiUrl';
import { ViewCodeDialog } from '@/components/ViewCodeDialog';

import { ConsentMethod, useReplicaStore, VideoMethod } from '../../hooks';

import { HttpMethods } from '@/types';

export const CodeDialog: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [consentMethod, consentURL, trainingMethod, trainingURL] =
    useReplicaStore(state => [
      state.consentMethod,
      state.consentURL,
      state.trainingMethod,
      state.trainingURL,
    ]);

  const body = useMemo(() => {
    const initial: {
      replica_name: string;
      consent_video_url?: string;
      train_video_url: string;
      model_name: string;
    } = {
      replica_name: '',
      consent_video_url: '<file url>',
      train_video_url: '<file url>',
      model_name: 'phoenix-3',
    };

    if (consentMethod === ConsentMethod.UPLOAD && consentURL) {
      initial.consent_video_url = consentURL;
    } else if (consentMethod === ConsentMethod.SKIP) {
      delete initial.consent_video_url;
    }

    if (trainingMethod === VideoMethod.UPLOAD && trainingURL) {
      initial.train_video_url = trainingURL;
    }

    return initial;
  }, [consentMethod, consentURL, trainingMethod, trainingURL]);

  return (
    <ViewCodeDialog url={URLS.replica} method={HttpMethods.POST} body={body}>
      {children}
    </ViewCodeDialog>
  );
};
