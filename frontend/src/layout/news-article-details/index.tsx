import { FC, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverageDetails from "@/components/CoverageDetails";
import NewsSourceGrid from "@/components/NewsSourceGrid";
import EmptyPlaceHolder from "@/components/feature/empty-placeholder";
import { ApiDataType, INewsArticle } from "@/types";
import { apiService, AxiosResponse, createRequestUrl } from "@/utils";
import ArticleLeftSideLayout from "@/components/feature/article-details/article-left-side-layout";

const newsData = {
  title:
    " Iran Seeks to De-Escalate With Israel, Reopen Nuclear Negotiations: WSJ",
  image:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=facearea&w=500&h=220&q=80",
  published_at: "2025-06-17T21:57:00",
  updated_at: "2025-06-18T03:01:00",
  summeriseData: [
    {
      label: "Left",
      title: "Iran's Perspective",
      content: [
        "Iran launched defensive missile strikes following Israel's surprise aerial attack on June 12 targeting Iranian military leadership and nuclear facilities.",

        "Iranian officials claim the strikes were proportional responses to Israeli aggression and violations of sovereignty, with Iran seeking immediate ceasefire negotiations.",

        "The Islamic Republic has reached out to Gulf states and regional mediators to pressure the United States and Israel for de-escalation before resuming nuclear talks.",

        "Iran reports significant civilian casualties from Israeli attacks and emphasizes its right to self-defense while expressing willingness to engage in diplomatic solutions.",

        "Regional analysts suggest Iran's strategy focuses on avoiding broader conflict while maintaining deterrent capabilities against future Israeli operations.",
      ],
    },
    {
      label: "Center",
      title: "Neutral Analysis",
      content: [
        "Israel launched a surprise aerial attack on June 12 targeting Iranian military leadership and nuclear sites across Iran.",

        "This strike was part of an escalating four-day conflict triggered by longstanding hostility and recent missile barrages between Israel and Iran.",

        "Iran responded with missile attacks on Israeli cities causing civilian casualties and damage, while Israel claimed air supremacy and destroyed many Iranian missile launchers.",

        "Iran seeks a ceasefire before serious nuclear talks resume and has asked Gulf states to press the U.S. and Israel, while U.S. President Trump sends mixed signals about involvement but desires negotiations.",

        "The conflict's human toll includes at least 224 Iranian and 24 Israeli deaths, with ongoing efforts by regional mediators to prevent broader escalation and restart diplomacy.",
      ],
    },
    {
      label: "Right",
      title: "Israel's Position",
      content: [
        "Israel conducted precision strikes on Iranian military targets following intelligence reports of imminent threats to Israeli security and regional stability.",

        "The Israeli Defense Forces claim successful neutralization of Iranian missile launchers and military infrastructure while minimizing civilian casualties through targeted operations.",

        "Israeli officials justify the strikes as preemptive self-defense against Iranian proxy networks and direct military threats from Tehran's Revolutionary Guard forces.",

        "Prime Minister's office emphasizes Israel's commitment to preventing Iranian nuclear weapons development while remaining open to diplomatic solutions through international mediation.",

        "Military analysts suggest Israel's strategy aims to degrade Iranian capabilities while avoiding full-scale regional war through calibrated responses and international coordination.",
      ],
    },
    {
      label: "Right",
      title: "Israel's Position",
      content: [
        "Israel conducted precision strikes on Iranian military targets following intelligence reports of imminent threats to Israeli security and regional stability.",

        "The Israeli Defense Forces claim successful neutralization of Iranian missile launchers and military infrastructure while minimizing civilian casualties through targeted operations.",

        "Israeli officials justify the strikes as preemptive self-defense against Iranian proxy networks and direct military threats from Tehran's Revolutionary Guard forces.",

        "Prime Minister's office emphasizes Israel's commitment to preventing Iranian nuclear weapons development while remaining open to diplomatic solutions through international mediation.",

        "Military analysts suggest Israel's strategy aims to degrade Iranian capabilities while avoiding full-scale regional war through calibrated responses and international coordination.",
      ],
    },
  ],
  articles: [
    {
      title:
        "Iran launches defensive missile strikes following Israel's surprise aerial attack",
      newspaper: "The Hindu",
      created_at: "3 hours ago",
      newspaper_location: "India",
      description:
        "Iran launched defensive missile strikes following Israel's surprise aerial attack on June 12 targeting Iranian military leadership and nuclear facilities.",
      news_src:
        "https://justthenews.com/politics-policy/trump-appears-demand-unconditional-surrender-threatens-easy-target-ayatollah",
    },
    {
      title:
        "Israel-Iran conflict escalates with missile strikes and aerial attacks",
      newspaper: "Reuters",
      created_at: "2 hours ago",
      newspaper_location: "International",
      description:
        "Four-day conflict triggered by longstanding hostility results in casualties on both sides.",
      news_src: "https://reuters.com/article",
    },
    {
      title:
        "Israel conducts precision strikes on Iranian military targets following intelligence reports",
      newspaper: "The New Indian Express",
      created_at: "2 hours ago",
      newspaper_location: "India",
      description:
        "US president demonstrates Supreme Leader Khamenei in a series of social media posts as tension with Iran escalates amid Israel's continued strikes.",
      news_src: "https://newindianexpress.com/article",
    },

    {
      title: "Bangladesh urges restraint amid Israel-Iran tensions",
      newspaper: "The Daily Star",
      created_at: "10 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "The government of Bangladesh has called for restraint and dialogue as tensions escalate between Israel and Iran, emphasizing the importance of regional stability.",
      news_src: "https://thedailystar.com/article/1",
    },
    {
      title: "Dhaka calls for peaceful resolution in Middle East conflict",
      newspaper: "Prothom Alo",
      created_at: "8 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Officials in Dhaka have urged all parties to seek a peaceful resolution to the ongoing conflict in the Middle East, warning of potential repercussions for South Asia.",
      news_src: "https://prothomalo.com/article/2",
    },
    {
      title: "Bangladeshi government issues statement on regional stability",
      newspaper: "Dhaka Tribune",
      created_at: "3 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Bangladesh's foreign ministry released a statement expressing concern over the violence and calling for immediate de-escalation.",
      news_src: "https://dhakatribune.com/article/3",
    },
    {
      title:
        "Local experts analyze impact of Iran-Israel conflict on South Asia",
      newspaper: "The Financial Express",
      created_at: "7 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Analysts in Bangladesh are assessing the possible economic and security impacts of the Iran-Israel conflict on the region.",
      news_src: "https://thefinancialexpress.com/article/4",
    },
    {
      title: "Protests in Dhaka over Middle East violence",
      newspaper: "New Age",
      created_at: "8 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Protesters gathered in Dhaka to voice their concerns over the violence in the Middle East, demanding an end to hostilities.",
      news_src: "https://newage.com/article/5",
    },
    {
      title: "Bangladesh Red Crescent prepares for humanitarian response",
      newspaper: "Bangladesh Pratidin",
      created_at: "12 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "The Bangladesh Red Crescent Society is preparing for a potential humanitarian response as the conflict in the Middle East intensifies.",
      news_src: "https://bangladeshpratidin.com/article/6",
    },
    {
      title: "Editorial: Bangladesh's role in promoting peace",
      newspaper: "Jugantor",
      created_at: "6 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "An editorial in a leading Bangladeshi newspaper highlights the country's commitment to peace and diplomacy.",
      news_src: "https://jugantor.com/article/7",
    },
    {
      title: "Bangladesh parliament debates foreign policy amid global crisis",
      newspaper: "Kaler Kantho",
      created_at: "2 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Members of Bangladesh's parliament engaged in a heated debate over the nation's foreign policy in light of the global crisis.",
      news_src: "https://kalerkantho.com/article/8",
    },
    {
      title:
        "Public opinion divided on Bangladesh's stance in Iran-Israel dispute",
      newspaper: "Samakal",
      created_at: "2 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Public opinion in Bangladesh appears divided regarding the government's stance on the Iran-Israel dispute.",
      news_src: "https://samakal.com/article/9",
    },
    {
      title: "Bangladesh media covers international reactions to conflict",
      newspaper: "The Independent",
      created_at: "5 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Bangladeshi media outlets are providing extensive coverage of international reactions to the conflict.",
      news_src: "https://theindependent.com/article/10",
    },
    {
      title: "NGOs in Bangladesh mobilize for possible refugee influx",
      newspaper: "Daily Sun",
      created_at: "7 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Several NGOs in Bangladesh are mobilizing resources in anticipation of a possible influx of refugees from the Middle East.",
      news_src: "https://dailysun.com/article/11",
    },
    {
      title: "Bangladesh's diplomatic channels active in UN discussions",
      newspaper: "Bhorer Kagoj",
      created_at: "12 hours ago",
      newspaper_location: "Bangladesh",
      description:
        "Bangladesh's diplomatic representatives are actively participating in United Nations discussions on the crisis.",
      news_src: "https://bhorerkagoj.com/article/12",
    },
  ],
};

const NewsArticleDetails: FC = () => {
  const query = new URLSearchParams(useLocation().search);
  const id = query.get("id");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [newsArticle, setNewsArticle] = useState<INewsArticle | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchArticlesData();
  }, [id]);

  const fetchArticlesData = async () => {
    setIsLoading(true);
    const apiData: ApiDataType = {
      method: "get",
      url: createRequestUrl({
        url: `/article/${id}`,
      }),
    };

    await apiService(apiData, (res: AxiosResponse | null | undefined) => {
      if (res) {
        const newsArticleResult: INewsArticle = res?.data?.result;
        setNewsArticle(res?.data?.result);
      }
      setIsLoading(false);
    });
  };

  if (!id) {
    return (
      <div className="container w-full h-screen px-4">
        <div className="flex h-full flex-col items-center justify-start text-center">
          <EmptyPlaceHolder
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

  return (
    <div className="bg-background min-h-screen">
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-x-12 gap-y-8">
          <ArticleLeftSideLayout newsArticle={newsArticle} />
          <aside className="w-full lg:w-1/3">
            <div className="space-y-8">
              <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
                {/* <CoverageDetails newsData={newsData} /> */}
              </div>
              <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
                {/* <NewsSourceGrid /> */}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default NewsArticleDetails;
