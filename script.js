document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const tableRows = document.querySelectorAll("#scheduleTable tbody tr");
  const copyBtn = document.getElementById("copyScheduleBtn");

  // 1. Фильтрация строк расписания по частям тура
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Переключаем активный класс на кнопке
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedFilter = button.dataset.filter;

      tableRows.forEach((row) => {
        if (selectedFilter === "all" || row.dataset.part === selectedFilter) {
          row.classList.remove("hidden");
        } else {
          row.classList.add("hidden");
        }
      });
    });
  });

  // 2. Копирование видимого расписания в буфер обмена
  copyBtn.addEventListener("click", async () => {
    const visibleRows = Array.from(tableRows).filter(
      (row) => !row.classList.contains("hidden"),
    );

    const scheduleText = visibleRows
      .map((row) => {
        const cells = row.querySelectorAll("td");
        return `${cells[0].textContent.trim()} — ${cells[1].textContent.trim()}`;
      })
      .join("\n");

    try {
      await navigator.clipboard.writeText(
        `Программа йога-тура:\n${scheduleText}`,
      );

      const originalText = copyBtn.textContent;
      copyBtn.textContent = "Скопировано!";
      copyBtn.classList.add("copied");

      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove("copied");
      }, 2000);
    } catch (err) {
      console.error("Не удалось скопировать текст:", err);
    }
  });
});
