import { EVENT_CATEGORIES, type CampusEvent, type EventPayload, type EventFormData } from "../types/campus-event";
import { apiToInputDate, inputToApiDate } from "../utils/format-date";
export function toPayload(input: EventFormData): EventPayload {
  if (!input.category || !EVENT_CATEGORIES.includes(input.category)) throw new Error("Geçerli bir kategori seçin.");
  return { title: input.title.trim(), category: input.category, date: inputToApiDate(input.date), time: input.time, location: input.location.trim(), description: input.description.trim(), capacity: Number(input.capacity) };
}
export function toFormData(record: CampusEvent): EventFormData {
  return { title: record.title, category: record.category, date: apiToInputDate(record.date), time: record.time, location: record.location, description: record.description, capacity: String(record.capacity) };
}
export const blankEventForm: EventFormData = { title: "", category: "", date: "", time: "", location: "", capacity: "", description: "" };
