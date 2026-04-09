'use client';

import { URLS } from '@/components/CopyApiUrl';
import { Button } from '@/components/ui/button';
import { ViewCodeDialog } from '@/components/ViewCodeDialog';

import { getCreatePersonaRequestBody } from '..';
import { usePersonaFormStore } from '../../hooks/usePersonaFormStore';

import { HttpMethods } from '@/types';

export const CodeDialog: React.FC = () => {
  const state = usePersonaFormStore(state => state);
  const body = getCreatePersonaRequestBody(state);

  return (
    <ViewCodeDialog url={URLS.persona} method={HttpMethods.POST} body={body}>
      <Button variant="outline">View Code</Button>
    </ViewCodeDialog>
  );
};
