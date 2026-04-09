import React from 'react';

import { useShallow } from 'zustand/react/shallow';

import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { LabelWithPopover } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { CodeEditorDialog } from '../CodeEditorDialog';
import {
  ComponentWithSetSelectedLayerProps,
  LayerHeader,
} from '../LayerHeader';
import { LLMData, usePersonaFormStore } from '../../hooks/usePersonaFormStore';

import { LLM_MODELS } from '@/types';

const placeholder = [
  {
    type: 'function',
    function: {
      name: 'get_current_weather',
      description: 'Get the current weather in a given location',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
          unit: {
            type: 'string',
            enum: ['celsius', 'fahrenheit'],
          },
        },
        required: ['location'],
      },
    },
  },
];

export const LLMFields: React.FC<ComponentWithSetSelectedLayerProps> = ({
  setSelectedLayer,
}) => {
  const [llm, setLLM] = usePersonaFormStore(
    useShallow(state => [state.llm, state.setLLM]),
  );
  const { model, customName, base_url, api_key, tools, speculative_inference } =
    llm || {};

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setLLM({ [name]: value });
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setLLM({ [name]: value.trim() });
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <LayerHeader
        setSelectedLayer={setSelectedLayer}
        title="Language Model (LLM)"
        subtitle="Choose the LLM model and configure integration parameters."
      />
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              The model name that will be used by the llm. To use Tavus&apos;
              llms, you may select from the following models:{' '}
              <code>tavus-llama</code>, <code>tavus-gpt-4o</code>,{' '}
              <code>tavus-gpt-4o-mini</code>. If you would like to use your own
              OpenAI compatible llm, you may provide a model, base_url, and
              api_key.
            </p>
          }
        >
          Model Name
        </LabelWithPopover>
        <Select
          value={model}
          onValueChange={value => setLLM({ model: value as LLM_MODELS })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Model name" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={LLM_MODELS.TAVUS_LLAMA}>
              tavus-llama{' '}
              <span className="text-muted-foreground">(default)</span>
            </SelectItem>
            <SelectItem value={LLM_MODELS.TAVUS_GPT_4O}>
              tavus-gpt-4o
            </SelectItem>
            <SelectItem value={LLM_MODELS.TAVUS_GPT_4O_MINI}>
              tavus-gpt-4o-mini
            </SelectItem>
            <SelectItem value={LLM_MODELS.CUSTOM}>Custom</SelectItem>
          </SelectContent>
        </Select>
        {model === LLM_MODELS.CUSTOM && (
          <Input
            className="mt-2"
            type="text"
            placeholder="Enter model name"
            name="customName"
            value={customName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </div>

      <div>
        <LabelWithPopover
          popoverContent={
            <p>The base url for your OpenAI compatible endpoint.</p>
          }
        >
          Base URL
        </LabelWithPopover>
        <Input
          type="text"
          placeholder="Enter base URL"
          name="base_url"
          value={base_url}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={model !== LLM_MODELS.CUSTOM}
        />
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>The API key for the OpenAI compatible endpoint.</p>
          }
        >
          API Key
        </LabelWithPopover>
        <Input
          type="text"
          placeholder="Enter API key"
          name="api_key"
          value={api_key}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={model !== LLM_MODELS.CUSTOM}
        />
      </div>
      <div className="flex gap-2">
        <Checkbox
          id="speculative_inference"
          checked={speculative_inference}
          onCheckedChange={() =>
            setLLM({ speculative_inference: !speculative_inference })
          }
        />
        <LabelWithPopover
          popoverContent={
            <p>If true, the LLM will be able to make speculative inferences.</p>
          }
        >
          Enable Speculative Inference
        </LabelWithPopover>
      </div>
      <CodeEditorDialog
        label="Tools"
        popover="Optional tools to provide to your custom LLM"
        dialogTitle="Tools"
        dialogSubtitle="Optional tools to provide to your custom LLM."
        placeholder={JSON.stringify(placeholder, null, 2)}
        value={tools}
        onSave={value => setLLM({ tools: value as LLMData['tools'] })}
      />
    </div>
  );
};
