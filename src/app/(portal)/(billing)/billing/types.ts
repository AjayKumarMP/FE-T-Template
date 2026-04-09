import { BillingAccountStatus, IUser } from '@/types';

export interface ICoupon {
  code: string;
  discount: number;
  type: 'percentage' | 'amount';
  planIds: PlanIds[];
}

export enum PlanPrefixIds {
  STARTER = 'starter',
  HOBBYIST = 'hobbyist',
  BUSINESS = 'business',
  CUSTOM = 'custom',
  ENTERPRISE = 'enterprise',
  HACKATHON = 'hackathon',
}

export enum BillingEventItem {
  REPLICA = 'replica',
  VIDEO = 'video',
  CONVERSATION = 'conversation',
  TRANSCRIPTION = 'transcription',
  WORD_REPLACEMENT = 'word_replacement',
  LIPSYNC = 'lipsync',
  CONVERSATION_LENGTH_LIMIT = 'conversation_length_limit',
  CONCURRENT_CONVERSATIONS_LIMIT = 'concurrent_conversations_limit',
}

export interface UsageAndLimits {
  currentUsage: number;
  usageLimit: number;
  planLimit: number;
  isAllowed: boolean;
}

export type ProductsUsageAndLimits = Record<BillingEventItem, UsageAndLimits>;

export const DeveloperPlanIds = {
  FREE: 'dev_free',
  STARTER: 'dev_starter',
  STARTER_V2: 'dev_starter_v2',
  GROWTH: 'dev_growth',
  GROWTH_V2: 'dev_growth_v2',
} as const;
export type DeveloperPlanIds =
  (typeof DeveloperPlanIds)[keyof typeof DeveloperPlanIds];
export const DeveloperPlanIdsSet = new Set<string>(
  Object.values(DeveloperPlanIds),
);
export const DeveloperPlanIdsToTitle = {
  [DeveloperPlanIds.FREE]: 'Free',
  [DeveloperPlanIds.STARTER]: 'Starter (Legacy)',
  [DeveloperPlanIds.STARTER_V2]: 'Starter',
  [DeveloperPlanIds.GROWTH]: 'Growth (Legacy)',
  [DeveloperPlanIds.GROWTH_V2]: 'Growth',
} as const;

export type PlanIds = DeveloperPlanIds | `${PlanPrefixIds}_${string}`;

export const getPlanPrefix = (planId?: PlanIds) => planId?.split('_')?.[0];

export const isEnterprise = (user?: IUser): boolean =>
  !!user &&
  user?.billingAccount?.status === BillingAccountStatus.ACTIVE &&
  getPlanPrefix(user?.billingAccount?.plan_id as PlanIds) ===
    PlanPrefixIds.ENTERPRISE;
export const hasCustomPlan = (user?: IUser): boolean =>
  !!user &&
  !isEnterprise(user) &&
  user?.billingAccount?.status === BillingAccountStatus.ACTIVE &&
  !DeveloperPlanIdsSet.has(user?.billingAccount?.plan_id as string);

export enum SubscriptionChangeOption {
  END_OF_SUB_TERM = 'end_of_subscription_term',
  IMMEDIATE = 'immediate',
  REQUESTED_DATE = 'requested_date',
}
