let products = [];
let nameInput = document.querySelector("input[type='text']");
let qtyInput = document.querySelector("input[type='number']");
let addBtn = document.querySelector(".add");
let tableBody = document.querySelector("tbody");

function showProducts() {
  tableBody.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    tableBody.innerHTML +=
      "<tr><td>" + products[i].name + "</td><td>" + products[i].quantity + "</td><td>" +
      "<button onclick='editProduct(" + i + ")'>تعديل</button> " +
      "<button onclick='deleteProduct(" + i + ")'>حذف</button></td></tr>";
  }
}

addBtn.onclick = function() {
  let name = nameInput.value;
  let qty = qtyInput.value;
  if (name === "" || qty === "") {
    alert("ادخل الاسم والكمية");
    return;
  }
  products.push({ name: name, quantity: qty });
  showProducts();
  nameInput.value = "";
  qtyInput.value = "";
};

function editProduct(index) {
  let newName = prompt("اسم جديد:", products[index].name);
  let newQty = prompt("كمية جديدة:", products[index].quantity);
  if (newName !== null && newQty !== null) {
    products[index].name = newName;
    products[index].quantity = newQty;
    showProducts();
  }
}

function deleteProduct(index) {
  if (confirm("متأكد عايز تحذف؟")) {
    products.splice(index, 1);
    showProducts();
  }
}
