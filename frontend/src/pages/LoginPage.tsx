import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import AuthField from "../components/forms/AuthField";
import { isEmail } from "../core/form-rules";
import { useAuthForm } from "../hooks/useAuthForm";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const go = useNavigate();
  const form = useAuthForm({ email: "", password: "" });
  const check = (input: { email: string; password: string }) => ({
    ...(!isEmail(input.email) ? { email: "Geçerli bir e-posta girin." } : {}),
    ...(input.password.length < 6 ? { password: "Şifre en az 6 karakter olmalı." } : {}),
  });

  return (
    <section className="auth-kart">
      <h2 className="sayfa-baslik">Giriş Yap</h2>
      <form noValidate onSubmit={form.onSubmit(check, async (input) => { await login({ email: input.email.trim(), password: input.password }); go("/admin"); }, "login")}>
        {form.apiError && <p role="alert" className="mesaj hata-kutusu">{form.apiError}</p>}
        <AuthField id="email" label="E-posta" type="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.setField("email", e.target.value)} />
        <AuthField id="password" label="Şifre" type="password" value={form.values.password} error={form.errors.password} onChange={(e) => form.setField("password", e.target.value)} />
        <button className="buton auth-buton" type="submit" disabled={form.submitting || loading}>{form.submitting ? "Giriş yapılıyor…" : "Giriş yap"}</button>
      </form>
      <p className="auth-linkler">
        <Link to="/forgot-password">Şifremi unuttum</Link>
        <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
      </p>
    </section>
  );
}
