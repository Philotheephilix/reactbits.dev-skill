import React, { useEffect, useRef, useState } from 'react';
import SpotlightCard from './components/SpotlightCard';
import Magnet from './components/Magnet';
import { useReducedMotion } from './useReducedMotion';
import './showcase.css';

type Scene = 'release' | 'workspace' | 'ticket';
const choices = {
  release: { label: 'Music release', component: 'SpotlightCard', source: 'SpotlightCard-TS-CSS', reason: 'Light responds to the sleeve, while track controls remain stable and readable. TiltedCard was left out: the record already supplies depth.' },
  workspace: { label: 'Creative workspace', component: 'Native UI', source: null, reason: 'Project previews, category filters and inline details need clarity, not another animated wrapper. ProfileCard would obscure the actual work.' },
  ticket: { label: 'Event ticket', component: 'Magnet', source: 'Magnet-TS-CSS', reason: 'A small bounded pull belongs on one save action. Keyboard focus stays neutral; edition selection and event information stay still.' },
};
function Icon({ name = 'arrow' }: { name?: 'arrow' | 'play' | 'pause' | 'check' | 'close' | 'bookmark' }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{name === 'arrow' ? <path d="M5 12h14m-6-6 6 6-6 6"/> : name === 'play' ? <path d="m9 5 11 7-11 7V5Z"/> : name === 'pause' ? <path d="M8 5v14M16 5v14"/> : name === 'check' ? <path d="m5 12 4 4L19 6"/> : name === 'close' ? <path d="m6 6 12 12M18 6 6 18"/> : <path d="M7 4h10v16l-5-4-5 4V4Z"/>}</svg>;
}
const tracks = [{ name: 'Soft Signal', time: '3:42' }, { name: 'Glasshouse', time: '4:18' }, { name: 'Blue Hour', time: '5:06' }, { name: 'Everything, Slowly', time: '3:57' }];

function Sleeve({ small = false }: { small?: boolean }) {
  return <div className={`record-sleeve ${small ? 'sleeve-small' : ''}`} aria-label="Original abstract blue and coral album artwork"><div className="sleeve-grid"/><div className="sleeve-orb"/><div className="sleeve-ribbon"/><span className="sleeve-top">FORM / SOUND</span><span className="sleeve-name">SOFT<br/>SIGNAL<span>VOL. 04</span></span><span className="sleeve-bottom">AN EXERCISE IN FEELING<br/>33⅓ RPM / STEREO</span><span className="sleeve-corner">FS—004</span></div>;
}

function Release({ active }: { active: boolean }) {
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(18);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const host = document.querySelector('.landing');
    if (!host) return;
    const read = () => setPaused(host.getAttribute('data-paused') === 'true');
    const observer = new MutationObserver(read);
    observer.observe(host, { attributes: true, attributeFilter: ['data-paused'] }); read();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !active || reduced || paused) return;
    const timer = window.setInterval(() => { if (!document.hidden) setProgress(value => value >= 100 ? 0 : value + .35); }, 150);
    return () => clearInterval(timer);
  }, [playing, active, reduced, paused]);
  return <div className="release-demo" data-playing={playing && !reduced && !paused}>
    <div className="release-topline"><span className="form-logo"><i/>form / sound</span><span>Independent sounds. Considered objects.</span><span className="release-catalog">CATALOGUE / 004</span></div>
    <div className="release-layout"><div className="release-art"><div className="vinyl-record" aria-hidden="true"><div><span>FS</span><i/></div></div><SpotlightCard className="release-sleeve-light" spotlightColor="#d1e4ff" intensity={.32} borderGlow={.4} spotlightSize={300} ambient={false} flare={false} grain={0}><Sleeve/></SpotlightCard><div className="sleeve-caption"><span>ART DIRECTION / FORM STUDIO</span><span>2026</span></div></div>
      <div className="release-info"><div className="release-tags"><span>NEW RELEASE</span><span>ELECTRONIC / AMBIENT</span></div><h3>Soft Signal<span>by The Quiet Hours</span></h3><p className="release-description">For the space between one thing and the next.<br/>Four tracks. A slower kind of electricity.</p><div className="track-list" role="group" aria-label="Select a track">{tracks.map((item, i) => <button key={item.name} aria-pressed={track === i} onClick={() => { setTrack(i); setProgress(0); }}><span className="track-number" aria-hidden="true">{String(i + 1).padStart(2,'0')}</span><span>{item.name}</span><span className="track-active" aria-hidden="true">{track === i ? <i/> : null}</span><time aria-hidden="true">{item.time}</time></button>)}</div><div className="release-player"><button className="preview-play" aria-label={playing ? 'Pause visual preview' : 'Start visual preview'} aria-pressed={playing} onClick={() => setPlaying(value => !value)}><Icon name={playing ? 'pause' : 'play'}/></button><div className="preview-display"><div><span>{tracks[track].name}</span><span>VISUAL PREVIEW</span></div><label className="sr-only" htmlFor="preview-position">Preview position</label><input id="preview-position" type="range" min="0" max="100" value={progress} onChange={event => setProgress(Number(event.target.value))} style={{ '--position': `${progress}%` } as React.CSSProperties}/></div><div className="wave-bars" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} style={{'--bar':i,'--height':`${12+(i*19%31)}px`} as React.CSSProperties}/>)}</div></div><div className="release-footnote"><span>Visual preview only · no audio</span><span>4 TRACKS / 17:03</span></div></div></div>
    <div className="release-bottomline"><span>A fictional release, designed for this showcase.</span><span>GOOD MUSIC TAKES ITS TIME.</span></div>
  </div>;
}

