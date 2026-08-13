const addToCartBtn = document.querySelector("#product-tags .btn-fill");
const carNavBadge = document.querySelector(".nav-items .badge");

async function addItemToCart() {
  const productId = addToCartBtn.dataset.productid;
  console.log(productId);
  const csrfToken = addToCartBtn.dataset.csrf;
  let result;
  try {
    result = await fetch("/cart/items", {
      method: "POST",
      body: JSON.stringify({
        productId,
        _csrf: csrfToken,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    alert("Something went wrong!");
    return;
  }
  console.log(result);
  if (!result.ok) {
    alert("Something went wrong!");
    return;
  }

  const responseData = await result.json();
  const newTotalQuantity = responseData.newTotalItems;
  carNavBadge.textContent = newTotalQuantity;
}

addToCartBtn.addEventListener("click", addItemToCart);
