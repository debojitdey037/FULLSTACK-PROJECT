const Movie = require("../models/movie");

// GET / → Home page
const homePage = (req, res) => {
  res.render("home.ejs");
};

// GET /movies → View all movies (with optional search/filter/sort)
const getAllMovies = async (req, res, next) => {
  try {
    const { search, genre, sort } = req.query;

    let filter = {};

    if (search && search.trim() !== "") {
      filter.$or = [
        { name:     { $regex: search.trim(), $options: "i" } },
        { director: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (genre && genre !== "All") {
      filter.genre = genre;
    }

    let sortOption = { createdAt: -1 };
    if (sort === "rating_desc") sortOption = { rating: -1 };
    else if (sort === "rating_asc")  sortOption = { rating: 1 };
    else if (sort === "year_desc")   sortOption = { releaseYear: -1 };
    else if (sort === "year_asc")    sortOption = { releaseYear: 1 };
    else if (sort === "name_asc")    sortOption = { name: 1 };

    const movies = await Movie.find(filter).sort(sortOption);
    const genres = Movie.schema.path("genre").options.enum;

    res.render("movies.ejs", {
      movies,
      genres,
      search:        search || "",
      selectedGenre: genre  || "All",
      selectedSort:  sort   || "newest",
      totalCount:    movies.length,
    });
  } catch (err) {
    next(err);
  }
};

// GET /movies/add → Show add form
const showAddForm = (req, res) => {
  const genres = Movie.schema.path("genre").options.enum;
  res.render("form.ejs", { genres, errors: [], old: {} });
};

// POST /movies/add → Create movie
const createMovie = async (req, res, next) => {
  try {
    const { name, director, genre, releaseYear, rating } = req.body;
    const genres = Movie.schema.path("genre").options.enum;

    const errors = [];
    if (!name || name.trim() === "")          errors.push("Movie name is required.");
    if (!director || director.trim() === "")  errors.push("Director is required.");
    if (!genre || !genres.includes(genre))    errors.push("Please select a valid genre.");
    if (!releaseYear || isNaN(releaseYear) || releaseYear < 1888)
      errors.push("Enter a valid release year (1888 or later).");
    if (!rating || isNaN(rating) || rating < 1 || rating > 10)
      errors.push("Rating must be between 1 and 10.");

    if (errors.length > 0) {
      return res.render("form.ejs", { genres, errors, old: req.body });
    }

    await Movie.create({ name, director, genre, releaseYear, rating });
    res.redirect("/movies");
  } catch (err) {
    next(err);
  }
};

// GET /movies/edit/:id → Show edit form
const showEditForm = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      const err = new Error("Movie not found");
      err.status = 404;
      return next(err);
    }
    const genres = Movie.schema.path("genre").options.enum;
    res.render("edit.ejs", { movie, genres, errors: [] });
  } catch (err) {
    next(err);
  }
};

// POST /movies/edit/:id → Update movie
const updateMovie = async (req, res, next) => {
  try {
    const { name, director, genre, releaseYear, rating } = req.body;
    const genres = Movie.schema.path("genre").options.enum;

    const errors = [];
    if (!name || name.trim() === "")          errors.push("Movie name is required.");
    if (!director || director.trim() === "")  errors.push("Director is required.");
    if (!genre || !genres.includes(genre))    errors.push("Please select a valid genre.");
    if (!releaseYear || isNaN(releaseYear) || releaseYear < 1888)
      errors.push("Enter a valid release year (1888 or later).");
    if (!rating || isNaN(rating) || rating < 1 || rating > 10)
      errors.push("Rating must be between 1 and 10.");

    if (errors.length > 0) {
      const movie = await Movie.findById(req.params.id);
      return res.render("edit.ejs", { movie, genres, errors });
    }

    const updated = await Movie.findByIdAndUpdate(
      req.params.id,
      { name, director, genre, releaseYear, rating },
      { new: true, runValidators: true }
    );

    if (!updated) {
      const err = new Error("Movie not found");
      err.status = 404;
      return next(err);
    }

    res.redirect("/movies");
  } catch (err) {
    next(err);
  }
};

// GET /movies/delete/:id → Delete movie
const deleteMovie = async (req, res, next) => {
  try {
    const deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) {
      const err = new Error("Movie not found");
      err.status = 404;
      return next(err);
    }
    res.redirect("/movies");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  homePage,
  getAllMovies,
  showAddForm,
  createMovie,
  showEditForm,
  updateMovie,
  deleteMovie,
};
