'use client';

import { ApiCode } from '@/components/Code';
import { URLS } from '@/components/CopyApiUrl';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { HttpMethods } from '@/types';

export const ViewCodeDialog: React.FC<{
  children: React.ReactNode;
  body: Record<string, unknown>;
  url: (typeof URLS)[keyof typeof URLS];
  method: HttpMethods;
}> = ({ children, body, url, method }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>View Code</DialogTitle>
          <DialogDescription>
            You can use the following code to start integrating your current
            settings into your application.
          </DialogDescription>
        </DialogHeader>
        <div className="flex w-full overflow-x-auto">
          <ApiCode
            url={url}
            method={method}
            body={body}
            className="w-full text-xs"
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
