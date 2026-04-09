'use client';

import * as React from 'react';

import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import { CircleHelp } from 'lucide-react';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

import { cn } from '@/utils';

const labelVariants = cva(
  'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
);

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

const LabelWithPopover = ({
  children,
  popoverContent,
  className,
}: {
  children: React.ReactNode;
  popoverContent: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn('mb-1.5 flex items-center gap-1.5', className)}>
      <Label className="inline-block">{children}</Label>
      <Popover>
        <PopoverTrigger>
          <CircleHelp className="size-4 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent className="text-xs">{popoverContent}</PopoverContent>
      </Popover>
    </div>
  );
};

export { Label, LabelWithPopover };
