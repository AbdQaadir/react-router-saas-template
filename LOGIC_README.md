## Backend Data Model & Data Flow (Conceptual Implementation)

This project intentionally implements only the UI layer.  
The following section describes how the data layer and application logic would be structured in a production system.

---

## Core Data Models

### 1. Agenda Items

Used by the Daily Agenda component.

```ts
AgendaItem {
  id: string
  title: string
  description?: string
  startTime: string // ISO 8601
  endTime: string   // ISO 8601
  status: "PENDING" | "COMPLETED" | "CANCELLED"
  userId: string
}
````

---

### 2. Funnel Updates

Used by the Funnel Updates component.

```ts
FunnelUpdate {
  id: string
  title: string
  description: string
  severity: "LOW" | "MEDIUM" | "HIGH"
  canSendReminder: boolean
  createdAt: string // ISO 8601
}
```

---

### 3. Trend Metrics

Used by the Trends chart component.

```ts
TrendMetric {
  id: string
  metricKey: string
  date: string // ISO 8601 (bucketed by day)
  value: number
}
```

---

### 4. Targets

Used by the Target / Progress components.

```ts
Target {
  id: string
  metricKey: string
  targetValue: number
  currentValue: number
  period: "DAILY" | "WEEKLY" | "MONTHLY"
}
```

---

## API Layer Design

All dashboard data would be fetched through a **single aggregated endpoint** scoped by date range.

```http
GET /api/dashboard
  ?startDate=2025-01-01
  &endDate=2025-01-31
```

Example response:

```ts
{
  agenda: AgendaItem[],
  funnelUpdates: FunnelUpdate[],
  trends: TrendMetric[],
  targets: Target[]
}
```

This ensures:

* A single source of truth for time-based filtering
* Consistent data across all dashboard widgets
* Reduced network requests

---

## Route-Level Data Loading

The dashboard route would own data loading via a route loader.

Example (conceptual):

```ts
export async function loader({ request }: LoaderArgs) {
  const url = new URL(request.url)
  const startDate = url.searchParams.get("startDate")
  const endDate = url.searchParams.get("endDate")

  return await fetchDashboardData({ startDate, endDate })
}
```

All data is resolved **before rendering**, ensuring:

* Predictable render state
* No waterfall requests
* Simplified child components

---

## Data Distribution Strategy

The route loader passes data directly into the page component:

```ts
const {
  agenda,
  funnelUpdates,
  trends,
  targets
} = useLoaderData<typeof loader>()
```

Each UI component:

* Receives data via props
* Remains stateless and presentation-only
* Contains no fetching or business logic

---

## Role of Custom Hooks

Custom hooks would be used **only** for client-side behavior, not data fetching.

Examples:

* `useTypingEffect`
* `useAutoScroll`
* `useDismissedUpdates`

All server data remains route-driven.

---

## Architectural Summary

* Database owns all business data
* API aggregates and normalizes responses
* Routes load data via loaders
* UI components are purely declarative
* No component fetches data independently