let editId = null;

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  if (!desc || !amount || !date) {
    alert("Fill all fields");
    return;
  }

  if (editId) {
    const tx = state.transactions.find(t => t.id === editId);
    tx.desc = desc;
    tx.amount = amount;
    tx.type = type;
    tx.category = category;
    tx.date = date;
    editId = null;
  } else {
    state.transactions.push({
      id: Date.now(),
      desc,
      amount,
      type,
      category,
      date
    });
  }

  saveData();
  renderAll();

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
}

function deleteTransaction(id) {
  state.transactions = state.transactions.filter(t => t.id !== id);
  saveData();
  renderAll();
}

function editTransaction(id) {
  const tx = state.transactions.find(t => t.id === id);

  document.getElementById("desc").value = tx.desc;
  document.getElementById("amount").value = tx.amount;
  document.getElementById("type").value = tx.type;
  document.getElementById("category").value = tx.category;
  document.getElementById("date").value = tx.date;

  editId = id;
}

function exportCSV() {
  let rows = [["Desc","Amount","Type","Category","Date"]];
  state.transactions.forEach(t => {
    rows.push([t.desc, t.amount, t.type, t.category, t.date]);
  });

  let csv = rows.map(r => r.join(",")).join("\n");
  let blob = new Blob([csv]);
  let link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "finance_data.csv";
  link.click();
}