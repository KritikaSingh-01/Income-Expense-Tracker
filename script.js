// Getting form elements
const expenseForm = document.getElementById("expenseForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

// Getting other HTML elements
const errorMessage = document.getElementById("errorMessage");
const transactionList = document.getElementById("transactionList");

// Summary elements
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

// Array to store transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Handle form submission
expenseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get values from input fields
    const desc = description.value.trim();
    const amt = Number(amount.value);
    const transType = type.value;
    const transCategory = category.value;
    const transDate = date.value;

    // Clear previous error message
    errorMessage.textContent = "";

    // Validate empty fields
    if (desc === "" || amount.value === "" || transType === "" ||
        transCategory === "" || transDate === "") {

        errorMessage.textContent = "Please fill in all fields.";
        return;
    }

    // Validate amount
    if (amt <= 0 || !Number.isFinite(amt)) {
        errorMessage.textContent = "Amount must be greater than zero.";
        return;
    }

    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: transType,
        category: transCategory,
        date: transDate
    };

    // Add transaction to array
    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Update summary cards
    updateSummary();

    // Display transactions
    displayTransactions();

    // Clear form after adding
    expenseForm.reset();
});

// Update summary cards
function updateSummary() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const totalBalance = income - expense;

    totalIncome.textContent = "₹" + income;
    totalExpense.textContent = "₹" + expense;
    balance.textContent = "₹" + totalBalance;
}

// Display all transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<p>No transactions yet. Add your first transaction!</p>";
        return;
    }

    transactions.forEach(function (item) {

        transactionList.innerHTML += `
            <div class="transaction-item">
                <div>
                    <h3>${item.description}</h3>
                    <p style="color: ${item.type === 'income' ? '#23845B' : '#D65A55'}">
                        ₹${item.amount} - ${item.type}
                    </p>
                    <p>${item.category} | ${item.date}</p>
                </div>

                <button onclick="deleteTransaction(${item.id})">
                    Delete
                </button>
            </div>
            <hr>`;
    });
}
// Delete a transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function (item) {
        return item.id !== id;
    });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
    updateSummary();
}

// Light and Dark Theme

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});



updateSummary();
displayTransactions();