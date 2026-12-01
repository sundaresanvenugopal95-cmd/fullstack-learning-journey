
// 1. Declare variables for a product: productName (const), price (let), inStock (const), and discount (let, set to null).
const productName = "Laptop";
let price = 1200;
const inStock = true;
let discount = null;

// 2. Update price by applying a 10% discount using arithmetic operators.
price = price - (price * 0.10);
// 3. Write 3 comparisons using === and !== and print the results with console.log().
console.log(productName === "Laptop"); // true
console.log(price !== 1200); // true
console.log(inStock !== false); // true
// 4. Use && to check if the product is inStock AND the price is under 1000, and print the result.
console.log(inStock && price < 1000); // true
// 5. Create a small user object and a skills array, and print one property from the object and the first item from the array.
const user = {
  name: "Alice",
  age: 30
};
const skills = ["JavaScript", "Python", "Java"];
console.log(user.name); // "Alice"
console.log(skills[0]); // "JavaScript"