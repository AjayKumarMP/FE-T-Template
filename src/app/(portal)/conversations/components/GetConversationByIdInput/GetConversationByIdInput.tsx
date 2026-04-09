'use client';
import { useState } from 'react';

import { Loader } from 'lucide-react';

import { SearchByIdInput } from '@/components/SearchByIdInput';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

import { useConversationQuery } from '@/hooks/useConversations';

import { IConversation } from '@/types';

export const GetConversationByIdInput = ({
  setSearchResult,
}: {
  setSearchResult: (replica: IConversation | null) => void;
}) => {
  const [conversationId, setConversationId] = useState('');
  const {
    data: conversation,
    refetch,
    isFetching,
  } = useConversationQuery(conversationId, {
    enabled: false,
    retry: false,
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value.length === 0) {
      setSearchResult(null);
    }
    setConversationId(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!conversationId || conversationId.length < 8) {
      toast({
        title: 'Invalid conversation ID',
        description: 'Please enter a valid conversation ID',
        variant: 'error',
      });
      return;
    }
    if (conversation?.conversation_id) {
      setSearchResult(conversation);
      return;
    }
    const result = await refetch();
    if (result?.data?.replica_id) {
      setSearchResult(result?.data);
    } else {
      toast({
        title: 'conversation not found',
        description: 'Please enter a valid conversation ID',
        variant: 'error',
      });
    }
  };

  return (
    <form className="mb-4" onSubmit={handleSubmit}>
      <div className="flex w-full items-center gap-2">
        <SearchByIdInput
          id={conversationId}
          name="conversations"
          handleInputChange={handleInputChange}
          placeholder="{enter conversations ID here}"
        />
        <Button
          disabled={isFetching}
          type="submit"
          className="relative px-4 sm:px-6"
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
