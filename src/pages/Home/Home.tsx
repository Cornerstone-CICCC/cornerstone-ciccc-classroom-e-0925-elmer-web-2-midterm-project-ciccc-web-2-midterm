import React from "react";
import { useTrendingMovies } from "./hooks";
import { MovieCard } from "@/components/MovieCard/MovieCard";

export const Home: React.FC = () => {
  const { data, isLoading, error } = useTrendingMovies();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <h1>Trending Movies</h1>
      <div>
        {data?.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
};
