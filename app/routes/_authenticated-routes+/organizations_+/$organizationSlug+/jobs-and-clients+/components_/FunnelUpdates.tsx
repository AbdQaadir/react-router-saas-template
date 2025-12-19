import { BellRing, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMemo, useState } from "react";

import type { FunnelUpdate } from "../types_";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader } from "~/components/ui/card";

type FunnelUpdatesProp = {
  data: FunnelUpdate[];
};

function FunnelUpdates({ data }: FunnelUpdatesProp) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(
    () => new Set(),
  );

  const visibleUpdates = useMemo(
    () => data.filter((u) => !dismissedIds.has(u.id)),
    [data, dismissedIds],
  );

  const update = visibleUpdates[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === visibleUpdates.length - 1;

  const dismissCurrent = () => {
    setDismissedIds((prev) => {
      const next = new Set(prev);
      if (update?.id) next.add(update.id);

      return next;
    });

    // Adjust index safely
    setCurrentIndex((i) =>
      i >= visibleUpdates.length - 1 ? Math.max(i - 1, 0) : i,
    );
  };

  return (
    <Card className="p-6 gap-2">
      <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between">
        <h2 className="font-bold">Urgent Funnel Updates</h2>
        {visibleUpdates.length > 1 && (
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} of {visibleUpdates.length}
          </span>
        )}
      </CardHeader>

      <CardContent className="w-full p-0 flex-1 flex flex-col justify-between gap-2">
        {update ? (
          <Alert className="flex">
            <div className="flex justify-between gap-4">
              <div>
                <BellRing className="w-5 h-5 mt-1" />
              </div>

              <div className="flex-1">
                <AlertTitle>{update.title}</AlertTitle>
                <AlertDescription className="flex flex-col gap-2 text-xs md:text-sm">
                  <p>{update.description}</p>

                  <div className="flex gap-2 items-center">
                    <Badge
                      className="uppercase rounded-2xl"
                      variant={
                        update.severity === "HIGH" ? "destructive" : "outline"
                      }
                    >
                      {update.severity}
                    </Badge>

                    {update.canSendReminder && (
                      <Button size="sm" variant="outline">
                        Send Reminder
                      </Button>
                    )}
                  </div>
                </AlertDescription>
              </div>

              <Button
                className="min-w-10"
                onClick={dismissCurrent}
                size="icon"
                variant="ghost"
              >
                <X className="w-4 h-4" />
                <span className="sr-only">Dismiss</span>
              </Button>
            </div>
          </Alert>
        ) : (
          <div className="w-full h-32 flex items-center justify-center text-gray-500">
            <p>There's no funnel updates at the moment.</p>
          </div>
        )}

        {/* Navigation */}
        {visibleUpdates.length > 1 && (
          <div className="flex items-center justify-between">
            <Button
              disabled={isFirst}
              onClick={() => setCurrentIndex((i) => i - 1)}
              size="sm"
              variant="ghost"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            <Button
              disabled={isLast}
              onClick={() => setCurrentIndex((i) => i + 1)}
              size="sm"
              variant="ghost"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default FunnelUpdates;
