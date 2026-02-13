const { findFormula } = require('./src/index');

// Test cases
const testCases = [
  {
    source: [1, 4, 5, 6],
    target: 16,
    description: "Target 16 dari [1, 4, 5, 6]"
  },
  {
    source: [1, 4, 5, 6],
    target: 18,
    description: "Target 18 dari [1, 4, 5, 6]"
  },
  {
    source: [1, 4, 5, 6],
    target: 50,
    description: "Target 50 dari [1, 4, 5, 6]"
  },
  {
    source: [2, 3, 4],
    target: 14,
    description: "Target 14 dari [2, 3, 4]"
  },
  {
    source: [2, 3, 5],
    target: 25,
    description: "Target 25 dari [2, 3, 5]"
  },
  {
    source: [1, 2, 3, 4],
    target: 24,
    description: "Target 24 dari [1, 2, 3, 4]"
  },
  {
    source: [1, 4, 5, 6],
    target: 50,
    description: "Target 50 dari [1, 4, 5, 6] - Multiple multiplication"
  }
];

console.log("=== Formula Calculator Test ===\n");

// Jalankan setiap test case
testCases.forEach((testCase, index) => {
  const result = findFormula(testCase.source, testCase.target);

  console.log(`Test ${index + 1}: ${testCase.description}`);
  console.log(`  Source: [${testCase.source.join(', ')}]`);
  console.log(`  Target: ${testCase.target}`);
  console.log(`  Formula: ${result || "Tidak ada solusi"}`);

  // Verify result
  if (result) {
    try {
      const verify = eval(result);
      console.log(`  Verification: ${verify === testCase.target ? '✓ Correct' : '✗ Wrong'}`);
    } catch (e) {
      console.log(`  Verification: ✗ Error`);
    }
  }
  console.log();
});

console.log("=== Examples from Problem ===");
console.log("Input: Source: [1, 4, 5, 6], Target: 16");
console.log(`Output: ${findFormula([1, 4, 5, 6], 16)}\n`);

console.log("Input: Source: [1, 4, 5, 6], Target: 18");
console.log(`Output: ${findFormula([1, 4, 5, 6], 18)}\n`);

console.log("Input: Source: [1, 4, 5, 6], Target: 50");
console.log(`Output: ${findFormula([1, 4, 5, 6], 50)}`);