/* =================================
   CONTACT FORM VALIDATION
================================= */

const contactForm = document.querySelector("#contact-form");
const formResult = document.querySelector("#form-result");

// Form fields
const fields = {
  name: contactForm?.elements.name,
  email: contactForm?.elements.email,
  message: contactForm?.elements.message,
};

// Display or clear an individual field error
function setFieldError(field, message) {
  const errorElement = document.querySelector(`#${field.id}-error`);

  if (!errorElement) return;

  errorElement.textContent = message;

  field.classList.toggle("invalid", Boolean(message));

  field.setAttribute("aria-invalid", message ? "true" : "false");
}

// Validate an individual field
function validateField(field) {
  const value = field.value.trim();

  let error = "";

  if (!value) {
    error = "This field is required.";
  } else if (field.name === "name" && value.length < 2) {
    error = "Your name must contain at least 2 characters.";
  } else if (field.name === "email" && field.validity.typeMismatch) {
    error = "Please enter a valid email address.";
  } else if (field.name === "message" && value.length < 10) {
    error = "Your message must contain at least 10 characters.";
  }

  setFieldError(field, error);

  return !error;
}

// Validate all fields
function validateForm() {
  let isValid = true;

  Object.values(fields).forEach((field) => {
    if (!validateField(field)) {
      isValid = false;
    }
  });

  return isValid;
}

/* =================================
   LIVE FIELD VALIDATION
================================= */

// Validate fields as the user types
Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    validateField(field);
  });

  field.addEventListener("blur", () => {
    if (field.value.length > 0) {
      validateField(field);
    }
  });
});

/* =================================
   FORM SUBMISSION
================================= */

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Validate before submission
  if (!validateForm()) {
    const firstInvalidField = contactForm.querySelector(".invalid");

    firstInvalidField?.focus();

    return;
  }

  const submitButton = contactForm.querySelector('button[type="submit"]');

  // Disable button while submitting
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  formResult.textContent = "";
  formResult.className = "form-result";

  try {
    const formData = new FormData(contactForm);

    // Trim submitted values
    ["name", "email", "message"].forEach((field) => {
      formData.set(field, formData.get(field).trim());
    });

    // Submit to Web3Forms
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Submission failed.");
    }

    // Successful submission
    formResult.textContent = "Your message has been sent successfully!";

    formResult.classList.add("success");

    contactForm.reset();

    // Clear previous validation styling
    Object.values(fields).forEach((field) => {
      setFieldError(field, "");
    });
  } catch (error) {
    // Failed submission
    formResult.textContent = "Something went wrong. Please try again.";

    formResult.classList.add("error");

    console.error("Contact form error:", error);
  } finally {
    // Restore submit button
    submitButton.disabled = false;
    submitButton.textContent = "Send";
  }
});

/* =================================
   COPY EMAIL
================================= */

const copyEmailButton = document.querySelector("[data-copy-email]");

copyEmailButton?.addEventListener("click", async () => {
  const email = document.querySelector("#contact-email")?.textContent.trim();

  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);

    copyEmailButton.textContent = "Copied!";

    setTimeout(() => {
      copyEmailButton.textContent = "Copy Email";
    }, 2000);
  } catch (error) {
    copyEmailButton.textContent = "Unable to copy";

    console.error("Clipboard error:", error);
  }
});
