document.addEventListener('DOMContentLoaded', function() {
  let cart = [];

  function getMenuItemDetails(itemElem) {
    return {
      name: itemElem.querySelector('.food-titile').textContent,
      price: parseInt(itemElem.querySelector('.food-price').textContent.replace(/[^\d]/g, '')),
      carbs: itemElem.querySelector('.food-carbs') ? itemElem.querySelector('.food-carbs').textContent.replace(/[^\d]/g, '') : '',
      protein: itemElem.querySelector('.food-protein') ? itemElem.querySelector('.food-protein').textContent.replace(/[^\d]/g, '') : '',
      fiber: itemElem.querySelector('.food-fiber') ? itemElem.querySelector('.food-fiber').textContent.replace(/[^\d]/g, '') : '',
    };
  }

  function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = '';
    if (cart.length === 0) {
      const emptyCartMsg = document.getElementById('empty-cart-message');
      if (emptyCartMsg) emptyCartMsg.style.display = 'block';
      document.getElementById('cart-total').textContent = "₹0";
      document.getElementById('checkout-btn').disabled = true;
      document.getElementById('cart-count').textContent = "0";
      return;
    }
    const emptyCartMsg = document.getElementById('empty-cart-message');
    if (emptyCartMsg) emptyCartMsg.style.display = 'none';

    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.textContent = `${item.name} x${item.qty} - ₹${item.price * item.qty}`;
      cartItemsDiv.appendChild(div);
    });
    document.getElementById('cart-total').textContent = `₹${total}`;
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('checkout-btn').disabled = false;
  }

  function openCartModal() {
    document.getElementById('cart-modal').style.display = 'block';
  }
  function closeCartModal() {
    document.getElementById('cart-modal').style.display = 'none';
  }
  document.querySelector('.close-btn-cart').onclick = closeCartModal;

  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const foodElem = btn.closest('.food-menu-item');
      const details = getMenuItemDetails(foodElem);
      const exist = cart.find(i => i.name === details.name);
      if (exist) {
        exist.qty += 1;
      } else {
        details.qty = 1;
        cart.push(details);
      }
      updateCartDisplay();
      openCartModal();
    });
  });

  document.getElementById('cart-icon').onclick = (e) => {
    e.preventDefault();
    openCartModal();
  };

  // Redirect to checkout page and save cart to localStorage
  document.getElementById("checkout-btn").onclick = function () {
// Save cart to sessionStorage so checkout.html can see it
sessionStorage.setItem("cart", JSON.stringify(cart));

window.location.href = "checkout.html";
};

});
