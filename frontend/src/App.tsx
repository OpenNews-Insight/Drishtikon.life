import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import Header from "@/layout/header";
import Footer from "@/layout/footer";
import { useEffect } from "react";
import { logDomainInfo } from "@/utils/shared";

const queryClient = new QueryClient();

const App = () => {
  // Log domain info on app load for debugging
  useEffect(() => {
    logDomainInfo();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Header />
        <Outlet />
        <Footer />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
