'use client';

import { TabsContent } from '@/components/ui/tabs';

import { ReplicaBlock } from './ReplicaBlock';

import { IReplica } from '@/types';

export const AllTabsBlock = ({
  personalReplicasData,
  stockReplicasData,
  stockReplicasIsLoading,
  isMuted,
  toggleMute,
  onMuteChange,
  hasNextPagePersonal,
  handleLoadMorePersonal,
  isFetchingNextPagePersonal,
  hasNextPageStock,
  handleLoadMoreStock,
  isFetchingNextPageStock,
  totalReplicasPersonal,
  totalReplicasStock,
}: {
  personalReplicasData?: IReplica[];
  stockReplicasData?: IReplica[];
  stockReplicasIsLoading: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  onMuteChange: (isMuted: boolean) => void;
  hasNextPagePersonal: boolean;
  handleLoadMorePersonal: () => void;
  isFetchingNextPagePersonal: boolean;
  hasNextPageStock: boolean;
  handleLoadMoreStock: () => void;
  isFetchingNextPageStock: boolean;
  totalReplicasPersonal: number;
  totalReplicasStock: number;
}) => {
  return (
    <>
      <TabsContent value="all" tabIndex={-1}>
        <div className="space-y-10">
          <ReplicaBlock
            title="Personal Replicas"
            replicas={personalReplicasData}
            isLoading={stockReplicasIsLoading}
            isPersonalReplicas
            isMuted={isMuted}
            toggleMute={toggleMute}
            onMuteChange={onMuteChange}
            onLoadMore={
              hasNextPagePersonal ? handleLoadMorePersonal : undefined
            }
            isFetchingNextPage={isFetchingNextPagePersonal}
            totalReplicas={totalReplicasPersonal}
          />
          <ReplicaBlock
            title="Stock Replicas"
            replicas={stockReplicasData}
            isLoading={stockReplicasIsLoading}
            isMuted={isMuted}
            toggleMute={toggleMute}
            onMuteChange={onMuteChange}
            onLoadMore={hasNextPageStock ? handleLoadMoreStock : undefined}
            isFetchingNextPage={isFetchingNextPageStock}
            totalReplicas={totalReplicasStock}
          />
        </div>
      </TabsContent>
      <TabsContent value="personal" tabIndex={-1}>
        <ReplicaBlock
          title="Personal Replicas"
          replicas={personalReplicasData}
          isLoading={stockReplicasIsLoading}
          isPersonalReplicas
          isMuted={isMuted}
          toggleMute={toggleMute}
          onMuteChange={onMuteChange}
          onLoadMore={hasNextPagePersonal ? handleLoadMorePersonal : undefined}
          isFetchingNextPage={isFetchingNextPagePersonal}
          totalReplicas={totalReplicasPersonal}
        />
      </TabsContent>
      <TabsContent value="studio" tabIndex={-1}>
        <ReplicaBlock
          title="Stock Replicas"
          replicas={stockReplicasData}
          isLoading={stockReplicasIsLoading}
          isMuted={isMuted}
          toggleMute={toggleMute}
          onMuteChange={onMuteChange}
          onLoadMore={hasNextPageStock ? handleLoadMoreStock : undefined}
          isFetchingNextPage={isFetchingNextPageStock}
          totalReplicas={totalReplicasStock}
        />
      </TabsContent>
    </>
  );
};
