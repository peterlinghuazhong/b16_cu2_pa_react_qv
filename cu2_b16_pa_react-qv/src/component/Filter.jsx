function Filter({
  searchkeyword,
  genre,
  type,
  years,
  onShowChange,
  onGenre,
  onTypes,
  onYears,
  onSortChange,
}) {
  return (
    <div className="filters">
      {/* Search input */}
      <input
        className="form-control"
        placeholder="Search by title"
        value={searchkeyword}
        onChange={onShowChange}
      />

      {/* Category selector */}
      <select className="form-control" onChange={onGenre}>
        <option value="">All Genres</option>
        {genre.map((gen) => (
          <option key={gen} value={gen}>
            {gen}
          </option>
        ))}
      </select>

      {/* Difficulty selector */}
      <select className="form-control" onChange={onTypes}>
        <option value="">All types</option>
        {type.map((ty) => (
          <option key={ty} value={ty}>
            {ty}
          </option>
        ))}
      </select>

      {/*Year selector */}
      <select className="form-control" onChange={onYears}>
        <option value="">All year</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Sort selector */}
      <select className="form-control" onChange={onSortChange}>
        <option value="">Sort by</option>
        <option value="title">sort by title</option>
        <option value="sort by year">sort by year</option>
      </select>
    </div>
  );
}

export default Filter;
