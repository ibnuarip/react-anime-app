import { useState } from 'react';
import './App.css';

const animesData = [
  {
    mal_id: 21,
    title: 'One Piece',
    year: 1999,
    image: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg',
    score: 8.71,
    synopsis:
      'Barely surviving in a barrel after passing through a terrible whirlpool at sea, carefree Monkey D. Luffy ends up aboard a ship under attack by fearsome pirates. Despite being a naive-looking teenager, he is not to be underestimated. Unmatched in battle, Luffy is a pirate himself who resolutely pursues the coveted One Piece treasure and the King of the Pirates title that comes with it.',
  },
  {
    mal_id: 20,
    title: 'Naruto',
    year: 2002,
    image: 'https://cdn.myanimelist.net/images/anime/13/17405.jpg',
    score: 8.71,
    synopsis:
      "Moments prior to Naruto Uzumaki's birth, a huge demon known as the Kyuubi, the Nine-Tailed Fox, attacked Konohagakure, the Hidden Leaf Village, and wreaked havoc. In order to put an end to the Kyuubi's rampage, the leader of the village, the Fourth Hokage, sacrificed his life and sealed the monstrous beast inside the newborn Naruto.",
  },
  {
    mal_id: 269,
    title: 'Bleach',
    year: 2004,
    image: 'https://cdn.myanimelist.net/images/anime/3/40451.jpg',
    score: 8.71,
    synopsis:
      "Ichigo Kurosaki is an ordinary high schooler—until his family is attacked by a Hollow, a corrupt spirit that seeks to devour human souls. It is then that he meets a Soul Reaper named Rukia Kuchiki, who gets injured while protecting Ichigo's family from the assailant.",
  },
  {
    mal_id: 31964,
    title: 'Boku no Hero Academia',
    year: 2016,
    image: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg',
    score: 8.71,
    synopsis:
      'The appearance of "quirks", newly discovered super powers, has been steadily increasing over the years, with 80 percent of humanity possessing various abilities from manipulation of elements to shapeshifting. This leaves the remainder of the world completely powerless, and Izuku Midoriya is one such individual.',
  },
];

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

function NavBar({ children }) {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍥</span>
      <h1>WeeBoo</h1>
      <span role="img">🍥</span>
    </div>
  );
}

function Search({ query, setQuery, children }) {
  return (
    <div className="search-container">
      <input
        className="search"
        type="text"
        placeholder="Search anime..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {children}
    </div>
  );
}

function NumResult({ animes }) {
  return (
    <p className="search-results">
      Found <strong>{animes.length}</strong> results
    </p>
  );
}

function Main({ children }) {
  return (
    <main className="main">
      {children}
    </main>
  );
}

function Box({ title, children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <div className="box-title">
        {title && <h2>{title}</h2>}
        <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? '–' : '+'}
        </button>
      </div>
      {isOpen && children}
    </div>
  );
}

function AnimeList({ animes, onSelectedAnime }) {
  return (
    <ul className="list">
      {animes?.map((anime) => (
        <Anime key={anime.mal_id} anime={anime} onSelectedAnime={onSelectedAnime} />
      ))}
    </ul>
  );
}

function Anime({ anime, onSelectedAnime }) {
  return (
    <li onClick={() => onSelectedAnime(anime.mal_id)}>
      <img src={anime.image} alt={`${anime.title} cover`} />
      <div className="anime-info">
        <h3>{anime.title}</h3>
        <p>
          <span className="badge">{anime.year}</span>
          <span>⭐ {anime.score}</span>
        </p>
      </div>
    </li>
  );
}

function AnimeDetails({ selectedAnime, onAddFavorite, isFavorite }) {
  if (!selectedAnime) return <div className="details"><p className="loader">Select an anime to see details</p></div>;

  return (
    <div className="details">
      <header>
        <img src={selectedAnime.image} alt={`${selectedAnime.title} cover`} />
        <div className="details-overview">
          <h2>{selectedAnime.title}</h2>
          <p>
            <span className="badge">{selectedAnime.year}</span>
            <span>⭐ {selectedAnime.score}</span>
          </p>
          <button
            className="btn-action"
            onClick={() => onAddFavorite(selectedAnime)}
          >
            {isFavorite ? '❤️ In Favorites' : '🤍 Add to Favorites'}
          </button>
        </div>
      </header>
      <section>
        <em>{selectedAnime.synopsis}</em>
      </section>
    </div>
  );
}


