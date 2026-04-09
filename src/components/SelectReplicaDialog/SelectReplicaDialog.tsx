import { FC, useEffect, useMemo, useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { replicaTabs } from '@/app/(portal)/usage/constants';
import { useReplicasQuery } from '@/hooks';
import { useReplicaQueryParams } from '@/hooks/useReplicaQueryParams/useReplicaQueryParams';

import { GetReplicaByIdSearch } from './components/GetReplicaById';
import { SelectReplicaBlock } from './components/SelectReplicaBlock';
import { SelectReplicaDialogProps } from './types';
import { ReplicaCard, useReplicasVideoMute } from '../ReplicaCard';
import { Button } from '../ui/button';

import { IReplica, ReplicaStatus, ReplicaType } from '@/types';
const LIMIT = 10;

const SelectReplicaDialog: FC<SelectReplicaDialogProps> = ({
  defaultValue = '',
  value = '',
  children,
  onChange,
}) => {
  const { params } = useReplicaQueryParams();

  const {
    data: stockReplicas,
    isLoading: stockReplicasIsLoading,
    fetchNextPage: fetchNextPageStock,
    hasNextPage: hasNextPageStock,
    isFetchingNextPage: isFetchingNextPageStock,
  } = useReplicasQuery({
    refetchInterval: false,
    queryParams: {
      limit: LIMIT,
      replica_type: ReplicaType.STUDIO,
      ...params,
    },
  });

  const {
    data: personalReplicas,
    isLoading: personalReplicasIsLoading,
    fetchNextPage: fetchNextPagePersonal,
    hasNextPage: hasNextPagePersonal,
    isFetchingNextPage: isFetchingNextPagePersonal,
  } = useReplicasQuery({
    queryParams: {
      limit: LIMIT,
      replica_type: ReplicaType.PERSONAL,
    },
  });
  const { isMuted, toggleMute, onMuteChange } = useReplicasVideoMute();
  const [open, setOpen] = useState(false);
  const [selectedReplicaId, setSelectedReplicaId] = useState<
    IReplica['replica_id']
  >(defaultValue || value);
  const [searchResult, setSearchedData] = useState<IReplica | null>(null);

  useEffect(() => {
    if (value) setSelectedReplicaId(value);
  }, [value]);

  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (searchResult) setSearchedData(null);
    if (!open && selectedReplicaId !== value) setSelectedReplicaId(value);
  };

  const handleSelect = (replica: IReplica) => {
    setSelectedReplicaId(replica?.replica_id);
  };

  const handleSubmit = () => {
    if (selectedReplicaId !== value) onChange(selectedReplicaId);
    if (searchResult) setSearchedData(null);
    setOpen(false);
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
    return personalReplicas?.pages
      ?.map(page => page.data)
      ?.flat()
      ?.filter(replica => replica.status === ReplicaStatus.COMPLETED);
  }, [personalReplicas]);

  const totalStockReplicas = stockReplicas?.pages?.[0]?.total_count || 0;
  const totalPersonalReplicas = personalReplicas?.pages?.[0]?.total_count || 0;

  const handleLoadMoreStock = () => {
    void fetchNextPageStock();
  };

  const handleLoadMorePersonal = () => {
    void fetchNextPagePersonal();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild onClick={handleOpen}>
        {children}
      </DialogTrigger>
      <DialogContent className="mx-auto h-[80vh] w-[90%] max-w-screen-lg overflow-hidden p-0">
        <div className="relative flex h-[inherit] max-h-full max-w-[inherit] flex-col justify-between">
          <div className="flex size-full flex-col gap-6 overflow-auto p-4 pb-20">
            <DialogHeader className="border-b pb-4">
              <DialogTitle className="text-left text-xl font-semibold">
                Pick a Replica
              </DialogTitle>
            </DialogHeader>
            <Tabs defaultValue="all">
              {!searchResult && (
                <TabsList className="mb-4 flex lg:max-w-lg">
                  {replicaTabs?.map(tab => (
                    <TabsTrigger
                      key={tab?.value}
                      value={tab?.value}
                      className="flex-1 basis-1/3 text-center text-foreground sm:basis-auto"
                    >
                      {tab?.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              )}
              <div className="pb-4">
                <GetReplicaByIdSearch setSearchedData={setSearchedData} />
              </div>
              {searchResult ? (
                <div className="my-6 md:w-[290px]">
                  <ReplicaCard
                    isSelectable
                    isMuted={isMuted}
                    toggleMute={toggleMute}
                    onMuteChange={onMuteChange}
                    key={searchResult.replica_id}
                    replica={searchResult}
                    onSelect={handleSelect}
                    selected={selectedReplicaId === searchResult.replica_id}
                  />
                </div>
              ) : (
                <>
                  <TabsContent value="all" tabIndex={-1}>
                    <div className="space-y-8">
                      <SelectReplicaBlock
                        title="Personal Replicas"
                        replicas={personalReplicasData}
                        isLoading={personalReplicasIsLoading}
                        isPersonalReplicas
                        isMuted={isMuted}
                        toggleMute={toggleMute}
                        onMuteChange={onMuteChange}
                        onSelect={handleSelect}
                        selectedReplicaId={selectedReplicaId}
                        onLoadMore={
                          hasNextPagePersonal
                            ? handleLoadMorePersonal
                            : undefined
                        }
                        isFetchingNextPage={isFetchingNextPagePersonal}
                        totalReplicas={totalPersonalReplicas}
                      />
                      <SelectReplicaBlock
                        title="Stock Replicas"
                        replicas={stockReplicasData}
                        isLoading={stockReplicasIsLoading}
                        isMuted={isMuted}
                        toggleMute={toggleMute}
                        onMuteChange={onMuteChange}
                        onSelect={handleSelect}
                        selectedReplicaId={selectedReplicaId}
                        onLoadMore={
                          hasNextPageStock ? handleLoadMoreStock : undefined
                        }
                        isFetchingNextPage={isFetchingNextPageStock}
                        totalReplicas={totalStockReplicas}
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="personal" tabIndex={-1}>
                    <SelectReplicaBlock
                      title="Personal Replicas"
                      replicas={personalReplicasData}
                      isLoading={personalReplicasIsLoading}
                      isPersonalReplicas
                      isMuted={isMuted}
                      toggleMute={toggleMute}
                      onMuteChange={onMuteChange}
                      onSelect={handleSelect}
                      selectedReplicaId={selectedReplicaId}
                      onLoadMore={
                        hasNextPagePersonal ? handleLoadMorePersonal : undefined
                      }
                      isFetchingNextPage={isFetchingNextPagePersonal}
                      totalReplicas={totalPersonalReplicas}
                    />
                  </TabsContent>
                  <TabsContent value="studio" tabIndex={-1}>
                    <SelectReplicaBlock
                      title="Stock Replicas"
                      replicas={stockReplicasData}
                      isLoading={stockReplicasIsLoading}
                      isMuted={isMuted}
                      toggleMute={toggleMute}
                      onMuteChange={onMuteChange}
                      onSelect={handleSelect}
                      selectedReplicaId={selectedReplicaId}
                      onLoadMore={
                        hasNextPageStock ? handleLoadMoreStock : undefined
                      }
                      isFetchingNextPage={isFetchingNextPageStock}
                      totalReplicas={totalStockReplicas}
                    />
                  </TabsContent>
                </>
              )}
            </Tabs>
          </div>
          <DialogFooter className="sticky bottom-0 flex-row justify-end border-t bg-background py-3 pr-6">
            <Button
              onClick={handleClose}
              className="ml-auto mr-2 lg:hidden"
              variant="outline"
            >
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Select</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { SelectReplicaDialog };
