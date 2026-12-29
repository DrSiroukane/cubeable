import{Br as e,E as t,Fl as n,Fu as r,Gn as i,Ir as a,Iu as o,Jr as s,Kn as c,Qr as l,Qu as u,Tl as d,Un as f,Vn as p,Vr as m,Wn as h,Xi as g,Xu as ee,_ as te,_s as ne,ar as _,ca as v,d as y,dt as b,ei as x,ft as S,hc as C,ii as w,ks as T,ll as E,oc as D,pl as O,pt as k,qn as A,sl as j,tc as M,ti as N,ua as P,ui as F,wl as I,x as L,y as R,yu as z,zr as B,zs as V}from"./index-Bq-e5gM-.js";import{o as H}from"./Timer.styles-D5WOqeku.js";var U=u(ee(),1),W=r(),re=Object.values(P(.05)).flatMap(({at:e,stickers:t})=>t.map(({place:t,points:n})=>({spot:F(t),points:n,at:e.map(e=>e.toFixed(3)).join(` `)}))),G=({scramble:e,marked:n})=>{let r=U.useMemo(()=>S(e),[e]);return W.jsx(`svg`,{viewBox:v.join(` `),role:`img`,"aria-label":g.megaminx.picture,children:re.map(({spot:e,points:i,at:a})=>W.jsx(`polygon`,{transform:`translate(${a})`,points:i,fill:t[r[e]],stroke:`var(--sticker-line)`,strokeWidth:.03,strokeLinejoin:`round`,opacity:!n||n.includes(e)?1:.25},e))})},K={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},q=.15,J=1.5,Y={F:[[0,0],[-J,R],[J,R]],R:[[q,0],[J+q,R],[3+q,0]],L:[[-.15,0],[-3-q,0],[-J-q,R]],D:[[0,2*R+q],[-J,R+q],[J,R+q]]},X=Object.fromEntries(Object.entries(Y).map(([e,t])=>[e,L(t,.86)])),Z=2*(3+q),ie=`${-Z/2} -0.05 ${Z} ${2*R+q+.1}`,ae=s.flatMap(x),oe=({scramble:e,marked:t})=>{let n=U.useMemo(()=>w(D(e),_()),[e]);return W.jsx(`svg`,{viewBox:ie,role:`img`,"aria-label":g.pyramid.picture,children:ae.map(e=>W.jsx(`polygon`,{points:X[N(e)][l(e)].points,fill:K[n[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!t||t.includes(e)?1:.25},e))})},se={U:`#ffff00`,D:`#ffffff`,F:`#009a00`,B:`#0050ff`,R:`#ff8c00`,L:`#e00000`},ce={U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]},Q=3.15,le=`-0.1 -0.1 ${4*Q+.05} ${3*Q+.05}`,{stickers:ue}=te(.14),de=a.flatMap(m),et=({scramble:t,marked:n})=>{let r=U.useMemo(()=>k(t),[t]);return W.jsx(`svg`,{viewBox:le,role:`img`,"aria-label":g.skewb.picture,children:de.map(t=>{let[i,a]=ce[e(t)];return W.jsx(`polygon`,{transform:`translate(${i*Q} ${a*Q})`,points:ue[B(t)].points,fill:se[r[t]],stroke:`var(--sticker-line)`,strokeWidth:.06,strokeLinejoin:`round`,opacity:!n||n.includes(t)?1:.25},t)})})},tt=({scramble:e,marked:t})=>{let n=U.useMemo(()=>T(e),[e]);return W.jsx(y,{pieces:n,lit:t,label:g.square1.picture,isWide:!0,hasMiddle:!0})},nt={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},rt=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],it=({cubeSize:e,scramble:t,marked:n})=>{let r=U.useMemo(()=>b(e,t),[e,t]),i=3/e;return W.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":g.picture,children:r.flatMap((t,r)=>{let[a,o]=rt[r];return t.map((t,s)=>W.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:nt[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},at={[M]:oe,[V]:et,[ne]:tt,[C]:G},ot=({cubeSize:e,...t})=>{let n=at[e];return n?W.jsx(n,{...t}):W.jsx(it,{cubeSize:e,...t})},st=o.div`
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

  ${j} {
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
`,ct=o.div`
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

  ${j} {
    position: sticky;
    top: 1.5rem;
  }
`,$=o.div`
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
`,lt=o.button`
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
`,ut=o.div`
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
`,dt=o.section`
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
`,en=({label:e,isOpen:t,onClose:n,children:r})=>{let i=O();return W.jsx(d,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&W.jsx(ut,{children:r})})},tn=[5,12],nn=({solves:e,hasOlder:t=!1,onOpen:n})=>{let r=U.useMemo(()=>[{title:g.time,last:e.length>0?h(e.at(-1)):f(null),best:f(c(e))},...tn.map(t=>({title:g.averageOf(t),last:f(i(e,t)),best:f(A(e,t))}))],[e]);return W.jsxs(H,{children:[W.jsx(`thead`,{children:W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:n&&(e.length>0||t)?W.jsxs(I,{component:`button`,type:`button`,onClick:n,children:[e.length>0?g.times.open(e.length):g.times.title,W.jsx(z,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):g.solves(e.length)}),W.jsx(`th`,{scope:`col`,children:g.last}),W.jsx(`th`,{scope:`col`,children:g.best})]})}),W.jsx(`tbody`,{children:r.map(({title:e,last:t,best:n})=>W.jsxs(`tr`,{children:[W.jsx(`th`,{scope:`row`,children:e}),W.jsx(`td`,{dir:`ltr`,children:t}),W.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},rn=({solve:e,label:t,onDelete:r})=>{let i=(t,r)=>W.jsx(n,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>p(e,t),children:r});return W.jsxs(`div`,{role:`group`,"aria-label":t,children:[i(`+2`,g.plusTwo),i(`DNF`,g.notSolved),W.jsx(n,{color:`error`,onClick:r,children:g.delete})]})};export{$ as a,st as c,dt as i,ot as l,nn as n,ct as o,en as r,lt as s,rn as t};