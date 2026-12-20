// Original procedural reflection render: no third-party media.
function renderChrome39(){
const W=896,H=576;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const height=(x,y)=>{const u=.84*x+.54*y+.12*Math.sin(2.6*y-.7*x)+.07*Math.sin(4*x-1.6*y),v=-.54*x+.84*y;return .105*Math.sin(6.7*u+1.25*Math.sin(2.4*v))+.035*Math.sin(15*u-.9*v)+.065*Math.sin(2.4*v+1.8*u);};
const box=(x,y,cx,cy,hw,hh,angle,blur)=>{const c=Math.cos(angle),s=Math.sin(angle),u=(x-cx)*c+(y-cy)*s,v=-(x-cx)*s+(y-cy)*c;const d=Math.max(Math.abs(u)-hw,Math.abs(v)-hh);return 1-smooth(-blur,blur,d)};
const raw=new Uint8Array((W+1)*H);
for(let j=0;j<H;j++){const y=(j/(H-1)-.5)*2;for(let i=0;i<W;i++){const x=(i/(W-1)-.5)*3.1,eps=.001;const dx=(height(x+eps,y)-height(x-eps,y))/(2*eps),dy=(height(x,y+eps)-height(x,y-eps))/(2*eps),nz=1/Math.sqrt(1+dx*dx+dy*dy),nx=-dx*nz,ny=-dy*nz;const vx=.13*x,vy=.10*y,vz=1,vm=Math.hypot(vx,vy,vz),dot=(nx*vx+ny*vy+nz*vz)/vm;const rx=2*dot*nx-vx/vm,ry=2*dot*ny-vy/vm,rz=2*dot*nz-vz/vm;const az=Math.atan2(rx,Math.max(.0001,rz)),el=Math.atan2(ry,Math.max(.0001,rz));let lin=.008+.022*smooth(-.8,.9,el)+.025*Math.max(0,rz);
lin+=.98*box(az,el,-.44,-.12,.16,1.05,-.27,.018);
lin+=.62*box(az,el,.61,.45,.61,.16,.12,.045);
lin+=1.2*box(az,el,-.15,.85,.85,.06,-.4,.009);
lin+=.32*box(az,el,.84,-.61,.27,.39,.2,.06);
lin+=.1*Math.exp(-((az+.95)**2+(el-.25)**2)/.23);
lin+=.055*Math.exp(-((az-.2)**2+(el+.8)**2)/.06);
const fres=.9+.1*Math.pow(1-Math.max(0,dot),5),light=clamp(lin*fres/(1+.18*lin));raw[j*(W+1)+i+1]=Math.round(255*Math.pow(light,1/2.2));}}
const table=Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
const u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],chunk=(type,data)=>{const t=[...type].map(c=>c.charCodeAt(0));let crc=0xffffffff;for(const x of t)crc=table[(crc^x)&255]^(crc>>>8);for(const x of data)crc=table[(crc^x)&255]^(crc>>>8);return [...u32(data.length),...t,...data,...u32((crc^0xffffffff)>>>0)]};
let adA=1,adB=0;for(const x of raw){adA=(adA+x)%65521;adB=(adB+adA)%65521}
let def=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i),inv=(~len)&65535;def.push(i+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8);for(let j=i;j<i+len;j++)def.push(raw[j])}def.push(...u32((adB<<16)|adA));
const png=[137,80,78,71,13,10,26,10,...chunk("IHDR",[...u32(W),...u32(H),8,0,0,0,0]),...chunk("IDAT",def),...chunk("IEND",[])];const alpha="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";let b64="";for(let i=0;i<png.length;i+=3){const v=(png[i]<<16)|((png[i+1]||0)<<8)|(png[i+2]||0);b64+=alpha[(v>>18)&63]+alpha[(v>>12)&63]+(i+1<png.length?alpha[(v>>6)&63]:"=")+(i+2<png.length?alpha[v&63]:"=")}return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><title>ASCEND — original studio reflection render</title><image width="${W}" height="${H}" href="data:image/png;base64,${b64}"/></svg>`;
}
require('node:fs').writeFileSync(require('node:path').join(__dirname,'..','chrome-reflection-39.svg'),renderChrome39());
