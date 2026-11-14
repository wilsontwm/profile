import { useState } from 'react';
import { Icon } from './icons';
import { aboutStats, contact, profile, projects, projectsIntro, resume, roles, skills, terminal } from './content';

export type WinId = 'about' | 'exp' | 'proj' | 'skills' | 'term' | 'contact';

const asset = (path: string) => (/^https?:/.test(path) ? path : import.meta.env.BASE_URL + path);
export const resumeHref = resume.url ? asset(resume.url) : '';

const Chips = ({ items }: { items: string[] }) => (
  <div className="chips">{items.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
);

export function About({ open }: { open: (id: WinId) => void }) {
  return (
    <div className="pad about">
      <div className="about-head">
        <div className="avatar lg" aria-hidden="true">{profile.initials}</div>
        <div>
          <h1>{profile.fullName}</h1>
          <div className="sub">{profile.title}</div>
          <div className="muted small">{profile.locationLine}</div>
        </div>
      </div>
      <p className="lead">{profile.about}</p>
      <div className="stats-about">
        {aboutStats.map((s) => (
          <div className="card stat" key={s.label}><div className="num">{s.value}</div><div className="muted xs">{s.label}</div></div>
        ))}
      </div>
      <div className="row">
        <button className="btn primary" onClick={() => open('exp')}>View experience</button>
        <button className="btn" onClick={() => open('proj')}>Side projects</button>
        <button className="btn" onClick={() => open('contact')}>Get in touch</button>
      </div>
    </div>
  );
}

export function Experience() {
  const [sel, setSel] = useState(0);
  const role = roles[sel];
  return (
    <div className="exp-grid">
      <nav className="exp-side" aria-label="Roles">
        {roles.map((r, i) => (
          <button className={'role' + (i === sel ? ' on' : '')} aria-current={i === sel} onClick={() => setSel(i)} key={r.company + r.years}>
            <span className="role-co">{r.company}</span>
            <span className="role-yr">{r.years}</span>
          </button>
        ))}
      </nav>
      <article className="exp-main">
        <div className="eyebrow">{role.period}</div>
        <h2>{role.title}</h2>
        <div className="sub">{role.company} · {role.place}</div>
        <ul className="bullets">{role.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        <Chips items={role.stack} />
      </article>
    </div>
  );
}

export function Projects() {
  const [pi, setPi] = useState(-1);
  const [si, setSi] = useState(0);

  if (pi < 0) {
    return (
      <div className="pad">
        <p className="muted intro">{projectsIntro}</p>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <button className="pcard" key={p.name} onClick={() => { setPi(i); setSi(0); }}>
              <svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 6.5a2 2 0 0 1 2-2h4.2l2 2h8.8a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" fill="#5AA2F7" />
                <path d="M2.5 9h19v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" fill="#7DB6FA" />
              </svg>
              <span className="pcard-text">
                <span className="eyebrow">{p.kind}</span>
                <span className="pcard-name">{p.name}</span>
                <span className="pcard-tag">{p.tagline}</span>
                {p.shots.length > 0 && (
                  <span className="shotcount"><Icon name="image" size={14} sw={2} color="currentColor" />{p.shots.length} screenshot{p.shots.length > 1 ? 's' : ''}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const p = projects[pi];
  const shot = p.shots[Math.min(si, p.shots.length - 1)];
  return (
    <div className="pad detail">
      <button className="linkbtn" onClick={() => setPi(-1)}>‹ All projects</button>
      <div className="eyebrow">{p.kind}</div>
      <h2>{p.name}</h2>
      <p className="lead">{p.tagline}</p>
      {shot && (
        <figure className="shots">
          <div className={'shot' + (shot.src ? '' : ' empty')}>
            {shot.src ? (
              <img src={asset(shot.src)} alt={shot.label} />
            ) : (
              <div className="shot-ph">
                <Icon name="image" size={40} sw={1.5} color="currentColor" />
                <strong>[SCREENSHOT] {shot.label}</strong>
                <span className="xs">Recommended 1600 × 1000 (16:10)</span>
              </div>
            )}
            <span className="shot-pos">{si + 1} / {p.shots.length}</span>
          </div>
          {p.shots.length > 1 && (
            <div className="thumbs">
              {p.shots.map((s, j) => (
                <button className={'thumb' + (j === si ? ' on' : '')} aria-label={`Show screenshot ${j + 1}`} onClick={() => setSi(j)} key={s.label}>
                  {s.src ? <img src={asset(s.src)} alt="" /> : j + 1}
                </button>
              ))}
            </div>
          )}
          <figcaption className="muted small">{shot.label}</figcaption>
        </figure>
      )}
      {p.bullets.length > 0 && <ul className="bullets tight">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      <Chips items={p.stack} />
      {(p.link || p.repo || p.writeup) && (
        <div className="row">
          {p.link && <a className="btn primary" href={p.link} target="_blank" rel="noreferrer">Visit site</a>}
          {p.repo && <a className="btn dark" href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a>}
          {p.writeup && <a className="btn" href={p.writeup} target="_blank" rel="noreferrer">Write-up</a>}
        </div>
      )}
    </div>
  );
}

export function Skills() {
  return (
    <div className="pad stack">
      {skills.map((g) => (
        <div className="card" key={g.name}>
          <div className="card-title">{g.name}</div>
          <Chips items={g.items} />
        </div>
      ))}
    </div>
  );
}

export function Terminal() {
  const prompt = <><span className="t-user">{terminal.user}</span> <span className="t-dir">~</span> % </>;
  return (
    <div className="term">
      {terminal.lines.map((l) => (
        <div key={l.cmd}>{prompt}{l.cmd}{'\n'}{l.out}</div>
      ))}
      <div>{prompt}<span className="t-cursor"> </span></div>
    </div>
  );
}

export function Contact() {
  const links = resumeHref
    ? [...contact.links, { icon: 'download', color: '#5B6270', label: 'Résumé (PDF)', value: resume.fileName, href: resumeHref }]
    : contact.links;
  return (
    <div className="pad stack sm">
      <h2 className="h-sm">{contact.heading}</h2>
      <p className="muted intro">{contact.blurb}</p>
      {links.map((c) => (
        <a className="cbtn" href={c.href} target="_blank" rel="noreferrer" key={c.label}>
          <span className="tile xs" style={{ background: c.color }}><Icon name={c.icon} size={20} sw={2} /></span>
          <span><span className="cbtn-label">{c.label}</span><span className="muted small">{c.value}</span></span>
        </a>
      ))}
    </div>
  );
}
