import{Bu as e,Cu as t,F as n,Ru as r,Tt as i,Vi as a,dn as o,na as s,q as c,ta as l,wu as u}from"./index-N2PyKQ67.js";var d=e(r(),1),f=d.createContext(!1),p=f.Provider,m=()=>{let e=d.useContext(f);return t=>i(t,{hasTips:e})},h=d.createContext(null),g=()=>d.useContext(h),_=u.span`
  &[data-colour] {
    ${n}
    color: var(--part);
  }
`,v=u.b`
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
`,y=u.span`
  white-space: nowrap;
`,b=u.div`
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
`,x=u.div`
  border-inline-start: 3px solid var(--accent);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  padding: 0.5rem 0.875rem;
  min-height: 3rem;
  align-self: stretch;
  box-sizing: border-box;

  /* The words above it need the room. */
  ${c} {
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
`,S=u.ol`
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
`,C={en:{U:[`yellow`],D:[`white`],F:[`green`],B:[`blue`],R:[`orange`],L:[`red`]},fr:{U:[`jaune`,`jaune`,`jaunes`,`jaunes`],D:[`blanc`,`blanche`,`blancs`,`blanches`],F:[`vert`,`verte`,`verts`,`vertes`],B:[`bleu`,`bleue`,`bleus`,`bleues`],R:[`orange`,`orange`,`orange`,`orange`],L:[`rouge`,`rouge`,`rouges`,`rouges`]},ar:{U:[`أصفر`,`صفراء`,`أصفران`,`أصفرين`,`أصفر`],D:[`أبيض`,`بيضاء`,`أبيضان`,`أبيضين`,`أبيض`],F:[`أخضر`,`خضراء`,`أخضران`,`أخضرين`,`أخضر`],B:[`أزرق`,`زرقاء`,`أزرقان`,`أزرقين`,`أزرق`],R:[`برتقالي`,`برتقالية`,`برتقاليان`,`برتقاليين`,`برتقاليًا`],L:[`أحمر`,`حمراء`,`أحمران`,`أحمرين`,`أحمر`]}},w={en:`an? `,fr:`(?:(?:de|à) l|[ld])['’]|(?:le|du|au|de) `,ar:`[وف]?(?:لل|[بكل]?(?:ال)?)`},T={"le ":`l’`,"du ":`de l’`,"au ":`à l’`,"de ":`d’`},E={en:(e,t)=>e?`${e[0]}${t?`n `:` `}`:``,fr:(e,t)=>{let n=e.toLowerCase().replace(`'`,`’`),r=t?T[n]:Object.keys(T).find(e=>T[e]===n);return r?e[0]===n[0]?r:r[0].toUpperCase()+r.slice(1):e},ar:e=>e},D=e=>{let t=[...new Set(Object.values(C[e]).flat())].sort((e,t)=>t.length-e.length);return RegExp(`(?<![\\p{L}\\p{M}])(${w[e]})?(${t.join(`|`)})(⁠)?(?![\\p{L}\\p{M}])`,`giu`)},O=Object.fromEntries(Object.keys(C).map(e=>[e,D(e)])),k=(e,t,n)=>{let r=C[n];return e.replace(O[n],(e,i=``,a,o)=>{let s=a.toLowerCase(),c=Object.keys(r).find(e=>r[e].includes(s)),l=r[c].indexOf(s)+ +!!o,u=r[t[c]][l],d=a[0]!==s[0];return E[n](i,t[c]===`R`)+(d?u[0].toUpperCase()+u.slice(1):u)})},A=t(),j=({children:e})=>{let t=m(),n=o(e);return n.every(({notations:e})=>e.length===1)?t(e):e.includes(`(`)?n.map(({notations:e,times:t})=>{let n=e.join(` `);return t>1?`(${n})×${t}`:n}).join(` `):n.map(({start:e,notations:r,times:i,colour:a},o)=>{let s=t(r.join(` `)),c=r.length>1&&n.length>1;return A.jsxs(d.Fragment,{children:[o>0&&` `,A.jsx(_,{"data-colour":a,children:c?`(${s})`:s}),i>1&&`×${i}`]},e)})},M=e=>e.length>(e.includes(`(`)?24:36)||void 0,N=/^[\u00a0\u202f]?[.,:;!?)،؛؟]/,P=e=>e?.text.match(N)?.[0]??``,F=({parts:e})=>e.map(({text:t,isMoves:n,isLetter:r,colour:i,isKeyWord:a},o)=>{if(n){let n=M(t),r=n?``:P(e[o+1]),i=A.jsx(`code`,{dir:`ltr`,"data-is-long":n,children:A.jsx(j,{children:t})});return r?A.jsxs(y,{children:[i,r]},o):A.jsx(d.Fragment,{children:i},o)}if(r)return A.jsxs(y,{children:[A.jsx(v,{children:t}),P(e[o+1])]},o);if(i)return A.jsx(`b`,{"data-colour":i,children:t},o);if(a)return A.jsx(`strong`,{children:t},o);let s=e[o-1];return s?.isLetter||s?.isMoves&&!M(s.text)?t.slice(P({text:t}).length):t}),I=()=>{let e=g();return t=>e?k(t,e,a.language):t},L=({children:e})=>{let t=I();return A.jsx(F,{parts:s(t(e),a)})},R=({texts:e})=>{let t=I();return l(e.map(t),a).map((e,t)=>A.jsx(`p`,{children:A.jsx(F,{parts:e})},t))};export{S as a,p as c,x as i,m as l,L as n,h as o,b as r,g as s,R as t};