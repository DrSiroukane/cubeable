import{Bc as e,Ds as t,Es as n,Ga as r,Gs as i,Hc as a,Ja as o,Ka as s,Ki as c,L as l,Ma as u,Ms as d,Ns as f,Qs as p,Rs as m,St as h,Ts as g,Ur as ee,Z as _,_ as v,_c as te,_r as ne,at as re,bs as ie,cc as ae,cl as oe,ct as se,d as y,di as b,dt as x,et as ce,fc as le,fo as ue,gr as de,h as S,it as et,jc as tt,mi as C,nc as nt,ni as rt,nt as it,oi as w,ol as at,ot,pi as st,qa as ct,rt as lt,so as ut,st as dt,tc as en,tl as tn,tt as nn,u as rn,v as an,ws as on,xr as sn,yc as cn,yr as T}from"./index-Chjt7YRU.js";import{t as ln}from"./TextField-B-pBGmZM.js";import{n as E,r as un,t as dn}from"./FlatFigure-DhUHidko.js";import{n as D,r as er}from"./LessonText-CYiG_hTP.js";import{t as tr}from"./TopBar-CDZCXmUi.js";import{t as nr}from"./drawSkewbSide-Czcvx3_4.js";import{t as O}from"./Square1Picture-BY2UXA2a.js";var k=r(),rr=u(k.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),A=oe(at(),1),j=34*Math.PI/180,M=28*Math.PI/180,N=1.5,ir=([e,t,n])=>[e*Math.cos(j)-n*Math.sin(j),(e*Math.sin(j)+n*Math.cos(j))*Math.sin(M)-t*Math.cos(M)],P={U:{out:[0,1,0],right:[1,0,0],above:[0,0,-1]},F:{out:[0,0,1],right:[1,0,0],above:[0,1,0]},R:{out:[1,0,0],right:[0,0,-1],above:[0,1,0]}},F=({out:e,right:t,above:n})=>([r,i])=>ir(e.map((e,a)=>e*N+t[a]*(r-N)+n[a]*(N-i))),{corners:ar,stickers:or}=nr(.16);Object.keys(P).flatMap(T);var sr=(e,t)=>{let n=sn(e),r=de(e,t),i=Object.entries(P);return{sides:i.map(([e,t])=>({key:e,corners:ar.map(F(t))})),stickers:i.flatMap(([e,t])=>T(e).map(e=>{let{corners:i,middle:a}=or[ne(e)];return{key:e,letter:r.includes(e)?n[e]:null,corners:i.map(F(t)),middle:F(t)(a)}}))}},I=e=>F(P[e])([N,N]),cr=()=>[...`RLU`].map(e=>({letter:e,at:ir(nt[e].map(e=>e*N))})),lr=()=>[[.65,2.35],[2.35,.65]].map(F(P.R)),ur=()=>[I(`U`),I(`R`)],dr=`#16202c`,L=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),ei=e=>{if(e===`wheel`)return ur();let t=lr();return e===`back`?t.toReversed():t},ti=({letter:e,at:t})=>{let n=1+.42/Math.hypot(...t);return k.jsx(`text`,{x:t[0]*n,y:t[1]*n,dy:`0.36em`,textAnchor:`middle`,fontSize:.75,fontWeight:700,fill:dr,children:e})},ni=`-2.36 -2.4 4.72 4.8`,ri=`-2.8 -3.1 5.6 5.5`,R=({setup:e,shown:t,label:n,turn:r,way:i,hasLetters:a})=>{let{sides:o,stickers:s}=sr(ae(e),t),[c,l]=r?ei(r):[...i??``].map(I);return k.jsxs(`svg`,{viewBox:a?ri:ni,...n?{role:`img`,"aria-label":n}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[o.map(({key:e,corners:t})=>k.jsx(`polygon`,{points:L(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),s.map(({key:e,letter:t,corners:n})=>k.jsx(`polygon`,{"data-sticker":t??`hidden`,points:L(n),fill:S[t]??`#5b616b`},e)),s.map(({key:e,letter:t,middle:[n,r]})=>k.jsx(h,{letter:t,x:n,y:r,size:.6},e)),c&&k.jsx(an,{from:c,to:l,gap:i?.35:0,head:.3}),a&&cr().map(({letter:e,at:t})=>k.jsx(ti,{letter:e,at:t},e))]})},ii=s.div`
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
`,ai=s.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,oi=s(er)`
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
`,si=s.header`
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
`,ci=s.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,z=s.div`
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
`,li=s.figure`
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
`,ui=s.div`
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
`,di=s.div`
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
    ${l}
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
`,ea=s.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ta=s.section`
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
  ${l}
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
`,na=s.div`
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
`,B=s.section`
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
`,ra=s.ul`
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
`,ia=s.div`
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
`,aa=s.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,oa=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,sa=(e,t)=>{let r=new Map(ie(t).shown.map(on));return{size:3,stickers:Object.entries(n(e)).flatMap(([e,t])=>{let n=Object.values(t);if(!n.includes(`U`))return[];let i={column:oa(n,`L`,`R`),row:oa(n,`B`,`F`)};return Object.entries(t).map(([t,n])=>({name:e,face:n,...i,letter:r.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ca=e=>w[e].title.replace(/^\d+\.\s/,``),la=[`topCorners`,`winterTop`],ua=({sheetCase:t})=>{let{stageId:n,algorithm:r}=t,i=A.useMemo(()=>{let t=a(e(r));return la.includes(n)?sa(t,n):ot(n)?re(t,n):null},[n,r]);return i?k.jsx(dn,{figure:i}):k.jsx(rn,{trainerCase:t})},da=({group:{lessonId:e,cases:t}})=>k.jsxs(ta,{"data-group":!0,children:[k.jsxs(`h2`,{children:[ca(e),` `,k.jsx(_,{children:dt(e)})]}),k.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return k.jsxs(`li`,{children:[k.jsx(ua,{sheetCase:e}),k.jsxs(`div`,{children:[k.jsxs(`p`,{children:[st.cases[t],` `,k.jsx(_,{children:it(t)})]}),k.jsx(D,{children:`\`${n}\``})]})]},t)})})]}),V={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},eo={L:1.25,R:1.25,D:1.35},to=Math.PI-.35,no=3*Math.PI/4,ro=(e,t)=>e===`B`?to:t===`F`?eo[e]:no,io={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ao={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},oo=(e,t)=>[0,1,2].find(n=>V[e][n]===0&&V[t][n]===0),so=(e,t,n)=>t.filter(t=>t!==ao[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),H=34*Math.PI/180,U=28*Math.PI/180,W=1.5,G=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(U)-t*Math.cos(U)],co=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>V[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,G(s,r)})},lo=e=>[-1.15,1.15].map(t=>G([W-W/e,t,W],H)),uo=e=>G(V[e].map(e=>e*W),H),es=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+V[n][t],0)),ts=(e,t,r)=>Object.entries(n(a(e))).filter(([e])=>r===3||e.length===3).flatMap(([e,n])=>{let i=es(Object.values(n)),a=r===3?1:W/2;return Object.entries(n).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),ns=`-`,rs=(e,t,n)=>{let{PLACES:r,turnColours:i}=tt(n),a=i(r.map(({piece:e,face:n})=>t(g(e),n)?n:ns).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*W/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===ns?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-W)}))},is=({face:e,centre:t})=>t.map((t,n)=>V[e][n]===0?t:V[e][n]*W),as=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},os=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},ss=(e,t)=>{let n=as(e),r=os(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},cs=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ls=(e,t,n)=>{let r=as(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>cs(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},us=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*W/i,c=is({face:t,centre:r}),l=e=>W-c.reduce((t,n,r)=>t+n*V[e][r],0),u=so(t,o,l),d=l(u),f=ro(t,u),p=(e,n)=>G(c.map((r,i)=>{let[a,o]=[V[t][i],V[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===oo(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ds=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-H:H,o=io[n?`left`:`right`],s=new Map(t.map(on)),c=(r>3?rs:ts)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:ls(ss(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>us(e,r,a,o)),sides:o.map(e=>({key:e,points:co(e,V[e].map(e=>e*W),W,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=is({face:e,centre:t});return{...n,face:e,points:co(e,i,1.29/r,a),centre:G(i,a)}})}},K=`#16202c`,q=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ec=({turn:e,size:t})=>{let n=lo(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return k.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[k.jsx(`path`,{d:c,stroke:K,strokeWidth:.42}),k.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},tc=[`U`,`F`,`R`],nc={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},rc=({letter:e,x:t,y:n,isOutside:r})=>k.jsxs(k.Fragment,{children:[r&&k.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:K,strokeWidth:.07}),k.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:K,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),ic=({page:e,size:t})=>k.jsxs(`g`,{"data-page":e.face,children:[k.jsx(`polygon`,{points:q(e.points),fill:v.line,stroke:v.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{points:q(n),fill:S[t]??v.hidden,stroke:t?K:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>k.jsx(h,{letter:n,x:r,y:i,size:2.1/t},e))]}),ac=[-2.36,-2.36,2.36,2.36],oc=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ac.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ds(e,t,{isLeft:n,size:r,open:a}),d=oc(u);return k.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>k.jsx(ic,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>k.jsx(`polygon`,{points:q(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{"data-sticker":t??`hidden`,points:q(n),fill:S[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>k.jsx(h,{letter:t,x:n,y:i,size:2.1/r},e)),s&&tc.map(e=>{let[t,n]=uo(e);return k.jsx(rc,{letter:e,x:t,y:n},e)}),s&&Object.entries(nc).map(([e,[t,n]])=>k.jsx(rc,{letter:e,x:t,y:n,isOutside:!0},e)),o&&k.jsx(ec,{turn:o,size:r})]})},sc=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=E(e);return k.jsxs(na,{children:[k.jsx(`ol`,{children:t.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:b.blind.plan[e]})},e))}),k.jsxs(`figure`,{children:[k.jsx(un,{letterKind:e,title:r}),k.jsx(`figcaption`,{children:k.jsx(D,{children:n})})]})]})},Y=({title:e,moves:t})=>k.jsxs(ui,{children:[e,` `,k.jsx(D,{children:`\`${t}\``})]}),X=({children:e})=>k.jsx(`code`,{dir:`ltr`,children:e}),cc=({before:e,parts:t})=>k.jsxs(X,{children:[e&&k.jsxs(`span`,{children:[x(e),`: `]}),k.jsxs(`span`,{children:[`[`,t.map(x).join(`, `),`]`]})]}),lc=({groups:e})=>k.jsx(X,{children:e.map((e,t)=>k.jsxs(A.Fragment,{children:[t>0&&` `,k.jsx(`span`,{children:e.includes(` `)?`(${x(e)})`:x(e)})]},t))}),uc=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=w[e].steps.watch;return k.jsx(ia,{children:r.map((e,r)=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:e,shown:t,open:n,size:3,label:b.cube}),k.jsx(`figcaption`,{children:k.jsx(D,{children:i[r]})})]},e))})},dc=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=b.blind.pairs;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:n}),k.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:e})},e))}),k.jsx(`h2`,{children:i}),k.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>k.jsxs(`li`,{children:[k.jsx(`span`,{dir:`ltr`,children:k.jsx(D,{children:`{${e}} {${t}}`})}),k.jsx(cc,{...r}),k.jsx(lc,{groups:n})]},e+t))}),k.jsx(`p`,{children:k.jsx(D,{children:b.openSide})}),k.jsx(uc,{...t})]})},el=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=b;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`p`,{children:[k.jsx(D,{children:a.pairs.start(n)}),` `,k.jsx(D,{children:a.pairs.table})]}),k.jsx(ra,{children:i.map(({letters:e,...t},n)=>k.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[k.jsx(`b`,{children:e}),` `,k.jsx(cc,{...t})]},e))}),r&&k.jsx(Y,{title:a.repair,moves:r})]})},tl=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=b;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`header`,{children:[k.jsxs(`p`,{children:[k.jsx(D,{children:u.places(r,i)}),u.notes[n]&&k.jsxs(k.Fragment,{children:[` `,k.jsx(D,{children:u.notes[n]})]})]}),k.jsx(Y,{title:u.swap,moves:a})]}),k.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>k.jsxs(`li`,{children:[k.jsx(D,{children:`{${e}}`}),t?k.jsx(X,{children:x(t)}):k.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&k.jsxs(k.Fragment,{children:[k.jsxs(`p`,{children:[k.jsx(D,{children:u.own}),` `,u.trade,l.map(([e,t])=>k.jsx(aa,{children:k.jsx(D,{children:`{${e}} ⇄ {${t}}`})},e))]}),k.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>k.jsxs(`li`,{children:[k.jsx(D,{children:`{${e}}`}),k.jsx(lc,{groups:t})]},e))})]}),o&&k.jsx(Y,{title:u.repair,moves:o})]})},nl=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=E(r===`mini`?`both`:r),l=lt(e),u=!a||l.length>0,d=a?el:tl;return k.jsxs(k.Fragment,{children:[n===0&&k.jsxs(k.Fragment,{children:[k.jsx(sc,{letterKind:r,plan:i}),u&&k.jsxs(ea,{children:[!a&&k.jsx(`li`,{children:k.jsx(D,{children:b.blind.table})}),l.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:`\`${e}\` ${b.otherLetters[e]}`})},e))]}),a&&k.jsx(dc,{examples:o,pictures:s})]}),t.sections.map(e=>k.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:rl,bottom:il}=d,al={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(rl.slice(0,6)+il.slice(0,6))].map(m),isWide:!0}},ol=()=>k.jsxs(z,{children:[k.jsx(O,{setup:``,shown:t,isWide:!0,hasMiddle:!0}),k.jsx(`ul`,{children:b.square1.signs.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:e})},e))}),Object.entries(b.square1.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(O,{setup:``,...al[e]}),k.jsx(`figcaption`,{children:k.jsx(D,{children:t})})]},e))]}),sl=o`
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
`,cl=({children:e})=>k.jsx(D,{children:`\`${e}\``}),ll=({moves:e,name:t})=>k.jsxs(ui,{children:[k.jsx(cl,{children:e}),t&&k.jsx(`small`,{children:C.algorithms[t]})]}),ul=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:a,layers:o,hasMiddle:s}=e,c=A.useMemo(()=>i(n),[n]);return k.jsx(O,{pieces:c,shown:r,layers:o,hasMiddle:s,lit:c.filter(({name:e})=>a?.includes(e)).map(({id:e})=>e),...t})},dl=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:d,way:f}=t,{size:p}=e,m=A.useMemo(()=>e.isFlat&&re(a(r),e.figureId),[e,r]);return k.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&k.jsx(dn,{figure:m,kept:et(m)}),p===`pyraminx`&&k.jsx(y,{setup:r,shown:i,hasWays:d,label:b.pyramid.picture}),p===`skewb`&&k.jsx(R,{setup:r,shown:i,way:f,label:b.skewb.picture}),p===`square1`&&k.jsx(ul,{sheetCase:t,isWide:!0,label:b.square1.picture}),!m&&![`pyraminx`,`skewb`,`square1`].includes(p)&&k.jsx(J,{setup:r,shown:i,isLeft:l,open:u,size:p,label:b.cube}),k.jsxs(`figcaption`,{children:[n,s&&k.jsxs(k.Fragment,{children:[` `,k.jsx(`b`,{children:C.algorithms[s]})]}),c&&k.jsxs(k.Fragment,{children:[` `,k.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&k.jsx(`div`,{children:k.jsx(cl,{children:o})})]})]})},eu=({goal:e,size:t})=>{let n=e.isBelow?b.goalBelow:b.goal;return k.jsxs(li,{children:[t===`pyraminx`?k.jsx(y,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?k.jsx(R,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?k.jsx(ul,{sheetCase:e,hasCut:!1,label:n}):k.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),k.jsx(`figcaption`,{children:n})]})},tu=({stage:e,title:t})=>{let{cases:n,points:r}=b.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return k.jsxs(`section`,{"data-layout":e.layout,children:[k.jsx(eu,{goal:e.goal,size:e.size}),k.jsxs(`div`,{children:[k.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>k.jsx(ll,{moves:e,name:t},e)),k.jsx(`ul`,{children:r.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:e})},e))})]}),k.jsx(di,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>k.jsx(dl,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},Z=[`U`,`D`,`F`,`B`,`R`,`L`],nu=[`U`,`F`,`R`],ru=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],iu=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nu,au=({size:e})=>k.jsxs(z,{children:[k.jsx(J,{setup:``,shown:iu(e),size:e,hasLetters:!0}),k.jsx(`ul`,{children:Z.map(e=>k.jsx(`li`,{children:k.jsx(D,{children:`\`${e}\` ${b.letters[e]}`})},e))}),Object.entries(b.moves).map(([t,n])=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:``,shown:ru,size:e,turn:t}),k.jsx(`figcaption`,{children:k.jsx(D,{children:n})})]},t))]}),ou=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],su=[`tDRF`],cu=()=>k.jsxs(z,{children:[k.jsx(y,{setup:``,shown:le,view:`front`,hasLetters:!0}),k.jsx(`ul`,{children:Object.keys(te).map(e=>k.jsx(`li`,{children:k.jsx(D,{children:`\`${e}\` ${b.letters[e]}`})},e))}),Object.entries(b.pyramid.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(y,{setup:``,shown:e===`tip`?su:ou,view:`front`,turn:e}),k.jsx(`figcaption`,{children:k.jsx(D,{children:t})})]},e))]}),lu=[`R`,`DRB`,`URB`,`DRF`],uu={corner:lu,back:lu,wheel:p},du=()=>k.jsxs(z,{children:[k.jsx(R,{setup:``,shown:p,hasLetters:!0}),k.jsx(`ul`,{children:Object.entries(b.skewb.letters).map(([e,t])=>k.jsx(`li`,{children:k.jsx(D,{children:`\`${e}\` ${t}`})},e))}),Object.entries(b.skewb.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(R,{setup:``,shown:uu[e],turn:e}),k.jsx(`figcaption`,{children:k.jsx(D,{children:t})})]},e))]}),ed={[cn]:cu,[en]:du,[f]:ol},td=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i}=b,a=e.puzzle===cn;return k.jsx(ea,{children:[...(a?Object.keys(te):Z).map(e=>`\`${e}\` ${t[e]}`),...Object.values(a?i.moves:n),...ce(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>k.jsx(`li`,{children:k.jsx(D,{children:e})},e))})},nd=({texts:e})=>k.jsx(ci,{children:e.map(e=>k.jsx(`p`,{children:k.jsx(D,{children:e})},e))}),rd=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),id=({puzzle:e,size:t})=>{let n=ed[e]??au;return k.jsx(n,{size:t})},ad=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[n===0&&!e.isList&&!e.letters&&k.jsx(id,{puzzle:e.puzzle,size:t.stages[0].size}),k.jsx(nd,{texts:[...b.legends[t.id],...rd(t)?[b.openSide]:[]]}),n===0&&e.letters&&k.jsx(td,{shown:e}),t.stages.map(t=>k.jsx(tu,{stage:t,title:e.isList?ca(t.id):w[t.id].title},t.id))]}),od=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&k.jsxs(k.Fragment,{children:[k.jsx(nd,{texts:b.lists[e.id]}),k.jsx(td,{shown:e})]}),t.groups.map(e=>k.jsx(da,{group:e},e.lessonId))]}),sd=14,cd=6,ld=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?rt.blindPuzzle(ue(e)):C.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${E(n).kinds[r]}`:t??se(e),ud=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return k.jsxs(oi,{"data-is-roomy":s&&ld(t)<=sd,"data-has-few":s&&ld(t)<=cd,"data-is-dense":i||r&&!s,children:[k.jsxs(si,{children:[k.jsx(l,{children:Q(e)}),k.jsx(_,{children:$(e)}),c&&k.jsx(`span`,{"data-on-paper":!0,children:b.tick}),t.stages&&k.jsx(`span`,{children:b.pages[t.id]}),k.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&k.jsx(od,{shown:e,page:t,index:n}),t.stages&&k.jsx(ad,{shown:e,page:t,index:n}),a&&k.jsx(nl,{shown:e,page:t,index:n})]})},dd=({sheets:e,shown:t,onChoose:n})=>k.jsx(ln,{id:`sheet`,select:!0,size:`small`,label:b.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>k.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),ef=e=>{A.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},tf=({puzzle:e,onBack:t})=>{let n=nn(e),[r,i]=A.useState(()=>{let e=tn().isCoach?null:ee().lastStep,t=ut.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),a=n.find(({id:e})=>e===r);return ef(a.letterKind?`${Q(a)} (${$(a)})`:Q(a)),k.jsxs(ii,{children:[k.jsx(ct,{styles:sl}),k.jsx(tr,{title:b.open,onBack:t}),k.jsxs(ai,{children:[n.length>1&&k.jsx(dd,{sheets:n,shown:a,onChoose:i}),k.jsx(c,{variant:`contained`,startIcon:k.jsx(rr,{}),sx:{minHeight:48},onClick:()=>window.print(),children:b.print})]}),k.jsx(`main`,{"data-theme":`light`,children:a.pages.map((e,t)=>k.jsx(ud,{shown:a,page:e,index:t},`${r} ${e.id}`))})]})};export{tf as default};