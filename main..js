const balance = document.getElementById("balance");
const balance2 = document.getElementById("balance2");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const date = document.getElementById("date");

const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

let transactions = [];

/* Show today's date */
document.getElementById("today").innerText =
  "Date: " + new Date().toDateString();

addBtn.addEventListener("click", addTransaction);

function addTransaction() {

  if (!text.value || !amount.value || !date.value) {                      
    alert("Enter all details");
    return;
  }

  const t = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value,
    type: type.value,
    date: date.value
  };

  transactions.push(t);
  updateUI();

  text.value = "";
  amount.value = "";
  date.value = "";
}

function updateUI() {

  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  transactions.forEach(t => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${t.text} (${t.date}) ₹${t.amount}
      <button onclick="deleteItem(${t.id})">X</button>
    `;

    list.appendChild(li);

    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  const total = income - expense;

  balance.innerText = total;
  balance2.innerText = total;
  incomeEl.innerText = income;
  expenseEl.innerText = expense;
}

function deleteItem(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateUI();
}

function clearAll() {
  transactions = [];
  updateUI();
}