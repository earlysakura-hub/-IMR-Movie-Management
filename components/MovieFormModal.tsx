/**
 * Original frontend: Xzander Perez. Zod validation: Adeeb. Integration: Lin Shi (AI-assisted).
 * Date: December 4, 2026
 * Description: This component creates a pop-up form that allows users to 
 * add a new movie or edit an existing one in the IMR movie list. 
 * It checks that the movie title, actors, and release year are filled in correctly before saving. 
 * If something is missing or incorrect, it shows an error message to let the user know what needs 
 * to be fixed.
 */

"use client";

import { useState } from "react";
import { validateMovie } from "@/lib/movieValidation";
import type { Movie, MovieInput } from "@/lib/movies";
import type { FormEvent } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (movie: MovieInput) => Promise<void>;
  editingMovie: Movie | null;
};

export default function MovieFormModal({ isOpen, onClose, onSave, editingMovie }: Props) {
  const [title, setTitle] = useState(editingMovie?.title ?? "");
  const [actorsInput, setActorsInput] = useState(editingMovie?.actors.join(", ") ?? "");
  const [releaseYear, setReleaseYear] = useState(editingMovie ? String(editingMovie.release_year) : "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState("");

  if (!isOpen) return null;

  // Use Adeeb's Zod schema for field-specific errors.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setSaveError("");
    const result = validateMovie({
      title,
      actors: actorsInput.split(",").map((actor) => actor.trim()).filter(Boolean),
      release_year: releaseYear.trim() ? Number(releaseYear) : Number.NaN,
    });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = String(issue.path[0]);
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      if (!releaseYear.trim()) fieldErrors.release_year = "Release year is required.";
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await onSave(result.data);
      onClose();
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Unable to save movie.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={editingMovie ? "Edit movie" : "Add movie"} className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingMovie ? "Edit Movie Details" : "Add New Movie"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="text-slate-400 hover:text-white text-xl leading-none"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {/* Movie Input Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {/* Movie Title Input */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Movie Title
            </label>
            <input
              type="text"
              disabled={busy}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Interstellar"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-rose-400">{errors.title}</p>
            )}
          </div>

          {/* Actors List Input */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Actors <span className="text-slate-500 font-normal">(comma-separated)</span>
            </label>
            <input
              type="text"
              disabled={busy}
              value={actorsInput}
              onChange={(e) => setActorsInput(e.target.value)}
              placeholder="e.g., Matthew McConaughey, Anne Hathaway"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {errors.actors && (
              <p className="mt-1 text-xs text-rose-400">{errors.actors}</p>
            )}
          </div>

          {/* Release Year Input */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Release Year
            </label>
            <input
              type="number"
              disabled={busy}
              value={releaseYear}
              onChange={(e) => setReleaseYear(e.target.value)}
              placeholder="e.g., 2014"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {errors.release_year && (
              <p className="mt-1 text-xs text-rose-400">{errors.release_year}</p>
            )}
          </div>

          {saveError && <p role="alert" className="text-sm text-rose-400">{saveError}</p>}
          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
            disabled={busy}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-5 py-2 rounded-lg text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
            >
              {busy ? "Saving..." : editingMovie ? "Save Changes" : "Add Movie"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}