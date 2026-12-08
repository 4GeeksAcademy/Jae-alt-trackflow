const form = document.getElementById("application-form");
const statusMessage = document.getElementById("application-status");
const fields = [...form.querySelectorAll("input, select, textarea")];
const requiredMessages = {
  "full-name": "Enter your full name.",
  email: "Enter your email address.",
  phone: "Enter your phone number.",
  interest: "Select an area of interest.",
  experience: "Tell us why you would like to join TrackFlow.",
};

function updateStatus(message, success = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("text-emerald-300", success);
  statusMessage.classList.toggle("text-amber-200", !success);
}

function validateField(field) {
  const value = field.value.trim();
  field.setCustomValidity("");

  if (field.validity.badInput) {
    field.setCustomValidity(field.type === "date" ? "Enter a valid calendar date." : "Enter a valid value.");
  } else if (field.required && !value) {
    field.setCustomValidity(requiredMessages[field.id]);
  } else if (field.type === "email" && field.validity.typeMismatch) {
    field.setCustomValidity("Enter a valid email address, such as name@example.com.");
  } else if (field.type === "tel" && value) {
    const digits = value.replace(/\D/g, "");
    if (!/^\+?[\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
      field.setCustomValidity("Enter a phone number with 7 to 15 digits and an optional leading +.");
    }
  } else if (field.type === "url" && value && (field.validity.typeMismatch || !/^https:\/\//i.test(value))) {
    field.setCustomValidity("Enter a full URL starting with https://.");
  }

  const valid = field.checkValidity();
  document.getElementById(`${field.id}-error`).textContent = valid ? "" : `Error: ${field.validationMessage}`;
  if (valid) {
    field.removeAttribute("aria-invalid");
  } else {
    field.setAttribute("aria-invalid", "true");
  }
  return valid;
}

for (const field of fields) {
  const clearFeedback = () => {
    updateStatus("");
    field.setCustomValidity("");
    field.removeAttribute("aria-invalid");
    document.getElementById(`${field.id}-error`).textContent = "";
  };
  field.addEventListener("input", clearFeedback);
  field.addEventListener("change", clearFeedback);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length) {
    updateStatus("Please correct the highlighted fields before checking your application.");
    invalidFields[0].focus();
    invalidFields[0].reportValidity();
    return;
  }

  updateStatus(
    "Success! Your application passed validation. Submission simulated only; no data was sent or saved.",
    true,
  );
});

form.noValidate = true;
