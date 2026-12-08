// ---------------------------------------------------------------------------
// seed.js
// Creates the "Portfolio" database collections (contacts, projects,
// qualifications and users) and fills them with sample documents.
//
//   npm run seed
//
// WARNING: existing documents in these four collections are replaced.
// ---------------------------------------------------------------------------
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import config from "../../config/config.js";
import Contact from "../models/contact.model.js";
import Project from "../models/project.model.js";
import Qualification from "../models/qualification.model.js";
import User from "../models/user.model.js";
import { contacts, projects, qualifications, user } from "./seedData.js";

// Empties the four collections and inserts the sample data. Assumes Mongoose is connected.
export const seedCollections = async () => {
  // syncIndexes creates the collections and indexes (for example the unique email of users).
  await Promise.all([Contact, Project, Qualification, User].map((model) => model.syncIndexes()));
  await Promise.all([Contact, Project, Qualification, User].map((model) => model.deleteMany({})));

  await Contact.insertMany(contacts);
  await Project.insertMany(projects);
  await Qualification.insertMany(qualifications);
  // save() is used (not insertMany) so the password is hashed by the User model.
  await new User({ ...user, role: "admin", password: config.seedUserPassword }).save();

  return {
    contacts: await Contact.countDocuments(),
    projects: await Project.countDocuments(),
    qualifications: await Qualification.countDocuments(),
    users: await User.countDocuments(),
  };
};

// Runs only when the file is executed directly ("npm run seed"), not when it is imported.
const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);

if (isDirectRun) {
  try {
    await mongoose.connect(config.mongoUri, { dbName: config.dbName });
    console.log(`Connected to the database "${config.dbName}".`);
    const counts = await seedCollections();
    console.log("Sample data inserted:");
    console.table(counts);
    console.log(`Sample user: ${user.email} (password from SEED_USER_PASSWORD in .env)`);
  } catch (err) {
    console.error(`Seeding failed: ${err.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