const projects = [
  { name:'Aesop House', category:'Branding', type:'Brand identity', color:'sage', description:'A warm identity for a contemporary guesthouse. A flexible wordmark, tactile packaging and a considered welcome.', deliverables:['Identity direction','Packaging system','Welcome stationery'] },
  { name:'OFFGRID', category:'Digital', type:'Digital experience', color:'orange', description:'An editorial destination for getting outside. Expansive type and an intentionally simple reading experience.', deliverables:['Website concept','Responsive design','Editorial system'] },
  { name:'FORM 07', category:'Editorial', type:'Art & culture journal', color:'blue', description:'A journal built around image, rhythm and space. A modular layout with enough room for unexpected stories.', deliverables:['Cover direction','Layout system','Print specification'] },
  { name:'Morrow', category:'Branding', type:'Objects for everyday', color:'pink', description:'A playful material language for everyday objects. A bright palette balances a precise typographic system.', deliverables:['Brand strategy','Visual identity','Object labels'] },
];

function Workspace() {
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const detail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selected === null) return;
    detail.current?.focus({preventScroll:true});
    detail.current?.scrollIntoView({block:'nearest',behavior:'instant'});
  }, [selected]);
  return <div className="workspace-demo"><header className="workspace-header"><span className="workspace-logo"><i/>folio<span>/ studio workspace</span></span><span className="workspace-avatar" aria-label="Demo studio profile">AC</span></header><div className="workspace-content"><div className="workspace-heading"><div><p>MONDAY, DECEMBER 21</p><h3>Room for good work.</h3><span>Four projects. One shared point of view.</span></div><div className="workspace-presence"><span/><span/><span/><p>Studio library<br/><strong>Demo workspace</strong></p></div></div><div className="workspace-toolbar"><div role="group" aria-label="Filter projects">{['All projects','Branding','Digital','Editorial'].map(item => <button key={item} aria-pressed={filter === item} onClick={() => { setFilter(item); setSelected(null); }}>{item}{item === 'All projects' && <span>4</span>}</button>)}</div><span>GRID VIEW</span></div><div className="project-grid">{projects.map((project, i) => (filter === 'All projects' || filter === project.category) && <button key={project.name} ref={el => { triggers.current[i] = el; }} className="project-tile" aria-expanded={selected === i} aria-controls="project-detail" onClick={() => setSelected(i)}><div className={`project-cover cover-${project.color}`} aria-hidden="true"><span className="project-cover-small">{project.type}</span><span className="project-cover-word">{project.name}</span><div className="project-cover-object" aria-hidden="true"/><span className="project-cover-mark">STUDIO COLLECTION / {String(i+1).padStart(2,'0')}</span><span className="project-open"><Icon/></span></div><div className="project-meta"><span>{project.name}<small>{project.type}</small></span><span className="project-category">{project.category}</span></div></button>)}</div>{selected !== null && <div id="project-detail" ref={detail} tabIndex={-1} className="project-detail" aria-label={`${projects[selected].name} project details`}><div><span>PROJECT NOTES</span><h4>{projects[selected].name}</h4><p>{projects[selected].description}</p></div><ul>{projects[selected].deliverables.map(item => <li key={item}><Icon name="check"/>{item}</li>)}</ul><button aria-label="Close project details" onClick={() => { const previous = selected; setSelected(null); triggers.current[previous]?.focus({preventScroll:true}); }}><Icon name="close"/></button></div>}<footer className="workspace-footer"><span><i/>All changes are local to this demo</span><span>SELECT A PROJECT TO EXPLORE <Icon/></span></footer></div></div>;
}

