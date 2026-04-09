'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { outOfTokensToast, toast } from '@/components/ui/use-toast';

import { useCreateConversationMutation } from '@/hooks/useConversations';
import { isBillingError } from '@/utils/http.utils';

import { useCases } from './constants';
import { ConversationalUseCasesCard } from './ConversationalUseCasesCard';
import { ConversationalUseCasesDialog } from './ConversationalUseCasesDialog';

export const ConversationalUseCases = () => {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUseCase, setSelectedUseCase] = useState<
    (typeof useCases)[number] | null
  >(null);
  const { mutateAsync, isPending } = useCreateConversationMutation();

  const handleCardClick = useCallback((persona_id: string) => {
    const useCase = useCases.find(uc => uc.persona_id === persona_id);
    if (useCase) {
      setSelectedUseCase(useCase);
      setDialogOpen(true);
    }
  }, []);

  const handleStartConversation = useCallback(() => {
    if (!selectedUseCase) return;
    toast({
      variant: 'progress',
      title: 'Creating conversation...',
      description: 'Please wait while we create a conversation for you.',
    });

    mutateAsync({
      persona_id: selectedUseCase.persona_id,
    })
      .then(data => {
        router.push(`/conversations/room?url=${data.conversation_url}`);
      })
      .catch(error => {
        if (isBillingError(error)) {
          outOfTokensToast();
        } else {
          toast({
            variant: 'error',
            title: 'Error',
            description:
              'Failed to create conversation. Please try again later, or contact support.',
          });
        }
      })
      .finally(() => {
        setDialogOpen(false);
        setSelectedUseCase(null);
      });
  }, [selectedUseCase, mutateAsync, router]);

  const handleCustomize = () => {
    if (selectedUseCase) {
      router.push(`/personas/create?persona_id=${selectedUseCase.persona_id}`);
    }
  };

  return (
    <div>
      <h2 className="mb-4 flex items-center text-lg font-semibold">
        Explore Conversational
        <br className="block sm:hidden" /> Use Cases
      </h2>
      <div className="relative">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="relative w-full"
        >
          <CarouselPrevious className="absolute -top-8 left-auto right-10" />
          <CarouselNext className="absolute -top-8 left-auto right-0" />
          <CarouselContent>
            {useCases.map(useCase => (
              <CarouselItem
                key={useCase.persona_id}
                className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <ConversationalUseCasesCard
                  {...useCase}
                  onClick={handleCardClick}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {selectedUseCase && (
        <ConversationalUseCasesDialog
          open={dialogOpen}
          isLoading={isPending}
          onOpenChange={setDialogOpen}
          onStartConversation={handleStartConversation}
          onCustomize={handleCustomize}
          {...selectedUseCase}
        />
      )}
    </div>
  );
};
