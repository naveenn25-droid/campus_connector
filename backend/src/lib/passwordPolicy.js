function validatePasswordPolicy(password) {
  const errors = [];
  if (typeof password !== "string") return ["Password is required"];
  if (password.length < 8) errors.push("Password must be at least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("Password must include an uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("Password must include a lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("Password must include a number");
  if (!/[^A-Za-z0-9]/.test(password)) errors.push("Password must include a special symbol");
  return errors;
}

module.exports = { validatePasswordPolicy };

