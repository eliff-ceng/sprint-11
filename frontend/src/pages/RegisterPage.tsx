import { register } from "../api/auth-service";
import { Link, useNavigate } from "react-router-dom";
import AuthField from "../components/forms/AuthField";
import { isEmail } from "../core/form-rules";
import { useAuthForm } from "../hooks/useAuthForm";

export default function RegisterPage() {
  const go = useNavigate();
  const form = useAuthForm({ name: "", email: "", password: "", password2: "" });
  const check = (input: typeof form.values) => {
    const found: Partial<Record<keyof typeof input, string>> = {};
    if (input.name.trim().length < 3) found.name = "Ad soyad en az 3 karakter olmalı.";
    if (!isEmail(input.email)) found.email = "Geçerli bir e-posta girin.";
    if (input.password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    if (input.password2 !== input.password) found.password2 = "Şifreler aynı değil.";
    return found;
  };

  return (
    <section className="auth-kart">
      <h2 className="sayfa-baslik">Kayıt Ol</h2>
      <form noValidate onSubmit={form.onSubmit(check, async (input) => { await register({ name: input.name.trim(), email: input.email.trim(), password: input.password }); go("/login"); }, "register")}>
        {form.apiError && <p role="alert" className="mesaj hata-kutusu">{form.apiError}</p>}
        <AuthField id="name" label="Ad Soyad" type="text" value={form.values.name} error={form.errors.name} onChange={(e) => form.setField("name", e.target.value)} />
        <AuthField id="email" label="E-posta" type="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.setField("email", e.target.value)} />
        <AuthField id="password" label="Şifre" type="password" value={form.values.password} error={form.errors.password} onChange={(e) => form.setField("password", e.target.value)} />
        <AuthField id="password2" label="Şifre (tekrar)" type="password" value={form.values.password2} error={form.errors.password2} onChange={(e) => form.setField("password2", e.target.value)} />
        <button className="buton auth-buton" type="submit" disabled={form.submitting}>{form.submitting ? "Kayıt yapılıyor…" : "Kayıt ol"}</button>
      </form>
      <p className="auth-linkler"><Link to="/login">Zaten hesabın var mı? Giriş yap</Link></p>
    </section>
  );
}
