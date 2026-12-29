import{$o as e,$u as t,Dl as n,E as r,Gc as i,Hr as a,Hs as o,Jn as s,Ki as c,Kn as l,Ls as u,Ol as d,Rl as f,Ru as p,Su as m,Uc as h,Ur as g,Wi as _,Wn as v,Wr as y,Xn as ee,Yc as te,Yn as b,Zr as x,Zs as S,_ as C,cr as w,d as T,ds as E,dt as D,ft as O,ii as k,ol as A,pi as j,pt as M,qn as N,ri as P,si as F,td as I,ti as L,x as R,xs as z,y as B,zr as V,zu as H}from"./index-BCwxH-4j.js";import{o as U}from"./Timer.styles-DQvu-xXy.js";var W=I(t(),1),G=p(),K=Object.values(c(.05)).flatMap(({at:e,stickers:t})=>t.map(({place:t,points:n})=>({spot:j(t),points:n,at:e.map(e=>e.toFixed(3)).join(` `)}))),ne=({scramble:e,marked:t})=>{let n=W.useMemo(()=>O(e),[e]);return G.jsx(`svg`,{viewBox:_.join(` `),role:`img`,"aria-label":A.megaminx.picture,children:K.map(({spot:e,points:i,at:a})=>G.jsx(`polygon`,{transform:`translate(${a})`,points:i,fill:r[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.03,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},q={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},J=.15,Y=1.5,X={F:[[0,0],[-Y,B],[Y,B]],R:[[J,0],[Y+J,B],[3+J,0]],L:[[-.15,0],[-3-J,0],[-Y-J,B]],D:[[0,2*B+J],[-Y,B+J],[Y,B+J]]},Z=Object.fromEntries(Object.entries(X).map(([e,t])=>[e,R(t,.86)])),Q=2*(3+J),re=`${-Q/2} -0.05 ${Q} ${2*B+J+.1}`,ie=x.flatMap(P),ae=({scramble:e,marked:t})=>{let n=W.useMemo(()=>F(o(e),w()),[e]);return G.jsx(`svg`,{viewBox:re,role:`img`,"aria-label":A.pyramid.picture,children:ie.map(e=>G.jsx(`polygon`,{points:Z[k(e)][L(e)].points,fill:q[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},oe={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},se={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},$=3.15,ce=`-0.1 -0.1 ${4*$+.05} ${3*$+.05}`,{stickers:le}=C(.14),ue=V.flatMap(y),de=({scramble:e,marked:t})=>{let n=W.useMemo(()=>M(e),[e]);return G.jsx(`svg`,{viewBox:ce,role:`img`,"aria-label":A.skewb.picture,children:ue.map(e=>{let[r,i]=se[g(e)];return G.jsx(`polygon`,{transform:`translate(${r*$} ${i*$})`,points:le[a(e)].points,fill:oe[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e)})})},et=({scramble:e,marked:t})=>{let n=W.useMemo(()=>E(e),[e]);return G.jsx(T,{pieces:n,lit:t,label:A.square1.picture,isWide:!0,hasMiddle:!0})},tt={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},nt=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],rt=({cubeSize:e,scramble:t,marked:n})=>{let r=W.useMemo(()=>D(e,t),[e,t]),i=3/e;return G.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":A.picture,children:r.flatMap((t,r)=>{let[a,o]=nt[r];return t.map((t,s)=>G.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:tt[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},it={[u]:ae,[z]:de,[e]:et,[S]:ne},at=({cubeSize:e,...t})=>{let n=it[e];return n?G.jsx(n,{...t}):G.jsx(rt,{cubeSize:e,...t})},ot=H.div`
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

  ${i} {
    > div {
      padding: 1.5rem 1.5rem 6rem;
    }
  }

  ${h} {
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
`,st=H.div`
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

  ${h} {
    position: sticky;
    top: 1.5rem;
  }
`,ct=H.div`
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
`,lt=H.button`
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
`,ut=H.div`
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

  ${i} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,dt=H.section`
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
`,en=({label:e,isOpen:t,onClose:n,children:r})=>{let i=te();return G.jsx(d,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&G.jsx(ut,{children:r})})},tn=[5,12],nn=({solves:e,hasOlder:t=!1,onOpen:r})=>{let i=W.useMemo(()=>[{title:A.time,last:e.length>0?N(e.at(-1)):l(null),best:l(b(e))},...tn.map(t=>({title:A.averageOf(t),last:l(s(e,t)),best:l(ee(e,t))}))],[e]);return G.jsxs(U,{children:[G.jsx(`thead`,{children:G.jsxs(`tr`,{children:[G.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:r&&(e.length>0||t)?G.jsxs(n,{component:`button`,type:`button`,onClick:r,children:[e.length>0?A.times.open(e.length):A.times.title,G.jsx(m,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):A.solves(e.length)}),G.jsx(`th`,{scope:`col`,children:A.last}),G.jsx(`th`,{scope:`col`,children:A.best})]})}),G.jsx(`tbody`,{children:i.map(({title:e,last:t,best:n})=>G.jsxs(`tr`,{children:[G.jsx(`th`,{scope:`row`,children:e}),G.jsx(`td`,{dir:`ltr`,children:t}),G.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},rn=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>G.jsx(f,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>v(e,t),children:n});return G.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,A.plusTwo),r(`DNF`,A.notSolved),G.jsx(f,{color:`error`,onClick:n,children:A.delete})]})};export{ct as a,ot as c,dt as i,at as l,nn as n,st as o,en as r,lt as s,rn as t};