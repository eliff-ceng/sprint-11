# Kampüs Etkinlikleri — Sprint 11

Sprint 9 kaynakları üzerine geliştirilmiş tam proje. Express + MongoDB Atlas + Mongoose, bcryptjs ve JSON Web Token (JWT). Öğrenci numarası `/health` yanıtında korunmuştur. Sprint 11 ile React frontend Axios üzerinden bu API’ye bağlanmıştır. CORS_ORIGIN yalnızca izin verilen frontend origin’ini belirler.

## Backend kurulumu (Node.js 22 önerilir)

```bash
npm install
cp .env.example .env
node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))'
```

`.env` içindeki `MONGODB_URI` değerini kendi Atlas bağlantınla değiştir. URI'de veritabanı adı olarak **kampus_sprint11** kullan; Sprint 9 veritabanını kullanma. Üretilen rastgele değeri `JWT_SECRET` satırına, `1h` değerini `JWT_EXPIRES_IN` satırına yaz. `.env` dosyasını paylaşma ve Git'e ekleme. Atlas Network Access ve Database Access ayarlarını gerektiğinde kontrol et.

```bash
npm test
npm run seed
npm run dev
```

**Dikkat: seed seçili veritabanındaki tüm etkinlikleri ve kullanıcıları siler. Yalnızca ayrı test veritabanında çalıştır.** Altı önceki örnek etkinliği bir seed kullanıcısına bağlar. Örnek tarihleri çalıştırma gününe göre iki geçmiş ve dört gelecek olacak şekilde ayarlanır. API `http://localhost:3000` adresinde açılır. JWT_SECRET eksikse sunucu başlamaz.

## API sözleşmesi

| Method | Endpoint | Bearer token | Başarı | Olası istemci hatası |
|---|---|---|---|---|
| GET | `/health` | Hayır | 200 | — |
| POST | `/auth/register` | Hayır | 201 | 400, 409 |
| POST | `/auth/login` | Hayır | 200 | 401 |
| GET | `/auth/me` | Evet | 200 | 401 |
| GET | `/events?search=&category=` | Hayır | 200 | 400 |
| GET | `/events/upcoming` | Hayır | 200 | — |
| GET | `/events/:id` | Hayır | 200 | 404 |
| POST | `/events` | Evet | 201 | 400, 401 |
| PATCH | `/events/:id` | Evet, sahip | 200 | 400, 401, 403, 404 |
| DELETE | `/events/:id` | Evet, sahip | 204 | 401, 403, 404 |

Kayıt: `{"name":"Ayşe","email":"ayse@example.test","password":"ornek-parola"}`. Yanıt: `_id`, `name`, `email`. Login: `email`, `password` → `{ "token": "...", "user": { "_id": "...", "name": "...", "email": "..." } }`. Korumalı isteklerde `Authorization: Bearer <token>`. `passwordHash` hiçbir normal kullanıcı yanıtında yer almaz. Hata biçimi: `{"error":{"message":"..."}}`.

Etkinlik tarihi API'de GG-AA-YYYY, DB'de BSON Date (UTC). Arama başlıkta, büyük/küçük harf duyarsız. POST sırasında owner token'dan alınır; body'deki owner yok sayılır. PATCH'te owner ve eski korumalı alanlar değiştirilemez. PATCH örneği: `{"capacity":55}`.

## Testler

- `npm test`: Atlas gerektirmeyen model, JWT ve taklit DB HTTP testleri; eski Sprint 9 testleri de yeni sözleşmeye uyarlanmıştır.
- Backend çalışırken ikinci terminalde, `backend` klasöründen:

```bash
newman run requests/kampus-api.json
```

`requests/kampus-api.json` Sprint 10 için hazırlanmış 31 istekli bağımsız Postman koleksiyonudur. Postman'e Import ile eklenebilir. Hocanın resmi Sprint 10 koleksiyonu bu pakette bulunmamaktadır; hoca paylaşınca ayrıca çalıştır. İki test kullanıcısı her çalıştırmada benzersiz email ile kaydedilir; test veritabanında çalıştır. Gerçek test raporu ancak çalıştırma sonrası elde edilir. Newman JSON raporları token içerebildiği için Git dışında tutulur.

## Frontend (zorunlu)

```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

Bu klasör kaynak ZIP'teki React uygulamasını aynen içerir; API entegrasyonu bu sprintin backend kapsamına dahil edilmedi. Backend testleri için frontend'i açmak gerekmez.

## Teslim

`TESLIM_KONTROL_LISTESI.md` dosyasındaki maddeleri gerçek çalıştırma sonucuyla kontrol et. `.env`, gerçek MongoDB URI, JWT secret, token içeren raporlar ve node_modules repoya girmemelidir.
