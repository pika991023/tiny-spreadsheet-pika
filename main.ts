import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D='#DIV/0!',V='#VALUE!',Q='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!';
const isE=v=>v&&v.e,F=c=>({e:c});
const R=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([\w.]+)|([<>=]+|[-+*/^&%(),]))/g;
function parse(s,ds){
const t=[...s.matchAll(R)];
let i=0;
const is=v=>t[i]&&t[i][5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const prim=()=>{
const x=t[i++];
if(x[1]!==undefined)return['l',+x[1]];
if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){const p=x[3].replaceAll('$','').split(':');const c=s=>[s.charCodeAt(0)-64,+s.slice(1)],A=c(p[0]);if(!p[1])return['g',...A,...A];const g=['g',...A,...c(p[1])];ds.push(g);return g;}
if(x[4]!==undefined){const w=x[4];if(is('(')){i++;const a=[];if(!is(')')){do a.push(cmp());while(is(',')&&i++);}i++;return['f',w,a];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w];}
if(x[5]==='('){const e=cmp();i++;return e;}};
const un=()=>{let a=is('-')||is('+')?['u',t[i++][5],un()]:prim();while(is('%')){i++;a=['p',a];}return a;};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<>><=>=');
return cmp();}
const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s===+s?+s:s;
let AT=[];
function load(txt){
AT=[];
for(const ln of txt.split('\n')){if(!ln)continue;const t=ln.indexOf('\t');const C=ln.charCodeAt(0)-64,R=+ln.slice(1,t),k=R*32+C;const c=ln.slice(t+1),e=c[0]==='=';let a=null,v,b;if(e){const ds=[];a=parse(c.slice(1),ds);b=ds.some(d=>C>=d[1]&&C<=d[3]&&R>=d[2]&&R<=d[4]);}else v=con(c);AT[k]={a,v,b};}}
const fin=x=>isFinite(x)?x:F(U);
const val=(c,r)=>{
const x=AT[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(x.b)return F(C);
if(x.v!==undefined)return x.v;
x.b=1;
const v=ev(x.a);
x.b=0;
return x.v=v??0;};
const NTR=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{
if(typeof v!=='string')return isE(v)?v:v===null?0:+v;
const m=NTR.exec(v);
return m?m[2]?+m[1]/100:+m[1]:F(V);};
const toT=v=>{
if(typeof v==='string')return v;
if(typeof v!=='number')return isE(v)?v:v===null?'':v?'TRUE':'FALSE';
return String(+v.toPrecision(15));};
const toB=v=>{
if(typeof v!=='string')return isE(v)?v:v===null?false:!!v;
return v==='TRUE'?true:v==='FALSE'?false:F(V);};
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const ord=(a,b)=>{
if(a===null)a=[0,'',false][rk(b)];
if(b===null)b=[0,'',false][rk(a)];
const ra=rk(a),rb=rk(b);
if(ra!==rb)return ra-rb;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y);}
return(a>b)-(a<b);};
const rct=n=>n[0]==='g'?n:null;
const cls=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const nums=as=>{
const o=[];
for(const a of as){const q=rct(a);if(q){for(const v of cls(q)){if(isE(v))return v;if(typeof v==='number')o.push(v);}}else{const v=toN(ev(a));if(isE(v))return v;o.push(v);}}
return o;};
const look=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(o*t<=0)f=k;else break;}
return f;};
const wn=a=>{const v=toN(ev(a));return isE(v)?v:Math.trunc(v);};
const vm=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return F(A);const q=rct(a[1]);if(!q)return F(V);return[v,q];};
const ag=a=>{const x=nums(a);if(isE(x))return x;let s=0,n=0,m=x[0]??0,M=m;for(const v of x){s+=v;n++;if(v<m)m=v;if(v>M)M=v;}return[s,n,m,M];};
const FN={
SUM:a=>{const x=ag(a);return isE(x)?x:fin(x[0]);},
AVERAGE:a=>{const x=ag(a);return isE(x)?x:x[1]?fin(x[0]/x[1]):F(D);},
MIN:a=>{const x=ag(a);return isE(x)?x:x[2];},
MAX:a=>{const x=ag(a);return isE(x)?x:x[3];},
COUNT:a=>{let n=0;for(const x of a){const q=rct(x);if(q){for(const v of cls(q))if(typeof v==='number')n++;continue;}const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'?1:typeof v==='string'&&NTR.test(v)?1:0;}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const w=vm(a);if(isE(w))return w;const[v,q]=w;const c=wn(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return F(V);if(c>q[3]-q[1]+1)return F(Q);const k=look(v,cls(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return F(A);return val(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rct(a[0]);if(!q)return F(V);let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return F(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F(Q);return val(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const w=vm(a);if(isE(w))return w;const[v,q]=w;let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return F(A);const k=look(v,cls(q),t);return k<0?F(A):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rct(x);for(const v of q?cls(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const p=a.map(wn);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return F(U);const s=Date.UTC(y,m-1,d)/864e5+25569;if(s!==s||s<61||s>2958465)return F(U);return s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return F(V);return l?t.slice(0,n):n===0?'':t.slice(-n);}
function part(a,k){let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return F(U);const s=new Date((n-25569)*864e5).toISOString().split('-');return[+s[0],+s[1],+s[2].slice(0,2)][k];}
function ev(n){
switch(n[0]){
case'l':return n[1];
case'g':return n[1]===n[3]&&n[2]===n[4]?val(n[1],n[2]):F(V);
case'm':return F(N);
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:-x;}
case'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100;}
case'f':{const f=FN[n[1]];return f===undefined?F(N):f(n[2]);}
case'b':return bi(n[1],ev(n[2]),ev(n[3]));}}
function bi(o,a,b){
if(o==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t;}
if('+-*/^'.includes(o)){const x=toN(a),y=toN(b);if(isE(x))return x;if(isE(y))return y;
if(o==='^'){if(x===0)return y===0?F(U):y<0?F(D):0;const p=x**y;return p!==p?F(U):fin(p);}
const r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:y===0?F(D):x/y;return isE(r)?r:fin(r);}
if(isE(a))return a;if(isE(b))return b;const x=ord(a,b);
return o==='='?x===0:o==='<>'?x!==0:o[0]==='<'?(o[1]?x<=0:x<0):o[1]?x>=0:x>0;}
const fv=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
for(const id of f.readdirSync(I).sort()){
const txt=f.readFileSync(I+'/'+id+'/workbook.txt','utf8');
load(txt);
let out='';
for(const ln of txt.split('\n')){if(!ln)continue;const t=ln.indexOf('\t');if(ln[t+1]==='=')out+=ln.slice(0,t)+'\t'+fv(val(ln.charCodeAt(0)-64,+ln.slice(1,t)))+'\n';}
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',out);}
