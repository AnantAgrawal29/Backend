const updateFormElements = document.querySelectorAll(".order ul form");

async function updateItems(e) {
  e.preventDefault();

  const form = e.target;
  const orderStatus = form.parentElement.parentElement.querySelector(".tag");
  const formData = new FormData(form);

  const newStatus = formData.get("orderStatus");
  const csrfToken = formData.get("_csrf");
  const orderId = formData.get("orderid");
  let res;
  try {
    res = await fetch(`/admin/orders/${orderId}`, {
      method: "PATCH",
      body: JSON.stringify({
        _csrf: csrfToken,
        newStatus,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return alert("Something went wrong! - could not update order status");
  }
  console.log(res);
  if (!res.ok)
    return alert("Something went wrong! - could not update order status");
  const resData = await res.json();
  orderStatus.textContent = newStatus.toUpperCase();
}

updateFormElements.forEach((el) => {
  el.addEventListener("submit", updateItems);
});
