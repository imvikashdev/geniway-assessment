import {
  useUpdateTicketStatus,
  Ticket,
  TicketStatus,
  Priority,
} from '../hooks/useTickets';
import { StatusBadge } from './StatusBadge';
import { format } from 'date-fns';
import { MoreHorizontal, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface TicketItemProps {
  ticket: Ticket;
}

export const TicketItem = ({ ticket }: TicketItemProps) => {
  const updateStatus = useUpdateTicketStatus();
  const [isHovered, setIsHovered] = useState(false);

  const handleStatusChange = (newStatus: TicketStatus) => {
    updateStatus.mutate({ id: ticket.id, status: newStatus });
  };

  const getNextStatus = (current: TicketStatus): TicketStatus | null => {
    if (current === TicketStatus.OPEN) return TicketStatus.IN_PROGRESS;
    if (current === TicketStatus.IN_PROGRESS) return TicketStatus.RESOLVED;
    return null;
  };

  const nextStatus = getNextStatus(ticket.status);

  return (
    <div
      className="group relative flex items-center justify-between p-4 bg-white/40 backdrop-blur-sm border border-white/20 hover:border-zinc-300 transition-all duration-300 rounded-xl hover:shadow-sm hover:translate-x-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-zinc-900">
            {ticket.subject}
          </span>
          <StatusBadge status={ticket.status} />
          <span
            className={cn(
              'text-[10px] px-1.5 py-0.5 rounded border uppercase tracking-wider font-semibold',
              ticket.priority === Priority.HIGH
                ? 'bg-red-50 text-red-600 border-red-100'
                : ticket.priority === Priority.MEDIUM
                  ? 'bg-orange-50 text-orange-600 border-orange-100'
                  : 'bg-zinc-50 text-zinc-500 border-zinc-200',
            )}
          >
            {ticket.priority}
          </span>
        </div>
        <p className="text-xs text-zinc-500 line-clamp-1">
          {ticket.description}
        </p>
        <div className="flex items-center gap-2 mt-1 text-[10px] text-zinc-400">
          <span>#{ticket.id.slice(0, 8)}</span>
          <span>•</span>
          <span>{format(new Date(ticket.createdAt), 'MMM d, h:mm a')}</span>
          <span>•</span>
          <span>{ticket.customerName}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {nextStatus && (
          <button
            onClick={() => handleStatusChange(nextStatus)}
            disabled={updateStatus.isPending}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-zinc-900 rounded-lg hover:bg-black active:scale-95 transition-all text-nowrap"
          >
            Move to{' '}
            {nextStatus === TicketStatus.IN_PROGRESS
              ? 'In Progress'
              : 'Resolved'}
            <ArrowRight className="w-3 h-3" />
          </button>
        )}

        {ticket.status === TicketStatus.RESOLVED && (
          <button
            onClick={() => handleStatusChange(TicketStatus.IN_PROGRESS)}
            className="px-3 py-1.5 text-xs font-medium text-zinc-600 bg-zinc-100 rounded-lg hover:bg-zinc-200 transition-colors"
          >
            Reopen
          </button>
        )}
      </div>
    </div>
  );
};
