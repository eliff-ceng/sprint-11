import { useCallback } from "react";
import { getEventById } from "../api/event-service";
import { useApiData } from "./useApiData";
export function useEventDetail(id: string | undefined) {
  const request = useCallback((signal: AbortSignal) => {
    if (!id) return Promise.reject(new Error("Kayıt bulunamadı."));
    return getEventById(id, signal);
  }, [id]);
  return useApiData(request);
}
