import {cpSync,mkdirSync,rmSync,writeFileSync,readdirSync} from 'node:fs';import {execFileSync} from 'node:child_process';
for(const f of readdirSync('src').filter(f=>f.endsWith('.js')))execFileSync(process.execPath,['--check','src/'+f],{stdio:'inherit'});
rmSync('dist',{recursive:true,force:true});mkdirSync('dist');cpSync('index.html','dist/index.html');cpSync('src','dist/src',{recursive:true});writeFileSync('dist/.nojekyll','');console.log('Versión estática generada en dist/');
