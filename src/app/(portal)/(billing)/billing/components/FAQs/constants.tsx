import React from 'react';
import Link from 'next/link';

export interface FaqItem {
  value: string;
  question: string;
  answers: (string | JSX.Element)[];
}

export const faqs: FaqItem[] = [
  {
    value: 'item-1',
    question: 'Which plan is right for me?',
    answers: [
      'Starter is built for developers to quickly start building with the Tavus product and APIs.',
      'Growth is for developers and teams that are starting to scale, need additional features, and productionization matters.',
      <span key="item-1-enterprise">
        Enterprise is for teams seeking partnership level support, volume
        discounts, full white labeling, and more. Talk to our{' '}
        <Link
          href="https://www.tavus.io/demo"
          className="text-primary underline"
          target="_blank"
        >
          sales team
        </Link>{' '}
        to learn more.
      </span>,
    ],
  },
  {
    value: 'item-2',
    question: 'What is the difference between a Stock and Custom Replica?',
    answers: [
      'Stock Replicas are a curated selection of replicas which have been created by the Tavus team, whereas Custom Replicas are digital twins of you or your users.',
    ],
  },
  {
    value: 'item-3',
    question: 'How do concurrent conversation limits work?',
    answers: [
      <span key="item-1-enterprise">
        The maximum amount of conversations you can have ongoing at any given
        time. For a higher limit than offered on self-serve plans,{' '}
        <Link
          href="https://www.tavus.io/demo"
          className="text-primary underline"
          target="_blank"
        >
          chat with sales.
        </Link>{' '}
      </span>,
    ],
  },
  {
    value: 'item-4',
    question: 'How and when are minutes consumed?',
    answers: [
      'Minutes are only consumed after the video or conversation has been generated.',
      'Video Generation and CVI minutes are rounded up to the nearest ~6 second increment. For example, if your video output or conversation is 1:05, you will be billed for 1.1 minutes. Additionally, each incurs a minimum of a 30 second charge given GPU boot times.',
    ],
  },
  {
    value: 'item-5',
    question: 'How does pay-as-you-go work?',
    answers: [
      'All Tavus plans include a certain amount of usage included, and additional usage is paid at the stated rate.',
    ],
  },
  {
    value: 'item-6',
    question: 'How to minimize CVI usage while testing?',
    answers: [
      `When a conversation creation request is sent, a conversation is initiated and billed, regardless of if a participant joins. As a safeguard in case a conversation isn't properly closed, a conversation automatically closes after 5 minutes if a participant isn’t present, however these limits can be modified by setting the properties when creating a conversation`,
    ],
  },
  {
    value: 'item-7',
    question: 'How do I upgrade?',
    answers: [
      <span key="item-13-billing">
        Navigate to your{' '}
        <Link
          href="https://platform.tavus.io/billing"
          className="text-primary underline"
          target="_blank"
        >
          billing page
        </Link>{' '}
        within the Tavus developer portal, and easily select the desired plan.
      </span>,
    ],
  },
  {
    value: 'item-8',
    question: 'Do you offer custom pricing or plans?',
    answers: [
      <span key="item-1-enterprise">
        Specific use cases may require custom plans, and our team is happy to
        discuss your specific goals. To talk to our{' '}
        <Link
          href="https://www.tavus.io/demo"
          className="text-primary underline"
          target="_blank"
        >
          sales team
        </Link>{' '}
        , you can sign up for a{' '}
        <Link
          href="https://www.tavus.io/demo"
          className="text-primary underline"
          target="_blank"
        >
          demo here
        </Link>
        .
      </span>,
    ],
  },
  {
    value: 'item-9',
    question: 'Where can I see my usage and invoices?',
    answers: [
      <span key="item-13-billing">
        Usage is displayed in the bottom left hand corner of your portal.
        Alternatively, navigate to your{' '}
        <Link
          href="https://platform.tavus.io/billing"
          className="text-primary underline"
          target="_blank"
        >
          billing portal
        </Link>{' '}
        within the Tavus portal.
      </span>,
    ],
  },
  {
    value: 'item-10',
    question: 'What does "white-labeled" mean?',
    answers: [
      'Tavus provides fully white-labeled APIs which can be embedded into your product seamlessly, without Tavus branding. The exception is a required consent script a user must read which mentions Tavus when creating a custom replica.',
      'Enterprise users are also able to white-label the consent passage.',
    ],
  },
  {
    value: 'item-11',
    question: 'What does white-labeled product mean?',
    answers: [
      'Tavus provides fully white-labeled APIs which can be embedded into your product seamlessly, without Tavus branding. The exception is a required consent script a user must read which mentions Tavus.',
      'Enterprise users are also able to white-label the consent passage.',
    ],
  },
  {
    value: 'item-12',
    question: 'What is included in Enterprise support?',
    answers: [
      'Enterprise users have access to a private, dedicated Slack channel. We host a kick off meeting, and provide build support with API implementation, prompt engineering, integrations, customizations, UX/UI reviews, and more.',
      `We're your internal AI video team- and that means we’re building together.`,
    ],
  },
  {
    value: 'item-13',
    question: 'I have a question, how can I get in touch?',
    answers: [
      <span key="item-15-billing">
        You can reach us at{' '}
        <a href="mailto:billing@tavus.io" className="text-primary underline">
          billing@tavus.io
        </a>
      </span>,
    ],
  },
];
