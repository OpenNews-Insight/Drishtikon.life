import { FC, useEffect, useMemo, useState } from "react";
import { getHostname, findBiasByHostname } from "@/utils";
import { newspaperMetadata } from "@/constant";
import { SPECTRUM_VALUES, SPECTRUMS } from "@/constant";
import { SpectrumKey, MatchedSource, NewsBiasDashboardProps } from "@/types";

const NewsBiasDashboard: FC<NewsBiasDashboardProps> = ({ sources }) => {
  const [selectedSpectrum, setSelectedSpectrum] =
    useState<SpectrumKey>("political");

  // Match sources to bias data
  const matched: MatchedSource[] = useMemo(() => {
    return sources
      .map((url) => {
        const hostname = getHostname(url);
        const bias = findBiasByHostname(hostname, newspaperMetadata);
        return bias
          ? { url, hostname, name: bias.name, bias: bias.bias }
          : null;
      })
      .filter(Boolean) as MatchedSource[];
  }, [sources]);

  // Group by spectrum value
  const grouped: Record<string, MatchedSource[]> = useMemo(() => {
    const group: Record<string, MatchedSource[]> = {};
    const values = SPECTRUM_VALUES[selectedSpectrum] || [];
    values.forEach((val) => (group[val] = []));
    matched.forEach((item) => {
      const label = item.bias[selectedSpectrum]?.label || "Other";
      if (!group[label]) group[label] = [];
      group[label].push(item);
    });
    return group;
  }, [matched, selectedSpectrum]);

  const getMaxTab = (
    tabLabels: string[],
    grouped: Record<string, MatchedSource[]>
  ) => {
    if (tabLabels.length === 0) return "";
    return tabLabels.reduce(
      (maxLabel, label) =>
        grouped[label].length > grouped[maxLabel].length ? label : maxLabel,
      tabLabels[0]
    );
  };

  const tabLabels = Object.keys(grouped).filter(
    (label) => grouped[label]?.length > 0
  );

  const [activeTab, setActiveTab] = useState<string>(() =>
    getMaxTab(tabLabels, grouped)
  );

  useEffect(() => {
    setActiveTab(getMaxTab(tabLabels, grouped));
    // eslint-disable-next-line
  }, [tabLabels.join(","), JSON.stringify(grouped)]);

  // Calculate percentages
  const total = matched.length || 1;

  const barData = Object.entries(grouped).map(([label, items]) => ({
    label,
    count: items?.length,
    percent: Math.round((items?.length / total) * 100),
  }));

  return (
    <div>
      <div className="mb-4 flex justify-center gap-5 ">
        <div className="flex w-full min-h-[40px] h-full rounded  mb-6 border">
          {barData.map((d) =>
            d.count > 0 ? (
              <div
                key={d.label}
                className="flex items-center justify-center text-xs text-white font-bold p-2"
                style={{
                  width: `${d.percent}%`,
                  background: d.label.includes("Awami")
                    ? "#3b82f6"
                    : d.label.includes("BNP")
                    ? "#f43f5e"
                    : d.label.includes("Centrist")
                    ? "#fbbf24"
                    : d.label.includes("Neutral")
                    ? "#34d399"
                    : d.label.includes("Pro-India")
                    ? "#a78bfa"
                    : d.label.includes("Anti-India")
                    ? "#f59e42"
                    : d.label.includes("Secular")
                    ? "#38bdf8"
                    : d.label.includes("Islamist")
                    ? "#6366f1"
                    : "#d1d5db",
                }}
              >
                {d.label} ({d.percent}%)
              </div>
            ) : null
          )}
        </div>
        <select
          id="spectrum-select"
          value={selectedSpectrum}
          onChange={(e) => setSelectedSpectrum(e.target.value as SpectrumKey)}
          className="px-4 py-2 rounded bg-gray-200 focus:outline-none h-[40px]"
        >
          {SPECTRUMS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Tabs with List */}
      <div className="flex gap-2 mb-4">
        {tabLabels.map((label) => (
          <button
            key={label}
            onClick={() => setActiveTab(label)}
            className={`px-4 py-2 rounded font-semibold ${
              activeTab === label
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {label} <span className="text-xs">({grouped[label].length})</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {tabLabels.map((label) =>
          activeTab === label ? (
            <div key={label} className="mb-6">
              <h3 className="font-bold mb-2">
                {label}{" "}
                <span className="text-xs text-gray-500">
                  ({grouped[label].length})
                </span>
              </h3>
              <ul className="list-disc ml-6">
                {grouped[label].map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {item.name || item.hostname}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
};

export default NewsBiasDashboard;
