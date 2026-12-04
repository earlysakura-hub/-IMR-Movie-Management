/**
 * Original validation: Adeeb. Integration review: Lin Shi (AI-assisted).
 * Date: December 4, 2026.
 * This schema defines acceptable movie information.
 * It accepts a title, actor names, and release year.
 * It trims text and rejects missing or invalid fields.
 * It returns normalized movie data or a list of validation errors.
 * The same rules are used by the form and database helpers.
 */
import { z } from "zod";

// Movie validation schema
export const movieSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { error: "Please enter a movie title." })
    .max(100, { error: "Movie title must be under 100 characters." }),

  actors: z
    .array(z.string().trim().min(1, { error: "Please enter an actor name." }))
    .min(1, { error: "Please enter at least one actor." }),

  release_year: z
    .number()
    .int({ error: "Release year must be a whole number." })
    .min(1888, { error: "Release year must be 1888 or later." })
    .max(new Date().getFullYear(), {
      error: "Release year cannot be in the future.",
    }),
});

// Movie input type
export type MovieInput = z.infer<typeof movieSchema>;

// Validate movie information
export function validateMovie(movie: MovieInput) {
  return movieSchema.safeParse(movie);
}
