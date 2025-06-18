import { DiscoveryTopic, PoliticalBias } from "@/types";
import { ReactNode } from "react";

export interface IBiasMeterProps {
  value: number;
}

export interface IEmptyStateProps {
  title: string;
  description: string;
}

export interface IPoliticalBiasMeterProps {
  bias: PoliticalBias;
}

export interface ISentimentMeterProps {
  value: number; // -1 to 1 where -1 is negative, 0 is neutral, 1 is positive
}

export interface ITopicCardProps {
  topic: DiscoveryTopic;
}
export interface IDiscoveryProviderProps {
  children: ReactNode;
}
