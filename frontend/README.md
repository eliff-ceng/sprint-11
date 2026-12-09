# Kampüs Etkinlikleri — Sprint 11 Frontend

React + TypeScript + Vite + Axios. `npm install`, `cp .env.example .env`, `npm run build`, `npm run dev`. Backend de açık olmalıdır. Vite adresi http://localhost:5173, API adresi sadece `VITE_API_BASE_URL` üzerinden okunur.

- `src/api/client.ts`: ortak Axios istemcisi, Bearer interceptor ve hata mesajları.
- `src/api/event-service.ts`, `auth-service.ts`: API çağrıları.
- `src/context/EventsContext.tsx`: API'den başlangıç listesi ve başarılı CRUD sonrası state güncellemeleri.
- `src/context/AuthContext.tsx`: token, `/auth/me`, login, logout.
- `src/hooks/useApiData.ts`: yükleniyor/hata/veri ve iptal edilen isteklerin sonuçlarını yok sayma.
- `src/utils/format-date.ts`: tarih biçimi dönüşümü.
- `src/pages`: önceki rotalar korunur; `/admin`, `/admin/new`, `/admin/:id/edit` giriş gerektirir.
- `/forgot-password`: rota korunur; backend şifre sıfırlama uç noktası olmadığı için gerçek e-posta gönderimi yapılmaz.

Sahte `src/data` kaldırılmıştır. `npm run lint` ve `npm run build` ile kontrol edin.
