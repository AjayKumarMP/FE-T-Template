'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';

import { ChevronRight, Loader, RotateCcw, Video } from 'lucide-react';
import { z } from 'zod';
import { useShallow } from 'zustand/react/shallow';

import { ApiCode } from '@/components/Code';
import { URLS } from '@/components/CopyApiUrl';
import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTriggerLeftArrow,
} from '@/components/ui/accordion';
// import { Badge } from '@/components/ui/badge';
import { Button, ButtonProps } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { SimpleTooltip } from '@/components/ui/tooltip';
import { outOfTokensToast, toast } from '@/components/ui/use-toast';

import { DeveloperPlanIds } from '@/app/(portal)/(billing)/billing/types';
import {
  EmptyList,
  SkeletonList,
} from '@/app/(portal)/components/ListComponents';
import { GenerateSubmitButton } from '@/app/(portal)/components/NoQuotasTooltip';
import { UPLOAD_LIPSYNC_FILES_BUCKET_NAME } from '@/constants/env.constants';
import { useUserQuotasQuery } from '@/hooks/useBilling';
import {
  CreateLipsyncVideoDto,
  CreateLipsyncVideoSchema,
  ILipsyncVideosResponse,
  useCreateLipsyncVideoMutation,
  useLipsyncVideosQuery,
  useLipsyncVideosQueryRefetchInterval,
} from '@/hooks/useLipsyncVideos';
import { useUploadFileMutation } from '@/hooks/useUploadFile';
import { useUserQuery } from '@/hooks/useUser';
import { queryClient, trackEvent } from '@/libs';
import { cn, getErrorMessage, isBillingError } from '@/utils';

import { UploadAudioTab, UploadVideoTab } from './components/UploadBackground';
import {
  ICreateLipsyncVideoFormStore,
  useCreateLipsyncVideoFilesStore,
  useCreateLipsyncVideoFormStore,
  useCreateLipsyncVideoFormUndoHistory,
} from './hooks';
import { Thumbnail } from '../components/Thumbnail';
import {
  LipsyncDetailsSheet,
  useLipsyncDetailsSheet,
} from '../components/VideoDetailsSheet';

import { HttpMethods, ILipsyncVideo, LipsyncVideoStatus } from '@/types';

const KeyPressService = {
  isUndo: (event: React.KeyboardEvent) =>
    (event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey,
  isRedo: (event: React.KeyboardEvent) =>
    (event.ctrlKey || event.metaKey) && event.key === 'z' && event.shiftKey,
};

const ClearFormButton = (props: ButtonProps) => {
  const store = useCreateLipsyncVideoFormStore();
  const filesStore = useCreateLipsyncVideoFilesStore();

  const isDirty =
    store.originalVideoUrl ||
    store.sourceAudioUrl ||
    filesStore.video ||
    filesStore.audio ||
    store.lipsyncName ||
    store.callbackUrl;

  if (!isDirty) return null;

  const onClickClearForm = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    store.set({
      lipsyncName: '',
      callbackUrl: '',
      originalVideoUrl: '',
      sourceAudioUrl: '',
      isAdvancedSettingsOpen: true,
    });
    filesStore.set({
      audio: null,
      video: null,
    });
  };

  return (
    <SimpleTooltip tooltipContent="Clear Form">
      <Button
        variant="ghost"
        type="button"
        onClick={onClickClearForm}
        {...props}
      >
        <RotateCcw className="size-4" /> Reset
      </Button>
    </SimpleTooltip>
  );
};

