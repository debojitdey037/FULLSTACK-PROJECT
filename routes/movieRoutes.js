const express = require("express");
const router = express.Router();
const {
  getAllMovies,
  showAddForm,
  createMovie,
  showEditForm,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

router.get("/", getAllMovies);
router.get("/add", showAddForm);
router.post("/add", createMovie);
router.get("/edit/:id", showEditForm);
router.post("/edit/:id", updateMovie);
router.get("/delete/:id", deleteMovie);

module.exports = router;
