const orders = [
  { id: 1, customer: "Alice", category: "Electronics", amount: 1200, delivered: true },
  { id: 2, customer: "Bob", category: "Books", amount: 300, delivered: false },
  { id: 3, customer: "Alice", category: "Electronics", amount: 800, delivered: true },
  { id: 4, customer: "Charlie", category: "Clothing", amount: 500, delivered: true },
  { id: 5, customer: "Bob", category: "Books", amount: 200, delivered: true }
];


// 1. Extract: Create an array of just the customer names (map).
const customerNames = orders.map(order => order.customer);
// 2. Filter: Get only the orders that are delivered: true.
const deliveredOrders = orders.filter(order => order.delivered);

// 3. Total: Calculate the total amount of all orders (reduce).
const totalAmount = orders.reduce((sum, order) => sum + order.amount, 0);

// 4. Chain: Calculate the total amount of delivered orders only (filter + reduce).
const totalDeliveredAmount = deliveredOrders.reduce((sum, order) => sum + order.amount, 0);

// 5. Find: Find the first order with amount > 1000 (find).
const largeOrder = orders.find(order => order.amount > 1000);

// 6. Check: Check if any order is not delivered (some), and if all orders are above 100 (every).
const hasUndeliveredOrders = orders.some(order => !order.delivered);
const allOrdersAbove100 = orders.every(order => order.amount > 100);
// 7. Sort: Return a new array of orders sorted by amount from highest to lowest (without mutating orders).

const sortedOrders = orders.slice().sort((a, b) => b.amount - a.amount);

// 8. Group (Senior Favorite): Use reduce to group total spending by category into an object:
// { Electronics: 2000, Books: 500, Clothing: 500 }.
const categorySpending = orders.reduce((acc, order) => {
  acc[order.category] = (acc[order.category] || 0) + order.amount;
  return acc;
}, {});