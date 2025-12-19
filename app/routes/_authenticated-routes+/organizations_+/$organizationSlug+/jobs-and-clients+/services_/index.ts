import { demoAiMessages, funnelTrendData } from "../constants_";

export const getFunnelUpdates = async () => {
  try {
    return Promise.resolve([
      {
        canSendReminder: true,
        description:
          "There has been a significant increase in user drop-off at the payment stage over the last 24 hours. This may indicate a payment gateway or UX issue.",
        id: "fu-001",
        severity: "HIGH",
        title: "High Drop-off at Payment Step",
      },
      {
        canSendReminder: false,
        description:
          "Verification emails are taking longer than expected to be delivered. Some users may be unable to complete onboarding.",
        id: "fu-002",
        severity: "HIGH",
        title: "Email Verification Delays Detected",
      },
      {
        canSendReminder: false,
        description:
          "User engagement on the welcome screen has dropped by 18% compared to last week. Consider reviewing copy or CTA placement.",
        id: "fu-003",
        severity: "LOW",
        title: "Low Engagement on Welcome Screen",
      },
      {
        canSendReminder: true,
        description:
          "A noticeable percentage of users are abandoning profile setup before completion, which may affect downstream personalization.",
        id: "fu-004",
        severity: "LOW",
        title: "Incomplete Profile Creation",
      },
      {
        canSendReminder: false,
        description:
          "Automated reminders scheduled for today are currently queued. No data loss detected, but delivery may be delayed.",
        id: "fu-005",
        severity: "HIGH",
        title: "Delayed Reminder Sends",
      },
    ]);
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getDailyAgenda = async () => {
  try {
    return [
      {
        completed: false,
        hasReminder: true,
        id: "agenda-1",
        title: "Review AI Candidate Profiles for Senior Software Engineer Role",
      },
      {
        completed: false,
        hasReminder: true,
        id: "agenda-2",
        title: "Schedule interview with candidate ‘Alex Johnson’",
      },
    ];
  } catch (error) {
    console.log(error);
    return [];
  }
};
export const getTrendData = async () => {
  try {
    return funnelTrendData;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getAiConversations = async () => {
  try {
    return demoAiMessages;
  } catch (error) {
    console.log(error);
    return [];
  }
};
