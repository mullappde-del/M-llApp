# MüllApp

Almanya odaklı çöp ayrımı eğitim uygulaması — React Native + Supabase + Python AI.

## Yapı (setup.md §11)

```
apps/mobile/     Expo + TypeScript (Quiz + Kamera-KI)
apps/admin/      Next.js admin panel
services/ai-api/ Python FastAPI (OpenAI Vision MVP)
packages/shared/ Ortak tipler ve sabitler
supabase/        PostgreSQL migrations + seed
```

## Hızlı başlangıç

### 1. Bağımlılıklar

```bash
npm install
cd services/ai-api && pip install -r requirements.txt
```

### 2. Ortam değişkenleri

`.env.example` dosyasını kopyalayın ve doldurun.

### 3. Supabase

```bash
# supabase CLI ile
supabase db push
psql $DATABASE_URL -f supabase/seed/waste_categories.sql
```

### 4. AI servisi

```bash
cd services/ai-api
AI_MOCK=true uvicorn main:app --reload --port 8000
```

### 5. Mobil uygulama

```bash
npm run mobile
```

### 6. Admin panel

```bash
npm run admin
```

## MVP özellikleri (setup.md §14)

- Onboarding, Login/Register
- Ana sayfa, Quiz modu, Kamera-KI, Sonuç ekranı
- Krediler, Puan tablosu, Profil
- Lehrerbereich (basit)
- Admin: Kategorien, Quiz-Bilder, Benutzer, KI-Scans, Schulen

## Kredi akışı (setup.md §12)

1. Kredi bakiyesi kontrol
2. 1 kredi düş
3. AI servisine gönder
4. Başarısız olursa iade et
5. Sonucu `ai_scans` tablosuna kaydet (metadata; fotoğraf varsayılan kapalı)

## control.md

- Frontend geliştirmede GPT 5.5
- Backend geliştirmede Sonnet 5.6
- Edit/Plan: Composer 2.5
