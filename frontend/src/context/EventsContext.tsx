import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import * as service from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toPayload } from "../core/event-store";
import type { CampusEvent, EventFormData } from "../types/campus-event";

type EventContextApi = {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
};
type ListRequest = { controller: AbortController; promise: Promise<string | null> };
const EventContext = createContext<EventContextApi | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const initialRequest = useRef<ListRequest | null>(null);

  const loadEvents = useCallback((): ListRequest => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const promise = service.getEvents({}, controller.signal).then((data) => {
      if (controller.signal.aborted) return "Liste isteği iptal edildi.";
      setEvents(data);
      return null;
    }).catch((err: unknown) => {
      if (controller.signal.aborted) return "Liste isteği iptal edildi.";
      const message = getErrorMessage(err);
      setError(message);
      // Başarısız yükleme sonraki işlemde yeniden denenebilir.
      if (initialRequest.current?.controller === controller) initialRequest.current = null;
      return message;
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    const request = { controller, promise };
    initialRequest.current = request;
    return request;
  }, []);

  useEffect(() => {
    loadEvents();
    return () => {
      initialRequest.current?.controller.abort();
      initialRequest.current = null;
    };
  }, [loadEvents]);

  async function waitForList() {
    const token = localStorage.getItem("token");
    // İlk GET tamamlanmadan yazma isteği göndermeyiz; eski liste yeni kaydı ezemez.
    const request = initialRequest.current ?? loadEvents();
    const failure = await request.promise;
    if (failure) throw new Error(failure);
    if (request.controller.signal.aborted) throw new Error("Liste isteği iptal edildi.");
    if (localStorage.getItem("token") !== token) throw new Error("Oturum değişti. İşlemi yeniden deneyin.");
  }

  async function addEvent(data: EventFormData) {
    const payload = toPayload(data);
    await waitForList();
    const created = await service.createEvent(payload);
    setEvents((prev) => [...prev, created]);
  }
  async function updateEvent(id: string, data: EventFormData) {
    const payload = toPayload(data);
    await waitForList();
    const updated = await service.updateEvent(id, payload);
    setEvents((prev) => prev.some((event) => event._id === id)
      ? prev.map((event) => event._id === id ? updated : event)
      : [...prev, updated]);
  }
  async function deleteEvent(id: string) {
    await waitForList();
    await service.deleteEvent(id);
    setEvents((prev) => prev.filter((event) => event._id !== id));
  }
  return <EventContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>{children}</EventContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useEvents() {
  const context = useContext(EventContext);
  if (!context) throw new Error("EventsProvider gerekli.");
  return context;
}
