
import './App.css';
import { useState } from 'react';

function MovieComponents({ movies }) {
  const [activeTrailer, setActiveTrailer] = useState(null);

  return (
    <div className="movies-grid">
      {movies.map((movie, index) => (
        <div key={index} className="movie-card">
          <img src={movie.imageURL} alt={movie.title} className="movie-poster" />
          <h2>{movie.title} ({movie.year})</h2>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Genre:</strong> {movie.genre.join(", ")}</p>
          <p><strong>Rating:</strong> {movie.rating}</p>
          <p className="movie-plot">{movie.plot}</p>

          <button onClick={() => setActiveTrailer(movie.videoURL)}>
            ▶ Play Trailer
          </button>
        </div>
      ))}

      {activeTrailer && (
        <div className="modal">
          <div className="modal-content">
            <iframe
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${activeTrailer.split("v=")[1] || activeTrailer.split("/").pop()}`}
              title="Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button onClick={() => setActiveTrailer(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}


export default MovieComponents;

