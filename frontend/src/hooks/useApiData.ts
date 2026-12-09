import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/client";
type Result<T> = { loading: boolean; error: string; data: T | null };
export function useApiData<T>(request: (signal: AbortSignal) => Promise<T>) {
  const [result, setResult] = useState<Result<T>>({ loading: true, error: "", data: null });
  useEffect(() => {
    const controller = new AbortController();
    setResult({ loading: true, error: "", data: null });
    request(controller.signal).then((data) => {
      if (!controller.signal.aborted) setResult({ loading: false, error: "", data });
    }).catch((err: unknown) => {
      if (!controller.signal.aborted) setResult({ loading: false, error: getErrorMessage(err), data: null });
    });
    return () => controller.abort();
  }, [request]);
  return result;
}
