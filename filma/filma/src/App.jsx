
import "./App.css";
import { useState } from "react";

const api = {
  key: "1caf27ee", 
  base: "https://www.omdbapi.com/",
};

const genres = {
  action: ["Mad Max", "Die Hard", "Superman", "John Wick"],
  horror: ["The Conjuring", "It", "The Shining", "Hereditary"],
  comedy: ["Superbad", "Step Brothers", "The Mask", "Borat"],
  kids: ["Frozen", "Toy Story", "Moana", "Finding Nemo"],
};

function App() {
  const [movies, setMovies] = useState([]);

  const fetchMovies = (genre) => {
    const titles = genres[genre];
    const fetchedMovies = [];

    titles.forEach((title) => {
      fetch(`${api.base}?t=${title}&apikey=${api.key}`)
        .then((response) => response.json())
        .then((result) => {
          if (result.Response === "True") {
            console.log("Fetched movie:", result); 
            fetchedMovies.push(result);
              //.push  Shton filmin
            // E ndryshon state(gjendjen ) pas gjetjes se filmit
            setMovies([...fetchedMovies]);
          }
        })
        .catch((error) => {
          console.error("Error fetching movie:", error);
        });
    });
  };

  return (
    <div className="App">
      <h1>Movie Gallery</h1>
      <div className="buttons">
      {/* Merr te gjitha kategorit dhe krijon nje buton per secilin */}
        {Object.keys(genres).map((genre) => (
          <button key={genre} onClick={() => fetchMovies(genre)}>
            Load {genre} Movies
          </button>
        ))}
      </div>
      <div className="movie-grid">
        {/* Qdo film ka me pas 1 inxex unik */}
        {movies.map((movie, index) => (
          <div key={index} className="movie-card">
            <img
              src={movie.Poster}
              className="movie-poster"
            />
            <p>{movie.Title}</p>
            <p>({movie.Year})</p>
            <p>IMDb Rating: {movie.imdbRating}</p>
            <p>{movie.Awards}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;