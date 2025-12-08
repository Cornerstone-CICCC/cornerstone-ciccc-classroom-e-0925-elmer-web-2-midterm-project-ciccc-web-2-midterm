import { useLoaderData, useSearchParams } from "react-router-dom";
import { MovieCard } from "@/components/movie-card";
import {
  searchMulti,
  type Movie,
  type TVShow,
  type TrendingResponse,
} from "@/api";

// eslint-disable-next-line react-refresh/only-export-components
export const searchResultsLoader = async ({
  request,
}: {
  request: Request;
}) => {
  const url = new URL(request.url);
  const query = url.searchParams.get("q");
  if (!query) return null;
  return searchMulti(query);
};

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const data = useLoaderData() as TrendingResponse<Movie | TVShow> | null;

  if (!query) {
    return (
      <div className="mt-10 text-center text-gray-500">
        Please enter a search term.
      </div>
    );
  }

  const results = data?.results?.filter(
    (item: Movie | TVShow) =>
      item.media_type === "movie" || item.media_type === "tv",
  ) as (Movie | TVShow)[];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
        Search Results for &quot;{query}&quot;
      </h2>
      {results && results.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      ) : (
        <div className="mt-10 text-center text-gray-500 dark:text-gray-400">
          No results found.
        </div>
      )}
    </div>
  );
};
