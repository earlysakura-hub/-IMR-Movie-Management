
/*
  Name: IMR Movie Rental Application
  Date: December 4, 2026 revision

  Description:
  This module manages movie records.
  It allows movies to be added, viewed, updated, and deleted.
  Movie information is stored in an array temporarily.
  Supabase will be connected later.
*/

import { validateMovie, type MovieInput } from "./movieValidation";

// Movie record type
export type Movie = MovieInput & {
  id: number;
};

// Temporary movie storage
const movies: Movie[] = [];

// Used to give each movie a unique ID
let nextId = 1;

// Get all movies
export function getMovies(): Movie[] {
  return [...movies];
}

// Add a new movie
export function addMovie(movie: MovieInput): Movie {
  const result = validateMovie(movie);

  if (!result.success) {
    throw new Error(
      result.error.issues.map(issue => issue.message).join(" ")
    );
  }

  const newMovie: Movie = {
    id: nextId++,
    title: result.data.title,
    actors: result.data.actors,
    release_year: result.data.release_year,
  };

  movies.push(newMovie);

  return newMovie;
}

// Update an existing movie
export function updateMovie(
  id: number,
  updatedMovie: MovieInput
): Movie | null {
  const result = validateMovie(updatedMovie);

  if (!result.success) {
    throw new Error(
      result.error.issues.map(issue => issue.message).join(" ")
    );
  }

  const movieIndex = movies.findIndex((movie) => movie.id === id);

  if (movieIndex === -1) {
    return null;
  }

  const movie: Movie = {
    id: id,
    title: result.data.title,
    actors: result.data.actors,
    release_year: result.data.release_year,
  };

  movies[movieIndex] = movie;

  return movie;
}

// Delete a movie
export function deleteMovie(id: number): boolean {
  const movieIndex = movies.findIndex((movie) => movie.id === id);

  if (movieIndex === -1) {
    return false;
  }

  movies.splice(movieIndex, 1);

  return true;
}
