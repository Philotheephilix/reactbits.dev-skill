import React, { useEffect, useState } from 'react';
import Aurora from './components/Aurora';
import SpotlightCard from './components/SpotlightCard';
import Magnet from './components/Magnet';
import { CopyCommand } from './CopyCommand';
import { useReducedMotion } from './useReducedMotion';

const repo = 'https://github.com/Philotheephilix/reactbits.dev-skill';
type Scene = 'portfolio' | 'account' | 'interaction';
const scenes = {
  portfolio: { name: 'Creative portfolio', need: 'Make the work feel worth exploring.', choice: 'SpotlightCard', reason: 'A little light follows attention. The work, its title and its link stay in charge.', rejected: 'TiltedCard would add movement where the composition already has depth.', source: 'SpotlightCard-TS-CSS' },
  account: { name: 'Account overview', need: 'Make useful information easy to find.', choice: 'A static surface', reason: 'No animated card required. Clear labels and spacing do more for a task-focused interface.', rejected: 'A holographic ProfileCard would compete with everyday account information.', source: null },
  interaction: { name: 'Small interaction', need: 'Give a playful action a small physical response.', choice: 'Magnet', reason: 'A bounded pull rewards a pointer without changing what the button does. Keyboard and touch stay still.', rejected: 'A custom cursor would change the whole interface for one small moment.', source: 'Magnet-TS-CSS' },
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.5"/></svg>;
}

function Background() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    observer.observe(hero);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);
  return <>
    <div className="hero-atmosphere" aria-hidden="true" data-motion={reduced || paused ? 'static' : 'animated'}>
      {!reduced && !paused && visible && <Aurora colorStops={['#183b50', '#7eb8c9', '#a5a4d5']} amplitude={0.8} blend={0.65} speed={0.3} height={0.5} glow={0.35} brightness={0.75} layers={1} mouseInteraction={false} intro={false} dpr={1}/>}
    </div>
    <button className="motion-control" onClick={() => setPaused(value => !value)} disabled={reduced} aria-pressed={paused || reduced}>
      <span className="motion-icon" aria-hidden="true">{paused || reduced ? '▷' : 'Ⅱ'}</span>
      {reduced ? 'Reduced motion' : paused ? 'Play atmosphere' : 'Pause atmosphere'}
    </button>
  </>;
}

