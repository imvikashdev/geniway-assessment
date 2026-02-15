import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateTicket, Priority, TicketStatus } from '../hooks/useTickets';
import { X, Loader2, Plus, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

const ticketSchema = z.object({
  customerName: z.string().min(1, 'Name is required'),
  customerEmail: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  description: z.string().min(1, 'Description is required'),
  priority: z.nativeEnum(Priority),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

export const CreateTicket = () => {
  const [isOpen, setIsOpen] = useState(false);
  const createTicket = useCreateTicket();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      priority: Priority.LOW,
    },
  });

  const onSubmit = (data: TicketFormValues) => {
    createTicket.mutate(data, {
      onSuccess: () => {
        setIsOpen(false);
        reset();
      },
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-zinc-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
      >
        <Plus className="w-4 h-4" />
        New Ticket
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-white/20 animate-in zoom-in-95 duration-200 p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900">
            New Support Ticket
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {createTicket.isError && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Failed to create ticket. Please try again.
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                Name
              </label>
              <input
                {...register('customerName')}
                placeholder="Jane Doe"
                className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-zinc-400 transition-all"
              />
              {errors.customerName && (
                <p className="text-xs text-red-500">
                  {errors.customerName.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                Email
              </label>
              <input
                {...register('customerEmail')}
                placeholder="jane@example.com"
                className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-zinc-400 transition-all"
              />
              {errors.customerEmail && (
                <p className="text-xs text-red-500">
                  {errors.customerEmail.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Subject
            </label>
            <input
              {...register('subject')}
              placeholder="Brief summary of the issue"
              className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-zinc-400 transition-all"
            />
            {errors.subject && (
              <p className="text-xs text-red-500">{errors.subject.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Priority
            </label>
            <div className="flex gap-2">
              {[Priority.LOW, Priority.MEDIUM, Priority.HIGH].map((p) => (
                <label key={p} className="cursor-pointer">
                  <input
                    type="radio"
                    value={p}
                    {...register('priority')}
                    className="sr-only peer"
                  />
                  <div
                    className={cn(
                      'px-3 py-1.5 text-xs font-medium border rounded-lg transition-all peer-checked:ring-2 peer-checked:ring-offset-1 select-none',
                      p === Priority.LOW
                        ? 'bg-zinc-50 text-zinc-600 border-zinc-200 peer-checked:border-zinc-500 peer-checked:ring-zinc-400'
                        : p === Priority.MEDIUM
                          ? 'bg-orange-50 text-orange-600 border-orange-200 peer-checked:border-orange-500 peer-checked:ring-orange-400'
                          : 'bg-red-50 text-red-600 border-red-200 peer-checked:border-red-500 peer-checked:ring-red-400',
                    )}
                  >
                    {p}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Description
            </label>
            <textarea
              {...register('description')}
              rows={4}
              placeholder="Detailed description of the problem..."
              className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-zinc-400 transition-all resize-none"
            />
            {errors.description && (
              <p className="text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={createTicket.isPending}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-zinc-900 rounded-lg hover:bg-black active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {createTicket.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Create Ticket'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
