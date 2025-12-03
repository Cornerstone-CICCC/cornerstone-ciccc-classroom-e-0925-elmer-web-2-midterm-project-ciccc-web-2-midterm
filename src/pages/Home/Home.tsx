import React from "react";
import { useTrendingMovies } from "./hooks";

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
      <h1>Home</h1>
      <div>
        {data?.results.map((movie) => (
          <div key={movie.id}>{movie.title}</div>
        ))}
      </div>
    </>
  );
};
