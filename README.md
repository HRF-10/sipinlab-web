# SIPINLAB Web

SIPINLAB merupakan aplikasi berbasis web untuk mendukung pengelolaan laboratorium, termasuk pengelolaan data pengguna dan perangkat.

## Demo

- **Aplikasi:** https://sipinlab-web-phi.vercel.app/
- **API:** https://sipinlab-api.onrender.com/api (pengujian infinityfree https://sipinlab-api.wuaze.com/)

### Akun Uji

| Keterangan | Informasi |
|---|---|
| Email | admin@sipinlab.test |
| Password | password |

## Teknologi

- Vue 3
- Vite
- JavaScript
- Axios

## Persyaratan

Pastikan perangkat sudah memiliki:
- Node.js
- npm
- Git

## Cara Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/HRF-10/sipinlab-web.git
```

Masuk ke direktori proyek:

```bash
cd sipinlab-web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment

Buat file `.env` pada direktori utama proyek, kemudian tambahkan:

```env
VITE_API_URL=https://sipinlab-api.onrender.com/api
```

### 4. Jalankan Mode Development

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite pada terminal, biasanya:

```text
http://localhost:5173
```

### 5. Build untuk Production

```bash
npm run build
```

Hasil build akan tersimpan di direktori `dist`.

### 6. Preview Hasil Build

```bash
npm run preview
```

## Konfigurasi Vite

Informasi lebih lanjut mengenai konfigurasi Vite dapat dilihat pada [Vite Configuration Reference](https://vite.dev/config/).