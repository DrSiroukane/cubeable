import{$c as e,Ar as t,Ci as n,Cn as r,Er as i,Fi as a,Ga as o,Gi as s,In as c,J as l,L as u,Oa as ee,Pi as te,Pr as d,Wa as f,Zc as p,_i as m,_r as ne,di as h,dn as g,f as _,fn as v,gr as y,hc as b,hn as x,jr as S,kr as C,ln as w,m as T,mn as E,pn as D,pr as O,vi as k,vr as A,wn as j,yi as M}from"./index-CA_ISUVc.js";import{t as N}from"./drawSkewbSide-Czcvx3_4.js";var P=e(p(),1),F=f(),I=o.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 44rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.5rem;
  grid-template:
    "scramble" auto
    "picture" auto
    "pad" minmax(8rem, 1fr)
    "results" auto
    "buttons" auto
    / minmax(0, 1fr);

  &[data-busy="true"] {
    visibility: hidden;
  }

  ${k} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${m} {
    max-width: 90rem;
    padding: 1.5rem 2rem;
    gap: 1.5rem 2.5rem;
    grid-template:
      "pad scramble" auto
      "pad picture" auto
      "pad results" auto
      "pad buttons" minmax(0, 1fr)
      / minmax(0, 1fr) min(27rem, 40vw);
  }

  ${u} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,L=`"Roboto Mono", Menlo, Consolas, monospace`,R=o.div`
  grid-area: scramble;
  text-align: center;

  ${u} {
    min-height: 0;
    overflow-y: auto;
  }
`,z=o.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.5rem;
  padding: 0.25rem 0.25rem 0.25rem 0.75rem;
  border-inline-start: 4px solid var(--good);
  border-radius: 0.5rem;
  background: var(--soft);
  text-align: start;

  > div {
    flex: 1;
    padding: 0.5rem 0;
  }

  .MuiButton-root {
    margin-inline-start: -0.5rem;
  }
