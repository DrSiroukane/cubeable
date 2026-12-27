import{M as e,Si as t,Xa as n,Za as r,fi as i,gl as a,gt as o,ml as s,tn as c,xi as l}from"./index-DgNvHnCk.js";var u=a(s(),1),d=r.span`
  &[data-colour] {
    ${e}
    color: var(--part);
  }
`,f=r.b`
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: 1.55em;
  height: 1.55em;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: #16202c;
  color: #ffffff;
  font-size: 0.9em;
  line-height: 1;
`,p=r.span`
  white-space: nowrap;
`,m=r.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  strong {
    color: var(--text);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--accent);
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

  /* The same as in src/signs/shapes.js. A screen reader already says the colour. */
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
    padding: 0 0.25em;
    border-radius: 0.25em;
    color: #ffffff;
  }
  [data-theme="light"] & [data-colour="white"] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--line);
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="yellow"] {
    background: #ffe500;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="green"] {
    background: #0a7d27;
  }
  [data-theme="light"] & [data-colour="blue"] {
    background: #1450d8;
  }
  [data-theme="light"] & [data-colour="orange"] {
    background: #ff9a1f;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="red"] {
    background: #d01f1f;
  }

  code {
    background: var(--soft);
    border-radius: 0.25rem;
    padding: 0.1rem 0.3rem;
    font-size: 1.05em;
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
`,h=r.div`
  border-left: 3px solid var(--accent);
  padding: 0.25rem 0.75rem;
  min-height: 3rem;
  align-self: stretch;

  &[data-status="right"] {
    border-color: var(--good);
  }
  &[data-status="wrong"] {
    border-color: var(--bad);
  }
`,g=r.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;

  li[data-done="false"] {
    opacity: 0.6;
  }
`,_=n(),v=({children:e})=>{let t=c(e);return t.every(({notations:e})=>e.length===1)?o(e):e.includes(`(`)?t.map(({notations:e,times:t})=>{let n=e.join(` `);return t>1?`(${n})×${t}`:n}).join(` `):t.map(({start:e,notations:n,times:r,colour:i},a)=>{let s=o(n.join(` `)),c=n.length>1&&t.length>1;return _.jsxs(u.Fragment,{children:[a>0&&` `,_.jsx(d,{"data-colour":i,children:c?`(${s})`:s}),r>1&&`×${r}`]},e)})},y=e=>e.includes(`(`)&&e.length>24||void 0,b=/^[\u00a0\u202f]?[.,:;!?)،؛؟]/,x=e=>e?.text.match(b)?.[0]??``,S=({parts:e})=>e.map(({text:t,isMoves:n,isLetter:r,colour:i,isKeyWord:a},o)=>n?_.jsx(`code`,{dir:`ltr`,"data-is-long":y(t),children:_.jsx(v,{children:t})},o):r?_.jsxs(p,{children:[_.jsx(f,{children:t}),x(e[o+1])]},o):i?_.jsx(`b`,{"data-colour":i,children:t},o):a?_.jsx(`strong`,{children:t},o):e[o-1]?.isLetter?t.slice(x({text:t}).length):t),C=({children:e})=>_.jsx(S,{parts:t(e,i)}),w=({texts:e})=>l(e,i).map((e,t)=>_.jsx(`p`,{children:_.jsx(S,{parts:e})},t));export{g as a,h as i,C as n,m as r,w as t};