function Ticket() {
  const [edition, setEdition] = useState<'day'|'after'>('day');
  const [saved, setSaved] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  return <div className="ticket-demo"><div className="ticket-context"><span className="ticket-studio">ASSEMBLY / CULTURE IN GOOD COMPANY</span><h3>Meet outside<br/>the ordinary.</h3><p>A day of talks, new perspectives and<br/>the people behind the work.</p><div className="ticket-editions" role="group" aria-label="Choose event edition"><button aria-pressed={edition === 'day'} onClick={() => setEdition('day')}>Day session<span>Ideas & conversations</span></button><button aria-pressed={edition === 'after'} onClick={() => setEdition('after')}>After hours<span>Sound & connection</span></button></div><div className="event-facts"><div><span>WHEN</span><strong>18 September 2027</strong></div><div><span>WHERE</span><strong>The Glassworks, London</strong></div></div><p className="ticket-disclaimer">Fictional event. No booking or payment.</p></div><div className="ticket-art"><div className="ticket-pass" data-edition={edition}><div className="ticket-pass-top"><span>ASSEMBLY</span><span>ADMIT ONE<br/>EXAMPLE PASS</span></div><div className="ticket-graphic" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div><div className="ticket-pass-title"><span>{edition === 'day' ? 'A GATHERING OF GOOD IDEAS' : 'WHEN THE CONVERSATION CONTINUES'}</span><h4>{edition === 'day' ? <>New<br/>perspectives.</> : <>After<br/>the hours.</>}</h4></div><div className="ticket-perforation"/><div className="ticket-stub"><div><span>{edition === 'day' ? 'DAY SESSION' : 'AFTER HOURS'}</span><strong>{edition === 'day' ? '10:00 — 18:00' : '19:00 — LATE'}</strong><small>18 SEP 2027 / LONDON</small></div><div className="ticket-barcode" aria-hidden="true"/><span className="ticket-serial">AS / 01827</span></div></div><div className="ticket-save"><Magnet padding={28} maxOffset={6} magnetStrength={5} tilt={0} scale={1} disabled={reduced || focused}><button onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} className="save-event" aria-pressed={saved} onClick={() => setSaved(value => !value)}><Icon name={saved ? 'check' : 'bookmark'}/>{saved ? 'Event saved' : 'Save this event'}<Icon/></button></Magnet><span role="status">{saved ? 'Saved for this visit. No booking or purchase.' : 'Keep a little inspiration close.'}</span></div></div></div>;
}

export function Showcase() {
  const [scene, setScene] = useState<Scene>('release');
  const choice = choices[scene];
  return <section className="crafted-showcase section-wrap" id="choices" aria-labelledby="choices-title"><div className="crafted-heading"><h2 id="choices-title">Different interfaces.<br/>Different reasons to choose.</h2><p>Explore a React Bits spotlight, a native workspace and a bounded magnetic action. See why each treatment fits—and what stays still.</p></div><div className="showcase-switcher" role="group" aria-label="Choose an example interface">{(Object.keys(choices) as Scene[]).map((key,i) => <button key={key} aria-pressed={scene === key} aria-controls={`example-${key}`} onClick={() => setScene(key)}><span className="switcher-index" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{choices[key].label}<Icon/></button>)}</div><div className="crafted-stage" data-scene={scene}><div id="example-release" hidden={scene !== 'release'}><Release active={scene === 'release'}/></div><div id="example-workspace" hidden={scene !== 'workspace'}><Workspace/></div><div id="example-ticket" hidden={scene !== 'ticket'}><Ticket/></div></div><div className="showcase-notes"><span>Interactive concept interfaces. Sample content.</span><details key={scene}><summary>Behind the design <span>{choice.component}</span><Icon/></summary><div><p>{choice.reason}</p>{choice.source && <a href={`https://reactbits.dev/r/${choice.source}.json`} target="_blank" rel="noreferrer">Inspect official {choice.component} source <Icon/></a>}</div></details></div></section>;
}
