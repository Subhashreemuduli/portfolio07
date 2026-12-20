"use client";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="skip-link"
      onFocus={(event) => {
        event.currentTarget.dataset.focused = "true";
      }}
      onBlur={(event) => {
        delete event.currentTarget.dataset.focused;
      }}
    >
      Skip to content
    </a>
  );
}
