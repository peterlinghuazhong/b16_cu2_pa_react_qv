import { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchShows, fetchGenres, fetchTypes, fetchYears functions from the utils/api.js file
*/
import { fetchShows, fetchTypes, fetchGenres, fetchYears } from "./utils/api";
import ShowGrid from "./component/ShowGrid";
import Filter from "./component/Filter";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the shows, genre, types, and years */
  const [shows, setShows] = useState([]);
  const [genres, setGenres] = useState([]);
  const [types, setTypes] = useState([]);
  const [years, setYears] = useState([]);

  // - use useState to store the data for the category, difficulty, price, search, and sort
  const [genre, setGenre] = useState("");
  const [type, setType] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState(""); // sorting only
  const [search, setSearch] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the shows using the fetchShows function
  - use useEffect to fetch the data for the genre using the fetchGenres function
  - use useEffect to fetch the data for the types using the fetchTypes function
  - use useEffect to fetch the data for the years using the fetchYears function
  */
  useEffect(() => {
    fetchGenres().then(setGenres);
    fetchTypes().then(setTypes);
    fetchYears().then(setYears);
  }, []);

  useEffect(() => {
    fetchShows(search, genre, type, year, sort).then(setShows);
  }, [search, genre, type, year, sort]);

  return (
    <div className="app">
      <h1>Netflix shows</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <Filter
        search={search}
        genre={genres}
        type={types}
        years={years}
        onShowChange={(e) => setSearch(e.target.value)}
        onGenre={(e) => setGenre(e.target.value)}
        onTypes={(e) => setType(e.target.value)}
        onYears={(e) => setYear(e.target.value)}
        onSortChange={(e) => setSort(e.target.value)}
      />

      {/*
      INSTRUCTIONS:
      - Display the shows in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Show category
        - Show title
        - Show difficulty
        - Show price
      - If no shows are found, display a message saying "No shows found"
      */}
      <ShowGrid
        shows={shows}
        search={search}
        genre={genre}
        type={type}
        year={year}
      />
    </div>
  );
}

export default App;
