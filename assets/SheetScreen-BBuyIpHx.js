import{$ as e,Ca as t,Dc as n,Ds as r,I as i,Ia as a,Is as o,La as s,Li as c,Pr as l,Qa as u,Ra as d,Rs as f,Tc as p,X as m,Xs as h,Zr as g,_,_s as v,ac as ee,ai as y,at as te,bc as ne,bs as re,cr as ie,d as b,et as ae,fr as oe,gs as x,h as S,hs as se,ii as ce,it as le,js as ue,ms as de,ni as C,nt as et,ot as tt,qr as nt,ro as rt,rt as it,sc as w,sr as at,st as ot,tt as st,u as ct,ur as lt,us as ut,ut as T,v as dt,xs as en,xt as E,za as tn}from"./index-IoNVxIZv.js";import{t as nn}from"./TextField-Ce3xMVR-.js";import{n as D,r as rn,t as O}from"./FlatFigure-DTtGke-I.js";import{n as k,r as an}from"./LessonText-C8z6-Bp3.js";import{t as on}from"./TopBar-CebcfApI.js";import{t as sn}from"./drawSkewbSide-Czcvx3_4.js";var A=a(),cn=t(A.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),j=n(p(),1),M=34*Math.PI/180,N=28*Math.PI/180,P=1.5,ln=([e,t,n])=>[e*Math.cos(M)-n*Math.sin(M),(e*Math.sin(M)+n*Math.cos(M))*Math.sin(N)-t*Math.cos(N)],F={U:{out:[0,1,0],right:[1,0,0],above:[0,0,-1]},F:{out:[0,0,1],right:[1,0,0],above:[0,1,0]},R:{out:[1,0,0],right:[0,0,-1],above:[0,1,0]}},I=({out:e,right:t,above:n})=>([r,i])=>ln(e.map((e,a)=>e*P+t[a]*(r-P)+n[a]*(P-i))),{corners:un,stickers:dn}=sn(.16);Object.keys(F).flatMap(lt);var er=(e,t)=>{let n=oe(e),r=at(e,t),i=Object.entries(F);return{sides:i.map(([e,t])=>({key:e,corners:un.map(I(t))})),stickers:i.flatMap(([e,t])=>lt(e).map(e=>{let{corners:i,middle:a}=dn[ie(e)];return{key:e,letter:r.includes(e)?n[e]:null,corners:i.map(I(t)),middle:I(t)(a)}}))}},L=e=>I(F[e])([P,P]),tr=()=>[...`RLU`].map(e=>({letter:e,at:ln(en[e].map(e=>e*P))})),nr=()=>[[.65,2.35],[2.35,.65]].map(I(F.R)),rr=()=>[L(`U`),L(`R`)],ir=`#16202c`,ar=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),or=e=>{if(e===`wheel`)return rr();let t=nr();return e===`back`?t.toReversed():t},sr=({letter:e,at:t})=>{let n=1+.42/Math.hypot(...t);return A.jsx(`text`,{x:t[0]*n,y:t[1]*n,dy:`0.36em`,textAnchor:`middle`,fontSize:.75,fontWeight:700,fill:ir,children:e})},cr=`-2.36 -2.4 4.72 4.8`,lr=`-2.8 -3.1 5.6 5.5`,R=({setup:e,shown:t,label:n,turn:i,way:a,hasLetters:o})=>{let{sides:s,stickers:c}=er(r(e),t),[l,u]=i?or(i):[...a??``].map(L);return A.jsxs(`svg`,{viewBox:o?lr:cr,...n?{role:`img`,"aria-label":n}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[s.map(({key:e,corners:t})=>A.jsx(`polygon`,{points:ar(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),c.map(({key:e,letter:t,corners:n})=>A.jsx(`polygon`,{"data-sticker":t??`hidden`,points:ar(n),fill:S[t]??`#5b616b`},e)),c.map(({key:e,letter:t,middle:[n,r]})=>A.jsx(E,{letter:t,x:n,y:r,size:.6},e)),l&&A.jsx(dt,{from:l,to:u,gap:a?.35:0,head:.3}),o&&tr().map(({letter:e,at:t})=>A.jsx(sr,{letter:e,at:t},e))]})},ur=s.div`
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
`,dr=s.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,ei=s(an)`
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
  }

  /* A4 is longer than letter paper. */
  @media print and (min-height: 290mm) {
    min-height: 268mm;
  }
`,ti=s.header`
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
`,ni=s.div`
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
`,ri=s.figure`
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
`,ii=s.div`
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
`,ai=s.div`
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
    ${i}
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
`,oi=s.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,si=s.section`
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
  ${i}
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
`,ci=s.div`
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
`,li=s.ul`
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
`,ui=s.div`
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
`,di=s.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,V=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ea=(e,t)=>{let n=new Map(ut(t).shown.map(de));return{size:3,stickers:Object.entries(x(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:V(r,`L`,`R`),row:V(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ta=e=>g[e].title.replace(/^\d+\.\s/,``),na=[`topCorners`,`winterTop`],ra=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=j.useMemo(()=>{let e=w(ee(n));return na.includes(t)?ea(e,t):te(t)?le(e,t):null},[t,n]);return r?A.jsx(O,{figure:r}):A.jsx(ct,{trainerCase:e})},ia=({group:{lessonId:e,cases:t}})=>A.jsxs(si,{"data-group":!0,children:[A.jsxs(`h2`,{children:[ta(e),` `,A.jsx(m,{children:tt(e)})]}),A.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return A.jsxs(`li`,{children:[A.jsx(ra,{sheetCase:e}),A.jsxs(`div`,{children:[A.jsxs(`p`,{children:[ce.cases[t],` `,A.jsx(m,{children:st(t)})]}),A.jsx(k,{children:`\`${n}\``})]})]},t)})})]}),H={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},aa={L:1.25,R:1.25,D:1.35},oa=Math.PI-.35,sa=3*Math.PI/4,ca=(e,t)=>e===`B`?oa:t===`F`?aa[e]:sa,la={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ua={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},da=(e,t)=>[0,1,2].find(n=>H[e][n]===0&&H[t][n]===0),eo=(e,t,n)=>t.filter(t=>t!==ua[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),U=34*Math.PI/180,to=28*Math.PI/180,W=1.5,G=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(to)-t*Math.cos(to)],no=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>H[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,G(s,r)})},ro=e=>[-1.15,1.15].map(t=>G([W-W/e,t,W],U)),io=e=>G(H[e].map(e=>e*W),U),ao=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+H[n][t],0)),oo=(e,t,n)=>Object.entries(x(w(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ao(Object.values(r)),a=n===3?1:W/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),so=`-`,co=(e,t,n)=>{let{PLACES:r,turnColours:i}=h(n),a=i(r.map(({piece:e,face:n})=>t(se(e),n)?n:so).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*W/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===so?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-W)}))},lo=({face:e,centre:t})=>t.map((t,n)=>H[e][n]===0?t:H[e][n]*W),uo=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},es=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},ts=(e,t)=>{let n=uo(e),r=es(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ns=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),rs=(e,t,n)=>{let r=uo(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ns(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},is=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*W/i,c=lo({face:t,centre:r}),l=e=>W-c.reduce((t,n,r)=>t+n*H[e][r],0),u=eo(t,o,l),d=l(u),f=ca(t,u),p=(e,n)=>G(c.map((r,i)=>{let[a,o]=[H[t][i],H[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===da(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},as=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-U:U,o=la[n?`left`:`right`],s=new Map(t.map(de)),c=(r>3?co:oo)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:rs(ts(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>is(e,r,a,o)),sides:o.map(e=>({key:e,points:no(e,H[e].map(e=>e*W),W,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=lo({face:e,centre:t});return{...n,face:e,points:no(e,i,1.29/r,a),centre:G(i,a)}})}},K=`#16202c`,q=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),os=({turn:e,size:t})=>{let n=ro(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return A.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[A.jsx(`path`,{d:c,stroke:K,strokeWidth:.42}),A.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ss=[`U`,`F`,`R`],cs={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},ls=({letter:e,x:t,y:n,isOutside:r})=>A.jsxs(A.Fragment,{children:[r&&A.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:K,strokeWidth:.07}),A.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:K,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),us=({page:e,size:t})=>A.jsxs(`g`,{"data-page":e.face,children:[A.jsx(`polygon`,{points:q(e.points),fill:_.line,stroke:_.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>A.jsx(`polygon`,{points:q(n),fill:S[t]??_.hidden,stroke:t?K:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>A.jsx(E,{letter:n,x:r,y:i,size:2.1/t},e))]}),ds=[-2.36,-2.36,2.36,2.36],ec=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ds.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=as(e,t,{isLeft:n,size:r,open:a}),d=ec(u);return A.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>A.jsx(us,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>A.jsx(`polygon`,{points:q(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>A.jsx(`polygon`,{"data-sticker":t??`hidden`,points:q(n),fill:S[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>A.jsx(E,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ss.map(e=>{let[t,n]=io(e);return A.jsx(ls,{letter:e,x:t,y:n},e)}),s&&Object.entries(cs).map(([e,[t,n]])=>A.jsx(ls,{letter:e,x:t,y:n,isOutside:!0},e)),o&&A.jsx(os,{turn:o,size:r})]})},tc=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=D(e);return A.jsxs(ci,{children:[A.jsx(`ol`,{children:t.map(e=>A.jsx(`li`,{children:A.jsx(k,{children:C.blind.plan[e]})},e))}),A.jsxs(`figure`,{children:[A.jsx(rn,{letterKind:e,title:r}),A.jsx(`figcaption`,{children:A.jsx(k,{children:n})})]})]})},Y=({title:e,moves:t})=>A.jsxs(ii,{children:[e,` `,A.jsx(k,{children:`\`${t}\``})]}),X=({children:e})=>A.jsx(`code`,{dir:`ltr`,children:e}),nc=({before:e,parts:t})=>A.jsxs(X,{children:[e&&A.jsxs(`span`,{children:[T(e),`: `]}),A.jsxs(`span`,{children:[`[`,t.map(T).join(`, `),`]`]})]}),rc=({groups:e})=>A.jsx(X,{children:e.map((e,t)=>A.jsxs(j.Fragment,{children:[t>0&&` `,A.jsx(`span`,{children:e.includes(` `)?`(${T(e)})`:T(e)})]},t))}),ic=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=g[e].steps.watch;return A.jsx(ui,{children:r.map((e,r)=>A.jsxs(`figure`,{children:[A.jsx(J,{setup:e,shown:t,open:n,size:3,label:C.cube}),A.jsx(`figcaption`,{children:A.jsx(k,{children:i[r]})})]},e))})},ac=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=C.blind.pairs;return A.jsxs(B,{"data-group":!0,children:[A.jsx(`h2`,{children:n}),A.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>A.jsx(`li`,{children:A.jsx(k,{children:e})},e))}),A.jsx(`h2`,{children:i}),A.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>A.jsxs(`li`,{children:[A.jsx(`span`,{dir:`ltr`,children:A.jsx(k,{children:`{${e}} {${t}}`})}),A.jsx(nc,{...r}),A.jsx(rc,{groups:n})]},e+t))}),A.jsx(`p`,{children:A.jsx(k,{children:C.openSide})}),A.jsx(ic,{...t})]})},oc=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=C;return A.jsxs(B,{"data-group":!0,children:[A.jsx(`h2`,{children:t}),A.jsxs(`p`,{children:[A.jsx(k,{children:a.pairs.start(n)}),` `,A.jsx(k,{children:a.pairs.table})]}),A.jsx(li,{children:i.map(({letters:e,...t},n)=>A.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[A.jsx(`b`,{children:e}),` `,A.jsx(nc,{...t})]},e))}),r&&A.jsx(Y,{title:a.repair,moves:r})]})},sc=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=C;return A.jsxs(B,{"data-group":!0,children:[A.jsx(`h2`,{children:t}),A.jsxs(`header`,{children:[A.jsxs(`p`,{children:[A.jsx(k,{children:u.places(r,i)}),u.notes[n]&&A.jsxs(A.Fragment,{children:[` `,A.jsx(k,{children:u.notes[n]})]})]}),A.jsx(Y,{title:u.swap,moves:a})]}),A.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>A.jsxs(`li`,{children:[A.jsx(k,{children:`{${e}}`}),t?A.jsx(X,{children:T(t)}):A.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&A.jsxs(A.Fragment,{children:[A.jsxs(`p`,{children:[A.jsx(k,{children:u.own}),` `,u.trade,l.map(([e,t])=>A.jsx(di,{children:A.jsx(k,{children:`{${e}} ⇄ {${t}}`})},e))]}),A.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>A.jsxs(`li`,{children:[A.jsx(k,{children:`{${e}}`}),A.jsx(rc,{groups:t})]},e))})]}),o&&A.jsx(Y,{title:u.repair,moves:o})]})},cc=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=D(r===`mini`?`both`:r),l=et(e),u=!a||l.length>0,d=a?oc:sc;return A.jsxs(A.Fragment,{children:[n===0&&A.jsxs(A.Fragment,{children:[A.jsx(tc,{letterKind:r,plan:i}),u&&A.jsxs(oi,{children:[!a&&A.jsx(`li`,{children:A.jsx(k,{children:C.blind.table})}),l.map(e=>A.jsx(`li`,{children:A.jsx(k,{children:`\`${e}\` ${C.otherLetters[e]}`})},e))]}),a&&A.jsx(ac,{examples:o,pictures:s})]}),t.sections.map(e=>A.jsx(d,{section:e,title:c[e.name]},e.name))]})},lc=tn`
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
`,uc=({children:e})=>A.jsx(k,{children:`\`${e}\``}),dc=({moves:e,name:t})=>A.jsxs(ii,{children:[A.jsx(uc,{children:e}),t&&A.jsx(`small`,{children:y.algorithms[t]})]}),el=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,p=j.useMemo(()=>e.isFlat&&le(w(r),e.figureId),[e,r]);return A.jsxs(`figure`,{"data-flat":e.isFlat,children:[p&&A.jsx(O,{figure:p,kept:it(p)}),f===`pyraminx`&&A.jsx(b,{setup:r,shown:i,hasWays:u,label:C.pyramid.picture}),f===`skewb`&&A.jsx(R,{setup:r,shown:i,way:d,label:C.skewb.picture}),!p&&![`pyraminx`,`skewb`].includes(f)&&A.jsx(J,{setup:r,shown:i,isLeft:c,open:l,size:f,label:C.cube}),A.jsxs(`figcaption`,{children:[n,o&&A.jsxs(A.Fragment,{children:[` `,A.jsx(`b`,{children:y.algorithms[o]})]}),s&&A.jsxs(A.Fragment,{children:[` `,A.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&A.jsx(`div`,{children:A.jsx(uc,{children:a})})]})]})},tl=({goal:e,size:t})=>{let n=e.isBelow?C.goalBelow:C.goal;return A.jsxs(ri,{children:[t===`pyraminx`?A.jsx(b,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?A.jsx(R,{setup:e.setup,shown:e.shown,label:n}):A.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),A.jsx(`figcaption`,{children:n})]})},nl=({stage:e,title:t})=>{let{cases:n,points:r}=C.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return A.jsxs(`section`,{children:[A.jsx(tl,{goal:e.goal,size:e.size}),A.jsxs(`div`,{children:[A.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>A.jsx(dc,{moves:e,name:t},e)),A.jsx(`ul`,{children:r.map(e=>A.jsx(`li`,{children:A.jsx(k,{children:e})},e))})]}),A.jsx(ai,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>A.jsx(el,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},rl=[`U`,`D`,`F`,`B`,`R`,`L`],il=[`U`,`F`,`R`],al=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ol=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:il,sl=({size:e})=>A.jsxs(z,{children:[A.jsx(J,{setup:``,shown:ol(e),size:e,hasLetters:!0}),A.jsx(`ul`,{children:rl.map(e=>A.jsx(`li`,{children:A.jsx(k,{children:`\`${e}\` ${C.letters[e]}`})},e))}),Object.entries(C.moves).map(([t,n])=>A.jsxs(`figure`,{children:[A.jsx(J,{setup:``,shown:al,size:e,turn:t}),A.jsx(`figcaption`,{children:A.jsx(k,{children:n})})]},t))]}),cl=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],ll=[`tDRF`],ul=()=>A.jsxs(z,{children:[A.jsx(b,{setup:``,shown:ue,view:`front`,hasLetters:!0}),A.jsx(`ul`,{children:Object.keys(o).map(e=>A.jsx(`li`,{children:A.jsx(k,{children:`\`${e}\` ${C.letters[e]}`})},e))}),Object.entries(C.pyramid.moves).map(([e,t])=>A.jsxs(`figure`,{children:[A.jsx(b,{setup:``,shown:e===`tip`?ll:cl,view:`front`,turn:e}),A.jsx(`figcaption`,{children:A.jsx(k,{children:t})})]},e))]}),dl=[`R`,`DRB`,`URB`,`DRF`],eu={corner:dl,back:dl,wheel:v},tu=()=>A.jsxs(z,{children:[A.jsx(R,{setup:``,shown:v,hasLetters:!0}),A.jsx(`ul`,{children:Object.entries(C.skewb.letters).map(([e,t])=>A.jsx(`li`,{children:A.jsx(k,{children:`\`${e}\` ${t}`})},e))}),Object.entries(C.skewb.moves).map(([e,t])=>A.jsxs(`figure`,{children:[A.jsx(R,{setup:``,shown:eu[e],turn:e}),A.jsx(`figcaption`,{children:A.jsx(k,{children:t})})]},e))]}),nu={[f]:ul,[re]:tu},ru=({shown:t})=>{let{letters:n,moves:r,otherLetters:i,pyramid:a}=C,s=t.puzzle===f;return A.jsx(oi,{children:[...(s?Object.keys(o):rl).map(e=>`\`${e}\` ${n[e]}`),...Object.values(s?a.moves:r),...e(t).map(e=>`\`${e}\` ${i[e]}`)].map(e=>A.jsx(`li`,{children:A.jsx(k,{children:e})},e))})},iu=({texts:e})=>A.jsx(ni,{children:e.map(e=>A.jsx(`p`,{children:A.jsx(k,{children:e})},e))}),au=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ou=({puzzle:e,size:t})=>{let n=nu[e]??sl;return A.jsx(n,{size:t})},su=({shown:e,page:t,index:n})=>A.jsxs(A.Fragment,{children:[n===0&&!e.isList&&!e.letters&&A.jsx(ou,{puzzle:e.puzzle,size:t.stages[0].size}),A.jsx(iu,{texts:[...C.legends[t.id],...au(t)?[C.openSide]:[]]}),n===0&&e.letters&&A.jsx(ru,{shown:e}),t.stages.map(t=>A.jsx(nl,{stage:t,title:e.isList?ta(t.id):g[t.id].title},t.id))]}),cu=({shown:e,page:t,index:n})=>A.jsxs(A.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&A.jsxs(A.Fragment,{children:[A.jsx(iu,{texts:C.lists[e.id]}),A.jsx(ru,{shown:e})]}),t.groups.map(e=>A.jsx(ia,{group:e},e.lessonId))]}),lu=14,uu=6,Z=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?nt.blindPuzzle(rt(e)):y.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${D(n).kinds[r]}`:t??ot(e),du=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return A.jsxs(ei,{"data-is-roomy":s&&Z(t)<=lu,"data-has-few":s&&Z(t)<=uu,"data-is-dense":i||r&&!s,children:[A.jsxs(ti,{children:[A.jsx(l,{children:Q(e)}),A.jsx(m,{children:$(e)}),c&&A.jsx(`span`,{"data-on-paper":!0,children:C.tick}),t.stages&&A.jsx(`span`,{children:C.pages[t.id]}),A.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&A.jsx(cu,{shown:e,page:t,index:n}),t.stages&&A.jsx(su,{shown:e,page:t,index:n}),a&&A.jsx(cc,{shown:e,page:t,index:n})]})},ed=({sheets:e,shown:t,onChoose:n})=>A.jsx(nn,{id:`sheet`,select:!0,size:`small`,label:C.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>A.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),td=e=>{j.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},nd=({puzzle:e,onBack:t})=>{let n=ae(e),[r,i]=j.useState(()=>{let e=ne().isCoach?null:l().lastStep,t=u.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),a=n.find(({id:e})=>e===r);return td(a.letterKind?`${Q(a)} (${$(a)})`:Q(a)),A.jsxs(ur,{children:[A.jsx(d,{styles:lc}),A.jsx(on,{title:C.open,onBack:t}),A.jsxs(dr,{children:[n.length>1&&A.jsx(ed,{sheets:n,shown:a,onChoose:i}),A.jsx(c,{variant:`contained`,startIcon:A.jsx(cn,{}),sx:{minHeight:48},onClick:()=>window.print(),children:C.print})]}),A.jsx(`main`,{"data-theme":`light`,children:a.pages.map((e,t)=>A.jsx(du,{shown:a,page:e,index:t},`${r} ${e.id}`))})]})};export{nd as default};