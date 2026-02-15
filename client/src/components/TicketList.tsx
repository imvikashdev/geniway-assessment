import { useTickets } from '../hooks/useTickets';
import { TicketItem } from './TicketItem';
import { Loader2, Inbox } from 'lucide-react';

export const TicketList = () => {
  const { data: tickets, isLoading, isError } = useTickets();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-400 animate-pulse">
        <Loader2 className="w-8 h-8 animate-spin mb-2" />
        <p className="text-sm">Loading tickets...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-center border border-red-100 bg-red-50/50 rounded-xl">
        <p className="text-sm text-red-600">
          Failed to load tickets. Is the backend running?
        </p>
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-400 border border-dashed border-zinc-200 rounded-xl bg-zinc-50/50">
        <Inbox className="w-10 h-10 mb-3 opacity-20" />
        <p className="text-sm">No tickets found.</p>
        <p className="text-xs text-zinc-400 mt-1">Create one to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {tickets.map((ticket) => (
        <TicketItem key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
};
