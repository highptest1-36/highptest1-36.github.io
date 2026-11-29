"use client";

import { useEffect } from "react";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { asset } from "@/lib/asset";

export type Media = { src: string; caption?: string; kind?: "image" | "video" };

export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: Media[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length, onClose, onIndex]);

  if (index === null) return null;
  const item = items[index];
  const isVideo = item.kind === "video" || item.src.endsWith(".mp4");

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <button aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
        <HiX className="h-6 w-6" />
      </button>
      {items.length > 1 && (
        <>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index - 1 + items.length) % items.length);
            }}
            className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <HiChevronLeft className="h-7 w-7" />
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index + 1) % items.length);
            }}
            className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <HiChevronRight className="h-7 w-7" />
          </button>
        </>
      )}
      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        {isVideo ? (
          <video
            key={item.src}
            src={asset(item.src)}
            controls
            autoPlay
            playsInline
            controlsList="nodownload"
            className="max-h-[80vh] max-w-full rounded-lg bg-black"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(item.src)} alt={item.caption || ""} className="max-h-[80vh] max-w-full rounded-lg object-contain" />
        )}
        {item.caption && <figcaption className="mt-3 text-center text-sm text-white/80">{item.caption}</figcaption>}
        {items.length > 1 && (
          <p className="mt-1 text-xs text-white/50">
            {index + 1} / {items.length}
          </p>
        )}
      </figure>
    </div>
  );
}
