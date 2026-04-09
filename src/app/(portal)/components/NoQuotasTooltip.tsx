import React from 'react';
import Link from 'next/link';

import { ArrowRight, Loader2 } from 'lucide-react';

import { Button, ButtonProps } from '@/components/ui/button';
import { SimpleTooltip } from '@/components/ui/tooltip';

export const noQuotasTooltipContent = (
  <p>
    {"You don't have enough quotas. Please "}
    <Button asChild variant="link" className="p-0">
      <Link href="/billing">upgrade your plan</Link>
    </Button>{' '}
    to continue.
  </p>
);

export const GenerateSubmitButton = ({
  isGenerating,
  isOutOfQuotas,
  disabled,
  children,
  disabledTooltipContent,
  forceTooltipOpen = false,
  ...props
}: ButtonProps & {
  isGenerating: boolean;
  isOutOfQuotas: boolean;
  disabledTooltipContent?: React.JSX.Element | null;
  forceTooltipOpen?: boolean;
}) => {
  return (
    <SimpleTooltip
      forceOpen={forceTooltipOpen}
      disabled={!isOutOfQuotas && !isGenerating && !disabled}
      tooltipContent={
        disabledTooltipContent ||
        (isGenerating
          ? 'Generating'
          : isOutOfQuotas
            ? noQuotasTooltipContent
            : '')
      }
    >
      <Button
        type="submit"
        disabled={isGenerating || isOutOfQuotas || disabled}
        {...props}
      >
        {children}{' '}
        <span className="size-4">
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ArrowRight size={16} />
          )}
        </span>
      </Button>
    </SimpleTooltip>
  );
};
