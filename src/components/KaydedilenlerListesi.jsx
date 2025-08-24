import React from 'react';
import { useHistory } from 'react-router-dom';

export default function KaydedilenlerListesi(props) {
  let history = useHistory();

  function handleClick() {
    history.push('/');
  }

  return (
    <div className="saved-list">
      <h3>Kaydedilen Filmler:</h3>
      {props.list.map((movie, index) => (
        <span key={index} className="saved-movie">
          {movie.title}
        </span>
      ))}
      <div className="home-button">
        <button type="button" onClick={handleClick}>
          Anasayfa
        </button>
      </div>
    </div>
  );
}
