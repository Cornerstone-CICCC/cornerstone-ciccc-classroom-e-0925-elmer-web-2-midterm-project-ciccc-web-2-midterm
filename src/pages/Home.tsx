import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { fetchTrendingMovies, fetchTrendingTV } from "@/api/tmdb";
import { MovieCard } from "@/components/movie-card";
import type { Movie, TVShow, TrendingResponse } from "@/api/types";

// eslint-disable-next-line react-refresh/only-export-components
export const homeLoader = async () => {
  const [moviesData, tvData] = await Promise.all([
    fetchTrendingMovies(),
    fetchTrendingTV(),
  ]);
  return { moviesData, tvData };
};

export const Home = () => {
  const { moviesData, tvData } = useLoaderData() as {
    moviesData: TrendingResponse<Movie>;
    tvData: TrendingResponse<TVShow>;
  };

  // You should implement this logic in other way
  const [visibleMovies, setVisibleMovies] = useState(5);
  const [visibleTV, setVisibleTV] = useState(5);

  const handleShowMoreMovies = () => {
    setVisibleMovies((prev) => prev + 5);
  };
  const handleShowMoreTV = () => {
    setVisibleTV((prev) => prev + 5);
  };

  return (
    <div className="space-y-12">
      <section>
        <h2 className="mb-6 border-l-4 border-sky-500 pl-4 text-3xl font-bold text-gray-800 dark:text-white">
          Trending Movies
        </h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {moviesData.results.slice(0, visibleMovies).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        {visibleMovies < moviesData.results.length && (
          <div className="mt-8 flex justify-center">
            <Button onClick={handleShowMoreMovies} variant="outline" size="lg">
              Show More
            </Button>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-6 border-l-4 border-sky-500 pl-4 text-3xl font-bold text-gray-800 dark:text-white">
          Trending TV Shows
        </h2>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {tvData.results.slice(0, visibleTV).map((show) => (
            <MovieCard key={show.id} movie={show} />
          ))}
        </div>
        {visibleTV < tvData.results.length && (
          <div className="mt-8 flex justify-center">
            <Button onClick={handleShowMoreTV} variant="outline" size="lg">
              Show More
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};
