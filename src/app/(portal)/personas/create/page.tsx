import React from 'react';

import { CopyApiUrl } from '@/components/CopyApiUrl';
import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
} from '@/components/Layout/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';

import { CreatePersonaForm } from '@/app/(portal)/personas/components';
import { CodeDialog } from '@/app/(portal)/personas/components/CodeDialog';

export default function NewPersonaPage() {
  return (
    <Layout className="flex min-h-dvh flex-col bg-background">
      <LayoutHeader title="New Persona" className="border-b px-6">
        <CopyApiUrl type="POST" url="persona" />
        <LayoutHeaderButtonsBlock>
          <CodeDialog />
          <ReadDocsButton to="personaCreate" />
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <CreatePersonaForm />
    </Layout>
  );
}
