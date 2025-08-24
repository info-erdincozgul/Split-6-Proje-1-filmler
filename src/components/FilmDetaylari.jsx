import React from 'react';
import { Link } from 'react-router-dom';

export default function FilmDetayları(props) {
  const { id, title, director, metascore } = props.movie;

  return (
    <div className="movie-card">
      <Link to={`/filmler/${id}`}>
        <h2>{title}</h2>
        <div className="movie-director">
          Director: <em>{director}</em>
        </div>
        <div className="movie-metascore">
          Metascore: <strong>{metascore}</strong>
        </div>
      </Link>
    </div>
  );
}
