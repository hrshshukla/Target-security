import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from '@/pages/Home';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Loader from '@/components/Loader';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

const VISITED_KEY = 'ts_visited';

function App() {
  const isReturning = localStorage.getItem(VISITED_KEY) === '1';

  const [showLoader, setShowLoader]     = useState(true);
  const [contentReady, setContentReady] = useState(false);

  function handleLoaderComplete() {
    // Mark visitor so subsequent loads use the fast path
    localStorage.setItem(VISITED_KEY, '1');
    // Reveal website content — starts fading in while loader is still fading out
    setContentReady(true);
    // Unmount the loader node after its CSS fade (0.65s) fully finishes
    // Returning visitors use a shorter fade, so unmount sooner
    setTimeout(() => setShowLoader(false), isReturning ? 350 : 700);
  }

  return (
    <>
      {showLoader && <Loader onComplete={handleLoaderComplete} returning={isReturning} />}

      {/* Website wrapper — invisible until loader signals complete, then fades + lifts in */}
      <div
        style={{
          opacity: contentReady ? 1 : 0,
          transition: contentReady
            ? 'opacity 0.75s cubic-bezier(0.4,0,0.2,1)'
            : 'none',
        }}
      >
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                <Router />
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </div>
    </>
  );
}

export default App;
