import{$ as e,$c as t,$s as n,Cs as r,Ga as i,Gi as a,Hr as o,I as s,Ka as c,Kc as l,Ks as u,Nc as d,Sc as f,Ts as p,Us as m,Wa as h,X as g,Zc as ee,_,ai as v,at as te,br as ne,cc as re,d as y,do as ie,et as ae,fi as oe,gr as se,h as b,hr as ce,it as x,ja as le,jc as ue,nt as de,oo as et,ot as tt,pi as S,qa as nt,qs as rt,rc as it,rt as at,st as ot,ti as st,tt as ct,u as lt,uc as ut,ui as C,ut as w,v as dt,vr as en,ws as tn,xt as T,ys as nn}from"./index-CA_ISUVc.js";import{t as rn}from"./TextField-BVAakEDB.js";import{n as E,r as an,t as D}from"./FlatFigure-CEy26XmZ.js";import{n as O,r as on}from"./LessonText-CbubGCCQ.js";import{t as sn}from"./TopBar-BH1mBPTP.js";import{t as cn}from"./drawSkewbSide-Czcvx3_4.js";var k=h(),ln=le(k.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),A=t(ee(),1),j=34*Math.PI/180,M=28*Math.PI/180,N=1.5,P=([e,t,n])=>[e*Math.cos(j)-n*Math.sin(j),(e*Math.sin(j)+n*Math.cos(j))*Math.sin(M)-t*Math.cos(M)],F={U:{out:[0,1,0],right:[1,0,0],above:[0,0,-1]},F:{out:[0,0,1],right:[1,0,0],above:[0,1,0]},R:{out:[1,0,0],right:[0,0,-1],above:[0,1,0]}},I=({out:e,right:t,above:n})=>([r,i])=>P(e.map((e,a)=>e*N+t[a]*(r-N)+n[a]*(N-i))),{corners:un,stickers:dn}=cn(.16);Object.keys(F).flatMap(en);var er=(e,t)=>{let n=ne(e),r=ce(e,t),i=Object.entries(F);return{sides:i.map(([e,t])=>({key:e,corners:un.map(I(t))})),stickers:i.flatMap(([e,t])=>en(e).map(e=>{let{corners:i,middle:a}=dn[se(e)];return{key:e,letter:r.includes(e)?n[e]:null,corners:i.map(I(t)),middle:I(t)(a)}}))}},L=e=>I(F[e])([N,N]),tr=()=>[...`RLU`].map(e=>({letter:e,at:P(rt[e].map(e=>e*N))})),nr=()=>[[.65,2.35],[2.35,.65]].map(I(F.R)),rr=()=>[L(`U`),L(`R`)],ir=`#16202c`,ar=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),or=e=>{if(e===`wheel`)return rr();let t=nr();return e===`back`?t.toReversed():t},sr=({letter:e,at:t})=>{let n=1+.42/Math.hypot(...t);return k.jsx(`text`,{x:t[0]*n,y:t[1]*n,dy:`0.36em`,textAnchor:`middle`,fontSize:.75,fontWeight:700,fill:ir,children:e})},cr=`-2.36 -2.4 4.72 4.8`,lr=`-2.8 -3.1 5.6 5.5`,R=({setup:e,shown:t,label:r,turn:i,way:a,hasLetters:o})=>{let{sides:s,stickers:c}=er(n(e),t),[l,u]=i?or(i):[...a??``].map(L);return k.jsxs(`svg`,{viewBox:o?lr:cr,...r?{role:`img`,"aria-label":r}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[s.map(({key:e,corners:t})=>k.jsx(`polygon`,{points:ar(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),c.map(({key:e,letter:t,corners:n})=>k.jsx(`polygon`,{"data-sticker":t??`hidden`,points:ar(n),fill:b[t]??`#5b616b`},e)),c.map(({key:e,letter:t,middle:[n,r]})=>k.jsx(T,{letter:t,x:n,y:r,size:.6},e)),l&&k.jsx(dt,{from:l,to:u,gap:a?.35:0,head:.3}),o&&tr().map(({letter:e,at:t})=>k.jsx(sr,{letter:e,at:t},e))]})},ur=i.div`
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
`,dr=i.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,ei=i(on)`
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
`,ti=i.header`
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
`,ni=i.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,z=i.div`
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
`,ri=i.figure`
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
`,ii=i.div`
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
`,ai=i.div`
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
`,oi=i.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,si=i.section`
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
`,ci=i.div`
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
`,B=i.section`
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
`,li=i.ul`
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
`,ui=i.div`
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
`,di=i.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,V=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ea=(e,t)=>{let n=new Map(nn(t).shown.map(r));return{size:3,stickers:Object.entries(p(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:V(r,`L`,`R`),row:V(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ta=e=>v[e].title.replace(/^\d+\.\s/,``),na=[`topCorners`,`winterTop`],ra=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=A.useMemo(()=>{let e=d(ue(n));return na.includes(t)?ea(e,t):te(t)?x(e,t):null},[t,n]);return r?k.jsx(D,{figure:r}):k.jsx(lt,{trainerCase:e})},ia=({group:{lessonId:e,cases:t}})=>k.jsxs(si,{"data-group":!0,children:[k.jsxs(`h2`,{children:[ta(e),` `,k.jsx(g,{children:tt(e)})]}),k.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return k.jsxs(`li`,{children:[k.jsx(ra,{sheetCase:e}),k.jsxs(`div`,{children:[k.jsxs(`p`,{children:[oe.cases[t],` `,k.jsx(g,{children:ct(t)})]}),k.jsx(O,{children:`\`${n}\``})]})]},t)})})]}),H={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},aa={L:1.25,R:1.25,D:1.35},oa=Math.PI-.35,sa=3*Math.PI/4,ca=(e,t)=>e===`B`?oa:t===`F`?aa[e]:sa,la={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ua={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},da=(e,t)=>[0,1,2].find(n=>H[e][n]===0&&H[t][n]===0),eo=(e,t,n)=>t.filter(t=>t!==ua[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),U=34*Math.PI/180,to=28*Math.PI/180,W=1.5,G=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(to)-t*Math.cos(to)],no=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>H[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,G(s,r)})},ro=e=>[-1.15,1.15].map(t=>G([W-W/e,t,W],U)),io=e=>G(H[e].map(e=>e*W),U),ao=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+H[n][t],0)),oo=(e,t,n)=>Object.entries(p(d(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ao(Object.values(r)),a=n===3?1:W/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),so=`-`,co=(e,t,n)=>{let{PLACES:r,turnColours:i}=f(n),a=i(r.map(({piece:e,face:n})=>t(tn(e),n)?n:so).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*W/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===so?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-W)}))},lo=({face:e,centre:t})=>t.map((t,n)=>H[e][n]===0?t:H[e][n]*W),uo=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},es=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},ts=(e,t)=>{let n=uo(e),r=es(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ns=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),rs=(e,t,n)=>{let r=uo(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ns(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},is=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*W/i,c=lo({face:t,centre:r}),l=e=>W-c.reduce((t,n,r)=>t+n*H[e][r],0),u=eo(t,o,l),d=l(u),f=ca(t,u),p=(e,n)=>G(c.map((r,i)=>{let[a,o]=[H[t][i],H[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===da(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},as=(e,t,{isLeft:n=!1,size:i=3,open:a=``}={})=>{let o=n?-U:U,s=la[n?`left`:`right`],c=new Map(t.map(r)),l=(i>3?co:oo)(e,(e,t)=>!!c.get(e)?.includes(t),i);return{pages:rs(ts(l,s).filter(({face:e})=>a.includes(e)&&!s.includes(e)),l,s).map(e=>is(e,i,o,s)),sides:s.map(e=>({key:e,points:no(e,H[e].map(e=>e*W),W,o)})),stickers:l.filter(({face:e})=>s.includes(e)).map(({face:e,centre:t,...n})=>{let r=lo({face:e,centre:t});return{...n,face:e,points:no(e,r,1.29/i,o),centre:G(r,o)}})}},K=`#16202c`,q=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),os=({turn:e,size:t})=>{let n=ro(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return k.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[k.jsx(`path`,{d:c,stroke:K,strokeWidth:.42}),k.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ss=[`U`,`F`,`R`],cs={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},ls=({letter:e,x:t,y:n,isOutside:r})=>k.jsxs(k.Fragment,{children:[r&&k.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:K,strokeWidth:.07}),k.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:K,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),us=({page:e,size:t})=>k.jsxs(`g`,{"data-page":e.face,children:[k.jsx(`polygon`,{points:q(e.points),fill:_.line,stroke:_.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{points:q(n),fill:b[t]??_.hidden,stroke:t?K:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>k.jsx(T,{letter:n,x:r,y:i,size:2.1/t},e))]}),ds=[-2.36,-2.36,2.36,2.36],ec=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ds.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=as(e,t,{isLeft:n,size:r,open:a}),d=ec(u);return k.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>k.jsx(us,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>k.jsx(`polygon`,{points:q(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{"data-sticker":t??`hidden`,points:q(n),fill:b[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>k.jsx(T,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ss.map(e=>{let[t,n]=io(e);return k.jsx(ls,{letter:e,x:t,y:n},e)}),s&&Object.entries(cs).map(([e,[t,n]])=>k.jsx(ls,{letter:e,x:t,y:n,isOutside:!0},e)),o&&k.jsx(os,{turn:o,size:r})]})},tc=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=E(e);return k.jsxs(ci,{children:[k.jsx(`ol`,{children:t.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:C.blind.plan[e]})},e))}),k.jsxs(`figure`,{children:[k.jsx(an,{letterKind:e,title:r}),k.jsx(`figcaption`,{children:k.jsx(O,{children:n})})]})]})},Y=({title:e,moves:t})=>k.jsxs(ii,{children:[e,` `,k.jsx(O,{children:`\`${t}\``})]}),X=({children:e})=>k.jsx(`code`,{dir:`ltr`,children:e}),nc=({before:e,parts:t})=>k.jsxs(X,{children:[e&&k.jsxs(`span`,{children:[w(e),`: `]}),k.jsxs(`span`,{children:[`[`,t.map(w).join(`, `),`]`]})]}),rc=({groups:e})=>k.jsx(X,{children:e.map((e,t)=>k.jsxs(A.Fragment,{children:[t>0&&` `,k.jsx(`span`,{children:e.includes(` `)?`(${w(e)})`:w(e)})]},t))}),ic=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=v[e].steps.watch;return k.jsx(ui,{children:r.map((e,r)=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:e,shown:t,open:n,size:3,label:C.cube}),k.jsx(`figcaption`,{children:k.jsx(O,{children:i[r]})})]},e))})},ac=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=C.blind.pairs;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:n}),k.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))}),k.jsx(`h2`,{children:i}),k.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>k.jsxs(`li`,{children:[k.jsx(`span`,{dir:`ltr`,children:k.jsx(O,{children:`{${e}} {${t}}`})}),k.jsx(nc,{...r}),k.jsx(rc,{groups:n})]},e+t))}),k.jsx(`p`,{children:k.jsx(O,{children:C.openSide})}),k.jsx(ic,{...t})]})},oc=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=C;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`p`,{children:[k.jsx(O,{children:a.pairs.start(n)}),` `,k.jsx(O,{children:a.pairs.table})]}),k.jsx(li,{children:i.map(({letters:e,...t},n)=>k.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[k.jsx(`b`,{children:e}),` `,k.jsx(nc,{...t})]},e))}),r&&k.jsx(Y,{title:a.repair,moves:r})]})},sc=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=C;return k.jsxs(B,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`header`,{children:[k.jsxs(`p`,{children:[k.jsx(O,{children:u.places(r,i)}),u.notes[n]&&k.jsxs(k.Fragment,{children:[` `,k.jsx(O,{children:u.notes[n]})]})]}),k.jsx(Y,{title:u.swap,moves:a})]}),k.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>k.jsxs(`li`,{children:[k.jsx(O,{children:`{${e}}`}),t?k.jsx(X,{children:w(t)}):k.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&k.jsxs(k.Fragment,{children:[k.jsxs(`p`,{children:[k.jsx(O,{children:u.own}),` `,u.trade,l.map(([e,t])=>k.jsx(di,{children:k.jsx(O,{children:`{${e}} ⇄ {${t}}`})},e))]}),k.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>k.jsxs(`li`,{children:[k.jsx(O,{children:`{${e}}`}),k.jsx(rc,{groups:t})]},e))})]}),o&&k.jsx(Y,{title:u.repair,moves:o})]})},cc=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=E(r===`mini`?`both`:r),l=de(e),u=!a||l.length>0,d=a?oc:sc;return k.jsxs(k.Fragment,{children:[n===0&&k.jsxs(k.Fragment,{children:[k.jsx(tc,{letterKind:r,plan:i}),u&&k.jsxs(oi,{children:[!a&&k.jsx(`li`,{children:k.jsx(O,{children:C.blind.table})}),l.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${C.otherLetters[e]}`})},e))]}),a&&k.jsx(ac,{examples:o,pictures:s})]}),t.sections.map(e=>k.jsx(d,{section:e,title:c[e.name]},e.name))]})},lc=nt`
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
`,uc=({children:e})=>k.jsx(O,{children:`\`${e}\``}),dc=({moves:e,name:t})=>k.jsxs(ii,{children:[k.jsx(uc,{children:e}),t&&k.jsx(`small`,{children:S.algorithms[t]})]}),el=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:f}=t,{size:p}=e,m=A.useMemo(()=>e.isFlat&&x(d(r),e.figureId),[e,r]);return k.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&k.jsx(D,{figure:m,kept:at(m)}),p===`pyraminx`&&k.jsx(y,{setup:r,shown:i,hasWays:u,label:C.pyramid.picture}),p===`skewb`&&k.jsx(R,{setup:r,shown:i,way:f,label:C.skewb.picture}),!m&&![`pyraminx`,`skewb`].includes(p)&&k.jsx(J,{setup:r,shown:i,isLeft:c,open:l,size:p,label:C.cube}),k.jsxs(`figcaption`,{children:[n,o&&k.jsxs(k.Fragment,{children:[` `,k.jsx(`b`,{children:S.algorithms[o]})]}),s&&k.jsxs(k.Fragment,{children:[` `,k.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&k.jsx(`div`,{children:k.jsx(uc,{children:a})})]})]})},tl=({goal:e,size:t})=>{let n=e.isBelow?C.goalBelow:C.goal;return k.jsxs(ri,{children:[t===`pyraminx`?k.jsx(y,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?k.jsx(R,{setup:e.setup,shown:e.shown,label:n}):k.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),k.jsx(`figcaption`,{children:n})]})},nl=({stage:e,title:t})=>{let{cases:n,points:r}=C.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return k.jsxs(`section`,{children:[k.jsx(tl,{goal:e.goal,size:e.size}),k.jsxs(`div`,{children:[k.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>k.jsx(dc,{moves:e,name:t},e)),k.jsx(`ul`,{children:r.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))})]}),k.jsx(ai,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>k.jsx(el,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},rl=[`U`,`D`,`F`,`B`,`R`,`L`],il=[`U`,`F`,`R`],al=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ol=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:il,sl=({size:e})=>k.jsxs(z,{children:[k.jsx(J,{setup:``,shown:ol(e),size:e,hasLetters:!0}),k.jsx(`ul`,{children:rl.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${C.letters[e]}`})},e))}),Object.entries(C.moves).map(([t,n])=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:``,shown:al,size:e,turn:t}),k.jsx(`figcaption`,{children:k.jsx(O,{children:n})})]},t))]}),cl=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],ll=[`tDRF`],ul=()=>k.jsxs(z,{children:[k.jsx(y,{setup:``,shown:it,view:`front`,hasLetters:!0}),k.jsx(`ul`,{children:Object.keys(re).map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${C.letters[e]}`})},e))}),Object.entries(C.pyramid.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(y,{setup:``,shown:e===`tip`?ll:cl,view:`front`,turn:e}),k.jsx(`figcaption`,{children:k.jsx(O,{children:t})})]},e))]}),dl=[`R`,`DRB`,`URB`,`DRF`],eu={corner:dl,back:dl,wheel:m},tu=()=>k.jsxs(z,{children:[k.jsx(R,{setup:``,shown:m,hasLetters:!0}),k.jsx(`ul`,{children:Object.entries(C.skewb.letters).map(([e,t])=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${t}`})},e))}),Object.entries(C.skewb.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(R,{setup:``,shown:eu[e],turn:e}),k.jsx(`figcaption`,{children:k.jsx(O,{children:t})})]},e))]}),nu={[ut]:ul,[u]:tu},ru=({shown:t})=>{let{letters:n,moves:r,otherLetters:i,pyramid:a}=C,o=t.puzzle===ut;return k.jsx(oi,{children:[...(o?Object.keys(re):rl).map(e=>`\`${e}\` ${n[e]}`),...Object.values(o?a.moves:r),...e(t).map(e=>`\`${e}\` ${i[e]}`)].map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))})},iu=({texts:e})=>k.jsx(ni,{children:e.map(e=>k.jsx(`p`,{children:k.jsx(O,{children:e})},e))}),au=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ou=({puzzle:e,size:t})=>{let n=nu[e]??sl;return k.jsx(n,{size:t})},su=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[n===0&&!e.isList&&!e.letters&&k.jsx(ou,{puzzle:e.puzzle,size:t.stages[0].size}),k.jsx(iu,{texts:[...C.legends[t.id],...au(t)?[C.openSide]:[]]}),n===0&&e.letters&&k.jsx(ru,{shown:e}),t.stages.map(t=>k.jsx(nl,{stage:t,title:e.isList?ta(t.id):v[t.id].title},t.id))]}),cu=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&k.jsxs(k.Fragment,{children:[k.jsx(iu,{texts:C.lists[e.id]}),k.jsx(ru,{shown:e})]}),t.groups.map(e=>k.jsx(ia,{group:e},e.lessonId))]}),lu=14,uu=6,Z=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?st.blindPuzzle(ie(e)):S.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${E(n).kinds[r]}`:t??ot(e),du=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return k.jsxs(ei,{"data-is-roomy":s&&Z(t)<=lu,"data-has-few":s&&Z(t)<=uu,"data-is-dense":i||r&&!s,children:[k.jsxs(ti,{children:[k.jsx(l,{children:Q(e)}),k.jsx(g,{children:$(e)}),c&&k.jsx(`span`,{"data-on-paper":!0,children:C.tick}),t.stages&&k.jsx(`span`,{children:C.pages[t.id]}),k.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&k.jsx(cu,{shown:e,page:t,index:n}),t.stages&&k.jsx(su,{shown:e,page:t,index:n}),a&&k.jsx(cc,{shown:e,page:t,index:n})]})},ed=({sheets:e,shown:t,onChoose:n})=>k.jsx(rn,{id:`sheet`,select:!0,size:`small`,label:C.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>k.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),td=e=>{A.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},nd=({puzzle:e,onBack:t})=>{let n=ae(e),[r,i]=A.useState(()=>{let e=l().isCoach?null:o().lastStep,t=et.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),s=n.find(({id:e})=>e===r);return td(s.letterKind?`${Q(s)} (${$(s)})`:Q(s)),k.jsxs(ur,{children:[k.jsx(c,{styles:lc}),k.jsx(sn,{title:C.open,onBack:t}),k.jsxs(dr,{children:[n.length>1&&k.jsx(ed,{sheets:n,shown:s,onChoose:i}),k.jsx(a,{variant:`contained`,startIcon:k.jsx(ln,{}),sx:{minHeight:48},onClick:()=>window.print(),children:C.print})]}),k.jsx(`main`,{"data-theme":`light`,children:s.pages.map((e,t)=>k.jsx(du,{shown:s,page:e,index:t},`${r} ${e.id}`))})]})};export{nd as default};