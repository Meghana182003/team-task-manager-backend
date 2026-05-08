const router = require("express").Router();

const Project = require("../models/Project");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {

  try {

    const project = await Project.create(req.body);

    res.json(project);

  } catch (err) {

    res.status(500).json(err);

  }

});

router.get("/", auth, async (req, res) => {

  try {

    const projects = await Project.find();

    res.json(projects);

  } catch (err) {

    res.status(500).json(err);

  }

});

module.exports = router;