import React, { useCallback } from 'react';

import { toast } from '@/components/ui/use-toast';

import { ScriptBlock } from '../ScriptBlock';
import { VideoPreview } from '../VideoPreview';
import { VideoRecord } from '../VideoRecord';
import { useReplicaStore } from '../../hooks';

const VideoRecorderComponent = () => {
  const set = useReplicaStore(state => state.set);
  const isSilent = useReplicaStore(state => state.isSilent);
  const setIsSilent = useReplicaStore(state => state.setIsSilent);

  const onStopRecording = useCallback(
    (blob: Blob) => {
      setIsSilent(false);
      if (blob.size === 0) {
        toast({
          title: 'Video Save Error',
          description:
            'It looks like your browser is having trouble saving the recorded video, please try upload file directly',
          variant: 'error',
          duration: 5000,
        });
        return;
      }

      const ext = blob.type.split('/')[1];
      const data: Parameters<typeof set>[0] = {
        trainingRecordFile: new File([blob], `${Date.now()}consent.${ext}`, {
          type: blob.type,
        }),
      };

      set(data);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [set],
  );

  return (
    <div className="flex-1">
      {!isSilent ? (
        <ScriptBlock />
      ) : (
        <div className="flex h-[16.8125rem] flex-col items-center justify-center gap-0.5 rounded-md border p-4">
          <h3 className="text-2xl font-semibold text-foreground">
            Silent Mode
          </h3>
          <p className="text-base font-semibold text-muted-foreground">
            For the next 1 minute, please remain silent with your lips closed
            and minimize any large head or body movement.
          </p>
        </div>
      )}
      <VideoRecord
        isTraining
        minimumRecordTime={60}
        onSubmit={onStopRecording}
      />
    </div>
  );
};

export const VideoRecorderTraining = () => {
  const trainingRecordFile = useReplicaStore(state => state.trainingRecordFile);
  const set = useReplicaStore(state => state.set);
  const completeStep = useReplicaStore(state => state.completeStep);
  const setActiveStep = useReplicaStore(state => state.setActiveStep);
  const handleDelete = () => {
    set({ trainingRecordFile: null });
  };

  const handleConfirm = () => {
    completeStep('training');
    setActiveStep('generating');
  };

  const handleDownload = () => {
    if (!trainingRecordFile) return;
    const url = URL.createObjectURL(trainingRecordFile);
    const a = document.createElement('a');
    a.href = url;
    a.download = trainingRecordFile.name;
    a.click();
    URL.revokeObjectURL(url);
    a.remove();
  };

  return (
    <>
      {trainingRecordFile ? (
        <VideoPreview
          file={trainingRecordFile}
          onDelete={handleDelete}
          checkTitle="Confirm these Training video requirements"
          onConfirm={handleConfirm}
          onDownload={handleDownload}
        />
      ) : (
        <VideoRecorderComponent />
      )}
    </>
  );
};
