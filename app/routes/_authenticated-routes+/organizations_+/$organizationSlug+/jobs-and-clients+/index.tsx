import { BotIcon } from "lucide-react";
import { href } from "react-router";

import type { Route } from "./+types/index";
import AiAssistant from "./components_/AiAssistant";
import Calendar from "./components_/Calendar";
import DailyAgenda from "./components_/DailyAgenda";
import FunnelUpdates from "./components_/FunnelUpdates";
import Targets from "./components_/Targets";
import Trends from "./components_/Trends";
import {
  getAiConversations,
  getDailyAgenda,
  getFunnelUpdates,
  getTrendData,
} from "./services_";
import type {
  AiMessage,
  DailyAgendaItem,
  FunnelUpdate,
  TrendData,
} from "./types_";
import { Button } from "~/components/ui/button";
import { useSidebar } from "~/components/ui/sidebar";
import { getInstance } from "~/features/localization/i18next-middleware.server";
import { cn } from "~/lib/utils";
import { getPageTitle } from "~/utils/get-page-title.server";

export async function loader({ params, context }: Route.LoaderArgs) {
  const i18n = getInstance(context);
  const t = i18n.t.bind(i18n);

  const funnelData = await getFunnelUpdates();
  const dailyAgenda = await getDailyAgenda();
  const trendData = await getTrendData();
  const aiConversations = await getAiConversations();
  return {
    aiConversations: aiConversations,
    breadcrumb: {
      title: t("organizations:jobs-and-clients.breadcrumb"),
      to: href("/organizations/:organizationSlug/jobs-and-clients", {
        organizationSlug: params.organizationSlug,
      }),
    },
    dailyAgenda: dailyAgenda,
    funnelData: funnelData,
    pageTitle: getPageTitle(t, "organizations:jobs-and-clients.pageTitle"),
    trendData: trendData,
  };
}

export const meta: Route.MetaFunction = ({ loaderData }) => [
  { title: loaderData?.pageTitle },
];

export default function JobAndClientsRoute({
  loaderData,
}: {
  loaderData: {
    funnelData: FunnelUpdate[];
    trendData: TrendData[];
    dailyAgenda: DailyAgendaItem[];
    aiConversations: AiMessage[];
  };
}) {
  const { aiConversations, funnelData, trendData, dailyAgenda } = loaderData;

  const { open } = useSidebar();

  return (
    <div className="w-full w-max-full flex flex-1 flex-col gap-6 px-4 py-4 md:py-6 lg:px-6">
      <div className="fixed bottom-6 right-6 z-50 group">
        <AiAssistant
          conversations={aiConversations}
          trigger={({ open }) => (
            <Button
              className="flex items-center gap-2 rounded-full h-14 w-14 shadow-lg animate-pulse"
              onClick={open}
              size="icon-lg"
            >
              <span>
                <BotIcon className="w-8! h-8!" />
              </span>
            </Button>
          )}
        />
      </div>
      <div
        className={cn(
          "w-full grid grid-cols-1 md:grid-cols-2 gap-4",
          open && "md:grid-cols-1 lg:grid-cols-2",
        )}
      >
        <div className="bg-muted/50 rounded-xl flex flex-col    ">
          <FunnelUpdates data={funnelData} />
        </div>
        <div className="bg-muted/50 rounded-xl flex flex-col h-full     ">
          <DailyAgenda dateLabel="Today" items={dailyAgenda} />
        </div>
      </div>

      <div className="bg-muted/50 min-h-[60vh] md:min-h-[500px] flex-1 rounded-xl">
        <Calendar />
      </div>

      <div
        className={cn(
          "w-full grid grid-cols-1 md:grid-cols-2 gap-4",
          open && "md:grid-cols-1 lg:grid-cols-2",
        )}
      >
        <div className="flex-1">
          <Trends />
        </div>
        <div className="flex-1">
          <Targets trendData={trendData} />
        </div>
      </div>
    </div>
  );
}
