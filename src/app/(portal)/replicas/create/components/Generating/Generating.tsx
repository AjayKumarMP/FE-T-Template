'use client';
import { useMemo, useState } from 'react';

import { useMutation } from '@tanstack/react-query';
import { AxiosProgressEvent } from 'axios';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { outOfTokensToast, toast } from '@/components/ui/use-toast';

import { UPLOAD_REPLICAS_RECORDINGS_BUCKET_NAME } from '@/constants';
import {
  CreateReplicaDto,
  ReplicaModel,
  useCreateReplicaMutation,
} from '@/hooks';
import { trackEvent } from '@/libs/analytics';
import { isBillingError, portalApi } from '@/utils';

import { LoaderBlock } from '../LoaderBlock';
import { ReplicaCreated } from '../ReplicaCreated';
import { ConsentMethod, useReplicaStore, VideoMethod } from '../../hooks';

const useAxiosProgress = () => {
  const [progress, setProgress] = useState(0);

  return {
    progress,
    onUploadProgress: (ev: AxiosProgressEvent) =>
      setProgress(Math.round((ev.loaded * 100) / (ev.total ?? 100))),
  };
};

type onUploadProgress = (progress: AxiosProgressEvent) => void;

const uploadVideo = ({
  file,
  onUploadProgress,
}: {
  file: File;
  onUploadProgress?: onUploadProgress;
}) => {
  const formData = new FormData();

  formData.append('file', file);

  return portalApi.post<unknown, string>(
    // TODO: change to replica folder
    `/v1/uploads/file/${UPLOAD_REPLICAS_RECORDINGS_BUCKET_NAME}`,
    formData,
    {
      onUploadProgress,
    },
  );
};

const useUploadVideo = (key: string) => {
  return useMutation({
    mutationKey: [key],
    mutationFn: uploadVideo,
  });
};
const useSubmitReplica = () => {
  // TODO: add error handling
  const [
    consentMethod,
    consentFile,
    consentRecordFile,
    consentURL,
    trainingMethod,
    trainingFile,
    trainingRecordFile,
    trainingURL,
    completeStep,
  ] = useReplicaStore(state => [
    state.consentMethod,
    state.consentFile,
    state.consentRecordFile,
    state.consentURL,
    state.trainingMethod,
    state.trainingFile,
    state.trainingRecordFile,
    state.trainingURL,
    state.completeStep,
  ]);
  const { onUploadProgress: onConsentProgress, progress: consentProgress } =
    useAxiosProgress();
  const { onUploadProgress: onTrainingProgress, progress: trainingProgress } =
    useAxiosProgress();
  const {
    mutateAsync: uploadConsent,
    isPending: isConsentLoading,
    isSuccess: isConsentSuccess,
  } = useUploadVideo('consent');
  const {
    mutateAsync: uploadTrain,
    isPending: isTrainingLoading,
    isSuccess: isTrainingSuccess,
  } = useUploadVideo('training');
  const {
    data: createdReplica,
    mutate: createReplica,
    isPending: isSubmitLoading,
  } = useCreateReplicaMutation({
    onSuccess: () => {
      trackEvent('REPLICA_CREATED', {
        consent_method: consentMethod,
        training_method: trainingMethod,
      });
      completeStep('generating');
    },
    onError: error => {
      if (isBillingError(error)) {
        outOfTokensToast();
      } else {
        toast({
          variant: 'error',
          title: "Error while creating replica. Couldn't start train replica",
          description: error.message,
        });
      }
    },
  });

  const consentFileValue = useMemo(() => {
    if (consentMethod === ConsentMethod.UPLOAD && consentFile) {
      return consentFile;
    }
    if (consentMethod === ConsentMethod.RECORD && consentRecordFile) {
      return consentRecordFile;
    }
    return null;
  }, [consentMethod, consentFile, consentRecordFile]);

  const trainingFileValue = useMemo(() => {
    if (trainingMethod === VideoMethod.UPLOAD && trainingFile) {
      return trainingFile;
    }
    if (trainingMethod === VideoMethod.RECORD && trainingRecordFile) {
      return trainingRecordFile;
    }
    return null;
  }, [trainingMethod, trainingFile, trainingRecordFile]);

  const onSubmit = async () => {
    const data: CreateReplicaDto = {
      train_video_url: '',
      model_name: ReplicaModel.PHOENIX_3,
    };

    if (consentFileValue) {
      const consentResponseUrl = await uploadConsent({
        file: consentFileValue,
        onUploadProgress: onConsentProgress,
      });
      data.consent_video_url = consentResponseUrl;
    } else if (consentMethod !== ConsentMethod.SKIP) {
      data.consent_video_url = consentURL!;
    }

    if (trainingFileValue) {
      const trainingResponseUrl = await uploadTrain({
        file: trainingFileValue,
        onUploadProgress: onTrainingProgress,
      });
      data.train_video_url = trainingResponseUrl;
    } else {
      data.train_video_url = trainingURL!;
    }

    createReplica(data);
  };

  return {
    isConsentSuccess,
    consentProgress,
    isConsentLoading,
    isTrainingSuccess,
    trainingProgress,
    isTrainingLoading,
    isSubmitLoading,
    createdReplica,
    onSubmit,
  };
};

export const Generating = () => {
  const [open, setOpen] = useState(true);
  const {
    consentProgress,
    isConsentLoading,
    trainingProgress,
    isTrainingLoading,
    isSubmitLoading,
    isConsentSuccess,
    isTrainingSuccess,
    createdReplica,
    onSubmit,
  } = useSubmitReplica();
  const isLoading = isConsentLoading || isTrainingLoading || isSubmitLoading;
  const setActiveStep = useReplicaStore(state => state.setActiveStep);
  const handleSubmit = () => {
    setOpen(false);
    void onSubmit();
  };

  const handleCancel = () => {
    setActiveStep('training');
  };

  return (
    <>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-semibold">
              Ready to Submit Your Replica?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-muted-foreground">
              Please review your video before submitting. Once submitted, you
              won&apos;t be able to make any changes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-end">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Submit</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {isLoading && (
        <LoaderBlock
          isConsentLoading={isConsentLoading}
          consentProgress={consentProgress}
          isConsentSuccess={isConsentSuccess}
          isTrainingLoading={isTrainingLoading}
          trainingProgress={trainingProgress}
          isTrainingSuccess={isTrainingSuccess}
          isSubmitLoading={isSubmitLoading}
        />
      )}
      {createdReplica && (
        <ReplicaCreated replicaId={createdReplica.replica_id} />
      )}
    </>
  );
};
