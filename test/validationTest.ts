// AI Sample data to test validation

import { validateMovie, type MovieInput } from "../lib/movieValidation";

// Test 1 - Valid movie
const movie1: MovieInput = {
  title: "The Dark Knight",
  actors: ["Christian Bale", "Heath Ledger"],
  release_year: 2008,
};

console.log("Test 1 - Valid movie:");
console.log(validateMovie(movie1));

// Test 2 - Empty title
const movie2: MovieInput = {
  title: "",
  actors: ["Christian Bale"],
  release_year: 2008,
};

console.log("\nTest 2 - Empty title:");
console.log(validateMovie(movie2));

// Test 3 - No actors
const movie3: MovieInput = {
  title: "Inception",
  actors: [],
  release_year: 2010,
};

console.log("\nTest 3 - No actors:");
console.log(validateMovie(movie3));

// Test 4 - Invalid release year
const movie4: MovieInput = {
  title: "Inception",
  actors: ["Leonardo DiCaprio"],
  release_year: 1800,
};

console.log("\nTest 4 - Invalid year:");
console.log(validateMovie(movie4));
