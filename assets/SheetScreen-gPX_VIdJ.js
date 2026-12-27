import{$c as e,Ci as t,Dl as n,H as r,Js as i,Pc as a,Qr as o,S as s,Si as c,Sl as l,So as u,Tc as d,Us as f,Va as p,Vc as m,Xs as h,Ys as g,_t as _,bi as v,cc as ee,cl as te,ct as ne,d as y,di as re,dt as b,eo as ie,ft as ae,g as x,go as oe,hc as se,hi as S,kl as ce,kt as C,lt as le,mt as ue,nc as de,no as et,ot as tt,pt as nt,qs as rt,rc as it,ro as at,rt as w,st as ot,ta as st,to as T,u as ct,ul as E,uo as lt,ut,v as D,w as O,xc as dt,zc as en}from"./index-DHNAuYDb.js";import{t as tn}from"./TextField-BAAH5bro.js";import{a as k,i as A,o as j,s as nn,t as rn}from"./useTrainerView-Bp0j3ylQ.js";import{n as M,r as an}from"./LessonText-AlrRYoqF.js";import{t as on}from"./TopBar-CIrRfiTa.js";var N=ie(),sn=p(N.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),P=ce(n(),1),cn=T.div`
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
`,ln=T.nav`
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
`,un=T(an)`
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
`,dn=T.header`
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
`,er=T.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,F=T.div`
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
`,tr=T.figure`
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
`,nr=T.div`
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
`,rr=T.div`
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
    ${r}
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
`,ir=T.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ar=T.section`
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
  ${r}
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
`,or=T.div`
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
`,I=T.section`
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
`,sr=T.ul`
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
`,cr=T.div`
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
`,lr=T.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ur=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,dr=(e,t)=>{let n=new Map(f(t).shown.map(rt));return{size:3,stickers:Object.entries(g(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:ur(r,`L`,`R`),row:ur(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ei=[`topCorners`,`winterTop`],ti=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=P.useMemo(()=>{if(rn(r))return null;let e=E(te(n));return ei.includes(t)?dr(e,t):ae(t)?b(e,t):null},[t,n,r]);return i?N.jsx(k,{figure:i}):N.jsx(ct,{trainerCase:e})},ni=({group:{lessonId:e,cases:t}})=>N.jsxs(ar,{"data-group":!0,"data-is-wide":t[0].cubeSize===it,children:[N.jsxs(`h2`,{children:[A(e),` `,N.jsx(w,{children:nt(e)})]}),N.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return N.jsxs(`li`,{children:[N.jsx(ti,{sheetCase:e}),N.jsxs(`div`,{children:[N.jsxs(`p`,{children:[c.cases[t],` `,N.jsx(w,{children:ne(t)})]}),N.jsx(M,{children:`\`${n}\``})]})]},t)})})]}),L={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ri={L:1.25,R:1.25,D:1.35},ii=Math.PI-.35,ai=3*Math.PI/4,oi=(e,t)=>e===`B`?ii:t===`F`?ri[e]:ai,si={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ci={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},li=(e,t)=>[0,1,2].find(n=>L[e][n]===0&&L[t][n]===0),ui=(e,t,n)=>t.filter(t=>t!==ci[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),R=34*Math.PI/180,z=28*Math.PI/180,B=1.5,V=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(z)-t*Math.cos(z)],H=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>L[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,V(s,r)})},di=e=>[-1.15,1.15].map(t=>V([B-B/e,t,B],R)),ea=e=>V(L[e].map(e=>e*B),R),ta=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+L[n][t],0)),na=(e,t,n)=>Object.entries(g(E(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ta(Object.values(r)),a=n===3?1:B/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),U=`-`,ra=(t,n,r)=>{let{PLACES:a,turnColours:o}=e(r),s=o(a.map(({piece:e,face:t})=>n(i(e),t)?t:U).join(``),t),c=[...new Set(a.map(({position:e})=>e[0]))];c.sort((e,t)=>e-t);let l=2*B/r;return a.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:s[e]===U?null:s[e],centre:n.map(e=>(c.indexOf(e)+.5)*l-B)}))},W=({face:e,centre:t})=>t.map((t,n)=>L[e][n]===0?t:L[e][n]*B),G=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ia=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},aa=(e,t)=>{let n=G(e),r=ia(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},oa=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),sa=(e,t,n)=>{let r=G(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>oa(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ca=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*B/i,c=W({face:t,centre:r}),l=e=>B-c.reduce((t,n,r)=>t+n*L[e][r],0),u=ui(t,o,l),d=l(u),f=oi(t,u),p=(e,n)=>V(c.map((r,i)=>{let[a,o]=[L[t][i],L[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===li(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},la=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-R:R,o=si[n?`left`:`right`],s=new Map(t.map(rt)),c=(r>3?ra:na)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:sa(aa(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>ca(e,r,a,o)),sides:o.map(e=>({key:e,points:H(e,L[e].map(e=>e*B),B,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=W({face:e,centre:t});return{...n,face:e,points:H(e,i,1.29/r,a),centre:V(i,a)}})}},K=`#16202c`,q=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ua=({turn:e,size:t})=>{let n=di(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return N.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[N.jsx(`path`,{d:c,stroke:K,strokeWidth:.42}),N.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},da=[`U`,`F`,`R`],eo={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},to=({letter:e,x:t,y:n,isOutside:r})=>N.jsxs(N.Fragment,{children:[r&&N.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:K,strokeWidth:.07}),N.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:K,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),no=({page:e,size:t})=>N.jsxs(`g`,{"data-page":e.face,children:[N.jsx(`polygon`,{points:q(e.points),fill:O.line,stroke:O.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>N.jsx(`polygon`,{points:q(n),fill:s[t]??O.hidden,stroke:t?K:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>N.jsx(C,{letter:n,x:r,y:i,size:2.1/t},e))]}),ro=[-2.36,-2.36,2.36,2.36],io=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ro.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:c})=>{let{sides:l,stickers:u,pages:d}=la(e,t,{isLeft:n,size:r,open:a}),f=io(d);return N.jsxs(`svg`,{viewBox:c?`-3.25 -2.5 6.2 5.6`:f.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>N.jsx(no,{page:e,size:r},e.key)),l.map(({key:e,points:t})=>N.jsx(`polygon`,{points:q(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:t,points:n})=>N.jsx(`polygon`,{"data-sticker":t??`hidden`,points:q(n),fill:s[t]??`#5b616b`},e)),!c&&u.map(({key:e,letter:t,centre:[n,i]})=>N.jsx(C,{letter:t,x:n,y:i,size:2.1/r},e)),c&&da.map(e=>{let[t,n]=ea(e);return N.jsx(to,{letter:e,x:t,y:n},e)}),c&&Object.entries(eo).map(([e,[t,n]])=>N.jsx(to,{letter:e,x:t,y:n,isOutside:!0},e)),o&&N.jsx(ua,{turn:o,size:r})]})},ao=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=j(e);return N.jsxs(or,{children:[N.jsx(`ol`,{children:t.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:v.blind.plan[e]})},e))}),N.jsxs(`figure`,{children:[N.jsx(nn,{letterKind:e,title:r}),N.jsx(`figcaption`,{children:N.jsx(M,{children:n})})]})]})},Y=({title:e,moves:t})=>N.jsxs(nr,{children:[e,` `,N.jsx(M,{children:`\`${t}\``})]}),X=({children:e})=>N.jsx(`code`,{dir:`ltr`,children:e}),oo=({before:e,parts:t})=>N.jsxs(X,{children:[e&&N.jsxs(`span`,{children:[_(e),`: `]}),N.jsxs(`span`,{children:[`[`,t.map(_).join(`, `),`]`]})]}),so=({groups:e})=>N.jsx(X,{children:e.map((e,t)=>N.jsxs(P.Fragment,{children:[t>0&&` `,N.jsx(`span`,{children:e.includes(` `)?`(${_(e)})`:_(e)})]},t))}),co=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=S[e].steps.watch;return N.jsx(cr,{children:r.map((e,r)=>N.jsxs(`figure`,{children:[N.jsx(J,{setup:e,shown:t,open:n,size:3,label:v.cube}),N.jsx(`figcaption`,{children:N.jsx(M,{children:i[r]})})]},e))})},lo=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=v.blind.pairs;return N.jsxs(I,{"data-group":!0,children:[N.jsx(`h2`,{children:n}),N.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))}),N.jsx(`h2`,{children:i}),N.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>N.jsxs(`li`,{children:[N.jsx(`span`,{dir:`ltr`,children:N.jsx(M,{children:`{${e}} {${t}}`})}),N.jsx(oo,{...r}),N.jsx(so,{groups:n})]},e+t))}),N.jsx(`p`,{children:N.jsx(M,{children:v.openSide})}),N.jsx(co,{...t})]})},uo=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=v;return N.jsxs(I,{"data-group":!0,children:[N.jsx(`h2`,{children:t}),N.jsxs(`p`,{children:[N.jsx(M,{children:a.pairs.start(n)}),` `,N.jsx(M,{children:a.pairs.table})]}),N.jsx(sr,{children:i.map(({letters:e,...t},n)=>N.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[N.jsx(`b`,{children:e}),` `,N.jsx(oo,{...t})]},e))}),r&&N.jsx(Y,{title:a.repair,moves:r})]})},es=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=v;return N.jsxs(I,{"data-group":!0,children:[N.jsx(`h2`,{children:t}),N.jsxs(`header`,{children:[N.jsxs(`p`,{children:[N.jsx(M,{children:u.places(r,i)}),u.notes[n]&&N.jsxs(N.Fragment,{children:[` `,N.jsx(M,{children:u.notes[n]})]})]}),N.jsx(Y,{title:u.swap,moves:a})]}),N.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>N.jsxs(`li`,{children:[N.jsx(M,{children:`{${e}}`}),t?N.jsx(X,{children:_(t)}):N.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&N.jsxs(N.Fragment,{children:[N.jsxs(`p`,{children:[N.jsx(M,{children:u.own}),` `,u.trade,l.map(([e,t])=>N.jsx(lr,{children:N.jsx(M,{children:`{${e}} ⇄ {${t}}`})},e))]}),N.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>N.jsxs(`li`,{children:[N.jsx(M,{children:`{${e}}`}),N.jsx(so,{groups:t})]},e))})]}),o&&N.jsx(Y,{title:u.repair,moves:o})]})},ts=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=j(r===`mini`?`both`:r),l=le(e),u=!a||l.length>0,d=a?uo:es;return N.jsxs(N.Fragment,{children:[n===0&&N.jsxs(N.Fragment,{children:[N.jsx(ao,{letterKind:r,plan:i}),u&&N.jsxs(ir,{children:[!a&&N.jsx(`li`,{children:N.jsx(M,{children:v.blind.table})}),l.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${v.otherLetters[e]}`})},e))]}),a&&N.jsx(lo,{examples:o,pictures:s})]}),t.sections.map(e=>N.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:ns,bottom:rs}=de,is={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(ns.slice(0,6)+rs.slice(0,6))].map(ee),isWide:!0}},as=()=>N.jsxs(F,{children:[N.jsx(y,{setup:``,shown:h,isWide:!0,hasMiddle:!0}),N.jsx(`ul`,{children:v.square1.signs.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))}),Object.entries(v.square1.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(y,{setup:``,...is[e]}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),os=at`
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
`,ss=({children:e})=>N.jsx(M,{children:`\`${e}\``}),cs=({moves:e,name:n})=>N.jsxs(nr,{children:[N.jsx(ss,{children:e}),n&&N.jsx(`small`,{children:t.algorithms[n]})]}),ls=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=P.useMemo(()=>se(n),[n]);return N.jsx(y,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},us=({stage:e,sheetCase:n,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:d,way:f}=n,{size:p}=e,m=P.useMemo(()=>e.isFlat&&b(E(i),e.figureId),[e,i]);return N.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&N.jsx(k,{figure:m,kept:ut(m)}),p===`pyraminx`&&N.jsx(D,{setup:i,shown:a,hasWays:d,label:v.pyramid.picture}),p===`skewb`&&N.jsx(x,{setup:i,shown:a,way:f,label:v.skewb.picture}),p===`square1`&&N.jsx(ls,{sheetCase:n,isWide:!0,label:v.square1.picture}),!m&&![`pyraminx`,`skewb`,`square1`].includes(p)&&N.jsx(J,{setup:i,shown:a,isLeft:l,open:u,size:p,label:v.cube}),N.jsxs(`figcaption`,{children:[r,s&&N.jsxs(N.Fragment,{children:[` `,N.jsx(`b`,{children:t.algorithms[s]})]}),c&&N.jsxs(N.Fragment,{children:[` `,N.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&N.jsx(`div`,{children:N.jsx(ss,{children:o})})]})]})},ds=({goal:e,size:t})=>{let n=e.isBelow?v.goalBelow:v.goal;return N.jsxs(tr,{children:[t===`pyraminx`?N.jsx(D,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?N.jsx(x,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?N.jsx(ls,{sheetCase:e,hasCut:!1,label:n}):N.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),N.jsx(`figcaption`,{children:n})]})},ec=({stage:e,title:t})=>{let{cases:n,points:r}=v.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return N.jsxs(`section`,{"data-layout":e.layout,children:[N.jsx(ds,{goal:e.goal,size:e.size}),N.jsxs(`div`,{children:[N.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>N.jsx(cs,{moves:e,name:t},e)),N.jsx(`ul`,{children:r.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))})]}),N.jsx(rr,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>N.jsx(us,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},tc=[`U`,`D`,`F`,`B`,`R`,`L`],nc=[`U`,`F`,`R`],rc=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ic=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nc,ac=({size:e})=>N.jsxs(F,{children:[N.jsx(J,{setup:``,shown:ic(e),size:e,hasLetters:!0}),N.jsx(`ul`,{children:tc.map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${v.letters[e]}`})},e))}),Object.entries(v.moves).map(([t,n])=>N.jsxs(`figure`,{children:[N.jsx(J,{setup:``,shown:rc,size:e,turn:t}),N.jsx(`figcaption`,{children:N.jsx(M,{children:n})})]},t))]}),oc=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],sc=[`tDRF`],cc=()=>N.jsxs(F,{children:[N.jsx(D,{setup:``,shown:a,view:`front`,hasLetters:!0}),N.jsx(`ul`,{children:Object.keys(en).map(e=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${v.letters[e]}`})},e))}),Object.entries(v.pyramid.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(D,{setup:``,shown:e===`tip`?sc:oc,view:`front`,turn:e}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),Z=[`R`,`DRB`,`URB`,`DRF`],lc={corner:Z,back:Z,wheel:dt},uc=()=>N.jsxs(F,{children:[N.jsx(x,{setup:``,shown:dt,hasLetters:!0}),N.jsx(`ul`,{children:Object.entries(v.skewb.letters).map(([e,t])=>N.jsx(`li`,{children:N.jsx(M,{children:`\`${e}\` ${t}`})},e))}),Object.entries(v.skewb.moves).map(([e,t])=>N.jsxs(`figure`,{children:[N.jsx(x,{setup:``,shown:lc[e],turn:e}),N.jsx(`figcaption`,{children:N.jsx(M,{children:t})})]},e))]}),dc={[m]:cc,[d]:uc,[it]:as},el=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=v,s={pyraminx:{sides:Object.keys(en),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]}}[e.puzzle]??{sides:tc,letters:t,moves:n};return N.jsx(ir,{children:[...s.sides.map(e=>`\`${e}\` ${s.letters[e]}`),...Object.values(s.moves),...tt(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>N.jsx(`li`,{children:N.jsx(M,{children:e})},e))})},tl=({texts:e})=>N.jsx(er,{children:e.map(e=>N.jsx(`p`,{children:N.jsx(M,{children:e})},e))}),nl=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),rl=({puzzle:e,size:t})=>{let n=dc[e]??ac;return N.jsx(n,{size:t})},il=({shown:e,page:t,index:n})=>N.jsxs(N.Fragment,{children:[n===0&&!e.isList&&!e.letters&&N.jsx(rl,{puzzle:e.puzzle,size:t.stages[0].size}),N.jsx(tl,{texts:[...v.legends[t.id],...nl(t)?[v.openSide]:[]]}),n===0&&e.letters&&N.jsx(el,{shown:e}),t.stages.map(t=>N.jsx(ec,{stage:t,title:e.isList?A(t.id):S[t.id].title},t.id))]}),al=({shown:e,page:t,index:n})=>N.jsxs(N.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&N.jsxs(N.Fragment,{children:[N.jsx(tl,{texts:v.lists[e.id]}),N.jsx(el,{shown:e})]}),t.groups.map(e=>N.jsx(ni,{group:e},e.lessonId))]}),ol=14,sl=6,cl=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:n,letterKind:r})=>r?re.blindPuzzle(u(e)):t.levels[n],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${j(n).kinds[r]}`:t??ue(e),ll=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return N.jsxs(un,{"data-is-roomy":s&&cl(t)<=ol,"data-has-few":s&&cl(t)<=sl,"data-is-dense":i||r&&!s,children:[N.jsxs(dn,{children:[N.jsx(l,{children:Q(e)}),N.jsx(w,{children:$(e)}),c&&N.jsx(`span`,{"data-on-paper":!0,children:v.tick}),t.stages&&N.jsx(`span`,{children:v.pages[t.id]}),N.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&N.jsx(al,{shown:e,page:t,index:n}),t.stages&&N.jsx(il,{shown:e,page:t,index:n}),a&&N.jsx(ts,{shown:e,page:t,index:n})]})},ul=({sheets:e,shown:t,onChoose:n})=>N.jsx(tn,{id:`sheet`,select:!0,size:`small`,label:v.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>N.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),dl=e=>{P.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},eu=({puzzle:e,onBack:t})=>{let n=ot(e),[r,i]=P.useState(()=>{let{isCoach:e,session:t}=l(),r=e?lt.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:oe.find(({key:e})=>e===o().lastStep)?.lesson;return(n.find(({level:e,levels:t=[e]})=>t.includes(r?.level))??n[0]).id}),a=n.find(({id:e})=>e===r);return dl(a.letterKind?`${Q(a)} (${$(a)})`:Q(a)),N.jsxs(cn,{children:[N.jsx(et,{styles:os}),N.jsx(on,{title:v.open,onBack:t}),N.jsxs(ln,{"aria-label":v.open,children:[n.length>1&&N.jsx(ul,{sheets:n,shown:a,onChoose:i}),N.jsx(st,{variant:`contained`,startIcon:N.jsx(sn,{}),sx:{minHeight:48},onClick:()=>window.print(),children:v.print})]}),N.jsx(`main`,{"data-theme":`light`,children:a.pages.map((e,t)=>N.jsx(ll,{shown:a,page:e,index:t},`${r} ${e.id}`))})]})};export{eu as default};