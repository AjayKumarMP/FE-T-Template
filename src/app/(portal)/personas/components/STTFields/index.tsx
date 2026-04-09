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

import {
  ComponentWithSetSelectedLayerProps,
  LayerHeader,
} from '../LayerHeader';
import { usePersonaFormStore } from '../../hooks/usePersonaFormStore';

import { SENSITIVITIES, STT_ENGINES } from '@/types';

export const STTFields: React.FC<ComponentWithSetSelectedLayerProps> = ({
  setSelectedLayer,
}) => {
  const [stt, setSTT] = usePersonaFormStore(
    useShallow(state => [state.stt, state.setSTT]),
  );
  const {
    stt_engine,
    participant_pause_sensitivity,
    participant_interrupt_sensitivity,
    hotwords,
    smart_turn_detection,
  } = stt || {};

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setSTT({ [name]: value });
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setSTT({ [name]: value.trim() });
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <LayerHeader
        setSelectedLayer={setSelectedLayer}
        title="Speech-to-Text (STT)"
        subtitle="Configure the settings for the selected speech-to-text engine."
      />
      <div>
        <LabelWithPopover
          popoverContent={<p>The STT engine that will be used.</p>}
        >
          STT Engine
        </LabelWithPopover>
        <Select
          value={stt_engine}
          onValueChange={value => setSTT({ stt_engine: value as STT_ENGINES })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select STT Engine" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={STT_ENGINES.TAVUS_TURBO}>Tavus Turbo</SelectItem>
            <SelectItem value={STT_ENGINES.TAVUS_ADVANCED}>
              Tavus Advanced
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              Use this parameter to control how long of a pause you can take
              before the replica will respond to you.
            </p>
          }
        >
          Participant Pause Sensitivity
        </LabelWithPopover>
        <Select
          value={participant_pause_sensitivity}
          onValueChange={value =>
            setSTT({
              participant_pause_sensitivity: value as SENSITIVITIES,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Participant Pause Sensitivity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={SENSITIVITIES.SUPERLOW}>Super Low</SelectItem>
            <SelectItem value={SENSITIVITIES.VERYLOW}>Very Low</SelectItem>
            <SelectItem value={SENSITIVITIES.LOW}>Low</SelectItem>
            <SelectItem value={SENSITIVITIES.MEDIUM}>Medium</SelectItem>
            <SelectItem value={SENSITIVITIES.HIGH}>High</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <LabelWithPopover
          popoverContent={
            <p>
              Use this parameter to control how long you can speak before the
              replica will be interrupted by you.
            </p>
          }
        >
          Participant Interrupt Sensitivity
        </LabelWithPopover>
        <Select
          value={participant_interrupt_sensitivity}
          onValueChange={value =>
            setSTT({
              participant_interrupt_sensitivity: value as SENSITIVITIES,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Participant Interrupt Sensitivity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={SENSITIVITIES.SUPERLOW}>Super Low</SelectItem>
            <SelectItem value={SENSITIVITIES.VERYLOW}>Very Low</SelectItem>
            <SelectItem value={SENSITIVITIES.LOW}>Low</SelectItem>
            <SelectItem value={SENSITIVITIES.MEDIUM}>Medium</SelectItem>
            <SelectItem value={SENSITIVITIES.HIGH}>High</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <LabelWithPopover
          popoverContent={
            <p>The hotwords that will be used for the STT engine.</p>
          }
        >
          Hotwords
        </LabelWithPopover>
        <Input
          type="text"
          placeholder="Enter hotwords"
          name="hotwords"
          value={hotwords}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={stt_engine !== STT_ENGINES.TAVUS_ADVANCED}
        />
      </div>
      <div className="flex gap-2">
        <Checkbox
          id="smart_turn_detection"
          checked={smart_turn_detection}
          onCheckedChange={() =>
            setSTT({ smart_turn_detection: !smart_turn_detection })
          }
        />
        <LabelWithPopover
          popoverContent={
            <p>
              Smart Turn Detection enhances the natural flow of conversation
              between participants and digital replicas. This intelligent system
              uses lexical and semantic analysis to determine the optimal moment
              for the digital replica to respond. The default value is set to
              true.
            </p>
          }
        >
          Enable Smart Turn Detection
        </LabelWithPopover>
      </div>
    </div>
  );
};
