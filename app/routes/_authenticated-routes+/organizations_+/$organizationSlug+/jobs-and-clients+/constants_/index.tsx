import { Calendar, FileText, Send, UserPlus } from "lucide-react";

import type { AiMessage } from "../types_";

export enum MessageRole {
  Assistant = "assistant",
  User = "user",
}

export const demoAiResponses = [
  "I've reviewed the current pipeline for the Senior Software Engineer role. There are several candidates in the Applied and Screening stages, with one candidate showing strong alignment based on experience and recent activity. Let me know if you'd like a detailed breakdown or next-step recommendations.",

  "After filtering the candidates for the Senior Software Engineer position, Alice Johnson appears to be the most recent applicant in the Applied stage. Her background includes relevant technical experience, and she meets the baseline criteria for further review. Would you like me to summarize her profile?",

  "I've analyzed engagement and progression across the Senior Software Engineer funnel. There has been a noticeable slowdown between the Screening and Interview stages. This may be worth reviewing to ensure qualified candidates are moving forward efficiently.",

  "Based on the available data, the Senior Software Engineer pipeline currently contains a balanced mix of early-stage and mid-stage candidates. No immediate blockers have been detected, but follow-ups may be needed for candidates who have been inactive for several days.",

  "I've identified a small set of candidates for the Senior Software Engineer role who match the required skill set and experience level. One candidate is currently awaiting interview scheduling. Would you like me to assist with scheduling or provide a concise summary of their profile?",
];

export const demoAiMessages: AiMessage[] = [
  {
    content: "Hello! I'm your AI Assistant. How can I help you today?",
    id: "m1",
    role: MessageRole.Assistant,
  },
  {
    content: "Show me candidates for the Senior Software Engineer role.",
    id: "m2",
    role: MessageRole.User,
  },
  {
    content:
      "I've filtered the pipeline for Senior Software Engineer candidates. Alice Johnson is currently in the 'Applied' stage. Would you like me to summarize her profile?",
    id: "m3",
    role: MessageRole.Assistant,
  },
];

export const actions = [
  {
    icon: <Calendar className="w-4 h-4" />,
    id: "schedule",
    label: "Schedule Interview",
    onClick: () => console.log("Schedule interview"),
  },
  {
    icon: <FileText className="w-4 h-4" />,
    id: "summary",
    label: "Summarize Candidate",
    onClick: () => console.log("Summarize"),
  },
  {
    icon: <Send className="w-4 h-4" />,
    id: "marketplace",
    label: "Send To Marketplace",
    onClick: () => console.log("Send"),
  },
  {
    icon: <UserPlus className="w-4 h-4" />,
    id: "move",
    label: "Move to Next Stage",
    onClick: () => console.log("Move stage"),
  },
];

export const funnelTrendData = [
  {
    candidates: 10,
    week: "2023-W01",
  },
  {
    candidates: 20,
    week: "2023-W02",
  },
  {
    candidates: 30,
    week: "2023-W03",
  },
  {
    candidates: 40,
    week: "2023-W04",
  },
];
