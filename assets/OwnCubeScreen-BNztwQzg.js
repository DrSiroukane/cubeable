import{$n as e,Bn as t,Br as n,Dr as r,El as i,Er as a,Hn as o,Hr as s,Ir as c,Jn as l,Ki as u,Kn as d,Lr as f,Mi as p,Mr as m,Mt as h,Nr as g,Or as _,Pa as v,Pr as y,Qa as b,Qi as x,Ra as S,Rc as C,Rr as w,S as T,Sc as E,Sl as D,Sr as O,Tr as ee,U as k,Un as te,Vn as ne,X as re,Xn as A,Yn as j,Z as ie,Za as ae,Zn as M,_ as N,_r as oe,ac as se,ar as ce,b as P,br as le,ci as ue,cr as F,ec as de,er as et,f as tt,fr as nt,gr as rt,h as it,ir as I,ji as at,kt as L,m as ot,mi as R,nr as z,nt as st,or as ct,p as lt,pr as ut,qn as dt,ra as en,rr as tn,sc as B,sr as V,ta as H,tr as nn,ur as rn,vr as an,wi as U,wl as on,wr as sn,xr as cn,y as ln,zn as un,zr as dn}from"./index-LT4elJbg.js";import{n as W,r as G}from"./LessonText-CBESX67T.js";import{t as er}from"./TopBar-B0VsdC5R.js";import{a as tr,c as nr,i as rr,l as ir,n as ar,o as or,r as sr,s as cr,t as lr,u as ur}from"./SideEditor-DgrBaFus.js";var K=ae(),dr=S([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ei=S(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ti=S(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=i(on(),1),ni=b.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${U} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${k} {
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
`,ri=b.div`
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
`,ii=b.div`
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
  ${U} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${k} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${U} {
      width: min(34vw, 50vh, 26rem);
    }
    ${k} {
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
`,ai=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(ni,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":R.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return K.jsxs(`g`,{role:`button`,"aria-label":R.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,onClick:()=>i(a),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:h(t[n]).background}),K.jsx(L,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),oi=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:a})=>{let o=e.big.draw(n);return K.jsx(ii,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":R.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:o.whole}),e.getSpots(n).map((n,s)=>{let{points:c,middle:l}=o.stickers[e.getPlace(n)],u=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":R.sticker(s+1,R.colours[u]??R.noColour),"aria-pressed":n===r,"data-empty":!u,"data-wrong":i.includes(n),onClick:()=>a(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(n))},children:[K.jsx(`polygon`,{points:c,fill:h(u).background}),K.jsx(L,{letter:u,x:l[0],y:l[1],size:e.signSize})]},n)})]})})},si=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(R.colours[t],n,r):i[e]??R.problems[e],ci=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=q.useState(o[0]),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,g]=q.useState(!1),[_,v]=q.useState(null),y=d??s(l).find(e=>!n[e])??null,b=p?.spots??[],S=h?p:null,C=!n.includes(null),w=o.indexOf(l),T=e=>s(e).every(e=>n[e]),E=e=>{u(e),f(null),g(!1),v(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ai,{puzzle:e,stickers:n,side:l,wrongSpots:b,onSelect:E}),K.jsxs(rr,{"data-wrong":!!S,"aria-live":`polite`,children:[K.jsx(H,{variant:`subtitle1`,component:`h2`,children:S?R.problems.title:_?_.isMoved?R.moved.title:R.turned.title:c.sideTitle(w+1,R.sides[l])}),K.jsx(G,{children:K.jsx(W,{children:(()=>{if(S)return si(S,c);if(_){let e=_.sides.map(e=>R.sides[e]);return`${_.isMoved?R.moved.text:R.turned.mini(e.join(R.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(ri,{children:[K.jsx(oi,{puzzle:e,stickers:n,side:l,chosenSpot:y,wrongSpots:b,onChoose:f}),e.turnSide&&K.jsxs(x,{disabled:!T(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),v(null)},children:[K.jsx(ei,{}),R.turnSide]})]}),K.jsx(lr,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{y!==null&&(r(n.map((t,n)=>n===y?e:t)),f(null),m(null),v(null))}}),K.jsx(or,{children:K.jsxs(re,{"data-spread":`true`,children:[K.jsx(x,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),E(o[0]))},children:R.clear}),C?K.jsx(x,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),E(o[0]),m(null),v(i)):(m(t),t?(t.spots.length>0&&E(e.getSide(t.spots[0])),g(!0)):a())},children:R.solve}):K.jsx(x,{variant:T(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(w+1),...o.slice(0,w)];E(e.find(e=>!T(e))??e[0])},children:R.nextSide})]})})]})},li={true:P(!0,.78),false:P(!1,.78)},ui={true:P(!0,.8),false:P(!1,.8)},J=.35,di={sides:g,colours:m,numOfColour:9,getSpots:f,getPlace:c,getSide:w,findProblem:y,putTogether:n,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*ln+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,ln+J]},draw:e=>li[dn(e)]},big:{box:`-0.15 -0.15 3.3 ${ln+.3}`,draw:e=>ui[dn(e)]}},ea=e=>K.jsx(ci,{puzzle:di,getWords:()=>R.pyramid,...e}),ta=N(.2),na=N(.16),ra=3.35,ia={sides:cn,colours:le,numOfColour:5,getSpots:a,getPlace:sn,getSide:ee,findProblem:O,putTogether:r,turnSide:_,signSize:.75,net:{box:`-0.2 -0.2 ${4*ra+.05} ${3*ra+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ra)])),draw:()=>ta},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>na}},aa=e=>K.jsx(ci,{puzzle:ia,getWords:()=>({sideTitle:R.sideTitle,...R.skewb}),...e}),oa=b.div`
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
  ${U} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${k} {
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
`,sa=b.div`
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
  ${U} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${k} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ca=`#1b1f26`,la=1.95,ua={U:0,D:2*la},da=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ca,stroke:ca,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:T[it(e)]}),K.jsx(L,{letter:it(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),eo=e=>[...se(e)].map(e=>R.colours[it(e)]).join(R.comma),to=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(B(t)?2:1),0),[c,l]=tt(e);return K.jsxs(`g`,{transform:`translate(${ua[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ot({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ot(e),o=a+t;return K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":R.sticker(o+1,eo(e.code)),"aria-pressed":r===o,onClick:()=>i(o),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(o))},children:K.jsx(da,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:ot(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},no={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ro=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":eo(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:no[t],"aria-hidden":!0,children:K.jsx(da,{drawing:ot({name:se(e),layer:t,start:B(e)?-.5:0})})})}),io=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:lt(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:T[it(e)],stroke:ca,strokeWidth:.02},r))}),ao=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oo=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=R.square1,{placed:a,next:o}=an(e),s=oe(e),[c,l]=q.useState(a.length>0),[u,d]=q.useState(null),[f,p]=q.useState(null),[m,h]=q.useState(!1),g=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),d(null),p(null)},_=n=>{if(p(null),u===null||u===n){d(u===n?null:n);return}let[r,i]=[u,n].map(e=>a[e].code);B(r)===B(i)?(t(ao(e,u,n)),d(null)):d(n)},v=e=>u===null?!o||!rt(e,o):B(e)!==B(a[u].code),y=e=>{v(e)?p(u===null?`overCut`:`otherSize`):g(u??a.length,e)},b=()=>{let t=e.findLastIndex(Boolean);g(t,null)},S=()=>{window.confirm(i.confirmClear)&&(n(),d(null),p(null),l(!1))},C=async()=>{h(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),p(`failed`)}h(!1)},w=c?u===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,T=(u===null?o:a[u])?.layer??`U`,E=c&&!!o;return K.jsxs(K.Fragment,{children:[c&&K.jsx(oa,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*la} ${2*la}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(to,{layer:e,placed:a,next:c&&u===null?o:null,chosen:u,onChoose:_},e))})}),K.jsxs(rr,{"data-wrong":!!f,"aria-live":`polite`,children:[K.jsx(H,{variant:`subtitle1`,component:`h2`,children:f?R.problems.title:i.steps[w].title}),K.jsx(G,{children:K.jsx(W,{children:f?i.problems[f]??R.problems[f]:i.steps[w].text})})]}),E&&K.jsx(sa,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:ut.flat().map(t=>K.jsx(ro,{code:t,layer:T,isUsed:e.includes(t),isBlocked:v(t),onChoose:y},t))}),c&&!E&&K.jsx(sa,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[nt]===t,onClick:()=>g(nt,t),children:[K.jsx(io,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&K.jsx(sa,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(io,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(or,{children:K.jsxs(re,{"data-spread":`true`,children:[K.jsx(x,{onClick:S,children:R.clear}),a.length>0&&K.jsx(x,{onClick:b,children:i.undo}),!c&&K.jsx(x,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&K.jsx(x,{variant:`contained`,disabled:m,onClick:C,children:m?R.solving:R.solve})]})})]})},so=.76,co=100*so,lo=b.div`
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

  ${k} {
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
`,uo=b.div`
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

  ${k} {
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
`,es=b.div`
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
`,ts=b.div`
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
`,ns=b.div`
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
`,rs=({side:e,children:t})=>{let{top:n,...r}=e?ce(e):{};return K.jsxs(ns,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:h(n),children:R.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:h(t)},e))]})},is=[0,1,2,3],as=e=>{let t=e.length/M.length;return M.map((n,r)=>e.slice(r*t,(r+1)*t))},os=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return os(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ss=e=>is.map(t=>os(e,t)),cs=(e,t)=>as(e).flatMap((e,n)=>M[n]===t?os(e):e),ls=M.reduce(e=>e.flatMap(e=>is.map(t=>[...e,t])),[[]]),us=e=>e.every(e=>e===0)?0:new Set(e).size,ds=e=>e>3?10:4,ec=(e,t)=>{if(!M.every(n=>V(t,n).every(t=>e[t])))return null;let n=as(e).map(ss),r=e=>z(e.all,t)===null,i=ls.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:nn(r,t),numHolds:us(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ds(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=M.filter(n=>V(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tc={F:[108,196,32],B:[54,158,212]},nc=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rc=.04,ic=.004,X=e=>{let t=e.map(nc),n=rc*Math.max(...t,ic),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ac=e=>Math.log(e.map(nc).reduce((e,t)=>e+t,0)/3+rc),oc=e=>Object.fromEntries(A.map(t=>[t,X(e[t])])),sc=oc(Y),cc=[{...Y,...tc},{...Y,F:tc.F},{...Y,B:tc.B}].map(oc),lc=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},uc=e=>e.reduce((e,t)=>e+t,0),Z=e=>uc(e)/e.length,dc=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),el=(e,t)=>e.map((e,n)=>e-t[n]),tl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=el(e,t);return n*n+r*r},nl=(e,t)=>e.filter(e=>rn(Number(e),t)),rl=.15,il=(e,t,n)=>{if(!F(n))return()=>0;let r=I(t,n),i=tn(n,r);if(!e[i])return()=>0;let a=ac(e[t])-ac(e[i]);return e=>{let t=ac(Y[e])-ac(Y[r]);return rl*(a-t)**2}},al=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return A.reduce((e,t)=>r(t)<r(e)?t:e)},ol=(e,t)=>e.length===A.length*ct(t),sl=(e,t=sc)=>Object.fromEntries(A.map(n=>[n,tl(t[n],e)])),cl=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ll=.6,ul=3,dl=(e,t,n)=>{let r=Object.keys(e);if(ol(r,n))return sl(el(dc(Object.values(e),Z),dc(Object.values(sc),Z)));let i=nl(r,n),a=a=>uc(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?ul*o(I(r,n)):Math.min(...A.map(o))})),o=(e,t)=>cl.map(t=>sl(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sc,0).concat(cc.flatMap(e=>o(e,ll))).reduce((e,t)=>t.cost<e.cost?t:e).known},eu=(e,t,n)=>{let r=Object.keys(e),i=nl(r,n),a=(r,a)=>i.includes(r)&&I(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(A.map(e=>[e,ct(n)])),s={};for(let e of i)s[e]=I(e,n),o[s[e]]--;r.flatMap(e=>A.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of A)for(let t of A){if(e===t)continue;let n=[c(e,t),c(t,e)],r=A.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},tu=4,nu=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,il(e,n,t)])),a=dl(n,i,t),o=ol(r,t),s={};for(let e=0;e<(o?tu:1);e++)s=o?eu(n,a,t):Object.fromEntries(r.map(e=>[e,al(n[e],a,i[e])])),a=Object.fromEntries(A.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dc(t.map(e=>n[e]),lc)]:[e,a[e]]}));for(let e of nl(r,t))s[e]=I(e,t);return s},ru=`URL`,iu=(e,t)=>{let n=X(e),[r]=cc;if(al(n,r)===t)return!1;let i=al(n,sc);return i===t||ru.includes(i)&&ru.includes(t)?!1:![i,t].includes(`D`)},au=20,ou=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<au},su=.15,cu=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ss(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<su))},lu=.4,uu=.25,du=.5,ed=.6,td=[.05,.2],nd=[.85,1],rd=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>uc(e)-uc(t))},id=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ad=200,od=245,sd=e=>{let t=id(e,td),n=id(e,nd),r=n.map((e,n)=>e>od?1:nc(e)-nc(t[n]));return Math.max(...n)>ad&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cd=(e,t,n,r)=>{let i=i=>rd(e,t,n,r,i);return sd(i(du))?id(i(ed),td):id(i(lu),[uu,.75])},ld=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(V(t,n).map((n,i)=>[n,cd(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ud,save:dd,subscribe:ef}=D(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tf=()=>ud().hand,nf=()=>dd({hand:tf()===`left`?`right`:`left`}),rf=ef,af=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,of=[`NotAllowedError`,`SecurityError`],sf=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(of.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cf=e=>32*Math.max(3,e),lf=250,uf=[1,2],df=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=so*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ep=(e,t,n,r)=>{if(t.length>0&&ou(e,t.at(-1)))return`sameSide`;let i=tn(n,r);return i===null?cu(e,t)?`shownSide`:null:iu(e[i],r)?`otherSide`:null},tp=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=q.useRef(null),o=q.useRef(null),{state:s,isBack:c}=sf(a),l=q.useSyncExternalStore(rf,tf),[u,d]=q.useState(null),f=u??(c?2:1),[m,g]=q.useState([]),[_,y]=q.useState({}),[b,S]=q.useState(null),C=e[m.length],w=C?V(t,C):[];q.useEffect(()=>{if(s!==`on`||!C)return;let e=setInterval(()=>{let e=df(a.current,o.current,f);if(!e)return;let n=ld(e,t,C);y(nu(Object.assign({},...m,n),t)),ep(n,m,t,C)||S(null)},lf);return()=>clearInterval(e)},[s,t,C,m,f]);let T=()=>{let i=df(a.current,o.current,f);if(!i)return;let s=ld(i,t,C),c=ep(s,m,t,C);if(!b&&c){S(c);return}S(null);let l=[...m,s];n(nu(Object.assign({},...l),t)),l.length===e.length?r():g(l)},E=()=>{S(null),g(m.slice(0,-1))},D=s===`on`,O=R.howToHold[F(t)?`normal`:`mini`][C];return K.jsxs(lo,{children:[K.jsxs(`header`,{children:[K.jsx(H,{variant:`h6`,component:`h2`,children:R.sideTitle(m.length+1,R.sides[C])}),K.jsxs(`div`,{children:[D&&K.jsx(at,{exclusive:!0,size:`small`,color:`primary`,value:f,"aria-label":R.camera.zoom,onChange:(e,t)=>t&&d(t),children:uf.map(e=>K.jsx(p,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(en,{"aria-label":R.camera.close,onClick:i,children:K.jsx(v,{})})]})]}),K.jsx(G,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:K.jsx(W,{children:D?b===`sameSide`?`${R.camera.sameSide} ${O}`:b===`shownSide`?R.camera.shownSide:b?R.camera.otherSide(R.holdColours[C]):O:R.camera[s]})}),K.jsxs(es,{children:[K.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${f})`}}),K.jsx(`canvas`,{ref:o,width:cf(t),height:cf(t),hidden:!0}),D&&K.jsx(rs,{side:F(t)?C:null,children:K.jsx(ts,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>K.jsx(`span`,{children:_[e]&&K.jsx(`i`,{style:h(_[e])})},e))})})]}),K.jsxs(uo,{"data-hand":l,dir:`ltr`,children:[K.jsx(x,{variant:`contained`,size:`large`,startIcon:K.jsx(dr,{}),disabled:!D,onClick:T,children:b?R.camera.takeAnyway:R.camera.take}),K.jsx(en,{"aria-label":R.camera.otherHand,title:R.camera.otherHand,onClick:nf,children:K.jsx(ti,{})}),K.jsx(x,{disabled:m.length===0,onClick:E,children:R.camera.previous})]}),K.jsxs(H,{variant:`body2`,color:`text.secondary`,children:[F(t)&&R.camera.edges,!F(t)&&m.length>0&&R.camera.anyOrder,` `,m.length===0&&`${R.camera.fit} ${R.camera.private}`,K.jsx(`span`,{children:R.camera.shiny})]})]})},np=({isOpen:e,...t})=>K.jsx(u,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tp,{...t})}),rp=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ip=(e,t,n)=>n===0?e:ip(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ap=e=>rp.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ip(V(e,t),e,r)}))),op=M.indexOf(`F`),sp=[...`RUDLB`].map(e=>M.indexOf(e)),cp=3,lp=(e,t,n)=>{let r=[],i=e[op][0].map(()=>null),a=M.map(()=>i);a[op]=e[op][0];let o=(s,c,l,u)=>{if(s===sp.length){let e=a.flat();r.push({stickers:e,numWrong:nn(e,t),numMoved:u,numHolds:us(l)});return}let d=sp[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,et(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sp,[0],0),r},up=(e,t)=>{let n=as(e).map(ss),r=t>2?cp:0;for(let e=0;e<=r;e++){let[r]=lp(n,t,e).filter(({numWrong:e})=>e<=ds(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dp=(e,t)=>{let n=ec(e,t),r=M.every(n=>V(t,n).every(t=>e[t]));if(F(t)||!r)return n;let i=n?.stickers??e;if(!z(i,t))return n;let a=up(e,t);return a&&(a.numWrong<nn(i,t)||!z(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},em=(e,t,n,r)=>{let i=ap(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ec(s,r);return c&&!z(c.stickers,r)?c.stickers:s},tm=b.div`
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

  ${k} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nm=.87,rm=.42,im=[0,1],am={top:{start:[0,-2*rm],row:[nm,rm],column:[-.87,rm]},before:{start:[-.87,-.42],row:[nm,rm],column:im},next:{start:[0,0],row:[nm,-.42],column:im}},om=`#16181c`,sm=.09,cm=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lm=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=cm(am[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:om,stroke:om}),e.map((e,t)=>{let[i,o]=[sm,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=h(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),K.jsx(L,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:o,cy:s,r:.17}),K.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},um=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(tm,{dir:`ltr`,children:ap(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:F(t)?h(o):null,children:F(t)?R.onTop[o]:R.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":R.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:K.jsx(lm,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dm={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eh=(e,t,n)=>V(t,n).every(t=>e[t]),th=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>K.jsx(tr,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":R.allSides,children:$.map(a=>{let[o,s]=dm[a],c=3/t;return K.jsxs(`g`,{role:`button`,"aria-label":R.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[V(t,a).map((n,i)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:h(e[n]).background}),K.jsx(L,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),K.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),nh=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?R.problems.tooMany(R.colours[t],n,r):R.problems[e],rh=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,a]=q.useState($[0]),[o,s]=q.useState(null),[c,u]=q.useState(null),[d,f]=q.useState(!1),[p,m]=q.useState(!1),[h,g]=q.useState(!1),[_,v]=q.useState(!1),[y,b]=q.useState(!1),[S,C]=q.useState([]),[w,T]=q.useState(!1),[E,D]=q.useState(null),O=F(n),ee=V(n,i),k=o??ee.find(e=>!t[e])??null,A=c?.spots??[],j=d?c:null,ie=$.every(e=>eh(t,n,e)),ae=$.indexOf(i),M=e=>{a(e),s(null),f(!1),v(!1),b(!1),C([]),T(!1),D(null)},N=()=>{M($[0]),u(null),v(!0)},oe=e=>{l(e.stickers),N(),C($.filter(t=>e.sides.includes(t))),T(!!e.isMoved)},se=()=>{N(),D({numbers:{}})},ce=e=>{let[r]=Object.keys(E.numbers);r?r===e?D({numbers:{}}):(l(em(t,r,e,n)),D({numbers:{[e]:1,[r]:2},isDone:!0})):D({numbers:{[e]:1}})},P=E!==null&&!E.isDone,le=E?.numbers??{},ue=P?ce:M;return K.jsxs(K.Fragment,{children:[af()&&K.jsxs(sr,{children:[K.jsx(x,{variant:`outlined`,startIcon:K.jsx(dr,{}),onClick:()=>g(!0),children:R.camera.open}),K.jsx(np,{isOpen:h,order:$,cubeSize:n,onSee:e=>{l(e),u(null)},onDone:()=>{g(!1);let e=dp(te().stickers[n],n);e?oe(e):(N(),b(!0))},onClose:()=>g(!1)})]}),K.jsx(th,{stickers:t,cubeSize:n,sides:_?Object.keys(le):[i],wrongSpots:A,onSelect:ue}),K.jsxs(rr,{"data-wrong":!!j,"aria-live":`polite`,children:[K.jsx(H,{variant:`subtitle1`,component:`h2`,children:j?R.problems.title:E?R.swap.title:w?R.moved.title:S.length>0?R.turned.title:y?R.camera.doneTitle:_?R.compare.title:R.sideTitle(ae+1,R.sides[i])}),K.jsx(G,{children:K.jsx(W,{children:(()=>{if(j)return nh(j);if(E?.isDone)return R.swap.done;if(E)return Object.keys(le).length>0?R.swap.second:R.swap.first;if(w)return`${R.moved.text} ${R.compare.text}`;if(S.length>0){let e=O?R.holdColours:R.sides,t=S.map(t=>e[t]).join(R.comma);return`${R.turned[O?`normal`:`mini`](t)} ${R.compare.text}`}return y?`${R.compare.text} ${R.camera.done}`:_?R.compare.text:R.howToHold[O?`normal`:`mini`][i]})()})})]}),_?K.jsx(um,{stickers:t,cubeSize:n,numbers:le,hasSwapped:E?.isDone,onSelect:ue}):K.jsxs(K.Fragment,{children:[K.jsxs(nr,{children:[K.jsx(rs,{side:O?i:null,children:K.jsx(ar,{stickers:t,cubeSize:n,side:i,spots:ee,spot:k,wrongSpots:A,onChoose:s})}),K.jsxs(x,{disabled:!eh(t,n,i),onClick:()=>{l(cs(t,i)),s(null),u(null)},children:[K.jsx(ei,{}),R.turnSide]})]}),K.jsx(lr,{getNumLeft:r=>ct(n)-e(t,r),onPaint:e=>{k!==null&&(dt(k,e),s(null),u(null))}})]}),K.jsx(or,{children:K.jsxs(re,{"data-spread":`true`,children:[K.jsx(x,{onClick:()=>{window.confirm(R.confirmClear)&&(ne(),u(null),M($[0]))},children:R.clear}),ie&&!_&&K.jsx(x,{onClick:N,children:R.compare.button}),ie&&_&&!O&&K.jsx(x,{onClick:P?N:se,children:P?R.swap.cancel:R.swap.button}),ie?K.jsx(x,{variant:`contained`,disabled:p,onClick:async()=>{let e=z(t,n),i=e&&dp(t,n);if(i&&!z(i.stickers,n))oe(i);else if(u(e),e)e.spots.length>0&&M(I(e.spots[0],n)),f(!0);else{m(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),f(!0)}m(!1)}},children:p?R.solving:R.solve}):K.jsx(x,{variant:eh(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(ae+1),...$.slice(0,ae)];M(e.find(e=>!eh(t,n,e))??e[0])},children:R.nextSide})]})})]})},ih={[C]:ea,[E]:aa,[de]:oo},ah=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=q.useSyncExternalStore(j,te);q.useEffect(()=>{r===5?ur():ih[r]||s()},[r]);let a=async()=>{d(await o(i[r],r)),n(r)},c=ih[r],{title:u}=ue.screens[c?`own${r}`:`own`];return K.jsxs(ie,{children:[K.jsx(er,{title:u,onBack:e}),K.jsxs(cr,{children:[K.jsx(ir,{children:K.jsx(st,{sizes:un,value:r,onChange:t})}),c?K.jsx(c,{stickers:i[r],onChange:l,onClear:ne,onSolve:a}):K.jsx(rh,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{ah as default};