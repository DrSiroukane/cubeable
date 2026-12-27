import{$s as e,Ct as t,Ds as n,Es as r,Ja as i,Ka as a,Ks as o,L as s,Mc as c,Na as l,Ns as u,Os as d,Ps as f,Sr as p,Ts as m,Uc as h,Vc as g,Wr as ee,Ya as te,Z as _,_ as v,_r as ne,at as re,bc as y,br as ie,co as ae,ct as oe,d as b,dt as x,et as se,fi as S,h as C,hi as w,it as ce,lc as le,ll as ue,mi as de,nc as et,nl as tt,nt,ot as rt,pc as it,po as at,qa as T,qi as ot,rc as st,ri as ct,rt as lt,si as E,sl as ut,st as dt,tt as en,u as tn,v as nn,vc as D,vr as rn,xs as an,zs as on}from"./index-BJWzLKfu.js";import{t as sn}from"./TextField-D6q9ElBY.js";import{n as O,r as cn,t as k}from"./FlatFigure-ByfmzcES.js";import{n as A,r as ln}from"./LessonText-C-NFiq2q.js";import{t as un}from"./TopBar-Z2xxrQVi.js";import{t as dn}from"./drawSkewbSide-Czcvx3_4.js";import{t as j}from"./Square1Picture-DAgDe_Li.js";var M=a(),er=l(M.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),N=ue(ut(),1),P=34*Math.PI/180,tr=28*Math.PI/180,F=1.5,nr=([e,t,n])=>[e*Math.cos(P)-n*Math.sin(P),(e*Math.sin(P)+n*Math.cos(P))*Math.sin(tr)-t*Math.cos(tr)],I={U:{out:[0,1,0],right:[1,0,0],above:[0,0,-1]},F:{out:[0,0,1],right:[1,0,0],above:[0,1,0]},R:{out:[1,0,0],right:[0,0,-1],above:[0,1,0]}},L=({out:e,right:t,above:n})=>([r,i])=>nr(e.map((e,a)=>e*F+t[a]*(r-F)+n[a]*(F-i))),{corners:rr,stickers:ir}=dn(.16);Object.keys(I).flatMap(ie);var ar=(e,t)=>{let n=p(e),r=ne(e,t),i=Object.entries(I);return{sides:i.map(([e,t])=>({key:e,corners:rr.map(L(t))})),stickers:i.flatMap(([e,t])=>ie(e).map(e=>{let{corners:i,middle:a}=ir[rn(e)];return{key:e,letter:r.includes(e)?n[e]:null,corners:i.map(L(t)),middle:L(t)(a)}}))}},R=e=>L(I[e])([F,F]),or=()=>[...`RLU`].map(e=>({letter:e,at:nr(st[e].map(e=>e*F))})),sr=()=>[[.65,2.35],[2.35,.65]].map(L(I.R)),cr=()=>[R(`U`),R(`R`)],lr=`#16202c`,ur=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),dr=e=>{if(e===`wheel`)return cr();let t=sr();return e===`back`?t.toReversed():t},ei=({letter:e,at:t})=>{let n=1+.42/Math.hypot(...t);return M.jsx(`text`,{x:t[0]*n,y:t[1]*n,dy:`0.36em`,textAnchor:`middle`,fontSize:.75,fontWeight:700,fill:lr,children:e})},ti=`-2.36 -2.4 4.72 4.8`,ni=`-2.8 -3.1 5.6 5.5`,z=({setup:e,shown:n,label:r,turn:i,way:a,hasLetters:o})=>{let{sides:s,stickers:c}=ar(le(e),n),[l,u]=i?dr(i):[...a??``].map(R);return M.jsxs(`svg`,{viewBox:o?ni:ti,...r?{role:`img`,"aria-label":r}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[s.map(({key:e,corners:t})=>M.jsx(`polygon`,{points:ur(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),c.map(({key:e,letter:t,corners:n})=>M.jsx(`polygon`,{"data-sticker":t??`hidden`,points:ur(n),fill:C[t]??`#5b616b`},e)),c.map(({key:e,letter:n,middle:[r,i]})=>M.jsx(t,{letter:n,x:r,y:i,size:.6},e)),l&&M.jsx(nn,{from:l,to:u,gap:a?.35:0,head:.3}),o&&or().map(({letter:e,at:t})=>M.jsx(ei,{letter:e,at:t},e))]})},ri=T.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    calc(1rem + env(safe-area-inset-bottom)) env(safe-area-inset-left);
  color: var(--text);
  background: var(--screen);

  > main {
    background: none;
  }

  @media print {
    position: static;
    overflow: visible;
    background: none;
    padding: 0;

    > header,
    > header + div {
      display: none;
    }
  }
`,ii=T.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,ai=T(ln)`
  --text: #16202c;
  --line: #8b95a5;
  --soft: rgba(20, 40, 70, 0.1);
  --accent: #1257a8;
  --part-plain: rgba(20, 40, 70, 0.65);
  --part-right-hand: #8e24aa;
  --part-left-hand: #00796b;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  box-sizing: border-box;
  max-width: 54rem;
  margin: 0 auto 1.5rem;
  padding: 1.25rem;
  color: var(--text);
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  font-size: 1rem;
  line-height: 1.4;
  /* Browsers leave out the backgrounds on paper otherwise. */
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;

  h2 {
    margin: 0;
    font-size: 1.2em;
    line-height: 1.3;
  }

  ul {
    margin: 0.35rem 0 0;
    padding-inline-start: 1.2rem;
  }

  code {
    font-size: 1em;
    white-space: nowrap;
  }

  [data-on-paper] {
    display: none;
  }

  > section:not([data-group]) {
    display: grid;
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
    padding: 0.75rem 0;
    border-top: 1px solid var(--line);
    break-inside: avoid;
  }

  /* The cases are below, over the whole width, in as many columns as fit in. */

  > section[data-layout="wide"] > div:nth-of-type(1) {
    grid-column: 2 / -1;
  }
  > section[data-layout="wide"] > div:last-child {
    grid-column: 1 / -1;
    grid-auto-flow: row;
    grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
  }

  @media (min-width: 48rem) {
    display: flex;
    flex-direction: column;
    aspect-ratio: 210 / 297;
    padding: 2.5rem 3rem;

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 5rem minmax(0, 1.25fr) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: center;
    }
    > section[data-layout="half"] {
      grid-template-columns: 5rem minmax(0, 1fr) minmax(0, 1.1fr);
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    aspect-ratio: auto;
    /* Less than what is left of A4 and of letter paper, so that nothing ever goes on
    to a page of its own. */
    min-height: 245mm;
    max-width: none;
    margin: 0;
    /* Arabic letters go higher than their line, and must not end up on the page before. */
    padding: 2mm 0 0;
    box-shadow: none;
    font-size: 10pt;
    line-height: 1.3;

    & + & {
      break-before: page;
    }
    [data-on-paper] {
      display: revert;
    }

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 18mm minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 4mm;
      align-items: center;
      padding: 2mm 0;
    }
    > section[data-layout="half"] {
      grid-template-columns: 18mm minmax(0, 1fr) minmax(0, 1.1fr);
    }
    > section[data-layout="wide"] {
      row-gap: 2mm;
    }
    > section[data-layout="wide"] svg {
      max-width: 27mm;
    }
  }

  /* A4 is longer than letter paper. */
  @media print and (min-height: 290mm) {
    min-height: 268mm;
  }
`,oi=T.header`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 1rem;
  padding-bottom: 0.6rem;

  > h1,
  > p {
    flex: 1 1 100%;
    margin: 0;
    font-size: 1.5em;
    font-weight: 700;
    line-height: 1.2;
  }

  > span:last-child {
    font-weight: 700;
  }
`,si=T.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,B=T.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;
  align-items: center;
  padding-bottom: 0.6rem;

  svg {
    display: block;
    width: 100%;
    max-width: 6rem;
    margin: 0 auto;
  }
  > svg {
    grid-column: span 3;
    max-width: 8.5rem;
  }
  > ul {
    grid-column: span 3;
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: 0.35rem 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  figure {
    grid-column: span 2;
    align-self: start;
    margin: 0;
    text-align: center;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    grid-template-columns: 1.3fr 1.7fr repeat(3, 1.2fr);

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
  }

  @media print {
    grid-template-columns: 1.3fr 1.7fr repeat(3, 1.2fr);
    padding-bottom: 2mm;

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
    svg {
      max-width: 20mm;
    }
    > svg {
      max-width: 30mm;
    }
  }
`,ci=T.figure`
  margin: 0;
  font-weight: 700;
  text-align: center;

  svg {
    display: block;
    width: 100%;
  }
  figcaption {
    font-size: 0.8em;
    line-height: 1.2;
  }
`,li=T.div`
  margin: 0.15rem 0;
  font-weight: 700;

  code {
    font-size: 1.1em;
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }
  small {
    display: inline-block;
    margin-inline-start: 0.5rem;
    font-size: 0.85em;
    font-weight: 400;
  }
`,ui=T.div`
  display: grid;
  /* On a phone, below the rest. */
  grid-column: 1 / -1;
  grid-auto-flow: column;
  grid-auto-columns: minmax(min-content, 1fr);
  gap: 0.5rem;

  &[data-is-square="true"] {
    grid-auto-flow: row;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 8rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }
  /* Side by side on a phone, the long moves need two lines. */
  figcaption code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }
  [data-flat="true"] {
    ${s}
  }
  [data-is-dense="true"] > section > & svg {
    max-width: 5.5rem;
  }
  /* With a hidden side next to it, the cube itself stays about as big. */
  svg[data-is-open] {
    max-width: 9.5rem;
  }
  [data-is-dense="true"] > section > & svg[data-is-open] {
    max-width: 6.75rem;
    max-height: 8rem;
  }

  @media (min-width: 48rem) {
    grid-column: auto;
  }
  @media print {
    grid-column: auto;
  }
`,di=T.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ea=T.section`
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);
  break-inside: avoid;

  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 0.75rem 1rem;
    margin: 0;
    padding: 0.5rem 0 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    break-inside: avoid;
  }
  li > svg {
    flex: none;
    width: 4.25rem;
    height: auto;
    --sticker-line: #444c58;
  }
  [data-has-few="true"] > & li > svg {
    width: 7rem;
  }
  ${s}
  p {
    margin: 0;
    font-weight: 700;
    line-height: 1.2;
  }
  /* What is in brackets stays together. */
  code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    /* The space that is left goes to those with more rows. */
    flex: auto;
    padding: 1.5mm 0;

    && > ul {
      flex: 1;
      align-content: space-evenly;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5mm 4mm;
      padding: 1mm 0 0;
    }
    li {
      gap: 2.5mm;
      line-height: 1.2;
    }
    li > svg {
      width: 16mm;
    }
    [data-is-roomy="true"] > & {
      font-size: 11pt;

      li > svg {
        width: 20mm;
      }
      code {
        padding-inline: 0.5mm;
        font-size: 0.92em;
      }
    }
    [data-has-few="true"] > && > ul {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    [data-has-few="true"] > & {
      li {
        gap: 4mm;
      }
      li > svg {
        width: 40mm;
      }
      p {
        margin-bottom: 1.5mm;
      }
    }
    /* The box to tick. */
    li > div {
      flex: 1;
      position: relative;
      padding-inline-end: 4.5mm;
    }
    li > div::after {
      content: "";
      position: absolute;
      top: 0;
      inset-inline-end: 0;
      width: 3mm;
      height: 3mm;
      border: 0.3mm solid var(--line);
      border-radius: 0.6mm;
    }
  }
`,ta=T.div`
  padding-bottom: 0.6rem;

  ol {
    margin: 0;
    padding-inline-start: 1.4rem;
  }
  li {
    margin-bottom: 0.2rem;
  }
  figure {
    margin: 0.75rem 0 0;
    --sticker-line: #444c58;
  }
  svg {
    max-height: none;
    margin-bottom: 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-align: center;
  }

  @media (min-width: 48rem) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: center;

    figure {
      margin: 0;
    }
  }
  @media print {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 5mm;
    align-items: center;
    padding-bottom: 2mm;

    figure {
      margin: 0;
    }
  }
`,V=T.section`
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);

  p {
    margin: 0.2rem 0;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 1rem;
  }
  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
    gap: 0.3rem 0.75rem;
    margin: 0;
    padding: 0.4rem 0;
    list-style: none;
  }
  && > ul[data-is-wide],
  && > ul[data-has-examples] {
    grid-template-columns: minmax(0, 1fr);
  }
  && > ul[data-has-points] {
    display: block;
    padding-inline-start: 1.2rem;
    list-style: disc;

    > li {
      display: list-item;
    }
  }
  [data-has-examples] > li {
    flex-wrap: wrap;
    gap: 0.3rem 1rem;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    break-inside: avoid;
  }
  li code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    flex: auto;
    justify-content: center;
    padding: 1.5mm 0;

    && > ul {
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 1mm 2mm;
      padding: 1.5mm 0;
    }
    && > ul[data-columns="4"] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    && > ul[data-columns="3"] {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    && > ul[data-is-wide] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    && > ul[data-has-examples] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`,na=T.ul`
  &&& {
    display: block;
    columns: 14rem;
    column-gap: 1rem;
    margin: 0;
    padding: 0.4rem 0;
    list-style: none;
    font-size: 0.95rem;
  }
  &&& li {
    display: flex;
    align-items: baseline;
    gap: 0.4rem;
    padding: 0.2rem 0;
  }
  b {
    flex: none;
    width: 1.9rem;
  }
  code {
    padding: 0;
    background: none;
  }
  [data-is-first="true"]:not(:first-of-type) {
    border-top: 1px solid var(--line);
  }

  @media print {
    &&& {
      columns: 4;
      column-gap: 4mm;
      font-size: 7.5pt;
      line-height: 1.2;
    }
    &&& li {
      gap: 1mm;
      padding: 0.2mm 0;
    }
    b {
      width: 5mm;
    }
    /* The box to tick. */
    li::after {
      content: "";
      flex: none;
      width: 2.2mm;
      height: 2.2mm;
      margin-inline-start: auto;
      border: 0.25mm solid var(--line);
      border-radius: 0.4mm;
    }
  }
`,ra=T.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  padding-top: 0.5rem;

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 6.5rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media print {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,ia=T.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,aa=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,oa=(e,t)=>{let r=new Map(an(t).shown.map(m));return{size:3,stickers:Object.entries(n(e)).flatMap(([e,t])=>{let n=Object.values(t);if(!n.includes(`U`))return[];let i={column:aa(n,`L`,`R`),row:aa(n,`B`,`F`)};return Object.entries(t).map(([t,n])=>({name:e,face:n,...i,letter:r.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},sa=e=>E[e].title.replace(/^\d+\.\s/,``),ca=[`topCorners`,`winterTop`],la=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=N.useMemo(()=>{let e=h(g(n));return ca.includes(t)?oa(e,t):rt(t)?re(e,t):null},[t,n]);return r?M.jsx(k,{figure:r}):M.jsx(tn,{trainerCase:e})},ua=({group:{lessonId:e,cases:t}})=>M.jsxs(ea,{"data-group":!0,children:[M.jsxs(`h2`,{children:[sa(e),` `,M.jsx(_,{children:dt(e)})]}),M.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return M.jsxs(`li`,{children:[M.jsx(la,{sheetCase:e}),M.jsxs(`div`,{children:[M.jsxs(`p`,{children:[de.cases[t],` `,M.jsx(_,{children:nt(t)})]}),M.jsx(A,{children:`\`${n}\``})]})]},t)})})]}),H={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},da={L:1.25,R:1.25,D:1.35},eo=Math.PI-.35,to=3*Math.PI/4,no=(e,t)=>e===`B`?eo:t===`F`?da[e]:to,ro={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},io={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},ao=(e,t)=>[0,1,2].find(n=>H[e][n]===0&&H[t][n]===0),oo=(e,t,n)=>t.filter(t=>t!==io[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),U=34*Math.PI/180,W=28*Math.PI/180,G=1.5,K=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(W)-t*Math.cos(W)],so=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>H[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,K(s,r)})},co=e=>[-1.15,1.15].map(t=>K([G-G/e,t,G],U)),lo=e=>K(H[e].map(e=>e*G),U),uo=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+H[n][t],0)),es=(e,t,r)=>Object.entries(n(h(e))).filter(([e])=>r===3||e.length===3).flatMap(([e,n])=>{let i=uo(Object.values(n)),a=r===3?1:G/2;return Object.entries(n).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),ts=`-`,ns=(e,t,n)=>{let{PLACES:i,turnColours:a}=c(n),o=a(i.map(({piece:e,face:n})=>t(r(e),n)?n:ts).join(``),e),s=[...new Set(i.map(({position:e})=>e[0]))];s.sort((e,t)=>e-t);let l=2*G/n;return i.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:o[e]===ts?null:o[e],centre:n.map(e=>(s.indexOf(e)+.5)*l-G)}))},rs=({face:e,centre:t})=>t.map((t,n)=>H[e][n]===0?t:H[e][n]*G),is=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},as=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},os=(e,t)=>{let n=is(e),r=as(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ss=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),cs=(e,t,n)=>{let r=is(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ss(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ls=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*G/i,c=rs({face:t,centre:r}),l=e=>G-c.reduce((t,n,r)=>t+n*H[e][r],0),u=oo(t,o,l),d=l(u),f=no(t,u),p=(e,n)=>K(c.map((r,i)=>{let[a,o]=[H[t][i],H[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===ao(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},us=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-U:U,o=ro[n?`left`:`right`],s=new Map(t.map(m)),c=(r>3?ns:es)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:cs(os(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>ls(e,r,a,o)),sides:o.map(e=>({key:e,points:so(e,H[e].map(e=>e*G),G,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=rs({face:e,centre:t});return{...n,face:e,points:so(e,i,1.29/r,a),centre:K(i,a)}})}},q=`#16202c`,J=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ds=({turn:e,size:t})=>{let n=co(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return M.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[M.jsx(`path`,{d:c,stroke:q,strokeWidth:.42}),M.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ec=[`U`,`F`,`R`],tc={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},nc=({letter:e,x:t,y:n,isOutside:r})=>M.jsxs(M.Fragment,{children:[r&&M.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:q,strokeWidth:.07}),M.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:q,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),rc=({page:e,size:n})=>M.jsxs(`g`,{"data-page":e.face,children:[M.jsx(`polygon`,{points:J(e.points),fill:v.line,stroke:v.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>M.jsx(`polygon`,{points:J(n),fill:C[t]??v.hidden,stroke:t?q:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:r,centre:[i,a]})=>M.jsx(t,{letter:r,x:i,y:a,size:2.1/n},e))]}),ic=[-2.36,-2.36,2.36,2.36],ac=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ic.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},Y=({setup:e,shown:n,isLeft:r,size:i=3,label:a,open:o,turn:s,hasLetters:c})=>{let{sides:l,stickers:u,pages:d}=us(e,n,{isLeft:r,size:i,open:o}),f=ac(d);return M.jsxs(`svg`,{viewBox:c?`-3.25 -2.5 6.2 5.6`:f.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...a?{role:`img`,"aria-label":a}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>M.jsx(rc,{page:e,size:i},e.key)),l.map(({key:e,points:t})=>M.jsx(`polygon`,{points:J(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:t,points:n})=>M.jsx(`polygon`,{"data-sticker":t??`hidden`,points:J(n),fill:C[t]??`#5b616b`},e)),!c&&u.map(({key:e,letter:n,centre:[r,a]})=>M.jsx(t,{letter:n,x:r,y:a,size:2.1/i},e)),c&&ec.map(e=>{let[t,n]=lo(e);return M.jsx(nc,{letter:e,x:t,y:n},e)}),c&&Object.entries(tc).map(([e,[t,n]])=>M.jsx(nc,{letter:e,x:t,y:n,isOutside:!0},e)),s&&M.jsx(ds,{turn:s,size:i})]})},oc=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=O(e);return M.jsxs(ta,{children:[M.jsx(`ol`,{children:t.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:S.blind.plan[e]})},e))}),M.jsxs(`figure`,{children:[M.jsx(cn,{letterKind:e,title:r}),M.jsx(`figcaption`,{children:M.jsx(A,{children:n})})]})]})},X=({title:e,moves:t})=>M.jsxs(li,{children:[e,` `,M.jsx(A,{children:`\`${t}\``})]}),Z=({children:e})=>M.jsx(`code`,{dir:`ltr`,children:e}),sc=({before:e,parts:t})=>M.jsxs(Z,{children:[e&&M.jsxs(`span`,{children:[x(e),`: `]}),M.jsxs(`span`,{children:[`[`,t.map(x).join(`, `),`]`]})]}),cc=({groups:e})=>M.jsx(Z,{children:e.map((e,t)=>M.jsxs(N.Fragment,{children:[t>0&&` `,M.jsx(`span`,{children:e.includes(` `)?`(${x(e)})`:x(e)})]},t))}),lc=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=E[e].steps.watch;return M.jsx(ra,{children:r.map((e,r)=>M.jsxs(`figure`,{children:[M.jsx(Y,{setup:e,shown:t,open:n,size:3,label:S.cube}),M.jsx(`figcaption`,{children:M.jsx(A,{children:i[r]})})]},e))})},uc=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=S.blind.pairs;return M.jsxs(V,{"data-group":!0,children:[M.jsx(`h2`,{children:n}),M.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:e})},e))}),M.jsx(`h2`,{children:i}),M.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>M.jsxs(`li`,{children:[M.jsx(`span`,{dir:`ltr`,children:M.jsx(A,{children:`{${e}} {${t}}`})}),M.jsx(sc,{...r}),M.jsx(cc,{groups:n})]},e+t))}),M.jsx(`p`,{children:M.jsx(A,{children:S.openSide})}),M.jsx(lc,{...t})]})},dc=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=S;return M.jsxs(V,{"data-group":!0,children:[M.jsx(`h2`,{children:t}),M.jsxs(`p`,{children:[M.jsx(A,{children:a.pairs.start(n)}),` `,M.jsx(A,{children:a.pairs.table})]}),M.jsx(na,{children:i.map(({letters:e,...t},n)=>M.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[M.jsx(`b`,{children:e}),` `,M.jsx(sc,{...t})]},e))}),r&&M.jsx(X,{title:a.repair,moves:r})]})},el=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=S;return M.jsxs(V,{"data-group":!0,children:[M.jsx(`h2`,{children:t}),M.jsxs(`header`,{children:[M.jsxs(`p`,{children:[M.jsx(A,{children:u.places(r,i)}),u.notes[n]&&M.jsxs(M.Fragment,{children:[` `,M.jsx(A,{children:u.notes[n]})]})]}),M.jsx(X,{title:u.swap,moves:a})]}),M.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>M.jsxs(`li`,{children:[M.jsx(A,{children:`{${e}}`}),t?M.jsx(Z,{children:x(t)}):M.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&M.jsxs(M.Fragment,{children:[M.jsxs(`p`,{children:[M.jsx(A,{children:u.own}),` `,u.trade,l.map(([e,t])=>M.jsx(ia,{children:M.jsx(A,{children:`{${e}} ⇄ {${t}}`})},e))]}),M.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>M.jsxs(`li`,{children:[M.jsx(A,{children:`{${e}}`}),M.jsx(cc,{groups:t})]},e))})]}),o&&M.jsx(X,{title:u.repair,moves:o})]})},tl=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=O(r===`mini`?`both`:r),l=lt(e),u=!a||l.length>0,d=a?dc:el;return M.jsxs(M.Fragment,{children:[n===0&&M.jsxs(M.Fragment,{children:[M.jsx(oc,{letterKind:r,plan:i}),u&&M.jsxs(di,{children:[!a&&M.jsx(`li`,{children:M.jsx(A,{children:S.blind.table})}),l.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:`\`${e}\` ${S.otherLetters[e]}`})},e))]}),a&&M.jsx(uc,{examples:o,pictures:s})]}),t.sections.map(e=>M.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:nl,bottom:rl}=u,il={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(nl.slice(0,6)+rl.slice(0,6))].map(on),isWide:!0}},al=()=>M.jsxs(B,{children:[M.jsx(j,{setup:``,shown:d,isWide:!0,hasMiddle:!0}),M.jsx(`ul`,{children:S.square1.signs.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:e})},e))}),Object.entries(S.square1.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(j,{setup:``,...il[e]}),M.jsx(`figcaption`,{children:M.jsx(A,{children:t})})]},e))]}),ol=te`
  @page {
    margin: 8mm 11mm;
  }

  @media print {
    :root[data-theme],
    :root[data-theme] body {
      /* The edges of the paper are dark otherwise. */
      color-scheme: light;
      background: #ffffff;
    }
  }
`,sl=({children:e})=>M.jsx(A,{children:`\`${e}\``}),cl=({moves:e,name:t})=>M.jsxs(li,{children:[M.jsx(sl,{children:e}),t&&M.jsx(`small`,{children:w.algorithms[t]})]}),ll=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:s}=e,c=N.useMemo(()=>o(n),[n]);return M.jsx(j,{pieces:c,shown:r,layers:a,hasMiddle:s,lit:c.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ul=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,p=N.useMemo(()=>e.isFlat&&re(h(r),e.figureId),[e,r]);return M.jsxs(`figure`,{"data-flat":e.isFlat,children:[p&&M.jsx(k,{figure:p,kept:ce(p)}),f===`pyraminx`&&M.jsx(b,{setup:r,shown:i,hasWays:u,label:S.pyramid.picture}),f===`skewb`&&M.jsx(z,{setup:r,shown:i,way:d,label:S.skewb.picture}),f===`square1`&&M.jsx(ll,{sheetCase:t,isWide:!0,label:S.square1.picture}),!p&&![`pyraminx`,`skewb`,`square1`].includes(f)&&M.jsx(Y,{setup:r,shown:i,isLeft:c,open:l,size:f,label:S.cube}),M.jsxs(`figcaption`,{children:[n,o&&M.jsxs(M.Fragment,{children:[` `,M.jsx(`b`,{children:w.algorithms[o]})]}),s&&M.jsxs(M.Fragment,{children:[` `,M.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&M.jsx(`div`,{children:M.jsx(sl,{children:a})})]})]})},dl=({goal:e,size:t})=>{let n=e.isBelow?S.goalBelow:S.goal;return M.jsxs(ci,{children:[t===`pyraminx`?M.jsx(b,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?M.jsx(z,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?M.jsx(ll,{sheetCase:e,hasCut:!1,label:n}):M.jsx(Y,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),M.jsx(`figcaption`,{children:n})]})},eu=({stage:e,title:t})=>{let{cases:n,points:r}=S.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return M.jsxs(`section`,{"data-layout":e.layout,children:[M.jsx(dl,{goal:e.goal,size:e.size}),M.jsxs(`div`,{children:[M.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>M.jsx(cl,{moves:e,name:t},e)),M.jsx(`ul`,{children:r.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:e})},e))})]}),M.jsx(ui,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>M.jsx(ul,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},tu=[`U`,`D`,`F`,`B`,`R`,`L`],nu=[`U`,`F`,`R`],ru=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],iu=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nu,au=({size:e})=>M.jsxs(B,{children:[M.jsx(Y,{setup:``,shown:iu(e),size:e,hasLetters:!0}),M.jsx(`ul`,{children:tu.map(e=>M.jsx(`li`,{children:M.jsx(A,{children:`\`${e}\` ${S.letters[e]}`})},e))}),Object.entries(S.moves).map(([t,n])=>M.jsxs(`figure`,{children:[M.jsx(Y,{setup:``,shown:ru,size:e,turn:t}),M.jsx(`figcaption`,{children:M.jsx(A,{children:n})})]},t))]}),ou=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],su=[`tDRF`],cu=()=>M.jsxs(B,{children:[M.jsx(b,{setup:``,shown:it,view:`front`,hasLetters:!0}),M.jsx(`ul`,{children:Object.keys(D).map(e=>M.jsx(`li`,{children:M.jsx(A,{children:`\`${e}\` ${S.letters[e]}`})},e))}),Object.entries(S.pyramid.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(b,{setup:``,shown:e===`tip`?su:ou,view:`front`,turn:e}),M.jsx(`figcaption`,{children:M.jsx(A,{children:t})})]},e))]}),lu=[`R`,`DRB`,`URB`,`DRF`],uu={corner:lu,back:lu,wheel:e},du=()=>M.jsxs(B,{children:[M.jsx(z,{setup:``,shown:e,hasLetters:!0}),M.jsx(`ul`,{children:Object.entries(S.skewb.letters).map(([e,t])=>M.jsx(`li`,{children:M.jsx(A,{children:`\`${e}\` ${t}`})},e))}),Object.entries(S.skewb.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(z,{setup:``,shown:uu[e],turn:e}),M.jsx(`figcaption`,{children:M.jsx(A,{children:t})})]},e))]}),ed={[y]:cu,[et]:du,[f]:al},td=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i}=S,a=e.puzzle===y;return M.jsx(di,{children:[...(a?Object.keys(D):tu).map(e=>`\`${e}\` ${t[e]}`),...Object.values(a?i.moves:n),...se(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>M.jsx(`li`,{children:M.jsx(A,{children:e})},e))})},nd=({texts:e})=>M.jsx(si,{children:e.map(e=>M.jsx(`p`,{children:M.jsx(A,{children:e})},e))}),rd=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),id=({puzzle:e,size:t})=>{let n=ed[e]??au;return M.jsx(n,{size:t})},ad=({shown:e,page:t,index:n})=>M.jsxs(M.Fragment,{children:[n===0&&!e.isList&&!e.letters&&M.jsx(id,{puzzle:e.puzzle,size:t.stages[0].size}),M.jsx(nd,{texts:[...S.legends[t.id],...rd(t)?[S.openSide]:[]]}),n===0&&e.letters&&M.jsx(td,{shown:e}),t.stages.map(t=>M.jsx(eu,{stage:t,title:e.isList?sa(t.id):E[t.id].title},t.id))]}),od=({shown:e,page:t,index:n})=>M.jsxs(M.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&M.jsxs(M.Fragment,{children:[M.jsx(nd,{texts:S.lists[e.id]}),M.jsx(td,{shown:e})]}),t.groups.map(e=>M.jsx(ua,{group:e},e.lessonId))]}),sd=14,cd=6,ld=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?ct.blindPuzzle(at(e)):w.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${O(n).kinds[r]}`:t??oe(e),ud=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return M.jsxs(ai,{"data-is-roomy":s&&ld(t)<=sd,"data-has-few":s&&ld(t)<=cd,"data-is-dense":i||r&&!s,children:[M.jsxs(oi,{children:[M.jsx(l,{children:Q(e)}),M.jsx(_,{children:$(e)}),c&&M.jsx(`span`,{"data-on-paper":!0,children:S.tick}),t.stages&&M.jsx(`span`,{children:S.pages[t.id]}),M.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&M.jsx(od,{shown:e,page:t,index:n}),t.stages&&M.jsx(ad,{shown:e,page:t,index:n}),a&&M.jsx(tl,{shown:e,page:t,index:n})]})},dd=({sheets:e,shown:t,onChoose:n})=>M.jsx(sn,{id:`sheet`,select:!0,size:`small`,label:S.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>M.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),ef=e=>{N.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},tf=({puzzle:e,onBack:t})=>{let n=en(e),[r,a]=N.useState(()=>{let e=tt().isCoach?null:ee().lastStep,t=ae.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),o=n.find(({id:e})=>e===r);return ef(o.letterKind?`${Q(o)} (${$(o)})`:Q(o)),M.jsxs(ri,{children:[M.jsx(i,{styles:ol}),M.jsx(un,{title:S.open,onBack:t}),M.jsxs(ii,{children:[n.length>1&&M.jsx(dd,{sheets:n,shown:o,onChoose:a}),M.jsx(ot,{variant:`contained`,startIcon:M.jsx(er,{}),sx:{minHeight:48},onClick:()=>window.print(),children:S.print})]}),M.jsx(`main`,{"data-theme":`light`,children:o.pages.map((e,t)=>M.jsx(ud,{shown:o,page:e,index:t},`${r} ${e.id}`))})]})};export{tf as default};