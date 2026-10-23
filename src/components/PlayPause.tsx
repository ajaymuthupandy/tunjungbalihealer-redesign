"use client";

// Pause / play control for the auto-advancing slideshows (WCAG 2.2.2).
export default function PlayPause({
  paused,
  onToggle,
  label,
  className = "",
}: {
  paused: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`playpause ${className}`}
      onClick={onToggle}
      aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      title={paused ? `Play ${label}` : `Pause ${label}`}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        {paused ? (
          <path d="M4.5 2.8v10.4L13 8z" fill="currentColor" />
        ) : (
          <path d="M4.2 2.8h2.6v10.4H4.2zM9.2 2.8h2.6v10.4H9.2z" fill="currentColor" />
        )}
      </svg>
    </button>
  );
}
