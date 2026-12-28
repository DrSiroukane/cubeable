import{$a as e,Dl as t,M as n,Ti as r,Tl as i,W as a,eo as o,gt as s,hi as c,tn as l,wi as u}from"./index-BOKmB5AS.js";var d=t(i(),1),f=d.createContext(!1),p=f.Provider,m=()=>{let e=d.useContext(f);return t=>s(t,{hasTips:e})},h=o.span`
  &[data-colour] {
    ${n}
    color: var(--part);
  }
`,g=o.b`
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
`,_=o.span`
  white-space: nowrap;
`,v=o.div`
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
`,y=o.div`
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
`,b=o.ol`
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
`,x=e(),S=({children:e})=>{let t=m(),n=l(e);return n.every(({notations:e})=>e.length===1)?t(e):e.includes(`(`)?n.map(({notations:e,times:t})=>{let n=e.join(` `);return t>1?`(${n})×${t}`:n}).join(` `):n.map(({start:e,notations:r,times:i,colour:a},o)=>{let s=t(r.join(` `)),c=r.length>1&&n.length>1;return x.jsxs(d.Fragment,{children:[o>0&&` `,x.jsx(h,{"data-colour":a,children:c?`(${s})`:s}),i>1&&`×${i}`]},e)})},C=e=>e.includes(`(`)&&e.length>24||void 0,w=/^[\u00a0\u202f]?[.,:;!?)،؛؟]/,T=e=>e?.text.match(w)?.[0]??``,E=({parts:e})=>e.map(({text:t,isMoves:n,isLetter:r,colour:i,isKeyWord:a},o)=>n?x.jsx(`code`,{dir:`ltr`,"data-is-long":C(t),children:x.jsx(S,{children:t})},o):r?x.jsxs(_,{children:[x.jsx(g,{children:t}),T(e[o+1])]},o):i?x.jsx(`b`,{"data-colour":i,children:t},o):a?x.jsx(`strong`,{children:t},o):e[o-1]?.isLetter?t.slice(T({text:t}).length):t),D=({children:e})=>x.jsx(E,{parts:r(e,c)}),O=({texts:e})=>u(e,c).map((e,t)=>x.jsx(`p`,{children:x.jsx(E,{parts:e})},t));export{b as a,y as i,D as n,p as o,v as r,m as s,O as t};