export function SiteAurora() {
  return (
    <>
      <svg className="lumen-aurora" viewBox="0 0 1200 720" aria-hidden="true">
        <defs>
          <radialGradient id="lumen-a1" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="var(--signal-violet)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--signal-violet)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lumen-a2" cx="35%" cy="50%" r="45%">
            <stop offset="0%" stopColor="var(--signal-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--signal-primary)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lumen-a3" cx="70%" cy="40%" r="40%">
            <stop offset="0%" stopColor="var(--signal-teal)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--signal-teal)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="lumen-aurora__blob" cx="620" cy="300" rx="420" ry="260" fill="url(#lumen-a1)" />
        <ellipse className="lumen-aurora__blob lumen-aurora__blob--gold" cx="430" cy="340" rx="340" ry="220" fill="url(#lumen-a2)" />
        <ellipse className="lumen-aurora__blob lumen-aurora__blob--teal" cx="780" cy="280" rx="300" ry="200" fill="url(#lumen-a3)" />
      </svg>
      <div className="lumen-grain" aria-hidden="true" />
    </>
  );
}
