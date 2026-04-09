'use client';

import React, { useEffect, useMemo, useState } from 'react';

import { ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import {
  DEFAULT_PERSONA,
  usePersonaQuery,
  usePersonasInfinityQuery,
} from '@/hooks/usePersonas';

import { PersonaCard } from './components/PersonaCard';
import { PersonaDetails } from './components/PersonaDetails';
import { PersonasBlock } from './components/PersonasBlock';
import { PersonaSearch } from './components/PersonaSearch';
import { replicaTabs } from '../../usage/constants';

import { IPersona, PersonaType } from '@/types';

const LIMIT = 10;

const SelectPersonaDialog = ({
  value,
  onChange,
  children,
}: {
  value?: IPersona['persona_id'];
  onChange: (value?: IPersona['persona_id']) => void;
  children: React.ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  const [selectedPersonaId, setSelectedPersonaId] = useState(value);
  const [searchedData, setSearchedData] = useState<IPersona | null>(null);

  const { data } = usePersonaQuery(selectedPersonaId);

  const selectedPersona = selectedPersonaId ? data : DEFAULT_PERSONA;

  useEffect(() => {
    setSelectedPersonaId(value);
  }, [value]);

  const {
    data: stockPersonas,
    // isLoading: stockPersonasIsLoading,
    // isRefetching: stockPersonasIsRefetching,
    // isPlaceholderData: stockPersonasIsPlaceholderData,
    fetchNextPage: fetchNextPageStock,
    hasNextPage: hasNextPageStock,
    isFetchingNextPage: isFetchingNextPageStock,
  } = usePersonasInfinityQuery({
    refetchInterval: false,
    refetchOnWindowFocus: false,
    queryParams: {
      limit: LIMIT,
      persona_type: PersonaType.STUDIO,
    },
  });

  const {
    data: personalPersonas,
    // isLoading: personalPersonasIsLoading,
    // isRefetching,
    // isPlaceholderData,
    fetchNextPage: fetchNextPagePersonal,
    hasNextPage: hasNextPagePersonal,
    isFetchingNextPage: isFetchingNextPagePersonal,
  } = usePersonasInfinityQuery({
    refetchInterval() {
      return 5 * 60 * 1000;
    },
    refetchOnWindowFocus: false,
    queryParams: {
      limit: LIMIT,
      persona_type: PersonaType.PERSONAL,
    },
  });

  const stockPersonasData = useMemo(() => {
    return stockPersonas?.pages?.map(page => page.data).flat();
  }, [stockPersonas]);

  const personalPersonasData = useMemo(() => {
    return personalPersonas?.pages?.map(page => page.data).flat();
  }, [personalPersonas]);

  const totalStockPersonas = stockPersonas?.pages?.[0]?.total_count || 0;
  const totalPersonalPersonas = personalPersonas?.pages?.[0]?.total_count || 0;

  const handleLoadMoreStock = () => {
    void fetchNextPageStock();
  };

  const handleLoadMorePersonal = () => {
    void fetchNextPagePersonal();
  };

  const handleOpen = () => {
    setOpen(true);
    if (searchedData) setSearchedData(null);
  };

  const handleClose = () => {
    setOpen(false);
    if (searchedData) setSearchedData(null);
  };

  const handleSubmit = () => {
    if (searchedData) setSearchedData(null);
    setOpen(false);
    onChange(selectedPersonaId);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild onClick={handleOpen}>
        {children}
      </DialogTrigger>
      <DialogContent className="mx-auto h-[80vh] w-[90%] overflow-hidden p-0 md:max-w-screen-lg lg:w-full">
        <div className="relative flex h-[inherit] max-h-full max-w-[inherit] flex-col justify-between">
          <div className="flex h-full flex-col md:flex-row">
            <div
              className="h-1/2 flex-1 overflow-auto p-4 pb-20 md:h-full lg:w-1/2"
              style={{
                scrollbarWidth: 'none', // Firefox
                msOverflowStyle: 'none', // IE & Edge
              }}
            >
              <h2 className="mb-2 text-xl font-semibold lg:text-center">
                Pick a Persona
              </h2>
              <p className="mb-4 hidden w-[40ch] text-sm text-muted-foreground lg:mx-auto lg:block lg:text-center">
                Persona is a customizable set of attributes that powers your
                replica&apos;s behavior.
              </p>
              <hr className="mb-4 mt-2 block border-t border-gray-300 lg:hidden" />
              <Tabs defaultValue="all">
                {!searchedData && (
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
                <div>
                  <PersonaSearch setSearchedData={setSearchedData} />
                </div>

                {searchedData ? (
                  <>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Persona</h3>
                    </div>
                    <ul className="flex flex-col gap-4">
                      <PersonaCard
                        persona={searchedData}
                        isSelected={
                          selectedPersonaId === searchedData?.persona_id
                        }
                        onClick={setSelectedPersonaId}
                      />
                    </ul>
                  </>
                ) : (
                  <>
                    <TabsContent value="all" tabIndex={-1}>
                      <div>
                        <PersonasBlock
                          label="Personal Personas"
                          personas={personalPersonasData}
                          selectedPersonaId={selectedPersonaId}
                          setSelectedPersonaId={setSelectedPersonaId}
                          withCreateButton
                          onLoadMore={
                            hasNextPagePersonal
                              ? handleLoadMorePersonal
                              : undefined
                          }
                          isFetchingNextPage={isFetchingNextPagePersonal}
                          total={totalPersonalPersonas}
                        />
                        <PersonasBlock
                          label="Stock Personas"
                          personas={stockPersonasData}
                          selectedPersonaId={selectedPersonaId}
                          setSelectedPersonaId={setSelectedPersonaId}
                          onLoadMore={
                            hasNextPageStock ? handleLoadMoreStock : undefined
                          }
                          isFetchingNextPage={isFetchingNextPageStock}
                          total={totalStockPersonas}
                        />
                      </div>
                    </TabsContent>
                    <TabsContent value="personal" tabIndex={-1}>
                      <PersonasBlock
                        label="Personal Personas"
                        personas={personalPersonasData}
                        selectedPersonaId={selectedPersonaId}
                        setSelectedPersonaId={setSelectedPersonaId}
                        withCreateButton
                        onLoadMore={
                          hasNextPagePersonal
                            ? handleLoadMorePersonal
                            : undefined
                        }
                        isFetchingNextPage={isFetchingNextPagePersonal}
                        total={totalPersonalPersonas}
                      />
                    </TabsContent>
                    <TabsContent value="studio" tabIndex={-1}>
                      <PersonasBlock
                        label="Stock Personas"
                        personas={stockPersonasData}
                        selectedPersonaId={selectedPersonaId}
                        setSelectedPersonaId={setSelectedPersonaId}
                        onLoadMore={
                          hasNextPageStock ? handleLoadMoreStock : undefined
                        }
                        isFetchingNextPage={isFetchingNextPageStock}
                        total={totalStockPersonas}
                      />
                    </TabsContent>
                  </>
                )}
              </Tabs>
            </div>

            <PersonaDetails selectedPersona={selectedPersona} />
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

export const PersonaSelect = ({
  value,
  onChange,
}: {
  value?: IPersona['persona_id'];
  onChange: (value?: IPersona['persona_id']) => void;
}) => {
  const { data: selectedPersona, isLoading } = usePersonaQuery(value);

  return (
    <div className="flex w-full flex-col">
      <Label className="mb-2 inline-block">Persona</Label>
      <SelectPersonaDialog value={value} onChange={onChange}>
        <Button
          variant="ghost"
          type="button"
          className="group h-auto min-h-10 w-full items-center rounded-md border border-border bg-background px-3 py-2 hover:border-primary hover:bg-background"
        >
          <p className="mr-1 text-sm">
            {selectedPersona?.persona_name ||
              (isLoading ? 'Loading Persona...' : 'Default Persona')}
          </p>
          <ChevronDown
            className="ml-auto text-muted-foreground group-hover:text-primary"
            size={16}
          />
        </Button>
      </SelectPersonaDialog>
    </div>
  );
};
