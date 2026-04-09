'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  ArrowRight,
  Download,
  PauseIcon,
  PlayIcon,
  Scaling,
  Trash2,
  UploadIcon,
  Volume2Icon,
  VolumeX,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

import { AudioCard } from '@/components/AudioCard';
import { Button } from '@/components/ui/button';
import { Dropzone } from '@/components/ui/dropzone';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { toast, useToast } from '@/components/ui/use-toast';

import { cn, getVideoDuration } from '@/utils';

import {
  isPreviewTabAudio,
  isPreviewTabVideo,
  PREVIEW_TAB_AUDIOS,
  PREVIEW_TAB_VIDEOS,
} from '../constants';
import {
  useCreateLipsyncVideoFilesStore,
  useCreateLipsyncVideoFormStore,
} from '../hooks';

const MAX_FILE_SIZE = 500 * 1024 * 1024;

const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const VideoUrlInput = () => {
  const [value, setValue] = useState('');
  const [originalVideoUrl, set] = useCreateLipsyncVideoFormStore(
    useShallow(store => [store.originalVideoUrl, store.set]),
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    if (isPreviewTabVideo(originalVideoUrl)) set({ originalVideoUrl: '' });
    if (isPreviewTabVideo(e.target.value))
      set({ originalVideoUrl: e.target.value });
  };

  useEffect(() => {
    if (isPreviewTabVideo(originalVideoUrl)) setValue(originalVideoUrl);
  }, [originalVideoUrl]);

  const handleClick = () => {
    if (!isValidUrl(value))
      return toast({
        title: 'Invalid URL',
        description: 'Please enter a valid URL',
        variant: 'error',
      });

    set({ originalVideoUrl: value });
    setValue('');
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleClick();
  };

  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  /*TODO: move to secondary foreground*/
  return (
    <div
      className="w-full cursor-default rounded border border-transparent dark:border-border dark:bg-transparent"
      onClick={handleWrapperClick}
    >
      <Label className="sr-only mb-2 cursor-pointer" htmlFor="originalVideoUrl">
        Video URL
      </Label>
      <div className="relative w-full">
        <Input
          type="url"
          value={value}
          onChange={handleChange}
          placeholder="https://storage.com/video.mp4"
          name="originalVideoUrl"
          id="originalVideoUrl"
          className="w-full pr-10"
          onKeyDown={handleKeyDown}
        />
        {value && !isPreviewTabVideo(originalVideoUrl) && (
          <Button
            type="button"
            onClick={handleClick}
            className="absolute right-1 top-1/2 size-8 -translate-y-1/2 p-0"
          >
            <ArrowRight size={16} />
          </Button>
        )}
      </div>
    </div>
  );
};

const UploadVideoPreview = ({
  url,
  onDeleteClick,
  onDownloadClick,
}: {
  url: string;
  onDeleteClick: () => void;
  onDownloadClick: () => void;
}) => {
  return (
    <div className="relative h-full max-h-83 overflow-hidden rounded-sm border bg-secondary-foreground">
      <video
        src={url}
        className="aspect-video size-full object-contain"
        controls
      />
      <div className="absolute right-4 top-4 flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="card"
          size="icon-sm"
          onClick={onDownloadClick}
        >
          <Download className="size-4" />
        </Button>
        <Button
          type="button"
          variant="card"
          size="icon-sm"
          onClick={onDeleteClick}
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
};

const SampleVideo = ({
  url,
  isMuted,
  handleToggleMute,
  onSelect,
  isSelected,
}: {
  url: string;
  isMuted: boolean;
  handleToggleMute: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSelect: (url: string) => void;
  isSelected: boolean;
}) => {
  const ref = useRef<HTMLVideoElement>(null);

  const handleFullScreen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const video = ref.current;
    if (video?.requestFullscreen) {
      void video.requestFullscreen();
    }
  };

  const handleMouseEnter = () => {
    void ref.current?.play();
  };

  const handleMouseLeave = () => {
    ref.current?.pause();
  };

  const handleSelect = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onSelect(url);
  };

  return (
    <div
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-md border bg-secondary-foreground',
        {
          'ring-[1.5px] ring-primary ring-offset-2': isSelected,
        },
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleSelect}
    >
      <video
        ref={ref}
        className="aspect-video size-full max-h-27 rounded-md bg-black object-contain"
        muted={isMuted}
        loop
      >
        <source src={url} type="video/mp4" />
      </video>
      <div className="absolute right-2 top-2 hidden flex-col gap-2 group-hover:flex">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="card"
                size="icon-xs"
                onClick={handleToggleMute}
                className="rounded-full"
              >
                {isMuted ? (
                  <VolumeX className="size-5" />
                ) : (
                  <Volume2Icon className="size-5" />
                )}
                <span className="sr-only">Toggle Mute</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="max-w-[40ch]">Toggle Mute</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="card"
                size="icon-xs"
                onClick={handleFullScreen}
                className="rounded-full"
              >
                <Scaling className="size-5" />
                <span className="sr-only">Toggle Fullscreen</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="max-w-[40ch]">Toggle Fullscreen</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
};

