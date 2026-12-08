// User model -> MongoDB collection "users".
//
// The API receives a plain "password" but it is NEVER stored. Instead, a random
// salt is generated and only the salted hash is saved ("hashed_password").
// "password" is a Mongoose virtual field: it exists while the document is being
// created or updated, but it is not persisted.
import mongoose from "mongoose";
import crypto from "crypto";

const UserSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: "Name is required" },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: true,
    required: "Email is required",
    match: [/.+@.+\..+/, "Please enter a valid email address"],
  },
  hashed_password: { type: String, required: "Password is required" },
  salt: String,
  // "admin" can change content; "user" can only read it.
  role: { type: String, enum: ["user", "admin"], default: "user" },
  created: { type: Date, default: Date.now },
  updated: Date,
});

// Virtual "password" field: hashes the value as soon as it is assigned.
UserSchema.virtual("password")
  .set(function (password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function () {
    return this._password;
  });

// Password rules are checked on the plain value before it is discarded.
UserSchema.path("hashed_password").validate(function () {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters");
  }
  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
}, null);

UserSchema.methods = {
  // Compares a plain password with the stored salted hash (constant-time comparison).
  authenticate(plainPassword) {
    const candidate = Buffer.from(this.encryptPassword(plainPassword), "hex");
    const stored = Buffer.from(this.hashed_password || "", "hex");
    return candidate.length === stored.length && crypto.timingSafeEqual(candidate, stored);
  },
  // Salted hash using scrypt, a memory-hard function designed for passwords.
  encryptPassword(password) {
    if (!password) return "";
    try {
      return crypto.scryptSync(password, this.salt, 64).toString("hex");
    } catch (err) {
      return "";
    }
  },
  makeSalt() {
    return crypto.randomBytes(16).toString("hex");
  },
};

// The hash and the salt must never leave the server.
UserSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.hashed_password;
    delete ret.salt;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("User", UserSchema);
