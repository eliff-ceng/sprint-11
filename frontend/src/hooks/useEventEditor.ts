import { useReducer, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { EventFormData, EventFormErrors } from "../types/campus-event";
import { getEventErrors } from "../core/form-rules";
import { getErrorMessage } from "../api/client";
type EditorState = { data: EventFormData; errors: EventFormErrors };
type EditorAction = { type: "field"; field: keyof EventFormData; value: string } | { type: "errors"; errors: EventFormErrors };
function formReducer(state: EditorState, action: EditorAction): EditorState {
  if (action.type === "field") return { ...state, data: { ...state.data, [action.field]: action.value } };
  return { ...state, errors: action.errors };
}
export function useEventEditor(initialData: EventFormData, onSave: (form: EventFormData) => Promise<void>) {
  const [state, dispatch] = useReducer(formReducer, { data: initialData, errors: {} });
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const locked = useRef(false);
  function updateField(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    dispatch({ type: "field", field: event.currentTarget.name as keyof EventFormData, value: event.currentTarget.value });
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    setApiError("");
    const errors = getEventErrors(state.data);
    dispatch({ type: "errors", errors });
    if (Object.keys(errors).length) return;
    locked.current = true;
    setSubmitting(true);
    try { await onSave(state.data); }
    catch (err) { setApiError(getErrorMessage(err)); }
    finally { locked.current = false; setSubmitting(false); }
  }
  return { ...state, updateField, save, submitting, apiError };
}
