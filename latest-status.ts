


type Status = "picked_up" | "in_transit" | "delivered";

interface ScanEvent {
  eventId: string;
  shipmentId: string;
  status: Status;
  time: string; // i will be using "HH:MM", same day, always two digits each
}

// Only used when two events for a shipment have exactly the same time
const STATUS_RANK: Record<Status, number> = {
  picked_up: 1,
  in_transit: 2,
  delivered: 3,
};


function isNewer(a: ScanEvent, b: ScanEvent): boolean {
  if (a.time !== b.time) return a.time > b.time;
  return STATUS_RANK[a.status] > STATUS_RANK[b.status];
}

export function latestStatuses(events: ScanEvent[]): Map<string, Status> {
  // Newest event seen so far for each shipment
  const latest = new Map<string, ScanEvent>();

  for (const event of events) {
    const current = latest.get(event.shipmentId);
    if (!current || isNewer(event, current)) {
      latest.set(event.shipmentId, event);
    }
  }

  const result = new Map<string, Status>();
  for (const [shipmentId, event] of latest) {
    result.set(shipmentId, event.status);
  }
  return result;
}

const events: ScanEvent[] = [
  { eventId: "e1", shipmentId: "S1", status: "picked_up", time: "09:00" },
  { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
  { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
  { eventId: "e3", shipmentId: "S2", status: "picked_up", time: "10:00" },
  { eventId: "e4", shipmentId: "S1", status: "delivered", time: "15:00" },
];

console.log(latestStatuses(events));
console.log(latestStatuses([...events].reverse())); // order should not matter
