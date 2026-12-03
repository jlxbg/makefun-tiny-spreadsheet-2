import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},H={e:'#CIRC!'};
const ie=v=>v&&v.e!==undefined,iN=v=>typeof v=='number',iS=v=>typeof v=='string',iB=v=>typeof v=='boolean';
const fi=x=>isFinite(x)?x:U;
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function lx(s){const t=[];for(const m of s.matchAll(RX)){
if(m[1])t.push(['n',+m[1]]);else if(m[2])t.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const q=m[3].replaceAll('$','').split(':'),a=q[0].charCodeAt(0)&31,b=+q[0].slice(1);if(q[1]){const c=q[1].charCodeAt(0)&31,d=+q[1].slice(1);t.push(['g',a<c?a:c,b<d?b:d,a<c?c:a,b<d?d:b])}else t.push(['r',a,b])}else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]])}return t}
function ps(s){const t=lx(s);let i=0;
const io=v=>t[i]&&t[i][0]==='o'&&t[i][1]===v;
const pr=()=>{const x=t[i++];if(!x)throw 0;
if('ns'.includes(x[0]))return['l',x[1]];
if('rg'.includes(x[0]))return x;
if(x[0]==='w'){if(io('(')){i++;const a=[];if(!io(')')){a.push(ex(1));while(io(',')){i++;a.push(ex(1))}}if(!io(')'))throw 0;i++;return['f',x[1],a]}const w=x[1];return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w]}
if(x[0]==='o'&&x[1]==='('){const e=ex(1);if(!io(')'))throw 0;i++;return e}throw 0};
const un=()=>{if(io('-')||io('+'))return['u',t[i++][1],un()];let a=pr();while(io('%')){i++;a=['p',a]}return a};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=un(),b;while(t[i]&&t[i][0]==='o'&&(b=BP[t[i][1]])>=p){const o=t[i++][1];a=['b',o,a,ex(b+1)]}return a};
const z=ex(1);if(t[i])throw 0;return z}
function rf(n,S,G){if(n[0]==='r')S.push(n);else if(n[0]==='g')G.push(n);else if(n[0]==='b'){rf(n[2],S,G);rf(n[3],S,G)}else if(n[0]==='u')rf(n[2],S,G);else if(n[0]==='p')rf(n[1],S,G);else if(n[0]==='f')for(const a of n[2])rf(a,S,G)}
function sv(tx){const cs=new Map(),FL=[];
for(const ln of tx.split('\n')){if(!ln)continue;const q=ln.split('\t'),rn=q[0],ct=q[1],c=rn.charCodeAt(0)&31,r=+rn.slice(1),x={c,r,ref:rn};
if(ct[0]==='='){x.a=ps(ct.slice(1));FL.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?!0:ct==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
cs.set(r*32+c,x)}
for(const f of FL){const S=[],G=[];rf(f.a,S,G);const d=new Set();
for(const s of S){const g=cs.get(s[2]*32+s[1]);if(g&&g.a)d.add(g)}
for(const q of G)for(const g of FL)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])d.add(g);
f.d=d}
const CC=new Set();
for(const f of FL){const sn=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w===f){CC.add(f);break}if(sn.has(w))continue;sn.add(w);st.push(...w.d)}}
const gt=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(CC.has(x))return H;if(!('v'in x)){const v=ev(x.a);x.v=v===null?0:v}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(iN(v))return v;if(v===null)return 0;if(ie(v))return v;if(iB(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const tT=v=>{if(iS(v))return v;if(v===null)return'';if(ie(v))return v;if(iB(v))return v?'TRUE':'FALSE';return v===0?'0':+v.toPrecision(15)+''};
const tB=v=>{if(iB(v))return v;if(ie(v))return v;if(v===null)return!1;if(iN(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:V};
const rk=v=>iN(v)?0:iS(v)?1:2;
const od=(a,b)=>{if(a===null)a=iN(b)?0:iS(b)?'':!1;if(b===null)b=iN(a)?0:iS(a)?'':!1;const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const ci=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of ci(q)){if(ie(v))return v;if(iN(v))o.push(v)}}else{const v=tN(ev(x));if(ie(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>ie(v)?v:Math.trunc(v),cg=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cg(a,1,2))return V;const t=tT(ev(a[0]));if(ie(t))return t;const n=a.length===2?wh(tN(ev(a[1]))):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cg(a,1,1))return V;let n=tN(ev(a[0]));if(ie(n))return n;n|=0;if(n<61||n>2958465)return U;const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const FN={
SUM:a=>{const x=ns(a);return ie(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return ie(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:a=>{const x=ns(a);return ie(x)?x:x.reduce((m,v)=>v<m?v:m,x.length?x[0]:0)},
MAX:a=>{const x=ns(a);return ie(x)?x:x.reduce((m,v)=>v>m?v:m,x.length?x[0]:0)},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of ci(q))if(iN(v))n++}else{const v=ev(x);if(iN(v))n++;else if(iB(v)||(iS(v)&&!ie(tN(v))))n++}}return n},
IF:a=>{if(!cg(a,2,3))return V;const c=tB(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{if(!cg(a,3,4))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wh(tN(ev(a[2])));if(ie(c))return c;const p=a.length===4?tB(ev(a[3])):!0;if(ie(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,ci(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cg(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wh(tN(ev(a[1])));if(ie(r))return r;let c=1;if(a.length===3){c=wh(tN(ev(a[2])));if(ie(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cg(a,2,3))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wh(tN(ev(a[2])));if(ie(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,ci(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?ci(q):[ev(x)]){const t=tT(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{if(!cg(a,1,1))return V;const t=tT(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{if(!cg(a,3,3))return V;const p=[];for(const x of a){const v=wh(tN(ev(x)));if(ie(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{switch(n[0]){
case'l':return n[1];case'w':return N;case'r':return gt(n[1],n[2]);case'g':return V;
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return ie(x)?x:-x}
case'p':{const x=tN(ev(n[1]));return ie(x)?x:x/100}
case'f':return FN[n[1]]?FN[n[1]](n[2]):N;
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}};
const bn=(op,a,b)=>{if(op==='&'){const s=tT(a);if(ie(s))return s;const t=tT(b);return ie(t)?t:s+t}
if('=<><><=>='.includes(op)){if(ie(a))return a;if(ie(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=tN(a);if(ie(x))return x;const y=tN(b);if(ie(y))return y;
if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);if(op==='/')return y===0?D:fi(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return Number.isNaN(p)?U:fi(p)};
const fm=v=>ie(v)?v.e:iB(v)?v?'TRUE':'FALSE':iS(v)?JSON.stringify(v):v===null?'0':''+(v||0);
return FL.map(x=>x.ref+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',sv(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
