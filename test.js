// JavaScript translation of problem1.algo and problem2.algo, to test them.
// Run with :  node test.js

// ===================== Problem 1 =====================
function sumOfDistinct(set1, set2) {
  let sum = 0;

  for (let i = 0; i < set1.length; i++) {
    let present = false;
    let j = 0;
    while (j < set2.length && !present) {
      if (set1[i] === set2[j]) present = true;
      j++;
    }
    if (!present) sum += set1[i];
  }

  for (let i = 0; i < set2.length; i++) {
    let present = false;
    let j = 0;
    while (j < set1.length && !present) {
      if (set2[i] === set1[j]) present = true;
      j++;
    }
    if (!present) sum += set2[i];
  }

  return sum;
}

console.log("Problem 1 :", sumOfDistinct([3, 1, 7, 9], [2, 4, 1, 9, 3])); // 13

// ===================== Problem 2 =====================
// Q1 - "procedure" : JS has no VAR parameters, so ps is an object
// (objects are passed by reference, like VAR ps in the algorithm)
function dot_product(v1, v2, n, ps) {
  ps.value = 0;
  for (let i = 0; i < n; i++) {
    ps.value += v1[i] * v2[i];
  }
}

// Q3 - function : returns the dot product
function dot_product_f(v1, v2, n) {
  let ps = 0;
  for (let i = 0; i < n; i++) {
    ps += v1[i] * v2[i];
  }
  return ps;
}

// Q2 - n pairs of vectors (outer loop) ; dot product loop inside (nested)
const pairs = [
  [[1, 0], [0, 1]],             // orthogonal
  [[1, 2, 3], [4, 5, 6]],       // 32 -> not orthogonal
  [[2, -1, 3], [1, 2, 0]],      // 0  -> orthogonal
  [[1.5, 2], [-4, 3]],          // 0  -> orthogonal
];

for (let k = 0; k < pairs.length; k++) {
  const [v1, v2] = pairs[k];
  const ps = { value: 0 };
  dot_product(v1, v2, v1.length, ps);
  const withFunction = dot_product_f(v1, v2, v1.length);

  console.log(
    `Pair ${k + 1} : ps = ${ps.value} ->`,
    ps.value === 0 ? "ORTHOGONAL" : "NOT orthogonal",
    `(function gives ${withFunction})`
  );
}
