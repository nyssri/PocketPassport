import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Chat from "@/pages/Chat";
import Documents from "@/pages/Documents";
import Currency from "@/pages/Currency";
import Magazine from "@/pages/Magazine";
import Safety from "@/pages/Safety";
import Neighborhoods from "@/pages/Neighborhoods";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/trip/:tripId">
        {(params) => <Dashboard tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/chat">
        {(params) => <Chat tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/documents">
        {(params) => <Documents tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/currency">
        {(params) => <Currency tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/magazine">
        {(params) => <Magazine tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/safety">
        {(params) => <Safety tripId={params.tripId} />}
      </Route>
      <Route path="/trip/:tripId/neighborhoods">
        {(params) => <Neighborhoods tripId={params.tripId} />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
