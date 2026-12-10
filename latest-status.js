"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.latestStatuses = latestStatuses;
// Only used when two events for a shipment have exactly the same time
const STATUS_RANK = {
    picked_up: 1,
    in_transit: 2,
    delivered: 3,
};
function isNewer(a, b) {
    if (a.time !== b.time)
        return a.time > b.time;
    return STATUS_RANK[a.status] > STATUS_RANK[b.status];
}
function latestStatuses(events) {
    // Newest event seen so far for each shipment
    const latest = new Map();
    for (const event of events) {
        const current = latest.get(event.shipmentId);
        if (!current || isNewer(event, current)) {
            latest.set(event.shipmentId, event);
        }
    }
    const result = new Map();
    for (const [shipmentId, event] of latest) {
        result.set(shipmentId, event.status);
    }
    return result;
}
const events = [
    { eventId: "e1", shipmentId: "S1", status: "picked_up", time: "09:00" },
    { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
    { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
    { eventId: "e3", shipmentId: "S2", status: "picked_up", time: "10:00" },
    { eventId: "e4", shipmentId: "S1", status: "delivered", time: "15:00" },
];
console.log(latestStatuses(events));
console.log(latestStatuses([...events].reverse())); // order should not matter
