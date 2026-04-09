import React from 'react';

import { ChevronLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';

export interface ComponentWithSetSelectedLayerProps {
  setSelectedLayer: (
    layer: 'llm' | 'tts' | 'perception' | 'stt' | null,
  ) => void;
}

interface LayerHeaderProps extends ComponentWithSetSelectedLayerProps {
  title: string;
  subtitle: string;
}

export const LayerHeader: React.FC<LayerHeaderProps> = ({
  setSelectedLayer,
  title,
  subtitle,
}) => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-start gap-3">
        <Button
          variant="outline"
          size="icon-xs"
          onClick={() => setSelectedLayer(null)}
        >
          <ChevronLeft className="size-3" />
        </Button>
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
};
