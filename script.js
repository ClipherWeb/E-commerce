const toggle = document.getElementById("pricingToggle");
const prices = document.querySelectorAll(".price");

toggle.addEventListener("change", () => {
  prices.forEach(price => {
    let monthly = price.getAttribute("data-monthly");
    let yearly = price.getAttribute("data-yearly");

    price.style.opacity = 0;
    setTimeout(() => {
      price.textContent = `$${toggle.checked ? yearly : monthly}`;
      price.style.opacity = 1;
    }, 200);
  });
});
