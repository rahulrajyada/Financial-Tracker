function renderAll() {
  renderStats();
  renderList();
  renderCharts();
}

function renderStats() {
  let income = 0, expense = 0;

  state.transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("income").innerText = "₹" + income;
  document.getElementById("expense").innerText = "₹" + expense;
  document.getElementById("balance").innerText = "₹" + (income - expense);
}

function renderList() {
  const list = document.getElementById("list");

  const search = document.getElementById("search").value.toLowerCase();
  const filterType = document.getElementById("filterType").value;

  let filtered = state.transactions.filter(t => {
    if (filterType !== "all" && t.type !== filterType) return false;
    if (search && !t.desc.toLowerCase().includes(search)) return false;
    return true;
  });

  if (!filtered.length) {
    list.innerHTML = "<p>No transactions</p>";
    return;
  }

  list.innerHTML = filtered.map(t => `
    <li>
      <b>${t.desc}</b><br>
      ₹${t.amount} | ${t.category} | ${t.date}
      <br>
      <button onclick="editTransaction(${t.id})">Edit</button>
      <button onclick="deleteTransaction(${t.id})">Delete</button>
    </li>
  `).join("");
}

function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("filterType").value = "all";
  renderList();
}