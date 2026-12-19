# Life Dashboard — Aplikasi Pengatur Jadwal (To-Do List) & Fokus

Aplikasi **Pengatur Jadwal (To-Do List)** full-stack bergaya **Neo-Brutalist** yang terintegrasi dengan **Pomodoro Focus Timer** untuk membantu mengelola agenda harian, prioritas, dan sesi kerja fokus. Dibangun untuk memenuhi **Studi Kasus II — Website Development Assignment GDGoC UNSRI**.

---

## ✨ Fitur Utama

### 1. Operasi CRUD Penuh (Pengatur Jadwal / To-Do List)
- **Create (Tambah Jadwal):** Menambahkan jadwal/tugas baru lengkap dengan judul, kategori (*Kuliah*, *Organisasi*, *Proyek*, *Pribadi*), tanggal & waktu tenggat, penanda prioritas (*Urgent*), serta catatan tambahan.
- **Read (Tampilkan, Cari & Filter):** Menampilkan daftar jadwal dengan indikator progres penyelesaian, deteksi jadwal terlambat (*overdue*), pencarian kata kunci, filter status (*Semua*, *Aktif*, *Selesai*), filter kategori, dan pengurutan (*Terbaru*, *Jadwal Terdekat*, *Prioritas Utama*).
- **Update (Edit Penuh & Aksi Cepat):**
  - Mengubah seluruh detail jadwal melalui **Modal Edit Jadwal**.
  - Menandai jadwal sebagai **Selesai / Belum Selesai** sekali klik.
  - Mengubah status **Prioritas (Urgent)** langsung dari kartu jadwal.
- **Delete (Hapus Jadwal):** Menghapus jadwal satu per satu maupun membersihkan seluruh jadwal yang telah selesai (*Bersihkan Selesai*).

### 2. Arsitektur Penyimpanan Ganda (Full-Stack REST API + Fallback Lokal)
- **Backend Express.js REST API (Utama):** Menyimpan data jadwal secara persisten ke `server/data/tasks.json` melalui antrean tulis aman (*serialized write queue*) dan validasi payload terpusat.
- **Automatic `localStorage` Fallback:** Apabila frontend di-deploy secara statis (misalnya ke Vercel/Netlify tanpa menjalankan proses Node.js terpisah), *service layer* otomatis beralih ke `localStorage` sehingga seluruh fungsi CRUD tetap berjalan tanpa error.

### 3. Desain Neo-Brutalist Responsif & Pomodoro Timer
- Responsif di layar **Desktop** maupun **Mobile** (dilengkapi *bottom navigation bar* khusus perangkat seluler).
- Terintegrasi dengan **Pomodoro Focus Timer** yang otomatis menampilkan target jadwal prioritas aktif saat ini.
- Memanfaatkan ekosistem desain Google: **Google Fonts (`Outfit` & `Inter`)**, **Google Material Symbols Outlined**, dan palet token warna Material 3 bergaya Neo-Brutalist.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4
- **Backend:** Node.js, Express.js 5, CORS
- **Penyimpanan Data:** File JSON Persisten (`server/data/tasks.json`) & Web `localStorage`

---

## 📁 Struktur Proyek

```text
tugas-pert3-Zaki/
├── public/                     # Aset publik & ikon SVG
├── server/                     # Backend REST API (Node.js + Express)
│   ├── controllers/            # Handler request & response HTTP
│   ├── data/                   # Penyimpanan persisten tasks.json
│   ├── middleware/             # 404 & centralized error handler
│   ├── repositories/           # Operasi baca/tulis data jadwal
│   ├── routes/                 # Definisi endpoint /api/tasks
│   ├── utils/                  # Validasi & sanitasi input jadwal
│   └── index.js                # Entry point server Express
├── src/                        # Frontend Aplikasi (React + Tailwind CSS)
│   ├── components/             # Komponen UI modular (TodoList, TaskItem, TaskEditModal, dll.)
│   ├── constants/              # Konstanta kategori, filter, & seed data
│   ├── hooks/                  # Custom hooks (useTasks, useLocalStorage)
│   ├── services/               # Service komunikasi REST API & fallback localStorage
│   ├── utils/                  # Utilitas format tanggal & waktu Bahasa Indonesia
│   ├── App.jsx                 # Komponen utama aplikasi
│   ├── index.css               # Konfigurasi gaya & utilitas Neo-Brutalist
│   └── main.jsx                # Entry point React
├── .env.example                # Contoh konfigurasi environment variable
├── package.json                # Daftar dependensi & skrip npm
└── vite.config.js              # Konfigurasi Vite & dev proxy /api
```

---

## 🔌 Dokumentasi REST API

Base URL (Development): `http://localhost:3001/api`

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Mengecek status kesehatan server API |
| `GET` | `/api/tasks` | Mengambil semua jadwal (mendukung query `status`, `category`, `urgent`, `search`) |
| `GET` | `/api/tasks/:id` | Mengambil detail satu jadwal berdasarkan `id` |
| `POST` | `/api/tasks` | Menambahkan jadwal baru (`title` wajib diisi) |
| `PUT` / `PATCH` | `/api/tasks/:id` | Memperbarui informasi atau status jadwal |
| `DELETE` | `/api/tasks/:id` | Menghapus satu jadwal berdasarkan `id` |
| `DELETE` | `/api/tasks/completed` | Menghapus seluruh jadwal yang sudah berstatus selesai |

---

## 🚀 Cara Menjalankan Proyek

### 1. Prasyarat
Pastikan **Node.js** (versi 18 atau lebih baru) dan **npm** sudah terpasang di perangkat Anda.

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment Variable
Salin file `.env.example` menjadi `.env` (jika belum ada):
```env
PORT=3001
VITE_API_BASE_URL=/api
```

### 4. Menjalankan Aplikasi (Full-Stack: Backend + Frontend)
Jalankan perintah berikut untuk menyalakan **Server Express API** (`http://localhost:3001`) sekaligus **Frontend Vite** (`http://localhost:5173`) secara bersamaan:
```bash
npm run dev
```

*(Opsional)* Menjalankan secara terpisah:
- Hanya Backend API: `npm run dev:server`
- Hanya Frontend Vite: `npm run dev:client`

### 5. Build untuk Produksi
```bash
npm run build
npm run preview
```
