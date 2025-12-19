import type { MessageRole } from "../constants_";

export type FunnelUpdate = {
  id: string;
  canSendReminder: boolean;
  description: string;
  severity: string;
  title: string;
};

export type DailyAgendaItem = {
  id: string;
  title: string;
  completed: boolean;
  hasReminder?: boolean;
};

export type TrendData = {
  candidates: number;
  week: string;
};

export type AiMessage = {
  id: string;
  role: MessageRole;
  content: string;
};
