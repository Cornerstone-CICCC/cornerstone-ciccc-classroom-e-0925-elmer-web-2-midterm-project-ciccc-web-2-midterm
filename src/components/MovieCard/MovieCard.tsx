import React from "react";
import type { Movie } from "@/api/types";

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition-shadow m-2">
      <h3 className="font-bold text-lg">{movie.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-3">{movie.overview}</p>
    </div>
  );
};
