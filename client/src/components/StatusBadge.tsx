import { TicketStatus } from '../hooks/useTickets';
import { cn } from '../lib/utils';
import { Circle, Clock, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config = {
    [TicketStatus.OPEN]: {
      label: 'Open',
      icon: Circle,
      style: 'bg-zinc-100 text-zinc-700 border-zinc-200',
    },
    [TicketStatus.IN_PROGRESS]: {
      label: 'In Progress',
      icon: Clock,
      style: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    [TicketStatus.RESOLVED]: {
      label: 'Resolved',
      icon: CheckCircle2,
      style: 'bg-green-50 text-green-700 border-green-200',
    },
  };

  const { label, icon: Icon, style } = config[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors',
        style,
        className,
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
};
