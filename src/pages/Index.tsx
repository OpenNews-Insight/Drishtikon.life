import CategoryFilters from "../components/CategoryFilters";
import TopicsGrid from "../components/TopicsGrid";

const Index = () => {
  return (
    <div className="bg-background min-h-screen">
      <div className="container max-w-7xl mx-auto px-4 pb-8">
        <CategoryFilters />
        <TopicsGrid />
      </div>
    </div>
  );
};

export default Index;
