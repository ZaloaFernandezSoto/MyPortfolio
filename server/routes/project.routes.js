// Routes for /api/projects.
//   GET (list / by id)        public    (the portfolio shows projects to every visitor)
//   POST, PUT, DELETE         protected (only a signed-in owner can change the content)
import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router
  .route("/api/projects")
  .get(projectCtrl.list)
  .post(authCtrl.requireSignin, projectCtrl.create)
  .delete(authCtrl.requireSignin, projectCtrl.removeAll);

router
  .route("/api/projects/:projectId")
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, projectCtrl.update)
  .delete(authCtrl.requireSignin, projectCtrl.remove);

// Loads the project whenever ":projectId" appears in a route.
router.param("projectId", projectCtrl.projectByID);

export default router;
