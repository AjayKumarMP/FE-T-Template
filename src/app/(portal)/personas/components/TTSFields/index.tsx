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

import { CodeEditorDialog } from '../CodeEditorDialog/CodeEditorDialog';
import {
  ComponentWithSetSelectedLayerProps,
  LayerHeader,
} from '../LayerHeader';
import { TTSData, usePersonaFormStore } from '../../hooks/usePersonaFormStore';

import { TTS_ENGINES } from '@/types';

const placeholder = {
  speed: 'normal',
  emotion: ['positivity:high', 'curiosity'],
};

export const TTSFields: React.FC<ComponentWithSetSelectedLayerProps> = ({
  setSelectedLayer,
}) => {
  const [tts, setTTS] = usePersonaFormStore(
    useShallow(state => [state.tts, state.setTTS]),
  );
  const {
    tts_engine,
    external_voice_id,
    api_key,
    tts_emotion_control,
    tts_model_name,
    voice_settings,
    playht_user_id,
  } = tts || {};

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setTTS({ [name]: value });
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setTTS({ [name]: value.trim() });
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <LayerHeader
        setSelectedLayer={setSelectedLayer}
        title="Text-to-Speech (TTS)"
        subtitle="Configure the settings for the selected text-to-speech engine."
      />
      <div>
        <LabelWithPopover
          popoverContent={<p>The TTS engine that will be used.</p>}
        >
          TTS Engine
        </LabelWithPopover>
        <Select
          value={tts_engine}
          onValueChange={value => setTTS({ tts_engine: value as TTS_ENGINES })}
        >
          <SelectTrigger>
            <SelectValue placeholder="TTS Engine" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={TTS_ENGINES.DEFAULT}>Tavus Default</SelectItem>
            <SelectItem value={TTS_ENGINES.CARTESIA}>Cartesia</SelectItem>
            <SelectItem value={TTS_ENGINES.ELEVENLABS}>Elevenlabs</SelectItem>
            <SelectItem value={TTS_ENGINES.PLAYHT}>Playht</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {tts_engine === TTS_ENGINES.PLAYHT && (
        <div>
          <Input
            type="text"
            placeholder="Enter playht user ID"
            name="playht_user_id"
            value={playht_user_id}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
      )}
      <div>
        <LabelWithPopover
          popoverContent={<p>The voice ID to be used for the TTS engine.</p>}
        >
          External Voice ID
        </LabelWithPopover>
        <Input
          type="text"
          placeholder="Enter voice ID"
          name="external_voice_id"
          value={external_voice_id}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={tts_engine === TTS_ENGINES.DEFAULT}
        />
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              The custodial API key to be used to make requests to the chosen
              TTS provider.
            </p>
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
          disabled={tts_engine === TTS_ENGINES.DEFAULT}
        />
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              The model name that will be used by the TTS engine. Please double
              check this with the TTS provider you are using to ensure valid
              model names.
            </p>
          }
        >
          Model Name
        </LabelWithPopover>
        <Input
          type="text"
          placeholder="Enter model name"
          name="tts_model_name"
          value={tts_model_name}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={tts_engine === TTS_ENGINES.DEFAULT}
        />
      </div>
      <div className="flex gap-2">
        <Checkbox
          id="tts_emotion_control"
          checked={tts_emotion_control}
          onCheckedChange={() =>
            setTTS({ tts_emotion_control: !tts_emotion_control })
          }
          disabled={tts_engine !== TTS_ENGINES.CARTESIA}
        />
        <LabelWithPopover
          popoverContent={
            <p>
              If true, the TTS engine will be able to control the emotion of the
              voice. Only available for Cartesia TTS.
            </p>
          }
        >
          Enable Emotion Control
        </LabelWithPopover>
      </div>
      <CodeEditorDialog
        label="Voice Settings"
        popover="Optional voice settings to be used for the TTS engine. These vary depending on the TTS engine you are using."
        dialogTitle="Voice Settings"
        dialogSubtitle="Optional voice settings to be used for the TTS engine. These vary depending on the TTS engine you are using."
        placeholder={JSON.stringify(placeholder, null, 2)}
        value={voice_settings}
        onSave={value =>
          setTTS({ voice_settings: value as TTSData['voice_settings'] })
        }
      />
    </div>
  );
};