const SamplesVideoLibrary = ({
  selectedUrl,
  onSelect,
}: {
  selectedUrl?: string;
  onSelect: (url: string) => void;
}) => {
  const [isMuted, setIsMuted] = useState(true);

  const handleToggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    setIsMuted(!isMuted);
  };

  return (
    <div className="mb-10 grid grid-cols-3 gap-5">
      {PREVIEW_TAB_VIDEOS.map(video => (
        <SampleVideo
          key={video.url}
          url={video.url}
          isSelected={selectedUrl === video.url}
          isMuted={isMuted}
          handleToggleMute={handleToggleMute}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

const SamplesAudioLibrary = ({
  selectedUrl,
  onSelect,
}: {
  selectedUrl?: string;
  onSelect: (url: string) => void;
}) => {
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const handleTogglePlay = (url: string) => {
    setPlayingAudio(prevUrl => (prevUrl === url ? null : url));
  };

  useEffect(() => {
    let audio: HTMLAudioElement | null = null;

    if (playingAudio) {
      audio = new Audio(playingAudio);
      audio.play().catch(() => {});
    }

    return () => {
      audio?.pause();
    };
  }, [playingAudio]);

  return (
    <div className="mb-10 flex flex-col gap-4">
      {PREVIEW_TAB_AUDIOS.map(audio => (
        <SampleAudio
          key={audio.url}
          url={audio.url}
          isSelected={selectedUrl === audio.url}
          isPlaying={playingAudio === audio.url}
          handleTogglePlay={() => handleTogglePlay(audio.url)}
          onSelect={onSelect}
          title={audio.title}
        />
      ))}
    </div>
  );
};

const SampleAudio = ({
  url,
  isPlaying,
  handleTogglePlay,
  onSelect,
  isSelected,
  title,
}: {
  url: string;
  isPlaying: boolean;
  handleTogglePlay: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSelect: (url: string) => void;
  isSelected: boolean;
  title: string;
}) => {
  return (
    <div
      className={cn(
        'flex cursor-pointer items-center rounded-lg border-[1.5px] p-2.5 transition-all',
        {
          'border-primary': isSelected,
        },
      )}
      onClick={() => onSelect(url)}
    >
      <Button
        type="button"
        variant="ghost"
        className="size-8 rounded-full border-DEFAULT bg-muted p-2 text-foreground hover:border-transparent hover:bg-primary-foreground hover:text-primary"
        onClick={e => {
          e.stopPropagation(); // Prevent triggering the parent div's onClick
          handleTogglePlay(e);
        }}
      >
        {isPlaying ? (
          <PauseIcon className="size-3.5 fill-current" />
        ) : (
          <PlayIcon className="size-3.5 fill-current" />
        )}
      </Button>

      <div className="ml-2 flex-1">
        <span className="text-sm font-medium text-foreground">{title}</span>
      </div>
    </div>
  );
};

export const UploadVideoTab = () => {
  const { t } = useTranslation();
  const errorIdRef = useRef<string>();
  const { toast, dismiss } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [originalVideoUrl, setForm] = useCreateLipsyncVideoFormStore(
    useShallow(store => [store.originalVideoUrl, store.set]),
  );
  const [originalVideo, setFormFiles] = useCreateLipsyncVideoFilesStore(
    useShallow(store => [store.video, store.set]),
  );

  const handleClickUpload = () => {
    dismiss(errorIdRef.current);
    inputRef.current?.click();
  };
  const handleChange = async (files: FileList | null) => {
    dismiss(errorIdRef.current);

    const file = files?.[0];

    if (file) {
      if (file.size > MAX_FILE_SIZE)
        return handleError(
          `The file size is too large. Please upload a file smaller than ${MAX_FILE_SIZE / 1024 / 1024} MB`,
        );

      const data: Parameters<typeof setFormFiles>[0] = {
        video: { file, url: URL.createObjectURL(file) },
      };
      const duration = await getVideoDuration(file).catch(() => null);
      // TODO: add validation for audio length
      if (duration) data.video!.duration = Math.round(duration);
      setForm({ originalVideoUrl: '' });
      setFormFiles(data);
    }
  };
  const handleError = (message: string) => {
    const { id } = toast({
      title: t('ui.toast.title.error'),
      description: message,
    });

    errorIdRef.current = id;
  };

  const handleDeleteClick = () => {
    setFormFiles({ video: null });
    setForm({ originalVideoUrl: '' });
  };

  const handleSelect = (url: string) => {
    setForm({ originalVideoUrl: url });
  };

  const handleDownloadClick = () => {
    const video = originalVideo?.file;
    if (video) {
      const url = URL.createObjectURL(video);
      const a = document.createElement('a');
      a.href = url;
      a.download = video.name;
      a.click();
    }
  };

  const isShowPreview = useMemo(() => {
    if (originalVideoUrl && isPreviewTabVideo(originalVideoUrl)) return false;
    return !!(originalVideo || originalVideoUrl);
  }, [originalVideo, originalVideoUrl]);

  return (
    <div className="h-auto">
      <div className="flex items-center justify-between pb-6">
        <div className="flex items-center gap-2">
          <div className="flex size-5 items-center justify-center rounded-full bg-accent text-xs font-semibold">
            1
          </div>
          <p className="text-sm font-semibold">
            {isShowPreview
              ? 'Uploaded video'
              : 'Select or upload video to lipsync over'}
          </p>
        </div>
        {/* {!isShowPreview && (
          <Button variant="link" disabled type="button">
            All samples
          </Button>
        )} */}
      </div>
      {isShowPreview ? (
        <UploadVideoPreview
          url={originalVideo?.url || originalVideoUrl}
          onDeleteClick={handleDeleteClick}
          onDownloadClick={handleDownloadClick}
        />
      ) : (
        <div>
          <Dropzone
            className="justify-between"
            withoutNonFocusedBorder
            ref={inputRef}
            /* eslint-disable-next-line @typescript-eslint/no-misused-promises */
            onChange={handleChange}
            multiple={false}
            onError={handleError}
            invalidTypeErrorMessage="Invalid video file type provided. Please ensure that the video format is supported and is listed in our documentation."
            /*NOTE: video type added because recorded audio saves as video format*/
            accept="video/mp4, video/mov, video/avi, video/webm, quicktime/mov, video/quicktime"
          >
            <SamplesVideoLibrary
              selectedUrl={originalVideoUrl}
              onSelect={handleSelect}
            />
            <div
              className="flex h-full cursor-pointer flex-col items-start justify-start p-0"
              onClick={handleClickUpload}
            >
              <div className="mb-2.5 text-left">
                <p className="text-xs font-medium text-muted-foreground">
                  Hint: You can drag and drop files here, or provide a publicly
                  accessible download URL.
                  <br />
                  Accepted file types: mp4, mov, or avi.
                </p>
              </div>
              <div className="flex w-full gap-2">
                <VideoUrlInput />
                <Button type="button" variant="outline" size="icon-lg">
                  <UploadIcon size={16} />
                </Button>
              </div>
            </div>
          </Dropzone>
        </div>
      )}
    </div>
  );
};

const AudioUrlInput = () => {
  const [value, setValue] = useState('');
  const [sourceAudioUrl, set] = useCreateLipsyncVideoFormStore(
    useShallow(store => [store.sourceAudioUrl, store.set]),
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    if (isPreviewTabAudio(value)) set({ sourceAudioUrl: '' });
    if (isPreviewTabAudio(e.target.value))
      set({ sourceAudioUrl: e.target.value });
  };

  useEffect(() => {
    if (isPreviewTabAudio(sourceAudioUrl)) setValue(sourceAudioUrl);
  }, [sourceAudioUrl]);

  const handleClick = () => {
    if (!isValidUrl(value))
      return toast({
        title: 'Invalid URL',
        description: 'Please enter a valid URL',
        variant: 'error',
      });

    set({ sourceAudioUrl: value });
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleClick();
  };

  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  /*TODO: move to secondary foreground*/
  return (
    <div
      className="w-full cursor-default rounded border border-transparent dark:border-border dark:bg-transparent"
      onClick={handleWrapperClick}
    >
      <Label
        className="sr-only mb-2 inline-block cursor-pointer"
        htmlFor="sourceAudioUrl"
      >
        Audio URL
      </Label>
      <div className="relative w-full">
        <Input
          type="url"
          value={value}
          onChange={handleChange}
          placeholder="https://storage.com/audio.mp3"
          name="sourceAudioUrl"
          id="sourceAudioUrl"
          className="w-full pr-10"
          onKeyDown={handleKeyDown}
        />
        {value && !isPreviewTabAudio(sourceAudioUrl) && (
          <Button
            type="button"
            onClick={handleClick}
            className="absolute right-1 top-1/2 size-8 -translate-y-1/2 p-0"
          >
            <ArrowRight size={16} />
          </Button>
        )}
      </div>
    </div>
  );
};

export const UploadAudioTab = () => {
  const { t } = useTranslation();
  const errorIdRef = useRef<string>();
  const { toast, dismiss } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [sourceAudioUrl, setForm] = useCreateLipsyncVideoFormStore(
    useShallow(store => [store.sourceAudioUrl, store.set]),
  );
  const [audio, setFormFiles] = useCreateLipsyncVideoFilesStore(
    useShallow(store => [store.audio, store.set]),
  );

  const handleClickUpload = () => {
    dismiss(errorIdRef.current);
    inputRef.current?.click();
  };
  const handleChange = async (files: FileList | null) => {
    dismiss(errorIdRef.current);

    const file = files?.[0];

    if (file) {
      if (file.size > MAX_FILE_SIZE)
        return handleError(
          'The file size is too large. Please upload a file smaller than 300MB',
        );

      const data: Parameters<typeof setFormFiles>[0] = {
        audio: { file, url: URL.createObjectURL(file) },
      };
      const duration = await getVideoDuration(file).catch(() => null);
      // TODO: add validation for audio length
      if (duration) data.audio!.duration = Math.round(duration);

      setForm({ sourceAudioUrl: '' });
      setFormFiles(data);
    }
  };
  const handleError = (message: string) => {
    const { id } = toast({
      title: t('ui.toast.title.error'),
      description: message,
    });

    errorIdRef.current = id;
  };

  const handleDeleteClick = () => {
    setFormFiles({ audio: null });
    setForm({ sourceAudioUrl: '' });
  };

  const handleSelect = (url: string) => {
    setForm({ sourceAudioUrl: url });
  };

  const isShowPreview = useMemo(() => {
    if (sourceAudioUrl && isPreviewTabAudio(sourceAudioUrl)) return false;
    return !!(audio || sourceAudioUrl);
  }, [audio, sourceAudioUrl]);

  return (
    <div className="mb-4 h-full">
      <div className="flex items-center justify-between pb-6">
        <div className="flex items-center gap-2">
          <div className="flex size-5 items-center justify-center rounded-full bg-accent text-xs font-semibold">
            2
          </div>
          <p className="text-sm font-semibold">
            {isShowPreview
              ? 'Uploaded audio'
              : 'Select or upload your driving audio'}
          </p>
        </div>
        {/* {!isShowPreview && (
          <Button variant="link" disabled type="button">
            All samples
          </Button>
        )} */}
      </div>
      {isShowPreview ? (
        <AudioCard
          className="mt-0"
          url={audio?.url || sourceAudioUrl}
          duration={audio?.duration}
          // TODO: add function to extract filename from url
          name={audio?.file?.name}
          size={audio?.file?.size}
          onDeleteClick={handleDeleteClick}
        />
      ) : (
        <Dropzone
          withoutNonFocusedBorder
          className="justify-between"
          ref={inputRef}
          /* eslint-disable-next-line @typescript-eslint/no-misused-promises */
          onChange={handleChange}
          multiple={false}
          onError={handleError}
          invalidTypeErrorMessage="Invalid audio file type provided. Please ensure that the audio format is supported and is listed in our documentation."
          /*NOTE: video type added because recorded audio saves as video format*/
          accept="audio/mp3, audio/wav, audio/m4a, audio/mpeg, video/wav, video/mp3, audio/x-m4a"
        >
          <SamplesAudioLibrary
            selectedUrl={sourceAudioUrl}
            onSelect={handleSelect}
          />
          <div
            className="flex h-full cursor-pointer flex-col items-start justify-start p-0"
            onClick={handleClickUpload}
          >
            <div className="mb-2.5 text-left">
              <p className="text-xs font-medium text-muted-foreground">
                Hint: You can drag and drop files here, or provide a publicly
                accessible download URL.
                <br />
                Accepted file types: mp3, wav, or m4a.
              </p>
            </div>
            <div className="flex w-full gap-2">
              <AudioUrlInput />
              <Button type="button" variant="outline" size="icon-lg">
                <UploadIcon size={16} />
              </Button>
            </div>
          </div>
        </Dropzone>
      )}
    </div>
  );
};
