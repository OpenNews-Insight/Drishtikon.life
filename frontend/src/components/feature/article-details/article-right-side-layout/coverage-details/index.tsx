import { Info } from "lucide-react";
import { cn, toBengaliNumber } from "@/utils";
import { BIAS_COLORS } from "@/constant";

const biasLabels = {
  political: { AL: "আওয়ামী লীগ", BNP: "বিএনপি", Neutral: "নিরপেক্ষ" },
  geopolitical: {
    India: "ভারতপন্থী",
    AntiIndia: "ভারতবিরোধী",
    Neutral: "নিরপেক্ষ",
  },
  socio_cultural: {
    Islamic: "ইসলামপন্থী",
    Secular: "ধর্মনিরপেক্ষ",
    Neutral: "নিরপেক্ষ",
  },
};

const biasCategories = [
  { key: "political", label: "রাজনৈতিক", keys: ["AL", "BNP", "Neutral"] },
  {
    key: "geopolitical",
    label: "ভৌগোলিক",
    keys: ["India", "AntiIndia", "Neutral"],
  },
  {
    key: "socio_cultural",
    label: "সামাজিক-সাংস্কৃতিক",
    keys: ["Islamic", "Secular", "Neutral"],
  },
];

const CoverageDetails = ({ newsArticle }) => {
  const sources = newsArticle?.info?.sources || [];

  return (
    <div className="text-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-bold">বিস্তারিত কভারেজ</h3>
        <Info className="text-gray-800" size={16} />
      </div>

      {biasCategories.map((cat) => {
        const counts = {};
        cat.keys.forEach((k) => (counts[k] = 0));
        sources.forEach((src) => {
          const bias = src.bias_label?.[cat.key];
          if (bias && bias in counts) counts[bias]++;
        });

        const total = sources.length;
        const percentages = {};
        cat.keys.forEach(
          (k) => (percentages[k] = total ? (counts[k] / total) * 100 : 0)
        );

        const maxBias = cat.keys.reduce((a, b) =>
          counts[a] >= counts[b] ? a : b
        );
        const dominantBias = {
          type: biasLabels[cat.key][maxBias],
          max: Math.round(percentages[maxBias] * 100) / 100,
          color: BIAS_COLORS[maxBias] || "text-black",
        };

        return (
          <div key={cat.key} className="py-3 border-b-2">
            <div className="mb-2">
              <span className="font-semibold">{cat.label}</span>
            </div>
            {/* Total Sources */}
            <div className="flex items-center justify-between">
              <span>মোট উৎস</span>
              <span className="font-bold text-xl">
                {toBengaliNumber(total)}
              </span>
            </div>
            {/* Bias Breakdown */}
            <div className="space-y-2 mt-2">
              {cat.keys
                .filter((k) => percentages[k] > 0)
                .map((k) => (
                  <div className="flex items-center justify-between" key={k}>
                    <span>{biasLabels[cat.key][k]}</span>
                    <span className="font-semibold">
                      {toBengaliNumber(percentages[k].toFixed(2))}%
                    </span>
                  </div>
                ))}
            </div>

            {/* Bias Distribution Summary */}
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold">পক্ষপাত</span>
              </div>
              <span
                className={cn("text-sm font-semibold mt-1")}
                style={{ color: dominantBias.color }}
              >
                {toBengaliNumber(dominantBias.max)}% {dominantBias.type}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CoverageDetails;
