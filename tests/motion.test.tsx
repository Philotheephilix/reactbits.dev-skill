import React from 'react';
import { it, expect, afterEach } from 'vitest';
import { render, screen, act, cleanup } from '@testing-library/react';
import { useReducedMotion } from '../src/useReducedMotion';
afterEach(cleanup);
it('reacts to motion preference changes after mount', () => {
  let listener: (() => void) | undefined;
  const query = {matches:false,addEventListener:(_name:string,callback:()=>void)=>{listener=callback;},removeEventListener:()=>{}};
  Object.defineProperty(window,'matchMedia',{configurable:true,value:()=>query});
  function Probe(){return <span>{useReducedMotion()?'static':'animated'}</span>;}
  render(<Probe/>);
  expect(screen.getByText('animated')).toBeTruthy();
  act(()=>{query.matches=true;listener?.();});
  expect(screen.getByText('static')).toBeTruthy();
});
