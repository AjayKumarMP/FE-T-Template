import React from 'react';

import { ChevronRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { LLMFields } from '../LLMFields';
import { PerceptionFields } from '../PerceptionFields';
import { STTFields } from '../STTFields';
import { TTSFields } from '../TTSFields';

const CollapsedItem = ({
  title,
  subtitle,
  onClick,
}: {
  title: string;
  subtitle: string;
  onClick: () => void;
}) => {
  return (
    <div
      className="group flex cursor-pointer items-center justify-between rounded-sm border px-4 py-3.5 hover:text-primary"
      onClick={onClick}
    >
      <div>
        <h3 className="mb-2 text-sm font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <span className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1">
        <ChevronRight className="size-4" />
      </span>
    </div>
  );
};

const CollapsedLayers = ({
  setSelectedLayer,
}: {
  setSelectedLayer: (
    layer: 'llm' | 'tts' | 'perception' | 'stt' | null,
  ) => void;
}) => {
  return (
    <div className="space-y-4">
      <CollapsedItem
        title="Language Model (LLM)"
        subtitle="Choose the LLM model and configure integration parameters."
        onClick={() => setSelectedLayer('llm')}
      />
      <CollapsedItem
        title="Perception"
        subtitle="The perception model to use."
        onClick={() => setSelectedLayer('perception')}
      />
      <CollapsedItem
        title="Speech-to-Text (STT)"
        subtitle="Configure the settings for the selected speech-to-text engine."
        onClick={() => setSelectedLayer('stt')}
      />
      <CollapsedItem
        title="Text-to-Speech (TTS)"
        subtitle="Configure the settings for the selected text-to-speech engine."
        onClick={() => setSelectedLayer('tts')}
      />

      <div className="mt-4 text-sm font-medium text-muted-foreground">
        Need help?{' '}
        <Button variant="link" size="sm" className="p-0" asChild>
          <a
            href="https://docs.tavus.io/api-reference/personas/create-persona"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the guide
          </a>
        </Button>
      </div>
    </div>
  );
};

export const LayersInputs = () => {
  const [selectedLayer, setSelectedLayer] = React.useState<
    'llm' | 'tts' | 'perception' | 'stt' | null
  >(null);

  if (selectedLayer === 'llm') {
    return <LLMFields setSelectedLayer={setSelectedLayer} />;
  }
  if (selectedLayer === 'tts') {
    return <TTSFields setSelectedLayer={setSelectedLayer} />;
  }
  if (selectedLayer === 'perception') {
    return <PerceptionFields setSelectedLayer={setSelectedLayer} />;
  }
  if (selectedLayer === 'stt') {
    return <STTFields setSelectedLayer={setSelectedLayer} />;
  }

  return <CollapsedLayers setSelectedLayer={setSelectedLayer} />;
};
