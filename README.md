# MAGNA Uretim Performans Takip Case

![Dashboard](./screenshots/dashboard-1.png)

Bu proje, CSV formatindaki uretim/OEE verilerini iceri almak, veriyi onizlemek, temel is kurallariyla valide etmek, SQLite veritabanina kaydetmek, dashboard uzerinden analiz etmek ve uygun kayitlari harici API'ye gondermek icin gelistirilmis full-stack bir case calismasidir.

Backend FastAPI, SQLAlchemy, Alembic, Pandas ve SQLite ile; frontend React, TypeScript, Vite, TanStack Query, Axios, Recharts ve Tailwind CSS ile gelistirildi.

## Projenin Amaci

Uretim verilerini manuel Excel/CSV kontrolunden daha takip edilebilir bir akisa almak:

- CSV dosyasini sisteme yuklemek ve ilk satirlari onizlemek
- Encoding ve kolon adi problemlerini mumkun oldugunca tolere etmek
- Hatali/anormal kayitlari validasyon raporu olarak gostermek
- Temiz veya kabul edilebilir kayitlari veritabanina almak
- OEE, kalite, performans, vardiya ve durus metriklerini dashboard'da izlemek
- Import edilen kayitlari case'te tarif edilen harici API formatina donusturup gondermek

## Hizli Kurulum

Asagidaki komutlar Windows PowerShell icin yazildi.

1. Repoya girin:

```powershell
cd C:\Users\Yusuf\Desktop\yusuftan-uretim-takip-case
```

2. Backend sanal ortamini olusturun ve aktif edin:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

3. Backend bagimliliklarini kurun:

```powershell
pip install -r requirements.txt
```

4. Backend ortam dosyasini hazirlayin:

```powershell
Copy-Item .env.example .env
```

5. `.env` dosyasini kontrol edin:

```env
DATABASE_URL=sqlite:///./production.db
TARGET_API_URL=<harici-api-url>
PRODUCTION_API_KEY=<harici-api-key>
```

6. Veritabani migrasyonlarini calistirin:

```powershell
alembic upgrade head
```

7. Frontend bagimliliklarini kurun:

```powershell
cd ..\frontend
npm install
```

## Hizli Calistirma

### Backend

```powershell
cd backend

.\venv\Scripts\Activate.ps1

uvicorn main:app --reload
```

### Frontend

```powershell
cd frontend

npm run dev
```

Uygulama varsayilan olarak:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

adreslerinde calisir.
## Uygulama Ekran Goruntuleri

### Dashboard

![Dashboard](./screenshots/dashboard-1.png)
![Dashboard](./screenshots/dashboard-2.png)
![Dashboard](./screenshots/dashboard-3.png)
![Dashboard](./screenshots/dashboard-4.png)

Dashboard ekraninda OEE KPI kartlari, OEE trend analizi, vardiya performanslari, kalite dagilimi, is merkezi ozetleri ve en fazla kayip olusturan makineler goruntulenmektedir.

### Records

![Records](./screenshots/records-1.png)

Records ekraninda tarih, vardiya, stok ve OEE filtreleri kullanilarak uretim kayitlari listelenebilmektedir.

### Import & Validation

![Import](./screenshots/import-1.png)
![Import](./screenshots/import-2-onizleme.png)
![Import](./screenshots/import-3-validate.png)
![Import](./screenshots/import-4-kaydet.png)
![Import](./screenshots/import-5-sync.png)

CSV dosyasi secme, veri onizleme, validasyon sonuclari, veritabanina kaydetme islemleri ve senkronizasyon sonuclari bu ekrandan yapilmaktadir.


Mevcut ekranlar:

- Dashboard: KPI kartlari, OEE trend grafigi, vardiya performansi, is merkezi tablosu, en fazla kayip olusturan makineler ve kalite dagilimi.
- Records: Tarih, vardiya, stok ve OEE araligina gore filtrelenebilir kayit listesi.
- Import: CSV secme, onizleme, validasyon, kaydetme ve sync butonlari.
- Sync sonucu: Basarili ve basarisiz API gonderim adetleri.

## Tespit Edilen Hata Tipleri

Backend validasyonlari `backend/app/services/validation_service.py` icinde toplandi.

| Kod | Seviye | Aciklama | Ornek |
| --- | --- | --- | --- |
| `INVALID_SHIFT` | ERROR | Vardiya degeri 1, 2 veya 3 degil. | `Vardiya = 4` |
| `NEGATIVE_PRODUCTION` | ERROR | Uretilen miktar negatif. | `Uretilen Miktar = -10` |
| `SCRAP_GREATER_THAN_PRODUCTION` | ERROR | Hatali uretilen miktar toplam uretimden buyuk. | `Hata = 12`, `Uretim = 10` |
| `OEE_OVER_100` | WARNING | OEE yuzde 100'un uzerinde. | `OEE = 125` |
| `OEE_NEGATIVE` | ERROR | OEE negatif. | `OEE = -5` |
| `OEE_FORMULA_MISMATCH` | ERROR | `OEE ~= A * P * Q / 10000` formuluyle gelen OEE arasinda 1 puandan fazla fark var. | Beklenen `82.50`, gelen `70.00` |
| `DUPLICATE_RECORD_ID` | ERROR | Ayni CSV icinde tekrar eden `record_id`. | `record_id = 1001` iki kez var |
| `ABNORMAL_WORKING_TIME` | WARNING | Calisma suresi 0'dan buyuk ama 1'den kucuk. | `Calisma Suresi = 0.25` |
| `ABNORMAL_PERFORMANCE` | WARNING | Performans cok yuksek. | `P (Performans) = 250` |

