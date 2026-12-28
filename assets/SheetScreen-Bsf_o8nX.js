import{$a as e,Ba as t,Bc as n,Dl as r,H as i,Hs as a,Js as o,Ks as s,Nc as c,Ot as l,Qc as u,Rc as d,S as f,Si as p,Tl as m,Ys as h,Zr as g,bc as _,bl as ee,ct as te,d as v,dt as y,ea as ne,eo as b,ft as re,g as x,gt as S,ho as ie,ll as C,lo as ae,lt as oe,mc as se,mi as w,mt as ce,nc as le,no as ue,ot as de,pt as et,qs as tt,rt as T,sc as nt,sl as rt,st as it,tc as at,to as ot,u as st,ui as ct,ut as lt,v as E,w as D,wc as ut,xi as dt,xo as en,yi as O}from"./index-BOKmB5AS.js";import{t as tn}from"./TextField-BXGTxhSE.js";import{a as k,i as A,o as j,s as nn,t as rn}from"./useTrainerView-BHUxx4sY.js";import{n as M,o as an,r as on}from"./LessonText-BBFkpSJh.js";import{t as sn}from"./TopBar-Yd5aoEl7.js";var N=e(),cn=t(N.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),P=r(m(),1),ln=b.div`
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

    /* Only the pages, whatever else is on the screen. */
    > :not(main) {
      display: none;
    }
  }
`,un=b.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);

  > div {
    max-width: 100%;
  }
