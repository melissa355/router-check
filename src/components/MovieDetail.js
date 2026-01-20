import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';
import './MovieDetail.css';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail">
        <div className="movie-detail-container">
          <h2>Film non trouvé</h2>
          <button onClick={() => navigate('/')} className="back-button">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <div className="movie-detail-container">
        <button onClick={() => navigate('/')} className="back-button">
          ← Retour à l'accueil
        </button>
        
        <div className="movie-detail-content">
          <div className="movie-detail-header">
            <h1>{movie.title}</h1>
          </div>

          <div className="movie-detail-body">
            <div className="movie-description">
              <h2>Description</h2>
              <p>{movie.description}</p>
            </div>

            <div className="movie-trailer">
              <h2>Bande-annonce</h2>
              <div className="trailer-container">
                <iframe
                  src={movie.trailer}
                  title={`Bande-annonce de ${movie.title}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="trailer-iframe"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;