export function Specimen() {
  const [scene, setScene] = useState<Scene>('portfolio');
  const [lights, setLights] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const selected = scenes[scene];
  const artwork = <div className="portfolio-art"><div className="art-orbit" aria-hidden="true"/><div className="art-details"><span>Independent creative practice</span><h3>Nocturne</h3><p>A study in light & form.</p><a href="https://reactbits.dev/components/spotlight-card" target="_blank" rel="noreferrer">Explore this component <Arrow diagonal/></a></div><span className="art-index" aria-hidden="true">N / 24</span></div>;
  return <section className="choices section-wrap" id="choices" aria-labelledby="choices-title">
    <div className="section-heading"><div><p className="section-label">The right effect. In the right place.</p><h2 id="choices-title">Taste is a choice.<br/>Not a preset.</h2></div><p className="section-intro">The same library. Three different intentions.<br/>See what the skill chooses—and what it leaves out.</p></div>
    <div className="scene-controls" role="group" aria-label="Choose an example interface">{(Object.keys(scenes) as Scene[]).map(key => <button key={key} aria-pressed={scene === key} aria-controls="specimen" onClick={() => setScene(key)}>{scenes[key].name}<span aria-hidden="true">{scene === key ? '−' : '+'}</span></button>)}</div>
    <div className="specimen" id="specimen">
      <div key={scene} className={`specimen-stage scene-${scene}`} data-scene={scene}>
        <span className="specimen-caption">Interactive specimen</span>
        {scene === 'portfolio' && <SpotlightCard className="portfolio-card" spotlightColor="#adc8e1" intensity={0.15} spotlightSize={340} softness={0.85} borderGlow={0.25} proximity={0} ambient={false} flare={false} grain={0}>{artwork}</SpotlightCard>}
        {scene === 'account' && <div className="account-example"><div className="account-heading"><div className="account-avatar">JD</div><div><h3>Jamie’s workspace</h3><p>Personal account</p></div><span className="account-plan">Free plan</span></div><div className="storage-heading"><span>Storage</span><span>2.4 GB of 5 GB</span></div><div className="storage-track"><span/></div><div className="files-heading">Recent files</div><div className="file-row"><span className="file-icon" aria-hidden="true">↗</span><span>Brand explorations<small>Updated today</small></span><span>128 MB</span></div><div className="file-row"><span className="file-icon" aria-hidden="true">↗</span><span>Summer collection<small>Updated yesterday</small></span><span>64 MB</span></div><p className="sample-note">Sample data. No account connection.</p></div>}
        {scene === 'interaction' && <div className={`magnet-example ${lights ? 'lights-on' : ''}`}><div className="interaction-orbit" aria-hidden="true"/><p>A little pull. A real response.</p><Magnet padding={35} magnetStrength={5} maxOffset={7} tilt={0} scale={1} disabled={reduced || focused}><button className="light-button" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onClick={() => setLights(value => !value)} aria-pressed={lights}>{lights ? 'Lights on' : 'Turn on the light'}<span aria-hidden="true">✳</span></button></Magnet><span role="status" className="interaction-status">{lights ? 'The light is on. Press again to turn it off.' : 'Move closer. Or just press.'}</span></div>}
      </div>
      <div className="rationale"><div className="rationale-top"><span className="choice-dot"/>Selected with intent</div><dl><dt>The need</dt><dd>{selected.need}</dd><dt>The choice</dt><dd className="chosen-name">{selected.choice}</dd><dt>Why it fits</dt><dd>{selected.reason}</dd></dl><div className="rejected"><span>Left out, deliberately</span><p>{selected.rejected}</p></div></div>
    </div>
    <div className="source-strip"><span>{selected.source ? <><span className="source-icon" aria-hidden="true">⌘</span>Actual React Bits source <code>{selected.source}</code></> : 'Native HTML & CSS. Sometimes that’s the right choice.'}</span>{selected.source && <a href={`https://reactbits.dev/r/${selected.source}.json`} target="_blank" rel="noreferrer">Inspect source <Arrow diagonal/></a>}</div>
  </section>;
}

