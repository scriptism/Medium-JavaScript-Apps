// ----Leap Year Check----
function checkLeapYear(year) {
  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
    return "Leap";
  }
  return "Noleap";
}
console.log(`Leap Year Tests: 2000 is ${checkLeapYear(2000)} year`);
console.log(`Leap Year Tests: 2001 is ${checkLeapYear(2001)} year`);
console.log(`Leap Year Tests: 2004 is ${checkLeapYear(2004)} year`);

// ----Armstrong Number Check----
// An n-digit number that is equal to the sum of the nth powers of its digits.
// e.g., 153 = 1^3 + 5^3 + 3^3
// e.g., 9474 = 9^4 + 4^4 + 7^4 + 4^4
function isArmstrong(num) {
  if (num < 0) return "Not Armstrong";

  const digits = [...String(num)];
  const len = digits.length; // power to use

  const sum = digits.reduce((acc, d) => acc + Math.pow(Number(d), len), 0);
  // array.reduce(callback, initialValue)
  return sum === num ? "Armstrong" : "Not Armstrong";
}

console.log(isArmstrong(153));
console.log(isArmstrong(9474));
console.log(isArmstrong(123));
console.log(isArmstrong(0));

// ----Happy Number Check----
// A happy number is defined by the following process:
// Starting with any positive integer, replace the number by the sum of the squares of its digits,
// and repeat the process until the number equals 1 (where it will stay),
// or it loops endlessly in a cycle that does not include 1.
function isHappy(n) {
  if (n < 0) return "Not Happy";

  const seen = new Set();

  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    n = [...String(n)].reduce((sum, d) => sum + d * d, 0);
    // d is a string, so d*d does type coercion to number
  }

  return n === 1;
}
console.log(isHappy(19)); // true
console.log(isHappy(2)); // false
console.log(isHappy(7));
console.log(isHappy(20));

// ----Threes Excuse----
function threesExcuse(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 || String(i).includes("3")) {
      out.push("Excuse");
    } else {
      out.push(i);
    }
  }
  return out.join(" ");
}

console.log(threesExcuse(19));
console.log(threesExcuse(7));

// ---- Count Even and Odd Digits ----
function countEvenOddDigits1(numStr) {
  let evenCount = 0;
  let oddCount = 0;

  for (let i = 0; i < numStr.length; i++) {
    if (Number(numStr[i]) % 2 === 0) evenCount++;
    else oddCount++;
  }

  return `Even: ${evenCount}, Odd: ${oddCount}`;
}

console.log(countEvenOddDigits1("123456")); // "Even: 3, Odd: 3"

// ---- Using Array.prototype.reduce ----
function countEvenOddDigits(numStr) {
  return [...numStr].reduce(
    (acc, ch) => {
      Number(ch) % 2 === 0 ? acc[0]++ : acc[1]++;
      return acc;
    },
    [0, 0] // [even, odd]
  );
}

console.log(countEvenOddDigits("123456"));

function isSameParity(arr) {
  if (arr.length === 0) return true;
  const firstParity = arr[0] % 2;
  return arr.every((num) => num % 2 === firstParity);
}
// ---- Same Parity Check ----???
function isSameParity2(arr) {
  return arr.every((num) => num % 2 === 0);
  // Array.prototype.every
  // It returns true only if the callback returns a truthy value for every single element
}
console.log(isSameParity2([2, 4, 6]));

// ---- Prime Numbers in Range ----
function findPrimesInRange(start, end) {
  const primes = [];

  for (let num = Math.max(2, start); num <= end; num++) {
    let isPrime = true;

    // ------check divisibility up to √num-----
    for (let i = 2; i * i <= num; i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) primes.push(num);
  }

  return primes;
}

console.log(findPrimesInRange(10000, 10050));

// ---- PIN Validation ----
function validatePin(pin) {
  return (pin.length === 4 || pin.length === 6) && /^\d+$/.test(pin);
  // return (pin.length === 4 || pin.length === 6) && /^[0-9]+$/.test(pin);
}
console.log(validatePin("1234"));
console.log(validatePin("12345"));
console.log(validatePin("a234"));

// ---- Composite Number Check ----
function checkComposite(num) {
  if (num <= 3) return "Not Composite"; // 0,1,2,3 are not composite
  for (let i = 2; i * i <= num; i++) {
    // if no divisor ≤ √num exists, no divisor ≥ √num exists either
    if (num % i === 0) return "Composite"; // found a divisor → composite
  }
  return "Not Composite"; // no divisor → prime
}

