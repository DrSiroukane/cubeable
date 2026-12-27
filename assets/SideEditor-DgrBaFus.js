const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-BHKMe4vx.js","assets/index-LT4elJbg.js","assets/index-4Ke5GAjd.css","assets/bigShortest-CYGjZo4s.js"])))=>i.map(i=>d[i]);
import{At as e,Kr as t,Mt as n,Qa as r,Ti as i,U as a,Xn as o,Za as s,mi as c,qr as l,ur as u,wi as d,xi as f}from"./index-LT4elJbg.js";var p=l(()=>new Worker(new URL(`/rubiks-cube-siroukane/assets/hugeWorker--oKhGxNb.js`,``+import.meta.url),{type:`module`})),m=!1,h=()=>{!m&&t()&&(m=!0,p(null).catch(e=>{m=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},g=async e=>{if(t())try{return await p(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:n}=await f(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-BHKMe4vx.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return n(e)},_=r.div`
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

  ${i} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${d} {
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

  ${a} {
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
`,v=r.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,y=r.div`
  grid-area: camera;
  align-self: center;
  justify-self: end;

  button {
    min-height: 2.75rem;
  }
`,b=r.div`
  grid-area: net;
  height: clamp(4rem, 12.5vh, 9rem);

  @media (max-height: 800px) {
    height: 11vh;
  }
  @media (max-height: 700px) {
    height: 9vh;
  }

  ${d} {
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
`,x=r.div`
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

  ${a} {
    padding: 0.375rem 0.625rem;

    &::before {
      height: 0;
    }
  }
`,S=`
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
`,C=r.div`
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
`,w=r.div`
  justify-self: center;
  display: grid;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: var(--radius-lg);
  background: #1a1f28;
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-card);

  button {
    ${S}
    width: clamp(2.5rem, 8vh, 4.5rem);
    aspect-ratio: 1;
  }
  &[data-size="2"] button {
    width: clamp(3.75rem, 10vh, 6rem);
  }
  ${d} {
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

  ${a} {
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
`,T=r.div`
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
    ${a} {
      svg {
        height: 1rem;
      }
    }
  }

  button {
    ${S}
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
  ${a} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,E=r.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
  border-top: 1px solid var(--border);
`,D=s(),O=({stickers:t,cubeSize:r,side:i,spots:a,spot:o,wrongSpots:s=[],onChoose:l})=>D.jsx(w,{dir:`ltr`,role:`group`,"aria-label":c.sides[i],"data-size":r,style:{gridTemplateColumns:`repeat(${r}, auto)`},children:a.map((i,a)=>D.jsx(`button`,{type:`button`,"aria-label":c.sticker(a+1,c.colours[t[i]]??c.noColour),"aria-pressed":i===o,"data-empty":!t[i],"data-wrong":s.includes(i),disabled:u(i,r),style:n(t[i]),onClick:()=>l(i),children:D.jsx(e,{letter:t[i]})},i))}),k=({colours:t=o,getNumLeft:r,onPaint:i})=>D.jsx(T,{role:`group`,"aria-label":c.chooseColour,"data-count":t.length,children:t.map(t=>{let a=c.colours[t],o=r?.(t);return D.jsxs(`button`,{type:`button`,"aria-label":r?c.colourLeft(a,o):a,"data-over":o<0,style:n(t),onClick:()=>i(t),children:[D.jsx(e,{letter:t}),o]},t)})});export{b as a,C as c,g as d,x as i,v as l,O as n,E as o,y as r,_ as s,k as t,h as u};