`,dn=b(on)`
  --text: #16202c;
  --line: #8b95a5;
  --soft: rgba(20, 40, 70, 0.1);
  --accent: #1257a8;
  --part-plain: rgba(20, 40, 70, 0.65);
  --part-right-hand: #7b1fa2;
  --part-left-hand: #006b5f;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  box-sizing: border-box;
  max-width: 54rem;
  margin: 0 auto 1.5rem;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  color: var(--text);
  background: #ffffff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.22);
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
    border-radius: 0;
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
`,er=b.header`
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
`,tr=b.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,F=b.div`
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
`,nr=b.figure`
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
`,I=b.div`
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
`,rr=b.div`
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
`,L=b.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ir=b.section`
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
  /* Two layers beside each other. */
  &&[data-is-wide="true"] li > svg {
    width: 8.5rem;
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
    &&[data-is-wide="true"] {
      > ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      li > svg {
        width: 40mm;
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
`,ar=b.div`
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
`,R=b.section`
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
`,or=b.ul`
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
`,sr=b.div`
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
`,cr=b.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,z=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,lr=(e,t)=>{let n=new Map(a(t).shown.map(s));return{size:3,stickers:Object.entries(o(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:z(r,`L`,`R`),row:z(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ur=[`topCorners`,`winterTop`],dr=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=P.useMemo(()=>{if(rn(r))return null;let e=C(rt(n));return ur.includes(t)?lr(e,t):re(t)?y(e,t):null},[t,n,r]);return i?N.jsx(k,{figure:i}):N.jsx(st,{trainerCase:e})},ei=({group:{lessonId:e,cases:t}})=>N.jsxs(ir,{"data-group":!0,"data-is-wide":t[0].cubeSize===le,children:[N.jsxs(`h2`,{children:[A(e),` `,N.jsx(T,{children:et(e)})]}),N.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return N.jsxs(`li`,{children:[N.jsx(dr,{sheetCase:e}),N.jsxs(`div`,{children:[N.jsxs(`p`,{children:[dt.cases[t],` `,N.jsx(T,{children:te(t)})]}),N.jsx(M,{children:`\`${n}\``})]})]},t)})})]}),B={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ti={L:1.25,R:1.25,D:1.35},ni=Math.PI-.35,ri=3*Math.PI/4,ii=(e,t)=>e===`B`?ni:t===`F`?ti[e]:ri,ai={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},oi={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},si=(e,t)=>[0,1,2].find(n=>B[e][n]===0&&B[t][n]===0),ci=(e,t,n)=>t.filter(t=>t!==oi[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),V=34*Math.PI/180,H=28*Math.PI/180,U=1.5,W=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(H)-t*Math.cos(H)],li=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>B[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,W(s,r)})},ui=e=>[-1.15,1.15].map(t=>W([U-U/e,t,U],V)),di=e=>W(B[e].map(e=>e*U),V),ea=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+B[n][t],0)),ta=(e,t,n)=>Object.entries(o(C(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ea(Object.values(r)),a=n===3?1:U/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),na=`-`,ra=(e,t,n)=>{let{PLACES:r,turnColours:i}=u(n),a=i(r.map(({piece:e,face:n})=>t(tt(e),n)?n:na).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*U/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===na?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-U)}))},ia=({face:e,centre:t})=>t.map((t,n)=>B[e][n]===0?t:B[e][n]*U),aa=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},oa=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},sa=(e,t)=>{let n=aa(e),r=oa(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},ca=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),la=(e,t,n)=>{let r=aa(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>ca(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ua=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*U/i,c=ia({face:t,centre:r}),l=e=>U-c.reduce((t,n,r)=>t+n*B[e][r],0),u=ci(t,o,l),d=l(u),f=ii(t,u),p=(e,n)=>W(c.map((r,i)=>{let[a,o]=[B[t][i],B[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===si(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},da=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-V:V,o=ai[n?`left`:`right`],c=new Map(t.map(s)),l=(r>3?ra:ta)(e,(e,t)=>!!c.get(e)?.includes(t),r);return{pages:la(sa(l,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),l,o).map(e=>ua(e,r,a,o)),sides:o.map(e=>({key:e,points:li(e,B[e].map(e=>e*U),U,a)})),stickers:l.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=ia({face:e,centre:t});return{...n,face:e,points:li(e,i,1.29/r,a),centre:W(i,a)}})}},G=`#16202c`,K=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),eo=({turn:e,size:t})=>{let n=ui(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return N.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[N.jsx(`path`,{d:c,stroke:G,strokeWidth:.42}),N.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},to=[`U`,`F`,`R`],no={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},ro=({letter:e,x:t,y:n,isOutside:r})=>N.jsxs(N.Fragment,{children:[r&&N.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:G,strokeWidth:.07}),N.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:G,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),io=({page:e,size:t})=>N.jsxs(`g`,{"data-page":e.face,children:[N.jsx(`polygon`,{points:K(e.points),fill:D.line,stroke:D.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>N.jsx(`polygon`,{points:K(n),fill:f[t]??D.hidden,stroke:t?G:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>N.jsx(l,{letter:n,x:r,y:i,size:2.1/t},e))]}),ao=[-2.36,-2.36,2.36,2.36],oo=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ao.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},q=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:u,pages:d}=da(e,t,{isLeft:n,size:r,open:a}),p=oo(d);return N.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:p.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>N.jsx(io,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>N.jsx(`polygon`,{points:K(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:t,points:n})=>N.jsx(`polygon`,{"data-sticker":t??`hidden`,points:K(n),fill:f[t]??`#5b616b`},e)),!s&&u.map(({key:e,letter:t,centre:[n,i]})=>N.jsx(l,{letter:t,x:n,y:i,size:2.1/r},e)),s&&to.map(e=>{let[t,n]=di(e);return N.jsx(ro,{letter:e,x:t,y:n},e)}),s&&Object.entries(no).map(([e,[t,n]])=>N.jsx(ro,{letter:e,x:t,y:n,isOutside:!0},e)),o&&N.jsx(eo,{turn:o,size:r})]})},so=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=j(e);return N.jsxs(ar,{children:[N.jsx(`ol`,{children:t.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:O.blind.plan[e]})},e))}),N.jsxs(`figure`,{children:[N.jsx(nn,{letterKind:e,title:r}),N.jsx(`figcaption`,{children:N.jsx(M,{children:n})})]})]})},J=({title:e,moves:t})=>N.jsxs(I,{children:[e,` `,N.jsx(M,{children:`\`${t}\``})]}),Y=({children:e})=>N.jsx(`code`,{dir:`ltr`,children:e}),co=({before:e,parts:t})=>N.jsxs(Y,{children:[e&&N.jsxs(`span`,{children:[S(e),`: `]}),N.jsxs(`span`,{children:[`[`,t.map(S).join(`, `),`]`]})]}),lo=({groups:e})=>N.jsx(Y,{children:e.map((e,t)=>N.jsxs(P.Fragment,{children:[t>0&&` `,N.jsx(`span`,{children:e.includes(` `)?`(${S(e)})`:S(e)})]},t))}),uo=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=w[e].steps.watch;return N.jsx(sr,{children:r.map((e,r)=>N.jsxs(`figure`,{children:[N.jsx(q,{setup:e,shown:t,open:n,size:3,label:O.cube}),N.jsx(`figcaption`,{children:N.jsx(M,{children:i[r]})})]},e))})},es=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=O.blind.pairs;return N.jsxs(R,{"data-group":!0,children:[N.jsx(`h2`,{children:n}),N.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))}),N.jsx(`h2`,{children:i}),N.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>N.jsxs(`li`,{children:[N.jsx(`span`,{dir:`ltr`,children:N.jsx(M,{children:`{${e}} {${t}}`})}),N.jsx(co,{...r}),N.jsx(lo,{groups:n})]},e+t))}),N.jsx(`p`,{children:N.jsx(M,{children:O.openSide})}),N.jsx(uo,{...t})]})},ts=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=O;return N.jsxs(R,{"data-group":!0,children:[N.jsx(`h2`,{children:t}),N.jsxs(`p`,{children:[N.jsx(M,{children:a.pairs.start(n)}),` `,N.jsx(M,{children:a.pairs.table})]}),N.jsx(or,{children:i.map(({letters:e,...t},n)=>N.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[N.jsx(`b`,{children:e}),` `,N.jsx(co,{...t})]},e))}),r&&N.jsx(J,{title:a.repair,moves:r})]})},ns=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=O;return N.jsxs(R,{"data-group":!0,children:[N.jsx(`h2`,{children:t}),N.jsxs(`header`,{children:[N.jsxs(`p`,{children:[N.jsx(M,{children:u.places(r,i)}),u.notes[n]&&N.jsxs(N.Fragment,{children:[` `,N.jsx(M,{children:u.notes[n]})]})]}),N.jsx(J,{title:u.swap,moves:a})]}),N.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>N.jsxs(`li`,{children:[N.jsx(M,{children:`{${e}}`}),t?N.jsx(Y,{children:S(t)}):N.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&N.jsxs(N.Fragment,{children:[N.jsxs(`p`,{children:[N.jsx(M,{children:u.own}),` `,u.trade,l.map(([e,t])=>N.jsx(cr,{children:N.jsx(M,{children:`{${e}} ⇄ {${t}}`})},e))]}),N.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>N.jsxs(`li`,{children:[N.jsx(M,{children:`{${e}}`}),N.jsx(lo,{groups:t})]},e))})]}),o&&N.jsx(J,{title:u.repair,moves:o})]})},rs=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=j(r===`mini`?`both`:r),l=oe(e),u=!a||l.length>0,d=a?ts:ns;return N.jsxs(N.Fragment,{children:[n===0&&N.jsxs(N.Fragment,{children:[N.jsx(so,{letterKind:r,plan:i}),u&&N.jsxs(L,{children:[!a&&N.jsx(`li`,{children:N.jsx(M,{children:O.blind.table})}),l.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${O.otherLetters[e]}`})},e))]}),a&&N.jsx(es,{examples:o,pictures:s})]}),t.sections.map(e=>N.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:is,bottom:as}=at,os={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(is.slice(0,6)+as.slice(0,6))].map(nt),isWide:!0}},ss=()=>N.jsxs(F,{children:[N.jsx(v,{setup:``,shown:h,isWide:!0,hasMiddle:!0}),N.jsx(`ul`,{children:O.square1.signs.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))}),Object.entries(O.square1.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(v,{setup:``,...os[e]}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),cs=ue`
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
`,ls=({children:e})=>N.jsx(M,{children:`\`${e}\``}),us=({moves:e,name:t})=>N.jsxs(I,{children:[N.jsx(ls,{children:e}),t&&N.jsx(`small`,{children:p.algorithms[t]})]}),ds=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=P.useMemo(()=>se(n),[n]);return N.jsx(v,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ec=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,m=P.useMemo(()=>e.isFlat&&y(C(r),e.figureId),[e,r]);return N.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&N.jsx(k,{figure:m,kept:lt(m)}),f===`pyraminx`&&N.jsx(E,{setup:r,shown:i,hasWays:u,label:O.pyramid.picture}),f===`skewb`&&N.jsx(x,{setup:r,shown:i,way:d,label:O.skewb.picture}),f===`square1`&&N.jsx(ds,{sheetCase:t,isWide:!0,label:O.square1.picture}),!m&&![`pyraminx`,`skewb`,`square1`].includes(f)&&N.jsx(q,{setup:r,shown:i,isLeft:c,open:l,size:f,label:O.cube}),N.jsxs(`figcaption`,{children:[n,o&&N.jsxs(N.Fragment,{children:[` `,N.jsx(`b`,{children:p.algorithms[o]})]}),s&&N.jsxs(N.Fragment,{children:[` `,N.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&N.jsx(`div`,{children:N.jsx(ls,{children:a})})]})]})},tc=({goal:e,size:t})=>{let n=e.isBelow?O.goalBelow:O.goal;return N.jsxs(nr,{children:[t===`pyraminx`?N.jsx(E,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?N.jsx(x,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?N.jsx(ds,{sheetCase:e,hasCut:!1,label:n}):N.jsx(q,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),N.jsx(`figcaption`,{children:n})]})},nc=({stage:e,title:t})=>{let{cases:n,points:r}=O.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return N.jsxs(`section`,{"data-layout":e.layout,children:[N.jsx(tc,{goal:e.goal,size:e.size}),N.jsxs(`div`,{children:[N.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>N.jsx(us,{moves:e,name:t},e)),N.jsx(`ul`,{children:r.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))})]}),N.jsx(rr,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>N.jsx(ec,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},X=[`U`,`D`,`F`,`B`,`R`,`L`],rc=[`U`,`F`,`R`],ic=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ac=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:rc,oc=({size:e})=>N.jsxs(F,{children:[N.jsx(q,{setup:``,shown:ac(e),size:e,hasLetters:!0}),N.jsx(`ul`,{children:X.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${O.letters[e]}`})},e))}),Object.entries(O.moves).map(([t,n])=>N.jsxs(`figure`,{children:[N.jsx(q,{setup:``,shown:ic,size:e,turn:t}),N.jsx(`figcaption`,{children:N.jsx(M,{children:n})})]},t))]}),sc=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],cc=[`tDRF`],lc=()=>N.jsxs(F,{children:[N.jsx(E,{setup:``,shown:c,view:`front`,hasLetters:!0}),N.jsx(`ul`,{children:Object.keys(d).map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${O.letters[e]}`})},e))}),Object.entries(O.pyramid.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(E,{setup:``,shown:e===`tip`?cc:sc,view:`front`,turn:e}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),uc=[`R`,`DRB`,`URB`,`DRF`],dc={corner:uc,back:uc,wheel:_},el=()=>N.jsxs(F,{children:[N.jsx(x,{setup:``,shown:_,hasLetters:!0}),N.jsx(`ul`,{children:Object.entries(O.skewb.letters).map(([e,t])=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${t}`})},e))}),Object.entries(O.skewb.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(x,{setup:``,shown:dc[e],turn:e}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),tl={[n]:lc,[ut]:el,[le]:ss},nl=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=O,s={pyraminx:{sides:Object.keys(d),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]}}[e.puzzle]??{sides:X,letters:t,moves:n};return N.jsx(L,{children:[...s.sides.map(e=>`\`${e}\` ${s.letters[e]}`),...Object.values(s.moves),...de(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))})},rl=({texts:e})=>N.jsx(tr,{children:e.map(e=>N.jsx(`p`,{children:N.jsx(M,{children:e})},e))}),il=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),al=({puzzle:e,size:t})=>{let n=tl[e]??oc;return N.jsx(n,{size:t})},ol=({shown:e,page:t,index:n})=>N.jsxs(N.Fragment,{children:[n===0&&!e.isList&&!e.letters&&N.jsx(al,{puzzle:e.puzzle,size:t.stages[0].size}),N.jsx(rl,{texts:[...O.legends[t.id],...il(t)?[O.openSide]:[]]}),n===0&&e.letters&&N.jsx(nl,{shown:e}),t.stages.map(t=>N.jsx(nc,{stage:t,title:e.isList?A(t.id):w[t.id].title},t.id))]}),sl=({shown:e,page:t,index:n})=>N.jsxs(N.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&N.jsxs(N.Fragment,{children:[N.jsx(rl,{texts:O.lists[e.id]}),N.jsx(nl,{shown:e})]}),t.groups.map(e=>N.jsx(ei,{group:e},e.lessonId))]}),cl=14,ll=6,Z=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?ct.blindPuzzle(en(e)):p.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${j(n).kinds[r]}`:t??ce(e),ul=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return N.jsxs(dn,{"data-is-roomy":s&&Z(t)<=cl,"data-has-few":s&&Z(t)<=ll,"data-is-dense":i||r&&!s,children:[N.jsxs(er,{children:[N.jsx(l,{children:Q(e)}),N.jsx(T,{children:$(e)}),c&&N.jsx(`span`,{"data-on-paper":!0,children:O.tick}),t.stages&&N.jsx(`span`,{children:O.pages[t.id]}),N.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&N.jsx(sl,{shown:e,page:t,index:n}),t.stages&&N.jsx(ol,{shown:e,page:t,index:n}),a&&N.jsx(rs,{shown:e,page:t,index:n})]})},dl=({sheets:e,shown:t,onChoose:n})=>N.jsx(tn,{id:`sheet`,select:!0,size:`small`,label:O.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>N.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),eu=e=>{P.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},tu=({puzzle:e,onBack:t})=>{let r=it(e),[i,a]=P.useState(()=>{let{isCoach:e,session:t}=ee(),n=e?ae.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:ie.find(({key:e})=>e===g().lastStep)?.lesson;return(r.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??r[0]).id}),o=r.find(({id:e})=>e===i);return eu(o.letterKind?`${Q(o)} (${$(o)})`:Q(o)),N.jsx(an,{value:e===n,children:N.jsxs(ln,{children:[N.jsx(ot,{styles:cs}),N.jsx(sn,{title:O.open,onBack:t}),N.jsxs(un,{"aria-label":O.open,children:[r.length>1&&N.jsx(dl,{sheets:r,shown:o,onChoose:a}),N.jsx(ne,{variant:`contained`,startIcon:N.jsx(cn,{}),sx:{minHeight:48},onClick:()=>window.print(),children:O.print})]}),N.jsx(`main`,{"data-theme":`light`,children:o.pages.map((e,t)=>N.jsx(ul,{shown:o,page:e,index:t},`${i} ${e.id}`))})]})})};export{tu as default};