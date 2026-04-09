import { useMutation } from '@tanstack/react-query';
import { AxiosProgressEvent } from 'axios';

import { UPLOAD_AUDIO_BUCKET_NAME } from '@/constants/env.constants';
import { portalApi } from '@/utils';

import { useProgress } from './useProgress.hook';

type onUploadProgress = (progress: AxiosProgressEvent) => void;

const uploadFile = ({
  file,
  bucket = UPLOAD_AUDIO_BUCKET_NAME,
  onUploadProgress,
}: {
  file: File;
  bucket?: string;
  onUploadProgress?: onUploadProgress;
}) => {
  const formData = new FormData();

  const extStartsFromIndex = file.name.lastIndexOf('.');
  const [fileName, extension] = [
    file.name.slice(0, extStartsFromIndex),
    file.name.slice(extStartsFromIndex + 1),
  ];
  const newName = `${fileName}-${new Date().toISOString()}.${extension}`;
  const _file = new File([file], newName, { type: file.type });

  formData.append('file', _file);

  return portalApi.post<unknown, string>(
    `/v1/uploads/file/${bucket}`,
    formData,
    {
      onUploadProgress,
    },
  );
};

export const useUploadFileMutation = (mutationKey = 'uploadFile') =>
  useMutation({
    mutationKey: [mutationKey],
    mutationFn: uploadFile,
  });

export const useUploadFileWithProgressMutation = (
  mutationKey = 'uploadFileWithProgress',
) => {
  const { onUploadProgress, progress, reset: resetProgress } = useProgress();
  const result = useMutation({
    mutationKey: [mutationKey],
    mutationFn: ({ file, bucket }: { file: File; bucket?: string }) =>
      uploadFile({ file, bucket, onUploadProgress }),
  });

  return {
    ...result,
    progress,
    resetProgress,
  };
};
