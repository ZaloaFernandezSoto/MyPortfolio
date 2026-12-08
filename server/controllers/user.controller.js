// ---------------------------------------------------------------------------
// user.controller.js
// Controller for the "users" resource. Passwords are hashed by the User model;
// the hash and the salt are removed from every JSON response.
// ---------------------------------------------------------------------------
import User from "../models/user.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/users -> add a new user (sign up)
const create = async (req, res) => {
  try {
    const user = await new User({ name: req.body.name, email: req.body.email, password: req.body.password }).save();
    return res.status(201).json({ message: "Successfully signed up!", user });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/users -> get all users
const list = async (req, res) => {
  try {
    const users = await User.find();
    return res.json(users);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs whenever a route contains ":userId". Loads the user into "req.profile".
const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    req.profile = user;
    return next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve user: " + errorHandler.getErrorMessage(err) });
  }
};

// GET /api/users/:userId -> get a user by id
const read = (req, res) => res.json(req.profile);

// PUT /api/users/:userId -> update a user by id
const update = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (name !== undefined) req.profile.name = name;
    if (email !== undefined) req.profile.email = email;
    // Assigning "password" regenerates the salt and the hash through the virtual field.
    if (password !== undefined) req.profile.password = password;
    req.profile.updated = Date.now();
    const user = await req.profile.save();
    return res.json({ message: "User updated successfully.", user });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/users/:userId -> remove a user by id
const remove = async (req, res) => {
  try {
    const deletedUser = await req.profile.deleteOne();
    return res.json({ message: "User deleted successfully.", user: deletedUser });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/users -> remove all users
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: `${result.deletedCount} users were deleted successfully.` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, userByID, read, update, remove, removeAll };
