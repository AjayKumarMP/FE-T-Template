'use client';

import { useState } from 'react';

import { Loader } from 'lucide-react';

import { SearchByIdInput } from '@/components/SearchByIdInput';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

import { useReplicaQuery } from '@/hooks/useReplicas/useReplicaQuery';

import { IReplica } from '@/types';

export const GetReplicaByIdInput = ({
  setSearchResult,
}: {
  setSearchResult: (replica: IReplica | null) => void;
}) => {
  const [replicaId, setReplicaId] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value.length === 0) {
      setSearchResult(null);
    }
    setReplicaId(event.target.value);
  };

  const {
    data: replica,
    refetch,
    isFetching,
  } = useReplicaQuery(replicaId || '', {
    enabled: false,
    retry: false,
  });

  const handleSubmitPersona = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!replicaId || replicaId.length < 10) {
      toast({
        title: 'Invalid replica ID',
        description: 'Please enter a valid replica ID',
        variant: 'error',
      });
      return;
    }
    if (replica?.replica_id) {
      setSearchResult(replica);
      return;
    }
    const result = await refetch();
    if (result?.data?.replica_id) {
      setSearchResult(result?.data);
    } else {
      toast({
        title: 'Invalid person ID',
        description: 'Please enter a valid replica ID',
        variant: 'error',
      });
    }
  };

  return (
    <form className="mb-4" onSubmit={handleSubmitPersona}>
      <div className="flex w-full items-center gap-2">
        <SearchByIdInput
          id={replicaId}
          name="replicas"
          handleInputChange={handleInputChange}
          placeholder="{enter replica ID here}"
        />
        <Button
          disabled={isFetching}
          type="submit"
          className="relative px-6"
          variant="outline"
        >
          GET
          {isFetching && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted">
              <Loader className="size-4 animate-spin" />
            </div>
          )}
        </Button>
      </div>
    </form>
  );
};
