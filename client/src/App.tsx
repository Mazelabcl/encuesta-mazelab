import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import FastWizard from "./components/FastWizard";
import AdminPage from "./pages/admin";

function Router() {
  return (
    <Switch>
      <Route path="/" component={FastWizard} />
      <Route path="/admin" component={AdminPage} />
      <Route component={FastWizard} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
