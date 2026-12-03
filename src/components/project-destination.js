"use client";

import { useEffect, useRef, useState } from "react";

const accessMessage =
  "Contact the admin to arrange a meeting for a walkthrough of this project.";

export default function ProjectDestination({
  href,
  className,
  ariaLabel,
  external = false,
  restricted = false,
  children,
}) {
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    []
  );

  function handleClick(event) {
    if (!restricted) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    window.clearTimeout(toastTimer.current);
    setShowToast(true);
    toastTimer.current = window.setTimeout(() => {
      setShowToast(false);
    }, 5000);
  }

  return (
    <>
      {href ? (
        <a
          className={className}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={ariaLabel}
          onClick={restricted ? handleClick : undefined}
        >
          {children}
        </a>
      ) : (
        <button
          className={`${className || ""} project-action-button`}
          type="button"
          aria-label={ariaLabel}
          onClick={handleClick}
        >
          {children}
        </button>
      )}
      {showToast && (
        <div className="project-access-toast" role="status" aria-live="polite">
          {accessMessage}
        </div>
      )}
    </>
  );
}
