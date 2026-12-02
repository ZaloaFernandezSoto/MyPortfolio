// ---------------------------------------------------------------------------
// contact.controller.js
// Controller for the "contacts" resource. Each function handles one REST action
// and answers with JSON.
// ---------------------------------------------------------------------------
import Contact from "../models/contact.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/contacts -> add a new contact
const create = async (req, res) => {
  try {
    const contact = await new Contact(req.body).save();
    return res.status(201).json({ message: "Contact created successfully.", contact });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/contacts -> get all contacts
const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    return res.json(contacts);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs whenever a route contains ":contactId". Loads the document and stores it in
// "req.contact" so the next handlers (read, update, remove) can use it.
const contactByID = async (req, res, next, id) => {
  try {
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({ error: "Contact not found" });
    }
    req.contact = contact;
    return next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve contact: " + errorHandler.getErrorMessage(err) });
  }
};

// GET /api/contacts/:contactId -> get a contact by id
const read = (req, res) => res.json(req.contact);

// PUT /api/contacts/:contactId -> update a contact by id
const update = async (req, res) => {
  try {
    // The identifier cannot be changed; unknown fields are ignored by the schema and
    // validation runs again on save().
    const { _id, __v, ...changes } = req.body;
    Object.assign(req.contact, changes);
    const updatedContact = await req.contact.save();
    return res.json({ message: "Contact updated successfully.", contact: updatedContact });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/contacts/:contactId -> remove a contact by id
const remove = async (req, res) => {
  try {
    const deletedContact = await req.contact.deleteOne();
    return res.json({ message: "Contact deleted successfully.", contact: deletedContact });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/contacts -> remove all contacts
const removeAll = async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    return res.json({ message: `${result.deletedCount} contacts were deleted successfully.` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, contactByID, read, update, remove, removeAll };
