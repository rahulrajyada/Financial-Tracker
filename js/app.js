let state = {
  transactions: []
};

function saveData() {
  localStorage.setItem("finance_tracker_data", JSON.stringify(state));
}

function loadData() {
  const data = localStorage.getItem("finance_tracker_data");
  if (data) state = JSON.parse(data);
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function init() {
  loadData();
  document.getElementById("date").valueAsDate = new Date();
  renderAll();
}

init();