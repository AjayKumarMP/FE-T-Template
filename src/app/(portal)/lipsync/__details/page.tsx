'use client';
import { useSearchParams } from 'next/navigation';

import { Video } from 'lucide-react';

import { CopyApiUrl } from '@/components/CopyApiUrl';
import { Layout, LayoutHeader, LayoutWrapper } from '@/components/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import {
  useLipsyncVideoQuery,
  useLipsyncVideoQueryRefetchInterval,
} from '@/hooks/useLipsyncVideos';

import { ShareFooterButtons } from '../components/ShareFooterButtons';
import { LipsyncInfoBlock } from '../components/VideoInfoBlock';

export default function LipsyncDetailsPage() {
  const searchParams = useSearchParams();
  const lipsyncId = searchParams.get('id');
  const {
    data: lipsync,
    isLoading,
    isError,
  } = useLipsyncVideoQuery(lipsyncId as string, {
    enabled: !!lipsyncId,
    retry: 1,
    refetchInterval: useLipsyncVideoQueryRefetchInterval,
  });

  return (
    <Layout>
      <LayoutHeader title="Lipsync Details">
        <CopyApiUrl type="GET" url="lipsync" id={lipsyncId as string} />
        <ReadDocsButton to="lipsyncDetails" />
      </LayoutHeader>
      <LayoutWrapper>
        {isError && (
          <div className="my-20 flex flex-1 flex-col items-center justify-center gap-4">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary-foreground">
              <span>
                <Video className="size-4 text-primary" />
              </span>
            </div>
            <p className="font-medium">Lipsync not found</p>
          </div>
        )}
        {!isError && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="flex flex-col p-4">
              <CardContent className="mb-4 p-0">
                {/* TODO: add when video request will contain all necessary info to show code */}
                {/* <Tabs defaultValue="video">
                <TabsList>
                  <TabsTrigger value="video">Video</TabsTrigger>
                  <TabsTrigger value="code">Code</TabsTrigger>
                </TabsList>
                <TabsContent value="video">
                  <VideoBlock
                    status={video?.status}
                    stream_url={video?.stream_url}
                    className="h-78.5"
                  />
                </TabsContent>
                <TabsContent value="code">
                  <Code />
                </TabsContent>
              </Tabs> */}
                {isLoading ? (
                  <div className="overflow-hidden rounded-md">
                    <Skeleton className="aspect-video" />
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-md">
                    <LipsyncInfoBlock lipsync={lipsync} />
                  </div>
                )}
              </CardContent>
              <CardFooter className="mt-auto p-0">
                <ShareFooterButtons
                  status={lipsync?.status}
                  downloadUrl={lipsync?.video_url}
                  hostedUrl={lipsync?.video_url}
                />
              </CardFooter>
            </Card>
            <Card>
              <CardContent className="flex flex-col gap-6 p-4">
                {isLoading ? (
                  <div className="flex flex-col gap-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                ) : (
                  <LipsyncInfoBlock lipsync={lipsync} />
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </LayoutWrapper>
    </Layout>
  );
}
