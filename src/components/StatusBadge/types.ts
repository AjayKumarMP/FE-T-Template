import {
  ConversationStatus,
  LipsyncVideoStatus,
  ReplicaStatus,
  VideoStatus,
} from '@/types';

export interface StatusBadgeProps {
  status: VideoStatus | ReplicaStatus | ConversationStatus | LipsyncVideoStatus;
}
