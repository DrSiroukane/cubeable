import{$n as e,$s as t,Ar as n,Bn as r,Da as i,Dr as a,Er as o,Fn as s,Fr as c,Ga as l,Gi as u,Gn as d,Hn as f,Is as p,Ji as m,Jn as h,Kn as g,L as _,Mn as v,Mr as y,Nn as b,Nr as x,Pn as S,Qn as C,Rn as w,Rs as T,Ti as E,Tr as D,U as O,Un as k,Vn as ee,W as te,Wa as ne,Xi as A,Xn as j,Y as M,Yn as N,Zn as re,_c as P,_i as F,_r as I,ar as ie,cr as ae,er as L,f as R,fr as z,gr as oe,h as se,il as ce,ir as B,ja as V,jn as le,jr as ue,js as de,kr as et,lr as tt,mr as nt,nl as rt,nr as it,ol as at,p as H,pr as ot,qn as st,si as U,ti as ct,ur as lt,vr as ut,wi as dt,wt as W,xr as en,xt as G,yr as tn,zi as nn,zn as rn}from"./index-Bz_xNw1m.js";import{n as an,r as on}from"./LessonText-TuVS6IR4.js";import{t as sn}from"./TopBar-BhLbLOYd.js";import{a as cn,c as ln,i as un,l as dn,n as er,o as tr,r as nr,s as rr,t as ir,u as ar}from"./SideEditor-D_UIp4vb.js";import{t as or}from"./drawSkewbSide-Czcvx3_4.js";import{a as sr,i as cr,r as lr,t as ur}from"./drawSquare1-lJFIGvid.js";var K=ne(),dr=V([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ei=V(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ti=V(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=at(ce(),1),ni=l.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${F} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${_} {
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
`,ri=l.div`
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
`,ii=l.div`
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
  ${F} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${_} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${F} {
      width: min(34vw, 50vh, 26rem);
    }
    ${_} {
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
`,ai=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(ni,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":U.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return K.jsxs(`g`,{role:`button`,"aria-label":U.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,onClick:()=>i(a),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:W(t[n]).background}),K.jsx(G,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),oi=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:a})=>{let o=e.big.draw(n);return K.jsx(ii,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":U.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:o.whole}),e.getSpots(n).map((n,s)=>{let{points:c,middle:l}=o.stickers[e.getPlace(n)],u=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":U.sticker(s+1,U.colours[u]??U.noColour),"aria-pressed":n===r,"data-empty":!u,"data-wrong":i.includes(n),onClick:()=>a(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(n))},children:[K.jsx(`polygon`,{points:c,fill:W(u).background}),K.jsx(G,{letter:u,x:l[0],y:l[1],size:e.signSize})]},n)})]})})},si=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(U.colours[t],n,r):i[e]??U.problems[e],ci=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,d]=q.useState(o[0]),[f,p]=q.useState(null),[h,g]=q.useState(null),[_,v]=q.useState(!1),[y,b]=q.useState(null),x=f??s(l).find(e=>!n[e])??null,S=h?.spots??[],C=_?h:null,w=!n.includes(null),T=o.indexOf(l),E=e=>s(e).every(e=>n[e]),D=e=>{d(e),p(null),v(!1),b(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ai,{puzzle:e,stickers:n,side:l,wrongSpots:S,onSelect:D}),K.jsxs(un,{"data-wrong":!!C,"aria-live":`polite`,children:[K.jsx(m,{variant:`subtitle1`,component:`h2`,children:C?U.problems.title:y?y.isMoved?U.moved.title:U.turned.title:c.sideTitle(T+1,U.sides[l])}),K.jsx(on,{children:K.jsx(an,{children:(()=>{if(C)return si(C,c);if(y){let e=y.sides.map(e=>U.sides[e]);return`${y.isMoved?U.moved.text:U.turned.mini(e.join(U.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(ri,{children:[K.jsx(oi,{puzzle:e,stickers:n,side:l,chosenSpot:x,wrongSpots:S,onChoose:p}),e.turnSide&&K.jsxs(u,{disabled:!E(l),onClick:()=>{r(e.turnSide(n,l)),p(null),g(null),b(null)},children:[K.jsx(ei,{}),U.turnSide]})]}),K.jsx(ir,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{x!==null&&(r(n.map((t,n)=>n===x?e:t)),p(null),g(null),b(null))}}),K.jsx(tr,{children:K.jsxs(O,{"data-spread":`true`,children:[K.jsx(u,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),g(null),D(o[0]))},children:U.clear}),w?K.jsx(u,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),D(o[0]),g(null),b(i)):(g(t),t?(t.spots.length>0&&D(e.getSide(t.spots[0])),v(!0)):a())},children:U.solve}):K.jsx(u,{variant:E(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(T+1),...o.slice(0,T)];D(e.find(e=>!E(e))??e[0])},children:U.nextSide})]})})]})},li={true:H(!0,.78),false:H(!1,.78)},ui={true:H(!0,.8),false:H(!1,.8)},J=.35,di={sides:o,colours:D,numOfColour:9,getSpots:n,getPlace:et,getSide:ue,findProblem:a,putTogether:x,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*R+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,R+J]},draw:e=>li[y(e)]},big:{box:`-0.15 -0.15 3.3 ${R+.3}`,draw:e=>ui[y(e)]}},ea=e=>K.jsx(ci,{puzzle:di,getWords:()=>U.pyramid,...e}),ta=or(.2),na=or(.16),ra=3.35,ia={sides:ot,colours:z,numOfColour:5,getSpots:ut,getPlace:oe,getSide:I,findProblem:nt,putTogether:tn,turnSide:en,signSize:.75,net:{box:`-0.2 -0.2 ${4*ra+.05} ${3*ra+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ra)])),draw:()=>ta},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>na}},aa=e=>K.jsx(ci,{puzzle:ia,getWords:()=>({sideTitle:U.sideTitle,...U.skewb}),...e}),oa=l.div`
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
  ${F} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${_} {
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
`,sa=l.div`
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
  ${F} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${_} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ca=`#1b1f26`,la=1.95,ua={U:0,D:2*la},da=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ca,stroke:ca,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:se[sr(e)]}),K.jsx(G,{letter:sr(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),eo=e=>[...p(e)].map(e=>U.colours[sr(e)]).join(U.comma),to=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(T(t)?2:1),0),[c,l]=ur(e);return K.jsxs(`g`,{transform:`translate(${ua[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=cr({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=cr(e),o=a+t;return K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":U.sticker(o+1,eo(e.code)),"aria-pressed":r===o,onClick:()=>i(o),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(o))},children:K.jsx(da,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:cr(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},no={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ro=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":eo(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:no[t],"aria-hidden":!0,children:K.jsx(da,{drawing:cr({name:p(e),layer:t,start:T(e)?-.5:0})})})}),io=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:lr(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:se[sr(e)],stroke:ca,strokeWidth:.02},r))}),ao=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oo=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=U.square1,{placed:a,next:o}=lt(e),s=tt(e),[c,l]=q.useState(a.length>0),[d,f]=q.useState(null),[p,h]=q.useState(null),[g,_]=q.useState(!1),v=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),f(null),h(null)},y=n=>{if(h(null),d===null||d===n){f(d===n?null:n);return}let[r,i]=[d,n].map(e=>a[e].code);T(r)===T(i)?(t(ao(e,d,n)),f(null)):f(n)},b=e=>d===null?!o||!ae(e,o):T(e)!==T(a[d].code),x=e=>{b(e)?h(d===null?`overCut`:`otherSize`):v(d??a.length,e)},S=()=>{let t=e.findLastIndex(Boolean);v(t,null)},C=()=>{window.confirm(i.confirmClear)&&(n(),f(null),h(null),l(!1))},w=async()=>{_(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),h(`failed`)}_(!1)},E=c?d===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,D=(d===null?o:a[d])?.layer??`U`,k=c&&!!o;return K.jsxs(K.Fragment,{children:[c&&K.jsx(oa,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*la} ${2*la}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(to,{layer:e,placed:a,next:c&&d===null?o:null,chosen:d,onChoose:y},e))})}),K.jsxs(un,{"data-wrong":!!p,"aria-live":`polite`,children:[K.jsx(m,{variant:`subtitle1`,component:`h2`,children:p?U.problems.title:i.steps[E].title}),K.jsx(on,{children:K.jsx(an,{children:p?i.problems[p]??U.problems[p]:i.steps[E].text})})]}),k&&K.jsx(sa,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:ie.flat().map(t=>K.jsx(ro,{code:t,layer:D,isUsed:e.includes(t),isBlocked:b(t),onChoose:x},t))}),c&&!k&&K.jsx(sa,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[B]===t,onClick:()=>v(B,t),children:[K.jsx(io,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&K.jsx(sa,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(io,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(tr,{children:K.jsxs(O,{"data-spread":`true`,children:[K.jsx(u,{onClick:C,children:U.clear}),a.length>0&&K.jsx(u,{onClick:S,children:i.undo}),!c&&K.jsx(u,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&K.jsx(u,{variant:`contained`,disabled:g,onClick:w,children:g?U.solving:U.solve})]})})]})},so=.76,co=100*so,lo=l.div`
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

  ${_} {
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
`,uo=l.div`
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

  ${_} {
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
`,es=l.div`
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
`,ts=l.div`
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
`,ns=l.div`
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
`,rs=({side:e,children:t})=>{let{top:n,...r}=e?re(e):{};return K.jsxs(ns,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:W(n),children:U.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:W(t)},e))]})},is=[0,1,2,3],as=e=>{let t=e.length/k.length;return k.map((n,r)=>e.slice(r*t,(r+1)*t))},os=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return os(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ss=e=>is.map(t=>os(e,t)),cs=(e,t)=>as(e).flatMap((e,n)=>k[n]===t?os(e):e),ls=k.reduce(e=>e.flatMap(e=>is.map(t=>[...e,t])),[[]]),us=e=>e.every(e=>e===0)?0:new Set(e).size,ds=e=>e>3?10:4,ec=(t,n)=>{if(!k.every(r=>e(n,r).every(e=>t[e])))return null;let r=as(t).map(ss),i=e=>h(e.all,n)===null,a=ls.map(e=>{let t=e.flatMap((e,t)=>r[t][e]);return{all:t,numWrong:st(t,n),numHolds:us(e)}}),[o]=a;if(i(o))return null;let s=Math.min(...a.map(({numWrong:e})=>e));if(s>ds(n))return null;let c=a.filter(({numWrong:e})=>e===s).sort((e,t)=>e.numHolds-t.numHolds),l=c.find(i)??c[0],u=k.filter(r=>e(n,r).some(e=>l.all[e]!==t[e]));return u.length===0?null:{stickers:l.all,sides:u}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tc={F:[108,196,32],B:[54,158,212]},nc=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rc=.04,ic=.004,X=e=>{let t=e.map(nc),n=rc*Math.max(...t,ic),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ac=e=>Math.log(e.map(nc).reduce((e,t)=>e+t,0)/3+rc),oc=e=>Object.fromEntries(f.map(t=>[t,X(e[t])])),sc=oc(Y),cc=[{...Y,...tc},{...Y,F:tc.F},{...Y,B:tc.B}].map(oc),lc=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},uc=e=>e.reduce((e,t)=>e+t,0),Z=e=>uc(e)/e.length,dc=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),el=(e,t)=>e.map((e,n)=>e-t[n]),tl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=el(e,t);return n*n+r*r},nl=(e,t)=>e.filter(e=>it(Number(e),t)),rl=.15,il=(e,t,n)=>{if(!L(n))return()=>0;let r=j(t,n),i=N(n,r);if(!e[i])return()=>0;let a=ac(e[t])-ac(e[i]);return e=>{let t=ac(Y[e])-ac(Y[r]);return rl*(a-t)**2}},al=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return f.reduce((e,t)=>r(t)<r(e)?t:e)},ol=(e,t)=>e.length===f.length*C(t),sl=(e,t=sc)=>Object.fromEntries(f.map(n=>[n,tl(t[n],e)])),cl=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ll=.6,ul=3,dl=(e,t,n)=>{let r=Object.keys(e);if(ol(r,n))return sl(el(dc(Object.values(e),Z),dc(Object.values(sc),Z)));let i=nl(r,n),a=a=>uc(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?ul*o(j(r,n)):Math.min(...f.map(o))})),o=(e,t)=>cl.map(t=>sl(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sc,0).concat(cc.flatMap(e=>o(e,ll))).reduce((e,t)=>t.cost<e.cost?t:e).known},eu=(e,t,n)=>{let r=Object.keys(e),i=nl(r,n),a=(r,a)=>i.includes(r)&&j(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(f.map(e=>[e,C(n)])),s={};for(let e of i)s[e]=j(e,n),o[s[e]]--;r.flatMap(e=>f.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of f)for(let t of f){if(e===t)continue;let n=[c(e,t),c(t,e)],r=f.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},tu=4,nu=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,il(e,n,t)])),a=dl(n,i,t),o=ol(r,t),s={};for(let e=0;e<(o?tu:1);e++)s=o?eu(n,a,t):Object.fromEntries(r.map(e=>[e,al(n[e],a,i[e])])),a=Object.fromEntries(f.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dc(t.map(e=>n[e]),lc)]:[e,a[e]]}));for(let e of nl(r,t))s[e]=j(e,t);return s},ru=`URL`,iu=(e,t)=>{let n=X(e),[r]=cc;if(al(n,r)===t)return!1;let i=al(n,sc);return i===t||ru.includes(i)&&ru.includes(t)?!1:![i,t].includes(`D`)},au=20,ou=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<au},su=.15,cu=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ss(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<su))},lu=.4,uu=.25,du=.5,ed=.6,td=[.05,.2],nd=[.85,1],rd=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>uc(e)-uc(t))},id=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ad=200,od=245,sd=e=>{let t=id(e,td),n=id(e,nd),r=n.map((e,n)=>e>od?1:nc(e)-nc(t[n]));return Math.max(...n)>ad&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cd=(e,t,n,r)=>{let i=i=>rd(e,t,n,r,i);return sd(i(du))?id(i(ed),td):id(i(lu),[uu,.75])},ld=(t,n,r)=>{let i=t.width/n;return Object.fromEntries(e(n,r).map((e,r)=>[e,cd(t,r%n*i,Math.floor(r/n)*i,i)]))},{get:ud,save:dd,subscribe:ef}=rt(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tf=()=>ud().hand,nf=()=>dd({hand:tf()===`left`?`right`:`left`}),rf=ef,af=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,of=[`NotAllowedError`,`SecurityError`],sf=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(of.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cf=e=>32*Math.max(3,e),lf=250,uf=[1,2],df=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=so*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ep=(e,t,n,r)=>{if(t.length>0&&ou(e,t.at(-1)))return`sameSide`;let i=N(n,r);return i===null?cu(e,t)?`shownSide`:null:iu(e[i],r)?`otherSide`:null},tp=({order:t,cubeSize:n,onSee:r,onDone:a,onClose:o})=>{let s=q.useRef(null),c=q.useRef(null),{state:l,isBack:d}=sf(s),f=q.useSyncExternalStore(rf,tf),[p,h]=q.useState(null),g=p??(d?2:1),[_,v]=q.useState([]),[y,b]=q.useState({}),[x,S]=q.useState(null),C=t[_.length],w=C?e(n,C):[];q.useEffect(()=>{if(l!==`on`||!C)return;let e=setInterval(()=>{let e=df(s.current,c.current,g);if(!e)return;let t=ld(e,n,C);b(nu(Object.assign({},..._,t),n)),ep(t,_,n,C)||S(null)},lf);return()=>clearInterval(e)},[l,n,C,_,g]);let T=()=>{let e=df(s.current,c.current,g);if(!e)return;let i=ld(e,n,C),o=ep(i,_,n,C);if(!x&&o){S(o);return}S(null);let l=[..._,i];r(nu(Object.assign({},...l),n)),l.length===t.length?a():v(l)},D=()=>{S(null),v(_.slice(0,-1))},O=l===`on`,k=U.howToHold[L(n)?`normal`:`mini`][C];return K.jsxs(lo,{children:[K.jsxs(`header`,{children:[K.jsx(m,{variant:`h6`,component:`h2`,children:U.sideTitle(_.length+1,U.sides[C])}),K.jsxs(`div`,{children:[O&&K.jsx(dt,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":U.camera.zoom,onChange:(e,t)=>t&&h(t),children:uf.map(e=>K.jsx(E,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(A,{"aria-label":U.camera.close,onClick:o,children:K.jsx(i,{})})]})]}),K.jsx(on,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:K.jsx(an,{children:O?x===`sameSide`?`${U.camera.sameSide} ${k}`:x===`shownSide`?U.camera.shownSide:x?U.camera.otherSide(U.holdColours[C]):k:U.camera[l]})}),K.jsxs(es,{children:[K.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${g})`}}),K.jsx(`canvas`,{ref:c,width:cf(n),height:cf(n),hidden:!0}),O&&K.jsx(rs,{side:L(n)?C:null,children:K.jsx(ts,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:w.map(e=>K.jsx(`span`,{children:y[e]&&K.jsx(`i`,{style:W(y[e])})},e))})})]}),K.jsxs(uo,{"data-hand":f,dir:`ltr`,children:[K.jsx(u,{variant:`contained`,size:`large`,startIcon:K.jsx(dr,{}),disabled:!O,onClick:T,children:x?U.camera.takeAnyway:U.camera.take}),K.jsx(A,{"aria-label":U.camera.otherHand,title:U.camera.otherHand,onClick:nf,children:K.jsx(ti,{})}),K.jsx(u,{disabled:_.length===0,onClick:D,children:U.camera.previous})]}),K.jsxs(m,{variant:`body2`,color:`text.secondary`,children:[L(n)&&U.camera.edges,!L(n)&&_.length>0&&U.camera.anyOrder,` `,_.length===0&&`${U.camera.fit} ${U.camera.private}`,K.jsx(`span`,{children:U.camera.shiny})]})]})},np=({isOpen:e,...t})=>K.jsx(nn,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tp,{...t})}),rp=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ip=(e,t,n)=>n===0?e:ip(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ap=t=>rp.map(n=>n.map(({face:n,place:r,quarters:i})=>({face:n,place:r,spots:ip(e(t,n),t,i)}))),op=k.indexOf(`F`),sp=[...`RUDLB`].map(e=>k.indexOf(e)),cp=3,lp=(e,t,n)=>{let r=[],i=e[op][0].map(()=>null),a=k.map(()=>i);a[op]=e[op][0];let o=(s,c,l,u)=>{if(s===sp.length){let e=a.flat();r.push({stickers:e,numWrong:st(e,t),numMoved:u,numHolds:us(l)});return}let d=sp[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,g(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sp,[0],0),r},up=(e,t)=>{let n=as(e).map(ss),r=t>2?cp:0;for(let e=0;e<=r;e++){let[r]=lp(n,t,e).filter(({numWrong:e})=>e<=ds(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dp=(t,n)=>{let r=ec(t,n),i=k.every(r=>e(n,r).every(e=>t[e]));if(L(n)||!i)return r;let a=r?.stickers??t;if(!h(a,n))return r;let o=up(t,n);return o&&(o.numWrong<st(a,n)||!h(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},em=(e,t,n,r)=>{let i=ap(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ec(s,r);return c&&!h(c.stickers,r)?c.stickers:s},tm=l.div`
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

  ${_} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nm=.87,rm=.42,im=[0,1],am={top:{start:[0,-2*rm],row:[nm,rm],column:[-.87,rm]},before:{start:[-.87,-.42],row:[nm,rm],column:im},next:{start:[0,0],row:[nm,-.42],column:im}},om=`#16181c`,sm=.09,cm=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lm=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=cm(am[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:om,stroke:om}),e.map((e,t)=>{let[i,o]=[sm,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=W(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),K.jsx(G,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:o,cy:s,r:.17}),K.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},um=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(tm,{dir:`ltr`,children:ap(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:L(t)?W(o):null,children:L(t)?U.onTop[o]:U.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":U.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:K.jsx(lm,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dm={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eh=(t,n,r)=>e(n,r).every(e=>t[e]),th=({stickers:t,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>K.jsx(cn,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":U.allSides,children:$.map(o=>{let[s,c]=dm[o],l=3/n;return K.jsxs(`g`,{role:`button`,"aria-label":U.sides[o],"data-current":r.includes(o),onClick:()=>a(o),children:[e(n,o).map((e,r)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:s+.15+r%n*l*.9,y:c+.15+Math.floor(r/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(e),fill:W(t[e]).background}),K.jsx(G,{letter:t[e],x:s+.15+(r%n*.9+.4)*l,y:c+.15+(Math.floor(r/n)*.9+.4)*l,size:.8*l})]},e)),K.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),nh=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?U.problems.tooMany(U.colours[t],n,r):U.problems[e],rh=({stickers:t,cubeSize:n,onSolve:i})=>{let[a,o]=q.useState($[0]),[c,l]=q.useState(null),[f,p]=q.useState(null),[g,_]=q.useState(!1),[v,y]=q.useState(!1),[x,S]=q.useState(!1),[w,T]=q.useState(!1),[E,D]=q.useState(!1),[k,ee]=q.useState([]),[te,ne]=q.useState(!1),[A,M]=q.useState(null),N=L(n),re=e(n,a),P=c??re.find(e=>!t[e])??null,F=f?.spots??[],I=g?f:null,ie=$.every(e=>eh(t,n,e)),ae=$.indexOf(a),R=e=>{o(e),l(null),_(!1),T(!1),D(!1),ee([]),ne(!1),M(null)},z=()=>{R($[0]),p(null),T(!0)},oe=e=>{r(e.stickers),z(),ee($.filter(t=>e.sides.includes(t))),ne(!!e.isMoved)},se=()=>{z(),M({numbers:{}})},ce=e=>{let[i]=Object.keys(A.numbers);i?i===e?M({numbers:{}}):(r(em(t,i,e,n)),M({numbers:{[e]:1,[i]:2},isDone:!0})):M({numbers:{[e]:1}})},B=A!==null&&!A.isDone,V=A?.numbers??{},le=B?ce:R;return K.jsxs(K.Fragment,{children:[af()&&K.jsxs(nr,{children:[K.jsx(u,{variant:`outlined`,startIcon:K.jsx(dr,{}),onClick:()=>S(!0),children:U.camera.open}),K.jsx(np,{isOpen:x,order:$,cubeSize:n,onSee:e=>{r(e),p(null)},onDone:()=>{S(!1);let e=dp(s().stickers[n],n);e?oe(e):(z(),D(!0))},onClose:()=>S(!1)})]}),K.jsx(th,{stickers:t,cubeSize:n,sides:w?Object.keys(V):[a],wrongSpots:F,onSelect:le}),K.jsxs(un,{"data-wrong":!!I,"aria-live":`polite`,children:[K.jsx(m,{variant:`subtitle1`,component:`h2`,children:I?U.problems.title:A?U.swap.title:te?U.moved.title:k.length>0?U.turned.title:E?U.camera.doneTitle:w?U.compare.title:U.sideTitle(ae+1,U.sides[a])}),K.jsx(on,{children:K.jsx(an,{children:(()=>{if(I)return nh(I);if(A?.isDone)return U.swap.done;if(A)return Object.keys(V).length>0?U.swap.second:U.swap.first;if(te)return`${U.moved.text} ${U.compare.text}`;if(k.length>0){let e=N?U.holdColours:U.sides,t=k.map(t=>e[t]).join(U.comma);return`${U.turned[N?`normal`:`mini`](t)} ${U.compare.text}`}return E?`${U.compare.text} ${U.camera.done}`:w?U.compare.text:U.howToHold[N?`normal`:`mini`][a]})()})})]}),w?K.jsx(um,{stickers:t,cubeSize:n,numbers:V,hasSwapped:A?.isDone,onSelect:le}):K.jsxs(K.Fragment,{children:[K.jsxs(ln,{children:[K.jsx(rs,{side:N?a:null,children:K.jsx(er,{stickers:t,cubeSize:n,side:a,spots:re,spot:P,wrongSpots:F,onChoose:l})}),K.jsxs(u,{disabled:!eh(t,n,a),onClick:()=>{r(cs(t,a)),l(null),p(null)},children:[K.jsx(ei,{}),U.turnSide]})]}),K.jsx(ir,{getNumLeft:e=>C(n)-d(t,e),onPaint:e=>{P!==null&&(rn(P,e),l(null),p(null))}})]}),K.jsx(tr,{children:K.jsxs(O,{"data-spread":`true`,children:[K.jsx(u,{onClick:()=>{window.confirm(U.confirmClear)&&(b(),p(null),R($[0]))},children:U.clear}),ie&&!w&&K.jsx(u,{onClick:z,children:U.compare.button}),ie&&w&&!N&&K.jsx(u,{onClick:B?z:se,children:B?U.swap.cancel:U.swap.button}),ie?K.jsx(u,{variant:`contained`,disabled:v,onClick:async()=>{let e=h(t,n),r=e&&dp(t,n);if(r&&!h(r.stickers,n))oe(r);else if(p(e),e)e.spots.length>0&&R(j(e.spots[0],n)),_(!0);else{y(!0);try{await i()}catch(e){console.error(`Failed to solve this cube:`,e),p({id:`failed`,spots:[]}),_(!0)}y(!1)}},children:v?U.solving:U.solve}):K.jsx(u,{variant:eh(t,n,a)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(ae+1),...$.slice(0,ae)];R(e.find(e=>!eh(t,n,e))??e[0])},children:U.nextSide})]})})]})},ih={[P]:ea,[t]:aa,[de]:oo},ah=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:i}=q.useSyncExternalStore(ee,s);q.useEffect(()=>{n===5?ar():ih[n]||c()},[n]);let a=async()=>{w(await S(i[n],n)),t(n)},o=ih[n],{title:l}=ct.screens[o?`own${n}`:`own`];return K.jsxs(te,{children:[K.jsx(sn,{title:l,onBack:e}),K.jsxs(rr,{children:[K.jsx(dn,{children:K.jsx(M,{sizes:le,value:n,onChange:v})}),o?K.jsx(o,{stickers:i[n],onChange:r,onClear:b,onSolve:a}):K.jsx(rh,{stickers:i[n],cubeSize:n,onSolve:a},n)]})]})};export{ah as default};