/**
 * Original frontend: Xzander Perez. Database integration: Lin Shi.
 * Date: December 4, 2026. AI-assisted integration for team review.
 * This page renders the IMR movie catalog and authentication controls.
 * It loads movies from Supabase after a user signs in.
 * It filters records by title or actor and displays their release year.
 * Administrators can submit validated additions, edits and deletions.
 * The page updates the displayed list only after the database succeeds.
 */
"use client";

import { useEffect, useState } from "react";
import AuthPanel from "@/components/AuthPanel";
import MovieFormModal from "@/components/MovieFormModal";
import { useAuth } from "@/hooks/useAuth";
import { getMovies, addMovie, updateMovie, deleteMovie, type Movie, type MovieInput } from "@/lib/movies";

export default function MovieListPage() {
  const { user, isAdmin, loading, error } = useAuth();
  return (
    <>
      <div id="account" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <AuthPanel />
      </div>
      {!loading && !error && user ? (
        <MovieCatalog key={user.id + ":" + isAdmin} isAdmin={isAdmin} />
      ) : !loading && !error && !user ? (
        <p className="mx-auto max-w-6xl px-4 py-10 text-slate-300">Sign in to view the movie catalog.</p>
      ) : null}
    </>
  );
}

function MovieCatalog({ isAdmin }: { isAdmin: boolean }) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  // Cancel stale results when a user signs out or the catalog unmounts.
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getMovies().then((records) => {
      if (active) setMovies(records);
    }).catch((err: unknown) => {
      if (active) setError(err instanceof Error ? err.message : "Unable to load movies.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [reload]);

  // Filter movies by title or actor name
  const filteredMovies = movies.filter((movie) => {
    const query = searchQuery.toLowerCase();
    const matchesTitle = movie.title.toLowerCase().includes(query);
    const matchesActor = movie.actors.some((actor) =>
      actor.toLowerCase().includes(query)
    );
    return matchesTitle || matchesActor;
  });


  const handleOpenAddModal = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (movie: Movie) => {
    setEditingMovie(movie);
    setIsModalOpen(true);
  };

  // Keep the modal open if Supabase rejects the operation.
  async function handleSaveMovie(input: MovieInput) {
    if (!isAdmin || busy) throw new Error("Movie management is unavailable.");
    setBusy(true);
    setError("");
    try {
      const saved = editingMovie
        ? await updateMovie(editingMovie.id, input)
        : await addMovie(input);
      setMovies((previous) => editingMovie
        ? previous.map((movie) => movie.id === saved.id ? saved : movie)
        : [saved, ...previous]);
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteMovie(movieId: string, movieTitle: string) {
    if (!isAdmin || busy || !window.confirm(`Delete "${movieTitle}"?`)) return;
    setBusy(true);
    setError("");
    try {
      await deleteMovie(movieId);
      setMovies((previous) => previous.filter((movie) => movie.id !== movieId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete movie.");
    } finally {
      setBusy(false);
    }
  }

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

        {isAdmin && <button
          type="button"
          disabled={loading || busy}
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/10"
        >
          <span className="text-lg leading-none">+</span>
          Add New Movie
        </button>}
      </section>

      {error && <p role="alert" className="mb-4 text-rose-400">{error} <button type="button" onClick={() => setReload((n) => n + 1)} disabled={busy} className="underline">Refresh</button></p>}
      {/* Movie List Grid */}
      {loading ? <p className="text-slate-300">Loading movies...</p> : filteredMovies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-12 text-center">
          <p className="text-slate-300 font-medium">No movies found.</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search filter.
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
                    {movie.release_year}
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
              {isAdmin && <div className="pt-4 border-t border-slate-800/80 flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={busy || loading}
                  onClick={() => handleOpenEditModal(movie)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-200 border border-slate-700 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy || loading}
                  onClick={() => handleDeleteMovie(movie.id, movie.title)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"
                >
                  Delete
                </button>
              </div>}
            </article>
          ))}
        </section>
      )}

      {/* Add / Edit Modal */}
      {isAdmin && isModalOpen && <MovieFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveMovie}
        editingMovie={editingMovie}
      />}

    </div>
  );
}
