const budgetChecks = document.querySelectorAll(".service-check");
const budgetTotal = document.getElementById("total-budget");

function updateBudget() {
  const total = [...budgetChecks].reduce((sum, checkbox) => {
    return sum + (checkbox.checked ? Number(checkbox.value) : 0);
  }, 0);

  budgetTotal.textContent = total.toLocaleString("en-KE", { style: "currency",
    currency: "KES",
    minimumFractionDigits: 0 // Optional: Remove decimal places for whole numbers
  });
}

budgetChecks.forEach((checkbox) => {
  checkbox.addEventListener("change", updateBudget);
});

const weddingDateInput = document.getElementById("wedding-date");
const countdownDisplay = document.getElementById("countdown-display");
let countdownTimer;

function updateCountdown() {
  const targetDate = new Date(`${weddingDateInput.value}T23:59:59`);

  if (!weddingDateInput.value || Number.isNaN(targetDate.getTime())) {
    countdownDisplay.textContent = "Select a future date above";
    return;
  }

  const remaining = targetDate.getTime() - Date.now();

  if (remaining <= 0) {
    countdownDisplay.textContent = "The wedding date has arrived!";
    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  countdownDisplay.textContent =
    `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

weddingDateInput.addEventListener("change", () => {
  clearInterval(countdownTimer);
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 1000);
});

const bookingForm = document.getElementById("booking-form");
const formFeedback = document.getElementById("form-feedback");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("client-name").value.trim();
  const email = document.getElementById("client-email").value.trim();
  const eventDate = document.getElementById("event-date").value;

  formFeedback.className = "";

  if (!name || !email || !eventDate) {
    formFeedback.textContent = "Please complete all required fields.";
    formFeedback.className = "error";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.className = "error";
    return;
  }

  formFeedback.textContent =
    `Thank you, ${name}! Your consultation request has been received.`;
  formFeedback.className = "success";
  bookingForm.reset();
});
