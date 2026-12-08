(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  const favorite = document.querySelector(".favorite");
  favorite.addEventListener("click", () => {
    const saved = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", String(saved));
    favorite.querySelector("span").textContent = saved ? "♥" : "♡";
    favorite.setAttribute("aria-label", saved ? "Remove from favorites" : "Add to favorites");
    notify(saved ? "AirPods Pro added to favorites." : "AirPods Pro removed from favorites.");
  });

  document.querySelector(".cart-cta").addEventListener("click", () => {
    notify("AirPods Pro added to your demo cart.");
  });
  document.querySelector(".basic-cta").addEventListener("click", () => {
    notify("Buy Now selected on the basic product card.");
  });
})();