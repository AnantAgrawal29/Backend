const cartItems = document.querySelectorAll(".cart-item form");

cartItems.forEach((cartItemForm) => {
  cartItemForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const updateBtn = cartItemForm.querySelector("button");

    const productId = updateBtn.dataset.productid;
    const newQuantity = +cartItemForm.querySelector("input").value;
    const csrfToken = updateBtn.dataset.csrf;
    let result;
    try {
      result = await fetch("/cart/items", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          newQuantity,
          _csrf: csrfToken,
        }),
      });

      console.log(result);

      if (!result.ok) {
        alert("Something went wrong! blah blah blah");
        return;
      }

      const responseData = await result.json();
      const { updatedCartData } = responseData;

      const cartItemTotalPrice =
        cartItemForm.parentElement.querySelector(".total-price");
      const totalPrice = document.querySelector("#order-total");

      cartItemTotalPrice.textContent =
        updatedCartData.itemTotalPrice.toFixed(2);
      totalPrice.textContent = updatedCartData.newTotalPrice.toFixed(2);
    } catch (err) {
      alert("Something went wrong!");
    }
  });
});
