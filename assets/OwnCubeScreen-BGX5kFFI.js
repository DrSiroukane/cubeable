import{$t as e,Bi as t,Bl as n,Br as r,Cr as i,Dr as a,E as o,Fl as s,Fr as c,Fu as l,Hr as u,Ir as d,Iu as f,J as p,Ju as m,Ki as h,Lr as g,Mr as _,Nr as v,Or as y,Qu as b,Rl as x,Sr as S,Ss as C,Su as w,Tr as T,Ur as E,Vr as D,Xu as O,_ as k,_i as A,_r as j,_s as M,ai as ee,br as te,bt as ne,ca as N,ci as re,cr as ie,da as ae,di as P,dr as F,er as oe,f as se,fi as ce,fr as I,gi as le,gr as L,h as R,hc as ue,hi as de,hl as et,hr as tt,ir as nt,jr as rt,kl as it,la as at,lr as z,m as ot,mi as st,ml as ct,mr as lt,na as ut,nn as B,nr as dt,nt as en,oi as tn,p as nn,pi as rn,rr as an,si as on,sl as sn,sr as cn,ta as ln,tc as un,tr as dn,tt as er,ua as tr,ur as nr,vr as rr,vu as ir,ws as V,xr as ar,yr as H,zr as or,zs as sr}from"./index-Bq-e5gM-.js";import{n as U,r as W}from"./LessonText-CuJc98SG.js";import{t as cr}from"./TopBar-Bslqy6fU.js";import{a as lr,c as ur,d as dr,f as ei,h as ti,i as ni,l as ri,m as G,n as ii,o as ai,p as oi,r as si,s as ci,t as li,u as ui}from"./pyramidSides-D2udDQCS.js";var K=l(),di=w([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ea=w(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ta=w(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=b(O(),1),na=(e=1)=>({"--line-scale":e}),ra=({puzzle:t,names:n,stickers:r,side:i,wrongSpots:a,onSelect:o})=>K.jsx(oi,{dir:`ltr`,style:na(t.net.scale),children:K.jsx(`svg`,{viewBox:t.net.box,role:`group`,"aria-label":h.allSides,children:t.sides.map(s=>{let c=t.net.draw(s);return K.jsxs(`g`,{"aria-label":n[s],"data-current":s===i,transform:`translate(${t.net.places[s].join()})`,...G(()=>o(s)),children:[t.getSpots(s).map(n=>{let{points:i,middle:o}=c.stickers[t.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":a.includes(n),fill:B(r[n]).background}),K.jsx(e,{letter:r[n],x:o[0],y:o[1],size:t.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},s)})})}),ia=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??h.problems[e],aa=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:c}=e,l=t(),u=l.sides??h.sides,d={...h.colours,...l.colours},[f,p]=q.useState(o[0]),[m,g]=q.useState(null),[_,v]=q.useState(null),[y,b]=q.useState(!1),[S,C]=q.useState(null),w=m??c(f).find(e=>!n[e])??null,T=_?.spots??[],E=y?_:null,D=!n.includes(null),O=o.indexOf(f),k=e=>c(e).every(e=>n[e]),A=e=>{p(e),g(null),b(!1),C(null)},j=t=>{v(t);let n=t.spots.some(t=>e.getSide(t)===f);t.spots.length>0&&!n&&A(e.getSide(t.spots[0])),b(!0)};return K.jsxs(K.Fragment,{children:[K.jsx(ra,{puzzle:e,names:u,stickers:n,side:f,wrongSpots:T,onSelect:A}),K.jsxs(lr,{"data-wrong":!!E,"aria-live":`polite`,children:[K.jsx(x,{variant:`subtitle1`,component:`h2`,children:E?h.problems.title:S?S.isMoved?h.moved.title:h.turned.title:l.sideTitle(O+1,u[f])}),K.jsx(W,{children:K.jsx(U,{children:(()=>{if(E)return ia(E,l,d);if(S){let e=S.sides.map(e=>u[e]);return`${S.isMoved?h.moved.text:h.turned.mini(e.join(h.comma))} ${l.solveNow}`}return l.howToHold[f]})()})})]}),K.jsxs(ei,{children:[K.jsx(dr,{puzzle:e,sideNames:u,colourNames:d,stickers:n,side:f,chosenSpot:w,wrongSpots:T,onChoose:g}),e.turnSide&&K.jsxs(s,{disabled:!k(f),onClick:()=>{r(e.turnSide(n,f)),g(null),v(null),C(null)},children:[K.jsx(ea,{}),h.turnSide]})]}),K.jsx(ii,{colours:e.colours,names:d,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{w===null||e.isFixed?.(w)||(r(n.map((e,n)=>n===w?t:e)),g(null),v(null),C(null))}}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(s,{onClick:()=>{window.confirm(l.confirmClear)&&(i(),v(null),A(o[0]))},children:h.clear}),D?K.jsx(s,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),A(o[0]),v(null),C(i)):t?j(t):(v(null),a())},children:h.solve}):K.jsx(s,{variant:k(f)?`contained`:`outlined`,onClick:()=>{let t=E?null:e.findEarly?.(n);if(t){j(t);return}let r=[...o.slice(O+1),...o.slice(0,O)];A(r.find(e=>!k(e))??r[0])},children:h.nextSide})]})})]})},oa=e=>K.jsx(aa,{puzzle:li,getWords:()=>h.pyramid,...e}),sa=k(.2),ca=k(.16),la=3.35,ua={sides:d,colours:c,numOfColour:5,getSpots:D,getPlace:or,getSide:r,findProblem:g,putTogether:u,turnSide:E,signSize:.75,net:{box:`-0.2 -0.2 ${4*la+.05} ${3*la+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*la)])),draw:()=>sa},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ca}},da=e=>K.jsx(aa,{puzzle:ua,getWords:()=>({sideTitle:h.sideTitle,...h.skewb}),...e}),eo=e=>Object.fromEntries(tn.map(t=>[t,e(t)])),to=tr(.08),no=eo(e=>st(to[e])),ro=eo(e=>st(ae(e,.07))),io=at+.12,ao={sides:tn,colours:ee,numOfColour:11,getSpots:ce,getPlace:P,getSide:rn,isFixed:de,findEarly:on,findProblem:re,putTogether:()=>null,turnSide:le,signSize:.26,net:{box:N.join(` `),places:eo(e=>to[e].at),draw:e=>no[e],scale:.4},big:{box:`${-io} ${-io} ${2*io} ${2*io}`,draw:e=>ro[e],scale:.4}},oo=e=>K.jsx(aa,{puzzle:ao,getWords:()=>h.megaminx,...e}),so=f.div`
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
  ${sn} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${p} {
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
`,co=f.div`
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
  ${sn} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${p} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,lo=`#1b1f26`,uo=1.95,es={U:0,D:2*uo},ts=({drawing:{body:t,stickers:n}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:t,fill:lo,stroke:lo,strokeWidth:.08}),n.map(({letter:t,points:n,middle:r},i)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:n,fill:o[R(t)]}),K.jsx(e,{letter:R(t),x:r[0],y:r[1],size:i===0?.55:.3})]},t))]}),ns=e=>[...C(e)].map(e=>h.colours[R(e)]).join(h.comma),rs=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(V(t)?2:1),0),[c,l]=se(e);return K.jsxs(`g`,{transform:`translate(${es[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ot({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ot(e),o=a+t;return K.jsx(`g`,{"aria-label":h.sticker(o+1,ns(e.code)),"aria-pressed":r===o,...G(()=>i(o)),children:K.jsx(ts,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:ot(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},is={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},as=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":ns(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:is[t],"aria-hidden":!0,children:K.jsx(ts,{drawing:ot({name:C(e),layer:t,start:V(e)?-.5:0})})})}),os=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:nn(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:o[R(e)],stroke:lo,strokeWidth:.02},r))}),ss=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),cs=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=h.square1,{placed:o,next:c}=v(e),l=_(e),[u,d]=q.useState(o.length>0),[f,p]=q.useState(null),[m,g]=q.useState(null),[b,S]=q.useState(!1),C=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),p(null),g(null)},w=n=>{if(g(null),f===null||f===n){p(f===n?null:n);return}let[r,i]=[f,n].map(e=>o[e].code);V(r)===V(i)?(t(ss(e,f,n)),p(null)):p(n)},T=e=>f===null?!c||!rt(e,c):V(e)!==V(o[f].code),E=e=>{T(e)?g(f===null?`overCut`:`otherSize`):C(f??o.length,e)},D=()=>{let t=e.findLastIndex(Boolean);C(t,null)},O=()=>{window.confirm(i.confirmClear)&&(n(),p(null),g(null),d(!1))},k=async()=>{S(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),g(`failed`)}S(!1)},A=u?f===null?c?c.layer===`U`?`upper`:`lower`:l?`compare`:`middle`:c?`correct`:`swap`:`hold`,j=(f===null?c:o[f])?.layer??`U`,M=u&&!!c;return K.jsxs(K.Fragment,{children:[u&&K.jsx(so,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*uo} ${2*uo}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(rs,{layer:e,placed:o,next:u&&f===null?c:null,chosen:f,onChoose:w},e))})}),K.jsxs(lr,{"data-wrong":!!m,"aria-live":`polite`,children:[K.jsx(x,{variant:`subtitle1`,component:`h2`,children:m?h.problems.title:i.steps[A].title}),K.jsx(W,{children:K.jsx(U,{children:m?i.problems[m]??h.problems[m]:i.steps[A].text})})]}),M&&K.jsx(co,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:y.flat().map(t=>K.jsx(as,{code:t,layer:j,isUsed:e.includes(t),isBlocked:T(t),onChoose:E},t))}),u&&!M&&K.jsx(co,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[a]===t,onClick:()=>C(a,t),children:[K.jsx(os,{isTurned:t===`turned`}),i.middle[t]]},t))}),!u&&K.jsx(co,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(os,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(s,{onClick:O,children:h.clear}),o.length>0&&K.jsx(s,{onClick:D,children:i.undo}),!u&&K.jsx(s,{variant:`contained`,onClick:()=>d(!0),children:i.ready}),l&&K.jsx(s,{variant:`contained`,disabled:b,onClick:k,children:b?h.solving:h.solve})]})})]})},ls=.76,us=100*ls,ds=f.div`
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

  ${p} {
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
`,ec=f.div`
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

  ${p} {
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
`,tc=f.div`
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
    grid-template: ${12}% ${us}% ${12}% / ${12}% ${us}% ${12}%;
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
`,nc=f.div`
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
`,rc=f.div`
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
`,ic=({side:e,children:t})=>{let{top:n,...r}=e?te(e):{};return K.jsxs(rc,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:B(n),children:h.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:B(t)},e))]})},ac=[0,1,2,3],oc=e=>{let t=e.length/I.length;return I.map((n,r)=>e.slice(r*t,(r+1)*t))},sc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return sc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},cc=e=>ac.map(t=>sc(e,t)),lc=(e,t)=>oc(e).flatMap((e,n)=>I[n]===t?sc(e):e),uc=I.reduce(e=>e.flatMap(e=>ac.map(t=>[...e,t])),[[]]),dc=e=>e.every(e=>e===0)?0:new Set(e).size,el=e=>e>3?10:4,tl=(e,t)=>{if(!I.every(n=>S(t,n).every(t=>e[t])))return null;let n=oc(e).map(cc),r=e=>j(e.all,t)===null,i=uc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:L(r,t),numHolds:dc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>el(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=I.filter(n=>S(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},nl={F:[108,196,32],B:[54,158,212]},rl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},il=.04,al=.004,Y=e=>{let t=e.map(rl),n=il*Math.max(...t,al),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ol=e=>Math.log(e.map(rl).reduce((e,t)=>e+t,0)/3+il),sl=e=>Object.fromEntries(F.map(t=>[t,Y(e[t])])),cl=sl(J),ll=[{...J,...nl},{...J,F:nl.F},{...J,B:nl.B}].map(sl),ul=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},dl=e=>e.reduce((e,t)=>e+t,0),X=e=>dl(e)/e.length,eu=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),tu=(e,t)=>e.map((e,n)=>e-t[n]),nu=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=tu(e,t);return n*n+r*r},ru=(e,t)=>e.filter(e=>T(Number(e),t)),iu=.15,au=(e,t,n)=>{if(!i(n))return()=>0;let r=H(t,n),a=rr(n,r);if(!e[a])return()=>0;let o=ol(e[t])-ol(e[a]);return e=>{let t=ol(J[e])-ol(J[r]);return iu*(o-t)**2}},ou=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return F.reduce((e,t)=>r(t)<r(e)?t:e)},su=(e,t)=>e.length===F.length*ar(t),cu=(e,t=cl)=>Object.fromEntries(F.map(n=>[n,nu(t[n],e)])),lu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),uu=.6,du=3,ed=(e,t,n)=>{let r=Object.keys(e);if(su(r,n))return cu(tu(eu(Object.values(e),X),eu(Object.values(cl),X)));let i=ru(r,n),a=a=>dl(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?du*o(H(r,n)):Math.min(...F.map(o))})),o=(e,t)=>lu.map(t=>cu(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(cl,0).concat(ll.flatMap(e=>o(e,uu))).reduce((e,t)=>t.cost<e.cost?t:e).known},td=(e,t,n)=>{let r=Object.keys(e),i=ru(r,n),a=(r,a)=>i.includes(r)&&H(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(F.map(e=>[e,ar(n)])),s={};for(let e of i)s[e]=H(e,n),o[s[e]]--;r.flatMap(e=>F.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of F)for(let t of F){if(e===t)continue;let n=[c(e,t),c(t,e)],r=F.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},nd=4,rd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Y(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,au(e,n,t)])),a=ed(n,i,t),o=su(r,t),s={};for(let e=0;e<(o?nd:1);e++)s=o?td(n,a,t):Object.fromEntries(r.map(e=>[e,ou(n[e],a,i[e])])),a=Object.fromEntries(F.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,eu(t.map(e=>n[e]),ul)]:[e,a[e]]}));for(let e of ru(r,t))s[e]=H(e,t);return s},id=`URL`,ad=(e,t)=>{let n=Y(e),[r]=ll;if(ou(n,r)===t)return!1;let i=ou(n,cl);return i===t||id.includes(i)&&id.includes(t)?!1:![i,t].includes(`D`)},od=20,sd=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<od},cd=.15,ld=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(Y));return r.some(e=>cc(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<cd))},ud=.4,dd=.25,ef=.5,tf=.6,nf=[.05,.2],rf=[.85,1],af=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>dl(e)-dl(t))},of=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},sf=200,cf=245,lf=e=>{let t=of(e,nf),n=of(e,rf),r=n.map((e,n)=>e>cf?1:rl(e)-rl(t[n]));return Math.max(...n)>sf&&Z(Y(t),Y(n))>.09&&Math.min(...r)>.1*Math.max(...r)},uf=(e,t,n,r)=>{let i=i=>af(e,t,n,r,i);return lf(i(ef))?of(i(tf),nf):of(i(ud),[dd,.75])},df=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(S(t,n).map((n,i)=>[n,uf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ep,save:tp,subscribe:np}=m(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),rp=()=>ep().hand,ip=()=>tp({hand:rp()===`left`?`right`:`left`}),ap=np,op=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,sp=[`NotAllowedError`,`SecurityError`],cp=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(sp.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},lp=e=>32*Math.max(3,e),up=250,dp=[1,2],em=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ls*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},tm=(e,t,n,r)=>{if(t.length>0&&sd(e,t.at(-1)))return`sameSide`;let i=rr(n,r);return i===null?ld(e,t)?`shownSide`:null:ad(e[i],r)?`otherSide`:null},nm=({order:e,cubeSize:t,onSee:r,onDone:a,onClose:o})=>{let c=q.useRef(null),l=q.useRef(null),{state:u,isBack:d}=cp(c),f=q.useSyncExternalStore(ap,rp),[p,m]=q.useState(null),g=p??(d?2:1),[_,v]=q.useState([]),[y,b]=q.useState({}),[C,w]=q.useState(null),T=e[_.length],E=T?S(t,T):[];q.useEffect(()=>{if(u!==`on`||!T)return;let e=setInterval(()=>{let e=em(c.current,l.current,g);if(!e)return;let n=df(e,t,T);b(rd(Object.assign({},..._,n),t)),tm(n,_,t,T)||w(null)},up);return()=>clearInterval(e)},[u,t,T,_,g]);let D=()=>{let n=em(c.current,l.current,g);if(!n)return;let i=df(n,t,T),o=tm(i,_,t,T);if(!C&&o){w(o);return}w(null);let s=[..._,i];r(rd(Object.assign({},...s),t)),s.length===e.length?a():v(s)},O=()=>{w(null),v(_.slice(0,-1))},k=u===`on`,A=h.howToHold[i(t)?`normal`:`mini`][T];return K.jsxs(ds,{children:[K.jsxs(`header`,{children:[K.jsx(x,{variant:`h6`,component:`h2`,children:h.sideTitle(_.length+1,h.sides[T])}),K.jsxs(`div`,{children:[k&&K.jsx(ct,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":h.camera.zoom,onChange:(e,t)=>t&&m(t),children:dp.map(e=>K.jsx(et,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(n,{"aria-label":h.camera.close,onClick:o,children:K.jsx(ir,{})})]})]}),K.jsx(W,{as:`p`,"data-doubtful":!!C,"aria-live":`polite`,children:K.jsx(U,{children:k?C===`sameSide`?`${h.camera.sameSide} ${A}`:C===`shownSide`?h.camera.shownSide:C?h.camera.otherSide(h.holdColours[T]):A:h.camera[u]})}),K.jsxs(tc,{children:[K.jsx(`video`,{ref:c,muted:!0,playsInline:!0,hidden:!k,style:{transform:`scale(${g})`}}),K.jsx(`canvas`,{ref:l,width:lp(t),height:lp(t),hidden:!0}),k&&K.jsx(ic,{side:i(t)?T:null,children:K.jsx(nc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:E.map(e=>K.jsx(`span`,{children:y[e]&&K.jsx(`i`,{style:B(y[e])})},e))})})]}),K.jsxs(ec,{"data-hand":f,dir:`ltr`,children:[K.jsx(s,{variant:`contained`,size:`large`,startIcon:K.jsx(di,{}),disabled:!k,onClick:D,children:C?h.camera.takeAnyway:h.camera.take}),K.jsx(n,{"aria-label":h.camera.otherHand,title:h.camera.otherHand,onClick:ip,children:K.jsx(ta,{})}),K.jsx(s,{disabled:_.length===0,onClick:O,children:h.camera.previous})]}),K.jsxs(x,{variant:`body2`,color:`text.secondary`,children:[i(t)&&h.camera.edges,!i(t)&&_.length>0&&h.camera.anyOrder,` `,_.length===0&&`${h.camera.fit} ${h.camera.private}`,K.jsx(`span`,{children:h.camera.shiny})]})]})},rm=({isOpen:e,...t})=>K.jsx(it,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(nm,{...t})}),im=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],am=(e,t,n)=>n===0?e:am(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),om=e=>im.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:am(S(e,t),e,r)}))),sm=I.indexOf(`F`),cm=[...`RUDLB`].map(e=>I.indexOf(e)),lm=3,um=(e,t,n)=>{let r=[],i=e[sm][0].map(()=>null),a=I.map(()=>i);a[sm]=e[sm][0];let o=(s,c,l,u)=>{if(s===cm.length){let e=a.flat();r.push({stickers:e,numWrong:L(e,t),numMoved:u,numHolds:dc(l)});return}let d=cm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,tt(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,cm,[0],0),r},dm=(e,t)=>{let n=oc(e).map(cc),r=t>2?lm:0;for(let e=0;e<=r;e++){let[r]=um(n,t,e).filter(({numWrong:e})=>e<=el(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},eh=(e,t)=>{let n=tl(e,t),r=I.every(n=>S(t,n).every(t=>e[t]));if(i(t)||!r)return n;let a=n?.stickers??e;if(!j(a,t))return n;let o=dm(e,t);return o&&(o.numWrong<L(a,t)||!j(o.stickers,t))?{stickers:o.stickers,sides:[],isMoved:!0}:n},th=(e,t,n,r)=>{let i=om(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=tl(s,r);return c&&!j(c.stickers,r)?c.stickers:s},nh=f.div`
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

  ${p} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,rh=.87,ih=.42,ah=[0,1],oh={top:{start:[0,-2*ih],row:[rh,ih],column:[-.87,ih]},before:{start:[-.87,-.42],row:[rh,ih],column:ah},next:{start:[0,0],row:[rh,-.42],column:ah}},sh=`#16181c`,ch=.09,lh=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),uh=({spots:t,place:n,stickers:r,cubeSize:i,number:a})=>{let o=lh(oh[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:sh,stroke:sh}),t.map((t,n)=>{let[a,s]=[ch,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=B(r[t]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":r[t],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),K.jsx(e,{letter:r[t],x:c,y:u,size:.7/i})]},t)}),a&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:s,cy:c,r:.17}),K.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},dh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:a})=>K.jsx(nh,{dir:`ltr`,children:om(t).map(o=>{let[{face:s}]=o;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:i(t)?B(s):null,children:i(t)?h.onTop[s]:h.sides[s]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:i,place:o,spots:s})=>K.jsx(`g`,{"aria-label":h.sides[i],"data-chosen":i in n,"data-moved":r&&i in n,...G(()=>a(i)),children:K.jsx(uh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[i]})},i))})]},s)})}),Q=[...`FRBLUD`],eg={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},$=(e,t,n)=>S(t,n).every(t=>e[t]),tg=({stickers:t,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>K.jsx(ai,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":h.allSides,children:Q.map(o=>{let[s,c]=eg[o],l=3/n;return K.jsxs(`g`,{"aria-label":h.sides[o],"data-current":r.includes(o),...G(()=>a(o)),children:[S(n,o).map((r,a)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:B(t[r]).background}),K.jsx(e,{letter:t[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),K.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?h.problems.tooMany(h.colours[t],n,r):h.problems[e],rg=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,a]=q.useState(Q[0]),[o,c]=q.useState(null),[l,u]=q.useState(null),[d,f]=q.useState(!1),[p,m]=q.useState(!1),[g,_]=q.useState(!1),[v,y]=q.useState(!1),[b,C]=q.useState(!1),[w,E]=q.useState([]),[D,O]=q.useState(!1),[k,A]=q.useState(null),M=i(t),ee=S(t,r),te=o??ee.find(t=>!e[t])??null,ne=l?.spots??[],N=d?l:null,re=Q.every(n=>$(e,t,n)),ae=Q.indexOf(r),P=e=>{a(e),c(null),f(!1),y(!1),C(!1),E([]),O(!1),A(null)},F=()=>{P(Q[0]),u(null),y(!0)},oe=e=>{z(e.stickers),F(),E(Q.filter(t=>e.sides.includes(t))),O(!!e.isMoved)},se=()=>{F(),A({numbers:{}})},ce=n=>{let[r]=Object.keys(k.numbers);r?r===n?A({numbers:{}}):(z(th(e,r,n,t)),A({numbers:{[n]:1,[r]:2},isDone:!0})):A({numbers:{[n]:1}})},I=k!==null&&!k.isDone,le=k?.numbers??{},L=I?ce:P;return K.jsxs(K.Fragment,{children:[op()&&K.jsxs(ni,{children:[K.jsx(s,{variant:`outlined`,startIcon:K.jsx(di,{}),onClick:()=>{(!e.some((e,n)=>e&&!T(n,t))||window.confirm(h.camera.confirm))&&_(!0)},children:h.camera.open}),K.jsx(rm,{isOpen:g,order:Q,cubeSize:t,onSee:e=>{z(e),u(null)},onDone:()=>{_(!1);let e=eh(nt().stickers[t],t);e?oe(e):(F(),C(!0))},onClose:()=>_(!1)})]}),K.jsx(tg,{stickers:e,cubeSize:t,sides:v?Object.keys(le):[r],wrongSpots:ne,onSelect:L}),K.jsxs(lr,{"data-wrong":!!N,"aria-live":`polite`,children:[K.jsx(x,{variant:`subtitle1`,component:`h2`,children:N?h.problems.title:k?h.swap.title:D?h.moved.title:w.length>0?h.turned.title:b?h.camera.doneTitle:v?h.compare.title:h.sideTitle(ae+1,h.sides[r])}),K.jsx(W,{children:K.jsx(U,{children:(()=>{if(N)return ng(N);if(k?.isDone)return h.swap.done;if(k)return Object.keys(le).length>0?h.swap.second:h.swap.first;if(D)return`${h.moved.text} ${h.compare.text}`;if(w.length>0){let e=M?h.holdColours:h.sides,t=w.map(t=>e[t]).join(h.comma);return`${h.turned[M?`normal`:`mini`](t)} ${h.compare.text}`}return b?`${h.compare.text} ${h.camera.done}`:v?h.compare.text:h.howToHold[M?`normal`:`mini`][r]})()})})]}),v?K.jsx(dh,{stickers:e,cubeSize:t,numbers:le,hasSwapped:k?.isDone,onSelect:L}):K.jsxs(K.Fragment,{children:[K.jsxs(ri,{children:[K.jsx(ic,{side:M?r:null,children:K.jsx(si,{stickers:e,cubeSize:t,side:r,spots:ee,spot:te,wrongSpots:ne,onChoose:c})}),K.jsxs(s,{disabled:!$(e,t,r),onClick:()=>{z(lc(e,r)),c(null),u(null)},children:[K.jsx(ea,{}),h.turnSide]})]}),K.jsx(ii,{getNumLeft:n=>ar(t)-lt(e,n),onPaint:e=>{te!==null&&(ie(te,e),c(null),u(null))}})]}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(s,{onClick:()=>{window.confirm(h.confirmClear)&&(dt(),u(null),P(Q[0]))},children:h.clear}),re&&!v&&K.jsx(s,{onClick:F,children:h.compare.button}),re&&v&&!M&&K.jsx(s,{onClick:I?F:se,children:I?h.swap.cancel:h.swap.button}),re?K.jsx(s,{variant:`contained`,disabled:p,onClick:async()=>{let r=j(e,t),i=r&&eh(e,t);if(i&&!j(i.stickers,t))oe(i);else if(u(r),r)r.spots.length>0&&P(H(r.spots[0],t)),f(!0);else{m(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),f(!0)}m(!1)}},children:p?h.solving:h.solve}):K.jsx(s,{variant:$(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...Q.slice(ae+1),...Q.slice(0,ae)];P(n.find(n=>!$(e,t,n))??n[0])},children:h.nextSide})]})})]})},ig={[un]:oa,[sr]:da,[M]:cs,[ue]:oo},ag=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=q.useSyncExternalStore(nr,nt);q.useEffect(()=>{r===5?ti():ig[r]||A()},[r]),q.useEffect(()=>ut(`solver`,ln(r)),[r]);let a=async()=>{cn(await an(i[r],r)),n(r)},o=ig[r],{title:s}=t.screens[o?`own${r}`:`own`];return K.jsxs(en,{children:[K.jsx(cr,{title:s,onBack:e}),K.jsxs(ur,{children:[K.jsx(ui,{children:K.jsx(ne,{sizes:oe,value:r,onChange:dn})}),o?K.jsx(o,{stickers:i[r],onChange:z,onClear:dt,onSolve:a}):K.jsx(rg,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{ag as default};