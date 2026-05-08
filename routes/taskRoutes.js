const router = require("express").Router();

const Task = require("../models/Task");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {

  try {

    const task = await Task.create(req.body);

    res.json(task);

  } catch (err) {

    res.status(500).json(err);

  }

});

router.get("/", auth, async (req, res) => {

  try {

    const tasks = await Task.find()
      .populate("assignedTo")
      .populate("project");

    res.json(tasks);

  } catch (err) {

    res.status(500).json(err);

  }

});

module.exports = router;