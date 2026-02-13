const findMissingNumber = require('./findMissingNumber');

// Test cases - bisa ada satu atau lebih angka yang hilang
const testCases = [
  {
    input: [3, 0, 2, 4],
    description: "Single missing number in middle"
  },
  {
    input: [3106, 3102, 3104, 3105, 3107],
    description: "Large numbers sequence"
  },
  {
    input: [1, 2, 3, 4, 6, 7, 8],
    description: "Single missing number in larger sequence"
  },
  {
    input: [10, 11, 13, 14, 15],
    description: "Sequence not starting from 0"
  },
  {
    input: [100, 102],
    description: "Single missing between two numbers"
  },
  {
    input: [-2, -1, 0, 2, 3],
    description: "Negative numbers included"
  },
  {
    input: [50, 52, 51, 54, 55],
    description: "Unordered array with missing number"
  },
  {
    input: [3, 0, 2, 4, 6],
    description: "Multiple missing numbers (1 and 5)"
  },
  {
    input: [10, 15, 12],
    description: "Multiple missing numbers in unordered array"
  },
  {
    input: [1, 5, 3],
    description: "Two missing numbers (2 and 4)"
  }
];

console.log("=== Testing findMissingNumber Function ===\n");

// Jalankan setiap test case
testCases.forEach((testCase, index) => {
  const result = findMissingNumber(testCase.input);
  const resultStr = Array.isArray(result) ? `[${result.join(', ')}]` : result;
  
  console.log(`Test ${index + 1}: ${testCase.description}`);
  console.log(`  Input: [${testCase.input.join(', ')}]`);
  console.log(`  Missing Number(s): ${resultStr}\n`);
});

console.log("=== Examples from Problem ===");
console.log("Input: [3, 0, 2, 4]");
console.log(`Output: ${findMissingNumber([3, 0, 2, 4])}\n`);

console.log("Input: [3106, 3102, 3104, 3105, 3107]");
console.log(`Output: ${findMissingNumber([3106, 3102, 3104, 3105, 3107])}\n`);

console.log("Input: [3, 0, 2, 4, 6]");
const result = findMissingNumber([3, 0, 2, 4, 6]);
console.log(`Output: ${Array.isArray(result) ? `[${result.join(', ')}]` : result}`);
