import './App.css';
import { RiMovie2Line } from "react-icons/ri";
import MovieComponents from './movieComponents';
import { useState, useEffect } from 'react';

function App() {
  const [movies, setMovies] = useState([]);
  const [movieInput, setMovieInput] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  // fetch movies from backend
  useEffect(() => {
    fetch("http://localhost:5000/movies")
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error("Error fetching movies:", err));
  }, []);

  // handle typing in search box
  const handleInputChange = (e) => {
    const value = e.target.value;
    setMovieInput(value);

    if (value.trim() === "") {
      setSuggestions([]); // clear suggestions when input is empty
    } else {
      const results = movies.filter(m =>
        m.title.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(results);
    }
  };

  // search button or Enter key
  const handleSearchTask = () => {
    setHasSearched(true);
    if (movieInput.trim() !== '') {
      const results = movies.filter(m =>
        m.title.toLowerCase().includes(movieInput.toLowerCase())
      );
      setMovies(results);
      setSuggestions([]); // clear dropdown after search
    } else {
      // reload all movies from backend
      fetch("http://localhost:5000/movies")
        .then(res => res.json())
        .then(data => setMovies(data));
      setHasSearched(false);
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearchTask();
  };

  const handleReset = () => {
    fetch("http://localhost:5000/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
    setMovieInput('');
    setHasSearched(false);
    setSuggestions([]);
  };

  return (
    <>
      <div className='cinescope-container'>
        <h1 className='cine-title'>
          <RiMovie2Line className='cine-icon'/>
          CineScope
        </h1>

        <input
          className='cine-input-box'
          type="search"
          placeholder="Search your favorite movie here"
          value={movieInput}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />

        {/* Suggestions dropdown */}
        {suggestions.length > 0 && (
          <ul className="suggestions-list">
            {suggestions.map((movie, index) => (
              <li 
                key={index} 
                onClick={() => {
                  setMovieInput(movie.title);
                  setSuggestions([]); // clear after selecting
                }}
              >
                {movie.title}
              </li>
            ))}
          </ul>
        )}

        <button className='search-button' onClick={handleSearchTask}>
          Search
        </button>
        <button className='reset-button' onClick={handleReset}>
          Reset
        </button>
      </div>

      <MovieComponents
        movies={movies}
        movieInput={movieInput}
        hasSearched={hasSearched}
      />
    </>
  );
}

export default App;
