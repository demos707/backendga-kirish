document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    feedback.textContent = "Rahmat! Xabaringiz forma orqali qabul qilindi. Bu demo forma — xabar serverga yuborilmaydi.";
    form.reset();
  });
});
