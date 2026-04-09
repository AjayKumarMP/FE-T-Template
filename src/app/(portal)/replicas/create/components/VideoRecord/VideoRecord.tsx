import React, { useCallback, useEffect, useMemo, useRef } from 'react';

import { Mic, StopCircle, Video } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { SimpleTooltip } from '@/components/ui/tooltip';

import { cn, formatTime } from '@/utils';

import { SpeakingSilencePreview } from './SpeakingSilencePreview';
import { StaticOverlay } from '../StaticOverlay';
import { VoiceLevelIndicator } from '../VoiceLevelIndicator';
import { useReplicaStore } from '../../hooks';
import { useVideoPreviewAndRecording } from '../../hooks/useVideoPreviewAndRecording.hook';
import { useVoiceLevel } from '../../hooks/useVoiceLevel.hook';

export const VideoRecord = ({
  minimumRecordTime,
  isTraining = false,
  onSubmit,
}: {
  minimumRecordTime: number;
  isTraining?: boolean;
  onSubmit: (blob: Blob) => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const setIsSilent = useReplicaStore(state => state.setIsSilent);
  const onStopRecording = useCallback(onSubmit, [onSubmit]);

  const {
    hasVideoAccess,
    hasAudioAccess,
    videoDevices,
    audioDevices,
    selectedVideoDevice,
    selectedAudioDevice,
    selectVideoDevice,
    selectAudioDevice,
    stream,
    isRecording,
    countdownValue,
    recordingTime,
    startRecording,
    stopRecording,
    cancelRecording,
    resolution,
  } = useVideoPreviewAndRecording({ onStopRecording });

  const { voiceLevel } = useVoiceLevel({ stream });

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  useEffect(() => {
    if (isTraining && recordingTime > 60) {
      setIsSilent(true);
    }
    if (isTraining && recordingTime > 120) {
      stopRecording();
    }
  }, [isTraining, recordingTime, setIsSilent, stopRecording]);

  const hasAccess = hasVideoAccess && hasAudioAccess;
  const isLowResolution = useMemo(() => {
    if (!resolution) return false;

    const { width, height } = resolution;

    const isPortrait = height > width;

    const [minWidth, minHeight] = [1280, 720];

    return isPortrait
      ? height < minWidth || width < minHeight
      : width < minWidth || height < minHeight;
  }, [resolution]);

  const handleStopRecording = () => {
    setIsSilent(false);
    stopRecording();
  };

  const handleCancelRecording = () => {
    setIsSilent(false);
    cancelRecording();
  };

  return (
    <div className="mt-6 flex flex-col items-center justify-center">
      <div className="relative flex aspect-video size-full max-w-[35.25rem] items-center justify-center overflow-hidden rounded-md border bg-secondary-foreground">
        {countdownValue !== null && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[rgba(2,6,23,0.66)] text-2xl font-semibold text-white/90 backdrop-blur-[2px]">
            <span>Get ready!</span>
            <span>Your recording will start in</span>
            <span className="mt-4 text-7xl">{countdownValue}</span>
          </div>
        )}

        {hasAccess && !(countdownValue !== null) && <StaticOverlay />}
        {hasAccess ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="aspect-video object-contain"
          ></video>
        ) : (
          <div className="rounded-md border bg-background px-4 py-2.5 text-sm font-medium text-primary">
            Turn on Camera & Microphone
          </div>
        )}
        {isRecording && !isTraining && (
          <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs text-foreground">
            <div
              className={cn('size-2 rounded-full bg-destructive', {
                'bg-success': recordingTime > minimumRecordTime,
              })}
            />
            {formatTime(recordingTime)}
          </div>
        )}
        {isRecording && isTraining && (
          <div className="absolute left-4 top-4 flex flex-row gap-1.5">
            <div className="flex min-w-33 items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-semibold text-foreground">
              <div
                className={cn(
                  'flex size-4 items-center justify-center rounded-full text-xs font-semibold text-secondary-foreground',
                  {
                    'bg-progress': recordingTime <= 60,
                    'bg-success': recordingTime > 60,
                  },
                )}
              >
                1
              </div>
              <span>Speaking:</span>
              {formatTime(Math.min(recordingTime, 60))}
            </div>

            <div className="flex min-w-29 items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-semibold text-foreground">
              <div
                className={cn(
                  'flex size-4 items-center justify-center rounded-full text-xs font-semibold text-secondary-foreground',
                  {
                    'bg-muted text-muted-foreground': recordingTime <= 60,
                    'bg-progress': recordingTime > 60 && recordingTime <= 120,
                    'bg-success': recordingTime > 120,
                  },
                )}
              >
                2
              </div>
              <span>Silent:</span>
              {recordingTime < 60 ? '0:00' : formatTime(recordingTime - 60)}
            </div>
          </div>
        )}
        {hasAccess && !isRecording && (
          <>
            {isLowResolution ? (
              <div
                className={`absolute inset-x-4 top-4 flex items-center gap-1.5 rounded-md bg-white/25 p-2 py-1 text-xs font-semibold text-white backdrop-blur-sm`}
              >
                Video Quality less than 720p, please check your camera settings
                or record and upload a video
              </div>
            ) : (
              <SpeakingSilencePreview isTraining={isTraining} />
            )}
          </>
        )}
        {hasAccess && (
          <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
            <VoiceLevelIndicator voiceLevel={voiceLevel} />
            {resolution && (
              <div className="absolute left-8 top-1 flex items-center gap-1.5 rounded-md bg-white/25 p-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {resolution.label}
              </div>
            )}
            {!isRecording && (
              <div className="flex items-center justify-center gap-2">
                <Select
                  value={selectedVideoDevice?.deviceId}
                  onValueChange={e => {
                    const device = videoDevices.find(
                      device => device.deviceId === e,
                    );
                    selectVideoDevice(device!);
                  }}
                >
                  <SelectTrigger className="h-8 rounded-md border-none bg-white/25 p-2 text-white backdrop-blur-sm">
                    <span>
                      <Video size={16} className="mr-1.5" />
                    </span>
                  </SelectTrigger>
                  <SelectContent>
                    {videoDevices.map(device => (
                      <SelectItem key={device.deviceId} value={device.deviceId}>
                        {device.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={selectedAudioDevice?.deviceId}
                  onValueChange={e => {
                    const device = audioDevices.find(
                      device => device.deviceId === e,
                    );
                    selectAudioDevice(device!);
                  }}
                >
                  <SelectTrigger className="h-8 rounded-md border-none bg-white/25 p-2 text-white backdrop-blur-sm">
                    <span>
                      <Mic size={16} className="mr-1.5" />
                    </span>
                  </SelectTrigger>
                  <SelectContent>
                    {audioDevices.map(device => (
                      <SelectItem key={device.deviceId} value={device.deviceId}>
                        {device.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="mt-6">
        {!isRecording && countdownValue === null && (
          <Button onClick={startRecording} disabled={isLowResolution}>
            Start Recording
          </Button>
        )}
        {isRecording && (
          <div className="flex gap-4">
            <Button onClick={handleCancelRecording} variant="outline">
              Cancel Recording
            </Button>
            <SimpleTooltip
              disabled={recordingTime > minimumRecordTime}
              tooltipContent={`Video must be at least ${minimumRecordTime} seconds long to submit`}
            >
              <div>
                <Button
                  onClick={handleStopRecording}
                  disabled={recordingTime < minimumRecordTime}
                >
                  <StopCircle /> Stop Recording
                </Button>
              </div>
            </SimpleTooltip>
          </div>
        )}
      </div>
    </div>
  );
};
