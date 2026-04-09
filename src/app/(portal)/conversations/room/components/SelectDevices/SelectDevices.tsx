import { useCallback, useState } from 'react';

import {
  useAudioTrack,
  useDaily,
  useDailyEvent,
  useDevices,
  useLocalSessionId,
  useVideoTrack,
} from '@daily-co/daily-react';
import { Mic, MicOff, VideoIcon, VideoOff } from 'lucide-react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';

export const SelectDevice = ({
  value,
  devices,
  disabled,
  onChange,
}: {
  value: string | undefined;
  devices: { device: MediaDeviceInfo }[];
  disabled: boolean;
  onChange: (value: string) => void;
}) => {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger className="absolute right-0 top-0 h-10 w-8 rounded-md border-none bg-accent px-2 backdrop-blur focus:ring-0 focus:ring-accent focus:ring-offset-0"></SelectTrigger>
      <SelectContent className="z-10">
        {devices.map(({ device }) => (
          <SelectItem key={device.deviceId} value={device.deviceId}>
            {device.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export const SelectDevices = () => {
  const daily = useDaily();
  const {
    currentCam,
    currentMic,
    microphones,
    cameras,
    setMicrophone,
    setCamera,
    camState,
    micState,
  } = useDevices();
  const isCameraReady = camState === 'granted';
  const isMicReady = micState === 'granted';
  const localSessionId = useLocalSessionId();
  const localVideo = useVideoTrack(localSessionId);
  const localAudio = useAudioTrack(localSessionId);
  const isCameraEnabled = !localVideo.isOff;
  const isMicEnabled = !localAudio.isOff;

  const [getUserMediaError, setGetUserMediaError] = useState(false);

  useDailyEvent(
    'camera-error',
    useCallback(() => {
      setGetUserMediaError(true);
    }, []),
  );

  const toggleCamera = () => {
    daily?.setLocalVideo(!isCameraEnabled);
  };

  const toggleMicrophone = () => {
    daily?.setLocalAudio(!isMicEnabled);
  };

  return (
    <div className="flex items-center justify-end gap-2.5">
      <div className="flex items-center justify-center">
        <button
          onClick={toggleCamera}
          className={`relative h-10 rounded-md bg-accent p-2 pl-2.5 pr-8 backdrop-blur`}
          disabled={getUserMediaError || !isCameraReady}
        >
          {isCameraEnabled ? (
            <VideoIcon className="size-5" />
          ) : (
            <VideoOff className="size-5" />
          )}
          <SelectDevice
            value={currentCam?.device?.deviceId}
            devices={cameras}
            disabled={getUserMediaError || !isCameraReady}
            onChange={val => setCamera(val)}
          />
        </button>
      </div>
      <div className="flex items-center justify-center">
        <button
          onClick={toggleMicrophone}
          className={`relative h-10 rounded-md bg-accent p-2 pl-2.5 pr-8 backdrop-blur`}
          disabled={getUserMediaError || !isMicReady}
        >
          {isMicEnabled ? (
            <Mic className="size-5" />
          ) : (
            <MicOff className="size-5" />
          )}
          <SelectDevice
            value={currentMic?.device?.deviceId}
            devices={microphones}
            disabled={getUserMediaError || !isMicReady}
            onChange={val => setMicrophone(val)}
          />
        </button>
      </div>
    </div>
  );
};
