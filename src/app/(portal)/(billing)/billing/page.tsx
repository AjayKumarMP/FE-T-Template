'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { sendGAEvent } from '@next/third-parties/google';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import {
  ArrowUpRight,
  CheckIcon,
  Star,
  Tags,
  TriangleAlert,
  XIcon,
} from 'lucide-react';

import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { LoadingButton } from '@/components/LoadingButton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button, ButtonProps } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/use-toast';

import { ChangePaymentMethodButton } from '@/app/(portal)/(billing)/payment/cancel/components/ChangePaymentMethodButton';
import { UsageProgress } from '@/app/(portal)/components/Navigation/components/QuotasCard';
import { useUserQuery } from '@/hooks';
import {
  useBillingStore,
  useCancelSubscriptionMutation,
  useCreateSubscriptionMutation,
  useUpdateSubscriptionMutation,
  useVerifyCouponMutation,
} from '@/hooks/useBilling';
import { cn } from '@/utils';

import { CouponDialog } from './components/CouponDialog';
import { PricingFAQs } from './components/FAQs/PricingFAQs';
import { UsagePortalButton } from './components/UsagePortalButton';
import { ComparePlans } from './components/UsagePortalButton/ComparePlan';
import {
  DeveloperPlanIds,
  DeveloperPlanIdsSet,
  hasCustomPlan,
  isEnterprise,
  PlanIds,
  PlanPrefixIds,
} from './types';
import { SupportButton } from '../../components/Navigation/components/SupportButton';

import { BillingAccountStatus } from '@/types';

const PlanPrefixIdsLevels = {
  [DeveloperPlanIds.FREE]: 1,
  [DeveloperPlanIds.STARTER]: 2,
  [DeveloperPlanIds.STARTER_V2]: 3,
  [DeveloperPlanIds.GROWTH]: 4,
  [DeveloperPlanIds.GROWTH_V2]: 5,
} as const;

interface PlanCardProps {
  badge?: React.ReactNode;
  isNew?: boolean;
  buttonProps: ButtonProps & {
    children: React.ReactNode;
    href?: string;
    target?: string;
    isLoading?: boolean;
  };
  isSelected?: boolean;
  withDiscount?: boolean;
  item: {
    id: PlanIds;
    price: React.ReactNode;
    priceSuffix?: React.ReactNode;
    discountPrice?: React.ReactNode;
    title: React.ReactNode;
    subTitle: React.ReactNode;
    includesTitle?: React.ReactNode;
    includes: React.ReactNode[];
    excludes?: React.ReactNode[];
  };
}

const PlanCard: React.FC<PlanCardProps> = ({
  badge,
  buttonProps,
  isSelected,
  withDiscount,
  isNew,
  item,
}) => (
  <Card
    className={`flex min-w-[270px] max-w-[420px] flex-1 flex-col ${isSelected ? 'border-primary bg-primary/10' : isNew ? 'border-success' : 'border-border'}`}
  >
    <CardHeader>
      <CardTitle className="flex items-center text-xl font-bold">
        {item.title}
        {isSelected ? (
          <Badge
            variant="secondary"
            className="ml-3 !bg-primary/10 text-primary"
          >
            {badge}
          </Badge>
        ) : (withDiscount && item.discountPrice) || badge ? (
          <Badge
            variant="success"
            className={cn('ml-3 !bg-success/10 text-success')}
          >
            {badge}
          </Badge>
        ) : null}
      </CardTitle>
      <p className="text-sm">{item.subTitle}</p>
    </CardHeader>
    <CardContent>
      <div className="mb-5 flex items-end gap-1.5">
        {typeof item.price === 'string' ? (
          <>
            <span className="text-5xl font-bold">
              {withDiscount && item.discountPrice ? (
                <>
                  <s className="mr-2 text-3xl">{item.price}</s>
                  {item.discountPrice}
                </>
              ) : (
                item.price
              )}
            </span>
            <span className="text-sm text-[#6F7897]">{item.priceSuffix}</span>
          </>
        ) : (
          item.price
        )}
      </div>
      <Separator className="my-5" />
      {item.includesTitle && (
        <h3 className="mb-1 text-base font-medium">{item.includesTitle}</h3>
      )}
      <ul className="space-y-2.5">
        {item.includes.map((includeItem, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="mr-3 size-5 shrink-0" />
            <span>{includeItem}</span>
          </li>
        ))}
        {item.excludes &&
          item.excludes.map((exclude, index) => (
            <li key={index} className="flex items-start text-gray-500">
              <XIcon className="mr-3 size-5 shrink-0" />
              <span>{exclude}</span>
            </li>
          ))}
      </ul>
    </CardContent>
    <CardFooter className="mt-auto">
      {buttonProps.disabled || !!buttonProps.href ? (
        <Button
          className="w-full"
          variant={isSelected ? 'default' : 'outline'}
          disabled={buttonProps.disabled}
          asChild={!!buttonProps.href}
        >
          {buttonProps.href ? (
            <Link target={buttonProps.target} href={buttonProps.href}>
              {buttonProps.children}
            </Link>
          ) : (
            buttonProps.children
          )}
        </Button>
      ) : (
        <UpgradePlanButton
          buttonProps={buttonProps}
          title={item.title}
          price={item.price}
          id={item.id}
        />
      )}
    </CardFooter>
  </Card>
);

