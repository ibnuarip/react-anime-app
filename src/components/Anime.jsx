export default function Anime({ anime, onSelectedAnime }) {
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