export function Workflow() {
  const steps = [
    ['Understand the interface', 'Read the task, existing design language and input needs before adding an effect.'],
    ['Discover current candidates', 'Search React Bits through available shadcn MCP tools or the official CLI.'],
    ['Compare with a simpler option', 'Shortlist a few treatments. Consider hierarchy, accessibility and rendering cost; native UI can win.'],
    ['Inspect before installing', 'Check the exact variant, source, props, files and dependencies instead of guessing an API.'],
    ['Integrate, then verify', 'Preview changes, run the official add command when authorized, and test the resulting interface.'],
  ];
  return <section className="workflow section-wrap" id="workflow" aria-labelledby="workflow-title"><div className="workflow-heading"><p className="section-label">Judgment first. Tooling second.</p><h2 id="workflow-title">From interface need<br/>to inspected source.</h2><p>The skill guides the choice. Official shadcn tooling supplies discovery and delivery. Integration still needs testing.</p><a className="text-link" href={`${repo}/blob/main/react-bits/SKILL.md`}>Read the skill <Arrow diagonal/></a></div><ol className="workflow-list">{steps.map(([title, body], index) => <li key={title}><span className="step-number">0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>;
}

export function Installation() {
  const commands = 'npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits';
  return <section className="install section-wrap" id="install" aria-labelledby="install-title"><div className="install-heading"><p className="section-label">Bring it to your next build.</p><h2 id="install-title">Install the skill.<br/>Keep the official tooling.</h2><p>Add react-bits to your coding agent for component selection and integration guidance. Configure MCP separately only if you want to use it.</p></div><div className="install-options"><details open><summary>Install with skills.sh<span aria-hidden="true">+</span></summary><div className="details-content"><p>Install with the Skills CLI. Follow its prompts to choose your supported coding agent and installation scope.</p><CopyCommand command={commands}/><a className="text-link" href="https://skills.sh/philotheephilix/reactbits.dev-skill/react-bits">View on skills.sh <Arrow diagonal/></a></div></details><details><summary>Manual installation<span aria-hidden="true">+</span></summary><div className="details-content"><p>Copy the complete <code>react-bits/</code> directory, including references, into your project’s <code>.opencode/skills/react-bits/</code> or <code>.agents/skills/react-bits/</code>.</p><a className="text-link" href={`${repo}#install-the-skill`}>Full installation guide <Arrow diagonal/></a></div></details><details><summary>Optional: connect official shadcn MCP<span aria-hidden="true">+</span></summary><div className="details-content"><p>The skill doesn’t grant tools or configure a server. Connect the official shadcn MCP separately and add the React Bits registry to your project.</p><CopyCommand command={'"@react-bits": "https://reactbits.dev/r/{name}.json"'}/><p className="fine-print">Merge this entry into <code>components.json</code> → <code>registries</code>. Current MCP returns add commands; executing them is a separate step. No MCP available? Use the official CLI.</p><a className="text-link" href="https://reactbits.dev/get-started/mcp" target="_blank" rel="noreferrer">Official MCP setup <Arrow diagonal/></a></div></details><p className="install-note">Your agent decides when to load a skill. Ask it to use <code>react-bits</code> explicitly when needed.</p></div></section>;
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><a href="#" className="brand" aria-label="React Bits skill home"><span className="brand-mark" aria-hidden="true">rb</span><span>React Bits <span className="brand-secondary">skill</span></span></a><nav aria-label="Main navigation"><a href="#choices">The choices</a><a href="#workflow">The process</a><a href={repo} target="_blank" rel="noreferrer" className="github-link">GitHub <Arrow diagonal/></a><a href="#install" className="nav-install">Install skill <Arrow/></a></nav></header><main id="main"><section className="hero" aria-labelledby="hero-title"><Background/><div className="hero-content"><p className="hero-label"><span/>A design instinct for coding agents</p><h1 id="hero-title">A feel for<br/>the right<br/>component.</h1><p className="hero-description">Give your agent more than a library.<br/>Give it the judgment to choose.</p><div className="hero-actions"><a className="primary-button" href="#install">Install React Bits skill <Arrow/></a><a href="#choices" className="hero-explore">See the choices <span aria-hidden="true">↓</span></a></div></div><div className="hero-credit"><span>Aurora</span><span>Live React Bits source. Chosen for atmosphere.</span></div><div className="hero-bottom"><span>Intelligent selection.<br/>Official MCP. Real components.</span><a href="#choices" aria-label="Explore the component choices"><span aria-hidden="true">↓</span></a><span>Not every interface<br/>needs another effect.</span></div></section><Specimen/><div className="manifesto section-wrap"><p>Not a component dump.<br/>Not another installer.</p><p>A skill that knows when to add character.<br/>And when to leave the interface alone.</p></div><Workflow/><Installation/></main><footer className="site-footer section-wrap"><div><a className="footer-brand" href="#">React Bits skill</a><p>Independent skill. Not affiliated with React Bits.</p></div><div className="footer-links"><a href={repo}>GitHub <Arrow diagonal/></a><a href="https://reactbits.dev">React Bits <Arrow diagonal/></a><a href={`${import.meta.env.BASE_URL}THIRD_PARTY_NOTICES.md`}>Component license <Arrow diagonal/></a><a href={`${import.meta.env.BASE_URL}LICENSE`}>Site license <Arrow diagonal/></a></div><p className="license-note">Skill & site code: MIT. Selected React Bits components © David Haz, MIT + Commons Clause.</p></footer></>;
}
