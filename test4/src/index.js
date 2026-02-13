/**
 * Mencari formula perhitungan untuk mencapai target
 * @param {number[]} source - Array angka yang akan digunakan
 * @param {number} target - Target hasil yang ingin dicapai
 * @returns {string|null} - Formula yang menghasilkan target, atau null jika tidak ditemukan
 */
function findFormula(source, target) {
  const permutations = generatePermutations(source);

  for (const perm of permutations) {
    const result = searchFormula(perm, target);
    if (result) {
      return result.expr;
    }
  }

  return null;
}

/**
 * Cari formula dalam suatu permutasi dengan mencoba semua struktur pohon
 * @param {number[]} nums - Permutasi angka
 * @param {number} target - Target hasil
 * @returns {object|null} - Object dengan expr dan value, atau null
 */
function searchFormula(nums, target) {
  const operators = ['+', '-', '*'];

  // Coba semua struktur pohon ekspresi
  const allExpressions = generateAllExpressions(nums, operators);

  for (const expr of allExpressions) {
    try {
      const result = evalExpression(expr);
      if (result === target) {
        return { expr: expr.toStringExpr(), value: result };
      }
    } catch (e) {
      // Abaikan error
    }
  }

  return null;
}

/**
 * Generate semua ekspresi dengan semua struktur pohon dan operator
 * @param {number[]} nums - Array angka
 * @param {string[]} operators - Array operator
 * @returns {Expression[]} - Array semua ekspresi
 */
function generateAllExpressions(nums, operators) {
  if (nums.length === 1) {
    return [new Expression(nums[0])];
  }

  const results = [];

  // Coba split di setiap posisi
  for (let i = 1; i < nums.length; i++) {
    const leftNums = nums.slice(0, i);
    const rightNums = nums.slice(i);

    const leftExprs = generateAllExpressions(leftNums, operators);
    const rightExprs = generateAllExpressions(rightNums, operators);

    // Kombinasikan dengan semua operator
    for (const leftExpr of leftExprs) {
      for (const rightExpr of rightExprs) {
        for (const op of operators) {
          results.push(new Expression(null, op, leftExpr, rightExpr));
        }
      }
    }
  }

  return results;
}

/**
 * Class untuk merepresentasikan ekspresi
 */
class Expression {
  constructor(value = null, operator = null, left = null, right = null) {
    this.value = value;
    this.operator = operator;
    this.left = left;
    this.right = right;
  }

  toStringExpr() {
    if (this.value !== null) {
      return String(this.value);
    }

    const leftStr = this.left.toStringExpr();
    const rightStr = this.right.toStringExpr();

    const leftNeedsParen = this.left.operator && this.needsParenthesis(this.left.operator, this.operator, 'left');
    const rightNeedsParen = this.right.operator && this.needsParenthesis(this.right.operator, this.operator, 'right');

    const left = leftNeedsParen ? `(${leftStr})` : leftStr;
    const right = rightNeedsParen ? `(${rightStr})` : rightStr;

    return `${left} ${this.operator} ${right}`;
  }

  needsParenthesis(childOp, parentOp, side) {
    const precedence = { '+': 1, '-': 1, '*': 2 };
    const childPrec = precedence[childOp];
    const parentPrec = precedence[parentOp];

    if (childPrec < parentPrec) {
      return true;
    }

    // Right associativity untuk - dan *
    if (childPrec === parentPrec && side === 'right' && (parentOp === '-' || parentOp === '*')) {
      return true;
    }

    return false;
  }
}

/**
 * Evaluasi ekspresi
 * @param {Expression} expr - Ekspresi yang akan dievaluasi
 * @returns {number} - Hasil evaluasi
 */
function evalExpression(expr) {
  if (expr.value !== null) {
    return expr.value;
  }

  const left = evalExpression(expr.left);
  const right = evalExpression(expr.right);

  switch (expr.operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    default:
      throw new Error(`Unknown operator: ${expr.operator}`);
  }
}

/**
 * Generate semua permutasi dari array
 * @param {number[]} arr - Array yang akan dipermutasi
 * @returns {number[][]} - Array berisi semua permutasi
 */
function generatePermutations(arr) {
  if (arr.length <= 1) return [arr];

  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
    const remainingPerms = generatePermutations(remaining);

    for (const perm of remainingPerms) {
      result.push([current, ...perm]);
    }
  }

  return result;
}

module.exports = { findFormula, generatePermutations };
