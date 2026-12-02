// ---------------------------------------------------------------------------
// qualification.controller.js
// Controller for the "qualifications" resource. Each function handles one REST action
// and answers with JSON.
// ---------------------------------------------------------------------------
import Qualification from "../models/qualification.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/qualifications -> add a new qualification
const create = async (req, res) => {
  try {
    const qualification = await new Qualification(req.body).save();
    return res.status(201).json({ message: "Qualification created successfully.", qualification });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/qualifications -> get all qualifications
const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    return res.json(qualifications);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs whenever a route contains ":qualificationId". Loads the document and stores it in
// "req.qualification" so the next handlers (read, update, remove) can use it.
const qualificationByID = async (req, res, next, id) => {
  try {
    const qualification = await Qualification.findById(id);
    if (!qualification) {
      return res.status(404).json({ error: "Qualification not found" });
    }
    req.qualification = qualification;
    return next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve qualification: " + errorHandler.getErrorMessage(err) });
  }
};

// GET /api/qualifications/:qualificationId -> get a qualification by id
const read = (req, res) => res.json(req.qualification);

// PUT /api/qualifications/:qualificationId -> update a qualification by id
const update = async (req, res) => {
  try {
    // The identifier cannot be changed; unknown fields are ignored by the schema and
    // validation runs again on save().
    const { _id, __v, ...changes } = req.body;
    Object.assign(req.qualification, changes);
    const updatedQualification = await req.qualification.save();
    return res.json({ message: "Qualification updated successfully.", qualification: updatedQualification });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/qualifications/:qualificationId -> remove a qualification by id
const remove = async (req, res) => {
  try {
    const deletedQualification = await req.qualification.deleteOne();
    return res.json({ message: "Qualification deleted successfully.", qualification: deletedQualification });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/qualifications -> remove all qualifications
const removeAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    return res.json({ message: `${result.deletedCount} qualifications were deleted successfully.` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, qualificationByID, read, update, remove, removeAll };
