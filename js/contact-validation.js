/* ================================================================
   contact-validation.js — Contact Form Validation
   COS 106 | Juliana Okoronkwo | 2025/B/DSC/0197

   HOW THIS FILE WORKS:
   --------------------
   When the user clicks "Send Message" (or presses Enter), the
   form's submit event fires. We intercept it with preventDefault()
   so the page does not reload.

   We then run a validation function on each field separately.
   Each validation function:
     - Returns true if the field passes
     - Returns false and shows an inline error message if it fails

   Only if ALL four fields pass do we show the success message
   and clear the form.

   Key concepts demonstrated:
     - Regular expressions (for email pattern matching)
     - String methods (.trim(), .replace(), .test())
     - Conditional logic (if/else)
     - DOM manipulation (setting textContent, adding/removing classes)
     - Event listeners (submit, input for live error clearing)
================================================================ */


/* ----------------------------------------------------------------
   1. GRAB DOM ELEMENTS
   ---------------------------------------------------------------- */
var form          = document.getElementById('contact-form');
var successBox    = document.getElementById('form-success');
var btnSendAgain  = document.getElementById('btn-send-another');

/* Form field inputs */
var fieldName     = document.getElementById('field-name');
var fieldEmail    = document.getElementById('field-email');
var fieldPhone    = document.getElementById('field-phone');
var fieldMessage  = document.getElementById('field-message');

/* Error message spans (one per field) */
var errorName     = document.getElementById('error-name');
var errorEmail    = document.getElementById('error-email');
var errorPhone    = document.getElementById('error-phone');
var errorMessage  = document.getElementById('error-message');

/* Form groups (the wrapper div for each field + label + error) */
var groupName     = document.getElementById('group-name');
var groupEmail    = document.getElementById('group-email');
var groupPhone    = document.getElementById('group-phone');
var groupMessage  = document.getElementById('group-message');


/* ================================================================
   2. HELPER FUNCTIONS
================================================================ */

/* ----------------------------------------------------------------
   showError(errorSpan, groupDiv, message)
   ----------------------------------------------------------------
   Displays an inline error message below a field.

   Parameters:
     errorSpan — the <span> element beneath the field
     groupDiv  — the .form-group wrapper (we add a CSS class to it
                 to change the border colour of the input inside)
     message   — the error text to display
   ---------------------------------------------------------------- */
function showError(errorSpan, groupDiv, message) {
  errorSpan.textContent = message;         /* write the error text */
  groupDiv.classList.add('field-error');   /* red border via CSS class */
  groupDiv.classList.remove('field-valid');
}


/* ----------------------------------------------------------------
   showValid(errorSpan, groupDiv)
   ----------------------------------------------------------------
   Clears any error for a field and shows a green valid state.
   ---------------------------------------------------------------- */
function showValid(errorSpan, groupDiv) {
  errorSpan.textContent = '';              /* clear any error text */
  groupDiv.classList.remove('field-error');
  groupDiv.classList.add('field-valid');   /* green border via CSS class */
}


/* ----------------------------------------------------------------
   clearFieldState(errorSpan, groupDiv)
   ----------------------------------------------------------------
   Resets a field to its neutral (no error, no valid tick) state.
   Used when we reset the whole form after a successful submit.
   ---------------------------------------------------------------- */
function clearFieldState(errorSpan, groupDiv) {
  errorSpan.textContent = '';
  groupDiv.classList.remove('field-error', 'field-valid');
}


/* ================================================================
   3. VALIDATION FUNCTIONS — one per field
   Each returns true (valid) or false (invalid).
================================================================ */

/* ----------------------------------------------------------------
   validateName()
   ----------------------------------------------------------------
   Rules:
     - Must not be empty (after trimming whitespace)
     - Must be at least 2 characters long
   ---------------------------------------------------------------- */
