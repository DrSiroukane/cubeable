import{$n as e,Bs as t,Cr as n,Di as r,Dr as i,Dt as a,Ei as o,Fn as s,Fr as c,Fs as l,G as u,Gn as d,Hn as f,Hs as p,In as m,Jn as h,K as g,Ka as _,Kn as v,Ln as y,Lr as b,Mr as x,Na as S,Nr as C,Or as w,Pn as T,Pr as E,Qi as D,Qn as O,Rn as ee,Sr as k,Un as A,Vi as j,Vn as te,Wn as ne,Xi as M,Xn as N,Yn as re,Z as ie,Zn as P,_ as F,_r as I,ar as L,br as ae,cl as oe,cr as se,dr as ce,er as le,f as ue,fr as de,gr as et,h as tt,hr as nt,ic as rt,jr as it,ka as at,kr as ot,li as R,m as st,nr as z,ol as ct,pr as lt,qa as B,qi as V,ri as ut,rr as H,sr as dt,tr as en,ul as tn,wt as U,xc as nn,xr as rn,yi as W,yr as an,z as G}from"./index-BYACZCoK.js";import{n as on,r as sn}from"./LessonText-WSpbU5Nz.js";import{t as cn}from"./TopBar-BcaFbGXv.js";import{a as ln,c as un,i as dn,l as er,n as tr,o as nr,r as rr,s as ir,t as ar,u as or}from"./SideEditor-DDnlz4SO.js";import{i as sr,o as cr,r as lr,t as ur}from"./drawSquare1-BSZuJGV2.js";var K=_(),dr=S([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ei=S(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ti=S(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=tn(oe(),1),ni=B.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${W} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${G} {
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
`,ri=B.div`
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
`,ii=B.div`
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
  ${W} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${G} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${W} {
      width: min(34vw, 50vh, 26rem);
    }
    ${G} {
      width: min(28vw, 46vh);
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
`,ai=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(ni,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":R.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return K.jsxs(`g`,{role:`button`,"aria-label":R.sides[o],"data-current":o===n,transform:`translate(${e.net.places[o].join()})`,onClick:()=>i(o),children:[e.getSpots(o).map(n=>{let{points:i,middle:o}=s.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:a(t[n]).background}),K.jsx(U,{letter:t[n],x:o[0],y:o[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),oi=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:o})=>{let s=e.big.draw(n);return K.jsx(ii,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":R.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:s.whole}),e.getSpots(n).map((n,c)=>{let{points:l,middle:u}=s.stickers[e.getPlace(n)],d=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":R.sticker(c+1,R.colours[d]??R.noColour),"aria-pressed":n===r,"data-empty":!d,"data-wrong":i.includes(n),onClick:()=>o(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(n))},children:[K.jsx(`polygon`,{points:l,fill:a(d).background}),K.jsx(U,{letter:d,x:u[0],y:u[1],size:e.signSize})]},n)})]})})},si=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(R.colours[t],n,r):i[e]??R.problems[e],ci=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,d]=q.useState(o[0]),[f,p]=q.useState(null),[m,h]=q.useState(null),[g,_]=q.useState(!1),[v,y]=q.useState(null),b=f??s(l).find(e=>!n[e])??null,x=m?.spots??[],S=g?m:null,C=!n.includes(null),w=o.indexOf(l),T=e=>s(e).every(e=>n[e]),E=e=>{d(e),p(null),_(!1),y(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ai,{puzzle:e,stickers:n,side:l,wrongSpots:x,onSelect:E}),K.jsxs(dn,{"data-wrong":!!S,"aria-live":`polite`,children:[K.jsx(M,{variant:`subtitle1`,component:`h2`,children:S?R.problems.title:v?v.isMoved?R.moved.title:R.turned.title:c.sideTitle(w+1,R.sides[l])}),K.jsx(sn,{children:K.jsx(on,{children:(()=>{if(S)return si(S,c);if(v){let e=v.sides.map(e=>R.sides[e]);return`${v.isMoved?R.moved.text:R.turned.mini(e.join(R.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(ri,{children:[K.jsx(oi,{puzzle:e,stickers:n,side:l,chosenSpot:b,wrongSpots:x,onChoose:p}),e.turnSide&&K.jsxs(V,{disabled:!T(l),onClick:()=>{r(e.turnSide(n,l)),p(null),h(null),y(null)},children:[K.jsx(ei,{}),R.turnSide]})]}),K.jsx(ar,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{b!==null&&(r(n.map((t,n)=>n===b?e:t)),p(null),h(null),y(null))}}),K.jsx(nr,{children:K.jsxs(u,{"data-spread":`true`,children:[K.jsx(V,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),h(null),E(o[0]))},children:R.clear}),C?K.jsx(V,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),E(o[0]),h(null),y(i)):(h(t),t?(t.spots.length>0&&E(e.getSide(t.spots[0])),_(!0)):a())},children:R.solve}):K.jsx(V,{variant:T(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(w+1),...o.slice(0,w)];E(e.find(e=>!T(e))??e[0])},children:R.nextSide})]})})]})},li={true:tt(!0,.78),false:tt(!1,.78)},ui={true:tt(!0,.8),false:tt(!1,.8)},J=.35,di={sides:w,colours:i,numOfColour:9,getSpots:x,getPlace:it,getSide:C,findProblem:ot,putTogether:c,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*st+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,st+J]},draw:e=>li[E(e)]},big:{box:`-0.15 -0.15 3.3 ${st+.3}`,draw:e=>ui[E(e)]}},ea=e=>K.jsx(ci,{puzzle:di,getWords:()=>R.pyramid,...e}),ta=ue(.2),na=ue(.16),ra=3.35,ia={sides:et,colours:nt,numOfColour:5,getSpots:rn,getPlace:an,getSide:ae,findProblem:I,putTogether:k,turnSide:n,signSize:.75,net:{box:`-0.2 -0.2 ${4*ra+.05} ${3*ra+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ra)])),draw:()=>ta},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>na}},aa=e=>K.jsx(ci,{puzzle:ia,getWords:()=>({sideTitle:R.sideTitle,...R.skewb}),...e}),oa=B.div`
  grid-area: net;

  svg {
    display: block;
    width: min(100%, 44vh, 26rem);
    margin: 0 auto;
    touch-action: manipulation;
  }
  @media (max-height: 700px) {
    svg {
      width: min(100%, 38vh);
    }
  }
  ${W} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${G} {
    svg {
      width: min(100%, 48vh);
    }
  }

  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  polygon {
    stroke-linejoin: round;
  }
  polygon[data-empty] {
    fill: none;
    stroke: #9aa0a8;
    stroke-width: 0.03;
    stroke-dasharray: 0.08 0.06;
  }
  polygon[data-next] {
    fill: #00e5ff;
    fill-opacity: 0.25;
    stroke: #00e5ff;
    stroke-width: 0.08;
  }
  polygon[data-rim] {
    fill: none;
    stroke: #ff40ff;
    stroke-width: 0.13;
    pointer-events: none;
  }
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
  }
`,sa=B.div`
  grid-area: side;
  align-self: center;
  justify-self: center;
  width: 100%;
  max-width: 24rem;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.375rem;

  &[data-count="2"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
  }

  button {
    padding: 0.125rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
  button[aria-pressed="true"] {
    outline: 3px solid var(--accent);
  }
  /* Used already. Its place stays empty, so that the others do not move. */
  button:disabled {
    border-style: dashed;
    cursor: default;
  }
  button:disabled svg {
    visibility: hidden;
  }
  button[aria-disabled="true"] {
    opacity: 0.3;
  }
  &[data-count="2"] > * {
    padding: 0.75rem;
    text-align: center;
  }

  svg {
    display: block;
    width: 100%;
    height: clamp(2.25rem, 6.5vh, 5rem);
  }
  ${W} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${G} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ca=`#1b1f26`,la=1.95,ua={U:0,D:2*la},da=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ca,stroke:ca,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:F[cr(e)]}),K.jsx(U,{letter:cr(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),eo=e=>[...t(e)].map(e=>R.colours[cr(e)]).join(R.comma),to=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(p(t)?2:1),0),[c,l]=ur(e);return K.jsxs(`g`,{transform:`translate(${ua[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=sr({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=sr(e),o=a+t;return K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":R.sticker(o+1,eo(e.code)),"aria-pressed":r===o,onClick:()=>i(o),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(o))},children:K.jsx(da,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:sr(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},no={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ro=({code:e,layer:n,isUsed:r,isBlocked:i,onChoose:a})=>K.jsx(`button`,{type:`button`,"aria-label":eo(e),"aria-disabled":i,disabled:r,onClick:()=>a(e),children:K.jsx(`svg`,{viewBox:no[n],"aria-hidden":!0,children:K.jsx(da,{drawing:sr({name:t(e),layer:n,start:p(e)?-.5:0})})})}),io=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:lr(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:F[cr(e)],stroke:ca,strokeWidth:.02},r))}),ao=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oo=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=R.square1,{placed:a,next:o}=lt(e),s=de(e),[c,l]=q.useState(a.length>0),[d,f]=q.useState(null),[m,h]=q.useState(null),[g,_]=q.useState(!1),v=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),f(null),h(null)},y=n=>{if(h(null),d===null||d===n){f(d===n?null:n);return}let[r,i]=[d,n].map(e=>a[e].code);p(r)===p(i)?(t(ao(e,d,n)),f(null)):f(n)},b=e=>d===null?!o||!ce(e,o):p(e)!==p(a[d].code),x=e=>{b(e)?h(d===null?`overCut`:`otherSize`):v(d??a.length,e)},S=()=>{let t=e.findLastIndex(Boolean);v(t,null)},C=()=>{window.confirm(i.confirmClear)&&(n(),f(null),h(null),l(!1))},w=async()=>{_(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),h(`failed`)}_(!1)},T=c?d===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,E=(d===null?o:a[d])?.layer??`U`,D=c&&!!o;return K.jsxs(K.Fragment,{children:[c&&K.jsx(oa,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*la} ${2*la}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(to,{layer:e,placed:a,next:c&&d===null?o:null,chosen:d,onChoose:y},e))})}),K.jsxs(dn,{"data-wrong":!!m,"aria-live":`polite`,children:[K.jsx(M,{variant:`subtitle1`,component:`h2`,children:m?R.problems.title:i.steps[T].title}),K.jsx(sn,{children:K.jsx(on,{children:m?i.problems[m]??R.problems[m]:i.steps[T].text})})]}),D&&K.jsx(sa,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:se.flat().map(t=>K.jsx(ro,{code:t,layer:E,isUsed:e.includes(t),isBlocked:b(t),onChoose:x},t))}),c&&!D&&K.jsx(sa,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[dt]===t,onClick:()=>v(dt,t),children:[K.jsx(io,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&K.jsx(sa,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(io,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(nr,{children:K.jsxs(u,{"data-spread":`true`,children:[K.jsx(V,{onClick:C,children:R.clear}),a.length>0&&K.jsx(V,{onClick:S,children:i.undo}),!c&&K.jsx(V,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&K.jsx(V,{variant:`contained`,disabled:g,onClick:w,children:g?R.solving:R.solve})]})})]})},so=.76,co=100*so,lo=B.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 30rem;
  flex: 1;
  margin: 0 auto;
  padding: calc(0.5rem + env(safe-area-inset-top)) 1rem
    calc(0.75rem + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  justify-content: safe space-between;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  header > div {
    flex: none;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  > p {
    margin: 0;
  }
  > p > span {
    display: block;
    margin-top: 0.375rem;
  }
  [data-doubtful="true"] {
    border-inline-start: 3px solid var(--bad);
    padding-inline-start: 0.75rem;
  }

  ${G} {
    max-width: 56rem;
    display: grid;
    gap: 0.25rem 1rem;
    grid-template-columns: minmax(0, 1fr) auto 7.5rem;
    grid-template-rows: auto auto 1fr;

    > div:first-of-type {
      grid-column: 2;
      grid-row: 1 / -1;
      width: min(82vh, 24rem);
    }
  }
`,uo=B.div`
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  gap: 0.25rem;
  /* It stays on the screen, even with large text on a small phone. */
  position: sticky;
  bottom: 0;
  z-index: 1;
  padding-block: 0.25rem;
  background: var(--screen);

  &[data-hand="left"] {
    flex-direction: row;
  }
  button {
    min-width: 2.75rem;
    min-height: 2.75rem;
    line-height: 1.2;
  }
  button:first-of-type {
    flex: 0 1 auto;
    min-width: 50%;
    min-height: 4.25rem;
    border-radius: 2.25rem;
    font-size: 1.05rem;
  }
  /* The same in every language, as the row always goes from left to right. */
  .MuiButton-startIcon {
    margin: 0;
    margin-inline-end: 0.5rem;
  }
  button:last-of-type {
    margin-inline-end: auto;
  }
  &[data-hand="left"] button:last-of-type {
    margin-inline: auto 0;
  }

  ${G} {
    grid-column: 3;
    grid-row: 1 / -1;
    position: static;

    &[data-hand] {
      flex-direction: column;
      justify-content: center;
      gap: 0.5rem;
    }
    button:first-of-type {
      width: 100%;
      min-height: 6rem;
      flex-direction: column;
      gap: 0.25rem;
    }
    /* The picture is in the middle anyway. */
    button:nth-of-type(2) {
      display: none;
    }
    button:last-of-type {
      margin: 0;
    }
  }
`,es=B.div`
  position: relative;
  align-self: center;
  width: min(100%, 50vh);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 1rem;
  background: #000000;

  @media (max-height: 700px) and (orientation: portrait) {
    width: min(100%, 44vh);
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* The colours around the side are where the picture is dark. */
  > div {
    position: absolute;
    inset: 0;
    gap: 0;
    grid-template: ${12}% ${co}% ${12}% / ${12}% ${co}% ${12}%;
  }
  [data-at] {
    margin: 0.375rem;
  }
  [data-at="top"] {
    margin-inline: auto;
    align-self: center;
    padding-inline: 1rem;
    font-size: 1rem;
  }
`,ts=B.div`
  display: grid;
  box-shadow: 0 0 0 100vmax rgb(0 0 0 / 45%);

  span {
    display: grid;
    place-items: center;
    border: 1.5px solid #ffffff;
    outline: 1px solid rgb(0 0 0 / 50%);
  }
  i {
    width: 32%;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 2px solid #ffffff;
    box-shadow: 0 0 0 1.5px #000000;
  }
`,ns=B.div`
  display: grid;
  gap: 0.25rem;
  grid-template: auto auto auto / 0.5rem auto 0.5rem;

  > :first-of-type {
    grid-area: 2 / 2;
  }
  > [data-at] {
    z-index: 1;
    border-radius: 0.375rem;
    box-shadow: 0 0 0 1px var(--line);
  }
  > [data-at="top"] {
    grid-area: 1 / 2;
    padding: 0.125rem 0.5rem;
    font-size: 0.8125rem;
    line-height: 1.3;
    text-align: center;
  }
  > [data-at="next"] {
    grid-area: 2 / 3;
  }
  > [data-at="bottom"] {
    grid-area: 3 / 2;
    min-height: 0.5rem;
  }
  > [data-at="before"] {
    grid-area: 2 / 1;
  }
`,rs=({side:e,children:t})=>{let{top:n,...r}=e?le(e):{};return K.jsxs(ns,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:a(n),children:R.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:a(t)},e))]})},is=[0,1,2,3],as=e=>{let t=e.length/v.length;return v.map((n,r)=>e.slice(r*t,(r+1)*t))},os=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return os(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ss=e=>is.map(t=>os(e,t)),cs=(e,t)=>as(e).flatMap((e,n)=>v[n]===t?os(e):e),ls=v.reduce(e=>e.flatMap(e=>is.map(t=>[...e,t])),[[]]),us=e=>e.every(e=>e===0)?0:new Set(e).size,ds=e=>e>3?10:4,ec=(e,t)=>{if(!v.every(n=>z(t,n).every(t=>e[t])))return null;let n=as(e).map(ss),r=e=>P(e.all,t)===null,i=ls.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:N(r,t),numHolds:us(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ds(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=v.filter(n=>z(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tc={F:[108,196,32],B:[54,158,212]},nc=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rc=.04,ic=.004,X=e=>{let t=e.map(nc),n=rc*Math.max(...t,ic),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ac=e=>Math.log(e.map(nc).reduce((e,t)=>e+t,0)/3+rc),oc=e=>Object.fromEntries(d.map(t=>[t,X(e[t])])),sc=oc(Y),cc=[{...Y,...tc},{...Y,F:tc.F},{...Y,B:tc.B}].map(oc),lc=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},uc=e=>e.reduce((e,t)=>e+t,0),Z=e=>uc(e)/e.length,dc=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),el=(e,t)=>e.map((e,n)=>e-t[n]),tl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=el(e,t);return n*n+r*r},nl=(e,t)=>e.filter(e=>L(Number(e),t)),rl=.15,il=(t,n,r)=>{if(!H(r))return()=>0;let i=e(n,r),a=O(r,i);if(!t[a])return()=>0;let o=ac(t[n])-ac(t[a]);return e=>{let t=ac(Y[e])-ac(Y[i]);return rl*(o-t)**2}},al=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return d.reduce((e,t)=>r(t)<r(e)?t:e)},ol=(e,t)=>e.length===d.length*en(t),sl=(e,t=sc)=>Object.fromEntries(d.map(n=>[n,tl(t[n],e)])),cl=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ll=.6,ul=3,dl=(t,n,r)=>{let i=Object.keys(t);if(ol(i,r))return sl(el(dc(Object.values(t),Z),dc(Object.values(sc),Z)));let a=nl(i,r),o=o=>uc(i.map(i=>{let s=e=>Q(t[i],o[e])+n[i](e);return a.includes(i)?ul*s(e(i,r)):Math.min(...d.map(s))})),s=(e,t)=>cl.map(t=>sl(t,e)).map(e=>({known:e,cost:o(e)+t}));return s(sc,0).concat(cc.flatMap(e=>s(e,ll))).reduce((e,t)=>t.cost<e.cost?t:e).known},eu=(t,n,r)=>{let i=Object.keys(t),a=nl(i,r),o=(i,o)=>a.includes(i)&&e(i,r)!==o?1/0:Q(t[i],n[o]),s=Object.fromEntries(d.map(e=>[e,en(r)])),c={};for(let t of a)c[t]=e(t,r),s[c[t]]--;i.flatMap(e=>d.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let l=(e,t)=>{let n={gain:-1/0};for(let r of i){if(c[r]!==e)continue;let i=o(r,e)-o(r,t);i>n.gain&&(n={gain:i,spot:r,to:t})}return n},u=()=>{for(let e of d)for(let t of d){if(e===t)continue;let n=[l(e,t),l(t,e)],r=d.filter(n=>![e,t].includes(n)).map(r=>[n[0],l(t,r),l(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=u();e;e=u())e.forEach(({spot:e,to:t})=>c[e]=t);return c},tu=4,nu=(t,n)=>{let r=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,X(t)])),i=Object.keys(r),a=Object.fromEntries(i.map(e=>[e,il(t,e,n)])),o=dl(r,a,n),s=ol(i,n),c={};for(let e=0;e<(s?tu:1);e++)c=s?eu(r,o,n):Object.fromEntries(i.map(e=>[e,al(r[e],o,a[e])])),o=Object.fromEntries(d.map(e=>{let t=i.filter(t=>c[t]===e);return t.length>0?[e,dc(t.map(e=>r[e]),lc)]:[e,o[e]]}));for(let t of nl(i,n))c[t]=e(t,n);return c},ru=`URL`,iu=(e,t)=>{let n=X(e),[r]=cc;if(al(n,r)===t)return!1;let i=al(n,sc);return i===t||ru.includes(i)&&ru.includes(t)?!1:![i,t].includes(`D`)},au=20,ou=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<au},su=.15,cu=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ss(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<su))},lu=.4,uu=.25,du=.5,ed=.6,td=[.05,.2],nd=[.85,1],rd=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>uc(e)-uc(t))},id=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ad=200,od=245,sd=e=>{let t=id(e,td),n=id(e,nd),r=n.map((e,n)=>e>od?1:nc(e)-nc(t[n]));return Math.max(...n)>ad&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cd=(e,t,n,r)=>{let i=i=>rd(e,t,n,r,i);return sd(i(du))?id(i(ed),td):id(i(lu),[uu,.75])},ld=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(z(t,n).map((n,i)=>[n,cd(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ud,save:dd,subscribe:ef}=ct(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tf=()=>ud().hand,nf=()=>dd({hand:tf()===`left`?`right`:`left`}),rf=ef,af=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,of=[`NotAllowedError`,`SecurityError`],sf=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(of.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cf=e=>32*Math.max(3,e),lf=250,uf=[1,2],df=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=so*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ep=(e,t,n,r)=>{if(t.length>0&&ou(e,t.at(-1)))return`sameSide`;let i=O(n,r);return i===null?cu(e,t)?`shownSide`:null:iu(e[i],r)?`otherSide`:null},tp=({order:e,cubeSize:t,onSee:n,onDone:i,onClose:s})=>{let c=q.useRef(null),l=q.useRef(null),{state:u,isBack:d}=sf(c),f=q.useSyncExternalStore(rf,tf),[p,m]=q.useState(null),h=p??(d?2:1),[g,_]=q.useState([]),[v,y]=q.useState({}),[b,x]=q.useState(null),S=e[g.length],C=S?z(t,S):[];q.useEffect(()=>{if(u!==`on`||!S)return;let e=setInterval(()=>{let e=df(c.current,l.current,h);if(!e)return;let n=ld(e,t,S);y(nu(Object.assign({},...g,n),t)),ep(n,g,t,S)||x(null)},lf);return()=>clearInterval(e)},[u,t,S,g,h]);let w=()=>{let r=df(c.current,l.current,h);if(!r)return;let a=ld(r,t,S),o=ep(a,g,t,S);if(!b&&o){x(o);return}x(null);let s=[...g,a];n(nu(Object.assign({},...s),t)),s.length===e.length?i():_(s)},T=()=>{x(null),_(g.slice(0,-1))},E=u===`on`,O=R.howToHold[H(t)?`normal`:`mini`][S];return K.jsxs(lo,{children:[K.jsxs(`header`,{children:[K.jsx(M,{variant:`h6`,component:`h2`,children:R.sideTitle(g.length+1,R.sides[S])}),K.jsxs(`div`,{children:[E&&K.jsx(o,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":R.camera.zoom,onChange:(e,t)=>t&&m(t),children:uf.map(e=>K.jsx(r,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(D,{"aria-label":R.camera.close,onClick:s,children:K.jsx(at,{})})]})]}),K.jsx(sn,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:K.jsx(on,{children:E?b===`sameSide`?`${R.camera.sameSide} ${O}`:b===`shownSide`?R.camera.shownSide:b?R.camera.otherSide(R.holdColours[S]):O:R.camera[u]})}),K.jsxs(es,{children:[K.jsx(`video`,{ref:c,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${h})`}}),K.jsx(`canvas`,{ref:l,width:cf(t),height:cf(t),hidden:!0}),E&&K.jsx(rs,{side:H(t)?S:null,children:K.jsx(ts,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:C.map(e=>K.jsx(`span`,{children:v[e]&&K.jsx(`i`,{style:a(v[e])})},e))})})]}),K.jsxs(uo,{"data-hand":f,dir:`ltr`,children:[K.jsx(V,{variant:`contained`,size:`large`,startIcon:K.jsx(dr,{}),disabled:!E,onClick:w,children:b?R.camera.takeAnyway:R.camera.take}),K.jsx(D,{"aria-label":R.camera.otherHand,title:R.camera.otherHand,onClick:nf,children:K.jsx(ti,{})}),K.jsx(V,{disabled:g.length===0,onClick:T,children:R.camera.previous})]}),K.jsxs(M,{variant:`body2`,color:`text.secondary`,children:[H(t)&&R.camera.edges,!H(t)&&g.length>0&&R.camera.anyOrder,` `,g.length===0&&`${R.camera.fit} ${R.camera.private}`,K.jsx(`span`,{children:R.camera.shiny})]})]})},np=({isOpen:e,...t})=>K.jsx(j,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tp,{...t})}),rp=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ip=(e,t,n)=>n===0?e:ip(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ap=e=>rp.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ip(z(e,t),e,r)}))),op=v.indexOf(`F`),sp=[...`RUDLB`].map(e=>v.indexOf(e)),cp=3,lp=(e,t,n)=>{let r=[],i=e[op][0].map(()=>null),a=v.map(()=>i);a[op]=e[op][0];let o=(s,c,l,u)=>{if(s===sp.length){let e=a.flat();r.push({stickers:e,numWrong:N(e,t),numMoved:u,numHolds:us(l)});return}let d=sp[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,re(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sp,[0],0),r},up=(e,t)=>{let n=as(e).map(ss),r=t>2?cp:0;for(let e=0;e<=r;e++){let[r]=lp(n,t,e).filter(({numWrong:e})=>e<=ds(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dp=(e,t)=>{let n=ec(e,t),r=v.every(n=>z(t,n).every(t=>e[t]));if(H(t)||!r)return n;let i=n?.stickers??e;if(!P(i,t))return n;let a=up(e,t);return a&&(a.numWrong<N(i,t)||!P(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},em=(e,t,n,r)=>{let i=ap(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ec(s,r);return c&&!P(c.stickers,r)?c.stickers:s},tm=B.div`
  grid-area: side;
  display: flex;
  justify-content: center;
  gap: 0.75rem;

  figure {
    flex: 1;
    min-width: 0;
    max-width: 13rem;
    margin: 0;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 0.5rem;
  }
  figcaption {
    padding: 0.125rem 0.75rem;
    border-radius: 0.375rem;
    box-shadow: 0 0 0 1px var(--line);
    font-size: 0.875rem;
    font-weight: 700;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-height: 45vh;
  }
  polygon {
    stroke-width: 0.015;
    stroke-linejoin: round;
  }
  g[role="button"] {
    cursor: pointer;
  }
  /* Between its stickers. */
  g[data-chosen="true"] > polygon {
    fill: var(--accent);
    stroke: var(--accent);
  }
  /* An outline would be as thick as the whole picture, which is only 1.8 wide. Browsers
     also draw one of their own after a tap. */
  g[role="button"] {
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  g[role="button"]:focus-visible > polygon {
    stroke: var(--accent);
    stroke-width: 0.05;
  }
  g[data-number] {
    pointer-events: none;
  }
  circle {
    fill: #16181c;
    stroke: #fff;
    stroke-width: 0.025;
  }
  text {
    fill: #fff;
    font-size: 0.24px;
    font-weight: 700;
    text-anchor: middle;
  }
  /* Two sides that have just changed places. */
  g[data-moved="true"] {
    transform-box: fill-box;
    transform-origin: center;
    animation: side-arrives 0.7s ease-out;
  }
  @keyframes side-arrives {
    from {
      transform: scale(0);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    g[data-moved="true"] {
      animation: none;
    }
  }

  ${G} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nm=.87,rm=.42,im=[0,1],am={top:{start:[0,-2*rm],row:[nm,rm],column:[-.87,rm]},before:{start:[-.87,-.42],row:[nm,rm],column:im},next:{start:[0,0],row:[nm,-.42],column:im}},om=`#16181c`,sm=.09,cm=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lm=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let o=cm(am[t]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:om,stroke:om}),e.map((e,t)=>{let[i,s]=[sm,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[c,u]=o((i[0]+s[0])/2,(i[1]+s[1])/2),{background:d}=a(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:l(i,[s[0],i[1]],s,[i[0],s[1]]),fill:d,stroke:d}),K.jsx(U,{letter:n[e],x:c,y:u,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:s,cy:c,r:.17}),K.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:i})]})]})},um=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(tm,{dir:`ltr`,children:ap(t).map(o=>{let[{face:s}]=o;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:H(t)?a(s):null,children:H(t)?R.onTop[s]:R.sides[s]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":R.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:K.jsx(lm,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},s)})}),$=[...`FRBLUD`],dm={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eh=(e,t,n)=>z(t,n).every(t=>e[t]),th=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>K.jsx(ln,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":R.allSides,children:$.map(o=>{let[s,c]=dm[o],l=3/t;return K.jsxs(`g`,{role:`button`,"aria-label":R.sides[o],"data-current":n.includes(o),onClick:()=>i(o),children:[z(t,o).map((n,i)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:s+.15+i%t*l*.9,y:c+.15+Math.floor(i/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":r.includes(n),fill:a(e[n]).background}),K.jsx(U,{letter:e[n],x:s+.15+(i%t*.9+.4)*l,y:c+.15+(Math.floor(i/t)*.9+.4)*l,size:.8*l})]},n)),K.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),nh=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?R.problems.tooMany(R.colours[t],n,r):R.problems[e],rh=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,a]=q.useState($[0]),[o,s]=q.useState(null),[c,l]=q.useState(null),[d,p]=q.useState(!1),[g,_]=q.useState(!1),[v,y]=q.useState(!1),[b,x]=q.useState(!1),[S,C]=q.useState(!1),[w,T]=q.useState([]),[E,D]=q.useState(!1),[O,k]=q.useState(null),j=H(n),te=z(n,i),ne=o??te.find(e=>!t[e])??null,N=c?.spots??[],re=d?c:null,ie=$.every(e=>eh(t,n,e)),F=$.indexOf(i),I=e=>{a(e),s(null),p(!1),x(!1),C(!1),T([]),D(!1),k(null)},L=()=>{I($[0]),l(null),x(!0)},ae=e=>{A(e.stickers),L(),T($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},oe=()=>{L(),k({numbers:{}})},se=e=>{let[r]=Object.keys(O.numbers);r?r===e?k({numbers:{}}):(A(em(t,r,e,n)),k({numbers:{[e]:1,[r]:2},isDone:!0})):k({numbers:{[e]:1}})},ce=O!==null&&!O.isDone,le=O?.numbers??{},ue=ce?se:I;return K.jsxs(K.Fragment,{children:[af()&&K.jsxs(rr,{children:[K.jsx(V,{variant:`outlined`,startIcon:K.jsx(dr,{}),onClick:()=>y(!0),children:R.camera.open}),K.jsx(np,{isOpen:v,order:$,cubeSize:n,onSee:e=>{A(e),l(null)},onDone:()=>{y(!1);let e=dp(ee().stickers[n],n);e?ae(e):(L(),C(!0))},onClose:()=>y(!1)})]}),K.jsx(th,{stickers:t,cubeSize:n,sides:b?Object.keys(le):[i],wrongSpots:N,onSelect:ue}),K.jsxs(dn,{"data-wrong":!!re,"aria-live":`polite`,children:[K.jsx(M,{variant:`subtitle1`,component:`h2`,children:re?R.problems.title:O?R.swap.title:E?R.moved.title:w.length>0?R.turned.title:S?R.camera.doneTitle:b?R.compare.title:R.sideTitle(F+1,R.sides[i])}),K.jsx(sn,{children:K.jsx(on,{children:(()=>{if(re)return nh(re);if(O?.isDone)return R.swap.done;if(O)return Object.keys(le).length>0?R.swap.second:R.swap.first;if(E)return`${R.moved.text} ${R.compare.text}`;if(w.length>0){let e=j?R.holdColours:R.sides,t=w.map(t=>e[t]).join(R.comma);return`${R.turned[j?`normal`:`mini`](t)} ${R.compare.text}`}return S?`${R.compare.text} ${R.camera.done}`:b?R.compare.text:R.howToHold[j?`normal`:`mini`][i]})()})})]}),b?K.jsx(um,{stickers:t,cubeSize:n,numbers:le,hasSwapped:O?.isDone,onSelect:ue}):K.jsxs(K.Fragment,{children:[K.jsxs(un,{children:[K.jsx(rs,{side:j?i:null,children:K.jsx(tr,{stickers:t,cubeSize:n,side:i,spots:te,spot:ne,wrongSpots:N,onChoose:s})}),K.jsxs(V,{disabled:!eh(t,n,i),onClick:()=>{A(cs(t,i)),s(null),l(null)},children:[K.jsx(ei,{}),R.turnSide]})]}),K.jsx(ar,{getNumLeft:e=>en(n)-h(t,e),onPaint:e=>{ne!==null&&(f(ne,e),s(null),l(null))}})]}),K.jsx(nr,{children:K.jsxs(u,{"data-spread":`true`,children:[K.jsx(V,{onClick:()=>{window.confirm(R.confirmClear)&&(m(),l(null),I($[0]))},children:R.clear}),ie&&!b&&K.jsx(V,{onClick:L,children:R.compare.button}),ie&&b&&!j&&K.jsx(V,{onClick:ce?L:oe,children:ce?R.swap.cancel:R.swap.button}),ie?K.jsx(V,{variant:`contained`,disabled:g,onClick:async()=>{let i=P(t,n),a=i&&dp(t,n);if(a&&!P(a.stickers,n))ae(a);else if(l(i),i)i.spots.length>0&&I(e(i.spots[0],n)),p(!0);else{_(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),p(!0)}_(!1)}},children:g?R.solving:R.solve}):K.jsx(V,{variant:eh(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(F+1),...$.slice(0,F)];I(e.find(e=>!eh(t,n,e))??e[0])},children:R.nextSide})]})})]})},ih={[nn]:ea,[rt]:aa,[l]:oo},ah=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=q.useSyncExternalStore(ne,ee);q.useEffect(()=>{n===5?or():ih[n]||b()},[n]);let i=async()=>{te(await y(r[n],n)),t(n)},a=ih[n],{title:o}=ut.screens[a?`own${n}`:`own`];return K.jsxs(g,{children:[K.jsx(cn,{title:o,onBack:e}),K.jsxs(ir,{children:[K.jsx(er,{children:K.jsx(ie,{sizes:T,value:n,onChange:s})}),a?K.jsx(a,{stickers:r[n],onChange:A,onClear:m,onSolve:i}):K.jsx(rh,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{ah as default};