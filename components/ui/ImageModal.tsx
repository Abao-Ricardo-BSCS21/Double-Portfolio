"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";

type ImageModalProps = {
  src: string | null;
  alt: string;
  onClose: () => void;
  modalClass: string;
  contentClass: string;
  closeClass: string;
  imageClass: string;
};

export default function ImageModal({
  src,
  alt,
  onClose,
  modalClass,
  contentClass,
  closeClass,
  imageClass,
}: ImageModalProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!src) return;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [src, handleKeyDown]);

  if (!src) return null;

  return (
    <div
      className={modalClass}
      style={{ display: "flex" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className={contentClass}>
        <button type="button" className={closeClass} onClick={onClose} aria-label="Close">
          &times;
        </button>
        <Image src={src} alt={alt} className={imageClass} width={1200} height={900} unoptimized />
      </div>
    </div>
  );
}
