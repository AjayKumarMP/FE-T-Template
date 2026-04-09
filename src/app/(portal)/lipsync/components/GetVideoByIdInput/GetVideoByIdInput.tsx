'use client';

import { useState } from 'react';

import { Loader } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

import { useLipsyncVideoQuery } from '@/hooks/useLipsyncVideos';

import { useLipsyncDetailsSheet } from '../VideoDetailsSheet';

export const GetLipsyncByIdInput = () => {
  const { onOpenChange } = useLipsyncDetailsSheet();

  const [lipsyncId, setLipsyncId] = useState('');
  const {
    data: lipsync,
    refetch,
    isFetching,
  } = useLipsyncVideoQuery(lipsyncId, {
    enabled: false,
    retry: false,
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLipsyncId(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!lipsyncId || lipsyncId.length < 10) {
      toast({
        title: 'Invalid lipsync ID',
        description: 'Please enter a valid lipsync ID',
        variant: 'error',
      });
      return;
    }
    if (lipsync?.lipsync_id) {
      onOpenChange(lipsyncId);
      return;
    }
    // TODO: fix this
    // @ts-ignore
    if ((await refetch()).data?.data) {
      onOpenChange(lipsyncId);
    } else {
      toast({
        title: 'Lipsync not found',
        description: 'Please enter a valid lipsync ID',
        variant: 'error',
      });
    }
  };

  return (
    <form className="mb-4" onSubmit={handleSubmit}>
      <div className="flex w-full items-center gap-2">
        <div className="flex w-full items-center gap-1 rounded-md bg-accent p-2.5">
          <code className="inline-flex gap-1 text-sm text-muted-foreground">
            <span className="font-medium">GET</span>
            <span className="">|</span>
            <span className="">/</span>
            <span className="text-foreground">v2</span>
            <span className="">/</span>
            <span className="text-foreground">lipsync</span>
            <span className="">/</span>
          </code>
          <input
            value={lipsyncId}
            onChange={handleInputChange}
            maxLength={20}
            type="text"
            placeholder="{enter lipsync ID here}"
            className="h-5 w-full rounded-md border border-none bg-accent p-0 text-muted-foreground focus:outline-none focus:ring-0"
          />
        </div>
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
