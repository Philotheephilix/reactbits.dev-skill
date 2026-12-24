import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Field } from './Field';
import { DesignTransition } from './DesignTransition';
import { Installation, Workflow } from './App';
import { Showcase } from './Showcase';
import { useReducedMotion } from './useReducedMotion';
import './landing.css';
import './judgment.css';

const repo = 'https://github.com/Philotheephilix/reactbits.dev-skill';

export default function Landing() {
  const [active, setActive] = useState('intro');
  const [good, setGood] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const updateTone = useCallback((value: boolean) => setGood(value), []);
  useEffect(() => {
    let frame = 0;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-story-section]'));
    const read = () => {
      frame = 0;
      const current = sections.find(element => { const box = element.getBoundingClientRect(); return box.top <= innerHeight * .45 && box.bottom > innerHeight * .45; }) ?? sections[0];
      if (current) {
        setActive(current.id === 'design-region' ? 'design-story' : current.id);
        if (current.id !== 'design-region') setGood(true);
      }
      for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
        if (element.getBoundingClientRect().top < innerHeight * .9) element.dataset.visible = 'true';
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    read();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);
  const scene = useMemo(() => ({ scope: `#${active}`, mood: { level: active === 'intro' ? .85 : .48, tone: good ? 0 : 1, fps: 30 }, visit: `${active}-${good}`, step: 0 }), [active, good]);
  return <div className="landing" data-tone={good ? 'green' : 'red'} data-paused={paused || reduced}>
    <a className="skip-link" href="#main">Skip to content</a>
    {!paused && !reduced && <Field className="living-field" scene={scene} follow pointer/>}
    <header className="landing-header"><a className="landing-brand" href="#intro">React Bits <span>skill</span></a><nav aria-label="Main navigation"><a href="#design-story">The difference</a><a href="#choices">The choices</a><a href={repo}>GitHub</a><a href="#install" className="landing-install">Install skill <span aria-hidden="true">↗</span></a></nav></header>
    <main id="main">
      <section id="intro" className="landing-hero" data-story-section aria-labelledby="landing-title">
        <p className="maintenance-notice"><strong>This repository is no longer maintained now that the official React Bits skill has been released. Please use the <a href="https://reactbits.dev/get-started/skill">official skill</a> instead.</strong></p>
        <div className="hero-word" data-field="focus"><h1 id="landing-title" data-field="word">React Bits skill</h1></div>
        <div className="landing-proposition" data-field="focus"><h2>Choose the right component.<br/>Not just another effect.</h2><p>A portable skill that helps coding agents choose and integrate React Bits components.<br/>Discover current source through official shadcn MCP or CLI—and know when native UI is enough.</p><div className="landing-actions"><a className="landing-primary" href="#install">Install React Bits skill <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.5"/></svg></a><a href="#design-story">See the difference <span aria-hidden="true">↓</span></a></div></div>
        <div className="landing-hero-bottom"><span>Intelligent selection.<br/>Official shadcn MCP.</span><span>Scroll to see judgment<br/>change the interface.</span><button onClick={() => setPaused(value => !value)} disabled={reduced} aria-pressed={paused || reduced}>{reduced ? 'Reduced motion' : paused ? 'Play atmosphere' : 'Pause atmosphere'}</button></div>
      </section>
      <div data-story-section id="design-region"><DesignTransition onTone={updateTone}/></div>
      <div id="selection-region" data-story-section data-reveal><Showcase/></div>
      <section id="discovery" data-story-section className="discovery section-wrap" data-reveal aria-labelledby="discovery-title"><div><h2 id="discovery-title">Discover what exists.<br/>Choose what belongs.</h2><p>Search the current React Bits registry with official shadcn MCP when available, or use the official CLI. The skill guides comparison, source inspection and integration—not just discovery.</p><a className="text-link" href={`${import.meta.env.BASE_URL}react-bits/SKILL.md`}>Read the complete skill <span aria-hidden="true">↗</span></a><p>MCP means Model Context Protocol: a standard for connecting AI applications to tools and data. <a href="https://modelcontextprotocol.io/">Model Context Protocol documentation</a>.</p></div><div className="discovery-diagram"><div className="discovery-node">Your interface<small>Purpose · Style · Inputs</small></div><div className="discovery-line" aria-hidden="true"><i/></div><div className="discovery-node skill-node" data-field="pulse" data-field-every="3200">React Bits skill<small>Compare · Inspect · Choose</small></div><div className="discovery-line" aria-hidden="true"><i/></div><div className="discovery-node">Official shadcn tooling<small>Registry discovery · Component delivery</small></div><div className="discovery-terminal"><span>Illustrative shadcn MCP search</span><code>search_items_in_registries</code><pre>{'{ registries: ["@react-bits"], query: "card" }'}</pre><p>A small shortlist. Verified variants. Inspected source.<br/>Tool access and installation remain separate; tool names depend on the host.</p></div></div></section>
      <div id="process-region" data-story-section data-reveal><Workflow/></div>
      <div id="installation-region" data-story-section data-reveal><Installation/></div>
      <section id="faq" className="product-faq section-wrap" aria-labelledby="faq-title"><h2 id="faq-title">Before you install</h2><p>What the skill adds, what official tooling does, and what remains your agent’s responsibility.</p>{[
        ['What is React Bits skill?', 'React Bits skill (react-bits) is portable guidance for coding agents building React interfaces. It helps them compare components, inspect current source and integrate a suitable treatment—or choose simpler native UI.'],
        ['Is this the official React Bits MCP server?', 'No. This is an independent skill, not affiliated with React Bits. React Bits documents registry access through the official shadcn MCP server. This skill provides guidance for using that tooling; it is not a server or installer.'],
        ['Do I need MCP to use the skill?', 'No. When shadcn MCP tools are available, the agent can use them for registry discovery and command generation. Otherwise, the skill directs it to the official shadcn CLI for search, inspection and component delivery.'],
        ['Does installing the skill configure tools or add components?', 'No. Installing the skill adds guidance. MCP configuration, permissions and component installation are separate steps. Review proposed changes and authorize installation before your agent runs an add command.'],
        ['Which coding agents can use it?', 'Use the Skills CLI shown above to select a supported coding agent. For manual installation, OpenCode and compatible agents can use the complete react-bits/ directory in their supported skill location. Discovery and automatic loading depend on the host; ask for react-bits explicitly when needed.'],
        ['Does it include React Bits Pro or guarantee accessible, fast UI?', 'No. It does not provide React Bits Pro access or guarantee design, accessibility or performance outcomes. It instructs the agent to inspect the selected component and verify the integrated experience.'],
      ].map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<p><a href={`${import.meta.env.BASE_URL}llms.txt`}>Agent-readable guide</a> · <a href={`${import.meta.env.BASE_URL}react-bits/references/setup.md`}>Skill setup reference</a> · <a href="https://ui.shadcn.com/docs/mcp">Official shadcn MCP setup</a> · <a href="https://ui.shadcn.com/docs/cli">Official shadcn CLI documentation</a></p></section>
    </main>
    <footer className="site-footer section-wrap"><div><a className="footer-brand" href="#intro">React Bits skill</a><p>Independent skill. Not affiliated with React Bits.</p><a href="https://philotheephilix.in/" rel="author" aria-label="By Philotheephilix — creator website">By Philotheephilix</a></div><div className="footer-links"><a href={repo}>GitHub ↗</a><a href="https://reactbits.dev">React Bits ↗</a><a href={`${import.meta.env.BASE_URL}THIRD_PARTY_NOTICES.md`}>Component license</a><a href={`${import.meta.env.BASE_URL}LICENSE`}>Site license</a></div><p className="license-note">Skill & original site code: MIT. React Bits components © David Haz, MIT + Commons Clause. Living field adapted from the author’s Kiroween project; MIT notice included.</p></footer>
  </div>;
}
