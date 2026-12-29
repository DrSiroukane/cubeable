const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-IEfsafNU.js","assets/index-Bq-e5gM-.js","assets/index-Brko6WhX.css","assets/bigShortest-y8BCXfPQ.js"])))=>i.map(i=>d[i]);
import{$i as e,$t as t,Fu as n,Iu as r,J as i,Jr as a,Ki as o,Qr as s,Si as c,Tr as l,Yr as u,b as d,cl as f,dr as p,ei as m,en as h,ni as g,nn as _,qr as v,ri as y,sl as b,ti as x,xi as S,y as C}from"./index-Bq-e5gM-.js";var w=c(()=>new Worker(new URL(`/cubeable/assets/hugeWorker-DZwhw22s.js`,``+import.meta.url),{type:`module`})),T=!1,E=()=>{!T&&S()&&(T=!0,w(null).catch(e=>{T=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},D=async t=>{if(S())try{return await w(t)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:n}=await e(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-IEfsafNU.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return n(t)},O=e=>({role:`button`,tabIndex:0,onClick:e,onKeyDown:t=>{[` `,`Enter`].includes(t.key)&&(t.preventDefault(),e())}}),k=r.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${b} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${i} {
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
`,A=r.div`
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
`,j=r.div`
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
  ${b} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${i} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${b} {
      width: min(34vw, 50vh, 26rem);
    }
    ${i} {
      width: min(28vw, 46vh);
    }
  }

  /* Below the 3D puzzle and a question, where there is less room. */
  &[data-small="true"] svg {
    width: clamp(9.25rem, 21vh, 15.5rem);

    ${b} {
      width: min(100%, 40vh, 22rem);
    }
    ${i} {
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
`,M=n(),N=({puzzle:e,sideNames:n=o.sides,colourNames:r=o.colours,stickers:i,side:a,chosenSpot:s,wrongSpots:c=[],isSmall:l=!1,onChoose:u})=>{let d=e.big.draw(a);return M.jsx(j,{dir:`ltr`,"data-turns":!!e.turnSide,"data-small":l,style:{"--line-scale":e.big.scale??1},children:M.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":n[a],children:[M.jsx(`polygon`,{"data-body":!0,points:d.whole}),e.getSpots(a).map((n,a)=>{let{points:l,middle:f}=d.stickers[e.getPlace(n)],p=i[n];return M.jsxs(`g`,{"aria-label":o.sticker(a+1,r[p]??o.noColour),"aria-pressed":n===s,"data-empty":!p,"data-wrong":c.includes(n),...e.isFixed?.(n)?{role:`img`}:O(()=>u(n)),children:[M.jsx(`polygon`,{points:l,fill:_(p).background}),M.jsx(t,{letter:p,x:f[0],y:f[1],size:e.signSize})]},n)})]})})},P=r.div`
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

  ${f} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${b} {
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

  ${i} {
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
`,F=r.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,I=r.div`
  grid-area: camera;
  align-self: center;
  justify-self: end;

  button {
    min-height: 2.75rem;
  }
`,L=r.div`
  grid-area: net;
  height: clamp(4rem, 12.5vh, 9rem);

  @media (max-height: 800px) {
    height: 11vh;
  }
  @media (max-height: 700px) {
    height: 9vh;
  }

  ${b} {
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
`,R=r.div`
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

  ${i} {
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
`,B=r.div`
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
`,V=r.div`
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
  ${b} {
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

    ${b} {
      width: clamp(3rem, 9vh, 5rem);
    }
    ${i} {
      width: 7.75vh;
    }
  }
  &[data-small="true"][data-size="4"] button {
    width: clamp(1.75rem, 4vh, 2.25rem);
    border-radius: 0.4rem;

    ${b} {
      width: clamp(2.25rem, 7vh, 4rem);
    }
    ${i} {
      width: 5.5vh;
    }
  }
  &[data-small="true"][data-size="5"] button {
    width: clamp(1.4rem, 3.1vh, 1.75rem);
    border-radius: 0.35rem;

    ${b} {
      width: clamp(1.875rem, 5.5vh, 3.25rem);
    }
    ${i} {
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

  ${i} {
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
`,H=r.div`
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
    ${i} {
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
    ${i} {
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
  ${i} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,U=r.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
  border-top: 1px solid var(--border);
`,W=({stickers:e,cubeSize:t,side:n,spots:r,spot:i,wrongSpots:a=[],isSmall:s=!1,onChoose:c})=>M.jsx(V,{dir:`ltr`,role:`group`,"aria-label":o.sides[n],"data-size":t,"data-small":s,style:{gridTemplateColumns:`repeat(${t}, auto)`},children:r.map((n,r)=>M.jsx(`button`,{type:`button`,"aria-label":o.sticker(r+1,o.colours[e[n]]??o.noColour),"aria-pressed":n===i,"data-empty":!e[n],"data-wrong":a.includes(n),disabled:l(n,t),style:_(e[n]),onClick:()=>c(n),children:M.jsx(h,{letter:e[n]})},n))}),G=({colours:e=p,names:t=o.colours,getNumLeft:n,onPaint:r})=>M.jsx(H,{role:`group`,"aria-label":o.chooseColour,"data-count":e.length,children:e.map(e=>{let i=t[e],a=n?.(e);return M.jsxs(`button`,{type:`button`,"aria-label":n?o.colourLeft(i,a):i,"data-over":a<0,style:_(e),onClick:()=>r(e),children:[M.jsx(h,{letter:e}),a]},e)})}),K={true:d(!0,.78),false:d(!1,.78)},q={true:d(!0,.8),false:d(!1,.8)},J=.35,Y={sides:a,colours:v,numOfColour:9,getSpots:m,getPlace:s,getSide:x,findProblem:u,putTogether:y,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*C+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,C+J]},draw:e=>K[g(e)]},big:{box:`-0.15 -0.15 3.3 ${C+.3}`,draw:e=>q[g(e)]}};export{R as a,P as c,N as d,A as f,D as g,E as h,I as i,B as l,O as m,G as n,L as o,k as p,W as r,U as s,Y as t,F as u};