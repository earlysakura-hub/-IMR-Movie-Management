// AI sample data to test movie management functions

import { getMovies, addMovie, updateMovie, deleteMovie } from "../lib/movies";

// Test 1 - Add movie
console.log("Test 1 - Add movie:");

const movie = addMovie({
  title: "The Dark Knight",
  actors: ["Christian Bale", "Heath Ledger"],
  release_year: 2008,
});

console.log(movie);

// Test 2 - Get movies
console.log("\nTest 2 - Get movies:");
console.log(getMovies());

// Test 3 - Update movie
console.log("\nTest 3 - Update movie:");

const updatedMovie = updateMovie(movie.id, {
  title: "The Dark Knight Returns",
  actors: ["Christian Bale"],
  release_year: 2012,
});

console.log(updatedMovie);

// Test 4 - Delete movie
console.log("\nTest 4 - Delete movie:");
console.log(deleteMovie(movie.id));

// Test 5 - Get movies after deletion
console.log("\nTest 5 - Get movies after deletion:");
console.log(getMovies());
