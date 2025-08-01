import { BIAS_COLORS, BIAS_LABEL_BN } from "@/constant";
import { toBengaliNumber } from "@/utils";
import { FC } from "react";

const BiasBar: FC<{
  distribution: { label: string; count: number }[];
}> = ({ distribution }) => {
  const total = distribution?.reduce((sum, d) => sum + d.count, 0);

  if (total === 0) {
    return (
      <div className="flex w-full rounded overflow-hidden">
        <div
          style={{
            width: "100%",
            background: BIAS_COLORS["Unknown"] || "#a1a1aa",
          }}
          title={`${BIAS_LABEL_BN["Unknown"]}: ${toBengaliNumber(100)}%`}
          className="h-6 flex justify-center items-center text-gray-700"
        >
          {toBengaliNumber(100)}%
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full rounded overflow-hidden">
      {distribution.map(({ label, count }) => {
        const percent = total ? Math.round((count / total) * 100) : 0;
        const barWidth = percent === 0 ? 10 : percent;
        return (
          <div
            key={label}
            style={{
              width: `${barWidth}%`,
              background: BIAS_COLORS[label] || "#a1a1aa",
            }}
            title={`${BIAS_LABEL_BN[label] || label}: ${toBengaliNumber(
              percent
            )}%`}
            className="h-6 flex justify-center text-xs font-bold items-center text-white"
          >
            {toBengaliNumber(percent)}%
          </div>
        );
      })}
    </div>
  );
};
export default BiasBar;