const CouponComponent: React.FC = () => {
  const searchParams = useSearchParams();
  const { coupon, set } = useBillingStore();
  const { isPending, mutateAsync } = useVerifyCouponMutation();
  const searchParamsCoupon = searchParams.get('coupon')?.toUpperCase();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [accordionOpen, setAccordionOpen] = useState(false);

  const applyCoupon = async (code: string) => {
    try {
      const coupon = await mutateAsync(code);

      set({ coupon });
      setDialogOpen(true);
      setCouponCode('');
    } catch (e) {
      toast({
        variant: 'error',
        title: `Invalid Coupon Code`,
        description: 'Please check your code or contact support for help.',
        action: <SupportButton title="Contact Support" isHelpIconHidden />,
      });
    }

    if (couponCode.trim() !== '') {
      setDialogOpen(true);
    }
  };

  useEffect(() => {
    if (
      searchParamsCoupon &&
      searchParamsCoupon !== couponCode &&
      searchParamsCoupon !== coupon?.code
    ) {
      setAccordionOpen(true);
      setCouponCode(searchParamsCoupon);
      void applyCoupon(searchParamsCoupon);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamsCoupon]);

  const removeCoupon = () => {
    set({ coupon: null });
    setCouponCode('');
  };

  const handleClick = () => {
    const code = couponCode.trim();
    if (code) void applyCoupon(code);
  };

  return (
    <div className="mt-2 flex">
      <Accordion
        type="single"
        collapsible
        value={accordionOpen ? 'coupon' : ''}
        onValueChange={() => setAccordionOpen(prev => !prev)}
      >
        <AccordionItem value="coupon" className="!border-none">
          <AccordionTrigger className="flex w-full max-w-[9.75rem] items-center gap-2 !border-none py-1">
            <Tags className="size-4 !rotate-0 text-primary" />
            <span className="text-sm">Have a coupon?</span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              {coupon ? (
                <div className="flex items-center gap-2 rounded bg-border p-2 text-muted-foreground">
                  <span className="text-sm">{coupon.code}</span>
                  <XIcon
                    onClick={removeCoupon}
                    className="size-4 shrink-0 cursor-pointer"
                  />
                </div>
              ) : (
                <>
                  <Input
                    type="text"
                    placeholder="Enter your coupon code"
                    onBlur={() => setCouponCode(value => value.trim())}
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value.toUpperCase())}
                    style={{ boxShadow: 'none', outline: 'none' }}
                  />
                  <LoadingButton
                    loading={isPending}
                    disabled={isPending || !couponCode}
                    onClick={handleClick}
                    variant="outline"
                  >
                    Apply
                  </LoadingButton>
                </>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      {coupon && dialogOpen && (
        <CouponDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          coupon={coupon}
        />
      )}
    </div>
  );
};

const CardsList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>
    <div className="mb-4">
      <h1 className="text-2xl font-bold">All Plans</h1>
      <CouponComponent />
    </div>
    <ul className="flex flex-wrap justify-around gap-6">{children}</ul>
  </div>
);

