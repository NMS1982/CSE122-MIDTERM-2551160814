let cart = [];

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function formatPrice(price) {
  return price.toLocaleString("vi-VN") + " đ";
}

function showCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let numberOfMonths = 0;

  cart.forEach(function (item, index) {
    const itemTotal = item.price * item.months;
    total += itemTotal;
    numberOfMonths += item.months;

    cartItems.innerHTML += `
      <tr>
        <td>
          <img src="${item.image}" alt="${item.name}" width="40" />
          ${item.name}
        </td>
        <td>${formatPrice(item.price)}</td>
        <td class="text-nowrap">
          <button class="btn btn-outline-secondary btn-sm" data-action="decrease" data-index="${index}" type="button">−</button>
          <span class="mx-2">${item.months}</span>
          <button class="btn btn-outline-secondary btn-sm" data-action="increase" data-index="${index}" type="button">+</button>
        </td>
        <td>${formatPrice(itemTotal)}</td>
        <td>
          <button class="btn btn-link text-danger p-0" data-action="remove" data-index="${index}" type="button">Xóa</button>
        </td>
      </tr>
    `;
  });

  cartCount.textContent = numberOfMonths;
  cartTotal.textContent = formatPrice(total);
}

document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const id = button.dataset.id;
    const item = cart.find(function (cartItem) {
      return cartItem.id === id;
    });

    if (item) {
      item.months += 1;
    } else {
      cart.push({
        id: id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image,
        months: 1
      });
    }

    showCart();
  });
});

cartItems.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const index = Number(button.dataset.index);

  if (button.dataset.action === "increase") {
    cart[index].months += 1;
  } else if (button.dataset.action === "decrease") {
    if (cart[index].months > 1) {
      cart[index].months -= 1;
    }
  } else if (button.dataset.action === "remove") {
    cart.splice(index, 1);
  }

  showCart();
});

document.getElementById("clearCart").addEventListener("click", function () {
  cart = [];
  showCart();
});

document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail");
  const phone = document.getElementById("contactPhone").value.trim();
  const message = document.getElementById("formMessage");

  if (name === "") {
    message.textContent = "Vui lòng nhập họ và tên.";
    message.className = "mt-2 mb-0 text-danger";
  } else if (!email.checkValidity()) {
    message.textContent = "Vui lòng nhập email hợp lệ.";
    message.className = "mt-2 mb-0 text-danger";
  } else if (!/^[0-9]{10}$/.test(phone)) {
    message.textContent = "Số điện thoại cần có đúng 10 chữ số.";
    message.className = "mt-2 mb-0 text-danger";
  } else if (cart.length === 0) {
    message.textContent = "Vui lòng chọn gói tập trước khi đăng ký.";
    message.className = "mt-2 mb-0 text-danger";
  } else {
    message.textContent = "Đăng ký thành công!";
    message.className = "mt-2 mb-0 text-success";
  }
});

showCart();
