const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-CcFd5GX5.js","assets/index-BOKmB5AS.js","assets/index-BNE6WC4P.css","assets/bigShortest-Db5Cz8rW.js"])))=>i.map(i=>d[i]);
import{$a as e,Br as t,Ci as n,Di as r,Ei as i,Ir as a,Jr as o,Mr as s,Nr as c,Ot as l,Rr as u,U as d,Vr as f,Yn as p,b as m,eo as h,gi as g,jr as _,jt as v,kt as y,lr as b,qr as x,y as S,zr as C}from"./index-BOKmB5AS.js";var w=o(()=>new Worker(new URL(`/cubeable/assets/hugeWorker-BqUqt8vy.js`,``+import.meta.url),{type:`module`})),T=!1,E=()=>{!T&&x()&&(T=!0,w(null).catch(e=>{T=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},D=async e=>{if(x())try{return await w(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:t}=await n(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-CcFd5GX5.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return t(e)},O=e=>({role:`button`,tabIndex:0,onClick:e,onKeyDown:t=>{[` `,`Enter`].includes(t.key)&&(t.preventDefault(),e())}}),k=h.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${i} {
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
  g[role="button"] {
    outline: none;
  }
  g[role="button"]:focus-visible polygon[data-frame] {
    stroke: #00e5ff;
  }
  polygon[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.2;
  }
`,A=h.div`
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
`,j=h.div`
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
  ${i} {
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

    ${i} {
      width: min(34vw, 50vh, 26rem);
    }
    ${d} {
      width: min(28vw, 46vh);
    }
  }

  /* Below the 3D puzzle and a question, where there is less room. */
  &[data-small="true"] svg {
    width: clamp(9.25rem, 21vh, 15.5rem);

    ${i} {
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
`,M=e(),N=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i=[],isSmall:a=!1,onChoose:o})=>{let s=e.big.draw(n);return M.jsx(j,{dir:`ltr`,"data-turns":!!e.turnSide,"data-small":a,children:M.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":g.sides[n],children:[M.jsx(`polygon`,{"data-body":!0,points:s.whole}),e.getSpots(n).map((n,a)=>{let{points:c,middle:u}=s.stickers[e.getPlace(n)],d=t[n];return M.jsxs(`g`,{"aria-label":g.sticker(a+1,g.colours[d]??g.noColour),"aria-pressed":n===r,"data-empty":!d,"data-wrong":i.includes(n),...O(()=>o(n)),children:[M.jsx(`polygon`,{points:c,fill:v(d).background}),M.jsx(l,{letter:d,x:u[0],y:u[1],size:e.signSize})]},n)})]})})},P=h.div`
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

  ${r} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${i} {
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
`,F=h.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,I=h.div`
  grid-area: camera;
  align-self: center;
  justify-self: end;

  button {
    min-height: 2.75rem;
  }
`,L=h.div`
  grid-area: net;
  height: clamp(4rem, 12.5vh, 9rem);

  @media (max-height: 800px) {
    height: 11vh;
  }
  @media (max-height: 700px) {
    height: 9vh;
  }

  ${i} {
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
  g[role="button"] {
    outline: none;
  }
  g[role="button"]:focus-visible rect[data-frame] {
    stroke: #00e5ff;
  }
  rect[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.35;
  }
`,R=h.div`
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
`,z=`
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
`,B=h.div`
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
`,V=h.div`
  justify-self: center;
  display: grid;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: var(--radius-lg);
  background: #1a1f28;
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-card);

  button {
    ${z}
    width: clamp(2.5rem, 8vh, 4.5rem);
    aspect-ratio: 1;
  }
  &[data-size="2"] button {
    width: clamp(3.75rem, 10vh, 6rem);
  }
  ${i} {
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

    ${i} {
      width: clamp(3rem, 9vh, 5rem);
    }
    ${d} {
      width: 7.75vh;
    }
  }
  &[data-small="true"][data-size="4"] button {
    width: clamp(1.75rem, 4vh, 2.25rem);
    border-radius: 0.4rem;

    ${i} {
      width: clamp(2.25rem, 7vh, 4rem);
    }
    ${d} {
      width: 5.5vh;
    }
  }
  &[data-small="true"][data-size="5"] button {
    width: clamp(1.4rem, 3.1vh, 1.75rem);
    border-radius: 0.35rem;

    ${i} {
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
`,H=h.div`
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
    ${z}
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
`,U=h.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
  border-top: 1px solid var(--border);
`,W=({stickers:e,cubeSize:t,side:n,spots:r,spot:i,wrongSpots:a=[],isSmall:o=!1,onChoose:s})=>M.jsx(V,{dir:`ltr`,role:`group`,"aria-label":g.sides[n],"data-size":t,"data-small":o,style:{gridTemplateColumns:`repeat(${t}, auto)`},children:r.map((n,r)=>M.jsx(`button`,{type:`button`,"aria-label":g.sticker(r+1,g.colours[e[n]]??g.noColour),"aria-pressed":n===i,"data-empty":!e[n],"data-wrong":a.includes(n),disabled:b(n,t),style:v(e[n]),onClick:()=>s(n),children:M.jsx(y,{letter:e[n]})},n))}),G=({colours:e=p,getNumLeft:t,onPaint:n})=>M.jsx(H,{role:`group`,"aria-label":g.chooseColour,"data-count":e.length,children:e.map(e=>{let r=g.colours[e],i=t?.(e);return M.jsxs(`button`,{type:`button`,"aria-label":t?g.colourLeft(r,i):r,"data-over":i<0,style:v(e),onClick:()=>n(e),children:[M.jsx(y,{letter:e}),i]},e)})}),K={true:m(!0,.78),false:m(!1,.78)},q={true:m(!0,.8),false:m(!1,.8)},J=.35,Y={sides:s,colours:_,numOfColour:9,getSpots:u,getPlace:a,getSide:C,findProblem:c,putTogether:f,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*S+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,S+J]},draw:e=>K[t(e)]},big:{box:`-0.15 -0.15 3.3 ${S+.3}`,draw:e=>q[t(e)]}};export{R as a,P as c,N as d,A as f,D as g,E as h,I as i,B as l,O as m,G as n,L as o,k as p,W as r,U as s,Y as t,F as u};