function validateName() {
  /* .trim() removes leading and trailing spaces.
     Without it, "  " (spaces only) would look non-empty. */
  var value = fieldName.value.trim();

  if (value === '') {
    showError(errorName, groupName, 'Please enter your full name.');
    return false;
  }

  if (value.length < 2) {
    showError(errorName, groupName, 'Name must be at least 2 characters.');
    return false;
  }

  /* All checks passed */
  showValid(errorName, groupName);
  return true;
}


/* ----------------------------------------------------------------
   validateEmail()
   ----------------------------------------------------------------
   Rules:
     - Must not be empty
     - Must match a valid email pattern (checked with a regex)

   REGEX EXPLANATION:
   /^[^\s@]+@[^\s@]+\.[^\s@]+$/

     ^           — start of string
     [^\s@]+     — one or more characters that are NOT whitespace or @
     @           — the literal @ symbol
     [^\s@]+     — domain name (no spaces or @)
     \.          — a literal dot (escaped with \)
     [^\s@]+     — top-level domain (e.g. "com", "ng", "edu")
     $           — end of string

   This catches the most common invalid emails without being
   overly strict. A proper production validator would be more
   thorough, but this is appropriate for a front-end demo.
   ---------------------------------------------------------------- */
function validateEmail() {
  var value = fieldEmail.value.trim();

  if (value === '') {
    showError(errorEmail, groupEmail, 'Please enter your email address.');
    return false;
  }

  /* Define the regex pattern for a valid email */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* .test() returns true if the value matches the pattern */
  if (!emailPattern.test(value)) {
    showError(errorEmail, groupEmail, 'Please enter a valid email address (e.g. name@domain.com).');
    return false;
  }

  showValid(errorEmail, groupEmail);
  return true;
}


/* ----------------------------------------------------------------
   validatePhone()
   ----------------------------------------------------------------
   Rules:
     - Must not be empty
     - After stripping formatting characters (spaces, dashes,
       parentheses, leading +), must contain ONLY digits
     - Must have between 7 and 15 digits (international range)

   We allow common formatting characters when the user types —
   it would be frustrating to reject "080 1234 5678" — but we
   check that the DIGITS ONLY portion is valid.
   ---------------------------------------------------------------- */
function validatePhone() {
  var value = fieldPhone.value.trim();

  if (value === '') {
    showError(errorPhone, groupPhone, 'Please enter your phone number.');
    return false;
  }

  /* Strip everything that isn't a digit.
     /[^0-9]/g means: find all characters that are NOT (^) 0-9,
     globally (g) throughout the string.
     We replace them with '' (nothing) to get digits only. */
  var digitsOnly = value.replace(/[^0-9]/g, '');

  /* After stripping formatting, we should be left with only digits.
     If the original value had non-digit, non-formatting characters
     (e.g. letters), the digit count will be wrong. */
  if (digitsOnly.length === 0) {
    showError(errorPhone, groupPhone, 'Phone number must contain digits.');
    return false;
  }

  /* Check length — standard phone numbers are 7 to 15 digits.
     Nigerian numbers are typically 11 digits (e.g. 08012345678). */
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    showError(errorPhone, groupPhone, 'Phone number must be between 7 and 15 digits.');
    return false;
  }

  /* Check the ORIGINAL value only contains digits and allowed formatting
     characters: digits (0-9), spaces, dashes, parentheses, plus sign.
     The regex /^[0-9\s\-\(\)\+]+$/ checks for ONLY these characters. */
  var allowedPattern = /^[0-9\s\-\(\)\+]+$/;
  if (!allowedPattern.test(value)) {
    showError(errorPhone, groupPhone, 'Phone number may only contain digits, spaces, dashes, and parentheses.');
    return false;
  }

  showValid(errorPhone, groupPhone);
  return true;
}


/* ----------------------------------------------------------------
   validateMessage()
   ----------------------------------------------------------------
   Rules:
     - Must not be empty
     - Must be at least 10 characters (to avoid single-word messages)
   ---------------------------------------------------------------- */
function validateMessage() {
  var value = fieldMessage.value.trim();

  if (value === '') {
    showError(errorMessage, groupMessage, 'Please enter a message.');
    return false;
  }

  if (value.length < 10) {
    showError(errorMessage, groupMessage, 'Message is too short. Please write at least 10 characters.');
    return false;
  }

  showValid(errorMessage, groupMessage);
  return true;
}


