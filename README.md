# Kişisel CV Sitesi

Bu depo, "Fatih ÇİL" için hazırlanmış tek sayfalık, modern ve duyarlı bir CV web sitesini içerir. Proje; tema değiştirme, cam efekti (glassmorphism), zengin ikon setleri ve kalıcı tema tercihi gibi özellikler sunar.

## Özellikler
- Tema değiştirici (5 farklı palet) ve `localStorage` ile kalıcı tercih
- Duyarlı (responsive) arayüz ve yapışkan (sticky) kenar çubuğu
- Hakkımda, Projeler, İş Deneyimi, Eğitim, Sertifikalar, İlgi Alanları ve Referanslar bölümleri
- Proje kartları üzerinde durum rozetleri ve teknoloji etiketleri
- CDN üzerinden zengin ikon ve font desteği

## Dosya Yapısı
```
/ (proje kökü)
├── index.html     # Sayfa yapısı ve içerik
├── style.css      # Tema değişimi ve tüm stiller
├── script.js      # Tema seçimi ve kalıcı tercih mantığı
├── profile.png    # Profil görseli (kullanılan)
├── profile2.png   # Alternatif profil görseli (kullanılmıyor)
└── README.md      # Bu dosya
```

## Kullanılan Bağımlılıklar (CDN)
- Font Awesome 6 (ikonlar)
- Google Fonts: Poppins
- Devicon (teknoloji ikonları)

Bu bağımlılıklar doğrudan `index.html` içinde CDN ile referans edilir; ek kurulum gerektirmez.

## Çalıştırma
Yerel geliştirme için bir sunucuya ihtiyaç yoktur.
1. Depoyu indirin/klonlayın.
2. `index.html` dosyasını tarayıcıda açın.

İpucu: Canlı yenileme için basit bir HTTP sunucusu kullanabilirsiniz:
```bash
# Python 3
python3 -m http.server 8080
# ardından tarayıcıda http://localhost:8080 açın
```

## Özelleştirme
- Tema paletleri: `style.css` içinde `[data-theme="..."]` bloklarını düzenleyin veya yeni bir blok ekleyin.
- Varsayılan tema: `script.js` veya `index.html` içindeki `savedTheme` varsayılanını güncelleyin.
- İçerik: Bölüm başlıkları ve metinler `index.html` içerisindedir. Gerekli kısımları düzenleyin.
- Görseller: `profile.png` dosyasını kendi fotoğrafınızla değiştirin. Boyut önerisi ~180×180px kare.

## Dağıtım
- Herhangi bir statik barındırma servisine yüklenebilir (GitHub Pages, Netlify, Vercel, vb.).
- GitHub Pages için: Depo ayarlarından Pages'i etkinleştirip kaynak olarak `main` / `root` seçin.

## Erişilebilirlik ve SEO Notları
- Görsellere `alt` metni eklenmiştir.
- Meta viewport etiketi mevcuttur.
- Başlık ve içerik hiyerarşisi semantik olarak düzenlidir.

## Lisans
Bu proje için lisans belirtilmemiştir. Kullanım koşullarını proje sahibinden teyit ediniz.
