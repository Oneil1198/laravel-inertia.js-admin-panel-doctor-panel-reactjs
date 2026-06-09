// resources/js/validation/authValidation.js

export const validateLogin = (data) => {
  const errors = {};

  // Email validation
  if (!data.email) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  // Password validation
  if (!data.password) {
    errors.password = "Password is required.";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
};
