import { FC } from "react";
import { IPoliticalBiasMeterProps } from "@/types";
import { biasColors, biasLabels } from "@/utils";

const PoliticalBiasMeter: FC<IPoliticalBiasMeterProps> = ({ bias }) => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        <div className={`h-3 w-3 rounded-full ${biasColors[bias]}`} />
        <span className="text-sm font-medium">{biasLabels[bias]}</span>
      </div>
    </div>
  );
};

export default PoliticalBiasMeter;
