"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const GRAPH_LIGHT =
  "https://raw.githubusercontent.com/ncho1122/ncho1122/output/pacman-contribution-graph.svg";
const GRAPH_DARK =
  "https://raw.githubusercontent.com/ncho1122/ncho1122/output/pacman-contribution-graph-dark.svg";

export default function PacmanContributionGraph({
  username,
  fallback,
}: {
  username: string;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  return (
    <div className="mt-12">
      {!failed && (
        <div className="overflow-hidden rounded-xl border border-line bg-white motion-reduce:hidden">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcSet={GRAPH_DARK} />
            <img
              ref={imgRef}
              src={GRAPH_LIGHT}
              alt={`Animated Pac-Man graph of GitHub contributions for ${username} over the last year`}
              width={1166}
              height={184}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="block h-auto w-full"
            />
          </picture>
        </div>
      )}

      <div className={failed ? "" : "hidden motion-reduce:block"}>
        {fallback}
      </div>
    </div>
  );
}
