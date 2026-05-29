function count() {
  const minus = document.querySelector('.minus');
  const plus = document.querySelector('.plus');
  const numberToAddedCart = document.querySelector('.add-to_cart-number');
  const addToCartButton = document.querySelector('.add-button');
  const orangeCircle = document.querySelector('.orange_circule');

  if (plus && numberToAddedCart) {
    plus.addEventListener("click", () => {
      let currentCount = Number(numberToAddedCart.textContent) || 0;
      numberToAddedCart.textContent = currentCount + 1;
    });
  }
  minus.addEventListener("click", () => {
    let currentCount = Number(numberToAddedCart.textContent) || 0;
    
    if (currentCount > 0) {
      numberToAddedCart.textContent = currentCount - 1;
    }
  })
  if(addToCartButton) {
    addToCartButton.addEventListener("click", () => {
      orangeCircle.textContent = numberToAddedCart.textContent;
      let selectedQuantity = +numberToAddedCart.textContent || 0;
      if (selectedQuantity > 0) {
        orangeCircle.textContent = selectedQuantity; 
        orangeCircle.style.display = "flex";        
      } else {
        orangeCircle.textContent = "";                 
        orangeCircle.style.display = "none";           
      }
    });
  }
}
document.addEventListener('DOMContentLoaded', count);