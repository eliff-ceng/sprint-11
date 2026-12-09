# Sprint 11 — teslim öncesi kontrol (24 puan)

Gerçek testten önce hiçbir kutu işaretlenmemiştir.

| Puan | Kontrol |
|---|---|
| 4 | Liste ve detay API'den geliyor; yükleniyor, boş, hata, bulunamadı durumları görünür. |
| 3 | Kayıt/giriş çalışıyor; aynı e-posta 409, yanlış şifre 401 mesajı. |
| 3 | Ad menüde, F5 sonrası oturum korunuyor, çıkış token'ı siliyor. |
| 3 | Girişsiz ekleme engelleniyor, owner doğru, çift gönderim tek kayıt. |
| 3 | Sahip düzenleme/silme yapabiliyor, liste F5 olmadan güncelleniyor. |
| 3 | Başkasının düğmeleri görünmüyor; elle düzenleme adresi de engelleniyor. |
| 2 | CORS yalnız CORS_ORIGIN; preflight çalışıyor. |
| 3 | Ana sayfa /events/upcoming; arama ve kategori /events parametreleri. |

## Uygulama testleri

- [ ] `npm test`, frontend `npm run lint`, `npm run build` başarılı.
- [ ] `/health` yanıtındaki öğrenci numarası doğru.
- [ ] `/events` ve `/events/upcoming` tarayıcı Network sekmesinde görünür.
- [ ] Arama kutusunda olmayan kelime: Henüz etkinlik yok. Kategori seçince URL'de `category` parametresi.
- [ ] `/events/olmayan-id`: Kayıt bulunamadı. Slow 4G: Yükleniyor. Backend kapalıyken: Sunucuya ulaşılamadı.
- [ ] Girişsiz `/admin/new`, `/admin`, `/admin/olmayan-id/edit`: giriş sayfası.
- [ ] Test kullanıcısı A kaydet, aynı email ile tekrar kayıt dene, yanlış ve doğru parola dene.
- [ ] F5 sonrası ad görünür; Application > Local Storage içinde token bulunur, çıkışta silinir.
- [ ] A ile yeni etkinlik oluştur, çift tıkla; yönetim tablosunda yalnız bir kayıt. Tarih ve kontenjan doğru.
- [ ] A etkinliğini düzenle, detayda güncellenen değerler görünür. Silmeden önce onay; silme sonrası satır kaybolur.
- [ ] A'nın başka bir etkinliğini oluştur. Çıkış yap, B'yi kaydet ve giriş yap; A etkinliğinde düzenle/sil ve detayda güncelle bağlantısı görünmez. Elle edit URL'sinde yetki mesajı görünür.
- [ ] CORS curl testi: izin verilen origin header var, başka origin header yok.
- [ ] `.env` dosyaları Git tarafından yok sayılıyor, `.env.example` dosyaları izleniyor; geçmişte gizli bilgi yok.
- [ ] Temiz klonda iki klasörde npm install, ayrı test DB ile seed ve iki sunucu başarılı.

Not: şifre sıfırlama API'si Sprint 11 kapsamı değildir. Mevcut rota gerçek dışı gönderim mesajı göstermeden korunmuştur.
