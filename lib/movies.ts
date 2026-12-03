/**
 * Prepared for: Lin Shi (AI-assisted implementation; review before submission)
 * Date: 2026-12-02
 * This module provides the CRUD operations for the movies table.
 * It accepts movie details and unique identifiers from the user interface.
 * It sends requests through the signed-in user's Supabase client.
 * It relies on database row-level security to enforce access permissions.
 * It returns movie records or throws errors for the calling component to display.
 */
import { getSupabase } from "./supabase";

export type MovieInput = {
  title: string;
  actors: string[];
  release_year: number;
};

export type Movie = MovieInput & {
  id: string;
  created_at: string;
};

const columns = "id,title,actors,release_year,created_at";

// Normalize inputs and enforce basic rules even if the form is bypassed.
// The form team's Zod schema and database constraints remain separate checks.
function validateMovie(movie: MovieInput): MovieInput {
  const title = movie.title.trim();
  const actors = movie.actors.map((actor) => actor.trim());
  if (!title) throw new Error("Movie title is required.");
  if (actors.length === 0 || actors.some((actor) => !actor)) {
    throw new Error("Enter at least one actor and remove blank actor names.");
  }
  if (!Number.isInteger(movie.release_year) ||
      movie.release_year < 1888 || movie.release_year > 2100) {
    throw new Error("Release year must be an integer between 1888 and 2100.");
  }
  return { title, actors, release_year: movie.release_year };
}

// Read the shared movie catalogue using the current user's session.
export async function getMovies(): Promise<Movie[]> {
  const client = getSupabase();
  const { data: auth, error: authError } = await client.auth.getUser();
  if (authError || !auth.user) throw new Error("Please sign in to view movies.");
  const { data, error } = await client.from("movies").select(columns).order("title");
  if (error) throw new Error(error.message);
  return data as Movie[];
}

// Insert a movie and return the generated record.
export async function addMovie(movie: MovieInput): Promise<Movie> {
  const { data, error } = await getSupabase().from("movies")
    .insert(validateMovie(movie)).select(columns).single();
  if (error) throw new Error(error.message);
  return data as Movie;
}

// Update only the movie matching the given identifier.
export async function updateMovie(id: string, movie: MovieInput): Promise<Movie> {
  const { data, error } = await getSupabase().from("movies")
    .update(validateMovie(movie)).eq("id", id).select(columns).single();
  if (error) throw new Error(error.message);
  return data as Movie;
}

// Confirm that exactly one movie was deleted; an RLS denial cannot appear successful.
export async function deleteMovie(id: string): Promise<void> {
  const { error } = await getSupabase().from("movies")
    .delete().eq("id", id).select("id").single();
  if (error) throw new Error(error.message);
}