`,B=o.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${m} {
    height: clamp(8rem, 26vh, 16rem);
  }

  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${u} {
    align-self: center;
  }
`,V=o.div`
  grid-area: pad;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  [role="timer"] {
    font-size: clamp(3.5rem, 18vmin, 8rem);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  ${m} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${l} {
    [data-keyboard] {
      display: none;
    }
  }

  &[data-phase="holding"] [role="timer"] {
    color: var(--bad);
  }

  &[data-phase="ready"] [role="timer"] {
    color: var(--good);
  }

  &[data-busy="true"] {
    border-color: transparent;

    > * {
      visibility: visible;
    }
  }
`,H=o.table`
  grid-area: results;
  position: relative;
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;

  th {
    font-weight: normal;
    opacity: 0.75;
  }

  th:has(button) {
    opacity: 1;
  }

  th,
  td {
    padding: 0.1rem 0.25rem;
    text-align: right;
  }

  tbody th {
    text-align: left;
  }

  /* It opens all the times, and the whole table can be touched. */
  button {
    position: static;
    display: inline-flex;
    align-items: center;
    font: inherit;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 0.5rem;
    }
    &:hover::after {
      background: var(--soft);
      opacity: 0.5;
    }
    &:focus-visible {
      outline: none;
    }
    &:focus-visible::after {
      outline: 3px solid var(--good);
    }
  }

  ${u} {
    font-size: 0.85rem;
  }
`,U=o.div`
  grid-area: buttons;

  /* The way out of the inspection. On the screen even where the page scrolls. */
  > [data-leave] {
    visibility: visible;
    position: fixed;
    inset-inline: 0;
    bottom: calc(1rem + env(safe-area-inset-bottom));
    margin: auto;
    width: fit-content;
  }
`,W={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},G=.15,K=1.5,q={F:[[0,0],[-K,_],[K,_]],R:[[G,0],[K+G,_],[3+G,0]],L:[[-.15,0],[-3-G,0],[-K-G,_]],D:[[0,2*_+G],[-K,_+G],[K,_+G]]},J=Object.fromEntries(Object.entries(q).map(([e,t])=>[e,T(t,.86)])),Y=2*(3+G),X=`${-Y/2} -0.05 ${Y} ${2*_+G+.1}`,Z=i.flatMap(t),re=({scramble:e,marked:t})=>{let n=P.useMemo(()=>d(b(e),c()),[e]);return F.jsx(`svg`,{viewBox:X,role:`img`,"aria-label":h.pyramid.picture,children:Z.map(e=>F.jsx(`polygon`,{points:J[S(e)][C(e)].points,fill:W[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},ie={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},ae={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},Q=3.15,oe=`-0.1 -0.1 ${4*Q+.05} ${3*Q+.05}`,{stickers:se}=N(.14),ce=O.flatMap(A),le=({scramble:e,marked:t})=>{let n=P.useMemo(()=>j(e),[e]);return F.jsx(`svg`,{viewBox:oe,role:`img`,"aria-label":h.skewb.picture,children:ce.map(e=>{let[r,i]=ae[ne(e)];return F.jsx(`polygon`,{transform:`translate(${r*Q} ${i*Q})`,points:se[y(e)].points,fill:ie[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e)})})},ue={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},de=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],et=({cubeSize:e,scramble:t,marked:n})=>{let i=P.useMemo(()=>r(e,t),[e,t]),a=3/e;return F.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":h.picture,children:i.flatMap((t,r)=>{let[i,o]=de[r];return t.map((t,s)=>F.jsx(`rect`,{x:i*1.0266666666666666+s%e*a,y:o*1.0266666666666666+Math.floor(s/e)*a,width:.9*a,height:.9*a,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:ue[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},tt=({cubeSize:e,...t})=>e===`pyraminx`?F.jsx(re,{...t}):e===`skewb`?F.jsx(le,{...t}):F.jsx(et,{cubeSize:e,...t}),$=o.div`
  grid-area: cube;
  min-height: 0;
  overflow-y: auto;

  > div {
    box-sizing: border-box;
    max-width: 44rem;
    margin: 0 auto;
    padding: 0.5rem 1rem 6rem;
    display: grid;
    gap: 1.25rem;
    grid-template:
      "summary" auto
      "list" auto
      / minmax(0, 1fr);
  }

  ${M} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${m} {
    > div {
      max-width: 76rem;
      padding-inline: 2rem;
      column-gap: 3rem;
      align-items: start;
      grid-template:
        "summary list" auto
        / min(24rem, 36vw) minmax(0, 1fr);
    }
  }
`,nt=o.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${m} {
    position: sticky;
    top: 1.25rem;
  }
`,rt=o.div`
  grid-area: list;
  display: grid;
  gap: 1.25rem;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
  }

  section > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 1rem;
    margin-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
    gap: 0.5rem;
  }
`,it=o.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.25rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: none;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &[data-best="true"] {
    border: 2px solid var(--good);
    font-weight: 500;
  }

  &:hover {
    background: var(--soft);
  }

  &:focus-visible {
    outline: 3px solid var(--good);
    outline-offset: 2px;
  }
`,at=o.div`
  padding: 1rem 1rem calc(1.5rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h2 {
    font-variant-numeric: tabular-nums;
  }

  form {
    display: grid;
    gap: 0.75rem;
  }

  [data-fields] {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  /* In line with the words above and below. */
  [role="group"] {
    margin-inline-start: -0.5rem;
  }

  [data-picture] {
    height: clamp(6rem, 22vh, 12rem);
  }

  svg:not(.MuiSvgIcon-root) {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${M} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,ot=o.section`
  max-width: 32rem;

  svg {
    display: block;
    width: 100%;
    margin-top: 0.25rem;
    /* A finger can move along the solves, and still scroll the page. */
    touch-action: pan-y;
  }

  text {
    font-size: 11px;
    fill: var(--text);
    opacity: 0.75;
  }

  [data-dot] {
    fill: var(--text);
    opacity: 0.3;
  }

  polyline {
    fill: none;
    stroke: var(--chart-line);
    stroke-width: 2;
    stroke-linejoin: round;
  }

  [data-record] {
    fill: var(--chart-record);
    stroke: var(--screen);
    stroke-width: 2;
  }

  /* What the signs mean, or the solve that is touched. */
  p:last-child {
    margin: 0.25rem 0 0;
    min-height: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 1rem;
    font-size: 0.875rem;
    font-variant-numeric: tabular-nums;
  }

  [data-key]::before {
    content: "";
    display: inline-block;
    vertical-align: middle;
    margin-inline-end: 0.4rem;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--text);
    opacity: 0.4;
  }
  [data-key="line"]::before {
    width: 1rem;
    height: 2px;
    border-radius: 0;
    background: var(--chart-line);
    opacity: 1;
  }
  [data-key="record"]::before {
    background: var(--chart-record);
    opacity: 1;
  }
`,st=({label:e,isOpen:t,onClose:r,children:i})=>{let o=n();return F.jsx(a,{anchor:o?`right`:`bottom`,open:t,onClose:r,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:o?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&F.jsx(at,{children:i})})},ct=[5,12],lt=({solves:e,hasOlder:t=!1,onOpen:n})=>{let r=P.useMemo(()=>[{title:h.time,last:e.length>0?v(e.at(-1)):g(null),best:g(E(e))},...ct.map(t=>({title:h.averageOf(t),last:g(D(e,t)),best:g(x(e,t))}))],[e]);return F.jsxs(H,{children:[F.jsx(`thead`,{children:F.jsxs(`tr`,{children:[F.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:n&&(e.length>0||t)?F.jsxs(te,{component:`button`,type:`button`,onClick:n,children:[e.length>0?h.times.open(e.length):h.times.title,F.jsx(ee,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):h.solves(e.length)}),F.jsx(`th`,{scope:`col`,children:h.last}),F.jsx(`th`,{scope:`col`,children:h.best})]})}),F.jsx(`tbody`,{children:r.map(({title:e,last:t,best:n})=>F.jsxs(`tr`,{children:[F.jsx(`th`,{scope:`row`,children:e}),F.jsx(`td`,{dir:`ltr`,children:t}),F.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},ut=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>F.jsx(s,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>w(e,t),children:n});return F.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,h.plusTwo),r(`DNF`,h.notSolved),F.jsx(s,{color:`error`,onClick:n,children:h.delete})]})};export{rt as a,$ as c,U as d,z as f,I as g,R as h,ot as i,tt as l,B as m,lt as n,nt as o,V as p,st as r,it as s,ut as t,L as u};