export default function AnimeDetails({ selectedAnime, onAddFavorite, isFavorite }) {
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
