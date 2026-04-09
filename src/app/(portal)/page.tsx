import { ConversationalUseCases } from '@/components/ConversationalUseCases';
import { HighTrafficBanner } from '@/components/HighTrafficBanner';
import {
  Layout,
  LayoutHeader,
  LayoutHeaderButtonsBlock,
  LayoutWrapper,
} from '@/components/Layout';
import { ReadDocsButton } from '@/components/ReadDocsButton';

import {
  CTACards,
  LipsyncBanner,
  Resources,
} from '@/app/(portal)/components/HomePage';
import QuotasCard from '@/app/(portal)/components/Navigation/components/QuotasCard';

export default function Home() {
  return (
    <Layout className="bg-background">
      <HighTrafficBanner />
      <LayoutHeader title="Home" className="border-b border-border">
        <LayoutHeaderButtonsBlock>
          <QuotasCard />
          <ReadDocsButton to="home" />
        </LayoutHeaderButtonsBlock>
      </LayoutHeader>
      <LayoutWrapper className="flex flex-col gap-12">
        <LipsyncBanner />
        <ConversationalUseCases />
        <CTACards />
        <Resources />
      </LayoutWrapper>
    </Layout>
  );
}
