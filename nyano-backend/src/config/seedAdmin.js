import bcrypt from "bcryptjs";
import { findByEmail, findByUsername, createUser } from "../models/userModel.js";

export async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PHONE, ADMIN_PASSWORD } = process.env;
  if (![ADMIN_NAME, ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PHONE, ADMIN_PASSWORD].every(Boolean)) {
    console.info("Admin seed skipped; set all ADMIN_* values in .env to create one.");
    return;
  }

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const username = ADMIN_USERNAME.trim();
  if (await findByEmail(email) || await findByUsername(username)) {
    console.info("Admin seed skipped; an account with that email or username already exists.");
    return;
  }
  if (ADMIN_PASSWORD.length < 8 || ADMIN_PASSWORD.length > 72) {
    throw new Error("ADMIN_PASSWORD must be between 8 and 72 characters");
  }

  const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await createUser(ADMIN_NAME.trim(), email, username, ADMIN_PHONE.trim(), hash, "admin");
  console.info(`Initial admin account created for ${email}`);
}
