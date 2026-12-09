import { Link } from "react-router-dom";
import EventList from "../components/events/EventList";
import { getUpcomingEvents } from "../api/event-service";
import { useApiData } from "../hooks/useApiData";
export default function HomePage() {
  const { data, loading, error } = useApiData(getUpcomingEvents);
  return <>
    <section className="intro"><h2 className="sayfa-baslik">Yaklaşan 2 Etkinlik</h2></section>
    {loading ? <p role="status">Yükleniyor…</p> : error ? <p role="alert" className="mesaj hata-kutusu">{error}</p> : <EventList events={(data ?? []).slice(0, 2)} />}
    <p className="sayfa-aksiyon"><Link className="buton" to="/events">Tüm etkinlikleri gör</Link></p>
  </>;
}
