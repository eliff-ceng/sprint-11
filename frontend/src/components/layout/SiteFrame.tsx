import { NavLink, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";
export default function SiteFrame({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const go = useNavigate();
  return <>
    <header className="site-header">
      <div className="header-icerik">
        <div className="site-baslik"><h1>Kampüs Etkinlikleri</h1><p>Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.</p></div>
        <nav className="site-nav" aria-label="Ana menü">
          <NavLink to="/" end>Ana Sayfa</NavLink><NavLink to="/events">Etkinlikler</NavLink>
          {loading ? <span role="status">Yükleniyor…</span> : user ? <>
            <NavLink to="/admin">Yönetim</NavLink>
            <span className="oturum-adi">{user.name}</span><button type="button" className="cikis-buton" onClick={() => { logout(); go("/"); }}>Çıkış</button>
          </> : <><NavLink to="/login">Giriş</NavLink><NavLink to="/register">Kayıt</NavLink></>}
        </nav>
      </div>
    </header>
    <main>{children}</main>
    <footer className="site-footer"><div className="footer-icerik">2416501075 - Elif Nur Özek - 2026</div></footer>
  </>;
}
