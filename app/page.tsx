/**
 * Name: [Xzander Perez]
 * Date: December 4, 2026
 * Description: This component displays the main movie catalog page for the 
 * Internet Movies Rental Company (IMR). It allows users to search for movies, 
 * add new movies, edit existing ones, and delete movies from the list. 
 * It also includes a banner at the top, a search bar, 
 * and a grid of movie cards showing each movie's title, actors, and release year.
 */

"use client";

import { useState } from "react";
import MovieFormModal from "@/components/MovieFormModal";

// Initial mock movie dataset (ready to be replaced by Supabase data later)
const INITIAL_MOVIES = [
  {
    id: 1,
    title: "Inception",
    actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    releaseYear: 2010,
  },
  {
    id: 2,
    title: "The Dark Knight",
    actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    releaseYear: 2008,
  },
  {
    id: 3,
    title: "Dune: Part Two",
    actors: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    releaseYear: 2024,
  },
  {
    id: 4,
    title: "Spirited Away",
    actors: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    releaseYear: 2001,
  },
];

type Movie = (typeof INITIAL_MOVIES)[number];

export default function MovieListPage() {
  // Application state for movies, search filter, and modal control
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  // Filter movies by title or actor name
  const filteredMovies = movies.filter((movie) => {
    const query = searchQuery.toLowerCase();
    const matchesTitle = movie.title.toLowerCase().includes(query);
    const matchesActor = movie.actors.some((actor) =>
      actor.toLowerCase().includes(query)
    );
    return matchesTitle || matchesActor;
  });

  // Open modal in "Add" mode
  const handleOpenAddModal = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  // Open modal in "Edit" mode with selected movie
  const handleOpenEditModal = (movie: (typeof INITIAL_MOVIES)[number]) => {
    setEditingMovie(movie);
    setIsModalOpen(true);
  };

  // Save a newly added or edited movie to state
  const handleSaveMovie = (savedMovie: Movie) => {
    if (editingMovie) {
      setMovies((prev) =>
        prev.map((movie) => (movie.id === savedMovie.id ? savedMovie : movie))
      );
    } else {
      setMovies((prev) => [savedMovie, ...prev]);
    }
  };

  // Remove a movie from the list after confirmation
  const handleDeleteMovie = (movieId: number, movieTitle: string) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${movieTitle}"?`);
    if (confirmed) {
      setMovies((prev) => prev.filter((movie) => movie.id !== movieId));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Header & Hero Banner */}
      <section className="mb-8 rounded-2xl bg-linear-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
            IMR Database Management
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Movie Rental Catalog
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
            Browse, add, update, and maintain the Internet Movies Rental Company movie collection.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 rounded-xl px-5 py-3 self-start md:self-center">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Total Titles</p>
            <p className="text-2xl font-bold text-amber-400">{movies.length}</p>
          </div>
        </div>
      </section>

      {/* Search Bar & Add Movie Action Toolbar */}
      <section
        id="catalog-controls"
        className="mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
      >
        <div className="relative grow max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by movie title or actor..."
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          type="button"
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/10"
        >
          <span className="text-lg leading-none">+</span>
          Add New Movie
        </button>
      </section>

      {/* Movie List Grid */}
      {filteredMovies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-12 text-center">
          <p className="text-slate-300 font-medium">No movies found matching your search.</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search filter or add a new movie to the catalog.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMovies.map((movie) => (
            <article
              key={movie.id}
              className="flex flex-col justify-between rounded-2xl bg-slate-950 border border-slate-800/90 p-6 hover:border-slate-700 transition-all shadow-md"
            >
              <div>
                {/* Movie Title and Release Year Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h2 className="text-xl font-bold text-white leading-snug">
                    {movie.title}
                  </h2>
                  <span className="shrink-0 rounded-lg bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 text-xs font-bold text-amber-400">
                    {movie.releaseYear}
                  </span>
                </div>

                {/* Cast / Actors List */}
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Starring Actors
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {movie.actors.map((actor, index) => (
                      <span
                        key={index}
                        className="inline-block rounded-md bg-slate-900 border border-slate-800 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Edit & Delete Card Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenEditModal(movie)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-200 border border-slate-700 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteMovie(movie.id, movie.title)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Add / Edit Modal */}
      <MovieFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveMovie}
        editingMovie={editingMovie}
      />

    </div>
  );
}