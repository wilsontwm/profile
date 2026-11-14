import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Icon } from './icons';
import { highlights, profile, resume, terminal, theme } from './content';
import { About, Contact, Experience, Projects, Skills, Terminal, resumeHref, type WinId } from './windows';

const MENU_H = 30;
const DOCK_H = 92; // dock height plus its gap from the bottom edge

const apps: { id: WinId; label: string; title: string; color: string; x: number; y: number; w: number; h: number; mobileDock: boolean }[] = [
  { id: 'about', label: 'About Me', title: 'About Me', color: '#5E5CE6', x: 400, y: 70, w: 660, h: 560, mobileDock: false },
  { id: 'exp', label: 'Experience', title: 'Experience', color: '#E8730C', x: 300, y: 92, w: 880, h: 620, mobileDock: true },
  { id: 'proj', label: 'Side Projects', title: '~/side-projects', color: '#1F6FEB', x: 360, y: 110, w: 820, h: 580, mobileDock: true },
  { id: 'skills', label: 'Skills', title: 'Skills', color: '#5B6270', x: 440, y: 130, w: 700, h: 560, mobileDock: false },
  { id: 'term', label: 'Terminal', title: terminal.title, color: '#1C1E23', x: 520, y: 220, w: 620, h: 380, mobileDock: true },
  { id: 'contact', label: 'Contact', title: 'Contact', color: '#1E8E4E', x: 560, y: 150, w: 500, h: 520, mobileDock: true },
];
const menuOrder: WinId[] = ['about', 'exp', 'proj', 'skills', 'contact'];
const byId = Object.fromEntries(apps.map((a) => [a.id, a])) as Record<WinId, (typeof apps)[number]>;

const wallpapers = {
  dusk: { s0: '#170F3F', s1: '#43267F', s2: '#B8487F', glow: '#FF9A6A', w: [['#7C46B8', '#3B2384'], ['#D2517F', '#7A2C8F'], ['#3A2177', '#1E1352'], ['#1A1040', '#100A2C']] },
  dawn: { s0: '#7FA9EC', s1: '#BBA9EE', s2: '#F4BFAE', glow: '#FFE2B3', w: [['#AE93EC', '#8473DA'], ['#F09DB2', '#C77FC4'], ['#6C78D2', '#4D56B2'], ['#3A3F95', '#2A2D74']] },
};

