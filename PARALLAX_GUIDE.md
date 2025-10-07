# 🎨 Parallax Animation Guide

Dokumentasi untuk komponen animasi parallax yang telah diimplementasikan di website ini.

## 📦 Komponen yang Tersedia

### 1. **ParallaxWrapper**
Komponen untuk membungkus elemen dengan efek parallax scroll.

#### Props:
- `speed`: number (default: 0.5) - Kecepatan parallax
- `direction`: 'up' | 'down' | 'left' | 'right' (default: 'up') - Arah gerakan
- `scale`: boolean (default: false) - Aktifkan efek scale
- `rotate`: boolean (default: false) - Aktifkan efek rotasi
- `className`: string - Custom CSS classes

#### Contoh Penggunaan:
```tsx
import ParallaxWrapper from '@/components/ParallaxWrapper';

<ParallaxWrapper speed={0.5} direction="up" scale={true}>
  <div>Konten Anda</div>
</ParallaxWrapper>
```

### 2. **ParallaxBackground**
Komponen background dengan multiple floating shapes yang bergerak dengan kecepatan berbeda.

#### Contoh Penggunaan:
```tsx
import ParallaxBackground from '@/components/ParallaxBackground';

<section className="relative">
  <ParallaxBackground />
  <div className="relative z-10">
    {/* Konten Anda */}
  </div>
</section>
```

### 3. **MouseParallax**
Komponen yang membuat elemen mengikuti gerakan mouse dengan efek parallax.

#### Props:
- `speed`: number (default: 0.05) - Sensitivitas terhadap gerakan mouse
- `className`: string - Custom CSS classes

#### Contoh Penggunaan:
```tsx
import MouseParallax from '@/components/MouseParallax';

<MouseParallax speed={0.5}>
  <div>Elemen yang mengikuti mouse</div>
</MouseParallax>
```

### 4. **SmoothScroll**
Komponen untuk smooth scroll pada anchor links.

#### Contoh Penggunaan:
```tsx
import SmoothScroll from '@/components/SmoothScroll';

function App() {
  return (
    <>
      <SmoothScroll />
      {/* Komponen lainnya */}
    </>
  );
}
```

## 🎯 Best Practices

### Speed Guidelines
- **Subtle Effect**: speed 0.1 - 0.3
- **Medium Effect**: speed 0.3 - 0.5
- **Strong Effect**: speed 0.5 - 0.8
- **Dramatic Effect**: speed 0.8+

### Tips Penggunaan
1. **Jangan berlebihan** - Gunakan efek parallax secara strategis
2. **Konsistensi arah** - Pertahankan arah gerakan yang konsisten dalam satu section
3. **Variasi speed** - Gunakan speed berbeda untuk menciptakan depth
4. **Performance** - Batasi jumlah elemen parallax di satu view

### Contoh Implementasi Multi-Layer
```tsx
<section className="relative">
  {/* Background layer - slowest */}
  <ParallaxWrapper speed={0.2} direction="up">
    <div className="background-shape" />
  </ParallaxWrapper>
  
  {/* Middle layer - medium */}
  <ParallaxWrapper speed={0.4} direction="up">
    <div className="middle-content" />
  </ParallaxWrapper>
  
  {/* Foreground layer - fastest */}
  <ParallaxWrapper speed={0.6} direction="up">
    <div className="front-content" />
  </ParallaxWrapper>
</section>
```

## 🛠️ Teknologi yang Digunakan

- **GSAP** - Animation library untuk smooth parallax effects
- **ScrollTrigger** - Plugin GSAP untuk scroll-based animations
- **Framer Motion** - Additional animations dan transitions
- **React Hooks** - useRef, useEffect untuk lifecycle management

## 📱 Mobile Responsiveness

Semua komponen parallax sudah dioptimalkan untuk mobile:
- Efek dikurangi pada mobile untuk performa lebih baik
- Touch-friendly untuk MouseParallax
- Smooth scroll bekerja baik di semua device

## 🚀 Performance Tips

1. Gunakan `will-change: transform` untuk elemen parallax
2. Hindari parallax pada elemen dengan `position: fixed`
3. Batasi jumlah elemen parallax yang aktif bersamaan
4. Gunakan `overflow: hidden` pada parent container

## 🎨 Implementasi Saat Ini

Efek parallax telah diterapkan pada:
- ✅ Hero Section
- ✅ About Section
- ✅ Skills Section
- ✅ Projects Section
- ✅ Background Shapes
- ✅ Smooth Scroll Navigation

## 📝 Notes

- Pastikan parent container memiliki `position: relative`
- Untuk background parallax, parent harus memiliki `overflow: hidden`
- Z-index harus diatur dengan benar untuk layering yang tepat


