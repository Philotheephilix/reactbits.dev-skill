import { build } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

// One source for crawlers and visitors: render the same landing tree at build time.
// Client mounting enables interaction; no user-agent-dependent content is served.
await build();
await build({configFile:false,base:'/reactbits.dev-skill/',build:{ssr:'src/prerender.tsx',outDir:'.cache/prerender',emptyOutDir:true},define:{'import.meta.env.BASE_URL':JSON.stringify('/reactbits.dev-skill/')}});
const { render } = await import(pathToFileURL(resolve('.cache/prerender/prerender.js')).href);
const file='dist/index.html';
const html=await readFile(file,'utf8');
await writeFile(file,html.replace('<div id="root"></div>',`<div id="root">${render()}</div>`));
await mkdir('dist/react-bits/references',{recursive:true});
for(const name of ['SKILL.md','references/setup.md','references/selection.md']){
  await writeFile(`dist/react-bits/${name}`,await readFile(`react-bits/${name}`,'utf8'));
}
const guide=await readFile('public/llms.txt','utf8');
const skill=await readFile('react-bits/SKILL.md','utf8');
const setup=await readFile('react-bits/references/setup.md','utf8');
const selection=await readFile('react-bits/references/selection.md','utf8');
await writeFile('dist/llms-full.txt',`${guide}\n\n## Complete skill\n\n${skill}\n\n## Setup reference\n\n${setup}\n\n## Selection reference\n\n${selection}`);
