// ---------------------------------------------------------------------------
// dbErrorHandler.js
// Converts the different errors thrown by Mongoose / MongoDB into a single,
// human-readable message that can be returned to the API client.
// ---------------------------------------------------------------------------

// Extracts the field name from a MongoDB duplicate-key error.
const getUniqueErrorMessage = (err) => {
  const field = Object.keys(err.keyPattern || err.keyValue || {})[0] || "value";
  return `${field.charAt(0).toUpperCase()}${field.slice(1)} already exists`;
};

const getErrorMessage = (err) => {
  if (!err) return "Unknown error";

  // Duplicate key (for example, signing up with an email that is already registered).
  if (err.code === 11000 || err.code === 11001) return getUniqueErrorMessage(err);

  // Mongoose validation errors: return the first failing rule.
  if (err.name === "ValidationError") {
    const firstError = Object.values(err.errors || {})[0];
    return firstError ? firstError.message : err.message;
  }

  // Malformed ObjectId in the URL (for example /api/projects/123).
  if (err.name === "CastError") return `Invalid value for "${err.path}"`;

  return err.message || "Something went wrong";
};

export default { getErrorMessage };
