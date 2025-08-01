import { RefObject } from "react";

export interface ChoiceMessage {
  content: string;
}
export interface Choice {
  message: ChoiceMessage;
}
export interface PerplexityResponse {
  citations?: string[];
  choices?: Choice[];
  related_questions?: string[];
}

export interface Message {
  id: string | number;
  aiSearchQuery: string;
  loading: boolean;
  answer: string;
  citations?: string[];
}

export interface MessagesListProps {
  messages: Message[];
  messageRefs: RefObject<(HTMLDivElement | null)[]>;
  panelMode?: "fullscreen" | string;
}
export type PanelModeValue = "docked" | "fullscreen" | "floating" | "closed";

export interface PanelMode {
  value: PanelModeValue;
  label: string;
  icon: React.ReactNode;
}
