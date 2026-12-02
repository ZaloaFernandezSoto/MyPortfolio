// ---------------------------------------------------------------------------
// project.controller.js
// Controller for the "projects" resource. Each function handles one REST action
// and answers with JSON.
// ---------------------------------------------------------------------------
import Project from "../models/project.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/projects -> add a new project
const create = async (req, res) => {
  try {
    const project = await new Project(req.body).save();
    return res.status(201).json({ message: "Project created successfully.", project });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/projects -> get all projects
const list = async (req, res) => {
  try {
    const projects = await Project.find();
    return res.json(projects);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs whenever a route contains ":projectId". Loads the document and stores it in
// "req.project" so the next handlers (read, update, remove) can use it.
const projectByID = async (req, res, next, id) => {
  try {
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    req.project = project;
    return next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve project: " + errorHandler.getErrorMessage(err) });
  }
};

// GET /api/projects/:projectId -> get a project by id
const read = (req, res) => res.json(req.project);

// PUT /api/projects/:projectId -> update a project by id
const update = async (req, res) => {
  try {
    // The identifier cannot be changed; unknown fields are ignored by the schema and
    // validation runs again on save().
    const { _id, __v, ...changes } = req.body;
    Object.assign(req.project, changes);
    const updatedProject = await req.project.save();
    return res.json({ message: "Project updated successfully.", project: updatedProject });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/projects/:projectId -> remove a project by id
const remove = async (req, res) => {
  try {
    const deletedProject = await req.project.deleteOne();
    return res.json({ message: "Project deleted successfully.", project: deletedProject });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/projects -> remove all projects
const removeAll = async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    return res.json({ message: `${result.deletedCount} projects were deleted successfully.` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, projectByID, read, update, remove, removeAll };
