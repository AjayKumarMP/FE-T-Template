import { isProd } from '@/constants';

import { IReplica, ReplicaStatus, ReplicaType } from '@/types';

export const DEFAULT_REPLICA: IReplica = {
  replica_id: isProd ? 'rb17cf590e15' : 'r257a3e4d8',
  replica_name: isProd ? 'Charlie' : 'Quinn Avatar',
  replica_type: ReplicaType.STUDIO,
  status: ReplicaStatus.COMPLETED,
  created_at: '2024-08-12T19:22:43.761Z',
  updated_at: '2024-08-13T01:44:24.433Z',
  training_progress: '100/100',
  thumbnail_video_url: isProd
    ? 'https://cdn.replica.tavus.io/17176/78459448.mp4'
    : 'https://test.cdn.replica.tavus.io/8175/177b9624.mp4',
  is_recommended: false,
};

export const SAMPLE_VIDEOS = [
  {
    url: 'https://cdn.replica.tavus.io/20848/5dfbbdf9.mp4',
  },
  {
    url: 'https://cdn.replica.tavus.io/20283/9de1f64e.mp4',
  },
  {
    url: 'https://cdn.replica.tavus.io/20426/12dfe205.mp4',
  },
];

export const SAMPLE_AUDIOS = [
  {
    title: 'Sample Audio 1',
    url: 'https://cdn.replica.tavus.io/sample-audios/c622010fee.mp3',
  },
  {
    title: 'Sample Audio 2',
    url: 'https://cdn.replica.tavus.io/sample-audios/f9ded6d303.mp3',
  },
];

export const PREVIEW_TAB_VIDEOS = SAMPLE_VIDEOS.slice(0, 3);
export const PREVIEW_TAB_AUDIOS = SAMPLE_AUDIOS.slice(0, 2);

export const isPreviewTabVideo = (url: string) =>
  PREVIEW_TAB_VIDEOS.some(video => video.url === url);

export const isPreviewTabAudio = (url: string) =>
  PREVIEW_TAB_AUDIOS.some(audio => audio.url === url);
