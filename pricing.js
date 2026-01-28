const toggle = document.getElementById("billingToggle");
const prices = document.querySelectorAll(".price");
const pers = document.querySelectorAll(".per");

toggle.addEventListener("change", () => {
  prices.forEach((p, i) => {
    if (toggle.checked) {
      p.textContent = "₫" + Number(p.dataset.year).toLocaleString();
      pers[i].textContent = " / năm";
    } else {
      p.textContent = "₫" + Number(p.dataset.month).toLocaleString();
      pers[i].textContent = " / tháng";
    }
  });
});
