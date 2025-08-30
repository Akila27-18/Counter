// src/components/MovieList.jsx
import React from "react";
import MovieCard from "./MovieCard";

const MovieList = () => {
  // Sample movie data
  const movies = [
    {
      title: "Inception",
      rating: 4.8,
      isTrending: true,
      poster: "./assets/Inception.jpg",
    },
    {
      title: "The Dark Knight",
      rating: 5.0,
      isTrending: false,
      poster: "./assets/dark.jpg",    
    },
    {
      title: "Interstellar",
      rating: 4.7,
      isTrending: true,
      poster: "./assets/inter.jpg",
    },
    {
      title: "Titanic",
      rating: 4.2,
      isTrending: false,
      poster: "./assets/titanic.jpg",
    },
  ];

  return (
    <div className="movie-list">
      <h1>Trending Movies</h1>
      
      {
      movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          rating={movie.rating}
          isTrending={movie.isTrending}
          poster={movie.poster}
          footer={<button>Watch Now</button>} // Passing JSX as a prop
        />
      ))}
    </div>
  );
};

export default MovieList;
