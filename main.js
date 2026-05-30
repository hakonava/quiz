function count() {
  const hiddenDiv = document.querySelector(".hidden-div");
  const minus = document.querySelector(".minus");
  const plus = document.querySelector(".plus");
  const numberToAddedCart = document.querySelector(".add-to_cart-number");
  const addToCartButton = document.querySelector(".add-button");
  const orangeCircle = document.querySelector(".orange_circule");
  const trash = document.querySelector(".trash");
  const cartCheckout = document.querySelector(".cart-checkout");
  const checkoutCart = document.querySelector(".checkout-cart");
  const cartToTalPrice = document.querySelector(".price-times");

  // ფუნქცია, რომელიც ანახლებს კალათაში ფასს რეალურ დროში
  function updateCartPrice(quantity) {
    if (cartToTalPrice) {
      let totalPrice = 125 * quantity;
      cartToTalPrice.innerHTML = `$125.00 x ${quantity} <strong>$${totalPrice.toFixed(2)}</strong>`;
    }
  }

  // პლიუს ღილაკი
  if (plus && numberToAddedCart) {
    plus.addEventListener("click", () => {
      let currentCount = Number(numberToAddedCart.textContent) || 0;
      let newCount = currentCount + 1;
      numberToAddedCart.textContent = newCount;
    });
  }

  // მინუს ღილაკი
  if (minus && numberToAddedCart) {
    minus.addEventListener("click", () => {
      let currentCount = Number(numberToAddedCart.textContent) || 0;
      if (currentCount > 0) {
        numberToAddedCart.textContent = currentCount - 1;
      }
    });
  }

  // კალათაში დამატების ღილაკი
  if (addToCartButton && numberToAddedCart && orangeCircle && hiddenDiv) {
    addToCartButton.addEventListener("click", () => {
      let selectedQuantity = Number(numberToAddedCart.textContent) || 0;

      if (selectedQuantity > 0) {
        orangeCircle.textContent = selectedQuantity;
        orangeCircle.style.display = "flex";
        hiddenDiv.style.display = "flex";
        if (checkoutCart) checkoutCart.style.display = "block"; // აჩენს ჩექაუთის კონტენტს
        
        // ფასის განახლება კალათაში
        updateCartPrice(selectedQuantity);
      } else {
        orangeCircle.textContent = "";
        orangeCircle.style.display = "none";
        hiddenDiv.style.display = "none";
      }
    });
  }

  // წაშლის (ურნის) ღილაკი
  if (trash && cartCheckout) {
    trash.addEventListener("click", () => {
      cartCheckout.innerHTML = "<span class='empty-cart'>Your cart is empty.</span>";
      cartCheckout.style.grid = "none";
      cartCheckout.style.display = "flex";
      if (checkoutCart) checkoutCart.style.display = "none";
      if (orangeCircle) {
        orangeCircle.textContent = "";
        orangeCircle.style.display = "none";
      }
      if (numberToAddedCart) numberToAddedCart.textContent = 0; 
    });
  }
}

document.addEventListener("DOMContentLoaded", count);