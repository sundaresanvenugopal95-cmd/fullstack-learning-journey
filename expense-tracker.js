
// 1. An expenses array of objects, each with { id, title, category, amount, date }.
const expenses = [
  { id: 1, title: "Groceries", category: "Food", amount: 100, date: "2023-01-01" },
  { id: 2, title: "Gas", category: "Transportation", amount: 50, date: "2023-01-02" },
  { id: 3, title: "Movie Tickets", category: "Entertainment", amount: 30, date: "2023-01-03" }
];

// 2. Four helper functions:

// • addExpense(expenses, newExpense) — returns a new array with the expense added (immutable).
const addExpense = (expenses, newExpense) => [...expenses, newExpense];
// • deleteExpense(expenses, id) — returns a new array without that id.
const deleteExpense = (expenses, id) => expenses.filter(expense => expense.id !== id);

// • getTotalExpenses(expenses) — returns the sum of all amounts.
const getTotalExpenses = (expenses) => expenses.reduce((total, expense) => total + expense.amount, 0);
// • getExpensesByCategory(expenses, category) — returns filtered expenses for that category.
const getExpensesByCategory = (expenses, category) => expenses.filter(expense => expense.category === category);