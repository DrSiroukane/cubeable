const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-BzumPmoM.js","assets/index-kM5jbuma.js","assets/index-Brko6WhX.css","assets/bigShortest-DOT6iYmu.js"])))=>i.map(i=>d[i]);
import{Br as e,G as t,Gc as n,Gr as r,It as i,Jr as a,Kr as o,Li as s,Nt as c,Pt as l,Rr as u,Ur as d,Wc as f,Wi as p,b as m,fi as h,gr as g,nr as _,pi as v,qr as y,vu as b,y as x,yu as S,zr as C}from"./index-kM5jbuma.js";var w=v(()=>new Worker(new URL(`/cubeable/assets/hugeWorker-D9zk0JmP.js`,``+import.meta.url),{type:`module`})),T=!1,E=()=>{!T&&h()&&(T=!0,w(null).catch(e=>{T=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},D=async e=>{if(h())try{return await w(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:t}=await p(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-BzumPmoM.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return t(e)},O=e=>({role:`button`,tabIndex:0,onClick:e,onKeyDown:t=>{[` `,`Enter`].includes(t.key)&&(t.preventDefault(),e())}}),k=S.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${f} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${t} {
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
    stroke-width: calc(0.04 * var(--line-scale, 1));
    stroke-linejoin: round;
  }
  polygon[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: calc(0.16 * var(--line-scale, 1));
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
    stroke-width: calc(0.2 * var(--line-scale, 1));
  }
`,A=S.div`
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
`,j=S.div`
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
  ${f} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${t} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${f} {
      width: min(34vw, 50vh, 26rem);
    }
    ${t} {
      width: min(28vw, 46vh);
    }
  }

  /* Below the 3D puzzle and a question, where there is less room. */
  &[data-small="true"] svg {
    width: clamp(9.25rem, 21vh, 15.5rem);

    ${f} {
      width: min(100%, 40vh, 22rem);
    }
    ${t} {
      width: 34vh;
    }
  }

  polygon {
    stroke-linejoin: round;
  }
  polygon[data-body] {
    fill: #282828;
    stroke: #282828;
    stroke-width: calc(0.16 * var(--line-scale, 1));
  }
  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  g[role="button"] polygon {
    stroke: var(--line);
    stroke-width: calc(0.03 * var(--line-scale, 1));
  }
  g[data-empty="true"] polygon {
    stroke: #9aa0a8;
    stroke-width: calc(0.03 * var(--line-scale, 1));
    stroke-dasharray: calc(0.08 * var(--line-scale, 1))
      calc(0.06 * var(--line-scale, 1));
  }
  g[data-wrong="true"] polygon {
    stroke: #ff3df2;
    stroke-width: calc(0.08 * var(--line-scale, 1));
    stroke-dasharray: none;
  }
  g[aria-pressed="true"] polygon,
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
    stroke-width: calc(0.07 * var(--line-scale, 1));
    stroke-dasharray: none;
  }
`,M=b(),N=({puzzle:e,sideNames:t=s.sides,colourNames:n=s.colours,stickers:r,side:a,chosenSpot:o,wrongSpots:l=[],isSmall:u=!1,onChoose:d})=>{let f=e.big.draw(a);return M.jsx(j,{dir:`ltr`,"data-turns":!!e.turnSide,"data-small":u,style:{"--line-scale":e.big.scale??1},children:M.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":t[a],children:[M.jsx(`polygon`,{"data-body":!0,points:f.whole}),e.getSpots(a).map((t,a)=>{let{points:u,middle:p}=f.stickers[e.getPlace(t)],m=r[t];return M.jsxs(`g`,{"aria-label":s.sticker(a+1,n[m]??s.noColour),"aria-pressed":t===o,"data-empty":!m,"data-wrong":l.includes(t),...e.isFixed?.(t)?{role:`img`}:O(()=>d(t)),children:[M.jsx(`polygon`,{points:u,fill:i(m).background}),M.jsx(c,{letter:m,x:p[0],y:p[1],size:e.signSize})]},t)})]})})},P=S.div`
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

  ${n} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${f} {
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

  ${t} {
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
`,F=S.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,I=S.div`
  grid-area: camera;
  align-self: center;
  justify-self: end;

  button {
    min-height: 2.75rem;
  }
`,L=S.div`
  grid-area: net;
  height: clamp(4rem, 12.5vh, 9rem);

  @media (max-height: 800px) {
    height: 11vh;
  }
  @media (max-height: 700px) {
    height: 9vh;
  }

  ${f} {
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
`,R=S.div`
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

  ${t} {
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
`,B=S.div`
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
`,V=S.div`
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
  ${f} {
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

    ${f} {
      width: clamp(3rem, 9vh, 5rem);
    }
    ${t} {
      width: 7.75vh;
    }
  }
  &[data-small="true"][data-size="4"] button {
    width: clamp(1.75rem, 4vh, 2.25rem);
    border-radius: 0.4rem;

    ${f} {
      width: clamp(2.25rem, 7vh, 4rem);
    }
    ${t} {
      width: 5.5vh;
    }
  }
  &[data-small="true"][data-size="5"] button {
    width: clamp(1.4rem, 3.1vh, 1.75rem);
    border-radius: 0.35rem;

    ${f} {
      width: clamp(1.875rem, 5.5vh, 3.25rem);
    }
    ${t} {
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

  ${t} {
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
`,H=S.div`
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
    ${t} {
      svg {
        height: 1rem;
      }
    }
  }

  /* A Megaminx has twelve of them. */
  &[data-count="12"] {
    gap: 0.375rem;

    button {
      min-height: 2.5rem;
      padding: 0.125rem;
      line-height: 1.2;
    }
    svg {
      height: 1.125rem;
    }
    ${t} {
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 0.25rem;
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
  ${t} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,U=S.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
  border-top: 1px solid var(--border);
`,W=({stickers:e,cubeSize:t,side:n,spots:r,spot:a,wrongSpots:o=[],isSmall:c=!1,onChoose:u})=>M.jsx(V,{dir:`ltr`,role:`group`,"aria-label":s.sides[n],"data-size":t,"data-small":c,style:{gridTemplateColumns:`repeat(${t}, auto)`},children:r.map((n,r)=>M.jsx(`button`,{type:`button`,"aria-label":s.sticker(r+1,s.colours[e[n]]??s.noColour),"aria-pressed":n===a,"data-empty":!e[n],"data-wrong":o.includes(n),disabled:g(n,t),style:i(e[n]),onClick:()=>u(n),children:M.jsx(l,{letter:e[n]})},n))}),G=({colours:e=_,names:t=s.colours,getNumLeft:n,onPaint:r})=>M.jsx(H,{role:`group`,"aria-label":s.chooseColour,"data-count":e.length,children:e.map(e=>{let a=t[e],o=n?.(e);return M.jsxs(`button`,{type:`button`,"aria-label":n?s.colourLeft(a,o):a,"data-over":o<0,style:i(e),onClick:()=>r(e),children:[M.jsx(l,{letter:e}),o]},e)})}),K={true:m(!0,.78),false:m(!1,.78)},q={true:m(!0,.8),false:m(!1,.8)},J=.35,Y={sides:C,colours:u,numOfColour:9,getSpots:r,getPlace:d,getSide:o,findProblem:e,putTogether:a,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*x+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,x+J]},draw:e=>K[y(e)]},big:{box:`-0.15 -0.15 3.3 ${x+.3}`,draw:e=>q[y(e)]}};export{R as a,P as c,N as d,A as f,D as g,E as h,I as i,B as l,O as m,G as n,L as o,k as p,W as r,U as s,Y as t,F as u};