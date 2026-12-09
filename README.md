# Website Ulang Tahun (Astro)

1. Taruh foto di `src/photos/` (hapus file `contoh-*.jpg`).
2. Ubah nama, pesan, caption di `src/config.ts`.
3. Cek lokal: `npm install && npm run dev`
4. Build: `npm run build` (hasil di folder `dist/`)

Deploy Cloudflare Pages:
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`
