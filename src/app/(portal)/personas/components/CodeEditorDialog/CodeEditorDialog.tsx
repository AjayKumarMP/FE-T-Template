import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTheme } from 'next-themes';

import { json } from '@codemirror/lang-json';
import CodeMirror from '@uiw/react-codemirror';
import { Plus, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { LabelWithPopover } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

type EditorValue = string | undefined | object | object[] | string[];

const getInitialValue = (value: EditorValue) => {
  if (typeof value === 'string') return value;
  return JSON.stringify(value, null, 2);
};

export const CodeEditorDialog = ({
  label,
  popover,
  value,
  onSave,
  placeholder,
  dialogTitle,
  dialogSubtitle,
  disabled,
}: {
  label: string;
  popover: string;
  value: EditorValue;
  dialogTitle: string;
  dialogSubtitle: string;
  placeholder: string;
  onSave: (value: EditorValue) => void;
  disabled?: boolean;
}) => {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [tempVal, setTempVal] = useState<string>('');

  useEffect(() => {
    if (open) {
      setTempVal(getInitialValue(value));
    }
  }, [open, value]);

  const onChange = useCallback((val: string) => {
    setTempVal(val);
  }, []);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSave = () => {
    try {
      if (tempVal.trim() === '') {
        onSave(undefined);
        setOpen(false);
        return;
      }
      // Try to parse as JSON if it looks like JSON
      const parsedValue: EditorValue = JSON.parse(tempVal);
      // add validation that array or object is not empty
      if (Array.isArray(parsedValue) && parsedValue.length === 0) {
        return toast({
          title: 'Invalid JSON',
          description: 'Array cannot be empty',
          variant: 'error',
        });
      }
      if (
        typeof parsedValue === 'object' &&
        Object.keys(parsedValue).length === 0
      ) {
        return toast({
          title: 'Invalid JSON',
          description: 'Object cannot be empty',
          variant: 'error',
        });
      }

      onSave(parsedValue);
      setOpen(false);
    } catch (error) {
      // If parsing fails, save as string
      console.error(error);
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      toast({
        title: 'Invalid JSON',
        description: errorMessage,
        variant: 'error',
      });
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setTempVal(getInitialValue(value));
  };

  const showedVal = useMemo(() => {
    if (typeof value === 'undefined') return '';
    if (typeof value === 'string') return value.substring(0, 15);
    return JSON.stringify(value, null, 2).substring(0, 15);
  }, [value]);

  const handleClear = () => {
    onSave(undefined);
  };

  return (
    <div>
      <LabelWithPopover popoverContent={<p>{popover}</p>}>
        {label}
      </LabelWithPopover>

      <div className="flex items-center justify-start gap-2">
        <Button
          disabled={disabled}
          variant="outline"
          className="h-8 px-6"
          type="button"
          onClick={handleOpen}
        >
          {!showedVal ? (
            <>
              <span>
                <Plus className="size-4" />
              </span>
              Add
            </>
          ) : (
            <span>{showedVal}...</span>
          )}
        </Button>
        {showedVal && (
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={handleClear}
          >
            <X className="size-4" />
          </Button>
        )}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-screen-sm flex-col gap-0 rounded-md p-0 md:h-[min(35.8125rem,80vh)]">
          <DialogHeader className="h-max flex-row items-center p-4 text-left md:p-5">
            <div>
              <DialogTitle className="mb-2 text-xl font-semibold">
                {dialogTitle}
              </DialogTitle>
              <p className="text-sm font-medium text-muted-foreground">
                {dialogSubtitle}
              </p>
            </div>
          </DialogHeader>

          <div className="h-full overflow-y-auto px-4 py-0.5 md:px-5">
            <CodeMirror
              placeholder={placeholder}
              value={tempVal}
              extensions={[json()]}
              theme={theme === 'dark' ? 'dark' : 'light'}
              className="h-full rounded-md border [&_.cm-content]:p-0 [&_.cm-editor]:h-full [&_.cm-editor]:overflow-hidden [&_.cm-editor]:rounded-sm"
              onChange={onChange}
            />
          </div>

          <DialogFooter className="mt-auto h-max rounded-b-md bg-background p-4 md:p-5">
            <div className="flex w-full flex-wrap gap-4 sm:w-auto">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button onClick={handleSave} className="w-full sm:w-auto">
                Save
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
