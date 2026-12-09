import { Link } from "react-router-dom";
export default function ForgotPasswordPage() {
  return <section className="auth-kart">
    <h2 className="sayfa-baslik">Şifremi Unuttum</h2>
    <p>Şifre sıfırlama API'si bu sprint kapsamında bulunmuyor. Henüz şifre yenileme bağlantısı gönderilemiyor.</p>
    <p className="auth-linkler"><Link to="/login">← Girişe dön</Link></p>
  </section>;
}
