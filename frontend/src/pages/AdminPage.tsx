import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { presentDate } from "../utils/format-date";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";
export default function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const locked = useRef(false);
  async function confirmDelete(id: string) {
    const selected = events.find((item) => item._id === id);
    if (locked.current || !selected || selected.owner !== user?._id || !window.confirm(`"${selected.title}" silinsin mi?`)) return;
    locked.current = true;
    setDeleting(id);
    setDeleteError("");
    try { await deleteEvent(id); }
    catch (err) { setDeleteError(getErrorMessage(err)); }
    finally { locked.current = false; setDeleting(null); }
  }
  return <>
    <h2 className="sayfa-baslik">Etkinlik Yönetimi</h2>
    <p><Link className="buton" to="/admin/new">+ Yeni etkinlik</Link></p>
    {deleteError && <p role="alert" className="mesaj hata-kutusu">{deleteError}</p>}
    {loading ? <p role="status">Yükleniyor…</p> : error ? <p role="alert" className="mesaj hata-kutusu">{error}</p> : events.length === 0 ? <p>Henüz etkinlik yok.</p> :
      <table className="tablo">
        <thead><tr><th>Etkinlik</th><th>Tarih</th><th>Kategori</th><th>İşlemler</th></tr></thead>
        <tbody>{events.map((item) => <tr key={item._id}>
          <td data-baslik="Etkinlik">{item.title}</td><td data-baslik="Tarih">{presentDate(item.date)}</td><td data-baslik="Kategori">{item.category}</td>
          <td className="islemler">{item.owner === user?._id ? <>
            <Link className="buton" to={`/admin/${item._id}/edit`}>Düzenle</Link>
            <button className="buton buton-sil" type="button" disabled={deleting !== null} onClick={() => void confirmDelete(item._id)}>{deleting === item._id ? "Siliniyor…" : "Sil"}</button>
          </> : <span>Başkasına ait</span>}</td>
        </tr>)}</tbody>
      </table>}
  </>;
}
