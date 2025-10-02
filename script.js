let total = 0;
const orderList = document.getElementById("order-list");
const totalDisplay = document.getElementById("total");

function addItem(name, price) {
  const li = document.createElement("li");
  li.textContent = `${name} - $${price}`;
  orderList.appendChild(li);
  total += price;
  totalDisplay.textContent = total;
}

function sendTotal() {
  alert("總金額為 $" + total);
}