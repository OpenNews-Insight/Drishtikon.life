import { FC } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { mockTopics } from "../data/mockTopics";
import { ArrowLeft, Link as LinkIcon, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import PoliticalBiasMeter from "@/components/PoliticalBiasMeter";
import BiasMeter from "@/components/BiasMeter";
import EmptyState from "@/components/EmptyState";
import { unsplashImages } from "@/constant";

const TopicDetails: FC = () => {
  const query = new URLSearchParams(useLocation().search);
  const id = query.get("id");
  const topic = mockTopics.find((t) => t.id === id);

  if (!topic || !id) {
    return (
      <div className="container w-full h-screen px-4">
        <div className="flex h-full flex-col items-center justify-center text-center">
          <EmptyState
            title="Article Details not found"
            description="The article you are looking for does not exist or has been moved."
          />
          <Button asChild variant="outline" className="mt-4">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Discovery
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const { question, summary, sources, bias, politicalBias } = topic;

  const imageUrl = `https://images.unsplash.com/${
    unsplashImages[parseInt(id, 36) % unsplashImages.length]
  }?auto=format&fit=crop&w=1200&h=600&q=80`;

  const validSourcesWithDates = sources.filter((s) => s.date);
  const latestDate =
    validSourcesWithDates.length > 0
      ? new Date(
          Math.max(
            ...validSourcesWithDates.map((s) => new Date(s.date).getTime())
          )
        )
      : null;

  return (
    <div className="bg-background min-h-screen">
      <main className="container max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-x-12 gap-y-8">
          <article className="w-full lg:w-2/3 space-y-8">
            <header>
              <h1 className="text-4xl lg:text-5xl font-bold mt-4 leading-tight text-foreground">
                {question}
              </h1>
              {latestDate && (
                <div className="flex items-center text-sm text-muted-foreground mt-4">
                  <CalendarDays className="h-4 w-4 mr-2" />
                  <span>
                    {latestDate.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}
            </header>

            <div className="w-full aspect-video bg-muted rounded-2xl overflow-hidden">
              <img
                src={imageUrl}
                alt={question}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-lg text-foreground leading-relaxed whitespace-pre-wrap">
              {summary}
            </div>

            <hr className="!my-12 border-border" />

            <section>
              <h3 className="text-2xl font-semibold mb-6">সূত্র</h3>
              <ul className="space-y-4">
                {sources.map((source, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-4 border rounded-lg bg-card/50 transition-colors hover:bg-card"
                  >
                    <LinkIcon className="h-4 w-4 flex-shrink-0 mt-1.5 text-primary" />
                    <div className="flex-grow">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-medium text-base"
                      >
                        {source.title}
                      </a>
                      <p className="text-muted-foreground text-sm mt-0.5">
                        {source.source}{" "}
                        {source.date &&
                          `• ${new Date(source.date).toLocaleDateString()}`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </article>
          <aside className="w-full lg:w-1/3">
            <div className="space-y-8">
              {
                <div className="p-6 rounded-2xl border border-border bg-card">
                  <h3 className="text-xl font-semibold mb-2">পক্ষপাত</h3>
                  <BiasMeter value={bias} />
                </div>
              }
              {
                <div className="p-6 rounded-2xl border border-border bg-card">
                  <h3 className="text-xl font-semibold mb-2">
                    রাজনৈতিক পক্ষপাত
                  </h3>
                  <PoliticalBiasMeter bias={politicalBias} />
                </div>
              }
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default TopicDetails;
