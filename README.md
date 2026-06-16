# 🌸 Flower Kiro App - dengan Neon Database

Aplikasi pesan romantis dengan autentikasi menggunakan Neon PostgreSQL Database.

**Available in 2 versions:**
- 📄 **HTML Version** (`index.html`) - Simple, ready to use
- 🚀 **Astro Version** (`index.astro`) - Modern, optimized, component-based

[See Astro Setup Guide](ASTRO-SETUP.md)

## 📋 Prerequisites

- Node.js (versi 14 atau lebih baru)
- Akun Neon Database (gratis di https://neon.tech)

## 🚀 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Neon Database

1. Buat akun di https://neon.tech (gratis)
2. Buat project baru
3. Copy connection string dari dashboard Neon
4. Connection string format:
   ```
   postgresql://username:password@ep-xxxxx.region.aws.neon.tech/neondb?sslmode=require
   ```

### 3. Configuration

1. Copy file `.env.example` menjadi `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edit file `.env` dan masukkan connection string Neon:
   ```env
   DATABASE_URL=postgresql://your-connection-string-here
   PORT=3000
   SESSION_SECRET=your-secret-key
   ```

### 4. Run Server

```bash
npm start
```

Atau untuk development dengan auto-reload:
```bash
npm run dev
```

Server akan berjalan di: http://localhost:3000

## 📊 Database Schema

Aplikasi akan otomatis membuat tabel `users`:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔑 Default Login

**Username:** `login123`  
**Password:** `123456`

User default ini akan otomatis dibuat saat server pertama kali dijalankan.

## 📡 API Endpoints

### POST /api/login
Login dengan username dan password

**Request Body:**
```json
{
  "username": "login123",
  "password": "123456"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "user": {
    "id": 1,
    "username": "login123"
  }
}
```

**Response (Failed):**
```json
{
  "success": false,
  "message": "Username atau password salah"
}
```

### POST /api/register
Daftarkan user baru (optional)

**Request Body:**
```json
{
  "username": "newuser",
  "password": "password123"
}
```

### GET /api/health
Check status server dan database

## 🔒 Security Features

✅ Password di-hash menggunakan bcrypt  
✅ SSL connection ke Neon Database  
✅ Input validation  
✅ CORS enabled untuk security  
✅ SQL injection protection dengan parameterized queries

## 📱 Usage

1. Jalankan server: `npm start`
2. Buka browser: http://localhost:3000
3. Login dengan credentials:
   - Username: `login123`
   - Password: `123456`
4. Nikmati pesan romantis! 💕

## 🛠️ Tech Stack

- **Frontend:** HTML, TailwindCSS, JavaScript
- **Backend:** Node.js, Express
- **Database:** Neon PostgreSQL
- **Security:** bcrypt untuk password hashing

## 📝 Notes

- Data login sekarang tersimpan di Neon Database (cloud PostgreSQL)
- Password di-encrypt dengan bcrypt
- Session management menggunakan browser sessionStorage
- Aplikasi responsive untuk mobile dan desktop

## 🌐 Deploy ke Production

Untuk deploy ke production (Vercel, Netlify, Railway, etc.):

1. Push code ke GitHub
2. Connect repository ke hosting platform
3. Set environment variables (DATABASE_URL, SESSION_SECRET)
4. Deploy!

## 🐛 Troubleshooting

**Error: Cannot connect to database**
- Pastikan DATABASE_URL di .env sudah benar
- Check koneksi internet
- Verify Neon project masih aktif

**Error: EADDRINUSE**
- Port 3000 sudah digunakan
- Ubah PORT di .env atau stop aplikasi lain yang menggunakan port 3000

## 💡 Tips

- Jangan commit file `.env` ke git (sudah ada di .gitignore)
- Gunakan `npm run dev` untuk development
- Check logs di console untuk debugging

## 📧 Support

Jika ada pertanyaan atau issue, silakan buat issue di repository ini.

---

Made with ❤️ and 🌸
