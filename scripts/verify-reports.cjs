const fs=require('node:fs');
const path=require('node:path');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk('reports');
for(const ext of ['.html','.json','.xml']){
 const matches=files.filter(f=>f.endsWith(ext)&&fs.statSync(f).size>0);
 if(!matches.length)throw Error('Missing nonempty report '+ext);
 for(const f of matches){const s=fs.readFileSync(f,'utf8');if(ext==='.json')JSON.parse(s);if(ext==='.html'&&!/<html[\s>]/i.test(s))throw Error('Invalid HTML '+f);if(ext==='.xml'&&!/<testsuite[s\s>]/i.test(s))throw Error('Invalid JUnit '+f);}
 console.log('Verified report format:',ext,matches.join(', '));
}
