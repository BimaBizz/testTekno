# Formula Calculator

## Deskripsi
Function untuk mencari formula perhitungan menggunakan operator (+, -, *) yang menggunakan semua angka dari source untuk mencapai target yang diinginkan.

## Constraint
- Operator yang digunakan: +, -, *
- Semua angka wajib digunakan
- Urutan angka bisa berbeda (menggunakan permutasi)

## Algoritma
Menggunakan **Binary Expression Tree with All Structures**:

1. Generate semua permutasi dari array source
2. Untuk setiap permutasi, generate semua struktur pohon ekspresi biner yang mungkin
3. Untuk setiap struktur pohon, coba semua kombinasi operator (+, -, *)
4. Evaluasi setiap ekspresi dan cek jika hasil sama dengan target
5. Konversi pohon menjadi string dengan parentheses yang minimal namun benar

**Catatan tentang Struktur Pohon:**
- Untuk n angka, ada Catalan(n-1) struktur pohon berbeda
- Setiap struktur mewakili cara berbeda untuk mengelompokkan operasi
- Contoh: untuk [a, b, c, d] bisa menjadi (a+b)*(c+d), a+(b*c*d), dll

**Time Complexity:** O(n! × Catalan(n-1) × 3^(n-1)) dimana n = jumlah angka
**Space Complexity:** O(n! × Catalan(n-1)) untuk menyimpan semua ekspresi

## Usage

```javascript
const { findFormula } = require('./src/index');

// Example 1
const result1 = findFormula([1, 4, 5, 6], 16);
console.log(result1); // Output: 1 + 4 + 5 + 6

// Example 2
const result2 = findFormula([1, 4, 5, 6], 18);
console.log(result2); // Output: (1 + 5) * 4 - 6

// Example 3
const result3 = findFormula([1, 4, 5, 6], 50);
console.log(result3); // Output: (4 + 6) * 5 * 1

// Example 4 - Formula dengan multiple perkalian
const result4 = findFormula([10, 4, 5, 2], 50);
console.log(result4); // Output: 10 * 4 + 5 * 2 (atau format lain yang sama)
```

## Testing

Jalankan file test:

```bash
node test.js
```

## Penjelasan Kode

### src/index.js

**findFormula(source, target)**
- Menerima array angka dan target sebagai parameter
- Generate semua permutasi dari source
- Untuk setiap permutasi, cari formula menggunakan `searchFormula()`
- Return formula pertama yang ditemukan

**searchFormula(nums, target)**
- Coba semua struktur pohon ekspresi biner untuk permutasi tertentu
- Evaluasi setiap ekspresi dan cek jika hasil sama dengan target
- Return object berisi ekspresi string dan nilainya

**generateAllExpressions(nums, operators)**
- Recursive function yang generate semua struktur pohon ekspresi
- Base case: jika hanya 1 angka, return leaf node
- Recursive case: split array di setiap posisi, generate left dan right subtree, kombinasikan dengan semua operator

**Expression class**
- Merepresentasikan node dalam binary expression tree
- Memiliki method `toStringExpr()` untuk konversi ke string dengan parentheses minimal
- Memiliki metBinary Expression Tree untuk handle semua kemungkinan parenthesization
- Mendukung formula kompleks seperti `(10 * 4) + (5 * 2)`
- Parentheses ditampilkan secara minimal berdasarkan operator precedencerlu parentheses
- Mengikuti operator precedence dan associativity rules

**evalExpression(expr)**
- Recursive function untuk evaluasi binary expression tree
- Base case: jika leaf node, return nilainya
- Recursive case: evaluasi left dan right subtree, apply operator

### test.js
- Berisi berbagai test cases dengan berbagai target dan source
- Menampilkan formula yang ditemukan beserta verifikasinya
- Mengukur waktu eksekusi untuk setiap test case
- Menampilkan contoh dari soal asli termasuk case dengan multiplication

## Catatan
- Menggunakan `eval()` untuk evaluasi expression (gunakan dengan hati-hati)
- Function mengembalikan formula pertama yang ditemukan
- Jika tidak ada solusi, mengembalikan null
