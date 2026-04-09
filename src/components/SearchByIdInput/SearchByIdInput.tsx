import { FC } from 'react';

import { SearchByIdProps } from './types';

const SearchByIdInput: FC<SearchByIdProps> = ({
  id,
  name,
  handleInputChange,
  placeholder,
}) => {
  return (
    <div className="flex w-full items-center gap-1 rounded-md border bg-background p-2.5 px-2 sm:px-2.5">
      <code className="inline-flex gap-1 text-sm text-muted-foreground">
        <span className="font-medium">GET</span>
        <span className="">|</span>
        <span className="hidden sm:inline">/</span>
        <span className="hidden text-foreground sm:inline">v2</span>
        <span className="hidden sm:inline">/</span>
        <span className="hidden text-foreground sm:inline">{name}</span>
        <span className="hidden sm:inline">/</span>
      </code>
      <input
        value={id}
        onChange={handleInputChange}
        maxLength={20}
        type="text"
        placeholder={placeholder}
        className="h-5 w-full rounded-md border border-none bg-background p-0 text-muted-foreground focus:outline-none focus:ring-0"
      />
    </div>
  );
};

export { SearchByIdInput };
