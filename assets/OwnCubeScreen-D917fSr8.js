import{$ as e,$i as t,$n as n,$r as r,Aa as i,Ar as a,Au as o,Bc as s,C as c,Cr as l,Da as u,Do as d,Dr as f,Er as p,Eu as m,Fc as h,Fi as g,G as _,Gn as v,Hc as y,It as b,Ji as x,Jn as S,Ki as C,Kn as w,Ma as T,Mr as E,Nl as D,Nr as O,Nt as k,Oo as A,Or as j,Ou as ee,Pr as M,Q as te,Qn as ne,Qr as re,Sr as N,Xr as P,Yi as ie,Yn as ae,Zr as oe,_ as se,ai as F,ar as ce,ci as le,cr as I,dr as ue,er as L,f as de,fr as et,gr as tt,h as R,ii as nt,it as rt,jr as it,ki as at,lr as ot,m as st,mo as ct,mr as z,ni as lt,nr as B,oa as ut,oi as dt,or as en,p as tn,pr as V,qi as nn,qn as rn,ri as an,rl as on,rr as H,sa as sn,si as cn,sr as ln,tr as un,uo as dn,ur as U,vr as er,wr as tr,xa as nr,yl as rr,yr as ir}from"./index-B5oG2jhx.js";import{n as W,r as G}from"./LessonText-C3otl07w.js";import{t as ar}from"./TopBar-BMwZWKan.js";import{a as or,c as sr,d as cr,f as lr,h as ur,i as dr,l as ei,m as K,n as ti,o as ni,p as ri,r as ii,s as ai,t as oi,u as si}from"./pyramidSides-CnKZFwFy.js";var q=d(),ci=ct([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),li=ct(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ui=ct(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=o(ee(),1),di=(e=1)=>({"--line-scale":e}),ea=({puzzle:e,names:t,stickers:n,side:r,wrongSpots:i,onSelect:a})=>q.jsx(ri,{dir:`ltr`,style:di(e.net.scale),children:q.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":g.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return q.jsxs(`g`,{"aria-label":t[o],"data-current":o===r,transform:`translate(${e.net.places[o].join()})`,...K(()=>a(o)),children:[e.getSpots(o).map(t=>{let{points:r,middle:a}=s.stickers[e.getPlace(t)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:r,"data-wrong":i.includes(t),fill:b(n[t]).background}),q.jsx(k,{letter:n[t],x:a[0],y:a[1],size:e.signSize})]},t)}),q.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ta=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??g.problems[e],na=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:a,onSolve:o})=>{let{sides:s,getSpots:c}=e,l=t(),d=l.sides??g.sides,f={...g.colours,...l.colours},[p,m]=J.useState(s[0]),[h,_]=J.useState(null),[v,y]=J.useState(null),[b,x]=J.useState(!1),[S,C]=J.useState(null),w=h??c(p).find(e=>!n[e])??null,T=v?.spots??[],E=b?v:null,D=!n.includes(null),O=s.indexOf(p),k=e=>c(e).every(e=>n[e]),A=e=>{m(e),_(null),x(!1),C(null)},j=t=>{y(t);let n=t.spots.some(t=>e.getSide(t)===p);t.spots.length>0&&!n&&A(e.getSide(t.spots[0])),x(!0)};return q.jsxs(q.Fragment,{children:[q.jsx(ea,{puzzle:e,names:d,stickers:n,side:p,wrongSpots:T,onSelect:A}),q.jsxs(or,{"data-wrong":!!E,"aria-live":`polite`,children:[q.jsx(i,{variant:`subtitle1`,component:`h2`,children:E?g.problems.title:S?S.isMoved?g.moved.title:g.turned.title:l.sideTitle(O+1,d[p])}),q.jsx(G,{children:q.jsx(W,{children:(()=>{if(E)return ta(E,l,f);if(S){let e=S.sides.map(e=>d[e]);return`${S.isMoved?g.moved.text:g.turned.mini(e.join(g.comma))} ${l.solveNow}`}return l.howToHold[p]})()})})]}),q.jsxs(lr,{children:[q.jsx(cr,{puzzle:e,sideNames:d,colourNames:f,stickers:n,side:p,chosenSpot:w,wrongSpots:T,onChoose:_}),e.turnSide&&q.jsxs(u,{disabled:!k(p),onClick:()=>{r(e.turnSide(n,p)),_(null),y(null),C(null)},children:[q.jsx(li,{}),g.turnSide]})]}),q.jsx(ti,{colours:e.colours,names:f,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{w===null||e.isFixed?.(w)||(r(n.map((e,n)=>n===w?t:e)),_(null),y(null),C(null))}}),q.jsx(ai,{children:q.jsxs(te,{"data-spread":`true`,children:[q.jsx(u,{onClick:()=>{window.confirm(l.confirmClear)&&(a(),y(null),A(s[0]))},children:g.clear}),D?q.jsx(u,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),A(s[0]),y(null),C(i)):t?j(t):(y(null),o())},children:g.solve}):q.jsx(u,{variant:k(p)?`contained`:`outlined`,onClick:()=>{let t=E?null:e.findEarly?.(n);if(t){j(t);return}let r=[...s.slice(O+1),...s.slice(0,O)];A(r.find(e=>!k(e))??r[0])},children:g.nextSide})]})})]})},ra=e=>q.jsx(na,{puzzle:oi,getWords:()=>g.pyramid,...e}),ia=se(.2),aa=se(.16),oa=3.35,sa={sides:f,colours:p,numOfColour:5,getSpots:E,getPlace:a,getSide:it,findProblem:j,putTogether:O,turnSide:M,signSize:.75,net:{box:`-0.2 -0.2 ${4*oa+.05} ${3*oa+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*oa)])),draw:()=>ia},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>aa}},ca=e=>q.jsx(na,{puzzle:sa,getWords:()=>({sideTitle:g.sideTitle,...g.skewb}),...e}),la=e=>Object.fromEntries(oe.map(t=>[t,e(t)])),ua=x(.08),da=la(e=>F(ua[e])),eo=la(e=>F(ie(e,.07))),to=nn+.12,no={sides:oe,colours:P,numOfColour:11,getSpots:an,getPlace:lt,getSide:nt,isFixed:dt,findEarly:re,findProblem:r,putTogether:()=>null,turnSide:cn,signSize:.26,net:{box:C.join(` `),places:la(e=>ua[e].at),draw:e=>da[e],scale:.4},big:{box:`${-to} ${-to} ${2*to} ${2*to}`,draw:e=>eo[e],scale:.4}},ro=e=>q.jsx(na,{puzzle:no,getWords:()=>g.megaminx,...e}),io=A.div`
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
  ${t} {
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
`,ao=A.div`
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
  ${t} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${_} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,oo=`#1b1f26`,so=1.95,co={U:0,D:2*so},lo=({drawing:{body:e,stickers:t}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:e,fill:oo,stroke:oo,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:t,fill:c[R(e)]}),q.jsx(k,{letter:R(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),uo=e=>[...s(e)].map(e=>g.colours[R(e)]).join(g.comma),es=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(y(t)?2:1),0),[c,l]=de(e);return q.jsxs(`g`,{transform:`translate(${co[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=st({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=st(e),o=a+t;return q.jsx(`g`,{"aria-label":g.sticker(o+1,uo(e.code)),"aria-pressed":r===o,...K(()=>i(o)),children:q.jsx(lo,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:st(t[r]).body}),q.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},ts={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ns=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":uo(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:ts[t],"aria-hidden":!0,children:q.jsx(lo,{drawing:st({name:s(e),layer:t,start:y(e)?-.5:0})})})}),rs=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:tn(e).map(({letter:e,from:t,to:n},r)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:c[R(e)],stroke:oo,strokeWidth:.02},r))}),is=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),as=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let a=g.square1,{placed:o,next:s}=tr(e),c=l(e),[d,f]=J.useState(o.length>0),[p,m]=J.useState(null),[h,_]=J.useState(null),[v,b]=J.useState(!1),x=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),m(null),_(null)},S=n=>{if(_(null),p===null||p===n){m(p===n?null:n);return}let[r,i]=[p,n].map(e=>o[e].code);y(r)===y(i)?(t(is(e,p,n)),m(null)):m(n)},C=e=>p===null?!s||!N(e,s):y(e)!==y(o[p].code),w=e=>{C(e)?_(p===null?`overCut`:`otherSize`):x(p??o.length,e)},T=()=>{let t=e.findLastIndex(Boolean);x(t,null)},E=()=>{window.confirm(a.confirmClear)&&(n(),m(null),_(null),f(!1))},D=async()=>{b(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),_(`failed`)}b(!1)},O=d?p===null?s?s.layer===`U`?`upper`:`lower`:c?`compare`:`middle`:s?`correct`:`swap`:`hold`,k=(p===null?s:o[p])?.layer??`U`,A=d&&!!s;return q.jsxs(q.Fragment,{children:[d&&q.jsx(io,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*so} ${2*so}`,role:`group`,"aria-label":a.layers,children:[...`UD`].map(e=>q.jsx(es,{layer:e,placed:o,next:d&&p===null?s:null,chosen:p,onChoose:S},e))})}),q.jsxs(or,{"data-wrong":!!h,"aria-live":`polite`,children:[q.jsx(i,{variant:`subtitle1`,component:`h2`,children:h?g.problems.title:a.steps[O].title}),q.jsx(G,{children:q.jsx(W,{children:h?a.problems[h]??g.problems[h]:a.steps[O].text})})]}),A&&q.jsx(ao,{dir:`ltr`,role:`group`,"aria-label":a.pieces,children:ir.flat().map(t=>q.jsx(ns,{code:t,layer:k,isUsed:e.includes(t),isBlocked:C(t),onChoose:w},t))}),d&&!A&&q.jsx(ao,{"data-count":`2`,role:`group`,"aria-label":a.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[er]===t,onClick:()=>x(er,t),children:[q.jsx(rs,{isTurned:t===`turned`}),a.middle[t]]},t))}),!d&&q.jsx(ao,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(rs,{isTurned:e}),e?a.orLikeThis:a.likeThis]},e))}),q.jsx(ai,{children:q.jsxs(te,{"data-spread":`true`,children:[q.jsx(u,{onClick:E,children:g.clear}),o.length>0&&q.jsx(u,{onClick:T,children:a.undo}),!d&&q.jsx(u,{variant:`contained`,onClick:()=>f(!0),children:a.ready}),c&&q.jsx(u,{variant:`contained`,disabled:v,onClick:D,children:v?g.solving:g.solve})]})})]})},os=.76,ss=100*os,cs=A.div`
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
`,ls=A.div`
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
`,us=A.div`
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
`,ds=A.div`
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
`,ec=A.div`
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
`,tc=({side:e,children:t})=>{let{top:n,...r}=e?ue(e):{};return q.jsxs(ec,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:b(n),children:g.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:b(t)},e))]})},nc=[0,1,2,3],rc=e=>{let t=e.length/H.length;return H.map((n,r)=>e.slice(r*t,(r+1)*t))},ic=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ic(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ac=e=>nc.map(t=>ic(e,t)),oc=(e,t)=>rc(e).flatMap((e,n)=>H[n]===t?ic(e):e),sc=H.reduce(e=>e.flatMap(e=>nc.map(t=>[...e,t])),[[]]),cc=e=>e.every(e=>e===0)?0:new Set(e).size,lc=e=>e>3?10:4,uc=(e,t)=>{if(!H.every(n=>V(t,n).every(t=>e[t])))return null;let n=rc(e).map(ac),r=e=>I(e.all,t)===null,i=sc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:ln(r,t),numHolds:cc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>lc(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=H.filter(n=>V(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},dc={F:[108,196,32],B:[54,158,212]},el=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},tl=.04,nl=.004,X=e=>{let t=e.map(el),n=tl*Math.max(...t,nl),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},rl=e=>Math.log(e.map(el).reduce((e,t)=>e+t,0)/3+tl),il=e=>Object.fromEntries(B.map(t=>[t,X(e[t])])),al=il(Y),ol=[{...Y,...dc},{...Y,F:dc.F},{...Y,B:dc.B}].map(il),sl=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},cl=e=>e.reduce((e,t)=>e+t,0),Z=e=>cl(e)/e.length,ll=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ul=(e,t)=>e.map((e,n)=>e-t[n]),dl=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ul(e,t);return n*n+r*r},eu=(e,t)=>e.filter(e=>tt(Number(e),t)),tu=.15,nu=(e,t,n)=>{if(!z(n))return()=>0;let r=U(t,n),i=ot(n,r);if(!e[i])return()=>0;let a=rl(e[t])-rl(e[i]);return e=>{let t=rl(Y[e])-rl(Y[r]);return tu*(a-t)**2}},ru=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return B.reduce((e,t)=>r(t)<r(e)?t:e)},iu=(e,t)=>e.length===B.length*et(t),au=(e,t=al)=>Object.fromEntries(B.map(n=>[n,dl(t[n],e)])),ou=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),su=.6,cu=3,lu=(e,t,n)=>{let r=Object.keys(e);if(iu(r,n))return au(ul(ll(Object.values(e),Z),ll(Object.values(al),Z)));let i=eu(r,n),a=a=>cl(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?cu*o(U(r,n)):Math.min(...B.map(o))})),o=(e,t)=>ou.map(t=>au(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(al,0).concat(ol.flatMap(e=>o(e,su))).reduce((e,t)=>t.cost<e.cost?t:e).known},uu=(e,t,n)=>{let r=Object.keys(e),i=eu(r,n),a=(r,a)=>i.includes(r)&&U(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(B.map(e=>[e,et(n)])),s={};for(let e of i)s[e]=U(e,n),o[s[e]]--;r.flatMap(e=>B.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of B)for(let t of B){if(e===t)continue;let n=[c(e,t),c(t,e)],r=B.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},du=4,ed=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,nu(e,n,t)])),a=lu(n,i,t),o=iu(r,t),s={};for(let e=0;e<(o?du:1);e++)s=o?uu(n,a,t):Object.fromEntries(r.map(e=>[e,ru(n[e],a,i[e])])),a=Object.fromEntries(B.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ll(t.map(e=>n[e]),sl)]:[e,a[e]]}));for(let e of eu(r,t))s[e]=U(e,t);return s},td=`URL`,nd=(e,t)=>{let n=X(e),[r]=ol;if(ru(n,r)===t)return!1;let i=ru(n,al);return i===t||td.includes(i)&&td.includes(t)?!1:![i,t].includes(`D`)},rd=20,id=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<rd},ad=.15,od=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ac(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ad))},sd=.4,cd=.25,ld=.5,ud=.6,dd=[.05,.2],ef=[.85,1],tf=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>cl(e)-cl(t))},nf=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},rf=200,af=245,of=e=>{let t=nf(e,dd),n=nf(e,ef),r=n.map((e,n)=>e>af?1:el(e)-el(t[n]));return Math.max(...n)>rf&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},sf=(e,t,n,r)=>{let i=i=>tf(e,t,n,r,i);return of(i(ld))?nf(i(ud),dd):nf(i(sd),[cd,.75])},cf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(V(t,n).map((n,i)=>[n,sf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:lf,save:uf,subscribe:df}=m(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),ep=()=>lf().hand,tp=()=>uf({hand:ep()===`left`?`right`:`left`}),np=df,rp=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ip=[`NotAllowedError`,`SecurityError`],ap=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ip.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},op=e=>32*Math.max(3,e),sp=250,cp=[1,2],lp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=os*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},up=(e,t,n,r)=>{if(t.length>0&&id(e,t.at(-1)))return`sameSide`;let i=ot(n,r);return i===null?od(e,t)?`shownSide`:null:nd(e[i],r)?`otherSide`:null},dp=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:a})=>{let o=J.useRef(null),s=J.useRef(null),{state:c,isBack:l}=ap(o),d=J.useSyncExternalStore(np,ep),[f,p]=J.useState(null),m=f??(l?2:1),[h,_]=J.useState([]),[v,y]=J.useState({}),[x,S]=J.useState(null),C=e[h.length],w=C?V(t,C):[];J.useEffect(()=>{if(c!==`on`||!C)return;let e=setInterval(()=>{let e=lp(o.current,s.current,m);if(!e)return;let n=cf(e,t,C);y(ed(Object.assign({},...h,n),t)),up(n,h,t,C)||S(null)},sp);return()=>clearInterval(e)},[c,t,C,h,m]);let E=()=>{let i=lp(o.current,s.current,m);if(!i)return;let a=cf(i,t,C),c=up(a,h,t,C);if(!x&&c){S(c);return}S(null);let l=[...h,a];n(ed(Object.assign({},...l),t)),l.length===e.length?r():_(l)},D=()=>{S(null),_(h.slice(0,-1))},O=c===`on`,k=g.howToHold[z(t)?`normal`:`mini`][C];return q.jsxs(cs,{children:[q.jsxs(`header`,{children:[q.jsx(i,{variant:`h6`,component:`h2`,children:g.sideTitle(h.length+1,g.sides[C])}),q.jsxs(`div`,{children:[O&&q.jsx(ut,{exclusive:!0,size:`small`,color:`primary`,value:m,"aria-label":g.camera.zoom,onChange:(e,t)=>t&&p(t),children:cp.map(e=>q.jsx(sn,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(T,{"aria-label":g.camera.close,onClick:a,children:q.jsx(dn,{})})]})]}),q.jsx(G,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:q.jsx(W,{children:O?x===`sameSide`?`${g.camera.sameSide} ${k}`:x===`shownSide`?g.camera.shownSide:x?g.camera.otherSide(g.holdColours[C]):k:g.camera[c]})}),q.jsxs(us,{children:[q.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${m})`}}),q.jsx(`canvas`,{ref:s,width:op(t),height:op(t),hidden:!0}),O&&q.jsx(tc,{side:z(t)?C:null,children:q.jsx(ds,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>q.jsx(`span`,{children:v[e]&&q.jsx(`i`,{style:b(v[e])})},e))})})]}),q.jsxs(ls,{"data-hand":d,dir:`ltr`,children:[q.jsx(u,{variant:`contained`,size:`large`,startIcon:q.jsx(ci,{}),disabled:!O,onClick:E,children:x?g.camera.takeAnyway:g.camera.take}),q.jsx(T,{"aria-label":g.camera.otherHand,title:g.camera.otherHand,onClick:tp,children:q.jsx(ui,{})}),q.jsx(u,{disabled:h.length===0,onClick:D,children:g.camera.previous})]}),q.jsxs(i,{variant:`body2`,color:`text.secondary`,children:[z(t)&&g.camera.edges,!z(t)&&h.length>0&&g.camera.anyOrder,` `,h.length===0&&`${g.camera.fit} ${g.camera.private}`,q.jsx(`span`,{children:g.camera.shiny})]})]})},em=({isOpen:e,...t})=>q.jsx(nr,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(dp,{...t})}),tm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],nm=(e,t,n)=>n===0?e:nm(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),rm=e=>tm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:nm(V(e,t),e,r)}))),im=H.indexOf(`F`),am=[...`RUDLB`].map(e=>H.indexOf(e)),om=3,sm=(e,t,n)=>{let r=[],i=e[im][0].map(()=>null),a=H.map(()=>i);a[im]=e[im][0];let o=(s,c,l,u)=>{if(s===am.length){let e=a.flat();r.push({stickers:e,numWrong:ln(e,t),numMoved:u,numHolds:cc(l)});return}let d=am[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,en(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,am,[0],0),r},cm=(e,t)=>{let n=rc(e).map(ac),r=t>2?om:0;for(let e=0;e<=r;e++){let[r]=sm(n,t,e).filter(({numWrong:e})=>e<=lc(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},lm=(e,t)=>{let n=uc(e,t),r=H.every(n=>V(t,n).every(t=>e[t]));if(z(t)||!r)return n;let i=n?.stickers??e;if(!I(i,t))return n;let a=cm(e,t);return a&&(a.numWrong<ln(i,t)||!I(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},um=(e,t,n,r)=>{let i=rm(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=uc(s,r);return c&&!I(c.stickers,r)?c.stickers:s},dm=A.div`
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
`,eh=.87,th=.42,nh=[0,1],rh={top:{start:[0,-2*th],row:[eh,th],column:[-.87,th]},before:{start:[-.87,-.42],row:[eh,th],column:nh},next:{start:[0,0],row:[eh,-.42],column:nh}},ih=`#16181c`,ah=.09,oh=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),sh=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=oh(rh[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:ih,stroke:ih}),e.map((e,t)=>{let[i,o]=[ah,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=b(n[e]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),q.jsx(k,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:o,cy:s,r:.17}),q.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},ch=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(dm,{dir:`ltr`,children:rm(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:z(t)?b(o):null,children:z(t)?g.onTop[o]:g.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":g.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...K(()=>i(a)),children:q.jsx(sh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],lh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},uh=(e,t,n)=>V(t,n).every(t=>e[t]),dh=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>q.jsx(ni,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":g.allSides,children:$.map(a=>{let[o,s]=lh[a],c=3/t;return q.jsxs(`g`,{"aria-label":g.sides[a],"data-current":n.includes(a),...K(()=>i(a)),children:[V(t,a).map((n,i)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:b(e[n]).background}),q.jsx(k,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),q.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),eg=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?g.problems.tooMany(g.colours[t],n,r):g.problems[e],tg=({stickers:e,cubeSize:t,onSolve:r})=>{let[a,o]=J.useState($[0]),[s,c]=J.useState(null),[l,d]=J.useState(null),[f,p]=J.useState(!1),[m,h]=J.useState(!1),[_,v]=J.useState(!1),[y,b]=J.useState(!1),[x,S]=J.useState(!1),[C,w]=J.useState([]),[T,E]=J.useState(!1),[D,O]=J.useState(null),k=z(t),A=V(t,a),j=s??A.find(t=>!e[t])??null,ee=l?.spots??[],M=f?l:null,ne=$.every(n=>uh(e,t,n)),re=$.indexOf(a),N=e=>{o(e),c(null),p(!1),b(!1),S(!1),w([]),E(!1),O(null)},P=()=>{N($[0]),d(null),b(!0)},ie=e=>{L(e.stickers),P(),w($.filter(t=>e.sides.includes(t))),E(!!e.isMoved)},oe=()=>{P(),O({numbers:{}})},se=n=>{let[r]=Object.keys(D.numbers);r?r===n?O({numbers:{}}):(L(um(e,r,n,t)),O({numbers:{[n]:1,[r]:2},isDone:!0})):O({numbers:{[n]:1}})},F=D!==null&&!D.isDone,le=D?.numbers??{},ue=F?se:N;return q.jsxs(q.Fragment,{children:[rp()&&q.jsxs(dr,{children:[q.jsx(u,{variant:`outlined`,startIcon:q.jsx(ci,{}),onClick:()=>v(!0),children:g.camera.open}),q.jsx(em,{isOpen:_,order:$,cubeSize:t,onSee:e=>{L(e),d(null)},onDone:()=>{v(!1);let e=lm(ae().stickers[t],t);e?ie(e):(P(),S(!0))},onClose:()=>v(!1)})]}),q.jsx(dh,{stickers:e,cubeSize:t,sides:y?Object.keys(le):[a],wrongSpots:ee,onSelect:ue}),q.jsxs(or,{"data-wrong":!!M,"aria-live":`polite`,children:[q.jsx(i,{variant:`subtitle1`,component:`h2`,children:M?g.problems.title:D?g.swap.title:T?g.moved.title:C.length>0?g.turned.title:x?g.camera.doneTitle:y?g.compare.title:g.sideTitle(re+1,g.sides[a])}),q.jsx(G,{children:q.jsx(W,{children:(()=>{if(M)return eg(M);if(D?.isDone)return g.swap.done;if(D)return Object.keys(le).length>0?g.swap.second:g.swap.first;if(T)return`${g.moved.text} ${g.compare.text}`;if(C.length>0){let e=k?g.holdColours:g.sides,t=C.map(t=>e[t]).join(g.comma);return`${g.turned[k?`normal`:`mini`](t)} ${g.compare.text}`}return x?`${g.compare.text} ${g.camera.done}`:y?g.compare.text:g.howToHold[k?`normal`:`mini`][a]})()})})]}),y?q.jsx(ch,{stickers:e,cubeSize:t,numbers:le,hasSwapped:D?.isDone,onSelect:ue}):q.jsxs(q.Fragment,{children:[q.jsxs(ei,{children:[q.jsx(tc,{side:k?a:null,children:q.jsx(ii,{stickers:e,cubeSize:t,side:a,spots:A,spot:j,wrongSpots:ee,onChoose:c})}),q.jsxs(u,{disabled:!uh(e,t,a),onClick:()=>{L(oc(e,a)),c(null),d(null)},children:[q.jsx(li,{}),g.turnSide]})]}),q.jsx(ti,{getNumLeft:n=>et(t)-ce(e,n),onPaint:e=>{j!==null&&(n(j,e),c(null),d(null))}})]}),q.jsx(ai,{children:q.jsxs(te,{"data-spread":`true`,children:[q.jsx(u,{onClick:()=>{window.confirm(g.confirmClear)&&(rn(),d(null),N($[0]))},children:g.clear}),ne&&!y&&q.jsx(u,{onClick:P,children:g.compare.button}),ne&&y&&!k&&q.jsx(u,{onClick:F?P:oe,children:F?g.swap.cancel:g.swap.button}),ne?q.jsx(u,{variant:`contained`,disabled:m,onClick:async()=>{let n=I(e,t),i=n&&lm(e,t);if(i&&!I(i.stickers,t))ie(i);else if(d(n),n)n.spots.length>0&&N(U(n.spots[0],t)),p(!0);else{h(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),d({id:`failed`,spots:[]}),p(!0)}h(!1)}},children:m?g.solving:g.solve}):q.jsx(u,{variant:uh(e,t,a)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(re+1),...$.slice(0,re)];N(n.find(n=>!uh(e,t,n))??n[0])},children:g.nextSide})]})})]})},ng={[rr]:ra,[on]:ca,[h]:as,[D]:ro},rg=({onBack:t,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=J.useSyncExternalStore(un,ae);J.useEffect(()=>{r===5?ur():ng[r]||le()},[r]);let a=async()=>{ne(await S(i[r],r)),n(r)},o=ng[r],{title:s}=at.screens[o?`own${r}`:`own`];return q.jsxs(e,{children:[q.jsx(ar,{title:s,onBack:t}),q.jsxs(sr,{children:[q.jsx(si,{children:q.jsx(rt,{sizes:v,value:r,onChange:w})}),o?q.jsx(o,{stickers:i[r],onChange:L,onClear:rn,onSolve:a}):q.jsx(tg,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{rg as default};