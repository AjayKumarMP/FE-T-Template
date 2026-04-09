import React from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import { FaqItem as FaqItemProps, faqs } from './constants';

const FaqItem: React.FC<FaqItemProps> = ({ value, question, answers }) => (
  <AccordionItem value={value} className="last:border-b-0">
    <AccordionTrigger className="my-6 p-0 text-left text-lg font-semibold hover:no-underline">
      {question}
    </AccordionTrigger>
    {answers.map((answer, index) => (
      <AccordionContent key={index} className="mb-6 p-0 text-base font-medium">
        {answer}
      </AccordionContent>
    ))}
  </AccordionItem>
);

export const PricingFAQs: React.FC = () => (
  <div>
    <h1 className="mb-2 text-xl font-semibold sm:text-2xl">Pricing FAQs</h1>
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue={faqs[0].value}
    >
      {faqs.map((faq: FaqItemProps) => (
        <FaqItem
          key={faq.value}
          value={faq.value}
          question={faq.question}
          answers={faq.answers}
        />
      ))}
    </Accordion>
  </div>
);
