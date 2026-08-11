import React, { useEffect } from "react";

export interface LightboxProps {
  isOpen: boolean;
  src: string;
  alt?: string;
  type?: "image" | "video";
  onClose: () => void;
}

export function Lightbox({
  isOpen,
  src,
  alt = "",
  type = "image",
  onClose,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Media preview"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0, 0, 0, 0.8)",
        zIndex: 1000,
      }}
    >
      <button
        type="button"
        aria-label="Close lightbox"
        onClick={onClose}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          fontSize: 24,
        }}
      >
        ×
      </button>

      <div onClick={(event) => event.stopPropagation()}>
        {type === "video" ? (
          <video
            src={src}
            controls
            autoPlay
            style={{
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            style={{
              maxWidth: "90vw",
              maxHeight: "90vh",
              objectFit: "contain",
            }}
          />
        )}
      </div>
    </div>
  );
}