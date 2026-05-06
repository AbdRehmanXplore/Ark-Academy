const dateEl = document.getElementById("todayDate");

if (dateEl) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  dateEl.textContent = formatter.format(new Date());
}
