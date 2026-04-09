import { useState } from 'react';

import { Loader, Search, SearchIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

import { useReplicaQuery } from '@/hooks/useReplicas/useReplicaQuery';

import { IReplica } from '@/types';

const REPLICA_ID_LIMIT = 10;

const GetReplicaByIdSearch = ({
  setSearchedData,
}: {
  setSearchedData: (replica: IReplica | null) => void;
}) => {
  const [replicaId, setreplicaId] = useState('');
  const {
    data: replica,
    refetch,
    isFetching,
  } = useReplicaQuery(replicaId, {
    enabled: false,
    retry: false,
  });

  const handleInputChange = (value: string = '') => {
    if (value.length === 0) {
      setreplicaId('');
      setSearchedData(null);
      return;
    }
    setreplicaId(value);
  };

  const invalidVlueToast = () => {
    toast({
      title: 'Invalid replica ID',
      description: 'Please enter a valid replica ID',
      variant: 'error',
    });
  };

  const handleSubmitReplica = async (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    event.preventDefault();

    if (!replicaId || replicaId.length < REPLICA_ID_LIMIT) {
      invalidVlueToast();
      return;
    }
    if (replica?.replica_id) {
      setSearchedData(replica);
      return;
    }
    const result = await refetch();
    if (result?.data?.replica_id) {
      setSearchedData(result?.data);
    } else {
      invalidVlueToast();
    }
  };

  return (
    <div className="flex items-center gap-2 lg:w-full">
      <div className="flex w-full items-center gap-1 rounded-md border bg-background p-2.5">
        <code className="inline-flex gap-1 text-sm text-muted-foreground">
          <Search className="mx-2 hidden lg:block" size={16} />
        </code>
        <input
          value={replicaId}
          onChange={event => handleInputChange(event.target.value)}
          maxLength={20}
          type="text"
          placeholder="Enter Replica ID to search"
          className="h-5 w-full rounded-md border border-none bg-background p-0 text-muted-foreground focus:outline-none focus:ring-0"
        />
      </div>
      <Button
        disabled={isFetching}
        type="submit"
        className="relative px-6"
        variant="outline"
        onClick={handleSubmitReplica}
      >
        <span className="block lg:hidden">
          <SearchIcon className="size-5" />
        </span>

        <span className="hidden lg:block">Search</span>
        {isFetching && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <Loader className="size-4 animate-spin" />
          </div>
        )}
      </Button>
    </div>
  );
};

export { GetReplicaByIdSearch };
