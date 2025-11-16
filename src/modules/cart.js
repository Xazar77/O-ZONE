const cart = () => {
  const cartBtn = document.getElementById("cart");
  const cartModal = document.querySelector(".cart");

  const openCart = () => {
    cartModal.style.display = "flex";
  };

  cartBtn.addEventListener("click", openCart);

  cartModal.addEventListener("click", (e) => {
    const cartBody = e.target.closest(".cart-body");
    const cartCloseBtn = e.target.closest(".cart-close");
    console.log(!cartBody);
    console.log(cartCloseBtn);
    if (!cartBody || cartCloseBtn) {
      cartModal.style.display = "";
    }
  });
};
export default cart;
