import{Aa as e,En as t,Ii as n,Ir as r,Ka as i,Ks as a,Li as o,Mr as s,Nr as c,Or as ee,Ps as l,R as u,Rn as d,Tc as f,Ti as p,Tn as m,Y as h,_n as g,bc as _,bi as v,br as te,dn as ne,f as y,gn as b,hn as x,hr as S,jr as C,ll as w,m as T,mn as E,nc as D,pi as O,pn as k,qa as A,qi as j,sl as M,vr as N,xi as P,yi as F,yr as I}from"./index-BJWzLKfu.js";import{t as L}from"./Square1Picture-DAgDe_Li.js";import{t as R}from"./drawSkewbSide-Czcvx3_4.js";var z=w(M(),1),B=i(),V=A.div`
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

  ${v} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${F} {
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
`,H=`"Roboto Mono", Menlo, Consolas, monospace`,U=A.div`
  grid-area: scramble;
  text-align: center;

  ${u} {
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;

    /* The turns come first, as the text may not fit in. */
    > [role="group"] {
      order: -1;
    }
  }
`,W=A.div`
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
`,G=A.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${F} {
    height: clamp(8rem, 26vh, 16rem);
  }

  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${u} {
    align-self: center;

    /* Both layers of a Square-1 leave no corner free here. */
    &[data-wide="true"] {
      display: flex;
      flex-direction: column;
      height: 8.5rem;

      > svg {
        flex: 1;
        min-height: 0;
      }

      > button {
        position: static;
      }
    }
  }
`,K=A.div`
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

  ${F} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${h} {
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
`,q=A.table`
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
`,re=A.div`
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
`,J={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},Y=.15,X=1.5,ie={F:[[0,0],[-X,y],[X,y]],R:[[Y,0],[X+Y,y],[3+Y,0]],L:[[-.15,0],[-3-Y,0],[-X-Y,y]],D:[[0,2*y+Y],[-X,y+Y],[X,y+Y]]},ae=Object.fromEntries(Object.entries(ie).map(([e,t])=>[e,T(t,.86)])),Z=2*(3+Y),oe=`${-Z/2} -0.05 ${Z} ${2*y+Y+.1}`,se=ee.flatMap(s),ce=({scramble:e,marked:t})=>{let n=z.useMemo(()=>r(f(e),d()),[e]);return B.jsx(`svg`,{viewBox:oe,role:`img`,"aria-label":O.pyramid.picture,children:se.map(e=>B.jsx(`polygon`,{points:ae[c(e)][C(e)].points,fill:J[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},le={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},ue={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},Q=3.15,de=`-0.1 -0.1 ${4*Q+.05} ${3*Q+.05}`,{stickers:et}=R(.14),tt=S.flatMap(te),nt=({scramble:e,marked:n})=>{let r=z.useMemo(()=>t(e),[e]);return B.jsx(`svg`,{viewBox:de,role:`img`,"aria-label":O.skewb.picture,children:tt.map(e=>{let[t,i]=ue[I(e)];return B.jsx(`polygon`,{transform:`translate(${t*Q} ${i*Q})`,points:et[N(e)].points,fill:le[r[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!n||n.includes(e)?1:.25},e)})})},rt=({scramble:e,marked:t})=>{let n=z.useMemo(()=>a(e),[e]);return B.jsx(L,{pieces:n,lit:t,label:O.square1.picture,isWide:!0,hasMiddle:!0})},it={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},at=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],ot=({cubeSize:e,scramble:t,marked:n})=>{let r=z.useMemo(()=>m(e,t),[e,t]),i=3/e;return B.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":O.picture,children:r.flatMap((t,r)=>{let[a,o]=at[r];return t.map((t,s)=>B.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:it[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},st={[_]:ce,[D]:nt,[l]:rt},ct=({cubeSize:e,...t})=>{let n=st[e];return n?B.jsx(n,{...t}):B.jsx(ot,{cubeSize:e,...t})},$=A.div`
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

  ${P} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${F} {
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
`,lt=A.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${F} {
    position: sticky;
    top: 1.25rem;
  }
`,ut=A.div`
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
`,dt=A.button`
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
`,en=A.div`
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

  ${P} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,tn=A.section`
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
`,nn=({label:e,isOpen:t,onClose:n,children:r})=>{let i=p();return B.jsx(o,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&B.jsx(en,{children:r})})},rn=[5,12],an=({solves:t,hasOlder:r=!1,onOpen:i})=>{let a=z.useMemo(()=>[{title:O.time,last:t.length>0?E(t.at(-1)):k(null),best:k(b(t))},...rn.map(e=>({title:O.averageOf(e),last:k(x(t,e)),best:k(g(t,e))}))],[t]);return B.jsxs(q,{children:[B.jsx(`thead`,{children:B.jsxs(`tr`,{children:[B.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:i&&(t.length>0||r)?B.jsxs(n,{component:`button`,type:`button`,onClick:i,children:[t.length>0?O.times.open(t.length):O.times.title,B.jsx(e,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):O.solves(t.length)}),B.jsx(`th`,{scope:`col`,children:O.last}),B.jsx(`th`,{scope:`col`,children:O.best})]})}),B.jsx(`tbody`,{children:a.map(({title:e,last:t,best:n})=>B.jsxs(`tr`,{children:[B.jsx(`th`,{scope:`row`,children:e}),B.jsx(`td`,{dir:`ltr`,children:t}),B.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},on=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>B.jsx(j,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>ne(e,t),children:n});return B.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,O.plusTwo),r(`DNF`,O.notSolved),B.jsx(j,{color:`error`,onClick:n,children:O.delete})]})};export{ut as a,$ as c,re as d,W as f,V as g,U as h,tn as i,ct as l,G as m,an as n,lt as o,K as p,nn as r,dt as s,on as t,H as u};