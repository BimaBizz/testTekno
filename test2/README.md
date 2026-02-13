# User API (Node.js + Express + MySQL)

## Installasi

1. Masuk ke folder `test2`:

```bash
cd test2
```

2. Install dependency:

```bash
npm install
```

3. Siapkan database MySQL:

Jalankan file schema SQL:

```bash
mysql -u root -p < database/schema.sql
```

Atau buat manual dengan query:

```sql
CREATE DATABASE IF NOT EXISTS test2db;
USE test2db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);
```

4. Siapkan environment variable:

Buat file `.env` berdasarkan contoh:

```bash
cp .env.example .env
```

Sesuaikan konfigurasi MySQL di file `.env` (host, user, password, database).

5. Jalankan server:

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`.

## Endpoints

### POST /users
Menambahkan pengguna baru.

- **Body (JSON):**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

- **Validasi:**
  - Content-Type harus `application/json`
  - Email harus unik

### GET /users
Mengambil daftar seluruh pengguna.

### GET /users/:id
Mengambil data pengguna berdasarkan ID.

### DELETE /users/:id
Menghapus pengguna berdasarkan ID.

## Catatan
- Password disimpan apa adanya (belum di-hash). Untuk produksi, gunakan hashing seperti bcrypt.
