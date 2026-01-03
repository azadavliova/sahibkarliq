# Aptek Axtarış - Mobil Tətbiq

Real vaxtda aptek dərman axtarış və qiymət müqayisə tətbiqi.

## Əsas Xüsusiyyətlər

✅ **Real vaxt stok məlumatı** - Apteklərdə dərmanın olub-olmadığını görün
✅ **Qiymət müqayisəsi** - Ən ucuz aptekləri tapın
✅ **Xəritə inteqrasiyası** - Yaxınlıqdakı aptekləri görün
✅ **Barkod skan** - Dərman qutusunu skan edib məlumat alın
✅ **AI axtarış** - Simptom yazıb uyğun dərmanları tapın

## Quraşdırma

### Mobil Tətbiq (React Native)

```bash
# Paketləri yüklə
npm install

# iOS üçün
npm run ios

# Android üçün
npm run android

# Expo ilə
npm start
```

### Backend API (Node.js)

```bash
cd backend

# Paketləri yüklə
npm install

# .env faylı yarat
cp .env.example .env

# MongoDB işə sal və .env-də konfiqurasiya et

# Serveri başlat
npm run dev
```

## Texnologiyalar

**Frontend:**
- React Native (Expo)
- React Navigation
- React Native Maps
- Expo Camera & Barcode Scanner

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Google Maps API

## API Endpoints

```
GET  /api/medicines/search?q=aspirin
POST /api/medicines/search-by-symptom
GET  /api/medicines/barcode/:barcode
GET  /api/medicines/:id
GET  /api/pharmacies/nearby?lat=40.4093&lng=49.8671
GET  /api/stock/check?medicineId=xxx&pharmacyId=yyy
```

## Ekran Görüntüləri

- **Ana Səhifə**: Dərman axtarışı və simptom əsaslı axtarış
- **Xəritə**: Yaxınlıqdakı apteklər və yol göstərmə
- **Skan**: Barkod skan funksiyası
- **Profil**: İstifadəçi parametrləri və tarixçə

## Gələcək Təkmilləşdirmələr

- [ ] AI dərman tanıma (şəkildən)
- [ ] Push bildirişlər (qiymət düşəndə)
- [ ] Analog dərman təklifləri
- [ ] Resept yükləmə
- [ ] Aptek reytinq sistemi
- [ ] Çatdırılma xidməti inteqrasiyası

## Lisenziya

MIT
