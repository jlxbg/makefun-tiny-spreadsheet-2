import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const E={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},H={e:'#CIRC!'};
const isE=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];let m;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);let i=0;const S=[],G=[];
const op=v=>t[i]&&t[i][5]===v,bi=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const u=x[3].replaceAll('$','').split(':'),p=at(u[0]),q=u[1]?at(u[1]):p,n=u[1]?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]];(u[1]?G:S).push(n);return n}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')'))for(;;){a.push(cm());if(op(','))i++;else break}i++;return['f',w,a]}return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['w',w]}
const e=cm();i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cm=bi(bi(bi(bi(bi(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
const a=cm();a.S=S;a.G=G;return a}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const C=z=>{z+=719468;const e=F(z/146097),d=z-e*146097,o=F((d-F(d/1460)+F(d/36524)-F(d/146096))/365),y=d-(365*o+F(o/4)-F(o/100)),p=F((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-F((153*p+2)/5)+1]};
const EP=D(1899,12,30);
function run(text){
const cells={},order=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,t:ref};
if(s[0]=='='){x.a=P(s.slice(1));order.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r*32+c]=x}
const Fs=Object.values(cells).filter(x=>x.a);
for(const f of Fs){const o=new Set();
for(const s of f.a.S){const g=cells[s[2]*32+s[1]];if(g&&g.a)o.add(g)}
for(const q of f.a.G)for(const g of Fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);
f.d=o}
const circ=new Set();
for(const f of Fs){const sn=new Set(),st=[f];let c=0;while(st.length){const w=st.pop();if(sn.has(w)){if(w==f)c=1;continue}sn.add(w);st.push(...w.d)}if(c)circ.add(f)}
const fin=x=>Number.isFinite(x)?x:U;
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return H;if(x.v==null){const v=ev(x.a);x.v=v===null?0:v}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V};
const toT=v=>{if(isS(v))return v;if(v===null)return'';if(isE(v))return v;if(isB(v))return v?'TRUE':'FALSE';return v===0?'0':String(+v.toPrecision(15))};
const toB=v=>{if(isB(v))return v;if(isE(v))return v;if(v===null)return!1;if(isN(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:V};
const rk=v=>isN(v)?0:isS(v)?1:2;
const cp=(x,y)=>x<y?-1:x>y?1:0;
const df=v=>isN(v)?0:isS(v)?'':!1;
const ord=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=df(b);if(b===null)b=df(a);const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1)return cp(a.toLowerCase(),b.toLowerCase());return cp(+a,+b)};
const rect=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of all(q)){if(isE(v))return v;if(isN(v))o.push(v)}}else{const v=toN(ev(x));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:Math.trunc(v),ck=(a,l,h)=>a.length<l||a.length>h;
const sm=x=>{let s=0;for(const v of x)s+=v;return s},ag=(a,f)=>{const x=nums(a);return isE(x)?x:f(x)};
const side=(a,l)=>{if(ck(a,1,2))return V;const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length==2?wh(toN(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(ck(a,1,1))return V;let n=toN(ev(a[0]));if(isE(n))return n;n=F(n);return n<61||n>2958465?U:C(n+EP)[k]};
const FN={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):E),
MIN:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m}),
MAX:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m}),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of all(q))if(isN(v))n++}else{const v=ev(x);if(isN(v))n++;else if(isB(v)||(isS(v)&&!isE(toN(v))))n++}}return n},
IF:a=>{if(ck(a,2,3))return V;const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rect(a[1]);if(!q)return V;const col=wh(toN(ev(a[2])));if(isE(col))return col;const ap=a.length==4?toB(ev(a[3])):!0;if(isE(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=look(v,all(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return A;return get(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let row=wh(toN(ev(a[1])));if(isE(row))return row;let col=1;if(a.length==3){col=wh(toN(ev(a[2])));if(isE(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return get(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(ck(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rect(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wh(toN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;const p=[];for(const x of a){const v=wh(toN(ev(x)));if(isE(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=F(mo/12),s=D(yy,mo-yy*12+1,1)+d-1-EP;return s<61||s>2958465?U:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(op,a,b){if(op=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op=='+')return fin(x+y);if(op=='-')return fin(x-y);if(op=='*')return fin(x*y);if(op=='/')return y==0?E:fin(x/y);
if(x==0&&y==0)return U;if(x==0&&y<0)return E;const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
function ev(n){switch(n[0]){
case'l':return n[1];case'w':return N;case'r':return get(n[1],n[2]);case'g':return V;
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return isE(x)?x:x==0?0:-x}
case'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100}
case'f':return FN[n[1]]?FN[n[1]](n[2]):N;
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
const fmt=v=>isE(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v===null?'0':String(v==0?0:v);
return order.map(x=>x.t+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
