import { CircleHelp } from 'lucide-react';

import { toggleIntercom } from '@/components/Intercom';
import { Button, ButtonProps } from '@/components/ui/button';

import { cn } from '@/utils';

export const NavigationSupportBtn = ({ children, ...props }: ButtonProps) => {
  return (
    <Button
      variant="ghost"
      className="w-full justify-start p-2"
      onClick={toggleIntercom}
      {...props}
    >
      <div className="flex w-52 items-center gap-2">
        <CircleHelp className="size-4" />
        <span>{children || 'Support'}</span>
      </div>
    </Button>
  );
};

export const SupportButton = ({
  children,
  className,
  title = 'Support',
  isHelpIconHidden = false,
  ...props
}: ButtonProps) => {
  return (
    <Button
      variant="outline"
      className={cn(
        `h-10 justify-start ${isHelpIconHidden ? 'text-foreground' : 'w-full overflow-hidden text-muted-foreground'}`,
        className,
      )}
      onClick={toggleIntercom}
      {...props}
    >
      {children || (
        <>
          {!isHelpIconHidden && <CircleHelp className="size-5" />}
          {title}
        </>
      )}
    </Button>
  );
};
