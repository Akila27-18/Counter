// src/App.js
import React from "react";
import MovieList from "./components/MovieList";
import "./App.css"; // Import styles for the app

const App = () => {
  return (
    <div className="app">
      <MovieList />
    </div>
  );
};

export default App;
