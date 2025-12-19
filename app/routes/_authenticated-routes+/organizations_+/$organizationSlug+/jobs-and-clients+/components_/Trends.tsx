import { Target } from "lucide-react";

import { Card } from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";

function Trends() {
  return (
    <Card className="h-full w-full flex-1 p-6 ">
      <div className="flex items-center gap-3 mb-4">
        <Target className="w-6 h-6 text-muted-foreground" />
        <h3 className="font-semibold">Hiring Goal</h3>
      </div>

      <p className="text-xl md:text-3xl font-bold">8 / 12</p>
      <p className="text-sm text-muted-foreground">Roles filled this quarter</p>

      <Progress className="mt-2 md:mt-4" value={66} />
    </Card>
  );
}

export default Trends;
