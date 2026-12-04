// Based on Adeeb's validation samples; assertions added during integration.
import assert from "node:assert/strict";
import { test } from "node:test";
import { validateMovie } from "../lib/movieValidation";

const valid = { title: "Inception", actors: ["Leonardo DiCaprio"], release_year: 2010 };
test("valid movie and normalized text", () => {
  const result = validateMovie({ ...valid, title: " Inception " });
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.title, "Inception");
});
test("invalid input is rejected", () => {
  for (const input of [
    { ...valid, title: "" },
    { ...valid, title: "   " },
    { ...valid, actors: [] },
    { ...valid, actors: [" "] },
    { ...valid, release_year: 1800 },
    { ...valid, release_year: 2010.5 },
    { ...valid, release_year: new Date().getFullYear() + 1 },
  ]) assert.equal(validateMovie(input).success, false);
});
