import{Br as e,Cn as t,Di as n,Dl as r,Er as i,Gi as a,Kc as o,Lr as s,Mn as c,Ni as l,Nr as u,Oi as d,Ra as f,Sn as p,Tc as m,Tr as h,U as g,Ur as _,Vc as v,W as y,Wi as b,Wn as ee,_ as te,_n as ne,bn as x,d as S,eo as C,hc as w,jn as T,ki as E,kl as D,rc as O,ta as k,to as A,tt as j,wr as M,x as N,xi as P,xn as F,xr as I,y as L,yn as R,zr as z}from"./index-DHNAuYDb.js";var B=D(r(),1),V=C(),H=A.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 44rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0.5rem 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.625rem;
  grid-template:
    "scramble" auto
    "picture" auto
    "pad" minmax(8.5rem, 1fr)
    "results" auto
    "buttons" auto
    / minmax(0, 1fr);

  &[data-busy="true"] {
    visibility: hidden;
  }

  /* Everything has to fit on a phone, down to the button for the next scramble. */
  ${y} {
    grid-template-rows: auto auto minmax(8rem, 1fr) auto auto;
    padding-top: 0.25rem;
    gap: 0.5rem;
  }

  ${d} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${n} {
    max-width: 90rem;
    padding: 1.5rem 2rem;
    gap: 1.25rem 2.25rem;
    grid-template:
      "pad scramble" auto
      "pad picture" auto
      "pad results" auto
      "pad buttons" minmax(0, 1fr)
      / minmax(0, 1fr) min(27.5rem, 40vw);
  }

  ${g} {
    max-width: none;
    gap: 0.375rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,U=`"Roboto Mono", Menlo, Consolas, monospace`,W=A.div`
  grid-area: scramble;
  text-align: center;
  padding: 0.625rem 0.875rem;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);

  /* The moves need the whole width there. */
  ${y} {
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  }

  ${g} {
    min-height: 0;
    padding: 0.25rem 0.5rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;

    /* The turns come first, as the text may not fit in. */
    > [role="group"] {
      order: -1;
    }
  }
`,G=A.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.625rem;
  padding: 0.375rem 0.375rem 0.375rem 0.875rem;
  border-inline-start: 4px solid var(--good);
  border-radius: var(--radius-md);
  background: var(--good-soft);
  text-align: start;

  > div {
    flex: 1;
    padding: 0.375rem 0;
  }

  .MuiButton-root {
    margin-inline-start: -0.5rem;
  }
`,K=A.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${n} {
    height: clamp(8rem, 26vh, 16rem);
  }

  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${g} {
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
`,q=A.div`
  grid-area: pad;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  text-align: center;
  background: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-card);
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);

  &:hover {
    border-color: var(--accent-border);
  }

  [role="timer"] {
    font-size: clamp(3.5rem, 18vmin, 8rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }

  ${n} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 13.5rem);
    }
  }

  ${j} {
    [data-keyboard] {
      display: none;
    }
  }

  &[data-phase="holding"] {
    background: var(--bad-soft);
    border-color: var(--bad);
  }
  &[data-phase="holding"] [role="timer"] {
    color: var(--bad);
  }

  &[data-phase="ready"] {
    background: var(--good-soft);
    border-color: var(--good);
  }
  &[data-phase="ready"] [role="timer"] {
    color: var(--good);
  }

  &[data-busy="true"] {
    background: transparent;
    border-color: transparent;
    box-shadow: none;

    > * {
      visibility: visible;
    }
  }
`,re=A.table`
  grid-area: results;
  position: relative;
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
  font-variant-numeric: tabular-nums;

  th {
    font-weight: 500;
    color: var(--text-muted);
  }

  th:has(button) {
    color: var(--accent);
  }

  th,
  td {
    padding: 0.25rem 0.375rem;
    text-align: end;
  }

  thead th {
    padding-bottom: 0.4rem;
    border-bottom: 1px solid var(--border);
    font-size: 0.875rem;
  }

  tbody th {
    text-align: start;
    color: var(--text);
  }

  tbody td {
    font-weight: 600;
  }

  /* It opens all the times, and the whole table can be touched. */
  button {
    position: static;
    display: inline-flex;
    align-items: center;
    font: inherit;
    font-weight: 600;
    text-decoration: none;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: var(--radius-lg);
      transition: background-color var(--transition-fast);
    }
    &:hover::after {
      background: var(--accent-soft);
    }
    &:focus-visible {
      outline: none;
    }
    &:focus-visible::after {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
  }

  ${y} {
    padding: 0.125rem 0.5rem;

    th,
    td {
      padding-block: 0.1rem;
    }
  }

  ${g} {
    font-size: 0.85rem;
    padding: 0.125rem 0.5rem;
  }
`,J=A.div`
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
`,Y={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},X=.15,Z=1.5,ie={F:[[0,0],[-Z,L],[Z,L]],R:[[X,0],[Z+X,L],[3+X,0]],L:[[-.15,0],[-3-X,0],[-Z-X,L]],D:[[0,2*L+X],[-Z,L+X],[Z,L+X]]},ae=Object.fromEntries(Object.entries(ie).map(([e,t])=>[e,N(t,.86)])),Q=2*(3+X),oe=`${-Q/2} -0.05 ${Q} ${2*L+X+.1}`,se=u.flatMap(z),ce=({scramble:t,marked:n})=>{let r=B.useMemo(()=>_(o(t),ee()),[t]);return V.jsx(`svg`,{viewBox:oe,role:`img`,"aria-label":P.pyramid.picture,children:se.map(t=>V.jsx(`polygon`,{points:ae[e(t)][s(t)].points,fill:Y[r[t]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!n||n.includes(t)?1:.25},t))})},le={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},ue={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},$=3.15,de=`-0.1 -0.1 ${4*$+.05} ${3*$+.05}`,{stickers:et}=te(.14),tt=I.flatMap(i),nt=({scramble:e,marked:t})=>{let n=B.useMemo(()=>c(e),[e]);return V.jsx(`svg`,{viewBox:de,role:`img`,"aria-label":P.skewb.picture,children:tt.map(e=>{let[r,i]=ue[h(e)];return V.jsx(`polygon`,{transform:`translate(${r*$} ${i*$})`,points:et[M(e)].points,fill:le[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e)})})},rt=({scramble:e,marked:t})=>{let n=B.useMemo(()=>w(e),[e]);return V.jsx(S,{pieces:n,lit:t,label:P.square1.picture,isWide:!0,hasMiddle:!0})},it={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},at=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],ot=({cubeSize:e,scramble:t,marked:n})=>{let r=B.useMemo(()=>T(e,t),[e,t]),i=3/e;return V.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":P.picture,children:r.flatMap((t,r)=>{let[a,o]=at[r];return t.map((t,s)=>V.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:it[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},st={[v]:ce,[m]:nt,[O]:rt},ct=({cubeSize:e,...t})=>{let n=st[e];return n?V.jsx(n,{...t}):V.jsx(ot,{cubeSize:e,...t})},lt=A.div`
  grid-area: cube;
  min-height: 0;
  overflow-y: auto;

  > div {
    box-sizing: border-box;
    max-width: 44rem;
    margin: 0 auto;
    padding: 1rem 1rem 6rem;
    display: grid;
    gap: 1.25rem;
    grid-template:
      "summary" auto
      "list" auto
      / minmax(0, 1fr);
  }

  ${E} {
    > div {
      padding: 1.5rem 1.5rem 6rem;
    }
  }

  ${n} {
    > div {
      max-width: 78rem;
      padding-inline: 2rem;
      column-gap: 2.25rem;
      align-items: start;
      grid-template:
        "summary list" auto
        / min(25rem, 37vw) minmax(0, 1fr);
    }
  }
`,ut=A.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.125rem;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);

  /* Inside the summary card, ResultsTable stays flush without a double border. */
  table {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${n} {
    position: sticky;
    top: 1.5rem;
  }
`,dt=A.div`
  grid-area: list;
  display: grid;
  gap: 1rem;

  section {
    padding: 1rem 1.125rem;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-card);
  }

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
  }

  section > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.25rem 1rem;
    padding-bottom: 0.625rem;
    margin-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(5.25rem, 1fr));
    gap: 0.5rem;
  }
`,en=A.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.375rem 0.25rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  color: inherit;
  font: inherit;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    transform var(--transition-fast);

  &[data-best="true"] {
    border: 1.5px solid var(--good);
    background: var(--good-soft);
    color: var(--good);
    font-weight: 700;
  }

  &:hover {
    background: var(--accent-soft);
    border-color: var(--accent-border);
    transform: translateY(-1px);
  }

  &[data-best="true"]:hover {
    background: var(--good-soft);
    border-color: var(--good);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`,tn=A.div`
  padding: 1rem 1.25rem calc(1.75rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 0.875rem;

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  h2 {
    font-variant-numeric: tabular-nums;
  }

  form {
    display: grid;
    gap: 0.875rem;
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

  ${E} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,nn=A.section`
  max-width: 32rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);

  svg {
    display: block;
    width: 100%;
    margin-top: 0.375rem;
    /* A finger can move along the solves, and still scroll the page. */
    touch-action: pan-y;
  }

  text {
    font-size: 11px;
    fill: var(--text-muted);
  }

  [data-dot] {
    fill: var(--text);
    opacity: 0.25;
  }

  polyline {
    fill: none;
    stroke: var(--chart-line);
    stroke-width: 2.25;
    stroke-linejoin: round;
    stroke-linecap: round;
  }

  [data-record] {
    fill: var(--chart-record);
    stroke: var(--surface);
    stroke-width: 2;
  }

  /* What the signs mean, or the solve that is touched. */
  p:last-of-type {
    margin: 0.375rem 0 0;
    min-height: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 1rem;
    font-size: 0.8125rem;
    color: var(--text-muted);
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
    opacity: 0.35;
  }
  [data-key="line"]::before {
    width: 1rem;
    height: 2.5px;
    border-radius: 999px;
    background: var(--chart-line);
    opacity: 1;
  }
  [data-key="record"]::before {
    background: var(--chart-record);
    opacity: 1;
  }
`,rn=({label:e,isOpen:t,onClose:n,children:r})=>{let i=l();return V.jsx(a,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&V.jsx(tn,{children:r})})},an=[5,12],on=({solves:e,hasOlder:n=!1,onOpen:r})=>{let i=B.useMemo(()=>[{title:P.time,last:e.length>0?x(e.at(-1)):R(null),best:R(p(e))},...an.map(n=>({title:P.averageOf(n),last:R(F(e,n)),best:R(t(e,n))}))],[e]);return V.jsxs(re,{children:[V.jsx(`thead`,{children:V.jsxs(`tr`,{children:[V.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:r&&(e.length>0||n)?V.jsxs(b,{component:`button`,type:`button`,onClick:r,children:[e.length>0?P.times.open(e.length):P.times.title,V.jsx(f,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):P.solves(e.length)}),V.jsx(`th`,{scope:`col`,children:P.last}),V.jsx(`th`,{scope:`col`,children:P.best})]})}),V.jsx(`tbody`,{children:i.map(({title:e,last:t,best:n})=>V.jsxs(`tr`,{children:[V.jsx(`th`,{scope:`row`,children:e}),V.jsx(`td`,{dir:`ltr`,children:t}),V.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},sn=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>V.jsx(k,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>ne(e,t),children:n});return V.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,P.plusTwo),r(`DNF`,P.notSolved),V.jsx(k,{color:`error`,onClick:n,children:P.delete})]})};export{dt as a,lt as c,J as d,G as f,H as g,W as h,nn as i,ct as l,K as m,on as n,ut as o,q as p,rn as r,en as s,sn as t,U as u};