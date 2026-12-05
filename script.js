const buttons = document.querySelectorAll(".btn");
const rows = document.querySelectorAll("tbody tr");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const part = btn.dataset.part;

    rows.forEach((row) => {
      if (part === "all" || row.dataset.part === part) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
});
