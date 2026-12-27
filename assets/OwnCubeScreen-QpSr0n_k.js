import{$n as e,Bn as t,Cr as n,Ct as r,Di as i,Dr as a,Ei as o,Et as s,Fn as c,Fr as l,G as u,Gn as d,Hn as f,In as p,Jn as m,Ka as h,Ln as g,Lr as _,Mr as v,Na as y,Nn as b,Nr as x,Or as S,Pn as C,Pr as w,Ps as T,Qi as E,Qn as D,R as O,Un as k,Vi as ee,Vn as te,Vs as A,W as ne,Wn as j,X as M,Xi as N,Xn as P,Yn as F,Zn as I,al as L,bc as R,br as re,dr as ie,er as ae,f as oe,fr as se,gr as ce,h as le,hr as ue,ir as de,jr as et,ka as tt,kr as nt,li as z,ll as rt,mr as it,nc as at,nr as B,or as ot,p as st,qa as V,qi as H,qn as ct,ri as lt,sl as ut,sr as dt,tr as U,ur as en,vr as tn,xr as nn,yi as W,yr as rn,zs as an}from"./index-BJWzLKfu.js";import{n as G,r as on}from"./LessonText-C-NFiq2q.js";import{t as sn}from"./TopBar-Z2xxrQVi.js";import{a as cn,c as ln,i as un,l as dn,n as er,o as tr,r as nr,s as rr,t as ir,u as ar}from"./SideEditor-DAGWBG3v.js";import{t as or}from"./drawSkewbSide-Czcvx3_4.js";import{i as sr,o as cr,r as lr,t as ur}from"./drawSquare1-DBFjJIOX.js";var K=h(),dr=y([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ei=y(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ti=y(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=rt(ut(),1),ni=V.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${W} {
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
`,ri=V.div`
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
`,ii=V.div`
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
  ${O} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${W} {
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
`,ai=({puzzle:e,stickers:t,side:n,wrongSpots:i,onSelect:a})=>K.jsx(ni,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":z.allSides,children:e.sides.map(o=>{let c=e.net.draw(o);return K.jsxs(`g`,{role:`button`,"aria-label":z.sides[o],"data-current":o===n,transform:`translate(${e.net.places[o].join()})`,onClick:()=>a(o),children:[e.getSpots(o).map(n=>{let{points:a,middle:o}=c.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:a,"data-wrong":i.includes(n),fill:s(t[n]).background}),K.jsx(r,{letter:t[n],x:o[0],y:o[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},o)})})}),oi=({puzzle:e,stickers:t,side:n,chosenSpot:i,wrongSpots:a,onChoose:o})=>{let c=e.big.draw(n);return K.jsx(ii,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":z.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:c.whole}),e.getSpots(n).map((n,l)=>{let{points:u,middle:d}=c.stickers[e.getPlace(n)],f=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":z.sticker(l+1,z.colours[f]??z.noColour),"aria-pressed":n===i,"data-empty":!f,"data-wrong":a.includes(n),onClick:()=>o(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(n))},children:[K.jsx(`polygon`,{points:u,fill:s(f).background}),K.jsx(r,{letter:f,x:d[0],y:d[1],size:e.signSize})]},n)})]})})},si=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(z.colours[t],n,r):i[e]??z.problems[e],ci=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=q.useState(o[0]),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,g]=q.useState(!1),[_,v]=q.useState(null),y=d??s(l).find(e=>!n[e])??null,b=p?.spots??[],x=h?p:null,S=!n.includes(null),C=o.indexOf(l),w=e=>s(e).every(e=>n[e]),T=e=>{u(e),f(null),g(!1),v(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ai,{puzzle:e,stickers:n,side:l,wrongSpots:b,onSelect:T}),K.jsxs(un,{"data-wrong":!!x,"aria-live":`polite`,children:[K.jsx(N,{variant:`subtitle1`,component:`h2`,children:x?z.problems.title:_?_.isMoved?z.moved.title:z.turned.title:c.sideTitle(C+1,z.sides[l])}),K.jsx(on,{children:K.jsx(G,{children:(()=>{if(x)return si(x,c);if(_){let e=_.sides.map(e=>z.sides[e]);return`${_.isMoved?z.moved.text:z.turned.mini(e.join(z.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(ri,{children:[K.jsx(oi,{puzzle:e,stickers:n,side:l,chosenSpot:y,wrongSpots:b,onChoose:f}),e.turnSide&&K.jsxs(H,{disabled:!w(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),v(null)},children:[K.jsx(ei,{}),z.turnSide]})]}),K.jsx(ir,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{y!==null&&(r(n.map((t,n)=>n===y?e:t)),f(null),m(null),v(null))}}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(H,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),T(o[0]))},children:z.clear}),S?K.jsx(H,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),T(o[0]),m(null),v(i)):(m(t),t?(t.spots.length>0&&T(e.getSide(t.spots[0])),g(!0)):a())},children:z.solve}):K.jsx(H,{variant:w(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(C+1),...o.slice(0,C)];T(e.find(e=>!w(e))??e[0])},children:z.nextSide})]})})]})},li={true:st(!0,.78),false:st(!1,.78)},ui={true:st(!0,.8),false:st(!1,.8)},J=.35,di={sides:S,colours:a,numOfColour:9,getSpots:v,getPlace:et,getSide:x,findProblem:nt,putTogether:l,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*oe+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,oe+J]},draw:e=>li[w(e)]},big:{box:`-0.15 -0.15 3.3 ${oe+.3}`,draw:e=>ui[w(e)]}},ea=e=>K.jsx(ci,{puzzle:di,getWords:()=>z.pyramid,...e}),ta=or(.2),na=or(.16),ra=3.35,ia={sides:ue,colours:it,numOfColour:5,getSpots:re,getPlace:tn,getSide:rn,findProblem:ce,putTogether:nn,turnSide:n,signSize:.75,net:{box:`-0.2 -0.2 ${4*ra+.05} ${3*ra+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ra)])),draw:()=>ta},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>na}},aa=e=>K.jsx(ci,{puzzle:ia,getWords:()=>({sideTitle:z.sideTitle,...z.skewb}),...e}),oa=V.div`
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
`,sa=V.div`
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
  ${O} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ca=`#1b1f26`,la=1.95,ua={U:0,D:2*la},da=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ca,stroke:ca,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},i)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:le[cr(e)]}),K.jsx(r,{letter:cr(e),x:n[0],y:n[1],size:i===0?.55:.3})]},e))]}),eo=e=>[...an(e)].map(e=>z.colours[cr(e)]).join(z.comma),to=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(A(t)?2:1),0),[c,l]=ur(e);return K.jsxs(`g`,{transform:`translate(${ua[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=sr({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=sr(e),o=a+t;return K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":z.sticker(o+1,eo(e.code)),"aria-pressed":r===o,onClick:()=>i(o),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(o))},children:K.jsx(da,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:sr(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},no={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ro=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":eo(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:no[t],"aria-hidden":!0,children:K.jsx(da,{drawing:sr({name:an(e),layer:t,start:A(e)?-.5:0})})})}),io=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:lr(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:le[cr(e)],stroke:ca,strokeWidth:.02},r))}),ao=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oo=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=z.square1,{placed:a,next:o}=se(e),s=ie(e),[c,l]=q.useState(a.length>0),[u,d]=q.useState(null),[f,p]=q.useState(null),[m,h]=q.useState(!1),g=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),d(null),p(null)},_=n=>{if(p(null),u===null||u===n){d(u===n?null:n);return}let[r,i]=[u,n].map(e=>a[e].code);A(r)===A(i)?(t(ao(e,u,n)),d(null)):d(n)},v=e=>u===null?!o||!en(e,o):A(e)!==A(a[u].code),y=e=>{v(e)?p(u===null?`overCut`:`otherSize`):g(u??a.length,e)},b=()=>{let t=e.findLastIndex(Boolean);g(t,null)},x=()=>{window.confirm(i.confirmClear)&&(n(),d(null),p(null),l(!1))},S=async()=>{h(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),p(`failed`)}h(!1)},C=c?u===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,w=(u===null?o:a[u])?.layer??`U`,T=c&&!!o;return K.jsxs(K.Fragment,{children:[c&&K.jsx(oa,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*la} ${2*la}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(to,{layer:e,placed:a,next:c&&u===null?o:null,chosen:u,onChoose:_},e))})}),K.jsxs(un,{"data-wrong":!!f,"aria-live":`polite`,children:[K.jsx(N,{variant:`subtitle1`,component:`h2`,children:f?z.problems.title:i.steps[C].title}),K.jsx(on,{children:K.jsx(G,{children:f?i.problems[f]??z.problems[f]:i.steps[C].text})})]}),T&&K.jsx(sa,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:dt.flat().map(t=>K.jsx(ro,{code:t,layer:w,isUsed:e.includes(t),isBlocked:v(t),onChoose:y},t))}),c&&!T&&K.jsx(sa,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[ot]===t,onClick:()=>g(ot,t),children:[K.jsx(io,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&K.jsx(sa,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(io,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(H,{onClick:x,children:z.clear}),a.length>0&&K.jsx(H,{onClick:b,children:i.undo}),!c&&K.jsx(H,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&K.jsx(H,{variant:`contained`,disabled:m,onClick:S,children:m?z.solving:z.solve})]})})]})},so=.76,co=100*so,lo=V.div`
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
`,uo=V.div`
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
`,es=V.div`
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
`,ts=V.div`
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
`,ns=V.div`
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
`,rs=({side:t,children:n})=>{let{top:r,...i}=t?e(t):{};return K.jsxs(ns,{dir:`ltr`,children:[n,t&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:s(r),children:z.onTop[r]}),Object.entries(i).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:s(t)},e))]})},is=[0,1,2,3],as=e=>{let t=e.length/d.length;return d.map((n,r)=>e.slice(r*t,(r+1)*t))},os=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return os(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ss=e=>is.map(t=>os(e,t)),cs=(e,t)=>as(e).flatMap((e,n)=>d[n]===t?os(e):e),ls=d.reduce(e=>e.flatMap(e=>is.map(t=>[...e,t])),[[]]),us=e=>e.every(e=>e===0)?0:new Set(e).size,ds=e=>e>3?10:4,ec=(e,t)=>{if(!d.every(n=>U(t,n).every(t=>e[t])))return null;let n=as(e).map(ss),r=e=>P(e.all,t)===null,i=ls.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:F(r,t),numHolds:us(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ds(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=d.filter(n=>U(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tc={F:[108,196,32],B:[54,158,212]},nc=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rc=.04,ic=.004,X=e=>{let t=e.map(nc),n=rc*Math.max(...t,ic),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ac=e=>Math.log(e.map(nc).reduce((e,t)=>e+t,0)/3+rc),oc=e=>Object.fromEntries(j.map(t=>[t,X(e[t])])),sc=oc(Y),cc=[{...Y,...tc},{...Y,F:tc.F},{...Y,B:tc.B}].map(oc),lc=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},uc=e=>e.reduce((e,t)=>e+t,0),Z=e=>uc(e)/e.length,dc=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),el=(e,t)=>e.map((e,n)=>e-t[n]),tl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=el(e,t);return n*n+r*r},nl=(e,t)=>e.filter(e=>de(Number(e),t)),rl=.15,il=(e,t,n)=>{if(!B(n))return()=>0;let r=D(t,n),i=I(n,r);if(!e[i])return()=>0;let a=ac(e[t])-ac(e[i]);return e=>{let t=ac(Y[e])-ac(Y[r]);return rl*(a-t)**2}},al=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return j.reduce((e,t)=>r(t)<r(e)?t:e)},ol=(e,t)=>e.length===j.length*ae(t),sl=(e,t=sc)=>Object.fromEntries(j.map(n=>[n,tl(t[n],e)])),cl=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ll=.6,ul=3,dl=(e,t,n)=>{let r=Object.keys(e);if(ol(r,n))return sl(el(dc(Object.values(e),Z),dc(Object.values(sc),Z)));let i=nl(r,n),a=a=>uc(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?ul*o(D(r,n)):Math.min(...j.map(o))})),o=(e,t)=>cl.map(t=>sl(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sc,0).concat(cc.flatMap(e=>o(e,ll))).reduce((e,t)=>t.cost<e.cost?t:e).known},eu=(e,t,n)=>{let r=Object.keys(e),i=nl(r,n),a=(r,a)=>i.includes(r)&&D(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(j.map(e=>[e,ae(n)])),s={};for(let e of i)s[e]=D(e,n),o[s[e]]--;r.flatMap(e=>j.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of j)for(let t of j){if(e===t)continue;let n=[c(e,t),c(t,e)],r=j.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},tu=4,nu=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,il(e,n,t)])),a=dl(n,i,t),o=ol(r,t),s={};for(let e=0;e<(o?tu:1);e++)s=o?eu(n,a,t):Object.fromEntries(r.map(e=>[e,al(n[e],a,i[e])])),a=Object.fromEntries(j.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dc(t.map(e=>n[e]),lc)]:[e,a[e]]}));for(let e of nl(r,t))s[e]=D(e,t);return s},ru=`URL`,iu=(e,t)=>{let n=X(e),[r]=cc;if(al(n,r)===t)return!1;let i=al(n,sc);return i===t||ru.includes(i)&&ru.includes(t)?!1:![i,t].includes(`D`)},au=20,ou=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<au},su=.15,cu=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ss(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<su))},lu=.4,uu=.25,du=.5,ed=.6,td=[.05,.2],nd=[.85,1],rd=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>uc(e)-uc(t))},id=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ad=200,od=245,sd=e=>{let t=id(e,td),n=id(e,nd),r=n.map((e,n)=>e>od?1:nc(e)-nc(t[n]));return Math.max(...n)>ad&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cd=(e,t,n,r)=>{let i=i=>rd(e,t,n,r,i);return sd(i(du))?id(i(ed),td):id(i(lu),[uu,.75])},ld=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(U(t,n).map((n,i)=>[n,cd(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ud,save:dd,subscribe:ef}=L(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tf=()=>ud().hand,nf=()=>dd({hand:tf()===`left`?`right`:`left`}),rf=ef,af=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,of=[`NotAllowedError`,`SecurityError`],sf=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(of.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cf=e=>32*Math.max(3,e),lf=250,uf=[1,2],df=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=so*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ep=(e,t,n,r)=>{if(t.length>0&&ou(e,t.at(-1)))return`sameSide`;let i=I(n,r);return i===null?cu(e,t)?`shownSide`:null:iu(e[i],r)?`otherSide`:null},tp=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:a})=>{let c=q.useRef(null),l=q.useRef(null),{state:u,isBack:d}=sf(c),f=q.useSyncExternalStore(rf,tf),[p,m]=q.useState(null),h=p??(d?2:1),[g,_]=q.useState([]),[v,y]=q.useState({}),[b,x]=q.useState(null),S=e[g.length],C=S?U(t,S):[];q.useEffect(()=>{if(u!==`on`||!S)return;let e=setInterval(()=>{let e=df(c.current,l.current,h);if(!e)return;let n=ld(e,t,S);y(nu(Object.assign({},...g,n),t)),ep(n,g,t,S)||x(null)},lf);return()=>clearInterval(e)},[u,t,S,g,h]);let w=()=>{let i=df(c.current,l.current,h);if(!i)return;let a=ld(i,t,S),o=ep(a,g,t,S);if(!b&&o){x(o);return}x(null);let s=[...g,a];n(nu(Object.assign({},...s),t)),s.length===e.length?r():_(s)},T=()=>{x(null),_(g.slice(0,-1))},D=u===`on`,O=z.howToHold[B(t)?`normal`:`mini`][S];return K.jsxs(lo,{children:[K.jsxs(`header`,{children:[K.jsx(N,{variant:`h6`,component:`h2`,children:z.sideTitle(g.length+1,z.sides[S])}),K.jsxs(`div`,{children:[D&&K.jsx(o,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":z.camera.zoom,onChange:(e,t)=>t&&m(t),children:uf.map(e=>K.jsx(i,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(E,{"aria-label":z.camera.close,onClick:a,children:K.jsx(tt,{})})]})]}),K.jsx(on,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:K.jsx(G,{children:D?b===`sameSide`?`${z.camera.sameSide} ${O}`:b===`shownSide`?z.camera.shownSide:b?z.camera.otherSide(z.holdColours[S]):O:z.camera[u]})}),K.jsxs(es,{children:[K.jsx(`video`,{ref:c,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${h})`}}),K.jsx(`canvas`,{ref:l,width:cf(t),height:cf(t),hidden:!0}),D&&K.jsx(rs,{side:B(t)?S:null,children:K.jsx(ts,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:C.map(e=>K.jsx(`span`,{children:v[e]&&K.jsx(`i`,{style:s(v[e])})},e))})})]}),K.jsxs(uo,{"data-hand":f,dir:`ltr`,children:[K.jsx(H,{variant:`contained`,size:`large`,startIcon:K.jsx(dr,{}),disabled:!D,onClick:w,children:b?z.camera.takeAnyway:z.camera.take}),K.jsx(E,{"aria-label":z.camera.otherHand,title:z.camera.otherHand,onClick:nf,children:K.jsx(ti,{})}),K.jsx(H,{disabled:g.length===0,onClick:T,children:z.camera.previous})]}),K.jsxs(N,{variant:`body2`,color:`text.secondary`,children:[B(t)&&z.camera.edges,!B(t)&&g.length>0&&z.camera.anyOrder,` `,g.length===0&&`${z.camera.fit} ${z.camera.private}`,K.jsx(`span`,{children:z.camera.shiny})]})]})},np=({isOpen:e,...t})=>K.jsx(ee,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tp,{...t})}),rp=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ip=(e,t,n)=>n===0?e:ip(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ap=e=>rp.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ip(U(e,t),e,r)}))),op=d.indexOf(`F`),sp=[...`RUDLB`].map(e=>d.indexOf(e)),cp=3,lp=(e,t,n)=>{let r=[],i=e[op][0].map(()=>null),a=d.map(()=>i);a[op]=e[op][0];let o=(s,c,l,u)=>{if(s===sp.length){let e=a.flat();r.push({stickers:e,numWrong:F(e,t),numMoved:u,numHolds:us(l)});return}let d=sp[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,m(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sp,[0],0),r},up=(e,t)=>{let n=as(e).map(ss),r=t>2?cp:0;for(let e=0;e<=r;e++){let[r]=lp(n,t,e).filter(({numWrong:e})=>e<=ds(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dp=(e,t)=>{let n=ec(e,t),r=d.every(n=>U(t,n).every(t=>e[t]));if(B(t)||!r)return n;let i=n?.stickers??e;if(!P(i,t))return n;let a=up(e,t);return a&&(a.numWrong<F(i,t)||!P(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},em=(e,t,n,r)=>{let i=ap(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ec(s,r);return c&&!P(c.stickers,r)?c.stickers:s},tm=V.div`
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
`,nm=.87,rm=.42,im=[0,1],am={top:{start:[0,-2*rm],row:[nm,rm],column:[-.87,rm]},before:{start:[-.87,-.42],row:[nm,rm],column:im},next:{start:[0,0],row:[nm,-.42],column:im}},om=`#16181c`,sm=.09,cm=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lm=({spots:e,place:t,stickers:n,cubeSize:i,number:a})=>{let o=cm(am[t]),[c,l]=o(.5,.5),u=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:u([0,0],[1,0],[1,1],[0,1]),fill:om,stroke:om}),e.map((e,t)=>{let[a,c]=[sm,.91].map(e=>[(t%i+e)/i,(Math.floor(t/i)+e)/i]),[l,d]=o((a[0]+c[0])/2,(a[1]+c[1])/2),{background:f}=s(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:u(a,[c[0],a[1]],c,[a[0],c[1]]),fill:f,stroke:f}),K.jsx(r,{letter:n[e],x:l,y:d,size:.7/i})]},e)}),a&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:c,cy:l,r:.17}),K.jsx(`text`,{x:c,y:l,dy:`0.36em`,children:a})]})]})},um=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(tm,{dir:`ltr`,children:ap(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:B(t)?s(o):null,children:B(t)?z.onTop[o]:z.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":z.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:K.jsx(lm,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dm={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eh=(e,t,n)=>U(t,n).every(t=>e[t]),th=({stickers:e,cubeSize:t,sides:n,wrongSpots:i,onSelect:a})=>K.jsx(cn,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":z.allSides,children:$.map(o=>{let[c,l]=dm[o],u=3/t;return K.jsxs(`g`,{role:`button`,"aria-label":z.sides[o],"data-current":n.includes(o),onClick:()=>a(o),children:[U(t,o).map((n,a)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:c+.15+a%t*u*.9,y:l+.15+Math.floor(a/t)*u*.9,width:.8*u,height:.8*u,rx:.15,"data-wrong":i.includes(n),fill:s(e[n]).background}),K.jsx(r,{letter:e[n],x:c+.15+(a%t*.9+.4)*u,y:l+.15+(Math.floor(a/t)*.9+.4)*u,size:.8*u})]},n)),K.jsx(`rect`,{"data-frame":!0,x:c,y:l,width:2.9,height:2.9,rx:.3})]},o)})})}),nh=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?z.problems.tooMany(z.colours[t],n,r):z.problems[e],rh=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,i]=q.useState($[0]),[a,o]=q.useState(null),[s,l]=q.useState(null),[u,d]=q.useState(!1),[p,m]=q.useState(!1),[h,_]=q.useState(!1),[v,y]=q.useState(!1),[b,x]=q.useState(!1),[S,C]=q.useState([]),[w,T]=q.useState(!1),[E,O]=q.useState(null),k=B(t),ee=U(t,r),A=a??ee.find(t=>!e[t])??null,j=s?.spots??[],M=u?s:null,F=$.every(n=>eh(e,t,n)),I=$.indexOf(r),L=e=>{i(e),o(null),d(!1),y(!1),x(!1),C([]),T(!1),O(null)},R=()=>{L($[0]),l(null),y(!0)},re=e=>{f(e.stickers),R(),C($.filter(t=>e.sides.includes(t))),T(!!e.isMoved)},ie=()=>{R(),O({numbers:{}})},oe=n=>{let[r]=Object.keys(E.numbers);r?r===n?O({numbers:{}}):(f(em(e,r,n,t)),O({numbers:{[n]:1,[r]:2},isDone:!0})):O({numbers:{[n]:1}})},se=E!==null&&!E.isDone,ce=E?.numbers??{},le=se?oe:L;return K.jsxs(K.Fragment,{children:[af()&&K.jsxs(nr,{children:[K.jsx(H,{variant:`outlined`,startIcon:K.jsx(dr,{}),onClick:()=>_(!0),children:z.camera.open}),K.jsx(np,{isOpen:h,order:$,cubeSize:t,onSee:e=>{f(e),l(null)},onDone:()=>{_(!1);let e=dp(g().stickers[t],t);e?re(e):(R(),x(!0))},onClose:()=>_(!1)})]}),K.jsx(th,{stickers:e,cubeSize:t,sides:v?Object.keys(ce):[r],wrongSpots:j,onSelect:le}),K.jsxs(un,{"data-wrong":!!M,"aria-live":`polite`,children:[K.jsx(N,{variant:`subtitle1`,component:`h2`,children:M?z.problems.title:E?z.swap.title:w?z.moved.title:S.length>0?z.turned.title:b?z.camera.doneTitle:v?z.compare.title:z.sideTitle(I+1,z.sides[r])}),K.jsx(on,{children:K.jsx(G,{children:(()=>{if(M)return nh(M);if(E?.isDone)return z.swap.done;if(E)return Object.keys(ce).length>0?z.swap.second:z.swap.first;if(w)return`${z.moved.text} ${z.compare.text}`;if(S.length>0){let e=k?z.holdColours:z.sides,t=S.map(t=>e[t]).join(z.comma);return`${z.turned[k?`normal`:`mini`](t)} ${z.compare.text}`}return b?`${z.compare.text} ${z.camera.done}`:v?z.compare.text:z.howToHold[k?`normal`:`mini`][r]})()})})]}),v?K.jsx(um,{stickers:e,cubeSize:t,numbers:ce,hasSwapped:E?.isDone,onSelect:le}):K.jsxs(K.Fragment,{children:[K.jsxs(ln,{children:[K.jsx(rs,{side:k?r:null,children:K.jsx(er,{stickers:e,cubeSize:t,side:r,spots:ee,spot:A,wrongSpots:j,onChoose:o})}),K.jsxs(H,{disabled:!eh(e,t,r),onClick:()=>{f(cs(e,r)),o(null),l(null)},children:[K.jsx(ei,{}),z.turnSide]})]}),K.jsx(ir,{getNumLeft:n=>ae(t)-ct(e,n),onPaint:e=>{A!==null&&(te(A,e),o(null),l(null))}})]}),K.jsx(tr,{children:K.jsxs(ne,{"data-spread":`true`,children:[K.jsx(H,{onClick:()=>{window.confirm(z.confirmClear)&&(c(),l(null),L($[0]))},children:z.clear}),F&&!v&&K.jsx(H,{onClick:R,children:z.compare.button}),F&&v&&!k&&K.jsx(H,{onClick:se?R:ie,children:se?z.swap.cancel:z.swap.button}),F?K.jsx(H,{variant:`contained`,disabled:p,onClick:async()=>{let r=P(e,t),i=r&&dp(e,t);if(i&&!P(i.stickers,t))re(i);else if(l(r),r)r.spots.length>0&&L(D(r.spots[0],t)),d(!0);else{m(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}m(!1)}},children:p?z.solving:z.solve}):K.jsx(H,{variant:eh(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(I+1),...$.slice(0,I)];L(n.find(n=>!eh(e,t,n))??n[0])},children:z.nextSide})]})})]})},ih={[R]:ea,[at]:aa,[T]:oo},ah=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=q.useSyncExternalStore(k,g);q.useEffect(()=>{r===5?ar():ih[r]||_()},[r]);let a=async()=>{t(await p(i[r],r)),n(r)},o=ih[r],{title:s}=lt.screens[o?`own${r}`:`own`];return K.jsxs(u,{children:[K.jsx(sn,{title:s,onBack:e}),K.jsxs(rr,{children:[K.jsx(dn,{children:K.jsx(M,{sizes:b,value:r,onChange:C})}),o?K.jsx(o,{stickers:i[r],onChange:f,onClear:c,onSolve:a}):K.jsx(rh,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{ah as default};