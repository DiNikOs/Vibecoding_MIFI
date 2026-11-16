// Готовая защитная механика. Не изменяйте эту функцию.
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/**
 * selectAttempts(filter) читает window.reportData.attempts:
 * для all возвращает весь массив,
 * для passed – попытки с passed: true,
 * для failed – с passed: false;
 * @param {*} filter
 * @returns
 */
function selectAttempts(filter) {
  // Вернём все попытки, прошедшие или не прошедшие порог.
  const attempts = window.reportData?.attempts || [];
  if (filter === "passed") {
    return attempts.filter((attempt) => attempt.passed === true);
  }
  if (filter === "failed") {
    return attempts.filter((attempt) => attempt.passed === false);
  }
  return attempts;
}

/**
 * renderAttempts(attempts) собирает HTML-строку через forEach() и строковый аккумулятор,
 * пропускает имя через escapeHtml() и заменяет #result-list через innerHTML.
 * Содержимое #result-count можно менять через textContent или innerHTML; join() не нужен;
 * @param {*} attempts
 */
function renderAttempts(attempts) {
  // Собираем строки списка через forEach и строковый аккумулятор.
  const resultList = document.querySelector("#result-list");
  const resultCount = document.querySelector("#result-count");

  let html = "";

  attempts.forEach((attempt) => {
    const safeName = escapeHtml(attempt.name);
    const statusText = attempt.passed ? "Порог пройден" : "Порог не пройден";
    // Формируем элемент списка (поправьте теги/классы под вашу верстку при необходимости)
    html += `<li>${safeName} — ${attempt.score} (${statusText})</li>`;
  });
  if (resultList) {
    resultList.innerHTML = html;
  }
  if (resultCount) {
    resultCount.textContent = `Найдено: ${attempts.length}`;
  }
}

/**
 * startFilter() находит форму, select, #result-count и #result-list через querySelector(),
 * подписывается на submit, вызывает preventDefault(), читает value и запускает две свои функции.
 * Результат заменяется без перезагрузки.
 */
function startFilter() {
  // Находим форму, select, счётчик и список через querySelector()
  const form = document.querySelector("form");
  const filterSelect = document.querySelector("#filter");

  if (!form || !filterSelect) {
    return;
  }
  // Подписываемся на submit через addEventListener()
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedValue = filterSelect.value;
    const filteredAttempts = selectAttempts(selectedValue);
    renderAttempts(filteredAttempts);
  });
}

startFilter();