const PlanItemsConfig: Record<
  | DeveloperPlanIds
  | PlanPrefixIds.CUSTOM
  | PlanPrefixIds.ENTERPRISE
  | PlanPrefixIds.HACKATHON,
  PlanCardProps['item']
> = {
  [DeveloperPlanIds.FREE]: {
    id: DeveloperPlanIds.FREE,
    price: '$0',
    priceSuffix: ' ',
    title: 'Free',
    subTitle: 'For developers that want to get their feet wet',
    includesTitle: 'Includes',
    includes: [
      'Whitelabeled APIs',
      '25 free minutes of AI Conversational Video',
      '5 free minutes of AI Video Generation',
      '5 free minutes of LipSync Video',
      'Access to 25 stock replicas',
      'Support for 30+ languages',
    ],
    excludes: [
      'Watermark free',
      'No Custom Replicas included',
      'Conversation recordings',
    ],
  },
  [DeveloperPlanIds.STARTER]: {
    id: DeveloperPlanIds.STARTER,
    price: '$39',
    priceSuffix: '/mo + pay as you go usage',
    discountPrice: '$19',
    title: 'Starter (Legacy)',
    subTitle: 'For development teams starting to build with AI video',
    includesTitle: 'Everything in Free, plus',
    includes: [
      'Pay as you go',
      '3 free Personal Replicas',
      '5 free minutes of LipSync Video',
      '25 new Personal Replicas/mo maximum',
      'Up to 3 concurrent conversations',
    ],
  },
  [DeveloperPlanIds.STARTER_V2]: {
    id: DeveloperPlanIds.STARTER_V2,
    price: '$59',
    priceSuffix: '/mo + pay as you go usage',
    discountPrice: '$29',
    title: 'Starter',
    subTitle: 'For builders starting to craft human-AI experiences',
    includesTitle: 'Everything in Free, plus',
    includes: [
      '3 Custom Replica trainings per Month',
      '100 minutes of AI Conversational Video',
      '10 minutes of AI Video Generation',
      '10 minutes of LipSync Video',
      'Pay as you go overage with no limit',
      'Up to 3 concurrent streams',
    ],
  },
  [DeveloperPlanIds.GROWTH]: {
    id: DeveloperPlanIds.GROWTH,
    price: '$375',
    priceSuffix: '/mo + pay as you go usage',
    discountPrice: '$187',
    title: 'Growth (Legacy)',
    subTitle: 'For businesses scaling AI video who need more features',
    includesTitle: 'Everything in Starter, plus',
    includes: [
      'Discounted pay as you go',
      '5 free minutes of LipSync Video',
      '10 free Personal Replicas',
      '100 new Personal Replicas/mo maximum',
      'Up to 15 concurrent conversations',
      'Conversation recording & transcripts',
    ],
  },
  // TODO: rewrite
  [DeveloperPlanIds.GROWTH_V2]: {
    id: DeveloperPlanIds.GROWTH_V2,
    price: '$397',
    priceSuffix: '/mo + pay as you go usage',
    discountPrice: '$198',
    title: 'Growth',
    subTitle: 'For teams building and productionizing AI conversations',
    includesTitle: 'Everything in Starter, plus',
    includes: [
      '7 Custom Replica trainings per Month',
      '500 minutes of AI Conversational Video',
      '100 minutes of AI Video Generation',
      '100 minutes of LipSync Video',
      'Access to 100+ stock replicas',
      'Conversation recordings',
      'Up to 15 concurrent streams',
    ],
  },
  [PlanPrefixIds.ENTERPRISE]: {
    id: `${PlanPrefixIds.ENTERPRISE}_enterprise`,
    price: <span className="text-5xl font-bold">{"Let's talk!"}</span>,
    title: 'Enterprise',
    subTitle: 'For scaling businesses, starting at $12k annual ',
    includesTitle: 'Everything in Growth, plus',
    includes: [
      '100% white-labeled experience',
      'Scaling discounts',
      'Custom concurrency limits',
      'Top tier technical support',
      'Enterprise-grade security and compliance',
      'Guaranteed SLAs for speed and compute',
    ],
  },
  [PlanPrefixIds.CUSTOM]: {
    id: `${PlanPrefixIds.CUSTOM}_custom`,
    price: <span className="text-5xl font-bold">{"Let's talk!"}</span>,
    title: 'Custom',
    subTitle: 'Legacy or trial plans',
    includes: [
      "You're on a custom plan. To upgrade or change your plan, please select a plan or contact your Tavus point of contact",
    ],
  },
  [PlanPrefixIds.HACKATHON]: {
    id: `${PlanPrefixIds.HACKATHON}_hackathon`,
    // TODO: rewrite with Julia
    price: <span className="text-5xl font-bold">{'Free'}</span>,
    title: 'Hackathon',
    subTitle: 'Conversational & Multi-modal AI Hackathon',
    includes: [
      '500 free conversational minutes',
      '5 free custom replicas',
      '5 free concurrent conversations',
      '15 mins video generation',
    ],
  },
};

