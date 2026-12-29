import{$u as e,Bt as t,L as n,Ru as r,T as i,Y as a,gl as o,hl as s,kn as c,td as l,tl as u,zu as d}from"./index-BCwxH-4j.js";var f=l(e(),1),p=f.createContext(!1),m=p.Provider,h=()=>{let e=f.useContext(p);return n=>t(n,{hasTips:e})},g=d.span`
  &[data-colour] {
    ${n}
    color: var(--part);
  }
`,_=d.b`
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: 1.55em;
  height: 1.55em;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: #16202c;
  color: #ffffff;
  font-size: 0.9em;
  line-height: 1;
`,v=d.span`
  white-space: nowrap;
`,y=d.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  p:last-of-type {
    margin-bottom: 0;
  }

  strong {
    color: var(--text);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }

  /* Lighter than on the cube, to be easy to read. */
  [data-colour="white"] {
    color: #fff;
  }
  [data-colour="yellow"] {
    color: #ffeb3b;
  }
  [data-colour="green"] {
    color: #4cd06a;
  }
  [data-colour="blue"] {
    color: #6ea8ff;
  }
  [data-colour="orange"] {
    color: #ffa033;
  }
  [data-colour="red"] {
    color: #ff6b5e;
  }
  /* Only a Megaminx has these. */
  [data-colour="lightGreen"] {
    color: #9bea5e;
  }
  [data-colour="lightBlue"] {
    color: #7fd4ff;
  }
  [data-colour="pink"] {
    color: #ff9fd2;
  }
  [data-colour="cream"] {
    color: #f6dfa4;
  }
  [data-colour="purple"] {
    color: #c08cf5;
  }

  /* The same as in src/ui/signs/shapes.js. A screen reader already says the colour. */
  [data-signs="true"] & {
    [data-colour="white"]::before {
      content: "○\\00a0" / "";
    }
    [data-colour="yellow"]::before {
      content: "●\\00a0" / "";
    }
    [data-colour="green"]::before {
      content: "▲\\00a0" / "";
    }
    [data-colour="blue"]::before {
      content: "■\\00a0" / "";
    }
    [data-colour="orange"]::before {
      content: "✚\\00a0" / "";
    }
    [data-colour="red"]::before {
      content: "★\\00a0" / "";
    }
    [data-colour="lightGreen"]::before {
      content: "♦\\00a0" / "";
    }
    [data-colour="lightBlue"]::before {
      content: "∨\\00a0" / "";
    }
    [data-colour="pink"]::before {
      content: "♥\\00a0" / "";
    }
    [data-colour="cream"]::before {
      content: "☾\\00a0" / "";
    }
    [data-colour="purple"]::before {
      content: "►◄\\00a0" / "";
    }
  }

  /* On a light background, they look like the stickers. */
  [data-theme="light"] & [data-colour]:where(:not(code *)) {
    padding: 0.02em 0.3em;
    border-radius: 0.3em;
    color: #ffffff;
    font-weight: 500;
  }
  [data-theme="light"] & [data-colour="white"] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--line);
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="yellow"] {
    background: #ffe500;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="green"] {
    background: #0a7d27;
  }
  [data-theme="light"] & [data-colour="blue"] {
    background: #1450d8;
  }
  [data-theme="light"] & [data-colour="orange"] {
    background: #ff9a1f;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="red"] {
    background: #d01f1f;
  }
  [data-theme="light"] & [data-colour="lightGreen"] {
    background: #7be032;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="lightBlue"] {
    background: #5fcbff;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="pink"] {
    background: #ff8ac8;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="cream"] {
    background: #f6dfa4;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="purple"] {
    background: #8a2bd0;
  }

  code {
    background: var(--surface-subtle);
    /* Not a border, which would make the lines higher. */
    box-shadow: inset 0 0 0 1px var(--border);
    border-radius: 0.375rem;
    padding: 0.1rem 0.3rem;
    font-family: inherit;
    font-size: 1.05em;
    font-weight: 500;
    /* Only breaks if it is longer than a whole line. */
    display: inline-block;
    max-width: 100%;
    box-sizing: border-box;
  }
  code[data-is-long] {
    display: inline;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
`,b=d.div`
  border-inline-start: 3px solid var(--accent);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  padding: 0.5rem 0.875rem;
  min-height: 3rem;
  align-self: stretch;
  box-sizing: border-box;

  /* The words above it need the room. */
  ${a} {
    padding: 0.25rem 0.75rem;
  }

  &[data-status="right"] {
    border-inline-start-color: var(--good);
    background: var(--good-soft);
  }
  &[data-status="wrong"] {
    border-inline-start-color: var(--bad);
    background: var(--bad-soft);
  }
`,x=d.ol`
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  display: grid;
  gap: 0.3rem;
  font-size: 0.925rem;

  li[data-done="true"] {
    color: var(--good);
    font-weight: 500;
  }

  li[data-done="false"] {
    opacity: 0.65;
  }
`,S={en:{U:[`yellow`],D:[`white`],F:[`green`],B:[`blue`],R:[`orange`],L:[`red`]},fr:{U:[`jaune`,`jaune`,`jaunes`,`jaunes`],D:[`blanc`,`blanche`,`blancs`,`blanches`],F:[`vert`,`verte`,`verts`,`vertes`],B:[`bleu`,`bleue`,`bleus`,`bleues`],R:[`orange`,`orange`,`orange`,`orange`],L:[`rouge`,`rouge`,`rouges`,`rouges`]},ar:{U:[`أصفر`,`صفراء`,`أصفران`,`أصفرين`,`أصفر`],D:[`أبيض`,`بيضاء`,`أبيضان`,`أبيضين`,`أبيض`],F:[`أخضر`,`خضراء`,`أخضران`,`أخضرين`,`أخضر`],B:[`أزرق`,`زرقاء`,`أزرقان`,`أزرقين`,`أزرق`],R:[`برتقالي`,`برتقالية`,`برتقاليان`,`برتقاليين`,`برتقاليًا`],L:[`أحمر`,`حمراء`,`أحمران`,`أحمرين`,`أحمر`]}},C={en:`an? `,fr:`(?:(?:de|à) l|[ld])['’]|(?:le|du|au|de) `,ar:`[وف]?(?:لل|[بكل]?(?:ال)?)`},w={"le ":`l’`,"du ":`de l’`,"au ":`à l’`,"de ":`d’`},T={en:(e,t)=>e?`${e[0]}${t?`n `:` `}`:``,fr:(e,t)=>{let n=e.toLowerCase().replace(`'`,`’`),r=t?w[n]:Object.keys(w).find(e=>w[e]===n);return r?e[0]===n[0]?r:r[0].toUpperCase()+r.slice(1):e},ar:e=>e},E=e=>{let t=[...new Set(Object.values(S[e]).flat())].sort((e,t)=>t.length-e.length);return RegExp(`(?<![\\p{L}\\p{M}])(${C[e]})?(${t.join(`|`)})(⁠)?(?![\\p{L}\\p{M}])`,`giu`)},D=Object.fromEntries(Object.keys(S).map(e=>[e,E(e)])),O=(e,t,n)=>{let r=S[n];return e.replace(D[n],(e,i=``,a,o)=>{let s=a.toLowerCase(),c=Object.keys(r).find(e=>r[e].includes(s)),l=r[c].indexOf(s)+ +!!o,u=r[t[c]][l],d=a[0]!==s[0];return T[n](i,t[c]===`R`)+(d?u[0].toUpperCase()+u.slice(1):u)})},k=r(),A=({children:e})=>{let t=h(),n=c(e);return n.every(({notations:e})=>e.length===1)?t(e):e.includes(`(`)?n.map(({notations:e,times:t})=>{let n=e.join(` `);return t>1?`(${n})×${t}`:n}).join(` `):n.map(({start:e,notations:r,times:i,colour:a},o)=>{let s=t(r.join(` `)),c=r.length>1&&n.length>1;return k.jsxs(f.Fragment,{children:[o>0&&` `,k.jsx(g,{"data-colour":a,children:c?`(${s})`:s}),i>1&&`×${i}`]},e)})},j=e=>e.length>(e.includes(`(`)?24:36)||void 0,M=/^[\u00a0\u202f]?[.,:;!?)،؛؟]/,N=e=>e?.text.match(M)?.[0]??``,P=({parts:e})=>e.map(({text:t,isMoves:n,isLetter:r,colour:i,isKeyWord:a},o)=>{if(n){let n=j(t),r=n?``:N(e[o+1]),i=k.jsx(`code`,{dir:`ltr`,"data-is-long":n,children:k.jsx(A,{children:t})});return r?k.jsxs(v,{children:[i,r]},o):k.jsx(f.Fragment,{children:i},o)}if(r)return k.jsxs(v,{children:[k.jsx(_,{children:t}),N(e[o+1])]},o);if(i)return k.jsx(`b`,{"data-colour":i,children:t},o);if(a)return k.jsx(`strong`,{children:t},o);let s=e[o-1];return s?.isLetter||s?.isMoves&&!j(s.text)?t.slice(N({text:t}).length):t}),F=()=>{let e=i();return t=>e?O(t,e,u.language):t},I=({children:e})=>{let t=F();return k.jsx(P,{parts:o(t(e),u)})},L=({texts:e})=>{let t=F();return s(e.map(t),u).map((e,t)=>k.jsx(`p`,{children:k.jsx(P,{parts:e})},t))};export{x as a,b as i,I as n,m as o,y as r,h as s,L as t};