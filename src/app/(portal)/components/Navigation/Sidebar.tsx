'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  AudioLines,
  BookAudio,
  BookUser,
  Home,
  Key,
  ListVideo,
  MessageCirclePlus,
  UserPlus,
  Users,
  Video,
} from 'lucide-react';

import { LogoHorizontal } from '@/components/LogoHorizontal';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import { ConversationsIcon } from './components/ConversationsIcon';
import { NavigationItem } from './components/NavigationItem';
import { NavSection } from './components/NavSection';
import { ReplicaIcon } from './components/ReplicaIcon';
import { UserPopover } from './components/UserPopover';

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden overflow-hidden border-r bg-background sm:flex">
      <div className="group relative flex size-full w-w-sidebar flex-col gap-2 overflow-hidden px-4 pt-6 transition-all duration-300 hover:w-w-sidebar-open hover:overflow-y-auto">
        <nav className="flex size-full flex-col gap-2">
          <Button
            asChild
            variant="ghost"
            className="mb-3 h-9 items-center justify-start overflow-hidden px-0 hover:bg-transparent"
          >
            <Link href="/" aria-label="Go to Home Page">
              <Image
                className="mx-1 transition-all duration-200 group-hover:-translate-x-8 group-hover:opacity-0"
                src="/images/logo_small.svg"
                alt="Tavus Logo"
                width={32}
                height={32}
                priority
              />
              <LogoHorizontal className="opacity-0 transition-all duration-200 group-hover:-translate-x-8 group-hover:opacity-100" />
            </Link>
          </Button>

          <NavigationItem
            title="Home"
            icon={Home}
            href="/"
            active={pathname === '/'}
          />
          <NavSection title="CONVERSATION">
            <li className="flex">
              <NavigationItem
                title="Create Conversation"
                icon={MessageCirclePlus}
                href="/conversations/create"
                active={pathname === '/conversations/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Conversation Library"
                icon={ConversationsIcon}
                href="/conversations"
                active={pathname === '/conversations'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Create Persona"
                icon={UserPlus}
                href="/personas/create"
                active={pathname === '/personas/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Persona Library"
                icon={BookUser}
                href="/personas"
                active={pathname === '/personas'}
              />
            </li>
          </NavSection>
          <NavSection title="VIDEO">
            <li className="flex">
              <NavigationItem
                title="Video Generation"
                icon={Video}
                href="/videos/create"
                active={pathname === '/videos/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Video Library"
                icon={ListVideo}
                href="/videos"
                active={pathname === '/videos'}
              />
            </li>
          </NavSection>
          <NavSection title="REPLICA">
            <li className="flex">
              <NavigationItem
                title="Create Replica"
                icon={Users}
                href="/replicas/create"
                active={pathname === '/replicas/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Replica Library"
                icon={ReplicaIcon}
                href="/replicas"
                active={pathname === '/replicas'}
              />
            </li>
          </NavSection>
          <NavSection title="LIPSYNC">
            <li className="flex">
              <NavigationItem
                title="Create Lipsync"
                icon={AudioLines}
                href="/lipsync/create"
                active={pathname === '/lipsync/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Lipsync Library"
                icon={BookAudio}
                href="/lipsync"
                active={pathname === '/lipsync'}
              />
            </li>
          </NavSection>
          {/* <NavSection title="PERSONA">
            <li className="flex">
              <NavigationItem
                title="Create Persona"
                icon={UserRoundPlus}
                href="/personas/create"
                active={pathname === '/personas/create'}
              />
            </li>
            <li className="flex">
              <NavigationItem
                title="Persona Library"
                icon={User}
                href="/personas"
                active={pathname === '/personas'}
              />
            </li>
          </NavSection> */}
          <NavSection>
            <li className="flex">
              <NavigationItem
                title="API Keys"
                icon={Key}
                href="/api-keys"
                active={pathname === '/api-keys'}
              />
            </li>
          </NavSection>
        </nav>
        <ul className="sticky bottom-0 mt-auto flex flex-col gap-3 bg-background pb-8">
          <li>
            <Separator />
          </li>
          <li className="flex">
            <UserPopover />
          </li>
        </ul>
      </div>
    </aside>
  );
};
