# Find Missing Number

## Deskripsi
Function untuk mencari nomor yang hilang dari dalam array yang berisi angka-angka berurutan. Program akan otomatis mendeteksi dan mengembalikan angka yang hilang dalam urutan.

## Constraint
- Nomor dalam input array pasti berurutan (sequential)
- Input array bisa sampai ribuan elemen
- Tidak selalu dimulai dari nol
- Posisi elemen dalam array boleh acak (tidak harus terurut)

## Algoritma
Menggunakan **Set untuk lookup cepat**:

1. Cari nilai minimum dan maximum dari array
2. Buat Set dari array untuk pengecekan cepat O(1)
3. Loop dari min sampai max, cek angka mana yang tidak ada di Set
4. Kumpulkan semua angka yang hilang ke dalam array
5. Return angka tunggal jika hanya satu yang hilang, atau array jika lebih dari satu

**Time Complexity:** O(n + m) dimana n = ukuran array, m = range (max - min)  
**Space Complexity:** O(n) untuk Set

## Usage

```javascript
const findMissingNumber = require('./findMissingNumber');

// Example 1
const result1 = findMissingNumber([3, 0, 2, 4]);
console.log(result1); // Output: 1

// Example 2
const result2 = findMissingNumber([3106, 3102, 3104, 3105, 3107]);
console.log(result2); // Output: 3103

// Example 3 - Multiple missing numbers
const result3 = findMissingNumber([3, 0, 2, 4, 6]);
console.log(result3); // Output: [1, 5]
```

## Testing

Jalankan file test untuk melihat berbagai contoh:

```bash
node test.js
```

Output akan menampilkan angka yang hilang dari setiap test case yang diberikan.

## Penjelasan Kode
mbuat Set dari array untuk lookup cepat
- Loop dari min ke max untuk mencari angka yang tidak ada di Set
- Mengembalikan angka tunggal jika hanya satu yang hilang, atau array jika lebih dari satu

### test.js
- Berisi berbagai test cases dengan satu atau lebih angka hilang
- Menguji berbagai skenario: angka kecil, angka besar, angka negatif, array tidak terurut
- Menampilkan hasil secara detail untuk setiap test case
- Menampilkan contoh dari soal asli dan kasus dengan multiple missing numbers
- Berisi berbagai test cases dengan array yang memiliki angka hilang
- Menguji berbagai skenario: angka kecil, angka besar, angka negatif, array tidak terurut
- Menampilkan hasil secara detail untuk setiap test case
- Menampilkan contoh dari soal asli
