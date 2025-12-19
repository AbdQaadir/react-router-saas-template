"use client";

import moment from "moment";
import { momentLocalizer } from "react-big-calendar";

const localizer = momentLocalizer(moment);

import "react-big-calendar/lib/css/react-big-calendar.css";

import ShadcnBigCalendar from "~/components/shadcn-big-calendar/shadcn-big-calendar";
import { Card } from "~/components/ui/card";

function MyCalendar() {
  return (
    <Card className="w-full h-full p-4">
      <ShadcnBigCalendar localizer={localizer} />
    </Card>
  );
}

export default MyCalendar;
