'use client';

import { FC, useState } from 'react';

import { ReadDocsButton } from '@/components/ReadDocsButton';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { useCases } from './constants';
import { ApiCode } from '../Code/ApiCode';
import { URLS } from '../CopyApiUrl/constants';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

import { HttpMethods } from '@/types/common.types';

type BaseUseCase = (typeof useCases)[number];

interface DialogProps {
  open: boolean;
  isLoading: boolean;
  onOpenChange: (open: boolean) => void;
  onStartConversation: () => void;
  onCustomize: () => void;
}

type ConversationalUseCasesDialogProps = BaseUseCase & DialogProps;

export const ConversationalUseCasesDialog: FC<
  ConversationalUseCasesDialogProps
> = ({
  open,
  onOpenChange,
  persona_id,
  replica_id,
  title,
  subtitle,
  imageSrc,
  onStartConversation,
  onCustomize,
  system_prompt,
  context,
  ambient_awareness_questions,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<'persona' | 'conversation'>(
    'persona',
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-283.5 flex-col gap-0 rounded-md p-0 md:h-[80vh]"
        onOpenAutoFocus={e => e.preventDefault()}
      >
        <DialogHeader className="h-max flex-row items-center gap-4 border-b p-5 text-left md:p-8">
          <span>
            {imageSrc && (
              <div className="relative size-14 overflow-hidden rounded-full md:size-18">
                <img
                  src={imageSrc}
                  alt={title}
                  className="size-full object-cover"
                />
              </div>
            )}
          </span>
          <div>
            <DialogTitle className="text-2xl font-semibold">
              {title}
            </DialogTitle>
            <p className="text-sm font-medium text-muted-foreground">
              {subtitle}
            </p>
          </div>
        </DialogHeader>

        <div className="grid size-full grid-cols-1 overflow-auto md:grid-cols-2">
          <div className="flex h-full flex-col gap-6 border-b p-5 md:border-b-0 md:border-r md:p-8">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="system_prompt"
                className="font-semibold leading-6"
              >
                System Prompt
              </Label>
              <Textarea
                id="system_prompt"
                value={system_prompt}
                readOnly
                rows={5}
                className="min-h-0 resize-none border-border bg-secondary-foreground p-4"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="context" className="font-semibold leading-6">
                Persona Context
              </Label>
              <Textarea
                id="context"
                value={context}
                readOnly
                rows={5}
                className="min-h-0 resize-none border-border bg-secondary-foreground p-4"
              />
            </div>
          </div>
          <div className="px-8 pb-8 pt-6">
            <Tabs
              value={activeTab}
              onValueChange={value => setActiveTab(value as typeof activeTab)}
              className="flex h-full flex-col"
            >
              <div className="flex items-center justify-between pb-3">
                <h3 className="text-sm font-semibold">Code Preview</h3>
                <TabsList className="ml-auto">
                  <TabsTrigger value="persona">Persona</TabsTrigger>
                  <TabsTrigger value="conversation">Conversation</TabsTrigger>
                </TabsList>
              </div>

              <div className="h-full">
                <TabsContent value="persona" className="h-full">
                  <ApiCode
                    url={URLS.persona}
                    method={HttpMethods.POST}
                    body={{
                      persona_name: title,
                      default_replica_id: replica_id,
                      system_prompt,
                      context,
                      ...(ambient_awareness_questions?.length
                        ? {
                            layers: {
                              perception: {
                                perception_model: 'raven-0',
                                ambient_awareness_queries:
                                  ambient_awareness_questions,
                              },
                            },
                          }
                        : {}),
                    }}
                    className="text-sm"
                  />
                </TabsContent>

                <TabsContent value="conversation" className="h-full">
                  <ApiCode
                    url={URLS.conversation}
                    method={HttpMethods.POST}
                    body={{
                      persona_id,
                    }}
                    className="text-sm"
                  />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>

        <DialogFooter className="mt-auto h-max rounded-b-md border-t bg-background p-5 md:p-8">
          <div className="flex w-full flex-col items-start justify-between gap-4 sm:flex-row md:items-center">
            <ReadDocsButton
              to="personaCreate"
              className="ml-0 hidden sm:flex"
            />
            <div className="flex w-full flex-wrap gap-4 sm:w-auto">
              <Button
                variant="outline"
                onClick={onCustomize}
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                Customize Persona
              </Button>
              <Button
                onClick={onStartConversation}
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                Start Conversation
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
