const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync('static/threads.js','utf8');
const flight=Function(src.slice(src.indexOf('function flight('),src.indexOf('function paperBird('))+'return flight')();
for(const [w,v,a,p] of [[0,'wide',35,75],[1,'sharp',25,95],[2,'normal',45,95]]){
 const [x,y]=flight(v,a,p,w,()=>.5),[r,t]=flight(v,75,10,w,()=>.5);
 assert(x>y&&r<t&&y===t)
}