/* ----------------------------------------------------------------
   validateAll()
   ----------------------------------------------------------------
   Runs all four validators and returns true only if EVERY one
   of them passed.

   IMPORTANT: We call all four functions even if an earlier one
   fails. This way, the user sees ALL their errors at once, not
   just the first one (which would require them to fix-and-submit
   multiple times).
   ---------------------------------------------------------------- */
function validateAll() {
  /* Call all validators and store the results.
     We don't use &&-chaining here (isNameValid && isEmailValid && ...)
     because JavaScript short-circuits: if the first is false,
     the rest never run, so errors for later fields don't show. */
  var isNameValid    = validateName();
  var isEmailValid   = validateEmail();
  var isPhoneValid   = validatePhone();
  var isMessageValid = validateMessage();

  /* Return true only if ALL four are valid */
  return isNameValid && isEmailValid && isPhoneValid && isMessageValid;
}


/* ----------------------------------------------------------------
   resetForm()
   ----------------------------------------------------------------
   Clears all field values and visual states.
   Called when the user clicks "Send another message".
   ---------------------------------------------------------------- */
function resetForm() {
  /* Clear all input values */
  form.reset();

  /* Remove all error/valid CSS classes and error messages */
  clearFieldState(errorName,    groupName);
  clearFieldState(errorEmail,   groupEmail);
  clearFieldState(errorPhone,   groupPhone);
  clearFieldState(errorMessage, groupMessage);

  /* Hide the success box and show the form again */
  successBox.hidden = true;
  form.hidden       = false;

  /* Put focus back on the first field so the user can type immediately */
  fieldName.focus();
}


/* ================================================================
   4. EVENT LISTENERS
================================================================ */

/* ----------------------------------------------------------------
   Form submit listener
   ----------------------------------------------------------------
   Intercepts the form submission, runs validation,
   and either shows errors or the success message.
   ---------------------------------------------------------------- */
form.addEventListener('submit', function(event) {
  /* Stop the browser from reloading the page */
  event.preventDefault();

  /* Run all validators — they show their own error messages */
  var allValid = validateAll();

  if (allValid) {
    /*
      All four fields passed validation.

      In a real application, you would now send the form data
      to a server (e.g. using fetch() / XMLHttpRequest).
      For this front-end demo, we just show a success message.
    */

    /* Hide the form */
    form.hidden = true;

    /* Show the success box */
    successBox.hidden = false;

    /* Move keyboard focus to the success box so screen readers
       announce the success message automatically */
    successBox.focus();
  }
  /* If allValid is false, the validation functions have already
     shown the inline error messages — nothing else to do here. */
});


/* ----------------------------------------------------------------
   "Send another message" button
   ---------------------------------------------------------------- */
btnSendAgain.addEventListener('click', function() {
  resetForm();
});


/* ----------------------------------------------------------------
   Live validation — clear errors as the user corrects a field
   ----------------------------------------------------------------
   We attach an 'input' event listener to each field.
   When the user types into a field that currently shows an error,
   we immediately re-validate it and update the display.

   This gives instant feedback — the red border turns green the
   moment the user fixes the issue, without waiting for a submit.
   ---------------------------------------------------------------- */
fieldName.addEventListener('input', function() {
  /* Only re-validate if there's currently an error to clear.
     Without this check, the field would flash green/invalid
     on every keystroke while the user is still typing. */
  if (groupName.classList.contains('field-error')) {
    validateName();
  }
});

fieldEmail.addEventListener('input', function() {
  if (groupEmail.classList.contains('field-error')) {
    validateEmail();
  }
});

fieldPhone.addEventListener('input', function() {
  if (groupPhone.classList.contains('field-error')) {
    validatePhone();
  }
});

fieldMessage.addEventListener('input', function() {
  if (groupMessage.classList.contains('field-error')) {
    validateMessage();
  }
});
