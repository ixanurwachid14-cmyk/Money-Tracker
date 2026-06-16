# 🚀 Flower Kiro - Versi Astro.js

File `index.astro` adalah versi Astro.js dari aplikasi Flower Kiro dengan semua fitur yang sama.

## 📋 Setup Astro Project (Opsional)

Jika Anda ingin menjalankan sebagai project Astro lengkap:

### 1. Create Astro Project

```bash
npm create astro@latest flower-kiro-astro
```

Pilih:
- Template: `Empty`
- Install dependencies: `Yes`
- TypeScript: `Yes` (strict)

### 2. Copy Files

Copy file-file berikut ke project Astro:

```bash
# Copy file Astro
copy index.astro flower-kiro-astro/src/pages/index.astro

# Copy backend files
copy server.js flower-kiro-astro/server.js
copy .env flower-kiro-astro/.env
copy .env.example flower-kiro-astro/.env.example
```

### 3. Update package.json

Tambahkan dependencies untuk backend di `package.json`:

```json
{
  "dependencies": {
    "astro": "^4.0.0",
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "pg": "^8.11.3",
    "dotenv": "^16.3.1",
    "bcrypt": "^5.1.1"
  }
}
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Backend & Frontend

**Terminal 1 - Backend:**
```bash
node server.js
```

**Terminal 2 - Astro Dev Server:**
```bash
npm run dev
```

## 🎯 Keuntungan Versi Astro

✅ **Zero JavaScript by Default** - Super cepat!
✅ **Component-Based** - Mudah di-maintain
✅ **Scoped Styles** - CSS tidak konflik
✅ **TypeScript Support** - Type-safe
✅ **Better SEO** - Static site generation
✅ **Smaller Bundle Size** - Hanya load JS yang diperlukan

## 📁 Struktur File Astro

```
flower-kiro-astro/
├── src/
│   └── pages/
│       └── index.astro     # Main page
├── server.js               # Backend API
├── .env                    # Environment variables
├── package.json
└── astro.config.mjs
```

## 🔧 Perbedaan HTML vs Astro

### HTML Version:
- Single file (index.html)
- Inline styles dan scripts
- CDN untuk TailwindCSS

### Astro Version:
- Component-based
- Scoped styles dengan `<style is:global>`
- Script dengan TypeScript support
- Better performance dengan SSG

## 🚀 Build untuk Production

```bash
npm run build
```

Output akan ada di folder `dist/` dan siap di-deploy ke:
- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

## 💡 Tips

1. **Keep Both Versions**: HTML untuk quick preview, Astro untuk production
2. **Use Astro Components**: Break down ke smaller components
3. **Leverage SSG**: Pre-render pages untuk performance
4. **Environment Variables**: Gunakan `import.meta.env` di Astro

## 📝 Notes

- File `index.astro` standalone bisa langsung digunakan tanpa setup Astro project
- Semua fitur (login, animations, effects) tetap sama
- Backend server.js tetap sama untuk kedua versi
- Database connection ke Neon tetap sama

---

Made with ❤️ and 🌸
