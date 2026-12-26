import{$ as e,$o as t,Br as n,Ca as r,F as i,Fr as a,Hr as o,Ia as s,Q as c,Qo as l,Sa as u,Ur as d,Va as f,Ws as p,Y as m,Ys as h,Zo as g,Zs as ee,_,as as te,at as ne,ba as re,bs as ie,bt as v,d as y,es as ae,et as oe,h as b,it as se,jr as ce,js as x,ks as le,lt as S,nt as ue,ot as de,qo as et,rt as C,sa as tt,ss as nt,tt as rt,u as it,vr as at,xa as w,xi as ot}from"./index-Bcf0EO7B.js";import{t as st}from"./TextField-BnWKAOog.js";import{n as T,r as ct,t as lt}from"./FlatFigure-DckELlNr.js";import{n as E,r as ut}from"./LessonText-O5g6rzsf.js";import{t as dt}from"./TopBar-WGLK6CJi.js";var D=re(),en=tt(D.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),O=ee(h(),1),tn=w.div`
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
`,nn=w.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,rn=w(ut)`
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
`,an=w.header`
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
`,on=w.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,k=w.div`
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
`,sn=w.figure`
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
`,A=w.div`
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
`,cn=w.div`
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
`,j=w.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ln=w.section`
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
`,un=w.div`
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
`,M=w.section`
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
`,dn=w.ul`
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
`,er=w.div`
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
`,tr=w.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,N=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,nr=(e,n)=>{let r=new Map(et(n).shown.map(g));return{size:3,stickers:Object.entries(t(e)).flatMap(([e,t])=>{let n=Object.values(t);if(!n.includes(`U`))return[];let i={column:N(n,`L`,`R`),row:N(n,`B`,`F`)};return Object.entries(t).map(([t,n])=>({name:e,face:n,...i,letter:r.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},P=e=>a[e].title.replace(/^\d+\.\s/,``),rr=[`topCorners`,`winterTop`],ir=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=O.useMemo(()=>{let e=x(le(n));return rr.includes(t)?nr(e,t):se(t)?C(e,t):null},[t,n]);return r?D.jsx(lt,{figure:r}):D.jsx(it,{trainerCase:e})},ar=({group:{lessonId:e,cases:t}})=>D.jsxs(ln,{"data-group":!0,children:[D.jsxs(`h2`,{children:[P(e),` `,D.jsx(m,{children:ne(e)})]}),D.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return D.jsxs(`li`,{children:[D.jsx(ir,{sheetCase:e}),D.jsxs(`div`,{children:[D.jsxs(`p`,{children:[o.cases[t],` `,D.jsx(m,{children:oe(t)})]}),D.jsx(E,{children:`\`${n}\``})]})]},t)})})]}),F={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},or={L:1.25,R:1.25,D:1.35},sr=Math.PI-.35,cr=3*Math.PI/4,lr=(e,t)=>e===`B`?sr:t===`F`?or[e]:cr,ur={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},dr={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},ei=(e,t)=>[0,1,2].find(n=>F[e][n]===0&&F[t][n]===0),ti=(e,t,n)=>t.filter(t=>t!==dr[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),I=34*Math.PI/180,ni=28*Math.PI/180,L=1.5,R=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(ni)-t*Math.cos(ni)],z=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>F[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,R(s,r)})},ri=e=>[-1.15,1.15].map(t=>R([L-L/e,t,L],I)),ii=e=>R(F[e].map(e=>e*L),I),ai=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+F[n][t],0)),oi=(e,n,r)=>Object.entries(t(x(e))).filter(([e])=>r===3||e.length===3).flatMap(([e,t])=>{let i=ai(Object.values(t)),a=r===3?1:L/2;return Object.entries(t).map(([t,r])=>({key:e+t,face:r,letter:n(e,t)?t:null,centre:i.map(e=>e*a)}))}),B=`-`,si=(e,t,n)=>{let{PLACES:r,turnColours:i}=ie(n),a=i(r.map(({piece:e,face:n})=>t(l(e),n)?n:B).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*L/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===B?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-L)}))},V=({face:e,centre:t})=>t.map((t,n)=>F[e][n]===0?t:F[e][n]*L),H=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ci=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},li=(e,t)=>{let n=H(e),r=ci(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ui=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),di=(e,t,n)=>{let r=H(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ui(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ea=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*L/i,c=V({face:t,centre:r}),l=e=>L-c.reduce((t,n,r)=>t+n*F[e][r],0),u=ti(t,o,l),d=l(u),f=lr(t,u),p=(e,n)=>R(c.map((r,i)=>{let[a,o]=[F[t][i],F[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===ei(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ta=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-I:I,o=ur[n?`left`:`right`],s=new Map(t.map(g)),c=(r>3?si:oi)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:di(li(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>ea(e,r,a,o)),sides:o.map(e=>({key:e,points:z(e,F[e].map(e=>e*L),L,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=V({face:e,centre:t});return{...n,face:e,points:z(e,i,1.29/r,a),centre:R(i,a)}})}},U=`#16202c`,W=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),na=({turn:e,size:t})=>{let n=ri(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return D.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[D.jsx(`path`,{d:c,stroke:U,strokeWidth:.42}),D.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ra=[`U`,`F`,`R`],ia={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},G=({letter:e,x:t,y:n,isOutside:r})=>D.jsxs(D.Fragment,{children:[r&&D.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:U,strokeWidth:.07}),D.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:U,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),aa=({page:e,size:t})=>D.jsxs(`g`,{"data-page":e.face,children:[D.jsx(`polygon`,{points:W(e.points),fill:_.line,stroke:_.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{points:W(n),fill:b[t]??_.hidden,stroke:t?U:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>D.jsx(v,{letter:n,x:r,y:i,size:2.1/t},e))]}),oa=[-2.36,-2.36,2.36,2.36],sa=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=oa.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},K=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ta(e,t,{isLeft:n,size:r,open:a}),d=sa(u);return D.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>D.jsx(aa,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>D.jsx(`polygon`,{points:W(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{"data-sticker":t??`hidden`,points:W(n),fill:b[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>D.jsx(v,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ra.map(e=>{let[t,n]=ii(e);return D.jsx(G,{letter:e,x:t,y:n},e)}),s&&Object.entries(ia).map(([e,[t,n]])=>D.jsx(G,{letter:e,x:t,y:n,isOutside:!0},e)),o&&D.jsx(na,{turn:o,size:r})]})},ca=({letterKind:e,plan:t})=>{let{mapText:r,mapTitle:i}=T(e);return D.jsxs(un,{children:[D.jsx(`ol`,{children:t.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:n.blind.plan[e]})},e))}),D.jsxs(`figure`,{children:[D.jsx(ct,{letterKind:e,title:i}),D.jsx(`figcaption`,{children:D.jsx(E,{children:r})})]})]})},q=({title:e,moves:t})=>D.jsxs(A,{children:[e,` `,D.jsx(E,{children:`\`${t}\``})]}),J=({children:e})=>D.jsx(`code`,{dir:`ltr`,children:e}),Y=({before:e,parts:t})=>D.jsxs(J,{children:[e&&D.jsxs(`span`,{children:[S(e),`: `]}),D.jsxs(`span`,{children:[`[`,t.map(S).join(`, `),`]`]})]}),X=({groups:e})=>D.jsx(J,{children:e.map((e,t)=>D.jsxs(O.Fragment,{children:[t>0&&` `,D.jsx(`span`,{children:e.includes(` `)?`(${S(e)})`:S(e)})]},t))}),la=({lessonId:e,shown:t,open:r,setups:i})=>{let{notes:o}=a[e].steps.watch;return D.jsx(er,{children:i.map((e,i)=>D.jsxs(`figure`,{children:[D.jsx(K,{setup:e,shown:t,open:r,size:3,label:n.cube}),D.jsx(`figcaption`,{children:D.jsx(E,{children:o[i]})})]},e))})},ua=({examples:e,pictures:t})=>{let{title:r,points:i,written:a}=n.blind.pairs;return D.jsxs(M,{"data-group":!0,children:[D.jsx(`h2`,{children:r}),D.jsx(`ul`,{"data-has-points":!0,children:i.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))}),D.jsx(`h2`,{children:a}),D.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>D.jsxs(`li`,{children:[D.jsx(`span`,{dir:`ltr`,children:D.jsx(E,{children:`{${e}} {${t}}`})}),D.jsx(Y,{...r}),D.jsx(X,{groups:n})]},e+t))}),D.jsx(`p`,{children:D.jsx(E,{children:n.openSide})}),D.jsx(la,{...t})]})},da=({section:e,title:t})=>{let{start:r,repair:i,pairs:a}=e,{blind:o}=n;return D.jsxs(M,{"data-group":!0,children:[D.jsx(`h2`,{children:t}),D.jsxs(`p`,{children:[D.jsx(E,{children:o.pairs.start(r)}),` `,D.jsx(E,{children:o.pairs.table})]}),D.jsx(dn,{children:a.map(({letters:e,...t},n)=>D.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==a[n-1]?.letters[0],children:[D.jsx(`b`,{children:e}),` `,D.jsx(Y,{...t})]},e))}),i&&D.jsx(q,{title:o.repair,moves:i})]})},eo=({section:e,title:t})=>{let{kind:r,start:i,spot:a,swap:o,repair:s,letters:c,own:l,trades:u}=e,{blind:d}=n;return D.jsxs(M,{"data-group":!0,children:[D.jsx(`h2`,{children:t}),D.jsxs(`header`,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:d.places(i,a)}),d.notes[r]&&D.jsxs(D.Fragment,{children:[` `,D.jsx(E,{children:d.notes[r]})]})]}),D.jsx(q,{title:d.swap,moves:o})]}),D.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),t?D.jsx(J,{children:S(t)}):D.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&D.jsxs(D.Fragment,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:d.own}),` `,d.trade,u.map(([e,t])=>D.jsx(tr,{children:D.jsx(E,{children:`{${e}} ⇄ {${t}}`})},e))]}),D.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),D.jsx(X,{groups:t})]},e))})]}),s&&D.jsx(q,{title:d.repair,moves:s})]})},to=({shown:e,page:t,index:r})=>{let{letterKind:i,plan:a,pairsOf:o,examples:s,pictures:c}=e,{kinds:l}=T(i===`mini`?`both`:i),u=rt(e),d=!o||u.length>0,f=o?da:eo;return D.jsxs(D.Fragment,{children:[r===0&&D.jsxs(D.Fragment,{children:[D.jsx(ca,{letterKind:i,plan:a}),d&&D.jsxs(j,{children:[!o&&D.jsx(`li`,{children:D.jsx(E,{children:n.blind.table})}),u.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${n.otherLetters[e]}`})},e))]}),o&&D.jsx(ua,{examples:s,pictures:c})]}),t.sections.map(e=>D.jsx(f,{section:e,title:l[e.name]},e.name))]})},no=r`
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
`,Z=({children:e})=>D.jsx(E,{children:`\`${e}\``}),ro=({moves:e,name:t})=>D.jsxs(A,{children:[D.jsx(Z,{children:e}),t&&D.jsx(`small`,{children:d.algorithms[t]})]}),io=({stage:e,sheetCase:t,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:f}=t,{size:p}=e,m=O.useMemo(()=>e.isFlat&&C(x(i),e.figureId),[e,i]);return D.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&D.jsx(lt,{figure:m,kept:ue(m)}),p===`pyraminx`&&D.jsx(y,{setup:i,shown:a,hasWays:f,label:n.pyramid.picture}),!m&&p!==`pyraminx`&&D.jsx(K,{setup:i,shown:a,isLeft:l,open:u,size:p,label:n.cube}),D.jsxs(`figcaption`,{children:[r,s&&D.jsxs(D.Fragment,{children:[` `,D.jsx(`b`,{children:d.algorithms[s]})]}),c&&D.jsxs(D.Fragment,{children:[` `,D.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&D.jsx(`div`,{children:D.jsx(Z,{children:o})})]})]})},ao=({goal:e,size:t})=>{let r=e.isBelow?n.goalBelow:n.goal;return D.jsxs(sn,{children:[t===`pyraminx`?D.jsx(y,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:r}):D.jsx(K,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:r}),D.jsx(`figcaption`,{children:r})]})},oo=({stage:e,title:t})=>{let{cases:r,points:i}=n.stages[e.id],a=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return D.jsxs(`section`,{children:[D.jsx(ao,{goal:e.goal,size:e.size}),D.jsxs(`div`,{children:[D.jsx(`h2`,{children:t}),a.map(({moves:e,name:t})=>D.jsx(ro,{moves:e,name:t},e)),D.jsx(`ul`,{children:i.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})]}),D.jsx(cn,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>D.jsx(io,{stage:e,sheetCase:t,text:r[t.id]},t.id))})]})},so=[`U`,`D`,`F`,`B`,`R`,`L`],co=[`U`,`F`,`R`],lo=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],uo=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:co,es=({size:e})=>D.jsxs(k,{children:[D.jsx(K,{setup:``,shown:uo(e),size:e,hasLetters:!0}),D.jsx(`ul`,{children:so.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${n.letters[e]}`})},e))}),Object.entries(n.moves).map(([t,n])=>D.jsxs(`figure`,{children:[D.jsx(K,{setup:``,shown:lo,size:e,turn:t}),D.jsx(`figcaption`,{children:D.jsx(E,{children:n})})]},t))]}),ts=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],ns=[`tDRF`],rs=()=>D.jsxs(k,{children:[D.jsx(y,{setup:``,shown:ae,view:`front`,hasLetters:!0}),D.jsx(`ul`,{children:Object.keys(te).map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${n.letters[e]}`})},e))}),Object.entries(n.pyramid.moves).map(([e,t])=>D.jsxs(`figure`,{children:[D.jsx(y,{setup:``,shown:e===`tip`?ns:ts,view:`front`,turn:e}),D.jsx(`figcaption`,{children:D.jsx(E,{children:t})})]},e))]}),is=({shown:e})=>{let{letters:t,moves:r,otherLetters:i,pyramid:a}=n,o=e.puzzle===nt;return D.jsx(j,{children:[...(o?Object.keys(te):so).map(e=>`\`${e}\` ${t[e]}`),...Object.values(o?a.moves:r),...c(e).map(e=>`\`${e}\` ${i[e]}`)].map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})},as=({texts:e})=>D.jsx(on,{children:e.map(e=>D.jsx(`p`,{children:D.jsx(E,{children:e})},e))}),os=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ss=({shown:e,page:t,index:r})=>D.jsxs(D.Fragment,{children:[r===0&&!e.isList&&!e.letters&&(e.puzzle===`pyraminx`?D.jsx(rs,{}):D.jsx(es,{size:t.stages[0].size})),D.jsx(as,{texts:[...n.legends[t.id],...os(t)?[n.openSide]:[]]}),r===0&&e.letters&&D.jsx(is,{shown:e}),t.stages.map(t=>D.jsx(oo,{stage:t,title:e.isList?P(t.id):a[t.id].title},t.id))]}),cs=({shown:e,page:t,index:r})=>D.jsxs(D.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===r&&D.jsxs(D.Fragment,{children:[D.jsx(as,{texts:n.lists[e.id]}),D.jsx(is,{shown:e})]}),t.groups.map(e=>D.jsx(ar,{group:e},e.lessonId))]}),ls=14,us=6,ds=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?ce.blindPuzzle(f(e)):d.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${T(n).kinds[r]}`:t??de(e),ec=({shown:e,page:t,index:r})=>{let{isList:i,isDense:a,letterKind:o,pages:s}=e,c=!!t.groups,l=c||t.sections?.some(({pairs:e})=>e),u=r===0?`h1`:`p`;return D.jsxs(rn,{"data-is-roomy":c&&ds(t)<=ls,"data-has-few":c&&ds(t)<=us,"data-is-dense":a||i&&!c,children:[D.jsxs(an,{children:[D.jsx(u,{children:Q(e)}),D.jsx(m,{children:$(e)}),l&&D.jsx(`span`,{"data-on-paper":!0,children:n.tick}),t.stages&&D.jsx(`span`,{children:n.pages[t.id]}),D.jsxs(`span`,{dir:`ltr`,children:[r+1,` / `,s.length]})]}),c&&D.jsx(cs,{shown:e,page:t,index:r}),t.stages&&D.jsx(ss,{shown:e,page:t,index:r}),o&&D.jsx(to,{shown:e,page:t,index:r})]})},tc=({sheets:e,shown:t,onChoose:r})=>D.jsx(st,{id:`sheet`,select:!0,size:`small`,label:n.choose,value:t.id,onChange:e=>r(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>D.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),nc=e=>{O.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},rc=({puzzle:t,onBack:r})=>{let i=e(t),[a,o]=O.useState(()=>{let e=p().isCoach?null:at().lastStep,t=s.find(({key:t})=>t===e)?.lesson;return(i.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??i[0]).id}),c=i.find(({id:e})=>e===a);return nc(c.letterKind?`${Q(c)} (${$(c)})`:Q(c)),D.jsxs(tn,{children:[D.jsx(u,{styles:no}),D.jsx(dt,{title:n.open,onBack:r}),D.jsxs(nn,{children:[i.length>1&&D.jsx(tc,{sheets:i,shown:c,onChoose:o}),D.jsx(ot,{variant:`contained`,startIcon:D.jsx(en,{}),sx:{minHeight:48},onClick:()=>window.print(),children:n.print})]}),D.jsx(`main`,{"data-theme":`light`,children:c.pages.map((e,t)=>D.jsx(ec,{shown:c,page:e,index:t},`${a} ${e.id}`))})]})};export{rc as default};