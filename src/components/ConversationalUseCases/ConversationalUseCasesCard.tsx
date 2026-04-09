'use client';

import { FC, memo } from 'react';

import { ArrowRight } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

interface ConversationalUseCasesCardProps {
  title: string;
  subtitle: string;
  persona_id: string;
  imageSrc: string;
  onClick: (persona_id: string) => void;
}

export const ConversationalUseCasesCard: FC<ConversationalUseCasesCardProps> =
  memo(({ title, subtitle, persona_id, imageSrc, onClick }) => {
    const handleClick = () => {
      onClick(persona_id);
    };

    return (
      <Card
        className="group flex h-full min-h-70.5 cursor-pointer flex-col overflow-hidden rounded-md border transition-all hover:shadow-md"
        onClick={handleClick}
      >
        <CardContent className="relative flex flex-1 flex-col items-start justify-end p-0">
          <div className="absolute inset-0 size-full overflow-hidden">
            <img
              src={imageSrc}
              alt={title}
              className="size-full object-cover object-top"
            />
          </div>
          <div className="relative m-2 flex flex-col gap-1 rounded-md bg-blur-background p-3 text-secondary backdrop-blur-xl">
            <h3 className="text-base font-semibold">{title}</h3>
            <div className="flex items-end gap-2">
              <p className="text-sm">{subtitle}</p>
              <span>
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  });

ConversationalUseCasesCard.displayName = 'ConversationalUseCasesCard';
