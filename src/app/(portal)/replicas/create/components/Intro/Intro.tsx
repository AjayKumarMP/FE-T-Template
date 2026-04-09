import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { SimpleTooltip } from '@/components/ui/tooltip';

import { useUserQuotasQuery } from '@/hooks/useBilling';

import { RecordingTips } from '../RecordingTips';
import { useReplicaStore } from '../../hooks';

export const Intro = () => {
  const setActiveStep = useReplicaStore(state => state.setActiveStep);
  const completeStep = useReplicaStore(state => state.completeStep);
  const { data: quotas, isError } = useUserQuotasQuery();

  const handleStart = () => {
    completeStep('intro');
    setActiveStep('consent');
  };

  const isOutOfReplicaQuotas = isError
    ? false
    : !(quotas ? quotas.replica?.isAllowed : true);

  const noQuotasTooltipContent = (
    <p>
      {"You don't have enough quotas. Please "}
      <Button asChild variant="link" className="p-0">
        <Link href="/billing">upgrade your plan</Link>
      </Button>{' '}
      to continue.
    </p>
  );

  return (
    <>
      <div className="relative flex flex-col items-center">
        <h2 className="relative text-center text-xl font-semibold sm:text-2xl">
          Follow these steps to create your replica
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-5">
          <div className="flex flex-col items-start rounded-lg">
            <div className="relative mx-auto mb-4">
              <img
                src="/images/intro-consent.png"
                alt="Consent Video"
                // eslint-disable-next-line prettier/prettier
                className="w-full max-w-71"
              />
            </div>
            <h3 className="font-semibold">Consent Video</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Record or upload a short video to authorize Tavus to create your
              replica.
            </p>
          </div>

          <div className="flex flex-col items-start rounded-lg">
            <div className="relative mx-auto mb-4">
              <img
                src="/images/intro-training.png"
                alt="Training Video"
                // eslint-disable-next-line prettier/prettier
                className="w-full max-w-71"
              />
            </div>
            <h3 className="font-semibold">Training Video</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Teach your replica by reading a script to match your likeness,
              voice, and tone.
            </p>
          </div>

          <div className="flex flex-col items-start rounded-lg">
            <div className="relative mx-auto mb-4">
              <img
                src="/images/intro-generation.png"
                alt="Create Replica"
                // eslint-disable-next-line prettier/prettier
                className="w-full max-w-71"
              />
            </div>
            <h3 className="font-semibold">Create Replica</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Use your replica to create videos or have real-time conversations.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2 sm:mt-6 lg:mt-8">
        <RecordingTips>
          <Button variant="outline">How to Record?</Button>
        </RecordingTips>
        <SimpleTooltip
          disabled={!isOutOfReplicaQuotas}
          tooltipContent={noQuotasTooltipContent}
        >
          <div>
            <Button disabled={isOutOfReplicaQuotas} onClick={handleStart}>
              Get Started
            </Button>
          </div>
        </SimpleTooltip>
      </div>
    </>
  );
};
