import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const stories = [
  { title:'A different kind of presence.', category:'SPACES / PERSPECTIVES', description:'Spaces that make us look again. A study in texture, light and the things we choose to keep.', note:'An imagined studio visit exploring light, sculptural forms and spaces designed around people.', theme:'stone' },
  { title:'Everyday, reconsidered', category:'OBJECTS / MATERIAL CULTURE', description:'Familiar things. Unexpected character. Finding a new perspective in the objects around us.', note:'Three everyday objects, examined through material, proportion and use.', theme:'clay' },
  { title:'Room for the unexpected.', category:'IDEAS / CREATIVE PRACTICE', description:'A conversation about making space for ideas that don’t arrive in a straight line.', note:'A fictional conversation about experimentation, creative routines and the value of unfinished ideas.', theme:'ink' },
];
const clamp = (value:number) => Math.max(0,Math.min(1,value));

function Journal({ fixed }: { fixed?: 'bad'|'good' }) {
  const [selected,setSelected] = useState(0);
  const [reading,setReading] = useState(false);
  const reduced=useReducedMotion();
  const story=stories[selected];
  const move=(event:React.PointerEvent<HTMLDivElement>)=>{
    if(reduced || event.pointerType!=='mouse' || event.currentTarget.closest('.landing')?.getAttribute('data-paused')==='true')return;
    const box=event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--px',String((event.clientX-box.left)/box.width-.5));
    event.currentTarget.style.setProperty('--py',String((event.clientY-box.top)/box.height-.5));
  };
  return <div className="journal transform-preview" data-theme={story.theme} style={fixed ? {'--progress':fixed==='good'?1:0,'--align':fixed==='good'?1:0,'--hierarchy':fixed==='good'?1:0,'--quiet':fixed==='good'?1:0} as React.CSSProperties:undefined}>
    <header className="journal-header preview-top"><span className="journal-brand">OFFSET<span>Culture, considered.</span></span><div><span>Independent journal</span><span>ISSUE 024 / 2026</span></div><span className="journal-header-mark" aria-hidden="true">↗</span></header>
    <div className="journal-feature"><div className="journal-main-art" onPointerMove={move} onPointerLeave={event=>{event.currentTarget.style.setProperty('--px','0');event.currentTarget.style.setProperty('--py','0');}} aria-label="Original sculptural editorial artwork"><div className="journal-art-plane"/><div className="journal-art-object"><i/><i/><i/></div><div className="journal-art-light"/><span className="journal-art-caption">FORM / MATERIAL / PERSPECTIVE</span><span className="journal-art-number">{String(selected+1).padStart(2,'0')} — 03</span></div><div className="journal-text preview-type"><span>{story.category}</span><h3>{story.title}</h3><p>{story.description}</p><button onClick={()=>setReading(value=>!value)} aria-label="Read the featured story" aria-expanded={reading}> {reading?'Close the featured story':'Read the featured story'} <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5"/></svg></button>{reading && <p className="journal-reading" role="status">{story.note}</p>}<div className="journal-byline"><span className="journal-author" aria-hidden="true">O</span><span>From the editors<small>6 MIN READ / SAMPLE STORY</small></span></div></div></div>
    <div className="journal-stories" role="group" aria-label="Choose a featured story">{stories.map((item,i)=><button key={item.title} aria-pressed={selected===i} onClick={()=>{setSelected(i);setReading(false);}}><div className={`journal-thumbnail thumbnail-${item.theme}`} aria-hidden="true"><i/><i/></div><span><small aria-hidden="true">{item.category.split(' / ')[0]}</small>{item.title}</span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="m6 18 12-12M6 6h12v12" stroke="currentColor" strokeWidth="1.5"/></svg></button>)}</div>
    <div className="journal-noise preview-noise" aria-hidden="true"><span>Every effect.<br/>All at once.</span><span>MORE IS MORE</span><span>DON’T MISS THIS</span></div><footer className="journal-footer"><span>A fictional journal. Real interface interactions.</span><span>LOOK CLOSER. THINK FURTHER.</span></footer>
  </div>;
}

export function DesignTransition({ onTone }: { onTone:(good:boolean)=>void }) {
  const host=useRef<HTMLElement>(null);
  const override=useRef<number|null>(null);
  const manualAt=useRef(0);
  const position=useRef(0);
  const [progress,setProgress]=useState(0);
  const reduced=useReducedMotion();
  useEffect(()=>{
    let frame=0;
    const read=()=>{frame=0;if(override.current!==null&&performance.now()-manualAt.current>200&&Math.abs(scrollY-position.current)>2)override.current=null;position.current=scrollY;const box=host.current?.getBoundingClientRect();if(!box)return;const next=override.current??clamp(-box.top/Math.max(1,box.height-innerHeight));setProgress(next);if(box.top<innerHeight*.7&&box.bottom>innerHeight*.3)onTone(next>=.5);};
    const queue=()=>{if(!frame)frame=requestAnimationFrame(read);};
    const resume=()=>{override.current=null;queue();};
    const keyboard=(event:KeyboardEvent)=>{if((event.target as HTMLElement).closest('input,button'))return;if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(event.key))resume();};
    window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);window.addEventListener('wheel',resume,{passive:true});window.addEventListener('touchmove',resume,{passive:true});window.addEventListener('keydown',keyboard);read();
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);window.removeEventListener('wheel',resume);window.removeEventListener('touchmove',resume);window.removeEventListener('keydown',keyboard);};
  },[onTone]);
  const choose=(value:number)=>{manualAt.current=performance.now();position.current=scrollY;override.current=value;setProgress(value);onTone(value>=.5);};
  return <section ref={host} id="design-story" className="design-story judgment-story" data-design={progress<.5?'bad':'good'} style={{'--progress':progress,'--align':clamp(progress/.38),'--hierarchy':clamp((progress-.18)/.5),'--quiet':clamp((progress-.5)/.4)} as React.CSSProperties} aria-labelledby="design-title"><div className="transform-sticky judgment-sticky"><div className="judgment-heading"><h2 id="design-title">Same components.<br/>Different judgment.</h2><p>Not more decoration.<br/>A clearer reason for every detail.</p><div className="judgment-state"><span>{progress<.5?'Bad design':'Good design'}</span><small>{progress<.34?'Competing for attention':progress<.7?'Finding the hierarchy':'Everything has a purpose'}</small></div></div><div className="judgment-live transform-art"><Journal/></div><div className="judgment-controls"><button aria-label="Show bad design" onClick={()=>choose(0)}>Show bad design</button><label className="sr-only" htmlFor="design-intention">Design intention</label><input id="design-intention" type="range" min="0" max="100" value={Math.round(progress*100)} onChange={event=>choose(Number(event.target.value)/100)}/><button aria-label="Show good design" onClick={()=>choose(1)}>Show good design</button><div className="judgment-steps"><span data-complete={progress>.33}>Align the composition</span><span data-complete={progress>.66}>Let the story lead</span><span data-complete={progress>.9}>Make effects earn their place</span></div></div><div className="static-comparison"><article className="static-bad"><h3>Bad design</h3><Journal fixed="bad"/></article><article className="static-good"><h3>Good design</h3><Journal fixed="good"/></article></div><span className="judgment-hint">{reduced?'Both states shown without motion':'Scroll to transform · drag to explore · select a story'}</span></div></section>;
}
