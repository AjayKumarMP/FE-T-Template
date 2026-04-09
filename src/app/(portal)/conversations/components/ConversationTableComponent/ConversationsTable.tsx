import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';

import { CopyRequestID } from '@/components/CopyRequestID';
import { StatusBadge } from '@/components/StatusBadge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { IConversation } from '@/types';

interface ConversationsTableProps {
  conversations?: IConversation[];
  onOpenChange: (id: string) => void;
  HeaderOption: string[];
}

export const ConversationsTable = ({
  conversations = [],
  onOpenChange,
  HeaderOption,
}: ConversationsTableProps) => {
  return (
    <Table>
      <TableHeader className="[&_tr]:border-none">
        <tr>
          {HeaderOption.map((header, index) => (
            <TableHead key={index}>{header}</TableHead>
          ))}
        </tr>
      </TableHeader>
      <TableBody>
        {conversations.map(
          ({
            conversation_name,
            persona_id,
            conversation_id,
            status,
            created_at,
          }) => (
            <TableRow
              tabIndex={0}
              onClick={() => onOpenChange(conversation_id)}
              key={conversation_id}
              className="group cursor-pointer rounded-lg border-none outline-offset-[-1px] outline-border hover:bg-transparent hover:outline"
            >
              <TableCell className="px-4 py-2 text-left">
                <div className="max-w-[25ch] md:max-w-[40ch] lg:max-w-[35ch] xl:max-w-[60ch] 2xl:max-w-[80ch]">
                  <p className="mt-1 truncate font-semibold">
                    {conversation_name}
                  </p>
                </div>
              </TableCell>
              <TableCell className="px-4 py-2">
                {persona_id ? <CopyRequestID id={persona_id} /> : null}
              </TableCell>
              <TableCell className="px-4 py-2">
                <CopyRequestID id={conversation_id} />
              </TableCell>
              <TableCell className="px-4 py-2">
                <StatusBadge status={status} />
              </TableCell>
              <TableCell className="whitespace-nowrap px-4 py-3 font-medium lg:py-2">
                {created_at && format(created_at, 'MMMM d, h:mm aaa')}
              </TableCell>
              <TableCell className="px-4 py-2">
                <span className="sr-only">Actions</span>
              </TableCell>
              <TableCell className="px-4 py-2">
                <ArrowRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
              </TableCell>
            </TableRow>
          ),
        )}
      </TableBody>
    </Table>
  );
};
