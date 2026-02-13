# Registration Form (Tailwind CSS)

## Installasi

1. Pastikan Node.js sudah terpasang.
2. Install dependency:

```bash
npm install
```

3. Jalankan build Tailwind (watch mode):

```bash
npx tailwindcss -i ./src/input.css -o ./src/output.css --watch
```

4. Buka halaman:
- Buka [index.html](index.html) di browser.

## Penjelasan Kode

### Struktur File
- [index.html](index.html) berisi struktur halaman dan markup form.
- [index.js](index.js) berisi validasi form dan pesan sukses.
- [src/input.css](src/input.css) berisi custom class Tailwind dengan `@layer components`.
- [src/output.css](src/output.css) adalah hasil build Tailwind (auto-generated).

### HTML (Form)
Di [index.html](index.html), form terdiri dari:
- Input nama lengkap, email, password, dan konfirmasi password.
- Placeholder dan label berbahasa Inggris.
- Elemen error (tiap field) dan elemen pesan sukses di bawah form.
- Gambar di sisi kanan menggunakan class `image-panel` dan `image-cover`.

### CSS (Tailwind Custom Classes)
Di [src/input.css](src/input.css), class custom disusun agar HTML lebih clean:
- `.page`, `.content-card`, `.card` untuk layout utama.
- `.form-title`, `.form-subtitle`, `.form-label`, `.form-input` untuk tampilan form.
- `.form-error` untuk teks error.
- `.btn-primary` untuk tombol submit.
- `.image-panel`, `.image-cover` untuk gambar.

### JavaScript (Validasi)
Di [index.js](index.js), validasi yang diterapkan:
- Email harus valid menggunakan regex.
- Password minimal 8 karakter.
- Password dan konfirmasi harus sama.
- Jika valid, tampilkan pesan "Registration Successful" di bawah form.
