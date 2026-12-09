import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;
export const client = axios.create({ baseURL, timeout: 15000 });
client.interceptors.request.use((config) => {
  if (!baseURL) throw new Error("VITE_API_BASE_URL tanımlanmadı.");
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getErrorMessage(error: unknown, operation?: "login" | "register"): string {
  if (!axios.isAxiosError(error)) return error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu.";
  if (!error.response) return "Sunucuya ulaşılamadı.";
  const { status, data } = error.response;
  if (status === 401) return operation === "login" ? "E-posta ya da şifre hatalı." : "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";
  if (status === 409 && operation === "register") return "Bu e-posta zaten kayıtlı.";
  return data?.error?.message || "İşlem tamamlanamadı.";
}
