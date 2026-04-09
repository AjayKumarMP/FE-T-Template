'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import { Loader } from 'lucide-react';

import { CopyApiUrl } from '@/components/CopyApiUrl';
import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';
import { ReplicaCard, useReplicasVideoMute } from '@/components/ReplicaCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { useReplicasQuery } from '@/hooks';
import { useReplicaQueryParams } from '@/hooks/useReplicaQueryParams/useReplicaQueryParams';

import { AllTabsBlock } from './components/AllTabsBlock';
import { GetReplicaByIdInput } from './components/GetReplicaByIdInput';

import { IReplica, ReplicaStatus, ReplicaType } from '@/types';

const LIMIT = 10;

export default function ReplicasPage() {
  const { params } = useReplicaQueryParams();
  const [searchResult, setSearchResult] = useState<IReplica | null>(null);
  const {
    data: stockReplicas,
    isLoading: stockReplicasIsLoading,
    isRefetching: stockReplicasIsRefetching,
    isPlaceholderData: stockReplicasIsPlaceholderData,
    fetchNextPage: fetchNextPageStock,
    hasNextPage: hasNextPageStock,
    isFetchingNextPage: isFetchingNextPageStock,
  } = useReplicasQuery({
    refetchInterval: false,
    refetchOnWindowFocus: false,
    queryParams: {
      limit: LIMIT,
      replica_type: ReplicaType.STUDIO,
      ...params,
    },
  });

  const {
    data: personalReplicas,
    isLoading: personalReplicasIsLoading,
    isRefetching,
    isPlaceholderData,
    fetchNextPage: fetchNextPagePersonal,
    hasNextPage: hasNextPagePersonal,
    isFetchingNextPage: isFetchingNextPagePersonal,
  } = useReplicasQuery({
    refetchInterval(query) {
      if (
        query.state.data?.pages
          ?.map(page => page.data)
          ?.flat()
          ?.some(({ status }) => status === ReplicaStatus.STARTED)
      ) {
        return 30 * 1000;
      }
      // to keep the data up to date
      return 5 * 60 * 1000;
    },
    refetchOnWindowFocus: true,
    queryParams: {
      limit: LIMIT,
      replica_type: ReplicaType.PERSONAL,
    },
  });
  const { isMuted, toggleMute, onMuteChange } = useReplicasVideoMute();

  const handleLoadMoreStock = () => {
    void fetchNextPageStock();
  };

  const handleLoadMorePersonal = () => {
    void fetchNextPagePersonal();
  };

  const stockReplicasData = useMemo(() => {
    return stockReplicas?.pages
      ?.map(page => page.data)
      .flat()
      .filter(
        replica => !replica.replica_name.toLowerCase().includes('deprecated'),
      );
    // TODO: temp solution to filter out deprecated replicas
  }, [stockReplicas]);

  const personalReplicasData = useMemo(() => {
    return personalReplicas?.pages?.map(page => page.data).flat();
  }, [personalReplicas]);

  const backgroundRefetching =
    (!isPlaceholderData && isRefetching && !personalReplicasIsLoading) ||
    (!stockReplicasIsPlaceholderData &&
      stockReplicasIsRefetching &&
      !stockReplicasIsLoading);

  const totalStockReplicas = stockReplicas?.pages?.[0]?.total_count || 0;
  const totalPersonalReplicas = personalReplicas?.pages?.[0]?.total_count || 0;

  return (
    <Layout>
      <LayoutHeader title={'Replica Library'}>
        <CopyApiUrl type="GET" url="replica" className="hidden sm:flex" />
        <LayoutHeaderButtonsBlock>
          <ReadDocsButton to="replicaLibrary" />
          <Button asChild>
            <Link href="/replicas/create">Create Replica</Link>
          </Button>
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <LayoutWrapper>
        <GetReplicaByIdInput setSearchResult={setSearchResult} />
        <Tabs defaultValue="all" className="relative w-full">
          {!searchResult && (
            <TabsList className="mb-6 border">
              <TabsTrigger value="all">All Replicas</TabsTrigger>
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="studio">Stock</TabsTrigger>
            </TabsList>
          )}
          {backgroundRefetching && (
            <div className="absolute right-2 top-2">
              <Loader className="size-6 animate-spin" />
            </div>
          )}
          {searchResult ? (
            <div className="mb-6 grid grid-cols-[repeat(auto-fill,_minmax(276px,_1fr))] gap-6">
              <ReplicaCard
                isMuted={isMuted}
                toggleMute={toggleMute}
                onMuteChange={onMuteChange}
                key={searchResult.replica_id}
                replica={searchResult}
              />
            </div>
          ) : (
            <AllTabsBlock
              personalReplicasData={personalReplicasData}
              stockReplicasData={stockReplicasData}
              stockReplicasIsLoading={stockReplicasIsLoading}
              isMuted={isMuted}
              toggleMute={toggleMute}
              onMuteChange={onMuteChange}
              hasNextPagePersonal={hasNextPagePersonal}
              handleLoadMorePersonal={handleLoadMorePersonal}
              isFetchingNextPagePersonal={isFetchingNextPagePersonal}
              hasNextPageStock={hasNextPageStock}
              handleLoadMoreStock={handleLoadMoreStock}
              isFetchingNextPageStock={isFetchingNextPageStock}
              totalReplicasPersonal={totalPersonalReplicas}
              totalReplicasStock={totalStockReplicas}
            />
          )}
        </Tabs>
      </LayoutWrapper>
    </Layout>
  );
}