const PlansBadges = {
  [DeveloperPlanIds.FREE]: 'Free',
  [DeveloperPlanIds.STARTER]: 'Starter (Legacy)',
  [DeveloperPlanIds.GROWTH]: 'Growth (Legacy)',
  [DeveloperPlanIds.STARTER_V2]: 'Starter',
  [DeveloperPlanIds.GROWTH_V2]: 'Growth',
};

const ENTERPRISE_BUTTON_PROPS: PlanCardProps['buttonProps'] = {
  target: '_blank',
  children: 'Contact Sales',
  href: 'https://calendly.com/d/3r3-8kw-b9x',
};

const HACKATHON_BUTTON_PROPS: PlanCardProps['buttonProps'] = {
  disabled: true,
  children: '-',
};

const ActivePlanCard = () => {
  const { data: user } = useUserQuery();

  return (
    <Card className="mx-auto w-full p-4 lg:px-6 lg:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Current Plan</h2>
          <Badge variant="secondary" className="!bg-primary/10 text-primary">
            {PlansBadges[user?.billingAccount?.plan_id as DeveloperPlanIds] ||
              'Custom'}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <CancelSubscription />
          <ChangePaymentMethodButton>
            Manage Payment Method
          </ChangePaymentMethodButton>
        </div>
      </div>
      <hr className="my-4" />
      <div>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="font-semibold">Billing Cycle Usage</h3>
          <UsagePortalButton />
        </div>
        <UsageProgress />
      </div>
    </Card>
  );
};

