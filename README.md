# Kampüs Etkinlikleri — Sprint 11

Sprint 10'un Express + MongoDB + JWT backend'i ve mevcut bordo React/TypeScript arayüzü üzerine gerçek API bağlantısı eklendi. Sayfa adresleri korunmuştur. API'de PATCH kullanılmaktadır. Form id değerleri PDF'deki açık sözleşmeye (`name`, `email`, `password`, `title`, `category`, `date`, `time`, `location`, `capacity`, `description`) uyarlanmıştır.

## 1. Backend (Node.js 22.12+)

```bash
cd backend
npm install
cp .env.example .env
node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))'
nano .env
```

Kendi Atlas URI'ni **ayrı `kampus_sprint11` veritabanına** bağlanacak şekilde gir. JWT_SECRET için üretilen rastgele değeri kullan. `CORS_ORIGIN=http://localhost:5173` kalmalıdır. Gerçek değerleri Git'e gönderme. Atlas Network Access bölümünde yalnızca kendi güncel IP adresine izin ver.

```bash
npm test
npm run seed
npm run dev
```

**Seed, seçilen veritabanındaki tüm kullanıcı ve etkinlikleri siler. Sadece yeni, ayrı geliştirme/test veritabanında bir kez çalıştır.** Başarılı durumda altı örnek etkinlik eklenir; bunların sahibi seed kullanıcısıdır. Seed'den sonra yeni kullanıcı kaydet.

## 2. Frontend (ikinci terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run lint
npm run build
npm run dev
```

Tarayıcıda http://localhost:5173 aç. Backend http://localhost:3000 üzerinde çalışmalı. `npm install` iki klasörde package-lock.json oluşturur; bunları Git'e ekle. Kaynak ZIP'teki eski frontend lock dosyası Axios eklenmesinden sonra yeniden oluşturulmalıdır.

## 3. Test ve teslim

`TESLIM_KONTROL_LISTESI.md` dosyasındaki testleri yap. Backend testleri ve Postman koleksiyonu korunmuştur; CORS testi eklenmiştir. Newman koleksiyonunu yalnızca test veritabanında çalıştır. `.env`, token, gerçek MongoDB URI ve JWT secret paylaşılmaz. Push'tan önce `git status`, `git diff --cached` ve `git check-ignore backend/.env frontend/.env` kullan. Kursun istediği repoya hem backend hem frontend aynı repoda olacak şekilde push et.

Bu paket hazırlanırken npm kayıt sunucusuna DNS erişimi olmadığından bağımlılık kurulumu, gerçek derleme, backend HTTP testleri ve tarayıcı/Atlas uçtan uca testleri çalıştırılamadı. Bunlar yerel kurulumda yapılmalıdır.
