const expenseForm = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const expenseList = document.querySelector(".expense-list");
const totalExpenses = document.querySelector(".total-expenses h3");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

// Show all expenses
function renderExpenses() {
  let html = "";
  expenses.forEach((expense, index) => {
    html += `
      <div class="expense-item">
        <div class="expense-item-description">${expense.description}</div>
        <div class="expense-item-amount">₹${expense.amount}</div>
        <button class="delete-expense-btn" data-index="${index}">&times;</button>
      </div>
    `;
  });

  expenseList.innerHTML = html;
  totalExpenses.innerText = `Total Expense: ₹${total}`;
  localStorage.setItem("expenses", JSON.stringify(expenses)); // save
}

// Add new expense
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (description && amount) {
    expenses.push({ description, amount });
    total += amount;
    renderExpenses();
    expenseForm.reset(); // clear form
  }
});

// Delete expense
expenseList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-expense-btn")) {
    const index = event.target.getAttribute("data-index");
    total -= expenses[index].amount;
    expenses.splice(index, 1);
    renderExpenses();
  }
});

// Show saved expenses when page loads
renderExpenses();
