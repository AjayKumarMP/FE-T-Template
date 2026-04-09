'use client';

import React, { useState } from 'react';

import { Loader, Search, SearchIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

import { usePersonaQuery } from '@/hooks/usePersonas';

import { IPersona } from '@/types';

const PERSONA_ID_LIMIT = 8;

export const PersonaSearch = ({
  setSearchedData,
}: {
  setSearchedData: (value: IPersona | null) => void;
}) => {
  const [personaId, setPersonaId] = useState('');

  const {
    data: persona,
    isFetching,
    refetch,
  } = usePersonaQuery(personaId, {
    retry: false,
    enabled: false,
  });

  const PersonaIdNotFound = () => {
    toast({
      title: 'Invalid persona ID',
      description: 'Please enter a valid persona ID',
      variant: 'error',
    });
  };

  const handleInputChange = (value: string = '') => {
    if (value.length === 0) {
      setPersonaId('');
      setSearchedData(null);
      return;
    }
    setPersonaId(value);
  };

  const handleSubmitPersona = async (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    event.preventDefault();

    if (!personaId || personaId.length < PERSONA_ID_LIMIT) {
      PersonaIdNotFound();
      return;
    }
    if (persona?.persona_id) {
      setSearchedData(persona);
      return;
    }
    const result = await refetch();
    if (result?.data?.persona_id) {
      setSearchedData(result?.data);
    } else {
      PersonaIdNotFound();
    }
  };

  return (
    <div className="flex items-center gap-2 lg:w-full">
      <div className="flex w-full items-center gap-1 rounded-md border bg-background p-2.5">
        <code className="inline-flex gap-1 text-sm text-muted-foreground">
          <Search className="ml-auto hidden lg:block" size={16} />
        </code>
        <input
          value={personaId}
          onChange={event => handleInputChange(event.target.value)}
          maxLength={20}
          type="text"
          placeholder="Enter Persona ID to search"
          className="h-5 w-full rounded-md border border-none bg-background p-0 text-muted-foreground focus:outline-none focus:ring-0"
        />
      </div>
      <Button
        disabled={isFetching}
        type="submit"
        className="relative px-6"
        variant="outline"
        onClick={handleSubmitPersona}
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
