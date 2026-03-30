import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import RequestService from "@/pages/RequestService";
import Auth from "@/pages/Auth";
import Consulting from "@/pages/Consulting";
import BusinessManagement from "@/pages/BusinessManagement";
import Blog from "@/pages/Blog";
import About from "@/pages/About";
import FeasibilityStudy from "@/pages/FeasibilityStudy";

const queryClient = new QueryClient();

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/request" component={RequestService} />
        <Route path="/auth" component={Auth} />
        <Route path="/consulting" component={Consulting} />
        <Route path="/business-management" component={BusinessManagement} />
        <Route path="/blog" component={Blog} />
        <Route path="/about" component={About} />
        <Route path="/feasibility/:industry" component={FeasibilityStudy} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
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
