import { useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "../api/client";
export function useAuthForm<T extends string>(initial: Record<T, string>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<T, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const locked = useRef(false);
  function setField(field: T, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }
  function onSubmit(validate: (input: Record<T, string>) => Partial<Record<T, string>>, action: (input: Record<T, string>) => Promise<void>, operation: "login" | "register") {
    return async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (locked.current) return;
      setApiError("");
      const problems = validate(values);
      setErrors(problems);
      if (Object.keys(problems).length) return;
      locked.current = true;
      setSubmitting(true);
      try { await action(values); }
      catch (err) { setApiError(getErrorMessage(err, operation)); }
      finally { locked.current = false; setSubmitting(false); }
    };
  }
  return { values, errors, submitting, apiError, setField, onSubmit };
}
