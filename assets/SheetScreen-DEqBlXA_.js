import{$a as e,$s as t,Bs as n,El as r,Gs as i,H as a,Ic as o,Ks as s,Qa as c,Qi as l,Ra as u,Rc as d,S as f,Sc as p,Ws as m,Yc as h,Yr as g,Za as ee,_i as _,_t as v,ac as te,bi as y,ci as ne,ct as re,d as b,dt as x,ec as S,eo as ie,fc as ae,fi as oe,ft as se,g as C,il as ce,jc as le,kt as ue,lt as de,mt as et,ol as w,ot as tt,po as nt,pt as rt,qs as it,rt as T,so as at,st as ot,u as st,ut as ct,v as E,vc as D,w as O,wl as lt,yi as ut,yl as dt,yo as en}from"./index-DyeaZ1FJ.js";import{t as tn}from"./TextField-a9wAN1dq.js";import{a as k,i as nn,o as A,s as rn,t as an}from"./useTrainerView-gCcuPIKX.js";import{n as j,r as on}from"./LessonText-L5mU16sD.js";import{t as sn}from"./TopBar-9TukWARu.js";var M=ee(),cn=u(M.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),N=r(lt(),1),ln=c.div`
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
`,un=c.nav`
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
`,dn=c(on)`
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
`,er=c.header`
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
`,tr=c.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,P=c.div`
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
`,nr=c.figure`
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
`,rr=c.div`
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
`,ir=c.div`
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
    ${a}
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
`,F=c.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,ar=c.section`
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
  ${a}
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
`,or=c.div`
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
`,I=c.section`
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
`,sr=c.ul`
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
`,cr=c.div`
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
`,lr=c.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ur=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,dr=(e,t)=>{let r=new Map(n(t).shown.map(m));return{size:3,stickers:Object.entries(s(e)).flatMap(([e,t])=>{let n=Object.values(t);if(!n.includes(`U`))return[];let i={column:ur(n,`L`,`R`),row:ur(n,`B`,`F`)};return Object.entries(t).map(([t,n])=>({name:e,face:n,...i,letter:r.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ei=[`topCorners`,`winterTop`],ti=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=N.useMemo(()=>{if(an(r))return null;let e=w(ce(n));return ei.includes(t)?dr(e,t):se(t)?x(e,t):null},[t,n,r]);return i?M.jsx(k,{figure:i}):M.jsx(st,{trainerCase:e})},ni=({group:{lessonId:e,cases:t}})=>M.jsxs(ar,{"data-group":!0,"data-is-wide":t[0].cubeSize===S,children:[M.jsxs(`h2`,{children:[nn(e),` `,M.jsx(T,{children:rt(e)})]}),M.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return M.jsxs(`li`,{children:[M.jsx(ti,{sheetCase:e}),M.jsxs(`div`,{children:[M.jsxs(`p`,{children:[ut.cases[t],` `,M.jsx(T,{children:re(t)})]}),M.jsx(j,{children:`\`${n}\``})]})]},t)})})]}),L={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ri={L:1.25,R:1.25,D:1.35},ii=Math.PI-.35,ai=3*Math.PI/4,oi=(e,t)=>e===`B`?ii:t===`F`?ri[e]:ai,si={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},ci={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},li=(e,t)=>[0,1,2].find(n=>L[e][n]===0&&L[t][n]===0),ui=(e,t,n)=>t.filter(t=>t!==ci[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),R=34*Math.PI/180,di=28*Math.PI/180,z=1.5,B=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(di)-t*Math.cos(di)],V=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>L[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,B(s,r)})},ea=e=>[-1.15,1.15].map(t=>B([z-z/e,t,z],R)),ta=e=>B(L[e].map(e=>e*z),R),na=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+L[n][t],0)),ra=(e,t,n)=>Object.entries(s(w(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=na(Object.values(r)),a=n===3?1:z/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),H=`-`,ia=(e,t,n)=>{let{PLACES:r,turnColours:a}=h(n),o=a(r.map(({piece:e,face:n})=>t(i(e),n)?n:H).join(``),e),s=[...new Set(r.map(({position:e})=>e[0]))];s.sort((e,t)=>e-t);let c=2*z/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:o[e]===H?null:o[e],centre:n.map(e=>(s.indexOf(e)+.5)*c-z)}))},U=({face:e,centre:t})=>t.map((t,n)=>L[e][n]===0?t:L[e][n]*z),W=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},aa=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},oa=(e,t)=>{let n=W(e),r=aa(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},sa=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ca=(e,t,n)=>{let r=W(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>sa(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},la=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*z/i,c=U({face:t,centre:r}),l=e=>z-c.reduce((t,n,r)=>t+n*L[e][r],0),u=ui(t,o,l),d=l(u),f=oi(t,u),p=(e,n)=>B(c.map((r,i)=>{let[a,o]=[L[t][i],L[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===li(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ua=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-R:R,o=si[n?`left`:`right`],s=new Map(t.map(m)),c=(r>3?ia:ra)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:ca(oa(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>la(e,r,a,o)),sides:o.map(e=>({key:e,points:V(e,L[e].map(e=>e*z),z,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=U({face:e,centre:t});return{...n,face:e,points:V(e,i,1.29/r,a),centre:B(i,a)}})}},G=`#16202c`,K=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),da=({turn:e,size:t})=>{let n=ea(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return M.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[M.jsx(`path`,{d:c,stroke:G,strokeWidth:.42}),M.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},eo=[`U`,`F`,`R`],to={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},q=({letter:e,x:t,y:n,isOutside:r})=>M.jsxs(M.Fragment,{children:[r&&M.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:G,strokeWidth:.07}),M.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:G,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),no=({page:e,size:t})=>M.jsxs(`g`,{"data-page":e.face,children:[M.jsx(`polygon`,{points:K(e.points),fill:O.line,stroke:O.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>M.jsx(`polygon`,{points:K(n),fill:f[t]??O.hidden,stroke:t?G:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>M.jsx(ue,{letter:n,x:r,y:i,size:2.1/t},e))]}),ro=[-2.36,-2.36,2.36,2.36],io=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ro.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},J=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ua(e,t,{isLeft:n,size:r,open:a}),d=io(u);return M.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>M.jsx(no,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>M.jsx(`polygon`,{points:K(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>M.jsx(`polygon`,{"data-sticker":t??`hidden`,points:K(n),fill:f[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>M.jsx(ue,{letter:t,x:n,y:i,size:2.1/r},e)),s&&eo.map(e=>{let[t,n]=ta(e);return M.jsx(q,{letter:e,x:t,y:n},e)}),s&&Object.entries(to).map(([e,[t,n]])=>M.jsx(q,{letter:e,x:t,y:n,isOutside:!0},e)),o&&M.jsx(da,{turn:o,size:r})]})},ao=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=A(e);return M.jsxs(or,{children:[M.jsx(`ol`,{children:t.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:_.blind.plan[e]})},e))}),M.jsxs(`figure`,{children:[M.jsx(rn,{letterKind:e,title:r}),M.jsx(`figcaption`,{children:M.jsx(j,{children:n})})]})]})},Y=({title:e,moves:t})=>M.jsxs(rr,{children:[e,` `,M.jsx(j,{children:`\`${t}\``})]}),X=({children:e})=>M.jsx(`code`,{dir:`ltr`,children:e}),oo=({before:e,parts:t})=>M.jsxs(X,{children:[e&&M.jsxs(`span`,{children:[v(e),`: `]}),M.jsxs(`span`,{children:[`[`,t.map(v).join(`, `),`]`]})]}),so=({groups:e})=>M.jsx(X,{children:e.map((e,t)=>M.jsxs(N.Fragment,{children:[t>0&&` `,M.jsx(`span`,{children:e.includes(` `)?`(${v(e)})`:v(e)})]},t))}),co=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=oe[e].steps.watch;return M.jsx(cr,{children:r.map((e,r)=>M.jsxs(`figure`,{children:[M.jsx(J,{setup:e,shown:t,open:n,size:3,label:_.cube}),M.jsx(`figcaption`,{children:M.jsx(j,{children:i[r]})})]},e))})},lo=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=_.blind.pairs;return M.jsxs(I,{"data-group":!0,children:[M.jsx(`h2`,{children:n}),M.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:e})},e))}),M.jsx(`h2`,{children:i}),M.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>M.jsxs(`li`,{children:[M.jsx(`span`,{dir:`ltr`,children:M.jsx(j,{children:`{${e}} {${t}}`})}),M.jsx(oo,{...r}),M.jsx(so,{groups:n})]},e+t))}),M.jsx(`p`,{children:M.jsx(j,{children:_.openSide})}),M.jsx(co,{...t})]})},uo=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=_;return M.jsxs(I,{"data-group":!0,children:[M.jsx(`h2`,{children:t}),M.jsxs(`p`,{children:[M.jsx(j,{children:a.pairs.start(n)}),` `,M.jsx(j,{children:a.pairs.table})]}),M.jsx(sr,{children:i.map(({letters:e,...t},n)=>M.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[M.jsx(`b`,{children:e}),` `,M.jsx(oo,{...t})]},e))}),r&&M.jsx(Y,{title:a.repair,moves:r})]})},es=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=_;return M.jsxs(I,{"data-group":!0,children:[M.jsx(`h2`,{children:t}),M.jsxs(`header`,{children:[M.jsxs(`p`,{children:[M.jsx(j,{children:u.places(r,i)}),u.notes[n]&&M.jsxs(M.Fragment,{children:[` `,M.jsx(j,{children:u.notes[n]})]})]}),M.jsx(Y,{title:u.swap,moves:a})]}),M.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>M.jsxs(`li`,{children:[M.jsx(j,{children:`{${e}}`}),t?M.jsx(X,{children:v(t)}):M.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&M.jsxs(M.Fragment,{children:[M.jsxs(`p`,{children:[M.jsx(j,{children:u.own}),` `,u.trade,l.map(([e,t])=>M.jsx(lr,{children:M.jsx(j,{children:`{${e}} ⇄ {${t}}`})},e))]}),M.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>M.jsxs(`li`,{children:[M.jsx(j,{children:`{${e}}`}),M.jsx(so,{groups:t})]},e))})]}),o&&M.jsx(Y,{title:u.repair,moves:o})]})},ts=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=A(r===`mini`?`both`:r),l=de(e),u=!a||l.length>0,d=a?uo:es;return M.jsxs(M.Fragment,{children:[n===0&&M.jsxs(M.Fragment,{children:[M.jsx(ao,{letterKind:r,plan:i}),u&&M.jsxs(F,{children:[!a&&M.jsx(`li`,{children:M.jsx(j,{children:_.blind.table})}),l.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:`\`${e}\` ${_.otherLetters[e]}`})},e))]}),a&&M.jsx(lo,{examples:o,pictures:s})]}),t.sections.map(e=>M.jsx(d,{section:e,title:c[e.name]},e.name))]})},{top:ns,bottom:rs}=t,is={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(ns.slice(0,6)+rs.slice(0,6))].map(te),isWide:!0}},as=()=>M.jsxs(P,{children:[M.jsx(b,{setup:``,shown:it,isWide:!0,hasMiddle:!0}),M.jsx(`ul`,{children:_.square1.signs.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:e})},e))}),Object.entries(_.square1.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(b,{setup:``,...is[e]}),M.jsx(`figcaption`,{children:M.jsx(j,{children:t})})]},e))]}),os=ie`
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
`,ss=({children:e})=>M.jsx(j,{children:`\`${e}\``}),cs=({moves:e,name:t})=>M.jsxs(rr,{children:[M.jsx(ss,{children:e}),t&&M.jsx(`small`,{children:y.algorithms[t]})]}),ls=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=N.useMemo(()=>ae(n),[n]);return M.jsx(b,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},us=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,p=N.useMemo(()=>e.isFlat&&x(w(r),e.figureId),[e,r]);return M.jsxs(`figure`,{"data-flat":e.isFlat,children:[p&&M.jsx(k,{figure:p,kept:ct(p)}),f===`pyraminx`&&M.jsx(E,{setup:r,shown:i,hasWays:u,label:_.pyramid.picture}),f===`skewb`&&M.jsx(C,{setup:r,shown:i,way:d,label:_.skewb.picture}),f===`square1`&&M.jsx(ls,{sheetCase:t,isWide:!0,label:_.square1.picture}),!p&&![`pyraminx`,`skewb`,`square1`].includes(f)&&M.jsx(J,{setup:r,shown:i,isLeft:c,open:l,size:f,label:_.cube}),M.jsxs(`figcaption`,{children:[n,o&&M.jsxs(M.Fragment,{children:[` `,M.jsx(`b`,{children:y.algorithms[o]})]}),s&&M.jsxs(M.Fragment,{children:[` `,M.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&M.jsx(`div`,{children:M.jsx(ss,{children:a})})]})]})},ds=({goal:e,size:t})=>{let n=e.isBelow?_.goalBelow:_.goal;return M.jsxs(nr,{children:[t===`pyraminx`?M.jsx(E,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?M.jsx(C,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?M.jsx(ls,{sheetCase:e,hasCut:!1,label:n}):M.jsx(J,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),M.jsx(`figcaption`,{children:n})]})},ec=({stage:e,title:t})=>{let{cases:n,points:r}=_.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return M.jsxs(`section`,{"data-layout":e.layout,children:[M.jsx(ds,{goal:e.goal,size:e.size}),M.jsxs(`div`,{children:[M.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>M.jsx(cs,{moves:e,name:t},e)),M.jsx(`ul`,{children:r.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:e})},e))})]}),M.jsx(ir,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>M.jsx(us,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},tc=[`U`,`D`,`F`,`B`,`R`,`L`],nc=[`U`,`F`,`R`],rc=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ic=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nc,ac=({size:e})=>M.jsxs(P,{children:[M.jsx(J,{setup:``,shown:ic(e),size:e,hasLetters:!0}),M.jsx(`ul`,{children:tc.map(e=>M.jsx(`li`,{children:M.jsx(j,{children:`\`${e}\` ${_.letters[e]}`})},e))}),Object.entries(_.moves).map(([t,n])=>M.jsxs(`figure`,{children:[M.jsx(J,{setup:``,shown:rc,size:e,turn:t}),M.jsx(`figcaption`,{children:M.jsx(j,{children:n})})]},t))]}),oc=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],sc=[`tDRF`],cc=()=>M.jsxs(P,{children:[M.jsx(E,{setup:``,shown:le,view:`front`,hasLetters:!0}),M.jsx(`ul`,{children:Object.keys(o).map(e=>M.jsx(`li`,{children:M.jsx(j,{children:`\`${e}\` ${_.letters[e]}`})},e))}),Object.entries(_.pyramid.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(E,{setup:``,shown:e===`tip`?sc:oc,view:`front`,turn:e}),M.jsx(`figcaption`,{children:M.jsx(j,{children:t})})]},e))]}),Z=[`R`,`DRB`,`URB`,`DRF`],lc={corner:Z,back:Z,wheel:D},uc=()=>M.jsxs(P,{children:[M.jsx(C,{setup:``,shown:D,hasLetters:!0}),M.jsx(`ul`,{children:Object.entries(_.skewb.letters).map(([e,t])=>M.jsx(`li`,{children:M.jsx(j,{children:`\`${e}\` ${t}`})},e))}),Object.entries(_.skewb.moves).map(([e,t])=>M.jsxs(`figure`,{children:[M.jsx(C,{setup:``,shown:lc[e],turn:e}),M.jsx(`figcaption`,{children:M.jsx(j,{children:t})})]},e))]}),dc={[d]:cc,[p]:uc,[S]:as},el=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:s}=_,c={pyraminx:{sides:Object.keys(o),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(s.moves),...s.signs]}}[e.puzzle]??{sides:tc,letters:t,moves:n};return M.jsx(F,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...tt(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>M.jsx(`li`,{children:M.jsx(j,{children:e})},e))})},tl=({texts:e})=>M.jsx(tr,{children:e.map(e=>M.jsx(`p`,{children:M.jsx(j,{children:e})},e))}),nl=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),rl=({puzzle:e,size:t})=>{let n=dc[e]??ac;return M.jsx(n,{size:t})},il=({shown:e,page:t,index:n})=>M.jsxs(M.Fragment,{children:[n===0&&!e.isList&&!e.letters&&M.jsx(rl,{puzzle:e.puzzle,size:t.stages[0].size}),M.jsx(tl,{texts:[..._.legends[t.id],...nl(t)?[_.openSide]:[]]}),n===0&&e.letters&&M.jsx(el,{shown:e}),t.stages.map(t=>M.jsx(ec,{stage:t,title:e.isList?nn(t.id):oe[t.id].title},t.id))]}),al=({shown:e,page:t,index:n})=>M.jsxs(M.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&M.jsxs(M.Fragment,{children:[M.jsx(tl,{texts:_.lists[e.id]}),M.jsx(el,{shown:e})]}),t.groups.map(e=>M.jsx(ni,{group:e},e.lessonId))]}),ol=14,sl=6,cl=({groups:e})=>e.flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?ne.blindPuzzle(en(e)):y.levels[t],$=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${A(n).kinds[r]}`:t??et(e),ll=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return M.jsxs(dn,{"data-is-roomy":s&&cl(t)<=ol,"data-has-few":s&&cl(t)<=sl,"data-is-dense":i||r&&!s,children:[M.jsxs(er,{children:[M.jsx(l,{children:Q(e)}),M.jsx(T,{children:$(e)}),c&&M.jsx(`span`,{"data-on-paper":!0,children:_.tick}),t.stages&&M.jsx(`span`,{children:_.pages[t.id]}),M.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&M.jsx(al,{shown:e,page:t,index:n}),t.stages&&M.jsx(il,{shown:e,page:t,index:n}),a&&M.jsx(ts,{shown:e,page:t,index:n})]})},ul=({sheets:e,shown:t,onChoose:n})=>M.jsx(tn,{id:`sheet`,select:!0,size:`small`,label:_.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>M.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),dl=e=>{N.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},eu=({puzzle:t,onBack:n})=>{let r=ot(t),[i,a]=N.useState(()=>{let{isCoach:e,session:t}=dt(),n=e?at.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:nt.find(({key:e})=>e===g().lastStep)?.lesson;return(r.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??r[0]).id}),o=r.find(({id:e})=>e===i);return dl(o.letterKind?`${Q(o)} (${$(o)})`:Q(o)),M.jsxs(ln,{children:[M.jsx(e,{styles:os}),M.jsx(sn,{title:_.open,onBack:n}),M.jsxs(un,{"aria-label":_.open,children:[r.length>1&&M.jsx(ul,{sheets:r,shown:o,onChoose:a}),M.jsx(l,{variant:`contained`,startIcon:M.jsx(cn,{}),sx:{minHeight:48},onClick:()=>window.print(),children:_.print})]}),M.jsx(`main`,{"data-theme":`light`,children:o.pages.map((e,t)=>M.jsx(ll,{shown:o,page:e,index:t},`${i} ${e.id}`))})]})};export{eu as default};