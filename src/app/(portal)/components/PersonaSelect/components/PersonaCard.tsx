import { useState } from 'react';

import { ChevronRight, ChevronUp } from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';

import { useReplicaQuery } from '@/hooks';
import { cn, createReplicaThumbnailUrl } from '@/utils';

import { IPersona } from '@/types';

export const PersonaCard = ({
  persona,
  isSelected,
  onClick,
}: {
  persona: IPersona;
  isSelected: boolean;
  onClick: (id?: IPersona['persona_id']) => void;
}) => {
  const { data: replica } = useReplicaQuery(
    persona.default_replica_id as string,
    {
      enabled: !!persona.default_replica_id,
    },
  );

  return (
    <div
      className={cn('flex cursor-pointer space-x-4 rounded-lg border p-4', {
        'border-primary': isSelected,
      })}
      onClick={() => onClick(persona.persona_id)}
    >
      <Avatar className="size-8">
        <video
          className="aspect-video size-full rounded-md bg-black object-cover"
          muted
          crossOrigin="anonymous"
        >
          <source
            src={createReplicaThumbnailUrl(replica?.thumbnail_video_url)}
            type="video/mp4"
          />
        </video>
      </Avatar>
      <div className="w-full overflow-hidden">
        <h3 className="truncate text-wrap font-semibold">
          {persona.persona_name}
        </h3>
        <p className="mt-1 w-full text-sm text-muted-foreground">
          <p className="mt-1 hidden w-full text-sm text-muted-foreground lg:block lg:truncate">
            {persona.system_prompt}
          </p>

          <TruncatedText text={persona.system_prompt} className="lg:hidden" />
        </p>
      </div>
    </div>
  );
};

const TruncatedText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={cn(
        `transition-all ${isExpanded ? 'h-auto' : 'max-h-32 overflow-hidden'}`,
        className,
      )}
    >
      {text && (
        <>
          {isExpanded ? (
            text
          ) : (
            <>
              {text.split(' ').slice(0, 5).join(' ')}{' '}
              {text.split(' ').length > 5 && (
                <>
                  <br />
                  <button
                    onClick={() => setIsExpanded(true)}
                    className="mt-4 flex font-semibold hover:underline"
                  >
                    Read More <ChevronRight className="ml-1 size-5" />
                  </button>
                </>
              )}
            </>
          )}

          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="mt-4 flex font-semibold hover:underline"
            >
              Show Less <ChevronUp className="ml-1 size-5" />
            </button>
          )}
        </>
      )}
    </div>
  );
};