function Wallpaper() {
  if (theme.wallpaper === 'blueprint') return null;
  const wp = wallpapers[theme.wallpaper];
  const dirs = [[0, 0, 1, 1], [1, 0, 0, 1], [0, 0, 1, 0], [1, 0, 0, 0]];
  return (
    <svg className="wallpaper" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wp.s0} /><stop offset="0.55" stopColor={wp.s1} /><stop offset="1" stopColor={wp.s2} /></linearGradient>
        <radialGradient id="wpGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={wp.glow} stopOpacity="0.9" /><stop offset="1" stopColor={wp.glow} stopOpacity="0" /></radialGradient>
        {wp.w.map(([a, b], i) => (
          <linearGradient id={`wpW${i}`} key={i} x1={dirs[i][0]} y1={dirs[i][1]} x2={dirs[i][2]} y2={dirs[i][3]}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
      </defs>
      <rect width="1440" height="900" fill="url(#wpSky)" />
      <circle cx="1060" cy="330" r="460" fill="url(#wpGlow)" />
      <path d="M0 470 C 220 380, 470 560, 760 480 S 1230 330, 1440 420 L1440 900 L0 900 Z" fill="url(#wpW0)" opacity="0.85" />
      <path d="M0 590 C 280 500, 560 690, 880 600 S 1290 500, 1440 560 L1440 900 L0 900 Z" fill="url(#wpW1)" opacity="0.92" />
      <path d="M0 700 C 260 640, 600 790, 950 700 S 1320 640, 1440 670 L1440 900 L0 900 Z" fill="url(#wpW2)" />
      <path d="M0 810 C 300 760, 640 880, 1000 810 S 1340 770, 1440 790 L1440 900 L0 900 Z" fill="url(#wpW3)" />
    </svg>
  );
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  return `${parts.weekday} ${parts.day} ${parts.month}  ${parts.hour}:${parts.minute}`;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max));

interface WM { open: WinId[]; min: WinId[]; z: Partial<Record<WinId, number>>; zc: number; top: WinId | null }

// Frontmost of the given windows, or null when none are showing.
const frontmost = (ids: WinId[], z: WM['z']) =>
  ids.reduce<WinId | null>((best, o) => (best === null || (z[o] ?? 0) > (z[best] ?? 0) ? o : best), null);

export default function App() {
  // Phones start on the home screen; desktops start with About open.
  const [wm, setWm] = useState<WM>(() =>
    window.innerWidth < 720 ? { open: [], min: [], z: {}, zc: 1, top: null } : { open: ['about'], min: [], z: { about: 2 }, zc: 2, top: 'about' },
  );
  const [pos, setPos] = useState<Partial<Record<WinId, { x: number; y: number }>>>({});
  const [maxed, setMaxed] = useState<WinId[]>([]);
  const drag = useRef<{ id: WinId; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const clock = useClock();

  const open = (id: WinId) =>
    setWm((s) => ({ open: s.open.includes(id) ? s.open : [...s.open, id], min: s.min.filter((m) => m !== id), z: { ...s.z, [id]: s.zc + 1 }, zc: s.zc + 1, top: id }));
  const close = (id: WinId) => {
    setMaxed((m) => m.filter((o) => o !== id));
    setWm((s) => {
      const rest = s.open.filter((o) => o !== id);
      const min = s.min.filter((m) => m !== id);
      return { ...s, open: rest, min, top: frontmost(rest.filter((o) => !min.includes(o)), s.z) };
    });
  };
  // Green button / double-click on the title bar: fill the space between menu bar and dock, or go back.
  const toggleMax = (id: WinId) => setMaxed((m) => (m.includes(id) ? m.filter((o) => o !== id) : [...m, id]));
  // Minimised windows stay mounted (so they keep their state) and keep their dock dot; the dock restores them.
  const minimize = (id: WinId) =>
    setWm((s) => {
      const min = [...s.min, id];
      return { ...s, min, top: frontmost(s.open.filter((o) => !min.includes(o)), s.z) };
    });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && wm.top) close(wm.top);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [wm.top]);

  // Re-fit windows when the browser is resized.
  const [, setTick] = useState(0);
  useEffect(() => {
    const onResize = () => setTick((t) => t + 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Windows live between the menu bar and the dock: they shrink to fit that space and can't be dragged under the dock.
  const heightOf = (id: WinId) => Math.max(160, Math.min(byId[id].h, window.innerHeight - MENU_H - DOCK_H - 16));
  const fit = (id: WinId, x: number, y: number, margin: number) => ({
    x: clamp(x, margin, window.innerWidth - byId[id].w - margin),
    y: clamp(y, MENU_H, window.innerHeight - DOCK_H - heightOf(id) - 8),
  });
  // Default positions come from the 1440×900 design, pulled in to fit smaller screens.
  const place = (id: WinId) => {
    const p = pos[id];
    return p ? fit(id, p.x, p.y, 80 - byId[id].w) : fit(id, byId[id].x, Math.max(byId[id].y, MENU_H + 8), 12);
  };

  const onDragStart = (e: PointerEvent<HTMLDivElement>, id: WinId) => {
    if (e.button !== 0 || maxed.includes(id) || (e.target as HTMLElement).closest('button')) return;
    const p = place(id);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y };
  };
  const onDragMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g) return;
    setPos((p) => ({ ...p, [g.id]: fit(g.id, g.ox + e.clientX - g.sx, g.oy + e.clientY - g.sy, 80 - byId[g.id].w) }));
  };
  const onDragEnd = () => { drag.current = null; };

  const content: Record<WinId, ReactNode> = {
    about: <About open={open} />,
    exp: <Experience />,
    proj: <Projects />,
    skills: <Skills />,
    term: <Terminal />,
    contact: <Contact />,
  };

  return (
    <div className={`os wp-${theme.wallpaper}`} style={{ '--accent': theme.accent } as CSSProperties}>
      <Wallpaper />

      <header className="menubar">
        <div className="menubar-left">
          <span className="logo" aria-hidden="true">{profile.initials[0]}</span>
          <strong>{profile.shortName}</strong>
          <nav className="menu-items" aria-label="Sections">
            {menuOrder.map((id) => <button className="mitem" key={id} onClick={() => open(id)}>{byId[id].label.replace(/^Side | Me$/g, '')}</button>)}
          </nav>
        </div>
        <div className="menubar-right">
          <span className="clock">{clock}</span>
        </div>
      </header>

      <main className="home">
        <div className="widgets">
          <div className="widget">
            <div className="wlabel">Summary</div>
            <div className="who">
              <div className="avatar" aria-hidden="true">{profile.initials}</div>
              <div>
                <div className="who-name">{profile.fullName}</div>
                <div className="who-role">{profile.headline}</div>
              </div>
            </div>
            <p className="wtext">{profile.summary}</p>
            <div className="wchips">{profile.topSkills.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <div className="widget">
            <div className="wlabel">Career highlights</div>
            <div className="stats">
              {highlights.map((h) => <div key={h.label}><div className="stat-num">{h.value}</div><div className="stat-label">{h.label}</div></div>)}
            </div>
          </div>
          <div className="widget">
            <div className="wlabel">Résumé</div>
            <div className="who">
              <svg width="40" height="48" viewBox="0 0 40 48" aria-hidden="true">
                <path d="M4 2h22l10 10v32a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#F2F5FA" />
                <path d="M26 2v8a2 2 0 0 0 2 2h8z" fill="#C9D3E3" />
                <rect x="7" y="30" width="22" height="10" rx="2" fill="#D93A3A" />
                <text x="18" y="37.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">PDF</text>
              </svg>
              <div>
                <div className="file-name">{resume.fileName}</div>
                <div className="stat-label">{resumeHref ? resume.meta : 'Coming soon'}</div>
              </div>
            </div>
            {resumeHref && (
              <div className="wbtns">
                <a className="wbtn primary" href={resumeHref} download={resume.fileName}><Icon name="download" size={16} sw={2.2} />Download</a>
                <a className="wbtn" href={resumeHref} target="_blank" rel="noreferrer">View online</a>
              </div>
            )}
          </div>
        </div>

        <nav className="icons" aria-label="Apps">
          {apps.map((a) => (
            <button className="dicon" key={a.id} onClick={() => open(a.id)}>
              <span className="tile" style={{ background: a.color }}><Icon name={a.id} /></span>
              <span className="dlabel">{a.label}</span>
            </button>
          ))}
        </nav>
      </main>

      {wm.open.map((id) => {
        const a = byId[id];
        const p = place(id);
        const isMax = maxed.includes(id);
        return (
          <section
            key={id}
            className={`win${isMax ? ' max' : ''}${wm.top === id ? '' : ' blur'}${id === 'term' ? ' dark' : ''}`}
            style={{ ...(isMax ? { left: 0, top: MENU_H, width: '100%', height: window.innerHeight - MENU_H - DOCK_H } : { left: p.x, top: p.y, width: a.w, height: heightOf(id) }), zIndex: wm.z[id], display: wm.min.includes(id) ? 'none' : undefined }}
            onPointerDown={() => wm.top !== id && open(id)}
            aria-label={a.label}
          >
            <div className="titlebar" onDoubleClick={(e) => !(e.target as HTMLElement).closest('button') && toggleMax(id)} onPointerDown={(e) => onDragStart(e, id)} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}>
              <div className="lights">
                <button className="light red" aria-label={`Close ${a.label}`} onClick={() => close(id)} />
                <button className="light yellow" aria-label={`Minimize ${a.label}`} onClick={() => minimize(id)} />
                <button className="light green" aria-label={`${maxed.includes(id) ? 'Shrink' : 'Expand'} ${a.label}`} onClick={() => toggleMax(id)} />
              </div>
              <button className="back" onClick={() => close(id)}>‹ Home</button>
              <div className="wtitle">{a.title}</div>
            </div>
            <div className={`wbody${id === 'exp' ? ' fixed' : ''}`}>{content[id]}</div>
          </section>
        );
      })}

      <nav className="dock" aria-label="Dock">
        {apps.map((a) => (
          <span className={`dock-slot${a.mobileDock ? '' : ' dock-extra'}`} key={a.id}>
            {a.id === 'contact' && <span className="dsep desk-only" aria-hidden="true" />}
            <button className="dockbtn" aria-label={`Open ${a.label}`} onClick={() => open(a.id)}>
              <span className="tile sm" style={{ background: a.color }}><Icon name={a.id} size={26} /></span>
              {wm.open.includes(a.id) && <span className="dot" />}
            </button>
          </span>
        ))}
      </nav>
    </div>
  );
}
