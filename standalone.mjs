// Optional single-file offline preview; normal GitHub build uses ES modules.
import {readFileSync,writeFileSync} from 'node:fs';
const modules={core:'C',simulation:'S',io:'IO',charts:'CH'};
let code='';
for(const [name,alias] of Object.entries(modules)){
 let source=readFileSync(`src/${name}.js`,'utf8'),names=[];
 source=source.replace(/import\s*\{([^}]+)\}\s*from\s*['"]\.\/([^'"]+)\.js['"];?/g,(_,fields,mod)=>`const {${fields}}=${modules[mod]};`);
 source=source.replace(/export\s+(const|function|class)\s+([\w$]+)/g,(_,kind,n)=>{names.push(n);return `${kind} ${n}`});
 code+=`const ${alias}=(()=>{${source}\nreturn {${names.join(',')}};})();\n`;
}
let app=readFileSync('src/app.js','utf8').replace(/import\s+\*\s+as\s+\w+\s+from\s+['"][^'"]+['"];?/g,'').replace(/import\s*\{([^}]+)\}\s*from\s*['"]\.\/charts\.js['"];?/g,(_,fields)=>`const {${fields}}=CH;`);
code+=`(()=>{${app}\n})();`;
const html=readFileSync('index.html','utf8').replace('<link rel="stylesheet" href="./src/style.css">',()=>`<style>${readFileSync('src/style.css','utf8')}</style>`).replace('<script type="module" src="./src/app.js"></script>',()=>`<script>${code.replaceAll('</script','<\\/script')}</script>`);
writeFileSync(process.argv[2]||'mermacontrol-offline.html',html);console.log('Vista autónoma generada.');
