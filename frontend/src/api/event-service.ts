import { client } from "./client";
import type { CampusEvent, Category, EventPayload } from "../types/campus-event";
export type EventFilters = { search?: string; category?: Category | "" };
export async function getEvents(filters: EventFilters = {}, signal?: AbortSignal) {
  const { search, category } = filters;
  return (await client.get<CampusEvent[]>("/events", { params: { search: search?.trim() || undefined, category: category || undefined }, signal })).data;
}
export async function getUpcomingEvents(signal?: AbortSignal) {
  return (await client.get<CampusEvent[]>("/events/upcoming", { signal })).data;
}
export async function getEventById(id: string, signal?: AbortSignal) {
  return (await client.get<CampusEvent>(`/events/${id}`, { signal })).data;
}
export async function createEvent(data: EventPayload) {
  return (await client.post<CampusEvent>("/events", data)).data;
}
export async function updateEvent(id: string, data: EventPayload) {
  return (await client.patch<CampusEvent>(`/events/${id}`, data)).data;
}
export async function deleteEvent(id: string) {
  return (await client.delete(`/events/${id}`)).data;
}
