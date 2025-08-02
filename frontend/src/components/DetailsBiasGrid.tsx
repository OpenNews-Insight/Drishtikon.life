import BiasMeter from "./feature/Bias/bias-meter";

const DetailsBiasGrid = ({ newsArticle }) => {
  return (
    <div className="overflow-hidden">
      <BiasMeter newsArticle={newsArticle} isFeaturedCard={false} />
    </div>
  );
};

export default DetailsBiasGrid;
