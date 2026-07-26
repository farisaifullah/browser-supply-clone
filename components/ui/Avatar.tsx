"use client";

import { useState } from "react";

const GRADS = [
  "#3b3b6d,#6d6df0",
  "#6d3b3b,#f06d6d",
  "#3b6d4f,#6df0a8",
  "#6d5a3b,#f0c46d",
  "#3b5a6d,#6dc4f0",
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export default function Avatar({
  src,
  name,
  size = 40,
  ring = true,
}: {
  src?: string;
  name: string;
  size?: number;
  ring?: boolean;
}) {
  const [err, setErr] = useState(false);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const [a, b] = GRADS[hash(name) % GRADS.length].split(",");
  const showImg = !!src && !err;

  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-primary"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, ${a}, ${b})`,
        boxShadow: ring ? "0 0 0 2px #000" : undefined,
      }}
    >
      {showImg ? (
        <img
          src={src}
          alt={name}
          onError={() => setErr(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        initials
      )}
    </span>
  );
}
