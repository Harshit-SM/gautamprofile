const sv = (children, vb = '0 0 24 24', p = {}) => <svg viewBox={vb} aria-hidden="true" {...p}>{children}</svg>
export const IGit = () => sv(<path fill="currentColor" d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />)
export const ILin = () => sv(<path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />)
export const IMail = () => sv(<path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" />)
export const IPhone = () => sv(<path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z" fill="currentColor" />)
export const IPin = () => sv(<><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="10" r="2.5" fill="currentColor" /></>)
const v = c => sv(c, '0 0 48 48')
const bd = (bg, t, fs = 18, fg = '#fff') => v(<><rect x="4" y="4" width="40" height="40" rx="9" fill={bg} /><text x="24" y="24" dy=".35em" textAnchor="middle" fontFamily="Inter,Arial" fontWeight="800" fontSize={fs} fill={fg}>{t}</text></>)
export const SKILL_ICONS = {
  'Oracle': v(<><rect x="3" y="14" width="42" height="20" rx="10" fill="none" stroke="#f80000" strokeWidth="5" /></>),
  'Oracle SQL': bd('#c74634', 'SQL', 16),
  'PL/SQL': bd('#7c3aed', 'PL/SQL', 12),
  'MySQL': bd('#00758f', 'My', 20),
  'Toad': v(<><circle cx="24" cy="26" r="18" fill="#4faa41" /><circle cx="16" cy="14" r="6" fill="#6fbf5f" /><circle cx="32" cy="14" r="6" fill="#6fbf5f" /><circle cx="16" cy="14" r="2.5" fill="#111" /><circle cx="32" cy="14" r="2.5" fill="#111" /><path d="M14 30q10 7 20 0" stroke="#1d6b2f" strokeWidth="3" fill="none" strokeLinecap="round" /></>),
  '.NET': bd('#512bd4', '.NET', 17),
  'Python': v(<><path d="M24 5c-8 0-8 3-8 6v4h9v2H12c-4 0-7 3-7 8s3 8 7 8h3v-5c0-3 3-6 6-6h8c3 0 5-2 5-5v-7c0-4-4-5-10-5z" fill="#3776ab" /><path d="M24 43c8 0 8-3 8-6v-4h-9v-2h13c4 0 7-3 7-8s-3-8-7-8h-3v5c0 3-3 6-6 6h-8c-3 0-5 2-5 5v7c0 4 4 5 10 5z" fill="#ffd43b" /></>),
  'Java': v(<><path d="M20 4c4 5-6 7 0 13M28 8c3 4-4 6 0 10" stroke="#f89820" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M10 24h24v8c0 6-5 10-12 10s-12-4-12-10z" fill="#5382a1" /><path d="M34 26h3c4 0 4 7 0 7h-3" stroke="#5382a1" strokeWidth="3" fill="none" /></>),
  'HTML': bd('#e34f26', '5', 26),
  'Excel': bd('#217346', 'X', 24),
}
export const EduArt = () => (
  <svg viewBox="0 0 480 360" role="img" aria-label="Animated illustration of a laptop with code and a graduation cap">
    <defs>
      <radialGradient id="eg"><stop offset="0" stopColor="#7c3aed" stopOpacity=".45" /><stop offset="1" stopColor="#7c3aed" stopOpacity="0" /></radialGradient>
      <linearGradient id="eb" x1="0" x2="1"><stop stopColor="#ec4899" /><stop offset="1" stopColor="#7c3aed" /></linearGradient>
    </defs>
    <circle cx="240" cy="205" r="170" fill="url(#eg)" />
    <rect x="92" y="118" width="296" height="184" rx="14" fill="#14104a" stroke="#a78bfa" strokeWidth="3" />
    <circle cx="112" cy="130" r="3.5" fill="#e5586f" /><circle cx="124" cy="130" r="3.5" fill="#f59e0b" /><circle cx="136" cy="130" r="3.5" fill="#4ade80" />
    <rect className="ea-l" style={{ "--i": 0 }} x="112" y="142" width="150" height="9" rx="4.5" fill="#ec4899" /><rect className="ea-l" style={{ "--i": 1 }} x="112" y="165" width="210" height="9" rx="4.5" fill="#22d3ee" /><rect className="ea-l" style={{ "--i": 2 }} x="134" y="188" width="110" height="9" rx="4.5" fill="#fcd34d" /><rect className="ea-l" style={{ "--i": 3 }} x="134" y="211" width="180" height="9" rx="4.5" fill="#a78bfa" /><rect className="ea-l" style={{ "--i": 4 }} x="112" y="234" width="130" height="9" rx="4.5" fill="#34d399" /><rect className="ea-l" style={{ "--i": 5 }} x="134" y="257" width="200" height="9" rx="4.5" fill="#fb923c" /><rect className="ea-l" style={{ "--i": 6 }} x="112" y="280" width="160" height="9" rx="4.5" fill="#ec4899" />
    <rect className="ea-cur" x="112" y="286" width="8" height="11" fill="#34d399" />
    <path d="M56 302h368l20 22H36z" fill="url(#eb)" /><rect x="200" y="302" width="80" height="6" rx="3" fill="#0d0a35" opacity=".6" />
    <g className="ea-cap">
      <path d="M198 66v22c0 11 84 11 84 0V66z" fill="#4c1d95" />
      <polygon points="170,58 240,28 310,58 240,88" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="2" strokeLinejoin="round" />
      <path d="M240 58l62 6v32" stroke="#fbbf24" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="302" cy="99" r="5" fill="#fbbf24" />
    </g>
    <g fontFamily="ui-monospace,Menlo,monospace" fontWeight="700" fontSize="26" fill="#a78bfa">
      <text className="ea-fl" style={{ '--i': 0 }} x="38" y="170">&lt;/&gt;</text>
      <text className="ea-fl" style={{ '--i': 1 }} x="410" y="190" fill="#34d399">{'{ }'}</text>
      <text className="ea-fl" style={{ '--i': 2 }} x="404" y="100" fill="#fcd34d">PL</text>
      <text className="ea-fl" style={{ '--i': 3 }} x="46" y="250" fill="#22d3ee">SQL</text>
    </g>
    <path className="ea-sp" style={{ "--i": 0 }} transform="translate(70 90) scale(1)" d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" fill="#f9a8d4" /><path className="ea-sp" style={{ "--i": 1 }} transform="translate(420 140) scale(0.8)" d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" fill="#f9a8d4" /><path className="ea-sp" style={{ "--i": 2 }} transform="translate(350 48) scale(0.7)" d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" fill="#f9a8d4" /><path className="ea-sp" style={{ "--i": 3 }} transform="translate(120 50) scale(0.6)" d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" fill="#f9a8d4" />
  </svg>
)
export const IUser = () => sv(<><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="9.5" r="3" fill="currentColor" /><path d="M6.5 18c1-2.6 3-3.6 5.5-3.6s4.5 1 5.5 3.6" fill="currentColor" /></>)
export const IDown = () => sv(<path d="M12 3v11m0 0l-4.5-4.5M12 14l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />)
const o = c => <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{c}</svg>
const sq = t => <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="3" fill="currentColor" /><text x="42" y="42" textAnchor="end" fontFamily="Inter,Arial" fontWeight="800" fontSize="22" fill="#fff">{t}</text></svg>
export const XICONS = {
  react: o(<><ellipse cx="24" cy="24" rx="20" ry="8" /><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)" /><circle cx="24" cy="24" r="2.5" fill="currentColor" /></>),
  next: o(<><circle cx="24" cy="24" r="20" /><path d="M18 16v16M18 16l13 16M31 16v9" /></>),
  ts: sq('TS'), js: sq('JS'),
  node: o(<><path d="M24 4l17 10v20L24 44 7 34V14z" /><path d="M29 19v9c0 3-2 4-4 4s-4-1-4-3M29 19h-1" /></>),
  db: <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><ellipse cx="24" cy="10" rx="16" ry="6" /><path d="M8 16c0 3.3 7.2 6 16 6s16-2.7 16-6v8c0 3.3-7.2 6-16 6S8 27.3 8 24zM8 30c0 3.3 7.2 6 16 6s16-2.7 16-6v8c0 3.3-7.2 6-16 6S8 41.3 8 38z" /></svg>,
  git: o(<><circle cx="14" cy="10" r="4" /><circle cx="14" cy="38" r="4" /><circle cx="34" cy="20" r="4" /><path d="M14 14v20M34 24c0 8-12 6-20 10" /></>),
  bolt: o(<path d="M27 4L9 27h13l-3 17 20-25H26z" />),
  pl: sq('PL'), net: sq('.N'),
  proc: o(<><rect x="6" y="8" width="36" height="32" rx="4" /><path d="M14 18l6 6-6 6M24 32h10" /></>),
  rep: o(<><path d="M8 40V8M8 40h34" /><path d="M16 32V24M26 32V14M36 32V20" /></>),
  wrench: o(<path d="M34 6a9 9 0 00-8 12L7 37l4 4 19-19a9 9 0 0012-8l-6 6-5-1-1-5z" />),
}
