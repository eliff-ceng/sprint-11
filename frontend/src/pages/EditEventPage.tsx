import { useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { toFormData } from "../core/event-store";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { useEventDetail } from "../hooks/useEventDetail";
export default function EditEventPage() {
  const { id } = useParams();
  const go = useNavigate();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const { data: event, loading, error } = useEventDetail(id);
  if (loading) return <p role="status">Yükleniyor…</p>;
  if (error || !event) return <p role="alert" className="mesaj hata-kutusu">{error || "Kayıt bulunamadı."}</p>;
  if (event.owner !== user?._id) return <p role="alert" className="mesaj hata-kutusu">Bu etkinlik size ait değil.</p>;
  return <>
    <h2 className="sayfa-baslik">Etkinlik Güncelle</h2>
    <EventForm key={event._id} initialData={toFormData(event)} submitText="Güncelle" onSubmit={async (form) => {
      await updateEvent(event._id, form);
      go("/admin");
    }} />
  </>;
}
