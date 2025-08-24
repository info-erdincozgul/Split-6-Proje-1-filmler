import React, { useState } from 'react';
import { movies } from './sahteVeri.js';
import { Switch, Route } from 'react-router-dom';
import FilmListesi from './components/FilmListesi.jsx';
import Film from './components/Film.jsx';

import KaydedilenlerListesi from './components/KaydedilenlerListesi';

export default function App() {

  const [kaydedilmisFilmler, setKaydedilmisFilmler] = useState([]);
  const [filmListesi, setFilmListesi] = useState(movies);

  const KaydedilenlerListesineEkle = (movie) => {
    
    const filmKontrolEt = kaydedilmisFilmler.some(
      (film) => film.id === movie.id
    );
    if (!filmKontrolEt) {
      setKaydedilmisFilmler((kaydedilmisFilmler) => [
        ...kaydedilmisFilmler,
        movie,
      ]);
    }
  };

  return (
    <div>
      <KaydedilenlerListesi list={kaydedilmisFilmler} />
      {
        <Switch>
          <Route exact path="/">
            <FilmListesi movies={filmListesi} />
          </Route>
          <Route path="/filmler/:id">
            <Film KaydedilenlerListesineEkle={KaydedilenlerListesineEkle} />
          </Route>
        </Switch>
      }
    </div>
  );
}
