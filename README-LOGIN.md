# Login Sistemi - İstifadə Təlimatı

## Xüsusiyyətlər

### 1. Üz Tanıma (Face Recognition) 🎭
- **Əsas giriş metodu**
- Kamera icazəsi tələb edir
- 2-3 saniyədə üz tanıma
- Təhlükəsiz və sürətli

**Necə işləyir:**
1. "Üz tanıma ilə daxil ol" düyməsinə bas
2. Kamera icazəsi ver
3. Üzünü çərçivəyə yerləşdir
4. Avtomatik tanınma

### 2. Telefon ilə Giriş 📱
- **Alternativ metod**
- SMS OTP kodu
- Demo kod: `123456`

**Necə işləyir:**
1. Telefon nömrəsini daxil et (+994...)
2. "Telefon ilə daxil ol" düyməsinə bas
3. SMS kodu daxil et (123456)
4. "Kodu təsdiqlə" düyməsinə bas

### 3. Lokasiya İcazəsi 📍
- **Girişdən sonra**
- Yaxın aptekləri göstərmək üçün
- İstəyə bağlı (keçmək olar)

**Necə işləyir:**
1. "Lokasiya icazəsi ver" düyməsinə bas
2. Brauzer icazəsi ver
3. Lokasiya qeyd edilir
4. Avtomatik tətbiqə yönləndirilir

## Fayllar

- `login.html` - Login səhifəsi
- `login-style.css` - Login dizaynı
- `login-script.js` - Login funksionallığı

## Test

1. `login.html` faylını aç
2. Üz tanıma və ya telefon ilə giriş et
3. Lokasiya icazəsi ver (və ya keç)
4. Tətbiqə yönləndirilir

## Qeydlər

- Üz tanıma demo rejimdədir (real AI inteqrasiyası lazımdır)
- SMS OTP demo koddur: `123456`
- Lokasiya real GPS istifadə edir
- İstifadəçi məlumatları localStorage-də saxlanılır

## Təhlükəsizlik

- Üz tanıma məlumatları lokal saxlanılır
- Telefon nömrəsi şifrələnməlidir (production üçün)
- OTP kodu real SMS gateway ilə göndərilməlidir
- HTTPS istifadə edilməlidir
