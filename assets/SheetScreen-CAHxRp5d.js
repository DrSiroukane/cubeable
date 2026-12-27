import{$a as e,Bc as t,Ec as n,Fs as r,H as i,Hs as a,Ms as o,Ns as s,Oc as c,Os as l,Ps as u,Qa as d,Qi as f,Ra as p,S as m,Vs as h,Yc as g,Yr as ee,Za as te,Zc as _,_i as v,_l as ne,_t as y,bi as b,ci as re,ct as ie,d as x,dc as ae,dt as oe,ec as se,eo as ce,fi as le,ft as ue,g as S,hl as de,kt as C,lt as et,mt as tt,ot as nt,po as rt,pt as it,qs as at,rt as w,sc as ot,so as st,st as ct,u as lt,ul as ut,ut as dt,v as T,vo as en,w as E,xc as tn,yi as nn}from"./index-CA5e87vk.js";import{t as rn}from"./TextField-qNjCmbdv.js";import{a as D,i as O,o as k,s as an,t as on}from"./useTrainerView-Dcqdah9T.js";import{n as A,r as sn}from"./LessonText-DRfLOM-T.js";import{t as cn}from"./TopBar-3Zv6mw-5.js";var j=te(),ln=p(j.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),M=ne(de(),1),un=d.div`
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
`,dn=d.nav`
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
`,er=d(sn)`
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
`,tr=d.header`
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
`,nr=d.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,N=d.div`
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
`,rr=d.figure`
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
`,P=d.div`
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
`,ir=d.div`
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
`,F=d.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ar=d.section`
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
`,or=d.div`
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
`,I=d.section`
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
`,sr=d.ul`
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
`,cr=d.div`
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
`,lr=d.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ur=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,dr=(e,t)=>{let n=new Map(l(t).shown.map(o));return{size:3,stickers:Object.entries(u(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:ur(r,`L`,`R`),row:ur(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ei=[`topCorners`,`winterTop`],ti=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=M.useMemo(()=>{if(on(r))return null;let e=_(g(n));return ei.includes(t)?dr(e,t):ue(t)?oe(e,t):null},[t,n,r]);return i?j.jsx(D,{figure:i}):j.jsx(lt,{trainerCase:e})},ni=({group:{lessonId:e,cases:t}})=>j.jsxs(ar,{"data-group":!0,"data-is-wide":t[0].cubeSize===a,children:[j.jsxs(`h2`,{children:[O(e),` `,j.jsx(w,{children:it(e)})]}),j.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return j.jsxs(`li`,{children:[j.jsx(ti,{sheetCase:e}),j.jsxs(`div`,{children:[j.jsxs(`p`,{children:[nn.cases[t],` `,j.jsx(w,{children:ie(t)})]}),j.jsx(A,{children:`\`${n}\``})]})]},t)})})]}),L={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ri={L:1.25,R:1.25,D:1.35},ii=Math.PI-.35,ai=3*Math.PI/4,oi=(e,t)=>e===`B`?ii:t===`F`?ri[e]:ai,si={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ci={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},li=(e,t)=>[0,1,2].find(n=>L[e][n]===0&&L[t][n]===0),ui=(e,t,n)=>t.filter(t=>t!==ci[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),R=34*Math.PI/180,di=28*Math.PI/180,z=1.5,B=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(di)-t*Math.cos(di)],V=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>L[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,B(s,r)})},ea=e=>[-1.15,1.15].map(t=>B([z-z/e,t,z],R)),ta=e=>B(L[e].map(e=>e*z),R),na=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+L[n][t],0)),ra=(e,t,n)=>Object.entries(u(_(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=na(Object.values(r)),a=n===3?1:z/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),H=`-`,ia=(e,n,r)=>{let{PLACES:i,turnColours:a}=t(r),o=a(i.map(({piece:e,face:t})=>n(s(e),t)?t:H).join(``),e),c=[...new Set(i.map(({position:e})=>e[0]))];c.sort((e,t)=>e-t);let l=2*z/r;return i.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:o[e]===H?null:o[e],centre:n.map(e=>(c.indexOf(e)+.5)*l-z)}))},U=({face:e,centre:t})=>t.map((t,n)=>L[e][n]===0?t:L[e][n]*z),W=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},aa=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},oa=(e,t)=>{let n=W(e),r=aa(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},sa=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ca=(e,t,n)=>{let r=W(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>sa(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},la=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*z/i,c=U({face:t,centre:r}),l=e=>z-c.reduce((t,n,r)=>t+n*L[e][r],0),u=ui(t,o,l),d=l(u),f=oi(t,u),p=(e,n)=>B(c.map((r,i)=>{let[a,o]=[L[t][i],L[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===li(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ua=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-R:R,s=si[n?`left`:`right`],c=new Map(t.map(o)),l=(r>3?ia:ra)(e,(e,t)=>!!c.get(e)?.includes(t),r);return{pages:ca(oa(l,s).filter(({face:e})=>i.includes(e)&&!s.includes(e)),l,s).map(e=>la(e,r,a,s)),sides:s.map(e=>({key:e,points:V(e,L[e].map(e=>e*z),z,a)})),stickers:l.filter(({face:e})=>s.includes(e)).map(({face:e,centre:t,...n})=>{let i=U({face:e,centre:t});return{...n,face:e,points:V(e,i,1.29/r,a),centre:B(i,a)}})}},G=`#16202c`,K=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),da=({turn:e,size:t})=>{let n=ea(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return j.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[j.jsx(`path`,{d:c,stroke:G,strokeWidth:.42}),j.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},eo=[`U`,`F`,`R`],to={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},q=({letter:e,x:t,y:n,isOutside:r})=>j.jsxs(j.Fragment,{children:[r&&j.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:G,strokeWidth:.07}),j.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:G,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),no=({page:e,size:t})=>j.jsxs(`g`,{"data-page":e.face,children:[j.jsx(`polygon`,{points:K(e.points),fill:E.line,stroke:E.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>j.jsx(`polygon`,{points:K(n),fill:m[t]??E.hidden,stroke:t?G:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>j.jsx(C,{letter:n,x:r,y:i,size:2.1/t},e))]}),ro=[-2.36,-2.36,2.36,2.36],io=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ro.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ua(e,t,{isLeft:n,size:r,open:a}),d=io(u);return j.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>j.jsx(no,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>j.jsx(`polygon`,{points:K(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>j.jsx(`polygon`,{"data-sticker":t??`hidden`,points:K(n),fill:m[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>j.jsx(C,{letter:t,x:n,y:i,size:2.1/r},e)),s&&eo.map(e=>{let[t,n]=ta(e);return j.jsx(q,{letter:e,x:t,y:n},e)}),s&&Object.entries(to).map(([e,[t,n]])=>j.jsx(q,{letter:e,x:t,y:n,isOutside:!0},e)),o&&j.jsx(da,{turn:o,size:r})]})},ao=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=k(e);return j.jsxs(or,{children:[j.jsx(`ol`,{children:t.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:v.blind.plan[e]})},e))}),j.jsxs(`figure`,{children:[j.jsx(an,{letterKind:e,title:r}),j.jsx(`figcaption`,{children:j.jsx(A,{children:n})})]})]})},Y=({title:e,moves:t})=>j.jsxs(P,{children:[e,` `,j.jsx(A,{children:`\`${t}\``})]}),X=({children:e})=>j.jsx(`code`,{dir:`ltr`,children:e}),oo=({before:e,parts:t})=>j.jsxs(X,{children:[e&&j.jsxs(`span`,{children:[y(e),`: `]}),j.jsxs(`span`,{children:[`[`,t.map(y).join(`, `),`]`]})]}),so=({groups:e})=>j.jsx(X,{children:e.map((e,t)=>j.jsxs(M.Fragment,{children:[t>0&&` `,j.jsx(`span`,{children:e.includes(` `)?`(${y(e)})`:y(e)})]},t))}),co=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=le[e].steps.watch;return j.jsx(cr,{children:r.map((e,r)=>j.jsxs(`figure`,{children:[j.jsx(J,{setup:e,shown:t,open:n,size:3,label:v.cube}),j.jsx(`figcaption`,{children:j.jsx(A,{children:i[r]})})]},e))})},lo=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=v.blind.pairs;return j.jsxs(I,{"data-group":!0,children:[j.jsx(`h2`,{children:n}),j.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:e})},e))}),j.jsx(`h2`,{children:i}),j.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>j.jsxs(`li`,{children:[j.jsx(`span`,{dir:`ltr`,children:j.jsx(A,{children:`{${e}} {${t}}`})}),j.jsx(oo,{...r}),j.jsx(so,{groups:n})]},e+t))}),j.jsx(`p`,{children:j.jsx(A,{children:v.openSide})}),j.jsx(co,{...t})]})},uo=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=v;return j.jsxs(I,{"data-group":!0,children:[j.jsx(`h2`,{children:t}),j.jsxs(`p`,{children:[j.jsx(A,{children:a.pairs.start(n)}),` `,j.jsx(A,{children:a.pairs.table})]}),j.jsx(sr,{children:i.map(({letters:e,...t},n)=>j.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[j.jsx(`b`,{children:e}),` `,j.jsx(oo,{...t})]},e))}),r&&j.jsx(Y,{title:a.repair,moves:r})]})},es=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=v;return j.jsxs(I,{"data-group":!0,children:[j.jsx(`h2`,{children:t}),j.jsxs(`header`,{children:[j.jsxs(`p`,{children:[j.jsx(A,{children:u.places(r,i)}),u.notes[n]&&j.jsxs(j.Fragment,{children:[` `,j.jsx(A,{children:u.notes[n]})]})]}),j.jsx(Y,{title:u.swap,moves:a})]}),j.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>j.jsxs(`li`,{children:[j.jsx(A,{children:`{${e}}`}),t?j.jsx(X,{children:y(t)}):j.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&j.jsxs(j.Fragment,{children:[j.jsxs(`p`,{children:[j.jsx(A,{children:u.own}),` `,u.trade,l.map(([e,t])=>j.jsx(lr,{children:j.jsx(A,{children:`{${e}} ⇄ {${t}}`})},e))]}),j.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>j.jsxs(`li`,{children:[j.jsx(A,{children:`{${e}}`}),j.jsx(so,{groups:t})]},e))})]}),o&&j.jsx(Y,{title:u.repair,moves:o})]})},ts=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=k(r===`mini`?`both`:r),l=et(e),u=!a||l.length>0,d=a?uo:es;return j.jsxs(j.Fragment,{children:[n===0&&j.jsxs(j.Fragment,{children:[j.jsx(ao,{letterKind:r,plan:i}),u&&j.jsxs(F,{children:[!a&&j.jsx(`li`,{children:j.jsx(A,{children:v.blind.table})}),l.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:`\`${e}\` ${v.otherLetters[e]}`})},e))]}),a&&j.jsx(lo,{examples:o,pictures:s})]}),t.sections.map(e=>j.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:ns,bottom:rs}=h,is={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(ns.slice(0,6)+rs.slice(0,6))].map(at),isWide:!0}},as=()=>j.jsxs(N,{children:[j.jsx(x,{setup:``,shown:r,isWide:!0,hasMiddle:!0}),j.jsx(`ul`,{children:v.square1.signs.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:e})},e))}),Object.entries(v.square1.moves).map(([e,t])=>j.jsxs(`figure`,{children:[j.jsx(x,{setup:``,...is[e]}),j.jsx(`figcaption`,{children:j.jsx(A,{children:t})})]},e))]}),os=ce`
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
`,ss=({children:e})=>j.jsx(A,{children:`\`${e}\``}),cs=({moves:e,name:t})=>j.jsxs(P,{children:[j.jsx(ss,{children:e}),t&&j.jsx(`small`,{children:b.algorithms[t]})]}),ls=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=M.useMemo(()=>se(n),[n]);return j.jsx(x,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},us=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,p=M.useMemo(()=>e.isFlat&&oe(_(r),e.figureId),[e,r]);return j.jsxs(`figure`,{"data-flat":e.isFlat,children:[p&&j.jsx(D,{figure:p,kept:dt(p)}),f===`pyraminx`&&j.jsx(T,{setup:r,shown:i,hasWays:u,label:v.pyramid.picture}),f===`skewb`&&j.jsx(S,{setup:r,shown:i,way:d,label:v.skewb.picture}),f===`square1`&&j.jsx(ls,{sheetCase:t,isWide:!0,label:v.square1.picture}),!p&&![`pyraminx`,`skewb`,`square1`].includes(f)&&j.jsx(J,{setup:r,shown:i,isLeft:c,open:l,size:f,label:v.cube}),j.jsxs(`figcaption`,{children:[n,o&&j.jsxs(j.Fragment,{children:[` `,j.jsx(`b`,{children:b.algorithms[o]})]}),s&&j.jsxs(j.Fragment,{children:[` `,j.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&j.jsx(`div`,{children:j.jsx(ss,{children:a})})]})]})},ds=({goal:e,size:t})=>{let n=e.isBelow?v.goalBelow:v.goal;return j.jsxs(rr,{children:[t===`pyraminx`?j.jsx(T,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?j.jsx(S,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?j.jsx(ls,{sheetCase:e,hasCut:!1,label:n}):j.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),j.jsx(`figcaption`,{children:n})]})},ec=({stage:e,title:t})=>{let{cases:n,points:r}=v.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return j.jsxs(`section`,{"data-layout":e.layout,children:[j.jsx(ds,{goal:e.goal,size:e.size}),j.jsxs(`div`,{children:[j.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>j.jsx(cs,{moves:e,name:t},e)),j.jsx(`ul`,{children:r.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:e})},e))})]}),j.jsx(ir,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>j.jsx(us,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},tc=[`U`,`D`,`F`,`B`,`R`,`L`],nc=[`U`,`F`,`R`],rc=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ic=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nc,ac=({size:e})=>j.jsxs(N,{children:[j.jsx(J,{setup:``,shown:ic(e),size:e,hasLetters:!0}),j.jsx(`ul`,{children:tc.map(e=>j.jsx(`li`,{children:j.jsx(A,{children:`\`${e}\` ${v.letters[e]}`})},e))}),Object.entries(v.moves).map(([t,n])=>j.jsxs(`figure`,{children:[j.jsx(J,{setup:``,shown:rc,size:e,turn:t}),j.jsx(`figcaption`,{children:j.jsx(A,{children:n})})]},t))]}),oc=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],sc=[`tDRF`],cc=()=>j.jsxs(N,{children:[j.jsx(T,{setup:``,shown:tn,view:`front`,hasLetters:!0}),j.jsx(`ul`,{children:Object.keys(n).map(e=>j.jsx(`li`,{children:j.jsx(A,{children:`\`${e}\` ${v.letters[e]}`})},e))}),Object.entries(v.pyramid.moves).map(([e,t])=>j.jsxs(`figure`,{children:[j.jsx(T,{setup:``,shown:e===`tip`?sc:oc,view:`front`,turn:e}),j.jsx(`figcaption`,{children:j.jsx(A,{children:t})})]},e))]}),Z=[`R`,`DRB`,`URB`,`DRF`],lc={corner:Z,back:Z,wheel:ot},uc=()=>j.jsxs(N,{children:[j.jsx(S,{setup:``,shown:ot,hasLetters:!0}),j.jsx(`ul`,{children:Object.entries(v.skewb.letters).map(([e,t])=>j.jsx(`li`,{children:j.jsx(A,{children:`\`${e}\` ${t}`})},e))}),Object.entries(v.skewb.moves).map(([e,t])=>j.jsxs(`figure`,{children:[j.jsx(S,{setup:``,shown:lc[e],turn:e}),j.jsx(`figcaption`,{children:j.jsx(A,{children:t})})]},e))]}),dc={[c]:cc,[ae]:uc,[a]:as},el=({shown:e})=>{let{letters:t,moves:r,otherLetters:i,pyramid:a,skewb:o,square1:s}=v,c={pyraminx:{sides:Object.keys(n),letters:t,moves:a.moves},skewb:{sides:Object.keys(o.allLetters),letters:o.allLetters,moves:o.allMoves},square1:{sides:[],moves:[...Object.values(s.moves),...s.signs]}}[e.puzzle]??{sides:tc,letters:t,moves:r};return j.jsx(F,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...nt(e).map(e=>`\`${e}\` ${i[e]}`)].map(e=>j.jsx(`li`,{children:j.jsx(A,{children:e})},e))})},tl=({texts:e})=>j.jsx(nr,{children:e.map(e=>j.jsx(`p`,{children:j.jsx(A,{children:e})},e))}),nl=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),rl=({puzzle:e,size:t})=>{let n=dc[e]??ac;return j.jsx(n,{size:t})},il=({shown:e,page:t,index:n})=>j.jsxs(j.Fragment,{children:[n===0&&!e.isList&&!e.letters&&j.jsx(rl,{puzzle:e.puzzle,size:t.stages[0].size}),j.jsx(tl,{texts:[...v.legends[t.id],...nl(t)?[v.openSide]:[]]}),n===0&&e.letters&&j.jsx(el,{shown:e}),t.stages.map(t=>j.jsx(ec,{stage:t,title:e.isList?O(t.id):le[t.id].title},t.id))]}),al=({shown:e,page:t,index:n})=>j.jsxs(j.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&j.jsxs(j.Fragment,{children:[j.jsx(tl,{texts:v.lists[e.id]}),j.jsx(el,{shown:e})]}),t.groups.map(e=>j.jsx(ni,{group:e},e.lessonId))]}),ol=14,sl=6,cl=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?re.blindPuzzle(en(e)):b.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${k(n).kinds[r]}`:t??tt(e),ll=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return j.jsxs(er,{"data-is-roomy":s&&cl(t)<=ol,"data-has-few":s&&cl(t)<=sl,"data-is-dense":i||r&&!s,children:[j.jsxs(tr,{children:[j.jsx(l,{children:Q(e)}),j.jsx(w,{children:$(e)}),c&&j.jsx(`span`,{"data-on-paper":!0,children:v.tick}),t.stages&&j.jsx(`span`,{children:v.pages[t.id]}),j.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&j.jsx(al,{shown:e,page:t,index:n}),t.stages&&j.jsx(il,{shown:e,page:t,index:n}),a&&j.jsx(ts,{shown:e,page:t,index:n})]})},ul=({sheets:e,shown:t,onChoose:n})=>j.jsx(rn,{id:`sheet`,select:!0,size:`small`,label:v.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>j.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),dl=e=>{M.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},eu=({puzzle:t,onBack:n})=>{let r=ct(t),[i,a]=M.useState(()=>{let{isCoach:e,session:t}=ut(),n=e?st.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:rt.find(({key:e})=>e===ee().lastStep)?.lesson;return(r.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??r[0]).id}),o=r.find(({id:e})=>e===i);return dl(o.letterKind?`${Q(o)} (${$(o)})`:Q(o)),j.jsxs(un,{children:[j.jsx(e,{styles:os}),j.jsx(cn,{title:v.open,onBack:n}),j.jsxs(dn,{"aria-label":v.open,children:[r.length>1&&j.jsx(ul,{sheets:r,shown:o,onChoose:a}),j.jsx(f,{variant:`contained`,startIcon:j.jsx(ln,{}),sx:{minHeight:48},onClick:()=>window.print(),children:v.print})]}),j.jsx(`main`,{"data-theme":`light`,children:o.pages.map((e,t)=>j.jsx(ll,{shown:o,page:e,index:t},`${i} ${e.id}`))})]})};export{eu as default};