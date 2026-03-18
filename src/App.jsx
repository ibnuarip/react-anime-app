import { useState } from 'react';
import './App.css';

// Data
import { animesData } from './data/animesData';

// Components
import NavBar from './components/NavBar';
import Search from './components/Search';
import NumResult from './components/NumResult';
import Main from './components/Main';
import Box from './components/Box';
import AnimeList from './components/AnimeList';
import AnimeDetails from './components/AnimeDetails';

export default function App() {
  const [animes, setAnimes] = useState(animesData);
  const [query, setQuery] = useState('');
  const [selectedAnime, setSelectedAnime] = useState(animes[0]);
  const [favorites, setFavorites] = useState([]);

  function handleSelectedAnime(id) {
    const newAnime = animes.find((anime) => anime.mal_id === id);
    setSelectedAnime(newAnime);
  }

  function handleAddFavorite(anime) {
    if (favorites.some((fav) => fav.mal_id === anime.mal_id)) return;
    setFavorites((favs) => [...favs, anime]);
  }

  function handleRemoveFavorite(id) {
    setFavorites((favs) => favs.filter((anime) => anime.mal_id !== id));
  }

  const filteredAnimes = animes.filter((anime) =>
    anime.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery}>
          <NumResult animes={filteredAnimes} />
        </Search>
      </NavBar>
      <Main>
        <Box title="Anime List">
          <AnimeList animes={filteredAnimes} onSelectedAnime={handleSelectedAnime} />
        </Box>
        <Box title="Anime Details">
          <AnimeDetails
            selectedAnime={selectedAnime}
            onAddFavorite={handleAddFavorite}
            isFavorite={favorites.some((fav) => fav.mal_id === selectedAnime?.mal_id)}
          />
        </Box>
        {favorites.length > 0 && (
          <Box title="Favorites">
            <AnimeList animes={favorites} onSelectedAnime={handleSelectedAnime} />
          </Box>
        )}
      </Main>
    </>
  );
}


