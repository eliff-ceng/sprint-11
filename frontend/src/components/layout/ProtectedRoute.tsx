import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, error } = useAuth();
  if (loading) return <p role="status">Yükleniyor…</p>;
  if (error && !user) return <p role="alert" className="mesaj hata-kutusu">{error} Sayfayı yenileyip tekrar deneyin.</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
