import { useCallback, useState } from "react";
import EventList from "../components/events/EventList";
import EventFilter from "../components/events/EventFilter";
import { getEvents } from "../api/event-service";
import { useApiData } from "../hooks/useApiData";
import { EVENT_CATEGORIES, type Category } from "../types/campus-event";
export default function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const request = useCallback((signal: AbortSignal) => getEvents({ search: searchText, category }, signal), [searchText, category]);
  const { data, loading, error } = useApiData(request);
  return <>
    <h2 className="sayfa-baslik">Tüm Etkinlikler</h2>
    <EventFilter searchText={searchText} category={category} categories={[...EVENT_CATEGORIES]} onSearchChange={setSearchText} onCategoryChange={setCategory} />
    {loading ? <p role="status">Yükleniyor…</p> : error ? <p role="alert" className="mesaj hata-kutusu">{error}</p> : <>
      {!!data?.length && <p id="sonuc" role="status">{data.length} etkinlik listeleniyor.</p>}
      <EventList events={data ?? []} emptyText={searchText || category ? "Henüz etkinlik yok. Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."} />
    </>}
  </>;
}
