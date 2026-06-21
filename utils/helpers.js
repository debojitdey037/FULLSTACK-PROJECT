// Returns star string for rating display
const renderStars = (rating) => {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(10 - full);
};

// Returns badge color class based on rating
const ratingColor = (rating) => {
  if (rating >= 8) return "badge-success";
  if (rating >= 5) return "badge-warning";
  return "badge-danger";
};

module.exports = { renderStars, ratingColor };
