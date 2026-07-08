# 🎨 Web Display Builder

Aplikasi web display yang terlengkap dengan kemampuan kustomisasi foto/video dari penyimpanan internal atau YouTube.

## ✨ Fitur Utama

- 📸 **Upload Media** - Upload foto dan video dari storage internal
- 🎬 **YouTube Integration** - Embed video dari link YouTube
- 🎯 **Drag & Drop Layout** - Atur tata letak widget dengan mudah
- 🎨 **Widget Customization** - Kustomisasi warna, ukuran, dan properti widget
- 💾 **Save Configurations** - Simpan konfigurasi layout Anda
- 📱 **Responsive Design** - Tampilan responsif di semua device
- 🌓 **Dark Mode** - Mode gelap untuk kenyamanan mata
- ⚡ **Real-time Preview** - Lihat perubahan secara real-time

## 🛠️ Tech Stack

- React 18+ dengan TypeScript
- Tailwind CSS untuk styling
- React Grid Layout untuk drag-drop
- React Player untuk media playback
- Redux Toolkit untuk state management
- Vite sebagai build tool

## 📦 Instalasi

```bash
# Clone repository
git clone https://github.com/ILMI-14/web-display-builder.git

# Install dependencies
cd web-display-builder
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## 📁 Struktur Project

```
src/
├── components/          # Komponen React
│   ├── TopBar/         # Top navigation
│   ├── Sidebar/        # Sidebar utama
│   ├── Canvas/         # Area canvas utama
│   ├── Widget/         # Widget components
│   └── PropertyPanel/   # Panel properti
├── store/              # Redux state management
├── hooks/              # Custom React hooks
├── types/              # TypeScript types
├── utils/              # Utility functions
├── App.tsx             # Main app component
├── index.css           # Global styles
└── main.tsx            # Entry point
```

## 🚀 Penggunaan Dasar

1. **Tambah Widget** - Klik tombol widget di sidebar
2. **Upload Media** - Pilih file atau paste link YouTube
3. **Drag & Resize** - Geser dan ubah ukuran widget di canvas
4. **Kustomisasi** - Edit properti widget di panel kanan
5. **Save Layout** - Simpan konfigurasi Anda

## 📦 Fitur Widget

- **Image Widget** - Menampilkan foto dengan efek filter
- **Video Widget** - Video dari file atau YouTube
- **Text Widget** - Teks dengan styling lengkap
- **Gallery Widget** - Galeri foto dengan auto-play
- **Carousel Widget** - Carousel media
- **Shape Widget** - Bentuk geometric
- **Button Widget** - Tombol interaktif

## 🤝 Kontribusi

Contribusi welcome! Silakan buat pull request.

## 📄 License

MIT License
