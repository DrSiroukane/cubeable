import{$ as e,$n as t,Bu as n,C as r,Cl as i,Cr as a,Cu as o,Dr as s,El as c,Fr as l,Gs as u,Hi as d,Ii as f,Ir as p,Iu as m,K as h,Lr as g,Mr as _,Nr as v,Ol as y,Or as b,Qi as x,Qn as S,Rr as C,Rt as w,Ru as T,Vt as E,Xn as D,Yc as O,Zi as k,Zn as A,_ as j,_l as M,_r as ee,aa as te,ac as N,ar as P,at as ne,ci as re,cr as F,di as I,dr as ie,er as ae,et as oe,f as se,fi as ce,fr as L,fs as R,gr as le,h as z,hr as B,ia as ue,ii as de,ir as et,jr as tt,kr as nt,ks as rt,li as it,m as at,mr as ot,ms as V,ni as st,nl as ct,oa as lt,or as ut,ou as dt,p as en,pi as tn,pr as H,ri as nn,rl as rn,rr as an,sa as on,si as sn,sr as U,ss as cn,ti as ln,ui as un,ur as dn,uu as er,vr as W,wr as tr,wu as G,xr as nr,yr as K,zr as rr}from"./index-N2PyKQ67.js";import{n as ir,r as ar}from"./LessonText-Ca-bIpEq.js";import{t as or}from"./TopBar-Df6xXU5d.js";import{a as sr,c as cr,d as lr,f as ur,h as dr,i as ei,l as ti,m as ni,n as ri,o as ii,p as ai,r as oi,s as si,t as ci,u as li}from"./pyramidSides-BCvpVtP3.js";var q=o(),ui=er([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),di=er(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ea=er(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=n(T(),1),ta=(e=1)=>({"--line-scale":e}),na=({puzzle:e,names:t,stickers:n,side:r,wrongSpots:i,onSelect:a})=>q.jsx(ai,{dir:`ltr`,style:ta(e.net.scale),children:q.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":d.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return q.jsxs(`g`,{"aria-label":t[o],"data-current":o===r,transform:`translate(${e.net.places[o].join()})`,...ni(()=>a(o)),children:[e.getSpots(o).map(t=>{let{points:r,middle:a}=s.stickers[e.getPlace(t)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:r,"data-wrong":i.includes(t),fill:E(n[t]).background}),q.jsx(w,{letter:n[t],x:a[0],y:a[1],size:e.signSize})]},t)}),q.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ra=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??d.problems[e],ia=({puzzle:t,getWords:n,stickers:r,onChange:a,onClear:o,onSolve:s})=>{let{sides:l,getSpots:u}=t,f=n(),p=f.sides??d.sides,m={...d.colours,...f.colours},[h,g]=J.useState(l[0]),[_,v]=J.useState(null),[y,b]=J.useState(null),[x,S]=J.useState(!1),[C,w]=J.useState(null),T=_??u(h).find(e=>!r[e])??null,E=y?.spots??[],D=x?y:null,O=!r.includes(null),k=l.indexOf(h),A=e=>u(e).every(e=>r[e]),j=e=>{g(e),v(null),S(!1),w(null)},M=e=>{b(e);let n=e.spots.some(e=>t.getSide(e)===h);e.spots.length>0&&!n&&j(t.getSide(e.spots[0])),S(!0)};return q.jsxs(q.Fragment,{children:[q.jsx(na,{puzzle:t,names:p,stickers:r,side:h,wrongSpots:E,onSelect:j}),q.jsxs(sr,{"data-wrong":!!D,"aria-live":`polite`,children:[q.jsx(c,{variant:`subtitle1`,component:`h2`,children:D?d.problems.title:C?C.isMoved?d.moved.title:d.turned.title:f.sideTitle(k+1,p[h])}),q.jsx(ar,{children:q.jsx(ir,{children:(()=>{if(D)return ra(D,f,m);if(C){let e=C.sides.map(e=>p[e]);return`${C.isMoved?d.moved.text:d.turned.mini(e.join(d.comma))} ${f.solveNow}`}return f.howToHold[h]})()})})]}),q.jsxs(ur,{children:[q.jsx(lr,{puzzle:t,sideNames:p,colourNames:m,stickers:r,side:h,chosenSpot:T,wrongSpots:E,onChoose:v}),t.turnSide&&q.jsxs(i,{disabled:!A(h),onClick:()=>{a(t.turnSide(r,h)),v(null),b(null),w(null)},children:[q.jsx(di,{}),d.turnSide]})]}),q.jsx(ri,{colours:t.colours,names:m,getNumLeft:e=>t.numOfColour-r.filter(t=>t===e).length,onPaint:e=>{T===null||t.isFixed?.(T)||(a(r.map((t,n)=>n===T?e:t)),v(null),b(null),w(null))}}),q.jsx(si,{children:q.jsxs(e,{"data-spread":`true`,children:[q.jsx(i,{onClick:()=>{window.confirm(f.confirmClear)&&(o(),b(null),j(l[0]))},children:d.clear}),O?q.jsx(i,{variant:`contained`,onClick:()=>{let e=t.findProblem(r),n=e&&t.putTogether(r);n?(a(n.stickers),j(l[0]),b(null),w(n)):e?M(e):(b(null),s())},children:d.solve}):q.jsx(i,{variant:A(h)?`contained`:`outlined`,onClick:()=>{let e=D?null:t.findEarly?.(r);if(e){M(e);return}let n=[...l.slice(k+1),...l.slice(0,k)];j(n.find(e=>!A(e))??n[0])},children:d.nextSide})]})})]})},aa=e=>q.jsx(ia,{puzzle:ci,getWords:()=>d.pyramid,...e}),oa=j(.2),sa=j(.16),ca=3.35,la={sides:_,colours:tt,numOfColour:5,getSpots:g,getPlace:l,getSide:p,findProblem:v,putTogether:C,turnSide:rr,signSize:.75,net:{box:`-0.2 -0.2 ${4*ca+.05} ${3*ca+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ca)])),draw:()=>oa},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>sa}},ua=e=>q.jsx(ia,{puzzle:la,getWords:()=>({sideTitle:d.sideTitle,...d.skewb}),...e}),da=e=>Object.fromEntries(st.map(t=>[t,e(t)])),eo=lt(.08),to=da(e=>un(eo[e])),no=da(e=>un(on(e,.07))),ro=te+.12,io={sides:st,colours:ln,numOfColour:11,getSpots:re,getPlace:sn,getSide:it,isFixed:I,findEarly:nn,findProblem:de,putTogether:()=>null,turnSide:ce,signSize:.26,net:{box:ue.join(` `),places:da(e=>eo[e].at),draw:e=>to[e],scale:.4},big:{box:`${-ro} ${-ro} ${2*ro} ${2*ro}`,draw:e=>no[e],scale:.4}},ao=e=>q.jsx(ia,{puzzle:io,getWords:()=>d.megaminx,...e}),oo=G.div`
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
  ${O} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${h} {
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
`,so=G.div`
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
  ${O} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${h} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,co=`#1b1f26`,lo=1.95,uo={U:0,D:2*lo},es=({drawing:{body:e,stickers:t}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:e,fill:co,stroke:co,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},i)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:t,fill:r[z(e)]}),q.jsx(w,{letter:z(e),x:n[0],y:n[1],size:i===0?.55:.3})]},e))]}),ts=e=>[...R(e)].map(e=>d.colours[z(e)]).join(d.comma),ns=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(V(t)?2:1),0),[c,l]=se(e);return q.jsxs(`g`,{transform:`translate(${uo[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=at({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=at(e),o=a+t;return q.jsx(`g`,{"aria-label":d.sticker(o+1,ts(e.code)),"aria-pressed":r===o,...ni(()=>i(o)),children:q.jsx(es,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:at(t[r]).body}),q.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},rs={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},is=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":ts(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:rs[t],"aria-hidden":!0,children:q.jsx(es,{drawing:at({name:R(e),layer:t,start:V(e)?-.5:0})})})}),as=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:en(e).map(({letter:e,from:t,to:n},i)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:r[z(e)],stroke:co,strokeWidth:.02},i))}),os=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),ss=({stickers:t,onChange:n,onClear:r,onSolve:o})=>{let l=d.square1,{placed:u,next:f}=nt(t),p=b(t),[m,h]=J.useState(u.length>0),[g,_]=J.useState(null),[v,y]=J.useState(null),[x,S]=J.useState(!1),C=(e,r)=>{n(t.map((t,n)=>n===e?r:t)),_(null),y(null)},w=e=>{if(y(null),g===null||g===e){_(g===e?null:e);return}let[r,i]=[g,e].map(e=>u[e].code);V(r)===V(i)?(n(os(t,g,e)),_(null)):_(e)},T=e=>g===null?!f||!s(e,f):V(e)!==V(u[g].code),E=e=>{T(e)?y(g===null?`overCut`:`otherSize`):C(g??u.length,e)},D=()=>{let e=t.findLastIndex(Boolean);C(e,null)},O=()=>{window.confirm(l.confirmClear)&&(r(),_(null),y(null),h(!1))},k=async()=>{S(!0),await new Promise(e=>setTimeout(e,50));try{await o()}catch(e){console.error(`Failed to solve this Square-1:`,e),y(`failed`)}S(!1)},A=m?g===null?f?f.layer===`U`?`upper`:`lower`:p?`compare`:`middle`:f?`correct`:`swap`:`hold`,j=(g===null?f:u[g])?.layer??`U`,M=m&&!!f;return q.jsxs(q.Fragment,{children:[m&&q.jsx(oo,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*lo} ${2*lo}`,role:`group`,"aria-label":l.layers,children:[...`UD`].map(e=>q.jsx(ns,{layer:e,placed:u,next:m&&g===null?f:null,chosen:g,onChoose:w},e))})}),q.jsxs(sr,{"data-wrong":!!v,"aria-live":`polite`,children:[q.jsx(c,{variant:`subtitle1`,component:`h2`,children:v?d.problems.title:l.steps[A].title}),q.jsx(ar,{children:q.jsx(ir,{children:v?l.problems[v]??d.problems[v]:l.steps[A].text})})]}),M&&q.jsx(so,{dir:`ltr`,role:`group`,"aria-label":l.pieces,children:tr.flat().map(e=>q.jsx(is,{code:e,layer:j,isUsed:t.includes(e),isBlocked:T(e),onChoose:E},e))}),m&&!M&&q.jsx(so,{"data-count":`2`,role:`group`,"aria-label":l.middleLayer,children:[`straight`,`turned`].map(e=>q.jsxs(`button`,{type:`button`,"aria-pressed":t[a]===e,onClick:()=>C(a,e),children:[q.jsx(as,{isTurned:e===`turned`}),l.middle[e]]},e))}),!m&&q.jsx(so,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(as,{isTurned:e}),e?l.orLikeThis:l.likeThis]},e))}),q.jsx(si,{children:q.jsxs(e,{"data-spread":`true`,children:[q.jsx(i,{onClick:O,children:d.clear}),u.length>0&&q.jsx(i,{onClick:D,children:l.undo}),!m&&q.jsx(i,{variant:`contained`,onClick:()=>h(!0),children:l.ready}),p&&q.jsx(i,{variant:`contained`,disabled:x,onClick:k,children:x?d.solving:d.solve})]})})]})},cs=.76,ls=100*cs,us=G.div`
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

  ${h} {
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
`,ds=G.div`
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

  ${h} {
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
`,ec=G.div`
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
    grid-template: ${12}% ${ls}% ${12}% / ${12}% ${ls}% ${12}%;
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
`,tc=G.div`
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
`,nc=G.div`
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
`,rc=({side:e,children:t})=>{let{top:n,...r}=e?le(e):{};return q.jsxs(nc,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:E(n),children:d.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:E(t)},e))]})},ic=[0,1,2,3],ac=e=>{let t=e.length/F.length;return F.map((n,r)=>e.slice(r*t,(r+1)*t))},oc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return oc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sc=e=>ic.map(t=>oc(e,t)),cc=(e,t)=>ac(e).flatMap((e,n)=>F[n]===t?oc(e):e),lc=F.reduce(e=>e.flatMap(e=>ic.map(t=>[...e,t])),[[]]),uc=e=>e.every(e=>e===0)?0:new Set(e).size,dc=e=>e>3?10:4,el=(e,t)=>{if(!F.every(n=>W(t,n).every(t=>e[t])))return null;let n=ac(e).map(sc),r=e=>H(e.all,t)===null,i=lc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:L(r,t),numHolds:uc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>dc(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=F.filter(n=>W(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tl={F:[108,196,32],B:[54,158,212]},nl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rl=.04,il=.004,X=e=>{let t=e.map(nl),n=rl*Math.max(...t,il),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},al=e=>Math.log(e.map(nl).reduce((e,t)=>e+t,0)/3+rl),ol=e=>Object.fromEntries(U.map(t=>[t,X(e[t])])),sl=ol(Y),cl=[{...Y,...tl},{...Y,F:tl.F},{...Y,B:tl.B}].map(ol),ll=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},ul=e=>e.reduce((e,t)=>e+t,0),Z=e=>ul(e)/e.length,dl=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),eu=(e,t)=>e.map((e,n)=>e-t[n]),tu=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=eu(e,t);return n*n+r*r},nu=(e,t)=>e.filter(e=>nr(Number(e),t)),ru=.15,iu=(e,t,n)=>{if(!K(n))return()=>0;let r=B(t,n),i=ot(n,r);if(!e[i])return()=>0;let a=al(e[t])-al(e[i]);return e=>{let t=al(Y[e])-al(Y[r]);return ru*(a-t)**2}},au=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return U.reduce((e,t)=>r(t)<r(e)?t:e)},ou=(e,t)=>e.length===U.length*ee(t),su=(e,t=sl)=>Object.fromEntries(U.map(n=>[n,tu(t[n],e)])),cu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),lu=.6,uu=3,du=(e,t,n)=>{let r=Object.keys(e);if(ou(r,n))return su(eu(dl(Object.values(e),Z),dl(Object.values(sl),Z)));let i=nu(r,n),a=a=>ul(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?uu*o(B(r,n)):Math.min(...U.map(o))})),o=(e,t)=>cu.map(t=>su(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sl,0).concat(cl.flatMap(e=>o(e,lu))).reduce((e,t)=>t.cost<e.cost?t:e).known},ed=(e,t,n)=>{let r=Object.keys(e),i=nu(r,n),a=(r,a)=>i.includes(r)&&B(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(U.map(e=>[e,ee(n)])),s={};for(let e of i)s[e]=B(e,n),o[s[e]]--;r.flatMap(e=>U.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of U)for(let t of U){if(e===t)continue;let n=[c(e,t),c(t,e)],r=U.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},td=4,nd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,iu(e,n,t)])),a=du(n,i,t),o=ou(r,t),s={};for(let e=0;e<(o?td:1);e++)s=o?ed(n,a,t):Object.fromEntries(r.map(e=>[e,au(n[e],a,i[e])])),a=Object.fromEntries(U.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dl(t.map(e=>n[e]),ll)]:[e,a[e]]}));for(let e of nu(r,t))s[e]=B(e,t);return s},rd=`URL`,id=(e,t)=>{let n=X(e),[r]=cl;if(au(n,r)===t)return!1;let i=au(n,sl);return i===t||rd.includes(i)&&rd.includes(t)?!1:![i,t].includes(`D`)},ad=20,od=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ad},sd=.15,cd=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>sc(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<sd))},ld=.4,ud=.25,dd=.5,ef=.6,tf=[.05,.2],nf=[.85,1],rf=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>ul(e)-ul(t))},af=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},of=200,sf=245,cf=e=>{let t=af(e,tf),n=af(e,nf),r=n.map((e,n)=>e>sf?1:nl(e)-nl(t[n]));return Math.max(...n)>of&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},lf=(e,t,n,r)=>{let i=i=>rf(e,t,n,r,i);return cf(i(dd))?af(i(ef),tf):af(i(ld),[ud,.75])},uf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(W(t,n).map((n,i)=>[n,lf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:df,save:ep,subscribe:tp}=m(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),np=()=>df().hand,rp=()=>ep({hand:np()===`left`?`right`:`left`}),ip=tp,ap=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,op=[`NotAllowedError`,`SecurityError`],sp=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(op.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cp=e=>32*Math.max(3,e),lp=250,up=[1,2],dp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=cs*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},em=(e,t,n,r)=>{if(t.length>0&&od(e,t.at(-1)))return`sameSide`;let i=ot(n,r);return i===null?cd(e,t)?`shownSide`:null:id(e[i],r)?`otherSide`:null},tm=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:a})=>{let o=J.useRef(null),s=J.useRef(null),{state:l,isBack:u}=sp(o),f=J.useSyncExternalStore(ip,np),[p,m]=J.useState(null),h=p??(u?2:1),[g,_]=J.useState([]),[v,b]=J.useState({}),[x,S]=J.useState(null),C=e[g.length],w=C?W(t,C):[];J.useEffect(()=>{if(l!==`on`||!C)return;let e=setInterval(()=>{let e=dp(o.current,s.current,h);if(!e)return;let n=uf(e,t,C);b(nd(Object.assign({},...g,n),t)),em(n,g,t,C)||S(null)},lp);return()=>clearInterval(e)},[l,t,C,g,h]);let T=()=>{let i=dp(o.current,s.current,h);if(!i)return;let a=uf(i,t,C),c=em(a,g,t,C);if(!x&&c){S(c);return}S(null);let l=[...g,a];n(nd(Object.assign({},...l),t)),l.length===e.length?r():_(l)},D=()=>{S(null),_(g.slice(0,-1))},O=l===`on`,k=d.howToHold[K(t)?`normal`:`mini`][C];return q.jsxs(us,{children:[q.jsxs(`header`,{children:[q.jsx(c,{variant:`h6`,component:`h2`,children:d.sideTitle(g.length+1,d.sides[C])}),q.jsxs(`div`,{children:[O&&q.jsx(ct,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":d.camera.zoom,onChange:(e,t)=>t&&m(t),children:up.map(e=>q.jsx(rn,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(y,{"aria-label":d.camera.close,onClick:a,children:q.jsx(dt,{})})]})]}),q.jsx(ar,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:q.jsx(ir,{children:O?x===`sameSide`?`${d.camera.sameSide} ${k}`:x===`shownSide`?d.camera.shownSide:x?d.camera.otherSide(d.holdColours[C]):k:d.camera[l]})}),q.jsxs(ec,{children:[q.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${h})`}}),q.jsx(`canvas`,{ref:s,width:cp(t),height:cp(t),hidden:!0}),O&&q.jsx(rc,{side:K(t)?C:null,children:q.jsx(tc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>q.jsx(`span`,{children:v[e]&&q.jsx(`i`,{style:E(v[e])})},e))})})]}),q.jsxs(ds,{"data-hand":f,dir:`ltr`,children:[q.jsx(i,{variant:`contained`,size:`large`,startIcon:q.jsx(ui,{}),disabled:!O,onClick:T,children:x?d.camera.takeAnyway:d.camera.take}),q.jsx(y,{"aria-label":d.camera.otherHand,title:d.camera.otherHand,onClick:rp,children:q.jsx(ea,{})}),q.jsx(i,{disabled:g.length===0,onClick:D,children:d.camera.previous})]}),q.jsxs(c,{variant:`body2`,color:`text.secondary`,children:[K(t)&&d.camera.edges,!K(t)&&g.length>0&&d.camera.anyOrder,` `,g.length===0&&`${d.camera.fit} ${d.camera.private}`,q.jsx(`span`,{children:d.camera.shiny})]})]})},nm=({isOpen:e,...t})=>q.jsx(M,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(tm,{...t})}),rm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],im=(e,t,n)=>n===0?e:im(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),am=e=>rm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:im(W(e,t),e,r)}))),om=F.indexOf(`F`),sm=[...`RUDLB`].map(e=>F.indexOf(e)),cm=3,lm=(e,t,n)=>{let r=[],i=e[om][0].map(()=>null),a=F.map(()=>i);a[om]=e[om][0];let o=(s,c,l,u)=>{if(s===sm.length){let e=a.flat();r.push({stickers:e,numWrong:L(e,t),numMoved:u,numHolds:uc(l)});return}let d=sm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,ie(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sm,[0],0),r},um=(e,t)=>{let n=ac(e).map(sc),r=t>2?cm:0;for(let e=0;e<=r;e++){let[r]=lm(n,t,e).filter(({numWrong:e})=>e<=dc(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dm=(e,t)=>{let n=el(e,t),r=F.every(n=>W(t,n).every(t=>e[t]));if(K(t)||!r)return n;let i=n?.stickers??e;if(!H(i,t))return n;let a=um(e,t);return a&&(a.numWrong<L(i,t)||!H(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},eh=(e,t,n,r)=>{let i=am(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=el(s,r);return c&&!H(c.stickers,r)?c.stickers:s},th=G.div`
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

  ${h} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nh=.87,rh=.42,ih=[0,1],ah={top:{start:[0,-2*rh],row:[nh,rh],column:[-.87,rh]},before:{start:[-.87,-.42],row:[nh,rh],column:ih},next:{start:[0,0],row:[nh,-.42],column:ih}},oh=`#16181c`,sh=.09,ch=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lh=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=ch(ah[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:oh,stroke:oh}),e.map((e,t)=>{let[i,o]=[sh,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=E(n[e]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),q.jsx(w,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:o,cy:s,r:.17}),q.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},uh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(th,{dir:`ltr`,children:am(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:K(t)?E(o):null,children:K(t)?d.onTop[o]:d.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":d.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ni(()=>i(a)),children:q.jsx(lh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eg=(e,t,n)=>W(t,n).every(t=>e[t]),tg=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>q.jsx(ii,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":d.allSides,children:$.map(a=>{let[o,s]=dh[a],c=3/t;return q.jsxs(`g`,{"aria-label":d.sides[a],"data-current":n.includes(a),...ni(()=>i(a)),children:[W(t,a).map((n,i)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:E(e[n]).background}),q.jsx(w,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),q.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?d.problems.tooMany(d.colours[t],n,r):d.problems[e],rg=({stickers:t,cubeSize:n,onSolve:r})=>{let[a,o]=J.useState($[0]),[s,l]=J.useState(null),[u,f]=J.useState(null),[p,m]=J.useState(!1),[h,g]=J.useState(!1),[_,v]=J.useState(!1),[y,b]=J.useState(!1),[x,C]=J.useState(!1),[w,T]=J.useState([]),[E,D]=J.useState(!1),[O,k]=J.useState(null),A=K(n),j=W(n,a),M=s??j.find(e=>!t[e])??null,te=u?.spots??[],N=p?u:null,ne=$.every(e=>eg(t,n,e)),re=$.indexOf(a),F=e=>{o(e),l(null),m(!1),b(!1),C(!1),T([]),D(!1),k(null)},I=()=>{F($[0]),f(null),b(!0)},ie=e=>{P(e.stickers),I(),T($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},oe=()=>{I(),k({numbers:{}})},se=e=>{let[r]=Object.keys(O.numbers);r?r===e?k({numbers:{}}):(P(eh(t,r,e,n)),k({numbers:{[e]:1,[r]:2},isDone:!0})):k({numbers:{[e]:1}})},ce=O!==null&&!O.isDone,L=O?.numbers??{},R=ce?se:F;return q.jsxs(q.Fragment,{children:[ap()&&q.jsxs(ei,{children:[q.jsx(i,{variant:`outlined`,startIcon:q.jsx(ui,{}),onClick:()=>{(!t.some((e,t)=>e&&!nr(t,n))||window.confirm(d.camera.confirm))&&v(!0)},children:d.camera.open}),q.jsx(nm,{isOpen:_,order:$,cubeSize:n,onSee:e=>{P(e),f(null)},onDone:()=>{v(!1);let e=dm(ae().stickers[n],n);e?ie(e):(I(),C(!0))},onClose:()=>v(!1)})]}),q.jsx(tg,{stickers:t,cubeSize:n,sides:y?Object.keys(L):[a],wrongSpots:te,onSelect:R}),q.jsxs(sr,{"data-wrong":!!N,"aria-live":`polite`,children:[q.jsx(c,{variant:`subtitle1`,component:`h2`,children:N?d.problems.title:O?d.swap.title:E?d.moved.title:w.length>0?d.turned.title:x?d.camera.doneTitle:y?d.compare.title:d.sideTitle(re+1,d.sides[a])}),q.jsx(ar,{children:q.jsx(ir,{children:(()=>{if(N)return ng(N);if(O?.isDone)return d.swap.done;if(O)return Object.keys(L).length>0?d.swap.second:d.swap.first;if(E)return`${d.moved.text} ${d.compare.text}`;if(w.length>0){let e=A?d.holdColours:d.sides,t=w.map(t=>e[t]).join(d.comma);return`${d.turned[A?`normal`:`mini`](t)} ${d.compare.text}`}return x?`${d.compare.text} ${d.camera.done}`:y?d.compare.text:d.howToHold[A?`normal`:`mini`][a]})()})})]}),y?q.jsx(uh,{stickers:t,cubeSize:n,numbers:L,hasSwapped:O?.isDone,onSelect:R}):q.jsxs(q.Fragment,{children:[q.jsxs(ti,{children:[q.jsx(rc,{side:A?a:null,children:q.jsx(oi,{stickers:t,cubeSize:n,side:a,spots:j,spot:M,wrongSpots:te,onChoose:l})}),q.jsxs(i,{disabled:!eg(t,n,a),onClick:()=>{P(cc(t,a)),l(null),f(null)},children:[q.jsx(di,{}),d.turnSide]})]}),q.jsx(ri,{getNumLeft:e=>ee(n)-dn(t,e),onPaint:e=>{M!==null&&(et(M,e),l(null),f(null))}})]}),q.jsx(si,{children:q.jsxs(e,{"data-spread":`true`,children:[q.jsx(i,{onClick:()=>{window.confirm(d.confirmClear)&&(S(),f(null),F($[0]))},children:d.clear}),ne&&!y&&q.jsx(i,{onClick:I,children:d.compare.button}),ne&&y&&!A&&q.jsx(i,{onClick:ce?I:oe,children:ce?d.swap.cancel:d.swap.button}),ne?q.jsx(i,{variant:`contained`,disabled:h,onClick:async()=>{let e=H(t,n),i=e&&dm(t,n);if(i&&!H(i.stickers,n))ie(i);else if(f(e),e)e.spots.length>0&&F(B(e.spots[0],n)),m(!0);else{g(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),m(!0)}g(!1)}},children:h?d.solving:d.solve}):q.jsx(i,{variant:eg(t,n,a)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(re+1),...$.slice(0,re)];F(e.find(e=>!eg(t,n,e))??e[0])},children:d.nextSide})]})})]})},ig={[u]:aa,[rt]:ua,[cn]:ss,[N]:ao},ag=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=J.useSyncExternalStore(ut,ae);J.useEffect(()=>{r===5?dr():ig[r]||tn()},[r]),J.useEffect(()=>x(`solver`,k(r)),[r]);let a=async()=>{an(await t(i[r],r)),n(r)},o=ig[r],{title:s}=f.screens[o?`own${r}`:`own`];return q.jsxs(oe,{children:[q.jsx(or,{title:s,onBack:e}),q.jsxs(cr,{children:[q.jsx(li,{children:q.jsx(ne,{sizes:D,value:r,onChange:A})}),o?q.jsx(o,{stickers:i[r],onChange:P,onClear:S,onSolve:a}):q.jsx(rg,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{ag as default};