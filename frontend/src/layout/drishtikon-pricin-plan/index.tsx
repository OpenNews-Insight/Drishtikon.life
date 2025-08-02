import { FC } from "react";
import { pricingPlanOptions } from "@/constant";
import { cn } from "@/utils";

const DrishtikonPricingPlan: FC = () => {
  return (
    <section className="w-full py-16 bg-background">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
          আপনার সংবাদ, আপনার শর্তে
        </h1>
        <p className="text-gray-500">
          দেশের সবচেয়ে নিরপেক্ষ, গভীর বিশ্লেষণ ও AI-চালিত বাংলা নিউজ বাছুন
          আপনার পছন্দমতো।
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-3">
        {pricingPlanOptions?.map((plan) => (
          <div
            key={plan?.name}
            className={cn(
              "flex flex-col rounded-3xl border shadow-sm px-7 py-8 bg-white relative transition  border-gray-200",
              plan.highlight && "bg-gray-900 text-white border-gray-900"
            )}
          >
            <div className="mb-4">
              <h3
                className={cn(
                  "text-lg mb-2 font-semibold text-gray-900",
                  plan?.highlight && "text-white"
                )}
              >
                {plan?.name}
              </h3>
              <div className="flex items-end gap-2">
                <span
                  className={cn(
                    "text-4xl sm:text-5xl font-bold text-gray-900 ",
                    plan?.highlight && "text-white"
                  )}
                >
                  {plan?.price === "কাস্টম" ? (
                    <span className="text-2xl">কাস্টম</span>
                  ) : (
                    <>৳{plan?.price}</>
                  )}
                </span>
                <span
                  className={cn(
                    "text-base text-gray-500",
                    plan?.highlight && "text-white/70"
                  )}
                >
                  {plan?.per}
                </span>
              </div>
            </div>
            <button
              className={cn(
                "w-full rounded-lg py-2 font-semibold text-sm mb-4 transition focus:outline-none shadow-sm  bg-indigo-600 text-white hover:bg-indigo-700",
                plan?.highlight && "bg-white text-gray-900 hover:bg-gray-200"
              )}
            >
              {plan?.buttonText}
            </button>
            <ul className="text-sm space-y-3 mb-4">
              {plan?.features?.map((feature) => (
                <li
                  key={feature}
                  className={cn(
                    "flex items-center gap-2 text-gray-700",
                    plan?.highlight && "text-white/80"
                  )}
                >
                  <span className="inline-flex w-4 h-4 rounded-full bg-indigo-500 text-white mr-2 justify-center items-center">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            {plan.highlight && (
              <span className="absolute inset-0 rounded-3xl border-2 border-indigo-400 pointer-events-none" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default DrishtikonPricingPlan;
