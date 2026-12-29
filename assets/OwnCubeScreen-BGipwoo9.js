import{$t as e,Ar as t,Bl as n,Cr as r,Dr as i,E as a,Es as o,Fr as s,Gr as c,Hi as l,Hl as u,Hr as d,J as f,Ji as p,Ll as m,Lr as h,Lu as g,Nr as _,Pr as v,Qu as y,Rr as b,Ru as x,Sr as S,Tr as C,Ur as w,Vr as T,Vs as E,Wr as D,Xu as O,_ as k,_c as A,_i as j,_l as M,_r as N,ar as ee,br as P,bt as te,bu as F,ci as I,da as L,dr as R,ed as ne,f as re,fa as ie,fr as ae,gi as z,gl as oe,gr as se,h as ce,hi as le,ia as ue,ir as de,jl as et,kr as tt,li as nt,ll as rt,lr as it,m as at,mi as ot,mr as B,nn as V,nr as st,nt as ct,or as lt,p as ut,pa as dt,pi as en,pr as H,ra as tn,rc as nn,rr as rn,si as an,tt as on,ua as sn,ui as cn,ur as ln,vi as un,vr as dn,wr as U,ws as er,wu as tr,xr as W,yi as nr,yr as G,ys as rr,zr as ir}from"./index-jPcMY6Rc.js";import{n as ar,r as K}from"./LessonText-ByzR9g5r.js";import{t as or}from"./TopBar-1fw1t64F.js";import{a as sr,c as cr,d as lr,f as ur,h as dr,i as ei,l as ti,m as ni,n as ri,o as ii,p as ai,r as oi,s as si,t as ci,u as li}from"./pyramidSides-wSDhwt0U.js";var q=g(),ui=tr([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),di=tr(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ea=tr(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=ne(y(),1),ta=(e=1)=>({"--line-scale":e}),na=({puzzle:t,names:n,stickers:r,side:i,wrongSpots:a,onSelect:o})=>q.jsx(ai,{dir:`ltr`,style:ta(t.net.scale),children:q.jsx(`svg`,{viewBox:t.net.box,role:`group`,"aria-label":p.allSides,children:t.sides.map(s=>{let c=t.net.draw(s);return q.jsxs(`g`,{"aria-label":n[s],"data-current":s===i,transform:`translate(${t.net.places[s].join()})`,...ni(()=>o(s)),children:[t.getSpots(s).map(n=>{let{points:i,middle:o}=c.stickers[t.getPlace(n)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:i,"data-wrong":a.includes(n),fill:V(r[n]).background}),q.jsx(e,{letter:r[n],x:o[0],y:o[1],size:t.signSize})]},n)}),q.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},s)})})}),ra=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??p.problems[e],ia=({puzzle:e,getWords:t,stickers:r,onChange:i,onClear:a,onSolve:o})=>{let{sides:s,getSpots:c}=e,l=t(),u=l.sides??p.sides,d={...p.colours,...l.colours},[f,h]=J.useState(s[0]),[g,_]=J.useState(null),[v,y]=J.useState(null),[b,x]=J.useState(!1),[S,C]=J.useState(null),w=g??c(f).find(e=>!r[e])??null,T=v?.spots??[],E=b?v:null,D=!r.includes(null),O=s.indexOf(f),k=e=>c(e).every(e=>r[e]),A=e=>{h(e),_(null),x(!1),C(null)},j=t=>{y(t);let n=t.spots.some(t=>e.getSide(t)===f);t.spots.length>0&&!n&&A(e.getSide(t.spots[0])),x(!0)};return q.jsxs(q.Fragment,{children:[q.jsx(na,{puzzle:e,names:u,stickers:r,side:f,wrongSpots:T,onSelect:A}),q.jsxs(sr,{"data-wrong":!!E,"aria-live":`polite`,children:[q.jsx(n,{variant:`subtitle1`,component:`h2`,children:E?p.problems.title:S?S.isMoved?p.moved.title:p.turned.title:l.sideTitle(O+1,u[f])}),q.jsx(K,{children:q.jsx(ar,{children:(()=>{if(E)return ra(E,l,d);if(S){let e=S.sides.map(e=>u[e]);return`${S.isMoved?p.moved.text:p.turned.mini(e.join(p.comma))} ${l.solveNow}`}return l.howToHold[f]})()})})]}),q.jsxs(ur,{children:[q.jsx(lr,{puzzle:e,sideNames:u,colourNames:d,stickers:r,side:f,chosenSpot:w,wrongSpots:T,onChoose:_}),e.turnSide&&q.jsxs(m,{disabled:!k(f),onClick:()=>{i(e.turnSide(r,f)),_(null),y(null),C(null)},children:[q.jsx(di,{}),p.turnSide]})]}),q.jsx(ri,{colours:e.colours,names:d,getNumLeft:t=>e.numOfColour-r.filter(e=>e===t).length,onPaint:t=>{w===null||e.isFixed?.(w)||(i(r.map((e,n)=>n===w?t:e)),_(null),y(null),C(null))}}),q.jsx(si,{children:q.jsxs(on,{"data-spread":`true`,children:[q.jsx(m,{onClick:()=>{window.confirm(l.confirmClear)&&(a(),y(null),A(s[0]))},children:p.clear}),D?q.jsx(m,{variant:`contained`,onClick:()=>{let t=e.findProblem(r),n=t&&e.putTogether(r);n?(i(n.stickers),A(s[0]),y(null),C(n)):t?j(t):(y(null),o())},children:p.solve}):q.jsx(m,{variant:k(f)?`contained`:`outlined`,onClick:()=>{let t=E?null:e.findEarly?.(r);if(t){j(t);return}let n=[...s.slice(O+1),...s.slice(0,O)];A(n.find(e=>!k(e))??n[0])},children:p.nextSide})]})})]})},aa=e=>q.jsx(ia,{puzzle:ci,getWords:()=>p.pyramid,...e}),oa=k(.2),sa=k(.16),ca=3.35,la={sides:b,colours:h,numOfColour:5,getSpots:w,getPlace:T,getSide:d,findProblem:ir,putTogether:D,turnSide:c,signSize:.75,net:{box:`-0.2 -0.2 ${4*ca+.05} ${3*ca+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ca)])),draw:()=>oa},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>sa}},ua=e=>q.jsx(ia,{puzzle:la,getWords:()=>({sideTitle:p.sideTitle,...p.skewb}),...e}),da=e=>Object.fromEntries(I.map(t=>[t,e(t)])),eo=ie(.08),to=da(e=>z(eo[e])),no=da(e=>z(dt(e,.07))),ro=L+.12,io={sides:I,colours:an,numOfColour:11,getSpots:ot,getPlace:en,getSide:le,isFixed:j,findEarly:nt,findProblem:cn,putTogether:()=>null,turnSide:un,signSize:.26,net:{box:sn.join(` `),places:da(e=>eo[e].at),draw:e=>to[e],scale:.4},big:{box:`${-ro} ${-ro} ${2*ro} ${2*ro}`,draw:e=>no[e],scale:.4}},ao=e=>q.jsx(ia,{puzzle:io,getWords:()=>p.megaminx,...e}),oo=x.div`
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
  ${rt} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${f} {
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
`,so=x.div`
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
  ${rt} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${f} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,co=`#1b1f26`,lo=1.95,uo={U:0,D:2*lo},es=({drawing:{body:t,stickers:n}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:t,fill:co,stroke:co,strokeWidth:.08}),n.map(({letter:t,points:n,middle:r},i)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:n,fill:a[ce(t)]}),q.jsx(e,{letter:ce(t),x:r[0],y:r[1],size:i===0?.55:.3})]},t))]}),ts=e=>[...er(e)].map(e=>p.colours[ce(e)]).join(p.comma),ns=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),s=t.filter(t=>t.layer===e),c=s.reduce((e,{code:t})=>e+(o(t)?2:1),0),[l,u]=re(e);return q.jsxs(`g`,{transform:`translate(${uo[e]} 0)`,children:[Array.from({length:12-c},(t,r)=>{let i=c+r,{body:a}=at({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),s.map((e,t)=>{let n=at(e),o=a+t;return q.jsx(`g`,{"aria-label":p.sticker(o+1,ts(e.code)),"aria-pressed":r===o,...ni(()=>i(o)),children:q.jsx(es,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:at(t[r]).body}),q.jsx(`line`,{x1:l[0],y1:l[1],x2:u[0],y2:u[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},rs={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},is=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":ts(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:rs[t],"aria-hidden":!0,children:q.jsx(es,{drawing:at({name:er(e),layer:t,start:o(e)?-.5:0})})})}),as=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:ut(e).map(({letter:e,from:t,to:n},r)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:a[ce(e)],stroke:co,strokeWidth:.02},r))}),os=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),ss=({stickers:e,onChange:r,onClear:i,onSolve:a})=>{let c=p.square1,{placed:l,next:u}=s(e),d=v(e),[f,h]=J.useState(l.length>0),[g,y]=J.useState(null),[b,x]=J.useState(null),[S,C]=J.useState(!1),w=(t,n)=>{r(e.map((e,r)=>r===t?n:e)),y(null),x(null)},T=t=>{if(x(null),g===null||g===t){y(g===t?null:t);return}let[n,i]=[g,t].map(e=>l[e].code);o(n)===o(i)?(r(os(e,g,t)),y(null)):y(t)},E=e=>g===null?!u||!_(e,u):o(e)!==o(l[g].code),D=e=>{E(e)?x(g===null?`overCut`:`otherSize`):w(g??l.length,e)},O=()=>{let t=e.findLastIndex(Boolean);w(t,null)},k=()=>{window.confirm(c.confirmClear)&&(i(),y(null),x(null),h(!1))},A=async()=>{C(!0),await new Promise(e=>setTimeout(e,50));try{await a()}catch(e){console.error(`Failed to solve this Square-1:`,e),x(`failed`)}C(!1)},j=f?g===null?u?u.layer===`U`?`upper`:`lower`:d?`compare`:`middle`:u?`correct`:`swap`:`hold`,M=(g===null?u:l[g])?.layer??`U`,N=f&&!!u;return q.jsxs(q.Fragment,{children:[f&&q.jsx(oo,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*lo} ${2*lo}`,role:`group`,"aria-label":c.layers,children:[...`UD`].map(e=>q.jsx(ns,{layer:e,placed:l,next:f&&g===null?u:null,chosen:g,onChoose:T},e))})}),q.jsxs(sr,{"data-wrong":!!b,"aria-live":`polite`,children:[q.jsx(n,{variant:`subtitle1`,component:`h2`,children:b?p.problems.title:c.steps[j].title}),q.jsx(K,{children:q.jsx(ar,{children:b?c.problems[b]??p.problems[b]:c.steps[j].text})})]}),N&&q.jsx(so,{dir:`ltr`,role:`group`,"aria-label":c.pieces,children:t.flat().map(t=>q.jsx(is,{code:t,layer:M,isUsed:e.includes(t),isBlocked:E(t),onChoose:D},t))}),f&&!N&&q.jsx(so,{"data-count":`2`,role:`group`,"aria-label":c.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[tt]===t,onClick:()=>w(tt,t),children:[q.jsx(as,{isTurned:t===`turned`}),c.middle[t]]},t))}),!f&&q.jsx(so,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(as,{isTurned:e}),e?c.orLikeThis:c.likeThis]},e))}),q.jsx(si,{children:q.jsxs(on,{"data-spread":`true`,children:[q.jsx(m,{onClick:k,children:p.clear}),l.length>0&&q.jsx(m,{onClick:O,children:c.undo}),!f&&q.jsx(m,{variant:`contained`,onClick:()=>h(!0),children:c.ready}),d&&q.jsx(m,{variant:`contained`,disabled:S,onClick:A,children:S?p.solving:p.solve})]})})]})},cs=.76,ls=100*cs,us=x.div`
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

  ${f} {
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
`,ds=x.div`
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

  ${f} {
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
`,ec=x.div`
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
`,tc=x.div`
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
`,nc=x.div`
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
`,rc=({side:e,children:t})=>{let{top:n,...r}=e?S(e):{};return q.jsxs(nc,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:V(n),children:p.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:V(t)},e))]})},ic=[0,1,2,3],ac=e=>{let t=e.length/B.length;return B.map((n,r)=>e.slice(r*t,(r+1)*t))},oc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return oc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sc=e=>ic.map(t=>oc(e,t)),cc=(e,t)=>ac(e).flatMap((e,n)=>B[n]===t?oc(e):e),lc=B.reduce(e=>e.flatMap(e=>ic.map(t=>[...e,t])),[[]]),uc=e=>e.every(e=>e===0)?0:new Set(e).size,dc=e=>e>3?10:4,el=(e,t)=>{if(!B.every(n=>U(t,n).every(t=>e[t])))return null;let n=ac(e).map(sc),r=e=>G(e.all,t)===null,i=lc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:dn(r,t),numHolds:uc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>dc(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=B.filter(n=>U(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tl={F:[108,196,32],B:[54,158,212]},nl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rl=.04,il=.004,X=e=>{let t=e.map(nl),n=rl*Math.max(...t,il),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},al=e=>Math.log(e.map(nl).reduce((e,t)=>e+t,0)/3+rl),ol=e=>Object.fromEntries(H.map(t=>[t,X(e[t])])),sl=ol(Y),cl=[{...Y,...tl},{...Y,F:tl.F},{...Y,B:tl.B}].map(ol),ll=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},ul=e=>e.reduce((e,t)=>e+t,0),Z=e=>ul(e)/e.length,dl=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),eu=(e,t)=>e.map((e,n)=>e-t[n]),tu=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=eu(e,t);return n*n+r*r},nu=(e,t)=>e.filter(e=>i(Number(e),t)),ru=.15,iu=(e,t,n)=>{if(!C(n))return()=>0;let r=W(t,n),i=P(n,r);if(!e[i])return()=>0;let a=al(e[t])-al(e[i]);return e=>{let t=al(Y[e])-al(Y[r]);return ru*(a-t)**2}},au=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return H.reduce((e,t)=>r(t)<r(e)?t:e)},ou=(e,t)=>e.length===H.length*r(t),su=(e,t=sl)=>Object.fromEntries(H.map(n=>[n,tu(t[n],e)])),cu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),lu=.6,uu=3,du=(e,t,n)=>{let r=Object.keys(e);if(ou(r,n))return su(eu(dl(Object.values(e),Z),dl(Object.values(sl),Z)));let i=nu(r,n),a=a=>ul(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?uu*o(W(r,n)):Math.min(...H.map(o))})),o=(e,t)=>cu.map(t=>su(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sl,0).concat(cl.flatMap(e=>o(e,lu))).reduce((e,t)=>t.cost<e.cost?t:e).known},ed=(e,t,n)=>{let i=Object.keys(e),a=nu(i,n),o=(r,i)=>a.includes(r)&&W(r,n)!==i?1/0:Q(e[r],t[i]),s=Object.fromEntries(H.map(e=>[e,r(n)])),c={};for(let e of a)c[e]=W(e,n),s[c[e]]--;i.flatMap(e=>H.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let l=(e,t)=>{let n={gain:-1/0};for(let r of i){if(c[r]!==e)continue;let i=o(r,e)-o(r,t);i>n.gain&&(n={gain:i,spot:r,to:t})}return n},u=()=>{for(let e of H)for(let t of H){if(e===t)continue;let n=[l(e,t),l(t,e)],r=H.filter(n=>![e,t].includes(n)).map(r=>[n[0],l(t,r),l(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=u();e;e=u())e.forEach(({spot:e,to:t})=>c[e]=t);return c},td=4,nd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,iu(e,n,t)])),a=du(n,i,t),o=ou(r,t),s={};for(let e=0;e<(o?td:1);e++)s=o?ed(n,a,t):Object.fromEntries(r.map(e=>[e,au(n[e],a,i[e])])),a=Object.fromEntries(H.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dl(t.map(e=>n[e]),ll)]:[e,a[e]]}));for(let e of nu(r,t))s[e]=W(e,t);return s},rd=`URL`,id=(e,t)=>{let n=X(e),[r]=cl;if(au(n,r)===t)return!1;let i=au(n,sl);return i===t||rd.includes(i)&&rd.includes(t)?!1:![i,t].includes(`D`)},ad=20,od=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ad},sd=.15,cd=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>sc(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<sd))},ld=.4,ud=.25,dd=.5,ef=.6,tf=[.05,.2],nf=[.85,1],rf=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>ul(e)-ul(t))},af=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},of=200,sf=245,cf=e=>{let t=af(e,tf),n=af(e,nf),r=n.map((e,n)=>e>sf?1:nl(e)-nl(t[n]));return Math.max(...n)>of&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},lf=(e,t,n,r)=>{let i=i=>rf(e,t,n,r,i);return cf(i(dd))?af(i(ef),tf):af(i(ld),[ud,.75])},uf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(U(t,n).map((n,i)=>[n,lf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:df,save:ep,subscribe:tp}=O(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),np=()=>df().hand,rp=()=>ep({hand:np()===`left`?`right`:`left`}),ip=tp,ap=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,op=[`NotAllowedError`,`SecurityError`],sp=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(op.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cp=e=>32*Math.max(3,e),lp=250,up=[1,2],dp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=cs*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},em=(e,t,n,r)=>{if(t.length>0&&od(e,t.at(-1)))return`sameSide`;let i=P(n,r);return i===null?cd(e,t)?`shownSide`:null:id(e[i],r)?`otherSide`:null},tm=({order:e,cubeSize:t,onSee:r,onDone:i,onClose:a})=>{let o=J.useRef(null),s=J.useRef(null),{state:c,isBack:l}=sp(o),d=J.useSyncExternalStore(ip,np),[f,h]=J.useState(null),g=f??(l?2:1),[_,v]=J.useState([]),[y,b]=J.useState({}),[x,S]=J.useState(null),w=e[_.length],T=w?U(t,w):[];J.useEffect(()=>{if(c!==`on`||!w)return;let e=setInterval(()=>{let e=dp(o.current,s.current,g);if(!e)return;let n=uf(e,t,w);b(nd(Object.assign({},..._,n),t)),em(n,_,t,w)||S(null)},lp);return()=>clearInterval(e)},[c,t,w,_,g]);let E=()=>{let n=dp(o.current,s.current,g);if(!n)return;let a=uf(n,t,w),c=em(a,_,t,w);if(!x&&c){S(c);return}S(null);let l=[..._,a];r(nd(Object.assign({},...l),t)),l.length===e.length?i():v(l)},D=()=>{S(null),v(_.slice(0,-1))},O=c===`on`,k=p.howToHold[C(t)?`normal`:`mini`][w];return q.jsxs(us,{children:[q.jsxs(`header`,{children:[q.jsx(n,{variant:`h6`,component:`h2`,children:p.sideTitle(_.length+1,p.sides[w])}),q.jsxs(`div`,{children:[O&&q.jsx(oe,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":p.camera.zoom,onChange:(e,t)=>t&&h(t),children:up.map(e=>q.jsx(M,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(u,{"aria-label":p.camera.close,onClick:a,children:q.jsx(F,{})})]})]}),q.jsx(K,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:q.jsx(ar,{children:O?x===`sameSide`?`${p.camera.sameSide} ${k}`:x===`shownSide`?p.camera.shownSide:x?p.camera.otherSide(p.holdColours[w]):k:p.camera[c]})}),q.jsxs(ec,{children:[q.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${g})`}}),q.jsx(`canvas`,{ref:s,width:cp(t),height:cp(t),hidden:!0}),O&&q.jsx(rc,{side:C(t)?w:null,children:q.jsx(tc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:T.map(e=>q.jsx(`span`,{children:y[e]&&q.jsx(`i`,{style:V(y[e])})},e))})})]}),q.jsxs(ds,{"data-hand":d,dir:`ltr`,children:[q.jsx(m,{variant:`contained`,size:`large`,startIcon:q.jsx(ui,{}),disabled:!O,onClick:E,children:x?p.camera.takeAnyway:p.camera.take}),q.jsx(u,{"aria-label":p.camera.otherHand,title:p.camera.otherHand,onClick:rp,children:q.jsx(ea,{})}),q.jsx(m,{disabled:_.length===0,onClick:D,children:p.camera.previous})]}),q.jsxs(n,{variant:`body2`,color:`text.secondary`,children:[C(t)&&p.camera.edges,!C(t)&&_.length>0&&p.camera.anyOrder,` `,_.length===0&&`${p.camera.fit} ${p.camera.private}`,q.jsx(`span`,{children:p.camera.shiny})]})]})},nm=({isOpen:e,...t})=>q.jsx(et,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(tm,{...t})}),rm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],im=(e,t,n)=>n===0?e:im(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),am=e=>rm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:im(U(e,t),e,r)}))),om=B.indexOf(`F`),sm=[...`RUDLB`].map(e=>B.indexOf(e)),cm=3,lm=(e,t,n)=>{let r=[],i=e[om][0].map(()=>null),a=B.map(()=>i);a[om]=e[om][0];let o=(s,c,l,u)=>{if(s===sm.length){let e=a.flat();r.push({stickers:e,numWrong:dn(e,t),numMoved:u,numHolds:uc(l)});return}let d=sm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,N(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sm,[0],0),r},um=(e,t)=>{let n=ac(e).map(sc),r=t>2?cm:0;for(let e=0;e<=r;e++){let[r]=lm(n,t,e).filter(({numWrong:e})=>e<=dc(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dm=(e,t)=>{let n=el(e,t),r=B.every(n=>U(t,n).every(t=>e[t]));if(C(t)||!r)return n;let i=n?.stickers??e;if(!G(i,t))return n;let a=um(e,t);return a&&(a.numWrong<dn(i,t)||!G(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},eh=(e,t,n,r)=>{let i=am(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=el(s,r);return c&&!G(c.stickers,r)?c.stickers:s},th=x.div`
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

  ${f} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nh=.87,rh=.42,ih=[0,1],ah={top:{start:[0,-2*rh],row:[nh,rh],column:[-.87,rh]},before:{start:[-.87,-.42],row:[nh,rh],column:ih},next:{start:[0,0],row:[nh,-.42],column:ih}},oh=`#16181c`,sh=.09,ch=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lh=({spots:t,place:n,stickers:r,cubeSize:i,number:a})=>{let o=ch(ah[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:oh,stroke:oh}),t.map((t,n)=>{let[a,s]=[sh,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=V(r[t]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":r[t],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),q.jsx(e,{letter:r[t],x:c,y:u,size:.7/i})]},t)}),a&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:s,cy:c,r:.17}),q.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},uh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(th,{dir:`ltr`,children:am(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:C(t)?V(o):null,children:C(t)?p.onTop[o]:p.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":p.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ni(()=>i(a)),children:q.jsx(lh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eg=(e,t,n)=>U(t,n).every(t=>e[t]),tg=({stickers:t,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>q.jsx(ii,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":p.allSides,children:$.map(o=>{let[s,c]=dh[o],l=3/n;return q.jsxs(`g`,{"aria-label":p.sides[o],"data-current":r.includes(o),...ni(()=>a(o)),children:[U(n,o).map((r,a)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:V(t[r]).background}),q.jsx(e,{letter:t[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),q.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?p.problems.tooMany(p.colours[t],n,r):p.problems[e],rg=({stickers:e,cubeSize:t,onSolve:a})=>{let[o,s]=J.useState($[0]),[c,l]=J.useState(null),[u,d]=J.useState(null),[f,h]=J.useState(!1),[g,_]=J.useState(!1),[v,y]=J.useState(!1),[b,x]=J.useState(!1),[S,w]=J.useState(!1),[T,E]=J.useState([]),[D,O]=J.useState(!1),[k,A]=J.useState(null),j=C(t),M=U(t,o),N=c??M.find(t=>!e[t])??null,ee=u?.spots??[],P=f?u:null,te=$.every(n=>eg(e,t,n)),F=$.indexOf(o),I=e=>{s(e),l(null),h(!1),x(!1),w(!1),E([]),O(!1),A(null)},L=()=>{I($[0]),d(null),x(!0)},ne=e=>{R(e.stickers),L(),E($.filter(t=>e.sides.includes(t))),O(!!e.isMoved)},re=()=>{L(),A({numbers:{}})},ie=n=>{let[r]=Object.keys(k.numbers);r?r===n?A({numbers:{}}):(R(eh(e,r,n,t)),A({numbers:{[n]:1,[r]:2},isDone:!0})):A({numbers:{[n]:1}})},ae=k!==null&&!k.isDone,z=k?.numbers??{},oe=ae?ie:I;return q.jsxs(q.Fragment,{children:[ap()&&q.jsxs(ei,{children:[q.jsx(m,{variant:`outlined`,startIcon:q.jsx(ui,{}),onClick:()=>{(!e.some((e,n)=>e&&!i(n,t))||window.confirm(p.camera.confirm))&&y(!0)},children:p.camera.open}),q.jsx(nm,{isOpen:v,order:$,cubeSize:t,onSee:e=>{R(e),d(null)},onDone:()=>{y(!1);let e=dm(lt().stickers[t],t);e?ne(e):(L(),w(!0))},onClose:()=>y(!1)})]}),q.jsx(tg,{stickers:e,cubeSize:t,sides:b?Object.keys(z):[o],wrongSpots:ee,onSelect:oe}),q.jsxs(sr,{"data-wrong":!!P,"aria-live":`polite`,children:[q.jsx(n,{variant:`subtitle1`,component:`h2`,children:P?p.problems.title:k?p.swap.title:D?p.moved.title:T.length>0?p.turned.title:S?p.camera.doneTitle:b?p.compare.title:p.sideTitle(F+1,p.sides[o])}),q.jsx(K,{children:q.jsx(ar,{children:(()=>{if(P)return ng(P);if(k?.isDone)return p.swap.done;if(k)return Object.keys(z).length>0?p.swap.second:p.swap.first;if(D)return`${p.moved.text} ${p.compare.text}`;if(T.length>0){let e=j?p.holdColours:p.sides,t=T.map(t=>e[t]).join(p.comma);return`${p.turned[j?`normal`:`mini`](t)} ${p.compare.text}`}return S?`${p.compare.text} ${p.camera.done}`:b?p.compare.text:p.howToHold[j?`normal`:`mini`][o]})()})})]}),b?q.jsx(uh,{stickers:e,cubeSize:t,numbers:z,hasSwapped:k?.isDone,onSelect:oe}):q.jsxs(q.Fragment,{children:[q.jsxs(ti,{children:[q.jsx(rc,{side:j?o:null,children:q.jsx(oi,{stickers:e,cubeSize:t,side:o,spots:M,spot:N,wrongSpots:ee,onChoose:l})}),q.jsxs(m,{disabled:!eg(e,t,o),onClick:()=>{R(cc(e,o)),l(null),d(null)},children:[q.jsx(di,{}),p.turnSide]})]}),q.jsx(ri,{getNumLeft:n=>r(t)-se(e,n),onPaint:e=>{N!==null&&(ln(N,e),l(null),d(null))}})]}),q.jsx(si,{children:q.jsxs(on,{"data-spread":`true`,children:[q.jsx(m,{onClick:()=>{window.confirm(p.confirmClear)&&(de(),d(null),I($[0]))},children:p.clear}),te&&!b&&q.jsx(m,{onClick:L,children:p.compare.button}),te&&b&&!j&&q.jsx(m,{onClick:ae?L:re,children:ae?p.swap.cancel:p.swap.button}),te?q.jsx(m,{variant:`contained`,disabled:g,onClick:async()=>{let n=G(e,t),r=n&&dm(e,t);if(r&&!G(r.stickers,t))ne(r);else if(d(n),n)n.spots.length>0&&I(W(n.spots[0],t)),h(!0);else{_(!0);try{await a()}catch(e){console.error(`Failed to solve this cube:`,e),d({id:`failed`,spots:[]}),h(!0)}_(!1)}},children:g?p.solving:p.solve}):q.jsx(m,{variant:eg(e,t,o)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(F+1),...$.slice(0,F)];I(n.find(n=>!eg(e,t,n))??n[0])},children:p.nextSide})]})})]})},ig={[nn]:aa,[E]:ua,[rr]:ss,[A]:ao},ag=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=J.useSyncExternalStore(ae,lt);J.useEffect(()=>{n===5?dr():ig[n]||nr()},[n]),J.useEffect(()=>ue(`solver`,tn(n)),[n]);let i=async()=>{it(await ee(r[n],n)),t(n)},a=ig[n],{title:o}=l.screens[a?`own${n}`:`own`];return q.jsxs(ct,{children:[q.jsx(or,{title:o,onBack:e}),q.jsxs(cr,{children:[q.jsx(li,{children:q.jsx(te,{sizes:st,value:n,onChange:rn})}),a?q.jsx(a,{stickers:r[n],onChange:R,onClear:de,onSolve:i}):q.jsx(rg,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{ag as default};