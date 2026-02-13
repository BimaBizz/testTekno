/**
 * Mencari angka yang hilang dari dalam array
 * @param {number[]} arr - Array berisi angka dari urutan beruntun (posisi elemen boleh acak)
 * @returns {number[]} - Array berisi angka-angka yang hilang dari urutan
 */
function findMissingNumber(arr) {
  // Cari nilai minimum dan maksimum
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  // Buat Set untuk lookup cepat
  const numSet = new Set(arr);

  // Cari semua angka yang hilang
  const missing = [];
  for (let i = min; i <= max; i++) {
    if (!numSet.has(i)) {
      missing.push(i);
    }
  }

  // Return array angka yang hilang, atau angka tunggal jika cuma satu
  return missing.length === 1 ? missing[0] : missing;
}

module.exports = findMissingNumber;
