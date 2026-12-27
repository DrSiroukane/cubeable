import{$ as e,F as t,Fa as n,Fi as r,Fs as i,Gr as a,Ia as o,La as s,Mr as c,Ns as l,Os as u,Pa as d,Q as f,Sc as p,Xa as m,Y as h,Yr as g,_,_c as ee,at as te,bt as ne,cs as re,d as v,ei as y,et as ie,fs as b,h as x,ic as S,it as ae,lt as C,ms as w,nc as oe,ni as se,nt as ce,ot as le,ps as ue,qs as de,ri as T,rt as E,to as et,tt,u as nt,wc as rt,xa as it}from"./index-q2a7ZrGp.js";import{t as at}from"./TextField-CIEkOXbK.js";import{n as D,r as ot,t as st}from"./FlatFigure-C6H-204y.js";import{n as O,r as ct}from"./LessonText-CZBIFmoj.js";import{t as lt}from"./TopBar-MX537gPq.js";var k=d(),ut=it(k.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),A=rt(p(),1),dt=n.div`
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
`,en=n.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,tn=n(ct)`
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
`,nn=n.header`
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
`,rn=n.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,j=n.div`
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
`,an=n.figure`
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
`,M=n.div`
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
`,on=n.div`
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
    ${t}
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
`,N=n.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,sn=n.section`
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
  ${t}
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
`,cn=n.div`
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
`,P=n.section`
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
`,ln=n.ul`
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
`,un=n.div`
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
`,dn=n.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,F=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,er=(e,t)=>{let n=new Map(re(t).shown.map(b));return{size:3,stickers:Object.entries(w(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:F(r,`L`,`R`),row:F(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},tr=e=>g[e].title.replace(/^\d+\.\s/,``),nr=[`topCorners`,`winterTop`],rr=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=A.useMemo(()=>{let e=S(oe(n));return nr.includes(t)?er(e,t):ae(t)?E(e,t):null},[t,n]);return r?k.jsx(st,{figure:r}):k.jsx(nt,{trainerCase:e})},ir=({group:{lessonId:e,cases:t}})=>k.jsxs(sn,{"data-group":!0,children:[k.jsxs(`h2`,{children:[tr(e),` `,k.jsx(h,{children:te(e)})]}),k.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return k.jsxs(`li`,{children:[k.jsx(rr,{sheetCase:e}),k.jsxs(`div`,{children:[k.jsxs(`p`,{children:[se.cases[t],` `,k.jsx(h,{children:ie(t)})]}),k.jsx(O,{children:`\`${n}\``})]})]},t)})})]}),I={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ar={L:1.25,R:1.25,D:1.35},or=Math.PI-.35,sr=3*Math.PI/4,cr=(e,t)=>e===`B`?or:t===`F`?ar[e]:sr,lr={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ur={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},dr=(e,t)=>[0,1,2].find(n=>I[e][n]===0&&I[t][n]===0),ei=(e,t,n)=>t.filter(t=>t!==ur[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),L=34*Math.PI/180,R=28*Math.PI/180,z=1.5,B=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(R)-t*Math.cos(R)],V=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>I[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,B(s,r)})},ti=e=>[-1.15,1.15].map(t=>B([z-z/e,t,z],L)),ni=e=>B(I[e].map(e=>e*z),L),ri=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+I[n][t],0)),ii=(e,t,n)=>Object.entries(w(S(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ri(Object.values(r)),a=n===3?1:z/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),H=`-`,ai=(e,t,n)=>{let{PLACES:r,turnColours:i}=de(n),a=i(r.map(({piece:e,face:n})=>t(ue(e),n)?n:H).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*z/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===H?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-z)}))},U=({face:e,centre:t})=>t.map((t,n)=>I[e][n]===0?t:I[e][n]*z),W=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},oi=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},si=(e,t)=>{let n=W(e),r=oi(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ci=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),li=(e,t,n)=>{let r=W(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ci(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ui=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*z/i,c=U({face:t,centre:r}),l=e=>z-c.reduce((t,n,r)=>t+n*I[e][r],0),u=ei(t,o,l),d=l(u),f=cr(t,u),p=(e,n)=>B(c.map((r,i)=>{let[a,o]=[I[t][i],I[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===dr(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},di=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-L:L,o=lr[n?`left`:`right`],s=new Map(t.map(b)),c=(r>3?ai:ii)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:li(si(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>ui(e,r,a,o)),sides:o.map(e=>({key:e,points:V(e,I[e].map(e=>e*z),z,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=U({face:e,centre:t});return{...n,face:e,points:V(e,i,1.29/r,a),centre:B(i,a)}})}},G=`#16202c`,K=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ea=({turn:e,size:t})=>{let n=ti(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return k.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[k.jsx(`path`,{d:c,stroke:G,strokeWidth:.42}),k.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ta=[`U`,`F`,`R`],na={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},q=({letter:e,x:t,y:n,isOutside:r})=>k.jsxs(k.Fragment,{children:[r&&k.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:G,strokeWidth:.07}),k.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:G,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),ra=({page:e,size:t})=>k.jsxs(`g`,{"data-page":e.face,children:[k.jsx(`polygon`,{points:K(e.points),fill:_.line,stroke:_.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{points:K(n),fill:x[t]??_.hidden,stroke:t?G:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>k.jsx(ne,{letter:n,x:r,y:i,size:2.1/t},e))]}),ia=[-2.36,-2.36,2.36,2.36],aa=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ia.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=di(e,t,{isLeft:n,size:r,open:a}),d=aa(u);return k.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>k.jsx(ra,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>k.jsx(`polygon`,{points:K(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>k.jsx(`polygon`,{"data-sticker":t??`hidden`,points:K(n),fill:x[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>k.jsx(ne,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ta.map(e=>{let[t,n]=ni(e);return k.jsx(q,{letter:e,x:t,y:n},e)}),s&&Object.entries(na).map(([e,[t,n]])=>k.jsx(q,{letter:e,x:t,y:n,isOutside:!0},e)),o&&k.jsx(ea,{turn:o,size:r})]})},oa=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=D(e);return k.jsxs(cn,{children:[k.jsx(`ol`,{children:t.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:y.blind.plan[e]})},e))}),k.jsxs(`figure`,{children:[k.jsx(ot,{letterKind:e,title:r}),k.jsx(`figcaption`,{children:k.jsx(O,{children:n})})]})]})},Y=({title:e,moves:t})=>k.jsxs(M,{children:[e,` `,k.jsx(O,{children:`\`${t}\``})]}),X=({children:e})=>k.jsx(`code`,{dir:`ltr`,children:e}),Z=({before:e,parts:t})=>k.jsxs(X,{children:[e&&k.jsxs(`span`,{children:[C(e),`: `]}),k.jsxs(`span`,{children:[`[`,t.map(C).join(`, `),`]`]})]}),sa=({groups:e})=>k.jsx(X,{children:e.map((e,t)=>k.jsxs(A.Fragment,{children:[t>0&&` `,k.jsx(`span`,{children:e.includes(` `)?`(${C(e)})`:C(e)})]},t))}),ca=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=g[e].steps.watch;return k.jsx(un,{children:r.map((e,r)=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:e,shown:t,open:n,size:3,label:y.cube}),k.jsx(`figcaption`,{children:k.jsx(O,{children:i[r]})})]},e))})},la=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=y.blind.pairs;return k.jsxs(P,{"data-group":!0,children:[k.jsx(`h2`,{children:n}),k.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))}),k.jsx(`h2`,{children:i}),k.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>k.jsxs(`li`,{children:[k.jsx(`span`,{dir:`ltr`,children:k.jsx(O,{children:`{${e}} {${t}}`})}),k.jsx(Z,{...r}),k.jsx(sa,{groups:n})]},e+t))}),k.jsx(`p`,{children:k.jsx(O,{children:y.openSide})}),k.jsx(ca,{...t})]})},ua=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=y;return k.jsxs(P,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`p`,{children:[k.jsx(O,{children:a.pairs.start(n)}),` `,k.jsx(O,{children:a.pairs.table})]}),k.jsx(ln,{children:i.map(({letters:e,...t},n)=>k.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[k.jsx(`b`,{children:e}),` `,k.jsx(Z,{...t})]},e))}),r&&k.jsx(Y,{title:a.repair,moves:r})]})},da=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=y;return k.jsxs(P,{"data-group":!0,children:[k.jsx(`h2`,{children:t}),k.jsxs(`header`,{children:[k.jsxs(`p`,{children:[k.jsx(O,{children:u.places(r,i)}),u.notes[n]&&k.jsxs(k.Fragment,{children:[` `,k.jsx(O,{children:u.notes[n]})]})]}),k.jsx(Y,{title:u.swap,moves:a})]}),k.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>k.jsxs(`li`,{children:[k.jsx(O,{children:`{${e}}`}),t?k.jsx(X,{children:C(t)}):k.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&k.jsxs(k.Fragment,{children:[k.jsxs(`p`,{children:[k.jsx(O,{children:u.own}),` `,u.trade,l.map(([e,t])=>k.jsx(dn,{children:k.jsx(O,{children:`{${e}} ⇄ {${t}}`})},e))]}),k.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>k.jsxs(`li`,{children:[k.jsx(O,{children:`{${e}}`}),k.jsx(sa,{groups:t})]},e))})]}),o&&k.jsx(Y,{title:u.repair,moves:o})]})},eo=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=D(r===`mini`?`both`:r),l=tt(e),u=!a||l.length>0,d=a?ua:da;return k.jsxs(k.Fragment,{children:[n===0&&k.jsxs(k.Fragment,{children:[k.jsx(oa,{letterKind:r,plan:i}),u&&k.jsxs(N,{children:[!a&&k.jsx(`li`,{children:k.jsx(O,{children:y.blind.table})}),l.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${y.otherLetters[e]}`})},e))]}),a&&k.jsx(la,{examples:o,pictures:s})]}),t.sections.map(e=>k.jsx(d,{section:e,title:c[e.name]},e.name))]})},to=s`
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
`,no=({children:e})=>k.jsx(O,{children:`\`${e}\``}),ro=({moves:e,name:t})=>k.jsxs(M,{children:[k.jsx(no,{children:e}),t&&k.jsx(`small`,{children:T.algorithms[t]})]}),io=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u}=t,{size:d}=e,f=A.useMemo(()=>e.isFlat&&E(S(r),e.figureId),[e,r]);return k.jsxs(`figure`,{"data-flat":e.isFlat,children:[f&&k.jsx(st,{figure:f,kept:ce(f)}),d===`pyraminx`&&k.jsx(v,{setup:r,shown:i,hasWays:u,label:y.pyramid.picture}),!f&&d!==`pyraminx`&&k.jsx(J,{setup:r,shown:i,isLeft:c,open:l,size:d,label:y.cube}),k.jsxs(`figcaption`,{children:[n,o&&k.jsxs(k.Fragment,{children:[` `,k.jsx(`b`,{children:T.algorithms[o]})]}),s&&k.jsxs(k.Fragment,{children:[` `,k.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&k.jsx(`div`,{children:k.jsx(no,{children:a})})]})]})},ao=({goal:e,size:t})=>{let n=e.isBelow?y.goalBelow:y.goal;return k.jsxs(an,{children:[t===`pyraminx`?k.jsx(v,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):k.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),k.jsx(`figcaption`,{children:n})]})},oo=({stage:e,title:t})=>{let{cases:n,points:r}=y.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return k.jsxs(`section`,{children:[k.jsx(ao,{goal:e.goal,size:e.size}),k.jsxs(`div`,{children:[k.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>k.jsx(ro,{moves:e,name:t},e)),k.jsx(`ul`,{children:r.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))})]}),k.jsx(on,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>k.jsx(io,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},so=[`U`,`D`,`F`,`B`,`R`,`L`],co=[`U`,`F`,`R`],lo=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],uo=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:co,es=({size:e})=>k.jsxs(j,{children:[k.jsx(J,{setup:``,shown:uo(e),size:e,hasLetters:!0}),k.jsx(`ul`,{children:so.map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${y.letters[e]}`})},e))}),Object.entries(y.moves).map(([t,n])=>k.jsxs(`figure`,{children:[k.jsx(J,{setup:``,shown:lo,size:e,turn:t}),k.jsx(`figcaption`,{children:k.jsx(O,{children:n})})]},t))]}),ts=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],ns=[`tDRF`],rs=()=>k.jsxs(j,{children:[k.jsx(v,{setup:``,shown:u,view:`front`,hasLetters:!0}),k.jsx(`ul`,{children:Object.keys(l).map(e=>k.jsx(`li`,{children:k.jsx(O,{children:`\`${e}\` ${y.letters[e]}`})},e))}),Object.entries(y.pyramid.moves).map(([e,t])=>k.jsxs(`figure`,{children:[k.jsx(v,{setup:``,shown:e===`tip`?ns:ts,view:`front`,turn:e}),k.jsx(`figcaption`,{children:k.jsx(O,{children:t})})]},e))]}),is=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:a}=y,o=e.puzzle===i;return k.jsx(N,{children:[...(o?Object.keys(l):so).map(e=>`\`${e}\` ${t[e]}`),...Object.values(o?a.moves:n),...f(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>k.jsx(`li`,{children:k.jsx(O,{children:e})},e))})},as=({texts:e})=>k.jsx(rn,{children:e.map(e=>k.jsx(`p`,{children:k.jsx(O,{children:e})},e))}),os=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ss=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[n===0&&!e.isList&&!e.letters&&(e.puzzle===`pyraminx`?k.jsx(rs,{}):k.jsx(es,{size:t.stages[0].size})),k.jsx(as,{texts:[...y.legends[t.id],...os(t)?[y.openSide]:[]]}),n===0&&e.letters&&k.jsx(is,{shown:e}),t.stages.map(t=>k.jsx(oo,{stage:t,title:e.isList?tr(t.id):g[t.id].title},t.id))]}),cs=({shown:e,page:t,index:n})=>k.jsxs(k.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&k.jsxs(k.Fragment,{children:[k.jsx(as,{texts:y.lists[e.id]}),k.jsx(is,{shown:e})]}),t.groups.map(e=>k.jsx(ir,{group:e},e.lessonId))]}),ls=14,us=6,ds=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?a.blindPuzzle(et(e)):T.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${D(n).kinds[r]}`:t??le(e),ec=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return k.jsxs(tn,{"data-is-roomy":s&&ds(t)<=ls,"data-has-few":s&&ds(t)<=us,"data-is-dense":i||r&&!s,children:[k.jsxs(nn,{children:[k.jsx(l,{children:Q(e)}),k.jsx(h,{children:$(e)}),c&&k.jsx(`span`,{"data-on-paper":!0,children:y.tick}),t.stages&&k.jsx(`span`,{children:y.pages[t.id]}),k.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&k.jsx(cs,{shown:e,page:t,index:n}),t.stages&&k.jsx(ss,{shown:e,page:t,index:n}),a&&k.jsx(eo,{shown:e,page:t,index:n})]})},tc=({sheets:e,shown:t,onChoose:n})=>k.jsx(at,{id:`sheet`,select:!0,size:`small`,label:y.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>k.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),nc=e=>{A.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},rc=({puzzle:t,onBack:n})=>{let i=e(t),[a,s]=A.useState(()=>{let e=ee().isCoach?null:c().lastStep,t=m.find(({key:t})=>t===e)?.lesson;return(i.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??i[0]).id}),l=i.find(({id:e})=>e===a);return nc(l.letterKind?`${Q(l)} (${$(l)})`:Q(l)),k.jsxs(dt,{children:[k.jsx(o,{styles:to}),k.jsx(lt,{title:y.open,onBack:n}),k.jsxs(en,{children:[i.length>1&&k.jsx(tc,{sheets:i,shown:l,onChoose:s}),k.jsx(r,{variant:`contained`,startIcon:k.jsx(ut,{}),sx:{minHeight:48},onClick:()=>window.print(),children:y.print})]}),k.jsx(`main`,{"data-theme":`light`,children:l.pages.map((e,t)=>k.jsx(ec,{shown:l,page:e,index:t},`${a} ${e.id}`))})]})};export{rc as default};