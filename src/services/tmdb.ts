import type {
  Movie,
  TVShow,
  MultiSearchResult,
  TrendingResponse,
} from "./types";

const BASE_URL = "https://developer.themoviedb.org/reference";
const API_KEY = import.meta.env.API_KEY;

const getHeaders = () => {
  return {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  };
};

const fetchFromTMDB = async <T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> => {
  if (!API_KEY) {
    throw new Error("TMDB API Key is missing");
  }

  const queryParams = new URLSearchParams({
    api_key: API_KEY,
    language: "en-US",
    ...params,
  });

  const url = `${BASE_URL}${endpoint}?${queryParams.toString()}`;

  const response = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(
      `TMDB API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
};

export const fetchTrendingMovies = async (
  timeWindow: "day" | "week" = "day"
): Promise<TrendingResponse<Movie>> => {
  return fetchFromTMDB<TrendingResponse<Movie>>(
    `/trending/movie/${timeWindow}`
  );
};

export const fetchTrendingTV = async (
  timeWindow: "day" | "week" = "day"
): Promise<TrendingResponse<TVShow>> => {
  return fetchFromTMDB<TrendingResponse<TVShow>>(`/trending/tv/${timeWindow}`);
};

export const searchMulti = async (
  query: string,
  page: number = 1
): Promise<TrendingResponse<MultiSearchResult>> => {
  return fetchFromTMDB<TrendingResponse<MultiSearchResult>>("/search/multi", {
    query,
    page: page.toString(),
    include_adult: "false",
  });
};
