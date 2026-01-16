import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchShows that fetches the courses from the API
  - create a function fetchGenres that fetches the categories from the API
  - create a function fetchTypes that fetches the difficulties from the API
  - create a function fetchYears that fetches the prices from the API
*/

// Base URL for the API
const API_URL = "http://localhost:5124";

export const fetchShows = async (search, genre, type, year, sort) => {
  try {
    console.log(year);
    const response = await axios.get(`${API_URL}/shows`, {
      params: {
        search: search || undefined,
        genre: genre === "All genre" ? "" : genre,
        type: type === "All type" ? "" : type,
        year: year === "All year" ? "" : year,
        sort: sort === "Sort by" ? "" : sort,
      },
    });
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchCategories that fetches the categories from the API
export const fetchGenres = async (genres) => {
  try {
    const response = await axios.get(API_URL + "/genres", {
      genres,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchDifficulties that fetches the difficulties from the API
export const fetchTypes = async () => {
  try {
    const response = await axios.get(API_URL + "/types");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchyear that fetches the prices from the API
export const fetchYears = async (year) => {
  try {
    year;
    const response = await axios.get(API_URL + "/years");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
