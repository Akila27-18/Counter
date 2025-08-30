// src/components/MovieCard.jsx
import React from "react";

// MovieCard component receives movie details as props
const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  // Render stars based on rating
  const stars = "⭐".repeat(Math.round(rating));

  return (
    <div className="movie-card">
      <img src={poster} alt={`${title} poster`} className="movie-poster" />
      <h3>{title}</h3>
      <p>{stars} {rating}</p>

      {isTrending && <span className="trending-badge">🔥 Trending</span>} 

      {footer}
    </div>
  );
};

export default MovieCard;
