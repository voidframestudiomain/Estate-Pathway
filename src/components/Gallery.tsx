"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  if (images.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          src={images[index]}
          alt={`${title} — photo ${index + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`relative h-20 w-28 shrink-0 overflow-hidden border-2 ${
                i === index ? "border-black" : "border-transparent"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