const BillingPlansCardsList: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user } = useUserQuery();
  const searchParams = useSearchParams();
  const coupon = useBillingStore(state => state.coupon);
  const { isPending, mutateAsync } = useCreateSubscriptionMutation();

  const handleSubmit = async (planId: PlanIds) => {
    if (isPending || user?.billingAccount?.plan_id === planId) return;

    try {
      const session = await mutateAsync({
        planId,
        coupon: coupon?.code,
      });

      if (session) window.location.href = session.url;
      else {
        router.push('/payment/success');
      }
    } catch (_e) {
      const e = _e as AxiosError;
      toast({
        variant: 'error',
        title: 'Error',
        description:
          e.response?.status === 409
            ? 'You already have an active subscription. Please cancel it before purchasing a new one.'
            : 'Oh no! Something went wrong. Please try again later. If the problem persists, contact support.',
      });
    }
  };

  useEffect(() => {
    const planId = searchParams.get('plan');

    if (planId) {
      router.push(pathname);

      if (!DeveloperPlanIdsSet.has(planId)) return;

      void handleSubmit(planId as PlanIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
    handleSubmit(event.currentTarget.id as PlanIds);

  const isPaymentInProgress =
    user?.billingAccount?.status === BillingAccountStatus.IN_PROGRESS;
  const buttonProps: PlanCardProps['buttonProps'] = {
    isLoading: isPending,
    onClick: handleClick,
    children: 'Get Started',
    disabled: isPaymentInProgress || isPending,
  };

  // TODO: add coupon functionality
  return (
    <CardsList>
      <PlanCard
        buttonProps={buttonProps}
        item={PlanItemsConfig[DeveloperPlanIds.FREE]}
      />
      <PlanCard
        isSelected
        badge="Recommended"
        buttonProps={buttonProps}
        item={PlanItemsConfig[DeveloperPlanIds.STARTER_V2]}
      />
      <PlanCard
        buttonProps={buttonProps}
        item={PlanItemsConfig[DeveloperPlanIds.GROWTH_V2]}
      />
      <PlanCard
        buttonProps={ENTERPRISE_BUTTON_PROPS}
        item={PlanItemsConfig[PlanPrefixIds.ENTERPRISE]}
      />
    </CardsList>
  );
};

const UpdateBillingPlansList: React.FC = () => {
  const searchParams = useSearchParams();
  const { coupon, set } = useBillingStore();
  const { data: user, isLoading } = useUserQuery();
  const { isPending, mutateAsync } = useUpdateSubscriptionMutation();

  const update = async (planId: PlanIds) => {
    if (isPending || user?.billingAccount?.plan_id === planId) return;

    try {
      const result = await mutateAsync({
        planId,
        coupon: coupon?.code,
      });

      set({ coupon: null });

      if (result) {
        window.location.href = result.url;
      } else {
        toast({
          title: 'Processing',
          description: 'We are updating your subscription. Please wait. 🚀',
          variant: 'progress',
        });
        sendGAEvent('event', 'purchase', {
          item: planId,
        });
      }
    } catch (e) {
      console.error(e);
      toast({
        variant: 'error',
        title: 'Error',
        description:
          'Oh no! Something went wrong. Please try again later. If the problem persists, contact support.',
      });
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    void update(event.currentTarget.id as PlanIds);
  };

  useEffect(() => {
    const planId = searchParams.get('plan');

    if (planId) {
      if (
        user?.billingAccount?.plan_id !== DeveloperPlanIds.FREE ||
        user?.billingAccount?.plan_id === planId ||
        // NOTE: legacy plans
        planId === DeveloperPlanIds.STARTER ||
        planId === DeveloperPlanIds.GROWTH ||
        // TODO: remove after fix on landing page
        planId === 'free'
      )
        return;

      // TODO: add upgrade plan confirmation
      void update(planId as PlanIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, !!user]);

  const isPaymentFailed =
    user?.billingAccount?.status === BillingAccountStatus.PAYMENT_FAILED;
  const isPaymentInProgress =
    user?.billingAccount?.status === BillingAccountStatus.IN_PROGRESS;
  const userPlanId = user?.billingAccount?.plan_id as string;
  const isEnterprisePlan = isEnterprise(user);
  const isCustomPlan = hasCustomPlan(user);

  const plans = useMemo(() => {
    const result: DeveloperPlanIds[] = [DeveloperPlanIds.FREE];

    if (user?.billingAccount?.plan_id === DeveloperPlanIds.STARTER)
      result.push(DeveloperPlanIds.STARTER);

    result.push(DeveloperPlanIds.STARTER_V2);

    if (user?.billingAccount?.plan_id === DeveloperPlanIds.GROWTH)
      result.push(DeveloperPlanIds.GROWTH);

    result.push(DeveloperPlanIds.GROWTH_V2);

    return result;
  }, [user?.billingAccount?.plan_id]);

  return (
    <CardsList>
      {plans.map(planId => {
        let props: Partial<PlanCardProps>;

        if (planId === userPlanId) {
          props = {
            isSelected: true,
            badge: 'Your Plan',
            buttonProps: { disabled: true, children: 'Current Plan' },
          };
        } else if (
          !isCustomPlan &&
          (isEnterprisePlan ||
            PlanPrefixIdsLevels[planId] <
              PlanPrefixIdsLevels[userPlanId as DeveloperPlanIds])
        ) {
          props = { buttonProps: { disabled: true, children: '-' } };
        } else {
          props = {
            badge: coupon ? 'First month 50% off' : undefined,
            withDiscount: coupon?.planIds?.includes(planId) ?? false,
            buttonProps: {
              disabled: isPaymentFailed || isPaymentInProgress,
              isLoading: isPending || isLoading,
              onClick: handleClick,
              children: 'Upgrade',
            },
          };

          if (
            (user?.billingAccount?.plan_id === DeveloperPlanIds.STARTER &&
              planId === DeveloperPlanIds.STARTER_V2) ||
            (user?.billingAccount?.plan_id === DeveloperPlanIds.GROWTH &&
              planId === DeveloperPlanIds.GROWTH_V2)
          ) {
            props.badge = 'New';
            props.isNew = true;
            props.buttonProps!.className = 'border-success';
          }
        }

        return (
          <PlanCard
            // @ts-ignore
            item={PlanItemsConfig[planId]}
            key={planId}
            {...(props as PlanCardProps)}
          />
        );
      })}
      {(isEnterprisePlan || !isCustomPlan) && (
        <PlanCard
          isSelected={isEnterprisePlan}
          item={PlanItemsConfig[PlanPrefixIds.ENTERPRISE]}
          buttonProps={ENTERPRISE_BUTTON_PROPS}
        />
      )}
      {isCustomPlan && (
        <PlanCard
          isSelected
          item={
            user?.billingAccount?.plan_id?.includes('hackathon')
              ? PlanItemsConfig[PlanPrefixIds.HACKATHON]
              : PlanItemsConfig[PlanPrefixIds.CUSTOM]
          }
          buttonProps={HACKATHON_BUTTON_PROPS}
        />
      )}
    </CardsList>
  );
};

const PaymentFailedBanner = () => {
  return (
    <div className="flex items-center justify-between rounded-md border bg-amber-100 p-4">
      <div className="flex items-center">
        <TriangleAlert className="mr-2 size-6 text-amber-600" />
        <span className="font-semibold text-amber-600">Payment Failed.</span>
        <span className="ml-2 text-amber-600">
          Please update your card details to continue using our services.
        </span>
      </div>
      <ChangePaymentMethodButton
        variant="outline"
        className="border-amber-600 bg-amber-100 text-amber-600 hover:bg-amber-200 hover:text-amber-800"
      >
        Manage Payment Method
      </ChangePaymentMethodButton>
    </div>
  );
};

export default function BillingPlansPage() {
  const { data: user, isLoading } = useUserQuery();

  if (isLoading) return null;

  return (
    <Layout>
      <LayoutHeader title="Billing">
        <LayoutHeaderButtonsBlock>
          <Button className="ml-auto" variant="outline" asChild>
            <Link target="_blank" href="https://docs.tavusapi.com">
              Read Docs
            </Link>
          </Button>
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <LayoutWrapper>
        <div className="flex flex-col gap-16 sm:gap-14">
          {user?.billingAccount?.status ===
            BillingAccountStatus.PAYMENT_FAILED && <PaymentFailedBanner />}
          {user?.billingAccount?.status === BillingAccountStatus.ACTIVE && (
            <ActivePlanCard />
          )}
          {user?.billingAccount?.status === BillingAccountStatus.ACTIVE ||
          user?.billingAccount?.status ===
            BillingAccountStatus.PAYMENT_FAILED ? (
            <UpdateBillingPlansList />
          ) : (
            <BillingPlansCardsList />
          )}
          <ComparePlans />
          <PricingFAQs />
          <Button
            variant="link"
            asChild
            className="mx-auto h-auto w-fit py-0 text-muted-foreground"
          >
            <a
              target="_blank"
              href="https://www.tavus.io/pricing"
              className="flex items-center !gap-1 text-sm"
            >
              Learn more about packages and features
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </LayoutWrapper>
    </Layout>
  );
}

const CancelSubscription = () => {
  const { data: user } = useUserQuery();
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCancelSubscriptionMutation({
    onSuccess: () => {
      toast({
        variant: 'progress',
        title: 'Cancellation request has been submitted',
      });
      setOpen(false);
    },
    onError: () => {
      toast({
        variant: 'error',
        title: 'Error',
        description:
          'Oh no! Something went wrong. Please try again later. If the problem persists, contact support.',
      });
    },
  });

  const hasActiveSubscription =
    user?.billingAccount?.status === BillingAccountStatus.ACTIVE;

  if (
    user?.billingAccount?.plan_id === DeveloperPlanIds.FREE ||
    !hasActiveSubscription ||
    isEnterprise(user)
  )
    return null;

  if (user?.billingAccount?.scheduled_cancellation_date)
    return (
      <p className="text-sm text-gray-600">
        Your plan will change to{' '}
        <span className="font-semibold text-primary">Free Plan</span> on{' '}
        <span className="font-semibold">
          {format(
            user?.billingAccount?.scheduled_cancellation_date,
            'MMMM d, yyyy',
          )}
        </span>
      </p>
    );

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
          <Button variant="outline">Cancel Subscription</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="mb-2 inline-flex items-center gap-2">
              We’re sorry to see you go
            </DialogTitle>
            <DialogDescription className="font-medium">
              After canceling your subscription, you will retain access to your
              generated videos, but you will lose access to key features.
            </DialogDescription>
          </DialogHeader>
          <DialogDescription className="font-medium">
            Your credits will remain active until the end of this billing cycle.
            <br />
            <b className="text-foreground">
              Payment and credit renewals will no longer occur.
            </b>
          </DialogDescription>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Not Now</Button>
            </DialogClose>

            <LoadingButton
              variant="destructiveOutline"
              // @ts-ignore
              onClick={mutate}
              disabled={isPending}
              loading={isPending}
            >
              Confirm Cancellation
            </LoadingButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

interface UpgradePlanButtonProps {
  buttonProps: PlanCardProps['buttonProps'];
  title: React.ReactNode;
  price: React.ReactNode;
  id: string;
}

const UpgradePlanButton: React.FC<UpgradePlanButtonProps> = ({
  buttonProps,
  title,
  price,
  id,
}) => {
  const coupon = useBillingStore(state => state.coupon);
  const [open, setOpen] = useState(false);
  const { data: user } = useUserQuery();
  const currentPlanTitle =
    PlansBadges[user?.billingAccount?.plan_id as DeveloperPlanIds] || 'Custom';

  // NOTE: show dialog only if user has payment method
  // TODO: change to check if user has payment method
  if (
    user?.billingAccount?.plan_id === DeveloperPlanIds.FREE &&
    // TODO: rewtrite
    (id === DeveloperPlanIds.STARTER || id === DeveloperPlanIds.STARTER_V2)
  )
    return (
      <LoadingButton
        id={id}
        variant="outline"
        loading={!!buttonProps.isLoading}
        className={cn(buttonProps.className, 'w-full')}
        {...buttonProps}
      >
        {buttonProps.children}
      </LoadingButton>
    );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <LoadingButton
          className={cn(buttonProps.className, 'w-full')}
          variant="outline"
          loading={!!buttonProps.isLoading}
          disabled={buttonProps.disabled}
        >
          {buttonProps.children}
        </LoadingButton>
      </DialogTrigger>
      <DialogContent className="gap-6">
        <DialogHeader className="items-center space-y-1">
          <Avatar className="mb-3 items-center justify-center bg-primary-foreground">
            <Star className="text-primary" strokeWidth={1.25} />
          </Avatar>
          <DialogTitle>Upgrade Plan</DialogTitle>
          <DialogDescription className="text-center font-medium">
            You’re currently subscribed to the {currentPlanTitle} plan. Are you
            sure you want to upgrade to the {title} plan{' '}
            <strong className="font-semibold text-foreground">
              (
              {coupon
                ? PlanItemsConfig[id as DeveloperPlanIds]?.discountPrice ||
                  price
                : price}
              )
            </strong>
            ?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mx-auto gap-2">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="py-2.5"
              disabled={buttonProps?.isLoading}
            >
              No, don’t upgrade
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <LoadingButton
              id={id}
              loading={!!buttonProps.isLoading}
              className="py-2.5"
              {...buttonProps}
            >
              Yes, Upgrade plan
            </LoadingButton>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
