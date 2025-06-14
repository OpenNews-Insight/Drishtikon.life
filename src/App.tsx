import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import { DiscoveryProvider } from "./contexts/DiscoveryContext";
import Header from "./components/Header";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <DiscoveryProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Header />
        <Outlet />
        <Footer />
      </TooltipProvider>
    </DiscoveryProvider>
  </QueryClientProvider>
);

export default App;
