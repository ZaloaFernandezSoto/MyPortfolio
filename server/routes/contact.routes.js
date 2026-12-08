// Routes for /api/contacts.
//   POST   /api/contacts      public    (visitors send the contact form)
//   all other actions         protected (contact details are personal data: sign in required)
import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router
  .route("/api/contacts")
  .get(authCtrl.requireSignin, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.removeAll);

router
  .route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.remove);

// Loads the contact whenever ":contactId" appears in a route.
router.param("contactId", contactCtrl.contactByID);

export default router;
