'use client';

import React from 'react';

// import { zodResolver } from '@hookform/resolvers/zod';
// import { Pencil } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { z } from 'zod';
// import { Button } from '@/components/ui/button';
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from '@/components/ui/form';
// import { Input } from '@/components/ui/input';
// import { toast } from '@/components/ui/use-toast';
import { ILipsyncVideo } from '@/types';

// const FormSchema = z.object({
//   title: z.string().min(1, {
//     message: 'Title cannot be empty.',
//   }),
// });

interface EditableTitleProps {
  lipsync_name?: ILipsyncVideo['lipsync_name'];
  status?: ILipsyncVideo['status'];
}

const EditableTitle: React.FC<EditableTitleProps> = ({
  lipsync_name,
  // status,
}) => {
  // const [title, setTitle] = useState<string>(lipsync_name || '');
  // const [isEditing, setIsEditing] = useState<boolean>(false);
  // const [tempTitle, setTempTitle] = useState<string>(title);
  // const inputRef = useRef<HTMLInputElement>(null);
  // const wrapperRef = useRef<HTMLDivElement>(null);

  // const form = useForm<z.infer<typeof FormSchema>>({
  //   resolver: zodResolver(FormSchema),
  //   defaultValues: {
  //     title: lipsync_name || '',
  //   },
  // });

  // const handleRevert = useCallback(() => {
  //   setTempTitle(title);
  //   setIsEditing(false);
  //   form.clearErrors('title');
  // }, [form, title]);

  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     console.log('handleClickOutside 111');
  //     if (
  //       wrapperRef.current &&
  //       !wrapperRef.current.contains(event.target as Node)
  //     ) {
  //       console.log('handleClickOutside 222');

  //       handleRevert();
  //     }
  //   };

  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, [handleRevert]);

  // const handleEdit = () => {
  //   // if (status === LipsyncVideoStatus.READY) {
  //   setIsEditing(true);
  //   setTempTitle(title);
  //   // }
  // };

  // const handleSave = () => {
  //   if (tempTitle.trim() === '') {
  //     form.setError('title', {
  //       type: 'manual',
  //       message: 'Title cannot be empty.',
  //     });
  //     handleRevert();
  //   } else {
  //     setTitle(tempTitle);
  //     setIsEditing(false);
  //     form.clearErrors('title');
  //     console.log('SAVED');
  //   }
  // };

  // const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
  //   if (event.key === 'Enter') {
  //     handleSave();
  //   } else if (event.key === 'Escape') {
  //     handleRevert();
  //   }
  // };

  return (
    <div className="flex items-center gap-2">
      <h2 className="text-lg font-semibold">
        {lipsync_name || 'Untitled Lipsync'}
      </h2>
      {/* {!isEditing ? (
        <Button
          variant="ghost"
          size="icon"
          className="size-6"
          onClick={handleEdit}
        >
          <Pencil className="size-3" />
        </Button>
      ) : (
        <div ref={wrapperRef} className="flex items-center gap-1">
          <Form {...form}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSave();
              }}
              className="flex items-center gap-1"
            >
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        ref={inputRef}
                        value={tempTitle}
                        onChange={(e) => setTempTitle(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="h-7 w-40"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
      )} */}
    </div>
  );
};

export { EditableTitle };
