"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";

interface DepartmentVisualImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  priority?: boolean;
  sizes?: string;
  hoverZoom?: boolean;
  exists?: boolean;
  label?: string;
}

export function DepartmentVisualImage({
  src,
  alt,
  caption,
  aspectClass = "aspect-[4/3]",
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 45vw",
  hoverZoom = false,
  exists = true,
  label,
}: DepartmentVisualImageProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = exists && !hasError;

  return (
    <figure className="w-full">
      <div
        className={`group relative ${aspectClass} w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F1F5F9]`}
      >
        {showImage ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            onError={() => setHasError(true)}
            className={`object-cover object-center ${
              hoverZoom
                ? "transition-transform duration-300 editorial-ease group-hover:scale-[1.02]"
                : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#D1D5DB] bg-white text-[#0B5D3B]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            {label && (
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B5D3B]">
                {label}
              </p>
            )}
            <p className="mt-1.5 max-w-xs text-xs font-medium leading-relaxed text-[#374151]">
              {alt}
            </p>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2.5 text-[11px] leading-relaxed text-[#6B7280]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
