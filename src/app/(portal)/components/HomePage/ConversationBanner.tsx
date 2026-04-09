import React from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

export const ConversationBanner = () => (
  <div className="relative flex items-center justify-between overflow-hidden rounded-lg bg-[#191627] bg-cover bg-right bg-no-repeat p-8 lg:bg-image-conversation-banner">
    <div className="z-10 w-full space-y-6">
      <span className="rounded-full border border-primary px-3 py-1 text-xs font-semibold text-primary">
        New Product
      </span>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white">
          Phoenix-3, Raven-0, and Sparrow-0
        </h2>
        <p className="text-white">
          Powering Replicas that see, listen, and engage like a human.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" asChild>
          <Link href="/conversations/create">Create New Conversation</Link>
        </Button>
        <Button
          className="border bg-transparent text-secondary hover:bg-primary-foreground/10"
          asChild
        >
          <a
            href="https://www.tavus.io/post/introducing-the-evolution-of-conversational-video-interface-now-with-emotional-intelligence"
            target="_blank"
          >
            Learn More
          </a>
        </Button>
      </div>
    </div>
    {/* <img
      className="absolute inset-y-0 right-0 hidden h-full object-contain md:block"
      src="/images/bcg_home_page_conversation_banner.png"
      alt="Conversation's personas list"
    /> */}
  </div>
);

export const LipsyncBanner = () => (
  <div className="relative flex items-center justify-between overflow-hidden rounded-lg bg-[#191627] bg-cover bg-right bg-no-repeat p-8 lg:bg-image-lipsync-banner">
    <div className="z-10 w-full space-y-6">
      <span className="rounded-full border border-primary px-3 py-1 text-xs font-semibold text-primary">
        Research Preview
      </span>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white">Meet Hummingbird-0</h2>
        <p className="text-white">
          A research breakthrough in zero-shot lipsync.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" asChild>
          <Link href="/lipsync/create">Create LipSync Video</Link>
        </Button>
        <Button
          className="border bg-transparent text-secondary hover:bg-primary-foreground/10"
          asChild
        >
          <a
            href="https://docs.tavus.io/sections/lipsync/overview"
            target="_blank"
          >
            Learn More
          </a>
        </Button>
      </div>
    </div>
    {/* <img
      className="absolute inset-y-0 right-0 hidden h-full object-contain md:block"
      src="/images/bcg_home_page_conversation_banner.png"
      alt="Conversation's personas list"
    /> */}
  </div>
);
