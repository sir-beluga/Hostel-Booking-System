const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_]{3,30}$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export function validateRegister(body) {
  const { name, email, username, phone, password, confirmPassword, role } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof username !== "string" ||
    typeof phone !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email, username, phone and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (!USERNAME_REGEX.test(username.trim())) {
    return "Username must be 3-30 characters (letters, numbers, underscore)";
  }
  if (!PHONE_REGEX.test(phone.replace(/[\s-]/g, ""))) {
    return "Phone number is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (confirmPassword !== undefined && confirmPassword !== password) {
    return "Passwords do not match";
  }
  if (role !== undefined && !["user", "owner"].includes(role)) {
    return "Role must be user or owner";
  }
  return null;
}
export function validateLogin(body) {
  const { identifier, password } = body ?? {};
  if (
    typeof identifier !== "string" ||
    typeof password !== "string" ||
    !identifier.trim() ||
    !password
  ) {
    return "Username or email and password are required";
  }
  return null;
}
