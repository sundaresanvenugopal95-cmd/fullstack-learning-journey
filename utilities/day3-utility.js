// 5. Today's Assignment: Build 10 Reusable Utility Functions

// Create a folder called utilities/ in your repo, and inside it create day3-utils.js. Write and test these 10 utility functions (mix regular functions and arrow functions, and use default parameters where helpful):

// 1. capitalize(str) — returns the string with the first letter uppercase (e.g., "hello" → "Hello").
const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// 2. isEven(num) — returns true if the number is even, false otherwise.
const isEven = (num) => {
  return num % 2 === 0;
};

// 3. calculateDiscount(price, discountPercent = 10) — returns the final price after discount.
const calculateDiscount = (price, discountPercent = 10) => {
  return price - (price * discountPercent / 100);
};

// 4. formatCurrency(amount, symbol = "₹") — returns a formatted string like "₹1200.00".

const formatCurrency = (amount, symbol = "₹") => {
  return `${symbol}${amount.toFixed(2)}`;
};

// 5. celsiusToFahrenheit(celsius) — converts Celsius to Fahrenheit ((c * 9/5) + 32).

const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32;
};

// 6. getMax(a, b, c) — returns the largest of three numbers.

const getMax = (a, b, c) => {
  return Math.max(a, b, c);
};

// 7. truncateText(text, maxLength = 20) — if text.length > maxLength, returns the cut text plus "...", otherwise returns text.

const truncateText = (text, maxLength = 20) => {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + "...";
  }
  return text;
};

// 8. countWords(sentence) — returns the number of words in a sentence (handle extra spaces with .trim()).

const countWords = (sentence) => {
  return sentence.trim().split(/\s+/).length;
};

// 9. sumAll(...nums) — uses rest parameters to return the sum of any count of numbers.

const sumAll = (...nums) => {
  return nums.reduce((sum, num) => sum + num, 0);
};

// 10. createUser(name, role = "Developer") — arrow function with implicit return that returns an object { name, role, active: true }.

const createUser = (name, role = "Developer") => ({
  name,
  role,
  active: true
});

// Add console.log() calls at the bottom to test all 10 functions and run node utilities/day3-utils.js.

console.log(capitalize("hello")); // "Hello"
console.log(isEven(4)); // true
console.log(calculateDiscount(100, 20)); // 80
console.log(formatCurrency(1200)); // "₹1200.00"
console.log(celsiusToFahrenheit(0)); // 32
console.log(getMax(1, 2, 3)); // 3
console.log(truncateText("This is a long text", 10)); // "This is a ..."
console.log(countWords("   Hello   world   ")); // 2
console.log(sumAll(1, 2, 3, 4, 5)); // 15
console.log(createUser("Alice")); // { name: "Alice", role: "Developer", active: true }