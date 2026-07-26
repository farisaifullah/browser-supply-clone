export type MockSpec = {
  tone: "light" | "dark";
  accent: string;
  kind: "hero" | "split" | "stats";
};

const STYLES: Record<string, MockSpec> = {
  insight: { tone: "light", accent: "#b45309", kind: "hero" },
  yoga: { tone: "dark", accent: "#d8a657", kind: "split" },
  smma: { tone: "dark", accent: "#f97316", kind: "hero" },
  tech: { tone: "dark", accent: "#3b82f6", kind: "split" },
  creator: { tone: "light", accent: "#111111", kind: "stats" },
  convert: { tone: "light", accent: "#0f766e", kind: "stats" },
  fitness: { tone: "dark", accent: "#ef4444", kind: "hero" },
  saas: { tone: "dark", accent: "#6d6df0", kind: "stats" },
};

function Bar({ w, h, c }: { w: string; h: number; c: string }) {
  return (
    <span
      className="block rounded-[3px]"
      style={{ width: w, height: h, background: c }}
    />
  );
}

export default function PreviewMock({
  variant,
  mock,
}: {
  variant?: string;
  mock?: MockSpec;
}) {
  const s = mock ?? (variant ? STYLES[variant] : STYLES.insight);
  const light = s.tone === "light";
  const bg = light ? "#f4f1ea" : "#0c0c0d";
  const fg = light ? "#1a1a1a" : "#f2f2f2";
  const sub = light ? "#7a7a7a" : "#7d7d7d";
  const line = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)";
  const photo = `linear-gradient(140deg, ${s.accent}, ${light ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)"})`;

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: bg, color: fg }}
    >
      <div
        className="flex items-center gap-1.5 px-3 py-2.5"
        style={{ borderBottom: `1px solid ${line}` }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: line }}
        />
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: line }}
        />
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: line }}
        />
        <span
          className="ml-2 h-2 w-16 rounded-full"
          style={{ background: line }}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        {s.kind === "hero" && (
          <>
            <span
              className="mb-2 inline-block h-2 w-12 rounded-full"
              style={{ background: s.accent }}
            />
            <Bar w="82%" h={9} c={fg} />
            <Bar w="58%" h={9} c={fg} />
            <div className="mt-2">
              <Bar w="70%" h={5} c={sub} />
            </div>
            <div
              className="mt-auto h-[34%] w-full rounded-lg"
              style={{ background: photo }}
            />
          </>
        )}
        {s.kind === "split" && (
          <div className="flex flex-1 gap-3">
            <div className="flex flex-1 flex-col justify-center gap-2">
              <Bar w="90%" h={8} c={fg} />
              <Bar w="64%" h={8} c={fg} />
              <span
                className="mt-2 inline-block h-4 w-16 rounded-full"
                style={{ background: s.accent }}
              />
            </div>
            <div className="w-2/5 rounded-lg" style={{ background: photo }} />
          </div>
        )}
        {s.kind === "stats" && (
          <>
            <Bar w="74%" h={8} c={fg} />
            <Bar w="48%" h={8} c={fg} />
            <div className="mt-auto grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-md p-2"
                  style={{ background: line }}
                >
                  <Bar w="60%" h={8} c={s.accent} />
                  <div className="mt-1.5">
                    <Bar w="80%" h={4} c={sub} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
