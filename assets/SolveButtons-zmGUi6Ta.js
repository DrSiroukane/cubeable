import{$i as e,Ar as t,Au as n,C as r,Cn as i,Da as a,Dn as o,Do as s,Dr as c,En as l,Fc as ee,G as u,Gr as d,In as f,Ji as p,K as m,Ki as te,Kr as ne,Ln as re,Mr as ie,Nl as ae,Oo as h,Ou as g,Rn as _,Tn as v,Ur as y,Xn as b,Yr as x,_ as S,_a as C,aa as w,d as T,do as E,ea as D,ga as O,jr as k,qc as A,rl as j,rt as M,ta as N,ti as P,wl as F,wn as I,x as L,xn as R,y as z,yl as B,zi as V,zr as H}from"./index-B5oG2jhx.js";var U=n(g(),1),W=s(),G=h.div`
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
  ${m} {
    grid-template-rows: auto auto minmax(8rem, 1fr) auto auto;
    padding-top: 0.25rem;
    gap: 0.5rem;
  }

  ${D} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${e} {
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

  ${u} {
    max-width: none;
    gap: 0.375rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,K=`"Roboto Mono", Menlo, Consolas, monospace`,q=h.div`
  grid-area: scramble;
  text-align: center;
  padding: 0.625rem 0.875rem;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);

  /* The moves need the whole width there. */
  ${m} {
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  }

  ${u} {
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
`,J=h.div`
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
`,oe=h.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${e} {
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
`,se=h.div`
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

  ${e} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 13.5rem);
    }
  }

  ${M} {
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
`,ce=h.table`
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

  ${m} {
    padding: 0.125rem 0.5rem;

    th,
    td {
      padding-block: 0.1rem;
    }
  }

  ${u} {
    font-size: 0.85rem;
    padding: 0.125rem 0.5rem;
  }
`,le=h.div`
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
`,ue=Object.values(p(.05)).flatMap(({at:e,stickers:t})=>t.map(({place:t,points:n})=>({spot:P(t),points:n,at:e.map(e=>e.toFixed(3)).join(` `)}))),de=({scramble:e,marked:t})=>{let n=U.useMemo(()=>re(e),[e]);return W.jsx(`svg`,{viewBox:te.join(` `),role:`img`,"aria-label":V.megaminx.picture,children:ue.map(({spot:e,points:i,at:a})=>W.jsx(`polygon`,{transform:`translate(${a})`,points:i,fill:r[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.03,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},et={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},Y=.15,X=1.5,tt={F:[[0,0],[-X,z],[X,z]],R:[[Y,0],[X+Y,z],[3+Y,0]],L:[[-.15,0],[-3-Y,0],[-X-Y,z]],D:[[0,2*z+Y],[-X,z+Y],[X,z+Y]]},nt=Object.fromEntries(Object.entries(tt).map(([e,t])=>[e,L(t,.86)])),Z=2*(3+Y),rt=`${-Z/2} -0.05 ${Z} ${2*z+Y+.1}`,it=H.flatMap(d),at=({scramble:e,marked:t})=>{let n=U.useMemo(()=>x(F(e),b()),[e]);return W.jsx(`svg`,{viewBox:rt,role:`img`,"aria-label":V.pyramid.picture,children:it.map(e=>W.jsx(`polygon`,{points:nt[ne(e)][y(e)].points,fill:et[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},ot={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},st={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},Q=3.15,ct=`-0.1 -0.1 ${4*Q+.05} ${3*Q+.05}`,{stickers:lt}=S(.14),ut=c.flatMap(ie),dt=({scramble:e,marked:n})=>{let r=U.useMemo(()=>_(e),[e]);return W.jsx(`svg`,{viewBox:ct,role:`img`,"aria-label":V.skewb.picture,children:ut.map(e=>{let[i,a]=st[k(e)];return W.jsx(`polygon`,{transform:`translate(${i*Q} ${a*Q})`,points:lt[t(e)].points,fill:ot[r[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!n||n.includes(e)?1:.25},e)})})},en=({scramble:e,marked:t})=>{let n=U.useMemo(()=>A(e),[e]);return W.jsx(T,{pieces:n,lit:t,label:V.square1.picture,isWide:!0,hasMiddle:!0})},tn={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},nn=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],rn=({cubeSize:e,scramble:t,marked:n})=>{let r=U.useMemo(()=>f(e,t),[e,t]),i=3/e;return W.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":V.picture,children:r.flatMap((t,r)=>{let[a,o]=nn[r];return t.map((t,s)=>W.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:tn[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},$={[B]:at,[j]:dt,[ee]:en,[ae]:de},an=({cubeSize:e,...t})=>{let n=$[e];return n?W.jsx(n,{...t}):W.jsx(rn,{cubeSize:e,...t})},on=h.div`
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

  ${N} {
    > div {
      padding: 1.5rem 1.5rem 6rem;
    }
  }

  ${e} {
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
`,sn=h.div`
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

  ${e} {
    position: sticky;
    top: 1.5rem;
  }
`,cn=h.div`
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
`,ln=h.button`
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
`,un=h.div`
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

  ${N} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,dn=h.section`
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
`,er=({label:e,isOpen:t,onClose:n,children:r})=>{let i=w();return W.jsx(C,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&W.jsx(un,{children:r})})},tr=[5,12],nr=({solves:e,hasOlder:t=!1,onOpen:n})=>{let r=U.useMemo(()=>[{title:V.time,last:e.length>0?I(e.at(-1)):i(null),best:i(l(e))},...tr.map(t=>({title:V.averageOf(t),last:i(v(e,t)),best:i(o(e,t))}))],[e]);return W.jsxs(ce,{children:[W.jsx(`thead`,{children:W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:n&&(e.length>0||t)?W.jsxs(O,{component:`button`,type:`button`,onClick:n,children:[e.length>0?V.times.open(e.length):V.times.title,W.jsx(E,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):V.solves(e.length)}),W.jsx(`th`,{scope:`col`,children:V.last}),W.jsx(`th`,{scope:`col`,children:V.best})]})}),W.jsx(`tbody`,{children:r.map(({title:e,last:t,best:n})=>W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`row`,children:e}),W.jsx(`td`,{dir:`ltr`,children:t}),W.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},rr=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>W.jsx(a,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>R(e,t),children:n});return W.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,V.plusTwo),r(`DNF`,V.notSolved),W.jsx(a,{color:`error`,onClick:n,children:V.delete})]})};export{cn as a,on as c,le as d,J as f,G as g,q as h,dn as i,an as l,oe as m,nr as n,sn as o,se as p,er as r,ln as s,rr as t,K as u};