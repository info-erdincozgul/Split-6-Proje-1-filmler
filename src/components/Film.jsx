import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom/cjs/react-router-dom.min';
import { movies } from '../sahteVeri';

export default function Film(props) {
  const { KaydedilenlerListesineEkle } = props;
  const [movie, setMovie] = useState(null);

  let { id } = useParams();

  useEffect(() => {
    if (id) {
      const movieId = Number(id);
      const filmiBul = movies.find((element) => element.id === movieId);
      setMovie(filmiBul);
    }
  }, [id]);

  if (!movie) {
    return <div>Film bilgisi yükleniyor...</div>;
  }

  const { title, director, metascore, stars } = movie;
  return (
    <div className="save-wrapper">
      <div className="movie-card">
        <p>Film ID: {id}</p>
        <h2>{title}</h2>
        <div className="movie-director">
          Director: <em>{director}</em>
        </div>
        <div className="movie-metascore">
          Metascore: <strong>{metascore}</strong>
        </div>
        <h3>Actors</h3>

        {stars.map((star) => (
          <div key={star} className="movie-star">
            {star}
          </div>
        ))}
      </div>
    
      <div className="save-button">
        <button onClick={() => KaydedilenlerListesineEkle(movie)}>
          Kaydet
        </button>
      </div>
    </div>
  );
}
