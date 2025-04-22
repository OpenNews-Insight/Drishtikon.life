
import React, { useEffect } from "react";
import { DiscoveryProvider } from "../contexts/DiscoveryContext";
import DiscoveryHeader from "../components/DiscoveryHeader";
import CategoryFilters from "../components/CategoryFilters";
import TopicsGrid from "../components/TopicsGrid";
import Footer from "../components/Footer";

const Index = () => {
  // Set page title
  useEffect(() => {
    document.title = "Drishtikon | AI-Powered Discovery";
  }, []);

  return (
    <DiscoveryProvider>
      <div className="container min-h-screen max-w-7xl mx-auto px-4 py-8">
        <DiscoveryHeader />
        <CategoryFilters />
        <TopicsGrid />
      </div>
      <Footer />
    </DiscoveryProvider>
  );
};

export default Index;
