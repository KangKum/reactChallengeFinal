const urlNowPlaying = "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1";
const urlTopRated = "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1";
const urlPopular = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
const urlUpcoming = "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1";
const urlTvAiringToday = "https://api.themoviedb.org/3/tv/airing_today?language=en-US&page=1";
const urlTvOnTheAir = "https://api.themoviedb.org/3/tv/on_the_air?language=en-US&page=1";
const urlTvPopular = "https://api.themoviedb.org/3/tv/popular?language=en-US&page=1";
const urlTvTopRated = "https://api.themoviedb.org/3/tv/top_rated?language=en-US&page=1";
const urlSearch = "https://api.themoviedb.org/3/search/keyword?page=1";
const urlMultiSearch = "https://api.themoviedb.org/3/search/multi?include_adult=false&language=en-US&page=1";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODY2MmM4ODVhY2ExOTRkNDJhM2JhNTA0ZjhiYzAxMiIsIm5iZiI6MTc1NzY1NDYyMC4wMTUsInN1YiI6IjY4YzNhZTVjNGU0MDVkMWM1ZjdjZTQ5ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Vr-BVKLtVzvsvXsS5W00OKu-x5SLgYYgGiFKAtl-KMU",
  },
};

export const fetchDataNowPlaying = () => {
  return fetch(urlNowPlaying, options).then((res) => res.json());
};
export const fetchDataTopRated = () => {
  return fetch(urlTopRated, options).then((res) => res.json());
};
export const fetchDataPopular = () => {
  return fetch(urlPopular, options).then((res) => res.json());
};
export const fetchDataUpcoming = () => {
  return fetch(urlUpcoming, options).then((res) => res.json());
};

export const fetchDataTvAiringToday = () => {
  return fetch(urlTvAiringToday, options).then((res) => res.json());
};
export const fetchDataTvOnTheAir = () => {
  return fetch(urlTvOnTheAir, options).then((res) => res.json());
};
export const fetchDataTvPopular = () => {
  return fetch(urlTvPopular, options).then((res) => res.json());
};
export const fetchDataTvTopRated = () => {
  return fetch(urlTvTopRated, options).then((res) => res.json());
};

export const fetchDataSearch = (keyword: string) => {
  return fetch(`${urlSearch}&query=${keyword}`, options).then((res) => res.json());
};
export const fetchDataMultiSearch = (keyword: string) => {
  return fetch(`${urlMultiSearch}&query=${keyword}`, options).then((res) => res.json());
};

export interface IData {
  page: number;
  results: {
    id: number;
    title?: string;
    name?: string;
    backdrop_path: string;
    overview: string;
    poster_path: string;
    media_type?: string;
  }[];
}