console.log(checkComposite(4));
console.log(checkComposite(7));
console.log(checkComposite(1));

// ---- Mersenne Primes ----???
function mersennePrimes(n) {
  const mersennes = [];

  // basic primality check
  const isPrime = (num) => {
    if (num < 2) return false;
    for (let i = 2; i * i <= num; i++) if (num % i === 0) return false;
    return true;
  };

  // iterate through prime exponents
  for (let p = 2; mersennes.length < n; p++) {
    if (!isPrime(p)) continue;
    const m = 2 ** p - 1;
    if (isPrime(m)) mersennes.push(m);
  }
  return mersennes;
}

/* demo */
console.log(mersennePrimes(5));
// → [3, 7, 31, 127, 8191]

function primesBelowNum(num) {
  const primes = [];
  for (let candidate = 2; candidate < num; candidate++) {
    let isPrime = true;
    for (let div = 2; div * div <= candidate; div++) {
      if (candidate % div === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(candidate);
  }
  return primes;
}

console.log(primesBelowNum(10)); // [2, 3, 5, 7]

// ---- Largest Number by Rearranging Digits ----
function findLargest1(num) {
  // turn the number into an array of digit characters
  const digits = [...String(num)];

  // sort descending (lexicographically works because '0'-'9' are contiguous)
  digits.sort((a, b) => b - a);

  // glue back and convert to number
  return Number(digits.join(""));
}

/* demo */
console.log(findLargest1(12345)); // 54321
console.log(findLargest1(9090)); // 9900

// ---- Largest Number by Swapping Two Digits ----
function findLargest(num) {
  const s = [...String(num)]; // digits as strings
  let best = num; // best value found so far

  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j < s.length; j++) {
      // swap i ↔ j
      [s[i], s[j]] = [s[j], s[i]];
      const candidate = Number(s.join(""));
      if (candidate > best) best = candidate;
      // swap back (restore original order for next iteration)
      [s[i], s[j]] = [s[j], s[i]];
    }
  }
  return best;
}

/* demo */
console.log(findLargest(12345)); // 52341
console.log(findLargest(9090)); // 9900
console.log(findLargest(9876)); // 9876

// ---- Pronic Number Check ----
function checkPronic(num) {
  // pronic = n(n+1) for some integer n >= 0
  // solve n^2 + n - num = 0  =>  n = (−1 + √(1 + 4·num)) / 2
  const root = (Math.sqrt(1 + 4 * num) - 1) / 2;
  return root >= 0 && root === Math.floor(root);
}
console.log(checkPronic(6)); // true (2*3)
console.log(checkPronic(7)); // false

// ---- Circle Intersection Check ----
function circlesIntersect(c1, r1, c2, r2) {
  // c1 and c2 are [x, y] arrays
  const dx = c1[0] - c2[0];
  const dy = c1[1] - c2[1];
  const distSq = dx * dx + dy * dy; // squared distance between centres
  const radiiSum = r1 + r2;
  return distSq <= radiiSum * radiiSum; // true if intersecting or touching
}

/* demo */
console.log(circlesIntersect([0, 0], 5, [7, 0], 3)); // true
console.log(circlesIntersect([0, 0], 2, [10, 0], 3)); // false

// ---- Product of Array Except Self ----
function productExceptSelf(arr) {
  const n = arr.length;
  const out = new Array(n).fill(1);

  // left-to-right pass: out[i] = product of all elements left of i
  let left = 1;
  for (let i = 0; i < n; i++) {
    out[i] *= left;
    left *= arr[i];
  }

  // right-to-left pass: multiply by product of all elements right of i
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    out[i] *= right;
    right *= arr[i];
  }

  return out;
}

/* demo */
console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]

// or

const productExceptSelf2 = (arr) =>
  arr.map((_, i) =>
    arr.reduce((prod, val, j) => (i === j ? prod : prod * val), 1)
  );

/* demo */
console.log(productExceptSelf2([1, 2, 3, 4]));
console.log(productExceptSelf2([0, 2, 3, 4]));
console.log(productExceptSelf2([8, 11, 9, 12]));

function calculateMaxValue(str) {
  const nums = str.split("").map(Number);
  let best = nums[0],
    worst = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const n = nums[i];
    const choices = [n, best + n, best * n, worst + n, worst * n];
    [best, worst] = [Math.max(...choices), Math.min(...choices)];
  }
  return best;
}

/* demo */
console.log(calculateMaxValue("012")); // 3  (0+1+2)
console.log(calculateMaxValue("029")); // 18 (0+2*9)
console.log(calculateMaxValue("567")); // 210 (5*6*7)
