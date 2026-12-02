// Routes for /api/qualifications (education).
//   GET (list / by id)        public    (the portfolio shows education to every visitor)
//   POST, PUT, DELETE         protected (only a signed-in owner can change the content)
import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router
  .route("/api/qualifications")
  .get(qualificationCtrl.list)
  .post(authCtrl.requireSignin, qualificationCtrl.create)
  .delete(authCtrl.requireSignin, qualificationCtrl.removeAll);

router
  .route("/api/qualifications/:qualificationId")
  .get(qualificationCtrl.read)
  .put(authCtrl.requireSignin, qualificationCtrl.update)
  .delete(authCtrl.requireSignin, qualificationCtrl.remove);

// Loads the qualification whenever ":qualificationId" appears in a route.
router.param("qualificationId", qualificationCtrl.qualificationByID);

export default router;
