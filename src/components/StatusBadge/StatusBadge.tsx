import { FC } from 'react';

import { InfoIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge, BadgeProps } from '@/components/ui/badge';

import { StatusBadgeProps } from './types';

import {
  ConversationStatus,
  LipsyncVideoStatus,
  ReplicaStatus,
  VideoStatus,
} from '@/types';

const statusTextMap: {
  [key in
    | VideoStatus
    | ReplicaStatus
    | ConversationStatus
    | LipsyncVideoStatus]: string;
} = {
  [VideoStatus.GENERATING]: 'general.statusBadge.generating',
  [VideoStatus.QUEUED]: 'general.statusBadge.generating',
  [VideoStatus.READY]: 'general.statusBadge.ready',
  [VideoStatus.ERROR]: 'general.statusBadge.error',
  [VideoStatus.DELETED]: 'general.statusBadge.error',
  [ReplicaStatus.STARTED]: 'general.statusBadge.training',
  [ReplicaStatus.COMPLETED]: 'general.statusBadge.completed',
  [ConversationStatus.ACTIVE]: 'general.statusBadge.active',
  [ConversationStatus.ENDED]: 'general.statusBadge.ended',
  [LipsyncVideoStatus.GENERATING]: 'general.statusBadge.generating',
  // NOTE: lipsync statuses have similar statuses as video statuses
  // [LipsyncVideoStatus.READY]: 'general.statusBadge.ready',
  // [LipsyncVideoStatus.ERROR]: 'general.statusBadge.error',
  // [LipsyncVideoStatus.DELETED]: 'general.statusBadge.error',
};

const badgeVariantMap: {
  [key in
    | VideoStatus
    | ReplicaStatus
    | ConversationStatus
    | LipsyncVideoStatus]: string;
} = {
  [VideoStatus.GENERATING]: 'progress',
  [VideoStatus.QUEUED]: 'progress',
  [VideoStatus.READY]: 'success',
  [VideoStatus.ERROR]: 'error',
  [VideoStatus.DELETED]: 'general.statusBadge.error',
  [ReplicaStatus.STARTED]: 'progress',
  [ReplicaStatus.COMPLETED]: 'success',
  [ConversationStatus.ACTIVE]: 'progress',
  [ConversationStatus.ENDED]: 'success',
  [LipsyncVideoStatus.GENERATING]: 'progress',
  // NOTE: lipsync statuses have similar statuses as video statuses
  // [LipsyncVideoStatus.READY]: 'success',
  // [LipsyncVideoStatus.ERROR]: 'error',
  // [LipsyncVideoStatus.DELETED]: 'general.statusBadge.error',
};

const StatusBadge: FC<StatusBadgeProps> = ({ status }) => {
  const { t } = useTranslation();
  return (
    <Badge variant={badgeVariantMap[status] as BadgeProps['variant']}>
      {t(statusTextMap[status])}
      {(status === VideoStatus.ERROR || status === ReplicaStatus.ERROR) && (
        <InfoIcon className="ml-1 size-4 text-destructive" />
      )}
    </Badge>
  );
};

export { StatusBadge };
