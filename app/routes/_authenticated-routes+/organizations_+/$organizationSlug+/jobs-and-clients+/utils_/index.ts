import { demoAiResponses } from "../constants_";

export function getRandomAiResponse(): string {
  const randomIndex = Math.floor(Math.random() * demoAiResponses.length);

  return demoAiResponses[randomIndex] || demoAiResponses[0] || "";
}
