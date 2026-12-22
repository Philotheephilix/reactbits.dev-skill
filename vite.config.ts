import { defineConfig } from 'vitest/config';
import { readFileSync } from 'node:fs';
export default defineConfig({base:'/reactbits.dev-skill/',plugins:[{
  name:'production-license-notices',
  generateBundle(){
    for(const file of ['THIRD_PARTY_NOTICES.md','LICENSE'])this.emitFile({type:'asset',fileName:file,source:readFileSync(file,'utf8')});
  }
}],test:{environment:'jsdom',include:['tests/**/*.test.tsx']}});
