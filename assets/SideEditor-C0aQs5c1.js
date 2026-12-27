const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-DVPXiHg2.js","assets/index-CA_ISUVc.js","assets/index-BZHbh_uw.css","assets/bigShortest-2s8CUQ32.js"])))=>i.map(i=>d[i]);
import{As as e,Br as t,Cs as n,Ga as r,Hn as i,L as a,St as o,Wa as s,_i as c,mi as l,nr as u,si as d,vi as f,wt as p,zr as m}from"./index-CA_ISUVc.js";var h={F:`L`,R:`F`,B:`R`,L:`B`},g=e=>h[e]??e,_=1.05,v=1.3,y=.035,b=-.5,x={U:1,D:-1},S=(t,n)=>{let r=e(t);return[Math.sin(r),x[n]*Math.cos(r)]},C=(e,t)=>e.map(e=>e*t),w=Math.SQRT2,T=1/Math.cos(Math.PI/12),E=(e,t,n)=>C(S(e,t),n),D=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),O=e=>[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length),k=e=>{let t=O(e);return e.map(e=>{let n=e.map((e,n)=>e-t[n]),r=Math.hypot(...n);return e.map((e,t)=>e-n[t]/r*y*1.5)})},A={LF:`LF`,RF:`FR`,RB:`RB`,LB:`BL`},j=(e,t)=>{let n=e.slice(1);if(n.length===1)return[n];let r=[...A[n]];return t===e[0]?r:r.reverse()},M=({name:e,layer:t,start:n})=>{let r=e.length===3,i=r?2:1,a=n+b,o=[E(a,t,T),...r?[E(a+1,t,w)]:[],E(a+i,t,T)],s=k([[0,0],...o]),c=j(e,t).map((e,t)=>{let n=[o[t],o[t+1]];return{letter:e,points:k([...n.map(e=>C(e,_)),...n.toReversed().map(e=>C(e,v))])}});return{name:e,layer:t,body:D([[0,0],...o.map(e=>C(e,1.32))]),middle:C(E(a+i/2,t,1),r?.82:.75),stickers:[{letter:e[0],points:s},...c].map(({letter:e,points:t})=>({letter:e,points:D(t),middle:O(t)}))}},N=(e,t,r)=>{let i=r&&new Map(r.map(n));return e.filter(e=>e.layer===t).map(e=>{let t=M(e),n=i?i.get(e.name)??[]:[...e.name];return{...t,id:e.id,stickers:t.stickers.map(e=>({...e,letter:n.includes(e.letter)?e.letter:null}))}})},P=1.95,F=e=>[b,b+6].map(t=>E(t,e,P)),I=(1-Math.tan(Math.PI/12))/2,L=e=>[{letter:`F`,from:0,to:I},e?{letter:`B`,from:I,to:2*I}:{letter:`F`,from:I,to:1}],R=t(()=>new Worker(new URL(`/rubiks-cube-siroukane/assets/hugeWorker-BI1AiIcB.js`,``+import.meta.url),{type:`module`})),z=!1,B=()=>{!z&&m()&&(z=!0,R(null).catch(e=>{z=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},V=async e=>{if(m())try{return await R(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:t}=await l(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-DVPXiHg2.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return t(e)},H=r.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 30rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.75rem;
  align-content: safe space-between;
  grid-template:
    "size camera" auto
    "net net" auto
    "words words" auto
    "side side" auto
    "colours colours" auto
    "buttons buttons" auto
    / minmax(0, 1fr) auto;

  @media (max-height: 700px) {
    gap: 0.375rem;
  }

  ${f} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${c} {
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
`,U=r.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,W=r.div`
  grid-area: camera;
  margin-inline-start: 0.75rem;

  button {
    min-height: 2.75rem;
  }
`,G=r.div`
  grid-area: net;
  height: clamp(4rem, 14vh, 9rem);

  @media (max-height: 700px) {
    height: 11vh;
  }

  ${c} {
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
`,K=r.div`
  grid-area: words;
  text-align: center;
  display: flow-root;

  /* So that nothing below it jumps from side to side. Not a min-height, as a row with
     that gets too low for a long text when the screen is full. */
  &::before {
    content: "";
    float: inline-start;
    height: 4.75rem;
  }
  @media (max-height: 700px) {
    &::before {
      height: 0;
    }
  }

  &[data-wrong="true"] {
    border-inline-start: 3px solid var(--bad);
    padding-inline-start: 0.75rem;
    text-align: start;
  }

  ${a} {
    &::before {
      height: 0;
    }
  }
`,q=`
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
`,J=r.div`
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
`,Y=r.div`
  justify-self: center;
  display: grid;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: 0.75rem;
  background: #282828;

  button {
    ${q}
    width: clamp(2.5rem, 8vh, 4.5rem);
    aspect-ratio: 1;
  }
  &[data-size="2"] button {
    width: clamp(3.75rem, 10vh, 6rem);
  }
  ${c} {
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
    outline: 3px solid #00e5ff;
    outline-offset: 1px;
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
`,X=r.div`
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
    ${q}
    min-height: 3rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  ${a} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,Z=r.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
`,Q=s(),$=({stickers:e,cubeSize:t,side:n,spots:r,spot:i,wrongSpots:a=[],onChoose:s})=>Q.jsx(Y,{dir:`ltr`,role:`group`,"aria-label":d.sides[n],"data-size":t,style:{gridTemplateColumns:`repeat(${t}, auto)`},children:r.map((n,r)=>Q.jsx(`button`,{type:`button`,"aria-label":d.sticker(r+1,d.colours[e[n]]??d.noColour),"aria-pressed":n===i,"data-empty":!e[n],"data-wrong":a.includes(n),disabled:u(n,t),style:p(e[n]),onClick:()=>s(n),children:Q.jsx(o,{letter:e[n]})},n))}),ee=({colours:e=i,getNumLeft:t,onPaint:n})=>Q.jsx(X,{role:`group`,"aria-label":d.chooseColour,"data-count":e.length,children:e.map(e=>{let r=d.colours[e],i=t?.(e);return Q.jsxs(`button`,{type:`button`,"aria-label":t?d.colourLeft(r,i):r,"data-over":i<0,style:p(e),onClick:()=>n(e),children:[Q.jsx(o,{letter:e}),i]},e)})});export{G as a,J as c,V as d,F as f,g,M as h,K as i,U as l,L as m,$ as n,Z as o,N as p,W as r,H as s,ee as t,B as u};