import{Dl as e,E as t,El as n,Gn as r,Hr as i,Jn as a,Kn as o,Ll as s,Lu as c,Qi as l,Qu as u,Rr as d,Ru as f,Un as p,Ur as m,Vr as h,Vs as g,Xr as ee,Yn as te,_ as ne,_c as _,cc as v,d as y,dl as b,dt as x,ed as S,ei as C,fa as w,fi as T,ft as E,hl as D,js as O,ll as k,ni as A,oi as j,pt as M,qn as N,rc as P,ri as F,sr as I,ua as L,x as R,xu as z,y as B,ys as V}from"./index-jPcMY6Rc.js";import{o as H}from"./Timer.styles-fmUUSmGw.js";var U=S(u(),1),W=c(),re=Object.values(w(.05)).flatMap(({at:e,stickers:t})=>t.map(({place:t,points:n})=>({spot:T(t),points:n,at:e.map(e=>e.toFixed(3)).join(` `)}))),G=({scramble:e,marked:n})=>{let r=U.useMemo(()=>E(e),[e]);return W.jsx(`svg`,{viewBox:L.join(` `),role:`img`,"aria-label":l.megaminx.picture,children:re.map(({spot:e,points:i,at:a})=>W.jsx(`polygon`,{transform:`translate(${a})`,points:i,fill:t[r[e]],stroke:`var(--sticker-line)`,strokeWidth:.03,strokeLinejoin:`round`,opacity:!n||n.includes(e)?1:.25},e))})},K={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},q=.15,J=1.5,Y={F:[[0,0],[-J,B],[J,B]],R:[[q,0],[J+q,B],[3+q,0]],L:[[-.15,0],[-3-q,0],[-J-q,B]],D:[[0,2*B+q],[-J,B+q],[J,B+q]]},X=Object.fromEntries(Object.entries(Y).map(([e,t])=>[e,R(t,.86)])),Z=2*(3+q),ie=`${-Z/2} -0.05 ${Z} ${2*B+q+.1}`,ae=ee.flatMap(A),oe=({scramble:e,marked:t})=>{let n=U.useMemo(()=>j(v(e),I()),[e]);return W.jsx(`svg`,{viewBox:ie,role:`img`,"aria-label":l.pyramid.picture,children:ae.map(e=>W.jsx(`polygon`,{points:X[F(e)][C(e)].points,fill:K[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},se={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},ce={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},Q=3.15,le=`-0.1 -0.1 ${4*Q+.05} ${3*Q+.05}`,{stickers:ue}=ne(.14),de=d.flatMap(m),et=({scramble:e,marked:t})=>{let n=U.useMemo(()=>M(e),[e]);return W.jsx(`svg`,{viewBox:le,role:`img`,"aria-label":l.skewb.picture,children:de.map(e=>{let[r,a]=ce[i(e)];return W.jsx(`polygon`,{transform:`translate(${r*Q} ${a*Q})`,points:ue[h(e)].points,fill:se[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e)})})},tt=({scramble:e,marked:t})=>{let n=U.useMemo(()=>O(e),[e]);return W.jsx(y,{pieces:n,lit:t,label:l.square1.picture,isWide:!0,hasMiddle:!0})},nt={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},rt=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],it=({cubeSize:e,scramble:t,marked:n})=>{let r=U.useMemo(()=>x(e,t),[e,t]),i=3/e;return W.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":l.picture,children:r.flatMap((t,r)=>{let[a,o]=rt[r];return t.map((t,s)=>W.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:nt[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},at={[P]:oe,[g]:et,[V]:tt,[_]:G},ot=({cubeSize:e,...t})=>{let n=at[e];return n?W.jsx(n,{...t}):W.jsx(it,{cubeSize:e,...t})},st=f.div`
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

  ${b} {
    > div {
      padding: 1.5rem 1.5rem 6rem;
    }
  }

  ${k} {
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
`,ct=f.div`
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

  ${k} {
    position: sticky;
    top: 1.5rem;
  }
`,$=f.div`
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
`,lt=f.button`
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
`,ut=f.div`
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

  ${b} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,dt=f.section`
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
`,en=({label:t,isOpen:n,onClose:r,children:i})=>{let a=D();return W.jsx(e,{anchor:a?`right`:`bottom`,open:n,onClose:r,slotProps:{paper:{role:`dialog`,"aria-label":t,sx:a?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:n&&W.jsx(ut,{children:i})})},tn=[5,12],nn=({solves:e,hasOlder:t=!1,onOpen:i})=>{let s=U.useMemo(()=>[{title:l.time,last:e.length>0?o(e.at(-1)):r(null),best:r(a(e))},...tn.map(t=>({title:l.averageOf(t),last:r(N(e,t)),best:r(te(e,t))}))],[e]);return W.jsxs(H,{children:[W.jsx(`thead`,{children:W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:i&&(e.length>0||t)?W.jsxs(n,{component:`button`,type:`button`,onClick:i,children:[e.length>0?l.times.open(e.length):l.times.title,W.jsx(z,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):l.solves(e.length)}),W.jsx(`th`,{scope:`col`,children:l.last}),W.jsx(`th`,{scope:`col`,children:l.best})]})}),W.jsx(`tbody`,{children:s.map(({title:e,last:t,best:n})=>W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`row`,children:e}),W.jsx(`td`,{dir:`ltr`,children:t}),W.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},rn=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>W.jsx(s,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>p(e,t),children:n});return W.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,l.plusTwo),r(`DNF`,l.notSolved),W.jsx(s,{color:`error`,onClick:n,children:l.delete})]})};export{$ as a,st as c,dt as i,ot as l,nn as n,ct as o,en as r,lt as s,rn as t};