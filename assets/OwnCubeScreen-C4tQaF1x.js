import{$n as e,Ar as t,Bi as n,Bn as r,Bs as i,Dr as a,Ei as o,Er as s,Fn as c,G as l,Ga as u,Hn as d,In as f,Ir as p,Jn as m,Ka as h,Ki as g,Kn as _,Ma as v,Mn as y,Mr as b,Nn as x,Nr as S,Ns as C,Oa as w,Or as T,Pn as E,Pr as D,Qn as ee,R as O,Rs as k,Sr as A,St as j,Ti as te,Tt as M,Un as N,Vn as P,W as ne,Wn as F,X as re,Xn as I,Yi as L,Yn as R,Zi as z,Zn as B,_r as ie,ar as ae,br as oe,ci as V,cl as se,dr as ce,er as H,f as U,h as le,hr as ue,il as de,jr as et,lr as tt,mr as nt,ni as rt,ol as it,or as at,p as ot,pr as st,qn as ct,rr as lt,tc as ut,tr as W,ur as dt,vi as G,vr as en,yc as tn,yr as nn,zn as rn}from"./index-DB0maZoE.js";import{n as an,r as on}from"./LessonText-xQZRrMrl.js";import{t as sn}from"./TopBar-DgLzJJTt.js";import{a as cn,c as ln,i as un,l as dn,n as er,o as tr,r as nr,s as rr,t as ir,u as ar}from"./SideEditor-BuQNSwPY.js";import{t as or}from"./drawSkewbSide-Czcvx3_4.js";import{i as sr,o as cr,r as lr,t as ur}from"./drawSquare1-EkTt0GyJ.js";var K=u(),dr=v([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ei=v(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ti=v(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=se(it(),1),ni=h.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${G} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${O} {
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
`,ri=h.div`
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
`,ii=h.div`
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
  ${G} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${O} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${G} {
      width: min(34vw, 50vh, 26rem);
    }
    ${O} {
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
`,ai=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(ni,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":V.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return K.jsxs(`g`,{role:`button`,"aria-label":V.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,onClick:()=>i(a),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:M(t[n]).background}),K.jsx(j,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),oi=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:a})=>{let o=e.big.draw(n);return K.jsx(ii,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":V.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:o.whole}),e.getSpots(n).map((n,s)=>{let{points:c,middle:l}=o.stickers[e.getPlace(n)],u=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":V.sticker(s+1,V.colours[u]??V.noColour),"aria-pressed":n===r,"data-empty":!u,"data-wrong":i.includes(n),onClick:()=>a(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(n))},children:[K.jsx(`polygon`,{points:c,fill:M(u).background}),K.jsx(j,{letter:u,x:l[0],y:l[1],size:e.signSize})]},n)})]})})},si=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(V.colours[t],n,r):i[e]??V.problems[e],ci=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=q.useState(o[0]),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,_]=q.useState(!1),[v,y]=q.useState(null),b=d??s(l).find(e=>!n[e])??null,x=p?.spots??[],S=h?p:null,C=!n.includes(null),w=o.indexOf(l),T=e=>s(e).every(e=>n[e]),E=e=>{u(e),f(null),_(!1),y(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ai,{puzzle:e,stickers:n,side:l,wrongSpots:x,onSelect:E}),K.jsxs(un,{"data-wrong":!!S,"aria-live":`polite`,children:[K.jsx(L,{variant:`subtitle1`,component:`h2`,children:S?V.problems.title:v?v.isMoved?V.moved.title:V.turned.title:c.sideTitle(w+1,V.sides[l])}),K.jsx(on,{children:K.jsx(an,{children:(()=>{if(S)return si(S,c);if(v){let e=v.sides.map(e=>V.sides[e]);return`${v.isMoved?V.moved.text:V.turned.mini(e.join(V.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(ri,{children:[K.jsx(oi,{puzzle:e,stickers:n,side:l,chosenSpot:b,wrongSpots:x,onChoose:f}),e.turnSide&&K.jsxs(g,{disabled:!T(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),y(null)},children:[K.jsx(ei,{}),V.turnSide]})]}),K.jsx(ir,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{b!==null&&(r(n.map((t,n)=>n===b?e:t)),f(null),m(null),y(null))}}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(g,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),E(o[0]))},children:V.clear}),C?K.jsx(g,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),E(o[0]),m(null),y(i)):(m(t),t?(t.spots.length>0&&E(e.getSide(t.spots[0])),_(!0)):a())},children:V.solve}):K.jsx(g,{variant:T(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(w+1),...o.slice(0,w)];E(e.find(e=>!T(e))??e[0])},children:V.nextSide})]})})]})},li={true:ot(!0,.78),false:ot(!1,.78)},ui={true:ot(!0,.8),false:ot(!1,.8)},J=.35,di={sides:a,colours:s,numOfColour:9,getSpots:et,getPlace:t,getSide:b,findProblem:T,putTogether:D,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*U+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,U+J]},draw:e=>li[S(e)]},big:{box:`-0.15 -0.15 3.3 ${U+.3}`,draw:e=>ui[S(e)]}},ea=e=>K.jsx(ci,{puzzle:di,getWords:()=>V.pyramid,...e}),ta=or(.2),na=or(.16),ra=3.35,ia={sides:nt,colours:st,numOfColour:5,getSpots:nn,getPlace:ie,getSide:en,findProblem:ue,putTogether:oe,turnSide:A,signSize:.75,net:{box:`-0.2 -0.2 ${4*ra+.05} ${3*ra+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ra)])),draw:()=>ta},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>na}},aa=e=>K.jsx(ci,{puzzle:ia,getWords:()=>({sideTitle:V.sideTitle,...V.skewb}),...e}),oa=h.div`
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
  ${G} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${O} {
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
`,sa=h.div`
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
  ${G} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${O} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ca=`#1b1f26`,la=1.95,ua={U:0,D:2*la},da=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ca,stroke:ca,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:le[cr(e)]}),K.jsx(j,{letter:cr(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),eo=e=>[...k(e)].map(e=>V.colours[cr(e)]).join(V.comma),to=({layer:e,placed:t,next:n,chosen:r,onChoose:a})=>{let o=t.findIndex(t=>t.layer===e),s=t.filter(t=>t.layer===e),c=s.reduce((e,{code:t})=>e+(i(t)?2:1),0),[l,u]=ur(e);return K.jsxs(`g`,{transform:`translate(${ua[e]} 0)`,children:[Array.from({length:12-c},(t,r)=>{let i=c+r,{body:a}=sr({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),s.map((e,t)=>{let n=sr(e),i=o+t;return K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":V.sticker(i+1,eo(e.code)),"aria-pressed":r===i,onClick:()=>a(i),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(i))},children:K.jsx(da,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:sr(t[r]).body}),K.jsx(`line`,{x1:l[0],y1:l[1],x2:u[0],y2:u[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},no={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ro=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:a})=>K.jsx(`button`,{type:`button`,"aria-label":eo(e),"aria-disabled":r,disabled:n,onClick:()=>a(e),children:K.jsx(`svg`,{viewBox:no[t],"aria-hidden":!0,children:K.jsx(da,{drawing:sr({name:k(e),layer:t,start:i(e)?-.5:0})})})}),io=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:lr(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:le[cr(e)],stroke:ca,strokeWidth:.02},r))}),ao=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oo=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let a=V.square1,{placed:o,next:s}=ce(e),c=dt(e),[l,u]=q.useState(o.length>0),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,_]=q.useState(!1),v=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),f(null),m(null)},y=n=>{if(m(null),d===null||d===n){f(d===n?null:n);return}let[r,a]=[d,n].map(e=>o[e].code);i(r)===i(a)?(t(ao(e,d,n)),f(null)):f(n)},b=e=>d===null?!s||!tt(e,s):i(e)!==i(o[d].code),x=e=>{b(e)?m(d===null?`overCut`:`otherSize`):v(d??o.length,e)},S=()=>{let t=e.findLastIndex(Boolean);v(t,null)},C=()=>{window.confirm(a.confirmClear)&&(n(),f(null),m(null),u(!1))},w=async()=>{_(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),m(`failed`)}_(!1)},T=l?d===null?s?s.layer===`U`?`upper`:`lower`:c?`compare`:`middle`:s?`correct`:`swap`:`hold`,E=(d===null?s:o[d])?.layer??`U`,D=l&&!!s;return K.jsxs(K.Fragment,{children:[l&&K.jsx(oa,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*la} ${2*la}`,role:`group`,"aria-label":a.layers,children:[...`UD`].map(e=>K.jsx(to,{layer:e,placed:o,next:l&&d===null?s:null,chosen:d,onChoose:y},e))})}),K.jsxs(un,{"data-wrong":!!p,"aria-live":`polite`,children:[K.jsx(L,{variant:`subtitle1`,component:`h2`,children:p?V.problems.title:a.steps[T].title}),K.jsx(on,{children:K.jsx(an,{children:p?a.problems[p]??V.problems[p]:a.steps[T].text})})]}),D&&K.jsx(sa,{dir:`ltr`,role:`group`,"aria-label":a.pieces,children:at.flat().map(t=>K.jsx(ro,{code:t,layer:E,isUsed:e.includes(t),isBlocked:b(t),onChoose:x},t))}),l&&!D&&K.jsx(sa,{"data-count":`2`,role:`group`,"aria-label":a.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[ae]===t,onClick:()=>v(ae,t),children:[K.jsx(io,{isTurned:t===`turned`}),a.middle[t]]},t))}),!l&&K.jsx(sa,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(io,{isTurned:e}),e?a.orLikeThis:a.likeThis]},e))}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(g,{onClick:C,children:V.clear}),o.length>0&&K.jsx(g,{onClick:S,children:a.undo}),!l&&K.jsx(g,{variant:`contained`,onClick:()=>u(!0),children:a.ready}),c&&K.jsx(g,{variant:`contained`,disabled:h,onClick:w,children:h?V.solving:V.solve})]})})]})},so=.76,co=100*so,lo=h.div`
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

  ${O} {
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
`,uo=h.div`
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

  ${O} {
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
`,es=h.div`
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
`,ts=h.div`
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
`,ns=h.div`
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
`,rs=({side:e,children:t})=>{let{top:n,...r}=e?ee(e):{};return K.jsxs(ns,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:M(n),children:V.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:M(t)},e))]})},is=[0,1,2,3],as=e=>{let t=e.length/F.length;return F.map((n,r)=>e.slice(r*t,(r+1)*t))},os=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return os(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ss=e=>is.map(t=>os(e,t)),cs=(e,t)=>as(e).flatMap((e,n)=>F[n]===t?os(e):e),ls=F.reduce(e=>e.flatMap(e=>is.map(t=>[...e,t])),[[]]),us=e=>e.every(e=>e===0)?0:new Set(e).size,ds=e=>e>3?10:4,ec=(e,t)=>{if(!F.every(n=>H(t,n).every(t=>e[t])))return null;let n=as(e).map(ss),r=e=>R(e.all,t)===null,i=ls.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:m(r,t),numHolds:us(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ds(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=F.filter(n=>H(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tc={F:[108,196,32],B:[54,158,212]},nc=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rc=.04,ic=.004,X=e=>{let t=e.map(nc),n=rc*Math.max(...t,ic),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ac=e=>Math.log(e.map(nc).reduce((e,t)=>e+t,0)/3+rc),oc=e=>Object.fromEntries(N.map(t=>[t,X(e[t])])),sc=oc(Y),cc=[{...Y,...tc},{...Y,F:tc.F},{...Y,B:tc.B}].map(oc),lc=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},uc=e=>e.reduce((e,t)=>e+t,0),Z=e=>uc(e)/e.length,dc=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),el=(e,t)=>e.map((e,n)=>e-t[n]),tl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=el(e,t);return n*n+r*r},nl=(e,t)=>e.filter(e=>lt(Number(e),t)),rl=.15,il=(e,t,n)=>{if(!W(n))return()=>0;let r=B(t,n),i=I(n,r);if(!e[i])return()=>0;let a=ac(e[t])-ac(e[i]);return e=>{let t=ac(Y[e])-ac(Y[r]);return rl*(a-t)**2}},al=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return N.reduce((e,t)=>r(t)<r(e)?t:e)},ol=(t,n)=>t.length===N.length*e(n),sl=(e,t=sc)=>Object.fromEntries(N.map(n=>[n,tl(t[n],e)])),cl=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ll=.6,ul=3,dl=(e,t,n)=>{let r=Object.keys(e);if(ol(r,n))return sl(el(dc(Object.values(e),Z),dc(Object.values(sc),Z)));let i=nl(r,n),a=a=>uc(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?ul*o(B(r,n)):Math.min(...N.map(o))})),o=(e,t)=>cl.map(t=>sl(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sc,0).concat(cc.flatMap(e=>o(e,ll))).reduce((e,t)=>t.cost<e.cost?t:e).known},eu=(t,n,r)=>{let i=Object.keys(t),a=nl(i,r),o=(e,i)=>a.includes(e)&&B(e,r)!==i?1/0:Q(t[e],n[i]),s=Object.fromEntries(N.map(t=>[t,e(r)])),c={};for(let e of a)c[e]=B(e,r),s[c[e]]--;i.flatMap(e=>N.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let l=(e,t)=>{let n={gain:-1/0};for(let r of i){if(c[r]!==e)continue;let i=o(r,e)-o(r,t);i>n.gain&&(n={gain:i,spot:r,to:t})}return n},u=()=>{for(let e of N)for(let t of N){if(e===t)continue;let n=[l(e,t),l(t,e)],r=N.filter(n=>![e,t].includes(n)).map(r=>[n[0],l(t,r),l(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=u();e;e=u())e.forEach(({spot:e,to:t})=>c[e]=t);return c},tu=4,nu=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,il(e,n,t)])),a=dl(n,i,t),o=ol(r,t),s={};for(let e=0;e<(o?tu:1);e++)s=o?eu(n,a,t):Object.fromEntries(r.map(e=>[e,al(n[e],a,i[e])])),a=Object.fromEntries(N.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dc(t.map(e=>n[e]),lc)]:[e,a[e]]}));for(let e of nl(r,t))s[e]=B(e,t);return s},ru=`URL`,iu=(e,t)=>{let n=X(e),[r]=cc;if(al(n,r)===t)return!1;let i=al(n,sc);return i===t||ru.includes(i)&&ru.includes(t)?!1:![i,t].includes(`D`)},au=20,ou=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<au},su=.15,cu=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ss(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<su))},lu=.4,uu=.25,du=.5,ed=.6,td=[.05,.2],nd=[.85,1],rd=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>uc(e)-uc(t))},id=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ad=200,od=245,sd=e=>{let t=id(e,td),n=id(e,nd),r=n.map((e,n)=>e>od?1:nc(e)-nc(t[n]));return Math.max(...n)>ad&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cd=(e,t,n,r)=>{let i=i=>rd(e,t,n,r,i);return sd(i(du))?id(i(ed),td):id(i(lu),[uu,.75])},ld=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(H(t,n).map((n,i)=>[n,cd(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ud,save:dd,subscribe:ef}=de(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tf=()=>ud().hand,nf=()=>dd({hand:tf()===`left`?`right`:`left`}),rf=ef,af=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,of=[`NotAllowedError`,`SecurityError`],sf=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(of.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cf=e=>32*Math.max(3,e),lf=250,uf=[1,2],df=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=so*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ep=(e,t,n,r)=>{if(t.length>0&&ou(e,t.at(-1)))return`sameSide`;let i=I(n,r);return i===null?cu(e,t)?`shownSide`:null:iu(e[i],r)?`otherSide`:null},tp=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=q.useRef(null),s=q.useRef(null),{state:c,isBack:l}=sf(a),u=q.useSyncExternalStore(rf,tf),[d,f]=q.useState(null),p=d??(l?2:1),[m,h]=q.useState([]),[_,v]=q.useState({}),[y,b]=q.useState(null),x=e[m.length],S=x?H(t,x):[];q.useEffect(()=>{if(c!==`on`||!x)return;let e=setInterval(()=>{let e=df(a.current,s.current,p);if(!e)return;let n=ld(e,t,x);v(nu(Object.assign({},...m,n),t)),ep(n,m,t,x)||b(null)},lf);return()=>clearInterval(e)},[c,t,x,m,p]);let C=()=>{let i=df(a.current,s.current,p);if(!i)return;let o=ld(i,t,x),c=ep(o,m,t,x);if(!y&&c){b(c);return}b(null);let l=[...m,o];n(nu(Object.assign({},...l),t)),l.length===e.length?r():h(l)},T=()=>{b(null),h(m.slice(0,-1))},E=c===`on`,D=V.howToHold[W(t)?`normal`:`mini`][x];return K.jsxs(lo,{children:[K.jsxs(`header`,{children:[K.jsx(L,{variant:`h6`,component:`h2`,children:V.sideTitle(m.length+1,V.sides[x])}),K.jsxs(`div`,{children:[E&&K.jsx(te,{exclusive:!0,size:`small`,color:`primary`,value:p,"aria-label":V.camera.zoom,onChange:(e,t)=>t&&f(t),children:uf.map(e=>K.jsx(o,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(z,{"aria-label":V.camera.close,onClick:i,children:K.jsx(w,{})})]})]}),K.jsx(on,{as:`p`,"data-doubtful":!!y,"aria-live":`polite`,children:K.jsx(an,{children:E?y===`sameSide`?`${V.camera.sameSide} ${D}`:y===`shownSide`?V.camera.shownSide:y?V.camera.otherSide(V.holdColours[x]):D:V.camera[c]})}),K.jsxs(es,{children:[K.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${p})`}}),K.jsx(`canvas`,{ref:s,width:cf(t),height:cf(t),hidden:!0}),E&&K.jsx(rs,{side:W(t)?x:null,children:K.jsx(ts,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:S.map(e=>K.jsx(`span`,{children:_[e]&&K.jsx(`i`,{style:M(_[e])})},e))})})]}),K.jsxs(uo,{"data-hand":u,dir:`ltr`,children:[K.jsx(g,{variant:`contained`,size:`large`,startIcon:K.jsx(dr,{}),disabled:!E,onClick:C,children:y?V.camera.takeAnyway:V.camera.take}),K.jsx(z,{"aria-label":V.camera.otherHand,title:V.camera.otherHand,onClick:nf,children:K.jsx(ti,{})}),K.jsx(g,{disabled:m.length===0,onClick:T,children:V.camera.previous})]}),K.jsxs(L,{variant:`body2`,color:`text.secondary`,children:[W(t)&&V.camera.edges,!W(t)&&m.length>0&&V.camera.anyOrder,` `,m.length===0&&`${V.camera.fit} ${V.camera.private}`,K.jsx(`span`,{children:V.camera.shiny})]})]})},np=({isOpen:e,...t})=>K.jsx(n,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tp,{...t})}),rp=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ip=(e,t,n)=>n===0?e:ip(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ap=e=>rp.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ip(H(e,t),e,r)}))),op=F.indexOf(`F`),sp=[...`RUDLB`].map(e=>F.indexOf(e)),cp=3,lp=(e,t,n)=>{let r=[],i=e[op][0].map(()=>null),a=F.map(()=>i);a[op]=e[op][0];let o=(s,c,l,u)=>{if(s===sp.length){let e=a.flat();r.push({stickers:e,numWrong:m(e,t),numMoved:u,numHolds:us(l)});return}let d=sp[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,ct(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sp,[0],0),r},up=(e,t)=>{let n=as(e).map(ss),r=t>2?cp:0;for(let e=0;e<=r;e++){let[r]=lp(n,t,e).filter(({numWrong:e})=>e<=ds(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dp=(e,t)=>{let n=ec(e,t),r=F.every(n=>H(t,n).every(t=>e[t]));if(W(t)||!r)return n;let i=n?.stickers??e;if(!R(i,t))return n;let a=up(e,t);return a&&(a.numWrong<m(i,t)||!R(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},em=(e,t,n,r)=>{let i=ap(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ec(s,r);return c&&!R(c.stickers,r)?c.stickers:s},tm=h.div`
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

  ${O} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nm=.87,rm=.42,im=[0,1],am={top:{start:[0,-2*rm],row:[nm,rm],column:[-.87,rm]},before:{start:[-.87,-.42],row:[nm,rm],column:im},next:{start:[0,0],row:[nm,-.42],column:im}},om=`#16181c`,sm=.09,cm=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lm=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=cm(am[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:om,stroke:om}),e.map((e,t)=>{let[i,o]=[sm,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=M(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),K.jsx(j,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:o,cy:s,r:.17}),K.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},um=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(tm,{dir:`ltr`,children:ap(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:W(t)?M(o):null,children:W(t)?V.onTop[o]:V.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":V.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:K.jsx(lm,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dm={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eh=(e,t,n)=>H(t,n).every(t=>e[t]),th=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>K.jsx(cn,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":V.allSides,children:$.map(a=>{let[o,s]=dm[a],c=3/t;return K.jsxs(`g`,{role:`button`,"aria-label":V.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[H(t,a).map((n,i)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:M(e[n]).background}),K.jsx(j,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),K.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),nh=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?V.problems.tooMany(V.colours[t],n,r):V.problems[e],rh=({stickers:t,cubeSize:n,onSolve:i})=>{let[a,o]=q.useState($[0]),[s,c]=q.useState(null),[l,u]=q.useState(null),[d,p]=q.useState(!1),[m,h]=q.useState(!1),[v,y]=q.useState(!1),[b,x]=q.useState(!1),[S,C]=q.useState(!1),[w,T]=q.useState([]),[D,ee]=q.useState(!1),[O,k]=q.useState(null),A=W(n),j=H(n,a),te=s??j.find(e=>!t[e])??null,M=l?.spots??[],N=d?l:null,F=$.every(e=>eh(t,n,e)),re=$.indexOf(a),I=e=>{o(e),c(null),p(!1),x(!1),C(!1),T([]),ee(!1),k(null)},z=()=>{I($[0]),u(null),x(!0)},ie=e=>{P(e.stickers),z(),T($.filter(t=>e.sides.includes(t))),ee(!!e.isMoved)},ae=()=>{z(),k({numbers:{}})},oe=e=>{let[r]=Object.keys(O.numbers);r?r===e?k({numbers:{}}):(P(em(t,r,e,n)),k({numbers:{[e]:1,[r]:2},isDone:!0})):k({numbers:{[e]:1}})},se=O!==null&&!O.isDone,ce=O?.numbers??{},U=se?oe:I;return K.jsxs(K.Fragment,{children:[af()&&K.jsxs(nr,{children:[K.jsx(g,{variant:`outlined`,startIcon:K.jsx(dr,{}),onClick:()=>y(!0),children:V.camera.open}),K.jsx(np,{isOpen:v,order:$,cubeSize:n,onSee:e=>{P(e),u(null)},onDone:()=>{y(!1);let e=dp(f().stickers[n],n);e?ie(e):(z(),C(!0))},onClose:()=>y(!1)})]}),K.jsx(th,{stickers:t,cubeSize:n,sides:b?Object.keys(ce):[a],wrongSpots:M,onSelect:U}),K.jsxs(un,{"data-wrong":!!N,"aria-live":`polite`,children:[K.jsx(L,{variant:`subtitle1`,component:`h2`,children:N?V.problems.title:O?V.swap.title:D?V.moved.title:w.length>0?V.turned.title:S?V.camera.doneTitle:b?V.compare.title:V.sideTitle(re+1,V.sides[a])}),K.jsx(on,{children:K.jsx(an,{children:(()=>{if(N)return nh(N);if(O?.isDone)return V.swap.done;if(O)return Object.keys(ce).length>0?V.swap.second:V.swap.first;if(D)return`${V.moved.text} ${V.compare.text}`;if(w.length>0){let e=A?V.holdColours:V.sides,t=w.map(t=>e[t]).join(V.comma);return`${V.turned[A?`normal`:`mini`](t)} ${V.compare.text}`}return S?`${V.compare.text} ${V.camera.done}`:b?V.compare.text:V.howToHold[A?`normal`:`mini`][a]})()})})]}),b?K.jsx(um,{stickers:t,cubeSize:n,numbers:ce,hasSwapped:O?.isDone,onSelect:U}):K.jsxs(K.Fragment,{children:[K.jsxs(ln,{children:[K.jsx(rs,{side:A?a:null,children:K.jsx(er,{stickers:t,cubeSize:n,side:a,spots:j,spot:te,wrongSpots:M,onChoose:c})}),K.jsxs(g,{disabled:!eh(t,n,a),onClick:()=>{P(cs(t,a)),c(null),u(null)},children:[K.jsx(ei,{}),V.turnSide]})]}),K.jsx(ir,{getNumLeft:r=>e(n)-_(t,r),onPaint:e=>{te!==null&&(r(te,e),c(null),u(null))}})]}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(g,{onClick:()=>{window.confirm(V.confirmClear)&&(E(),u(null),I($[0]))},children:V.clear}),F&&!b&&K.jsx(g,{onClick:z,children:V.compare.button}),F&&b&&!A&&K.jsx(g,{onClick:se?z:ae,children:se?V.swap.cancel:V.swap.button}),F?K.jsx(g,{variant:`contained`,disabled:m,onClick:async()=>{let e=R(t,n),r=e&&dp(t,n);if(r&&!R(r.stickers,n))ie(r);else if(u(e),e)e.spots.length>0&&I(B(e.spots[0],n)),p(!0);else{h(!0);try{await i()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),p(!0)}h(!1)}},children:m?V.solving:V.solve}):K.jsx(g,{variant:eh(t,n,a)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(re+1),...$.slice(0,re)];I(e.find(e=>!eh(t,n,e))??e[0])},children:V.nextSide})]})})]})},ih={[tn]:ea,[ut]:aa,[C]:oo},ah=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=q.useSyncExternalStore(d,f);q.useEffect(()=>{n===5?ar():ih[n]||p()},[n]);let i=async()=>{rn(await c(r[n],n)),t(n)},a=ih[n],{title:o}=rt.screens[a?`own${n}`:`own`];return K.jsxs(l,{children:[K.jsx(sn,{title:o,onBack:e}),K.jsxs(rr,{children:[K.jsx(dn,{children:K.jsx(re,{sizes:y,value:n,onChange:x})}),a?K.jsx(a,{stickers:r[n],onChange:P,onClear:E,onSolve:i}):K.jsx(rh,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{ah as default};