import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <h1>🎬 Ma Collection de Films</h1>
        <p>Découvrez nos films et regardez les bandes-annonces</p>
      </header>
      <div className="movies-grid">
        {movies.map(movie => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
            <div className="movie-card-image">
              <img src={movie.image} alt={movie.title} />
            </div>
            <div className="movie-card-content">
              <h3>{movie.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;