const AdvancedSettingsInputs = () => {
  const [lipsyncName, callbackUrl, isAdvancedSettingsOpen, set] =
    useCreateLipsyncVideoFormStore(
      useShallow(store => [
        store.lipsyncName,
        store.callbackUrl,
        store.isAdvancedSettingsOpen,
        store.set,
      ]),
    );
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    set({ [event.target.name]: event.target.value });
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    set({
      [event.target.name]: event.target.value?.trim() || '',
    });
  };
  const handleAccordionValueChange = (value: string) => {
    set({ isAdvancedSettingsOpen: value === 'true' });
  };

  return (
    <Accordion
      type="single"
      collapsible
      value={isAdvancedSettingsOpen ? 'true' : ''}
      onValueChange={handleAccordionValueChange}
      className="mt-2"
    >
      <AccordionItem value="true" className="h-full rounded border-none">
        <AccordionTriggerLeftArrow className="h-16 p-0 !ring-primary hover:text-primary hover:no-underline">
          Additional Settings
        </AccordionTriggerLeftArrow>
        <AccordionContent className="flex h-full flex-col gap-4 p-4 pt-0">
          <div>
            <Label className="mb-2 inline-block" htmlFor="name">
              Lipsync Video Name
            </Label>
            <Input
              name="lipsyncName"
              value={lipsyncName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={'Test Lipsync Video'}
            />
          </div>
          <div>
            <Label className="mb-2 inline-block" htmlFor="callbackUrl">
              Callback URL
            </Label>
            <Input
              name="callbackUrl"
              value={callbackUrl}
              type="url"
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://webhook.com/callback/12345"
            />
          </div>
          {/* <BackgroundInput /> */}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

const getCreateLipsyncVideoRequestBody = (
  formState: ICreateLipsyncVideoFormStore,
): CreateLipsyncVideoDto => {
  const result: Partial<CreateLipsyncVideoDto> = {
    original_video_url: formState.originalVideoUrl,
    source_audio_url: formState.sourceAudioUrl,
  };

  if (formState.callbackUrl) result.callback_url = formState.callbackUrl;
  if (formState.lipsyncName) result.lipsync_name = formState.lipsyncName;

  return result as CreateLipsyncVideoDto;
};

const Code = () => {
  const formStore = useCreateLipsyncVideoFormStore();
  const formFileStore = useCreateLipsyncVideoFilesStore();
  const body = useMemo(() => {
    const result = getCreateLipsyncVideoRequestBody(formStore);

    if (formFileStore.audio?.file && !result.source_audio_url)
      result.source_audio_url = '<audio_url>';

    if (formFileStore.video?.file && !result.original_video_url)
      result.original_video_url = '<video_url>';

    return result;
  }, [formStore, formFileStore]);

  return (
    <ApiCode
      className="h-[324.5px] text-sm"
      url={URLS.lipsync}
      method={HttpMethods.POST}
      body={body}
    />
  );
};

const LIMIT = 10;

const queryParams = {
  page: 0,
  limit: LIMIT,
  filter_out_status: LipsyncVideoStatus.DELETED,
};
const queryKey = ['lipsync', queryParams];

const LipsyncList = () => {
  const { lipsync_id, onOpenChange } = useLipsyncDetailsSheet();
  // TODO: change loading
  const {
    data: lipsyncs,
    isPending,
    isLoading,
    isFetching,
  } = useLipsyncVideosQuery({
    queryKey,
    queryParams,
    refetchInterval: useLipsyncVideosQueryRefetchInterval,
    refetchOnWindowFocus: true,
  });

  return (
    <div className="flex h-82.5 flex-col gap-1 rounded-md border border-border bg-background p-4">
      <header className="flex items-center justify-between">
        <p className="font-medium">
          Generated Lipsync Videos
          {isFetching && !isLoading && (
            <Loader className="ml-2 inline size-5 animate-spin" />
          )}
        </p>
        <Button variant="link" asChild className="p-1 text-muted-foreground">
          <Link href="/lipsync">
            All Lipsync Videos
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      </header>
      <Separator />
      <ul className="-ml-2.5 flex h-full flex-col gap-1 overflow-y-auto overflow-x-hidden">
        {lipsyncs?.data?.length ? (
          lipsyncs.data.map(
            ({ lipsync_id, lipsync_name, status, video_url }) => (
              <li
                key={lipsync_id}
                onClick={() => onOpenChange(lipsync_id)}
                className={cn(
                  'flex cursor-pointer gap-4 rounded border-2 border-transparent p-2 focus:border-border',
                  {
                    'pointer-events-none opacity-50 hover:border-transparent':
                      lipsync_id === OPTIMISTIC_VIDEO_ID,
                  },
                )}
              >
                <div className="relative flex min-h-14 min-w-24 items-center justify-center overflow-hidden rounded border bg-secondary-foreground">
                  <Thumbnail
                    src={video_url}
                    status={status}
                    lipsync_name={lipsync_name}
                  />
                </div>
                <div className="grid w-full">
                  <p className="truncate">{lipsync_name}</p>
                  <p className="text-muted-foreground">{lipsync_id}</p>
                </div>
              </li>
            ),
          )
        ) : isPending ? (
          // TODO: ADD Empty state
          <SkeletonList />
        ) : (
          <EmptyList
            Icon={Video}
            title="Your generated videos will appear here"
          />
        )}
      </ul>
      <LipsyncDetailsSheet id={lipsync_id} onOpenChange={onOpenChange} />
    </div>
  );
};

// TODO: add payment required case
// const paymentRequiredTooltipContent = (
//   <p>
//     Your payment is required to continue. Please{' '}
//     <Button asChild variant="link" className="p-0">
//       <Link href="/billing">upgrade your plan</Link>
//     </Button>{' '}
//     to continue.
//   </p>
// );

const MAX_FREE_PLAN_LIPSYNC_CONCURRENT_VIDEOS = 2;
const OPTIMISTIC_VIDEO_ID = '...';
const MAX_LIPSYNC_CONCURRENT_VIDEOS_TOOLTIP_CONTENT = (
  <p>
    Only {MAX_FREE_PLAN_LIPSYNC_CONCURRENT_VIDEOS} lipsync videos may be
    generated concurrently, please wait until your videos have finished
    generated before creating a new video.
  </p>
);

export default function LipsyncVideoCreatePage() {
  const { data: user } = useUserQuery();
  const { data: lipsyncs } = useLipsyncVideosQuery({
    queryKey,
    queryParams,
    refetchInterval: useLipsyncVideosQueryRefetchInterval,
    refetchOnWindowFocus: true,
  });
  const { data: quotas, isError } = useUserQuotasQuery();
  const { undo, redo } = useCreateLipsyncVideoFormUndoHistory(state => state);
  const { mutateAsync: uploadAudio, isPending: isUploadingAudio } =
    useUploadFileMutation();
  const { mutateAsync: uploadVideo, isPending: isUploadingVideo } =
    useUploadFileMutation();
  const { mutateAsync: createLipsyncVideo, isPending: isSubmitting } =
    useCreateLipsyncVideoMutation({
      onMutate: async (body: CreateLipsyncVideoDto) => {
        await queryClient.cancelQueries({ queryKey });

        const prevData = queryClient.getQueryData(
          queryKey,
        ) as ILipsyncVideosResponse;
        const newVideo: ILipsyncVideo = {
          video_url: body.original_video_url,
          lipsync_name: body.lipsync_name,
          callback_url: body.callback_url,
          status: LipsyncVideoStatus.GENERATING,
          lipsync_id: OPTIMISTIC_VIDEO_ID,
          created_at: '',
        };

        queryClient.setQueryData(queryKey, (prev: ILipsyncVideosResponse) => ({
          data: [newVideo, ...(prev?.data || [])],
          total_count: (prev?.total_count || 0) + 1,
        }));

        return prevData;
      },
      onError: (error, __, prevData) => {
        queryClient.setQueryData(queryKey, prevData || null);
        if (isBillingError(error)) {
          outOfTokensToast();
        } else {
          toast({
            variant: 'error',
            title:
              "Error while creating lipsync video. Couldn't start lipsync video generation",
            description: getErrorMessage(error),
          });
        }
      },
      onSettled: () => {
        void queryClient.invalidateQueries({ queryKey });
      },
      onSuccess: () => {
        trackEvent('LIPSYNC_VIDEO_CREATED');
        toast({
          variant: 'success',
          title: 'Started lipsync video generation 🚀',
          description:
            'Your lipsync video is being processed. You can check the status in the list below.',
        });
      },
    });

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (KeyPressService.isUndo(event)) {
      event.preventDefault();
      undo();
    } else if (KeyPressService.isRedo(event)) {
      event.preventDefault();
      redo();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formState = useCreateLipsyncVideoFormStore.getState();
    const formFileState = useCreateLipsyncVideoFilesStore.getState();
    const body = getCreateLipsyncVideoRequestBody(formState);

    try {
      toast({
        variant: 'progress',
        title: 'Processing lipsync video creation request',
      });

      await uploadFilesAndReplaceFormUrls();
      validateBody();
      await createLipsyncVideo(body);
    } catch (e) {
      console.error(e);
    }

    function validateBody() {
      try {
        CreateLipsyncVideoSchema.parse(body);
      } catch (_error) {
        const { issues } = _error as z.ZodError<CreateLipsyncVideoSchema>;
        const message = issues.map(issue => issue.message).join(',');

        toast({
          variant: 'error',
          title: 'Error',
          description: message,
        });

        throw new Error('Invalid form data');
      }
    }

    async function uploadFilesAndReplaceFormUrls() {
      const promises = [];

      if (!formState.sourceAudioUrl && formFileState.audio?.file) {
        promises.push(() =>
          uploadAudio({
            bucket: UPLOAD_LIPSYNC_FILES_BUCKET_NAME,
            file: formFileState.audio!.file!,
          })
            .then(url => {
              formState.set({ sourceAudioUrl: url });
              body.source_audio_url = url;
            })
            .catch(e => {
              toast({
                variant: 'error',
                title: 'Error while uploading audio',
                description: 'Try again or use a different audio file',
              });
              throw e;
            }),
        );
      }

      if (!formState.originalVideoUrl && formFileState.video?.file) {
        promises.push(() =>
          uploadVideo({
            bucket: UPLOAD_LIPSYNC_FILES_BUCKET_NAME,
            file: formFileState.video!.file!,
          })
            .then(url => {
              formState.set({ originalVideoUrl: url });
              body.original_video_url = url;
            })
            .catch(e => {
              toast({
                variant: 'error',
                title: "Couldn't upload video",
                description: 'Try again or use a different video file',
              });
              throw e;
            }),
        );
      }

      const results = await Promise.allSettled(
        promises.map(promise => promise()),
      );

      if (results.some(result => result.status === 'rejected'))
        throw new Error('Failed to upload files');
    }
  };
  const isOutOfLipsyncVideoQuotas = isError
    ? false
    : !(quotas ? quotas.lipsync?.isAllowed : true);
  const isGenerating = isSubmitting || isUploadingAudio || isUploadingVideo;
  // TODO: concurrent videos limit should be taken from quotas
  const isReachedMaxLipsyncConcurrentVideos =
    user?.billingAccount?.plan_id === DeveloperPlanIds.FREE &&
    (lipsyncs?.data?.filter(
      ({ status }) => status === LipsyncVideoStatus.GENERATING,
    )?.length || 0) >= MAX_FREE_PLAN_LIPSYNC_CONCURRENT_VIDEOS;
  const disabledTooltipContent = isReachedMaxLipsyncConcurrentVideos
    ? MAX_LIPSYNC_CONCURRENT_VIDEOS_TOOLTIP_CONTENT
    : null;

  return (
    <>
      <Layout className="flex min-h-dvh flex-col bg-background">
        <LayoutHeader
          title="Lipsync Creation"
          subtitle="Generate realistic lipsync videos from audio using our advanced model — Hummingbird"
          className="border-b"
        >
          <LayoutHeaderButtonsBlock>
            <ReadDocsButton to="lipsyncCreate" />
          </LayoutHeaderButtonsBlock>
        </LayoutHeader>

        <LayoutWrapper
          wrapperClassName="flex-1 overflow-y-auto p-4 !pb-20 md:p-0 sm:p-0 xl:p-0"
          className="h-full"
          onKeyDown={handleKeyDown}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:pl-8 md:pt-8">
              <form
                id="createLipsyncVideoForm"
                onSubmit={handleSubmit}
                className="flex flex-1 flex-col"
              >
                <div className="flex flex-col gap-8 rounded-md border p-4 md:p-6">
                  <UploadVideoTab />
                  <Separator />
                  <UploadAudioTab />
                </div>
                {/* <VideoGenerationReplicaSelect />
           <ScriptAndAudioInputsTab /> */}
                <AdvancedSettingsInputs />
              </form>
            </div>
            <div className="md:pr-8 md:pt-8">
              <div className="flex flex-col gap-6">
                <Code />
                <LipsyncList />
              </div>
            </div>
          </div>
        </LayoutWrapper>
      </Layout>
      <footer className="fixed inset-x-0 bottom-0 border-t bg-background p-4 sm:left-18 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 lg:flex-nowrap">
          <ClearFormButton />
          <GenerateSubmitButton
            forceTooltipOpen={isReachedMaxLipsyncConcurrentVideos}
            disabled={isReachedMaxLipsyncConcurrentVideos}
            isGenerating={isGenerating}
            isOutOfQuotas={isOutOfLipsyncVideoQuotas}
            disabledTooltipContent={disabledTooltipContent}
            form="createLipsyncVideoForm"
            className="ml-auto"
          >
            Generate
          </GenerateSubmitButton>
        </div>
      </footer>
    </>
  );
}
