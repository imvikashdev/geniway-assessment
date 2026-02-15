import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CreateTicket } from './components/CreateTicket';
import { TicketList } from './components/TicketList';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-zinc-50/50 relative">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-100/40 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-20 animate-in fade-in duration-500">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
                Geniway Support
              </h1>
              <p className="text-zinc-500 mt-2 text-sm/relaxed max-w-sm">
                Manage customer inquiries and track their resolution status
                efficiently.
              </p>
            </div>
            <CreateTicket />
          </header>
          <main>
            <TicketList />
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;
