"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type CourseImageProps = Omit<ImageProps, "src" | "onError"> & {
  src?: string | null;
};

const placeholder = "/course-placeholder.svg";

export function CourseImage({ src, alt, sizes = "(max-width: 640px) 100vw, 320px", ...props }: CourseImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const source = src?.trim() || placeholder;
  const imageSrc = failedSrc === source ? placeholder : source;

  return (
    <Image
      {...props}
      alt={alt}
      src={imageSrc}
      sizes={sizes}
      // Uploaded thumbnails can load even when the server cannot fetch the CDN.
      unoptimized={/^https?:\/\//i.test(imageSrc)}
      onError={() => setFailedSrc(source)}
    />
  );
}
