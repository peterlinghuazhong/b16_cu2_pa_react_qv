function ShowGrid({ shows, search, genre, type, year }) {
  if (!shows || shows.length === 0) {
    return <h2>No shows found</h2>;
  }

  return (
    <div className="shows-grid">
      {shows.map(
        (shows) =>
          shows.title.toLowerCase().includes(search.toLowerCase()) &&
          (genre === "" || shows.genre === genre) &&
          (type === "" || shows.type === type) &&
          (year === "" || shows.year === year) && (
            <div key={shows.title} className="shows-card">
              <p>Genre: {shows.genre}</p>
              <h2>{shows.title}</h2>
              <p>Type: {shows.type}</p>
              <p>Year: {shows.year}</p>
            </div>
          )
      )}
    </div>
  );
}

export default ShowGrid;
