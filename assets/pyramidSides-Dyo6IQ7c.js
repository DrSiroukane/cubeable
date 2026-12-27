const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-CGddGvaJ.js","assets/index-DHNAuYDb.js","assets/index-BNE6WC4P.css","assets/bigShortest-DjpJ4SZ3.js"])))=>i.map(i=>d[i]);
import{At as e,Br as t,Di as n,Hr as r,Jr as i,Lr as a,Mr as o,Mt as s,Nr as c,Oi as l,Pr as u,U as d,Vr as f,Xn as p,Yr as m,_i as h,b as g,eo as _,kt as v,to as y,ur as b,wi as x,y as S,zr as C}from"./index-DHNAuYDb.js";var w=m(()=>new Worker(new URL(`/cubeable/assets/hugeWorker-BqUqt8vy.js`,``+import.meta.url),{type:`module`})),T=!1,E=()=>{!T&&i()&&(T=!0,w(null).catch(e=>{T=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},D=async e=>{if(i())try{return await w(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:t}=await x(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-CGddGvaJ.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return t(e)},O=y.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${n} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${d} {
    height: 20vh;
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  polygon {
    stroke: var(--line);
    stroke-width: 0.04;
    stroke-linejoin: round;
  }
  polygon[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.16;
  }
  g[data-current="true"] polygon[data-frame] {
    stroke: var(--accent);
  }
  polygon[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.2;
  }
`,k=y.div`
  grid-area: side;
  align-self: center;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.25rem;

  > div {
    grid-area: 1 / 2;
  }
  > div:only-child {
    grid-column: 1 / -1;
  }
  > button {
    grid-column: 3;
    justify-self: center;
    min-width: 0;
    flex-direction: column;
    font-size: 0.8125rem;
    line-height: 1.25;
  }
`,A=y.div`
  svg {
    display: block;
    width: min(100%, 36vh, 26rem);
    margin: 0 auto;
    touch-action: manipulation;
  }
  @media (max-height: 700px) {
    svg {
      width: min(100%, 32vh);
    }
  }
  ${n} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${d} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${n} {
      width: min(34vw, 50vh, 26rem);
    }
    ${d} {
      width: min(28vw, 46vh);
    }
  }

  /* Below the 3D puzzle and a question, where there is less room. */
  &[data-small="true"] svg {
    width: clamp(9.25rem, 21vh, 15.5rem);

    ${n} {
      width: min(100%, 40vh, 22rem);
    }
    ${d} {
      width: 34vh;
    }
  }

  polygon {
    stroke-linejoin: round;
  }
  polygon[data-body] {
    fill: #282828;
    stroke: #282828;
    stroke-width: 0.16;
  }
  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  g[role="button"] polygon {
    stroke: var(--line);
    stroke-width: 0.03;
  }
  g[data-empty="true"] polygon {
    stroke: #9aa0a8;
    stroke-width: 0.03;
    stroke-dasharray: 0.08 0.06;
  }
  g[data-wrong="true"] polygon {
    stroke: #ff3df2;
    stroke-width: 0.08;
    stroke-dasharray: none;
  }
  g[aria-pressed="true"] polygon,
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
    stroke-width: 0.07;
    stroke-dasharray: none;
  }
`,j=_(),M=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i=[],isSmall:a=!1,onChoose:o})=>{let c=e.big.draw(n);return j.jsx(A,{dir:`ltr`,"data-turns":!!e.turnSide,"data-small":a,children:j.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":h.sides[n],children:[j.jsx(`polygon`,{"data-body":!0,points:c.whole}),e.getSpots(n).map((n,a)=>{let{points:l,middle:u}=c.stickers[e.getPlace(n)],d=t[n];return j.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":h.sticker(a+1,h.colours[d]??h.noColour),"aria-pressed":n===r,"data-empty":!d,"data-wrong":i.includes(n),onClick:()=>o(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(n))},children:[j.jsx(`polygon`,{points:l,fill:s(d).background}),j.jsx(v,{letter:d,x:u[0],y:u[1],size:e.signSize})]},n)})]})})},N=y.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 30rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0.5rem 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.75rem;
  align-content: safe space-between;
  /* The camera is beside the net, as the puzzles need the whole row above it. */
  grid-template:
    "size size size" auto
    ". net camera" auto
    "words words words" auto
    "side side side" auto
    "colours colours colours" auto
    "buttons buttons buttons" auto
    / minmax(0, 1fr) auto minmax(0, 1fr);

  @media (max-height: 800px) {
    padding-top: 0.25rem;
    gap: 0.5rem;
  }
  @media (max-height: 700px) {
    gap: 0.25rem;
  }

  ${l} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${n} {
    max-width: 72rem;
    padding: 1.5rem 2rem;
    gap: 1.25rem 4rem;
    align-content: safe center;
    grid-template:
      "size camera side" auto
      "net net side" auto
      "words words side" minmax(min-content, auto)
      "words words colours" auto
      "buttons buttons buttons" auto
      / minmax(0, 2fr) auto minmax(0, 3fr);
  }

  ${d} {
    max-width: 56rem;
    gap: 0.25rem 1.5rem;
    grid-template:
      "size camera side" auto
      "net net side" auto
      "words words side" minmax(min-content, 1fr)
      "words words colours" auto
      "buttons buttons buttons" auto
      / minmax(0, 1fr) auto minmax(0, 1fr);
  }
`,P=y.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,F=y.div`
  grid-area: camera;
  align-self: center;
  justify-self: end;

  button {
    min-height: 2.75rem;
  }
`,I=y.div`
  grid-area: net;
  height: clamp(4rem, 12.5vh, 9rem);

  @media (max-height: 800px) {
    height: 11vh;
  }
  @media (max-height: 700px) {
    height: 9vh;
  }

  ${n} {
    height: clamp(8rem, 28vh, 17rem);
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  rect {
    stroke: var(--line);
    stroke-width: 0.05;
  }
  rect[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.25;
  }
  g[data-current="true"] rect[data-frame] {
    stroke: var(--accent);
  }
  rect[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.35;
  }
`,L=y.div`
  grid-area: words;
  text-align: center;
  display: flow-root;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  background: var(--surface);
  border: 1px solid var(--border);

  /* So that nothing below it jumps from side to side. Not a min-height, as a row with
     that gets too low for a long text when the screen is full. */
  &::before {
    content: "";
    float: inline-start;
    height: 3.5rem;
  }
  @media (max-height: 800px) {
    padding: 0.25rem;
  }
  @media (max-height: 700px) {
    padding: 0 0.25rem;

    &::before {
      height: 0;
    }
  }

  &[data-wrong="true"] {
    border-color: var(--bad);
    border-inline-start: 4px solid var(--bad);
    background: var(--bad-soft);
    text-align: start;
  }

  ${d} {
    padding: 0.375rem 0.625rem;

    &::before {
      height: 0;
    }
  }
`,R=`
  padding: 0;
  border: 1px solid var(--border-strong);
  border-radius: 0.55rem;
  font: inherit;
  cursor: pointer;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast);

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`,z=y.div`
  grid-area: side;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.25rem;

  > button {
    grid-column: 3;
    justify-self: center;
    min-width: 0;
    flex-direction: column;
    font-size: 0.8125rem;
    line-height: 1.25;
  }
  > div {
    grid-area: 1 / 2;
  }
`,B=y.div`
  justify-self: center;
  display: grid;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: var(--radius-lg);
  background: #1a1f28;
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-card);

  button {
    ${R}
    width: clamp(2.5rem, 8vh, 4.5rem);
    aspect-ratio: 1;
  }
  &[data-size="2"] button {
    width: clamp(3.75rem, 10vh, 6rem);
  }
  ${n} {
    button {
      width: clamp(3rem, 10.5vh, 6rem);
    }
  }
  &[data-size="4"] button {
    width: clamp(2.25rem, 6vh, 3.5rem);
  }
  &[data-size="5"] button {
    width: clamp(2rem, 5vh, 3rem);
  }
  /* Below the 3D cube and a question, where there is less room. */
  &[data-small="true"] button {
    width: clamp(2.375rem, 5.5vh, 3.125rem);

    ${n} {
      width: clamp(3rem, 9vh, 5rem);
    }
    ${d} {
      width: 7.75vh;
    }
  }
  &[data-small="true"][data-size="4"] button {
    width: clamp(1.75rem, 4vh, 2.25rem);
    border-radius: 0.4rem;

    ${n} {
      width: clamp(2.25rem, 7vh, 4rem);
    }
    ${d} {
      width: 5.5vh;
    }
  }
  &[data-small="true"][data-size="5"] button {
    width: clamp(1.4rem, 3.1vh, 1.75rem);
    border-radius: 0.35rem;

    ${n} {
      width: clamp(1.875rem, 5.5vh, 3.25rem);
    }
    ${d} {
      width: 4.2vh;
    }
  }
  button:disabled {
    cursor: default;
  }
  button[data-empty="true"] {
    border: 2px dashed #9aa0a8;
  }
  button[aria-pressed="true"] {
    outline: 3px solid #38bdf8;
    outline-offset: 1px;
    box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.25);
  }
  button[data-wrong="true"] {
    box-shadow: 0 0 0 4px #ff3df2;
  }

  ${d} {
    align-self: center;

    button,
    &[data-size="2"] button {
      width: clamp(2rem, 10vh, 4rem);
    }
    &[data-size="4"] button {
      width: clamp(1.75rem, 8vh, 3rem);
    }
    &[data-size="5"] button {
      width: clamp(1.5rem, 7vh, 2.5rem);
    }
  }
`,V=y.div`
  grid-area: colours;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;

  &[data-count="4"] {
    grid-template-columns: repeat(4, minmax(0, 1fr));

    svg {
      height: 1.75rem;
    }
    ${d} {
      svg {
        height: 1rem;
      }
    }
  }

  button {
    ${R}
    min-height: 3rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);

    &:hover:enabled {
      transform: translateY(-1px);
    }
    &:active:enabled {
      transform: translateY(1px);
    }
  }
  ${d} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,H=y.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
  border-top: 1px solid var(--border);
`,U=({stickers:t,cubeSize:n,side:r,spots:i,spot:a,wrongSpots:o=[],isSmall:c=!1,onChoose:l})=>j.jsx(B,{dir:`ltr`,role:`group`,"aria-label":h.sides[r],"data-size":n,"data-small":c,style:{gridTemplateColumns:`repeat(${n}, auto)`},children:i.map((r,i)=>j.jsx(`button`,{type:`button`,"aria-label":h.sticker(i+1,h.colours[t[r]]??h.noColour),"aria-pressed":r===a,"data-empty":!t[r],"data-wrong":o.includes(r),disabled:b(r,n),style:s(t[r]),onClick:()=>l(r),children:j.jsx(e,{letter:t[r]})},r))}),W=({colours:t=p,getNumLeft:n,onPaint:r})=>j.jsx(V,{role:`group`,"aria-label":h.chooseColour,"data-count":t.length,children:t.map(t=>{let i=h.colours[t],a=n?.(t);return j.jsxs(`button`,{type:`button`,"aria-label":n?h.colourLeft(i,a):i,"data-over":a<0,style:s(t),onClick:()=>r(t),children:[j.jsx(e,{letter:t}),a]},t)})}),G={true:g(!0,.78),false:g(!1,.78)},K={true:g(!0,.8),false:g(!1,.8)},q=.35,J={sides:c,colours:o,numOfColour:9,getSpots:C,getPlace:a,getSide:t,findProblem:u,putTogether:r,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*q+.4} ${2*S+q+.4}`,places:{L:[0,0],F:[3+q,0],R:[2*(3+q),0],D:[3+q,S+q]},draw:e=>G[f(e)]},big:{box:`-0.15 -0.15 3.3 ${S+.3}`,draw:e=>K[f(e)]}};export{L as a,N as c,M as d,k as f,D as h,F as i,z as l,E as m,W as n,I as o,O as p,U as r,H as s,J as t,P as u};