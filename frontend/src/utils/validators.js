const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_]{3,30}$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export function validateLogin({ identifier, password }) {
  const errors = {};
  if (!identifier.trim()) {
    errors.identifier = "Username or email is required";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({
  name,
  email,
  username,
  phone,
  role,
  password,
  confirmPassword,
}) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!USERNAME_REGEX.test(username.trim())) {
    errors.username =
      "Username must be 3-30 characters (letters, numbers, underscore)";
  }

  if (!PHONE_REGEX.test(phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a valid phone number";
  }

  if (!["user", "owner"].includes(role)) {
    errors.role = "Role must be user or owner";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}
