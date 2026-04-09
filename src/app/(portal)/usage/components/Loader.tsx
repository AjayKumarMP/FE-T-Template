import { Loader as LoaderIcon } from 'lucide-react';

import { CardContent } from '@/components/ui/card';
export const Loader = () => {
  return (
    <CardContent className="flex h-70.5 flex-col items-center justify-center gap-4">
      <LoaderIcon className="size-6 animate-spin" />
      <span>Loading...</span>
    </CardContent>
  );
};
