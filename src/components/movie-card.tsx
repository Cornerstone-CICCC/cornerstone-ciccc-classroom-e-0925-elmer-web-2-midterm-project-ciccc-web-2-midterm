import type { Movie, TVShow } from "@/api/types.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui";

interface MovieCardProps {
  movie: Movie | TVShow;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const title = "title" in movie ? movie.title : movie.name;
  const releaseDate =
    "release_date" in movie ? movie.release_date : movie.first_air_date;
  const posterPath = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Image";
  const backdropPath = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : posterPath;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="group relative cursor-pointer overflow-hidden rounded bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-gray-800">
          <div className="aspect-2/3 overflow-hidden">
            <img
              src={posterPath}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div className="group-hover p-4">
            <h3 className="truncate text-lg font-bold text-gray-900 dark:text-white">
              {title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {releaseDate ? new Date(releaseDate).getFullYear() : "N/A"}
            </p>
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="max-h-[80vh] overflow-y-auto border-gray-200 bg-white sm:max-w-2xl dark:border-gray-800 dark:bg-gray-900">
        <DialogHeader>
          <div className="mb-4 overflow-hidden rounded-lg">
            <img
              src={backdropPath}
              alt={title}
              className="h-auto w-full object-cover"
            />
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </DialogTitle>
          <DialogDescription className="text-gray-500 dark:text-gray-400">
            {releaseDate ? new Date(releaseDate).getFullYear() : "N/A"}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            {movie.overview}
          </p>
          {movie.vote_average > 0 && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 dark:text-white">
                Rating:
              </span>
              <span className="rounded bg-yellow-100 px-2.5 py-0.5 text-sm font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                {Math.round(movie.vote_average * 10) / 10} / 10
              </span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