Ek olarak CSV import asamasinda encoding kaynakli kolon bozulmalari icin kolon esleme yapildi. Ornegin `Stok Ad?` kolonu `Stok Adi` alanina, bozuk Turkce karakterli bazi kolonlar uygulamanin bekledigi kolon isimlerine map ediliyor.

## API Entegrasyon Akisi

1. Kullanici frontend'de CSV dosyasini secer.
2. `POST /import/csv` dosyayi okur, encoding dener ve ilk 10 satiri onizleme icin dondurur.
3. `POST /import/validate` ayni dosyayi satir bazli ve dataset bazli validasyonlardan gecirir.
4. `POST /import/save` CSV satirlarini `ProductionRecord` modeline cevirir.
5. Daha once kaydedilmis `record_id` degerleri atlanir, yeni kayitlar SQLite veritabanina eklenir.
6. `POST /import/sync` status'u `IMPORTED` olan kayitlari harici API'ye gonderir.
7. Sync payload formati:

```json
{
  "oe_value": 87.4,
  "machine_count": 1,
  "shift": 2,
  "total_production_units": 1200,
  "production_date": "2026-06-12"
}
```

8. Header olarak `X-Production-Key` gonderilir.
9. Harici API 200 donerse kayit `SYNCED` yapilir ve `sync_logs` tablosuna `SUCCESS` logu yazilir.
10. 200 disi cevap veya exception durumunda `FAILED` logu tutulur.

## Backend Endpoint Ozeti

| Endpoint | Metot | Amac |
| --- | --- | --- |
| `/import/csv` | POST | CSV onizleme |
| `/import/validate` | POST | CSV validasyon raporu |
| `/import/save` | POST | CSV kayitlarini veritabanina alma |
| `/import/sync` | POST | Import edilmis kayitlari harici API'ye gonderme |
| `/import/history` | GET | Import gecmisi |
| `/dashboard/summary` | GET | KPI ozeti |
| `/dashboard/oee-trend` | GET | Tarih bazli OEE trendi |
| `/dashboard/work-centers` | GET | Is merkezi bazli ozet |
| `/dashboard/top-loss-machines` | GET | Plansiz durusu yuksek istasyonlar |
| `/dashboard/shift-performance` | GET | Vardiya bazli OEE |
| `/dashboard/quality-distribution` | GET | Kalite dagilimi |
| `/dashboard/records` | GET | Filtrelenebilir kayit listesi |

## Kullanilan Kutuphaneler ve Secim Gerekceleri

Backend:

- FastAPI: Hizli API gelistirme, otomatik OpenAPI dokumantasyonu ve async endpoint destegi.
- SQLAlchemy: ORM ile veritabani modellerini ve sorgulari daha kontrollu yazmak.
- Alembic: Veritabani semasini migration dosyalariyla takip etmek.
- Pandas: CSV okuma, encoding denemesi, satir/dataset bazli veri isleme icin pratik.
- httpx: Harici API'ye async HTTP istegi atmak.
- python-dotenv: Lokal `.env` konfigurasyonunu okumak.
- SQLite: Case kapsami icin kurulum gerektirmeyen, hizli lokal veritabani.

Frontend:

- React + TypeScript: Component bazli UI ve tip guvenligi.
- Vite: Hizli gelistirme sunucusu ve basit build akisi.
- TanStack Query: API verilerini cachelemek ve loading state'lerini yonetmek.
- Axios: Merkezi API client ile backend isteklerini toplamak.
- Recharts: Dashboard grafiklerini hizli ve okunabilir sekilde cizmek.
- Tailwind CSS: Hizli, tutarli ve responsive arayuz stilleri.
- React Router: Dashboard, Records ve Import sayfalari arasinda routing.
- Lucide React: Ikon kutuphanesi olarak eklendi; mevcut UI'da kullanimi sinirli.
- Zod / React Hook Form: Bagimlilik olarak eklendi; mevcut kapsamda aktif form validasyonu icin tam kullanilmadi.

## Yapilamayan / Vakit Yetmeyen Kisimlar

- Automated test yazilmadi.
- Harici API entegrasyonu mock veya retry/backoff mekanizmasi ile guclendirilmedi.

## Daha Fazla Zaman Olsaydi

- Turkce karakter/encoding problemini dosya genelinde temizleyip kolon isimlerini ASCII internal field'lara indirgerim.
- Daha temiz ve profesyonel tamamen responsive bir UI yaparım.
- Backend unit testleri ve frontend component/integration testleri eklerim.
- Sync icin retry, timeout, partial failure raporu ve tekrar gonderim ekrani tasarlarim.
- Dashboard'a tarih araligi, vardiya ve is merkezi filtrelerini eklerim.
- Docker Compose ile tek komutla calisan local ortam hazirlarim.
