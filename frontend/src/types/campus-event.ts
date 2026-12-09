export const EVENT_CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"] as const;
export type Category = (typeof EVENT_CATEGORIES)[number];
export type EventPayload = {
  title: string;
  category: Category;
  date: string;
  time: string;
  location: string;
  description: string;
  capacity: number;
};
export type CampusEvent = EventPayload & {
  _id: string;
  owner: string;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
};
export type EventFormData = Omit<EventPayload, "category" | "capacity"> & { category: Category | ""; capacity: string };
export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
