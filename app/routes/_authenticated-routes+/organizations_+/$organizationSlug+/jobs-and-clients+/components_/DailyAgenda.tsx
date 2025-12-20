import { Clock } from "lucide-react";
import { useState } from "react";

import type { DailyAgendaItem } from "../types_";
import { Card, CardContent, CardHeader } from "~/components/ui/card";
import { Checkbox } from "~/components/ui/checkbox";

type DailyAgendaProps = {
  dateLabel: string;
  items: DailyAgendaItem[];
};

function DailyAgenda({ dateLabel, items }: DailyAgendaProps) {
  const [agenda, setAgenda] = useState(items);

  const toggleItem = (id: string) => {
    setAgenda((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  return (
    <Card className="w-full flex-1 p-6 gap-2">
      <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between">
        <h2 className="font-bold text-base">
          Daily Agenda <span className="font-normal"> {dateLabel}</span>
        </h2>

        <Clock className="w-4 h-4 text-muted-foreground" />
      </CardHeader>

      <CardContent className="w-full p-0 flex-1 flex flex-col justify-between gap-2">
        <ul className="divide-y">
          {agenda.map((item) => (
            <li className="flex items-start gap-3 py-3" key={item.id}>
              <Checkbox
                checked={item.completed}
                className="mt-1"
                onCheckedChange={() => toggleItem(item.id)}
              />

              <div className="flex-1">
                <p
                  className={`text-sm leading-snug ${
                    item.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {item.title}
                </p>
              </div>

              {item.hasReminder && (
                <Clock className="w-4 h-4 text-muted-foreground mt-1" />
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default DailyAgenda;
