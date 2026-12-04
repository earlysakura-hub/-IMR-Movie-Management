/**
 * Name: [Xzander Perez]
 * Date: December 4, 2026
 * Description: This component creates a pop-up form that allows users to 
 * add a new movie or edit an existing one in the IMR movie list. 
 * It checks that the movie title, actors, and release year are filled in correctly before saving. 
 * If something is missing or incorrect, it shows an error message to let the user know what needs 
 * to be fixed.
 */

"use client";

import { useState, useEffect } from "react";

export default function MovieFormModal({ isOpen, onClose, onSave, editingMovie }) {
  // Form field state
  const [title, setTitle] = useState("");
  const [actorsInput, setActorsInput] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [errors, setErrors] = useState({});

  // Populate form fields when editing an existing movie, or reset when adding
  useEffect(() => {
    if (editingMovie) {
      setTitle(editingMovie.title);
      setActorsInput(editingMovie.actors.join(", "));
      setReleaseYear(String(editingMovie.releaseYear));
    } else {
      setTitle("");
      setActorsInput("");
      setReleaseYear("");
    }
    setErrors({});
  }, [editingMovie, isOpen]);

  if (!isOpen) return null;

  // Validate form inputs before submission
  const validateForm = () => {
    const newErrors = {};
    const trimmedTitle = title.trim();
    const parsedActors = actorsInput
      .split(",")
      .map((actor) => actor.trim())
      .filter(Boolean);
    const numericYear = Number(releaseYear);
    const currentYear = new Date().getFullYear() + 5;

    if (!trimmedTitle) {
      newErrors.title = "Movie title is required.";
    }

    if (parsedActors.length === 0) {
      newErrors.actors = "Please enter at least one actor (comma-separated).";
    }

    if (!releaseYear.trim()) {
      newErrors.releaseYear = "Release year is required.";
    } else if (!Number.isInteger(numericYear) || numericYear < 1888 || numericYear > currentYear) {
      newErrors.releaseYear = `Enter a valid year between 1888 and ${currentYear}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const moviePayload = {
      id: editingMovie ? editingMovie.id : Date.now(),
      title: title.trim(),
      actors: actorsInput
        .split(",")
        .map((actor) => actor.trim())
        .filter(Boolean),
      releaseYear: Number(releaseYear),
    };

    onSave(moviePayload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingMovie ? "Edit Movie Details" : "Add New Movie"}
          </h2>
          <button
            type="button"
            onClick={onClose}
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
              value={releaseYear}
              onChange={(e) => setReleaseYear(e.target.value)}
              placeholder="e.g., 2014"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {errors.releaseYear && (
              <p className="mt-1 text-xs text-rose-400">{errors.releaseYear}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
            >
              {editingMovie ? "Save Changes" : "Add Movie"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}