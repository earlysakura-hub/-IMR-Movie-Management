// AI sample data to test error handling in movie management functions
import { getMovies, addMovie, updateMovie, deleteMovie } from "../lib/movies";

// Test 1 - Empty title
console.log("Test 1 - Empty title:");

try {
  addMovie({
    title: "",
    actors: ["Christian Bale"],
    release_year: 2008,
  });
} catch (error) {
  console.log((error as Error).message);
}

// Test 2 - No actors
console.log("\nTest 2 - No actors:");

try {
  addMovie({
    title: "Inception",
    actors: [],
    release_year: 2010,
  });
} catch (error) {
  console.log((error as Error).message);
}

// Test 3 - Update nonexistent movie
console.log("\nTest 3 - Update nonexistent movie:");

console.log(
  updateMovie(999, {
    title: "Inception",
    actors: ["Leonardo DiCaprio"],
    release_year: 2010,
  }),
);

// Test 4 - Delete nonexistent movie
console.log("\nTest 4 - Delete nonexistent movie:");
console.log(deleteMovie(999));

// Test 5 - Add multiple movies
console.log("\nTest 5 - Add multiple movies:");

addMovie({
  title: "Inception",
  actors: ["Leonardo DiCaprio"],
  release_year: 2010,
});

addMovie({
  title: "Interstellar",
  actors: ["Matthew McConaughey"],
  release_year: 2014,
});

console.log(getMovies());
