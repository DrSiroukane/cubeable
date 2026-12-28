import{$n as e,Ar as t,C as n,Cr as r,Do as i,Dr as a,Du as o,Ea as s,Eo as c,Er as l,Ft as u,Gi as d,Gn as f,Ji as p,Jn as m,Ki as h,Kn as g,Ml as _,Mr as v,Mt as y,Nr as b,Oi as x,Pc as S,Pi as C,Q as w,Qi as T,Qn as E,Qr as D,Sr as O,Tr as k,Tu as A,Vc as j,W as M,Wn as N,Xr as P,Yr as F,Z as ee,Zn as te,Zr as ne,_ as I,_r as L,aa as re,ai as ie,ar as ae,ba as R,cr as z,dr as oe,er as se,f as ce,fr as B,h as le,hr as ue,ii as de,ir as et,ja as tt,jr as nt,ka as V,kr as rt,ku as it,lo as at,lr as H,m as ot,ni as st,nl as ct,nr as U,oa as lt,oi as ut,or as dt,p as en,po as tn,pr as W,qi as nn,qn as rn,ri as an,rt as on,si as sn,sr as G,ti as cn,tr as K,ur as ln,vl as un,vr as dn,xr as er,zc as tr}from"./index-DTciTEx3.js";import{n as nr,r as rr}from"./LessonText-C25xSsFn.js";import{t as ir}from"./TopBar-Cdi56DXu.js";import{a as ar,c as or,d as sr,f as cr,h as lr,i as ur,l as dr,m as ei,n as ti,o as ni,p as ri,r as ii,s as ai,t as oi,u as si}from"./pyramidSides-DcGY5wXE.js";var q=c(),ci=tn([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),li=tn(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ui=tn(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=it(o(),1),di=(e=1)=>({"--line-scale":e}),ea=({puzzle:e,names:t,stickers:n,side:r,wrongSpots:i,onSelect:a})=>q.jsx(ri,{dir:`ltr`,style:di(e.net.scale),children:q.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":C.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return q.jsxs(`g`,{"aria-label":t[o],"data-current":o===r,transform:`translate(${e.net.places[o].join()})`,...ei(()=>a(o)),children:[e.getSpots(o).map(t=>{let{points:r,middle:a}=s.stickers[e.getPlace(t)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:r,"data-wrong":i.includes(t),fill:u(n[t]).background}),q.jsx(y,{letter:n[t],x:a[0],y:a[1],size:e.signSize})]},t)}),q.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ta=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??C.problems[e],na=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:c}=e,l=t(),u=l.sides??C.sides,d={...C.colours,...l.colours},[f,p]=J.useState(o[0]),[m,h]=J.useState(null),[g,_]=J.useState(null),[v,y]=J.useState(!1),[b,x]=J.useState(null),S=m??c(f).find(e=>!n[e])??null,w=g?.spots??[],T=v?g:null,E=!n.includes(null),D=o.indexOf(f),O=e=>c(e).every(e=>n[e]),k=e=>{p(e),h(null),y(!1),x(null)},A=t=>{_(t);let n=t.spots.some(t=>e.getSide(t)===f);t.spots.length>0&&!n&&k(e.getSide(t.spots[0])),y(!0)};return q.jsxs(q.Fragment,{children:[q.jsx(ea,{puzzle:e,names:u,stickers:n,side:f,wrongSpots:w,onSelect:k}),q.jsxs(ar,{"data-wrong":!!T,"aria-live":`polite`,children:[q.jsx(V,{variant:`subtitle1`,component:`h2`,children:T?C.problems.title:b?b.isMoved?C.moved.title:C.turned.title:l.sideTitle(D+1,u[f])}),q.jsx(rr,{children:q.jsx(nr,{children:(()=>{if(T)return ta(T,l,d);if(b){let e=b.sides.map(e=>u[e]);return`${b.isMoved?C.moved.text:C.turned.mini(e.join(C.comma))} ${l.solveNow}`}return l.howToHold[f]})()})})]}),q.jsxs(cr,{children:[q.jsx(sr,{puzzle:e,sideNames:u,colourNames:d,stickers:n,side:f,chosenSpot:S,wrongSpots:w,onChoose:h}),e.turnSide&&q.jsxs(s,{disabled:!O(f),onClick:()=>{r(e.turnSide(n,f)),h(null),_(null),x(null)},children:[q.jsx(li,{}),C.turnSide]})]}),q.jsx(ti,{colours:e.colours,names:d,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{S===null||e.isFixed?.(S)||(r(n.map((e,n)=>n===S?t:e)),h(null),_(null),x(null))}}),q.jsx(ai,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(s,{onClick:()=>{window.confirm(l.confirmClear)&&(i(),_(null),k(o[0]))},children:C.clear}),E?q.jsx(s,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),k(o[0]),_(null),x(i)):t?A(t):(_(null),a())},children:C.solve}):q.jsx(s,{variant:O(f)?`contained`:`outlined`,onClick:()=>{let t=T?null:e.findEarly?.(n);if(t){A(t);return}let r=[...o.slice(D+1),...o.slice(0,D)];k(r.find(e=>!O(e))??r[0])},children:C.nextSide})]})})]})},ra=e=>q.jsx(na,{puzzle:oi,getWords:()=>C.pyramid,...e}),ia=I(.2),aa=I(.16),oa=3.35,sa={sides:l,colours:k,numOfColour:5,getSpots:nt,getPlace:rt,getSide:t,findProblem:a,putTogether:v,turnSide:b,signSize:.75,net:{box:`-0.2 -0.2 ${4*oa+.05} ${3*oa+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*oa)])),draw:()=>ia},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>aa}},ca=e=>q.jsx(na,{puzzle:sa,getWords:()=>({sideTitle:C.sideTitle,...C.skewb}),...e}),la=e=>Object.fromEntries(P.map(t=>[t,e(t)])),ua=nn(.08),da=la(e=>de(ua[e])),eo=la(e=>de(p(e,.07))),to=h+.12,no={sides:P,colours:F,numOfColour:11,getSpots:st,getPlace:cn,getSide:an,isFixed:ie,findEarly:ne,findProblem:D,putTogether:()=>null,turnSide:ut,signSize:.26,net:{box:d.join(` `),places:la(e=>ua[e].at),draw:e=>da[e],scale:.4},big:{box:`${-to} ${-to} ${2*to} ${2*to}`,draw:e=>eo[e],scale:.4}},ro=e=>q.jsx(na,{puzzle:no,getWords:()=>C.megaminx,...e}),io=i.div`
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
  ${T} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${M} {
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
`,ao=i.div`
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
  ${T} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${M} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,oo=`#1b1f26`,so=1.95,co={U:0,D:2*so},lo=({drawing:{body:e,stickers:t}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:e,fill:oo,stroke:oo,strokeWidth:.08}),t.map(({letter:e,points:t,middle:r},i)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:t,fill:n[le(e)]}),q.jsx(y,{letter:le(e),x:r[0],y:r[1],size:i===0?.55:.3})]},e))]}),uo=e=>[...tr(e)].map(e=>C.colours[le(e)]).join(C.comma),es=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(j(t)?2:1),0),[c,l]=ce(e);return q.jsxs(`g`,{transform:`translate(${co[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ot({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ot(e),o=a+t;return q.jsx(`g`,{"aria-label":C.sticker(o+1,uo(e.code)),"aria-pressed":r===o,...ei(()=>i(o)),children:q.jsx(lo,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:ot(t[r]).body}),q.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},ts={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ns=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":uo(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:ts[t],"aria-hidden":!0,children:q.jsx(lo,{drawing:ot({name:tr(e),layer:t,start:j(e)?-.5:0})})})}),rs=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:en(e).map(({letter:e,from:t,to:r},i)=>q.jsx(`rect`,{x:t+.01,y:0,width:r-t-.02,height:.3,rx:.03,fill:n[le(e)],stroke:oo,strokeWidth:.02},i))}),is=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),as=({stickers:e,onChange:t,onClear:n,onSolve:i})=>{let a=C.square1,{placed:o,next:c}=r(e),l=O(e),[u,d]=J.useState(o.length>0),[f,p]=J.useState(null),[m,h]=J.useState(null),[g,_]=J.useState(!1),v=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),p(null),h(null)},y=n=>{if(h(null),f===null||f===n){p(f===n?null:n);return}let[r,i]=[f,n].map(e=>o[e].code);j(r)===j(i)?(t(is(e,f,n)),p(null)):p(n)},b=e=>f===null?!c||!er(e,c):j(e)!==j(o[f].code),x=e=>{b(e)?h(f===null?`overCut`:`otherSize`):v(f??o.length,e)},S=()=>{let t=e.findLastIndex(Boolean);v(t,null)},w=()=>{window.confirm(a.confirmClear)&&(n(),p(null),h(null),d(!1))},T=async()=>{_(!0),await new Promise(e=>setTimeout(e,50));try{await i()}catch(e){console.error(`Failed to solve this Square-1:`,e),h(`failed`)}_(!1)},E=u?f===null?c?c.layer===`U`?`upper`:`lower`:l?`compare`:`middle`:c?`correct`:`swap`:`hold`,D=(f===null?c:o[f])?.layer??`U`,k=u&&!!c;return q.jsxs(q.Fragment,{children:[u&&q.jsx(io,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*so} ${2*so}`,role:`group`,"aria-label":a.layers,children:[...`UD`].map(e=>q.jsx(es,{layer:e,placed:o,next:u&&f===null?c:null,chosen:f,onChoose:y},e))})}),q.jsxs(ar,{"data-wrong":!!m,"aria-live":`polite`,children:[q.jsx(V,{variant:`subtitle1`,component:`h2`,children:m?C.problems.title:a.steps[E].title}),q.jsx(rr,{children:q.jsx(nr,{children:m?a.problems[m]??C.problems[m]:a.steps[E].text})})]}),k&&q.jsx(ao,{dir:`ltr`,role:`group`,"aria-label":a.pieces,children:dn.flat().map(t=>q.jsx(ns,{code:t,layer:D,isUsed:e.includes(t),isBlocked:b(t),onChoose:x},t))}),u&&!k&&q.jsx(ao,{"data-count":`2`,role:`group`,"aria-label":a.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[L]===t,onClick:()=>v(L,t),children:[q.jsx(rs,{isTurned:t===`turned`}),a.middle[t]]},t))}),!u&&q.jsx(ao,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(rs,{isTurned:e}),e?a.orLikeThis:a.likeThis]},e))}),q.jsx(ai,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(s,{onClick:w,children:C.clear}),o.length>0&&q.jsx(s,{onClick:S,children:a.undo}),!u&&q.jsx(s,{variant:`contained`,onClick:()=>d(!0),children:a.ready}),l&&q.jsx(s,{variant:`contained`,disabled:g,onClick:T,children:g?C.solving:C.solve})]})})]})},os=.76,ss=100*os,cs=i.div`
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

  ${M} {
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
`,ls=i.div`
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

  ${M} {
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
`,us=i.div`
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
    grid-template: ${12}% ${ss}% ${12}% / ${12}% ${ss}% ${12}%;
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
`,ds=i.div`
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
`,ec=i.div`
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
`,tc=({side:e,children:t})=>{let{top:n,...r}=e?ln(e):{};return q.jsxs(ec,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:u(n),children:C.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:u(t)},e))]})},nc=[0,1,2,3],rc=e=>{let t=e.length/U.length;return U.map((n,r)=>e.slice(r*t,(r+1)*t))},ic=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ic(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ac=e=>nc.map(t=>ic(e,t)),oc=(e,t)=>rc(e).flatMap((e,n)=>U[n]===t?ic(e):e),sc=U.reduce(e=>e.flatMap(e=>nc.map(t=>[...e,t])),[[]]),cc=e=>e.every(e=>e===0)?0:new Set(e).size,lc=e=>e>3?10:4,uc=(e,t)=>{if(!U.every(n=>B(t,n).every(t=>e[t])))return null;let n=rc(e).map(ac),r=e=>G(e.all,t)===null,i=sc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:dt(r,t),numHolds:cc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>lc(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=U.filter(n=>B(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},dc={F:[108,196,32],B:[54,158,212]},el=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},tl=.04,nl=.004,X=e=>{let t=e.map(el),n=tl*Math.max(...t,nl),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},rl=e=>Math.log(e.map(el).reduce((e,t)=>e+t,0)/3+tl),il=e=>Object.fromEntries(K.map(t=>[t,X(e[t])])),al=il(Y),ol=[{...Y,...dc},{...Y,F:dc.F},{...Y,B:dc.B}].map(il),sl=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},cl=e=>e.reduce((e,t)=>e+t,0),Z=e=>cl(e)/e.length,ll=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ul=(e,t)=>e.map((e,n)=>e-t[n]),dl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ul(e,t);return n*n+r*r},eu=(e,t)=>e.filter(e=>ue(Number(e),t)),tu=.15,nu=(e,t,n)=>{if(!W(n))return()=>0;let r=H(t,n),i=z(n,r);if(!e[i])return()=>0;let a=rl(e[t])-rl(e[i]);return e=>{let t=rl(Y[e])-rl(Y[r]);return tu*(a-t)**2}},ru=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return K.reduce((e,t)=>r(t)<r(e)?t:e)},iu=(e,t)=>e.length===K.length*oe(t),au=(e,t=al)=>Object.fromEntries(K.map(n=>[n,dl(t[n],e)])),ou=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),su=.6,cu=3,lu=(e,t,n)=>{let r=Object.keys(e);if(iu(r,n))return au(ul(ll(Object.values(e),Z),ll(Object.values(al),Z)));let i=eu(r,n),a=a=>cl(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?cu*o(H(r,n)):Math.min(...K.map(o))})),o=(e,t)=>ou.map(t=>au(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(al,0).concat(ol.flatMap(e=>o(e,su))).reduce((e,t)=>t.cost<e.cost?t:e).known},uu=(e,t,n)=>{let r=Object.keys(e),i=eu(r,n),a=(r,a)=>i.includes(r)&&H(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(K.map(e=>[e,oe(n)])),s={};for(let e of i)s[e]=H(e,n),o[s[e]]--;r.flatMap(e=>K.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of K)for(let t of K){if(e===t)continue;let n=[c(e,t),c(t,e)],r=K.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},du=4,ed=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,nu(e,n,t)])),a=lu(n,i,t),o=iu(r,t),s={};for(let e=0;e<(o?du:1);e++)s=o?uu(n,a,t):Object.fromEntries(r.map(e=>[e,ru(n[e],a,i[e])])),a=Object.fromEntries(K.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ll(t.map(e=>n[e]),sl)]:[e,a[e]]}));for(let e of eu(r,t))s[e]=H(e,t);return s},td=`URL`,nd=(e,t)=>{let n=X(e),[r]=ol;if(ru(n,r)===t)return!1;let i=ru(n,al);return i===t||td.includes(i)&&td.includes(t)?!1:![i,t].includes(`D`)},rd=20,id=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<rd},ad=.15,od=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ac(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ad))},sd=.4,cd=.25,ld=.5,ud=.6,dd=[.05,.2],ef=[.85,1],tf=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>cl(e)-cl(t))},nf=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},rf=200,af=245,of=e=>{let t=nf(e,dd),n=nf(e,ef),r=n.map((e,n)=>e>af?1:el(e)-el(t[n]));return Math.max(...n)>rf&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},sf=(e,t,n,r)=>{let i=i=>tf(e,t,n,r,i);return of(i(ld))?nf(i(ud),dd):nf(i(sd),[cd,.75])},cf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(B(t,n).map((n,i)=>[n,sf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:lf,save:uf,subscribe:df}=A(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),ep=()=>lf().hand,tp=()=>uf({hand:ep()===`left`?`right`:`left`}),np=df,rp=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ip=[`NotAllowedError`,`SecurityError`],ap=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ip.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},op=e=>32*Math.max(3,e),sp=250,cp=[1,2],lp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=os*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},up=(e,t,n,r)=>{if(t.length>0&&id(e,t.at(-1)))return`sameSide`;let i=z(n,r);return i===null?od(e,t)?`shownSide`:null:nd(e[i],r)?`otherSide`:null},dp=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=J.useRef(null),o=J.useRef(null),{state:c,isBack:l}=ap(a),d=J.useSyncExternalStore(np,ep),[f,p]=J.useState(null),m=f??(l?2:1),[h,g]=J.useState([]),[_,v]=J.useState({}),[y,b]=J.useState(null),x=e[h.length],S=x?B(t,x):[];J.useEffect(()=>{if(c!==`on`||!x)return;let e=setInterval(()=>{let e=lp(a.current,o.current,m);if(!e)return;let n=cf(e,t,x);v(ed(Object.assign({},...h,n),t)),up(n,h,t,x)||b(null)},sp);return()=>clearInterval(e)},[c,t,x,h,m]);let w=()=>{let i=lp(a.current,o.current,m);if(!i)return;let s=cf(i,t,x),c=up(s,h,t,x);if(!y&&c){b(c);return}b(null);let l=[...h,s];n(ed(Object.assign({},...l),t)),l.length===e.length?r():g(l)},T=()=>{b(null),g(h.slice(0,-1))},E=c===`on`,D=C.howToHold[W(t)?`normal`:`mini`][x];return q.jsxs(cs,{children:[q.jsxs(`header`,{children:[q.jsx(V,{variant:`h6`,component:`h2`,children:C.sideTitle(h.length+1,C.sides[x])}),q.jsxs(`div`,{children:[E&&q.jsx(re,{exclusive:!0,size:`small`,color:`primary`,value:m,"aria-label":C.camera.zoom,onChange:(e,t)=>t&&p(t),children:cp.map(e=>q.jsx(lt,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(tt,{"aria-label":C.camera.close,onClick:i,children:q.jsx(at,{})})]})]}),q.jsx(rr,{as:`p`,"data-doubtful":!!y,"aria-live":`polite`,children:q.jsx(nr,{children:E?y===`sameSide`?`${C.camera.sameSide} ${D}`:y===`shownSide`?C.camera.shownSide:y?C.camera.otherSide(C.holdColours[x]):D:C.camera[c]})}),q.jsxs(us,{children:[q.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${m})`}}),q.jsx(`canvas`,{ref:o,width:op(t),height:op(t),hidden:!0}),E&&q.jsx(tc,{side:W(t)?x:null,children:q.jsx(ds,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:S.map(e=>q.jsx(`span`,{children:_[e]&&q.jsx(`i`,{style:u(_[e])})},e))})})]}),q.jsxs(ls,{"data-hand":d,dir:`ltr`,children:[q.jsx(s,{variant:`contained`,size:`large`,startIcon:q.jsx(ci,{}),disabled:!E,onClick:w,children:y?C.camera.takeAnyway:C.camera.take}),q.jsx(tt,{"aria-label":C.camera.otherHand,title:C.camera.otherHand,onClick:tp,children:q.jsx(ui,{})}),q.jsx(s,{disabled:h.length===0,onClick:T,children:C.camera.previous})]}),q.jsxs(V,{variant:`body2`,color:`text.secondary`,children:[W(t)&&C.camera.edges,!W(t)&&h.length>0&&C.camera.anyOrder,` `,h.length===0&&`${C.camera.fit} ${C.camera.private}`,q.jsx(`span`,{children:C.camera.shiny})]})]})},em=({isOpen:e,...t})=>q.jsx(R,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(dp,{...t})}),tm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],nm=(e,t,n)=>n===0?e:nm(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),rm=e=>tm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:nm(B(e,t),e,r)}))),im=U.indexOf(`F`),am=[...`RUDLB`].map(e=>U.indexOf(e)),om=3,sm=(e,t,n)=>{let r=[],i=e[im][0].map(()=>null),a=U.map(()=>i);a[im]=e[im][0];let o=(s,c,l,u)=>{if(s===am.length){let e=a.flat();r.push({stickers:e,numWrong:dt(e,t),numMoved:u,numHolds:cc(l)});return}let d=am[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,ae(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,am,[0],0),r},cm=(e,t)=>{let n=rc(e).map(ac),r=t>2?om:0;for(let e=0;e<=r;e++){let[r]=sm(n,t,e).filter(({numWrong:e})=>e<=lc(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},lm=(e,t)=>{let n=uc(e,t),r=U.every(n=>B(t,n).every(t=>e[t]));if(W(t)||!r)return n;let i=n?.stickers??e;if(!G(i,t))return n;let a=cm(e,t);return a&&(a.numWrong<dt(i,t)||!G(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},um=(e,t,n,r)=>{let i=rm(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=uc(s,r);return c&&!G(c.stickers,r)?c.stickers:s},dm=i.div`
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

  ${M} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,eh=.87,th=.42,nh=[0,1],rh={top:{start:[0,-2*th],row:[eh,th],column:[-.87,th]},before:{start:[-.87,-.42],row:[eh,th],column:nh},next:{start:[0,0],row:[eh,-.42],column:nh}},ih=`#16181c`,ah=.09,oh=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),sh=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=oh(rh[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:ih,stroke:ih}),e.map((e,t)=>{let[i,o]=[ah,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:d}=u(n[e]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:d,stroke:d}),q.jsx(y,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:o,cy:s,r:.17}),q.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},ch=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(dm,{dir:`ltr`,children:rm(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:W(t)?u(o):null,children:W(t)?C.onTop[o]:C.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":C.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ei(()=>i(a)),children:q.jsx(sh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],lh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},uh=(e,t,n)=>B(t,n).every(t=>e[t]),dh=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>q.jsx(ni,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":C.allSides,children:$.map(a=>{let[o,s]=lh[a],c=3/t;return q.jsxs(`g`,{"aria-label":C.sides[a],"data-current":n.includes(a),...ei(()=>i(a)),children:[B(t,a).map((n,i)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:u(e[n]).background}),q.jsx(y,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),q.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),eg=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?C.problems.tooMany(C.colours[t],n,r):C.problems[e],tg=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,a]=J.useState($[0]),[o,c]=J.useState(null),[l,u]=J.useState(null),[d,f]=J.useState(!1),[p,h]=J.useState(!1),[_,v]=J.useState(!1),[y,b]=J.useState(!1),[x,S]=J.useState(!1),[w,T]=J.useState([]),[D,O]=J.useState(!1),[k,A]=J.useState(null),j=W(n),M=B(n,i),N=o??M.find(e=>!t[e])??null,P=l?.spots??[],F=d?l:null,te=$.every(e=>uh(t,n,e)),ne=$.indexOf(i),I=e=>{a(e),c(null),f(!1),b(!1),S(!1),T([]),O(!1),A(null)},L=()=>{I($[0]),u(null),b(!0)},re=t=>{e(t.stickers),L(),T($.filter(e=>t.sides.includes(e))),O(!!t.isMoved)},ie=()=>{L(),A({numbers:{}})},ae=r=>{let[i]=Object.keys(k.numbers);i?i===r?A({numbers:{}}):(e(um(t,i,r,n)),A({numbers:{[r]:1,[i]:2},isDone:!0})):A({numbers:{[r]:1}})},R=k!==null&&!k.isDone,z=k?.numbers??{},se=R?ae:I;return q.jsxs(q.Fragment,{children:[rp()&&q.jsxs(ur,{children:[q.jsx(s,{variant:`outlined`,startIcon:q.jsx(ci,{}),onClick:()=>v(!0),children:C.camera.open}),q.jsx(em,{isOpen:_,order:$,cubeSize:n,onSee:t=>{e(t),u(null)},onDone:()=>{v(!1);let e=lm(m().stickers[n],n);e?re(e):(L(),S(!0))},onClose:()=>v(!1)})]}),q.jsx(dh,{stickers:t,cubeSize:n,sides:y?Object.keys(z):[i],wrongSpots:P,onSelect:se}),q.jsxs(ar,{"data-wrong":!!F,"aria-live":`polite`,children:[q.jsx(V,{variant:`subtitle1`,component:`h2`,children:F?C.problems.title:k?C.swap.title:D?C.moved.title:w.length>0?C.turned.title:x?C.camera.doneTitle:y?C.compare.title:C.sideTitle(ne+1,C.sides[i])}),q.jsx(rr,{children:q.jsx(nr,{children:(()=>{if(F)return eg(F);if(k?.isDone)return C.swap.done;if(k)return Object.keys(z).length>0?C.swap.second:C.swap.first;if(D)return`${C.moved.text} ${C.compare.text}`;if(w.length>0){let e=j?C.holdColours:C.sides,t=w.map(t=>e[t]).join(C.comma);return`${C.turned[j?`normal`:`mini`](t)} ${C.compare.text}`}return x?`${C.compare.text} ${C.camera.done}`:y?C.compare.text:C.howToHold[j?`normal`:`mini`][i]})()})})]}),y?q.jsx(ch,{stickers:t,cubeSize:n,numbers:z,hasSwapped:k?.isDone,onSelect:se}):q.jsxs(q.Fragment,{children:[q.jsxs(dr,{children:[q.jsx(tc,{side:j?i:null,children:q.jsx(ii,{stickers:t,cubeSize:n,side:i,spots:M,spot:N,wrongSpots:P,onChoose:c})}),q.jsxs(s,{disabled:!uh(t,n,i),onClick:()=>{e(oc(t,i)),c(null),u(null)},children:[q.jsx(li,{}),C.turnSide]})]}),q.jsx(ti,{getNumLeft:e=>oe(n)-et(t,e),onPaint:e=>{N!==null&&(E(N,e),c(null),u(null))}})]}),q.jsx(ai,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(s,{onClick:()=>{window.confirm(C.confirmClear)&&(g(),u(null),I($[0]))},children:C.clear}),te&&!y&&q.jsx(s,{onClick:L,children:C.compare.button}),te&&y&&!j&&q.jsx(s,{onClick:R?L:ie,children:R?C.swap.cancel:C.swap.button}),te?q.jsx(s,{variant:`contained`,disabled:p,onClick:async()=>{let e=G(t,n),i=e&&lm(t,n);if(i&&!G(i.stickers,n))re(i);else if(u(e),e)e.spots.length>0&&I(H(e.spots[0],n)),f(!0);else{h(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),f(!0)}h(!1)}},children:p?C.solving:C.solve}):q.jsx(s,{variant:uh(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(ne+1),...$.slice(0,ne)];I(e.find(e=>!uh(t,n,e))??e[0])},children:C.nextSide})]})})]})},ng={[un]:ra,[ct]:ca,[S]:as,[_]:ro},rg=({onBack:t,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=J.useSyncExternalStore(se,m);J.useEffect(()=>{r===5?lr():ng[r]||sn()},[r]);let a=async()=>{te(await rn(i[r],r)),n(r)},o=ng[r],{title:s}=x.screens[o?`own${r}`:`own`];return q.jsxs(w,{children:[q.jsx(ir,{title:s,onBack:t}),q.jsxs(or,{children:[q.jsx(si,{children:q.jsx(on,{sizes:N,value:r,onChange:f})}),o?q.jsx(o,{stickers:i[r],onChange:e,onClear:g,onSolve:a}):q.jsx(tg,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{rg as default};