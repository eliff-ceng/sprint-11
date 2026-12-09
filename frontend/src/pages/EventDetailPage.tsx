import { useParams } from "react-router-dom";
import EventDetail from "../components/events/EventDetail";
import { useEventDetail } from "../hooks/useEventDetail";
export default function EventDetailPage() {
  const { id } = useParams();
  const { data: event, loading, error } = useEventDetail(id);
  if (loading) return <p role="status">Yükleniyor…</p>;
  if (error || !event) return <p role="alert" className="mesaj hata-kutusu">{error || "Kayıt bulunamadı."}</p>;
  return <><h2 className="sayfa-baslik">{event.title}</h2><EventDetail event={event} /></>;
}
