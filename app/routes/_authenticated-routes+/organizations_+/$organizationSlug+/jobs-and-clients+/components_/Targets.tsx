import { TrendingUp } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import type { TrendData } from "../types_";
import { Card } from "~/components/ui/card";
import { Tooltip } from "~/components/ui/tooltip";

type TargetsProps = {
  trendData: TrendData[];
};
function Targets({ trendData }: TargetsProps) {
  return (
    <Card className="h-full w-full flex-1 p-6 ">
      <div className="flex items-center gap-3 mb-4">
        <TrendingUp className="w-6 h-6 text-muted-foreground" />
        <h3 className="font-semibold">Pipeline Trend</h3>
      </div>

      <ResponsiveContainer height={180} width="100%">
        <LineChart data={trendData}>
          <XAxis dataKey="week" />
          <YAxis hide />
          <Tooltip />
          <Line
            dataKey="candidates"
            dot={false}
            stroke="currentColor"
            strokeWidth={2}
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>

      <p className="text-sm text-muted-foreground mt-2">
        Candidate volume over the last 4 weeks
      </p>
    </Card>
  );
}

export default Targets;
