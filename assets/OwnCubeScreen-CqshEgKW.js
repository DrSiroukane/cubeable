import{$o as e,$t as t,$u as n,Ar as r,Br as i,Cr as a,E as o,Er as s,Fr as c,Gi as l,Gr as u,Hr as d,Ir as f,J as p,Ki as m,Kr as h,Ls as g,Ml as _,Or as v,Pr as y,Rl as b,Rr as x,Ru as S,Sr as C,Tr as w,Tu as T,Uc as E,Ul as D,Ur as O,Vl as k,Wi as A,Wr as j,Xc as ee,Zs as M,Zu as te,_ as N,_i as P,_l as ne,_r as re,ar as ie,bi as F,br as I,bt as L,ci as ae,di as oe,dl as se,dr as ce,f as le,fl as ue,fr as R,gi as de,h as et,hi as tt,hr as z,ir as nt,is as rt,jr as it,li as at,m as ot,mi as st,mr as B,nl as V,nt as ct,or as lt,os as H,p as ut,pr as dt,qi as en,rn as U,rr as tn,sr as nn,td as rn,tt as an,ui as on,ur as sn,vi as cn,vl as ln,vr as un,wr as dn,xr as er,xs as tr,xu as nr,yi as rr,yr as ir,zr as ar,zu as W}from"./index-BCwxH-4j.js";import{n as or,r as sr}from"./LessonText-CL7yu3hR.js";import{t as cr}from"./TopBar-BW4ONOoQ.js";import{a as lr,c as ur,d as dr,f as ei,h as ti,i as ni,l as ri,m as ii,n as ai,o as oi,p as si,r as ci,s as li,t as ui,u as di}from"./pyramidSides-CKrvStQT.js";var G=S(),ea=T([G.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),G.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ta=T(G.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),na=T(G.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),K=rn(n(),1),ra=(e=1)=>({"--line-scale":e}),ia=({puzzle:e,names:n,stickers:r,side:i,wrongSpots:a,onSelect:o})=>G.jsx(si,{dir:`ltr`,style:ra(e.net.scale),children:G.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":V.allSides,children:e.sides.map(s=>{let c=e.net.draw(s);return G.jsxs(`g`,{"aria-label":n[s],"data-current":s===i,transform:`translate(${e.net.places[s].join()})`,...ii(()=>o(s)),children:[e.getSpots(s).map(n=>{let{points:i,middle:o}=c.stickers[e.getPlace(n)];return G.jsxs(`g`,{children:[G.jsx(`polygon`,{points:i,"data-wrong":a.includes(n),fill:U(r[n]).background}),G.jsx(t,{letter:r[n],x:o[0],y:o[1],size:e.signSize})]},n)}),G.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},s)})})}),aa=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??V.problems[e],oa=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),l=c.sides??V.sides,u={...V.colours,...c.colours},[d,f]=K.useState(o[0]),[p,m]=K.useState(null),[h,g]=K.useState(null),[_,v]=K.useState(!1),[y,x]=K.useState(null),S=p??s(d).find(e=>!n[e])??null,C=h?.spots??[],w=_?h:null,T=!n.includes(null),E=o.indexOf(d),D=e=>s(e).every(e=>n[e]),O=e=>{f(e),m(null),v(!1),x(null)},A=t=>{g(t);let n=t.spots.some(t=>e.getSide(t)===d);t.spots.length>0&&!n&&O(e.getSide(t.spots[0])),v(!0)};return G.jsxs(G.Fragment,{children:[G.jsx(ia,{puzzle:e,names:l,stickers:n,side:d,wrongSpots:C,onSelect:O}),G.jsxs(lr,{"data-wrong":!!w,"aria-live":`polite`,children:[G.jsx(k,{variant:`subtitle1`,component:`h2`,children:w?V.problems.title:y?y.isMoved?V.moved.title:V.turned.title:c.sideTitle(E+1,l[d])}),G.jsx(sr,{children:G.jsx(or,{children:(()=>{if(w)return aa(w,c,u);if(y){let e=y.sides.map(e=>l[e]);return`${y.isMoved?V.moved.text:V.turned.mini(e.join(V.comma))} ${c.solveNow}`}return c.howToHold[d]})()})})]}),G.jsxs(ei,{children:[G.jsx(dr,{puzzle:e,sideNames:l,colourNames:u,stickers:n,side:d,chosenSpot:S,wrongSpots:C,onChoose:m}),e.turnSide&&G.jsxs(b,{disabled:!D(d),onClick:()=>{r(e.turnSide(n,d)),m(null),g(null),x(null)},children:[G.jsx(ta,{}),V.turnSide]})]}),G.jsx(ai,{colours:e.colours,names:u,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{S===null||e.isFixed?.(S)||(r(n.map((e,n)=>n===S?t:e)),m(null),g(null),x(null))}}),G.jsx(li,{children:G.jsxs(an,{"data-spread":`true`,children:[G.jsx(b,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),g(null),O(o[0]))},children:V.clear}),T?G.jsx(b,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),O(o[0]),g(null),x(i)):t?A(t):(g(null),a())},children:V.solve}):G.jsx(b,{variant:D(d)?`contained`:`outlined`,onClick:()=>{let t=w?null:e.findEarly?.(n);if(t){A(t);return}let r=[...o.slice(E+1),...o.slice(0,E)];O(r.find(e=>!D(e))??r[0])},children:V.nextSide})]})})]})},sa=e=>G.jsx(oa,{puzzle:ui,getWords:()=>V.pyramid,...e}),ca=N(.2),la=N(.16),ua=3.35,da={sides:ar,colours:x,numOfColour:5,getSpots:j,getPlace:d,getSide:O,findProblem:i,putTogether:u,turnSide:h,signSize:.75,net:{box:`-0.2 -0.2 ${4*ua+.05} ${3*ua+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ua)])),draw:()=>ca},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>la}},eo=e=>G.jsx(oa,{puzzle:da,getWords:()=>({sideTitle:V.sideTitle,...V.skewb}),...e}),to=e=>Object.fromEntries(at.map(t=>[t,e(t)])),no=m(.08),ro=to(e=>P(no[e])),io=to(e=>P(en(e,.07))),q=l+.12,ao={sides:at,colours:ae,numOfColour:11,getSpots:tt,getPlace:st,getSide:de,isFixed:cn,findEarly:on,findProblem:oe,putTogether:()=>null,turnSide:rr,signSize:.26,net:{box:A.join(` `),places:to(e=>no[e].at),draw:e=>ro[e],scale:.4},big:{box:`${-q} ${-q} ${2*q} ${2*q}`,draw:e=>io[e],scale:.4}},oo=e=>G.jsx(oa,{puzzle:ao,getWords:()=>V.megaminx,...e}),so=W.div`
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
  ${E} {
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
`,co=W.div`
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
  ${E} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${p} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,lo=`#1b1f26`,uo=1.95,es={U:0,D:2*uo},ts=({drawing:{body:e,stickers:n}})=>G.jsxs(G.Fragment,{children:[G.jsx(`polygon`,{points:e,fill:lo,stroke:lo,strokeWidth:.08}),n.map(({letter:e,points:n,middle:r},i)=>G.jsxs(`g`,{children:[G.jsx(`polygon`,{points:n,fill:o[et(e)]}),G.jsx(t,{letter:et(e),x:r[0],y:r[1],size:i===0?.55:.3})]},e))]}),ns=e=>[...rt(e)].map(e=>V.colours[et(e)]).join(V.comma),rs=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(H(t)?2:1),0),[c,l]=le(e);return G.jsxs(`g`,{transform:`translate(${es[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ot({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return G.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ot(e),o=a+t;return G.jsx(`g`,{"aria-label":V.sticker(o+1,ns(e.code)),"aria-pressed":r===o,...ii(()=>i(o)),children:G.jsx(ts,{drawing:n})},e.code)}),t[r]?.layer===e&&G.jsx(`polygon`,{"data-rim":!0,points:ot(t[r]).body}),G.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},is={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},as=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>G.jsx(`button`,{type:`button`,"aria-label":ns(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:G.jsx(`svg`,{viewBox:is[t],"aria-hidden":!0,children:G.jsx(ts,{drawing:ot({name:rt(e),layer:t,start:H(e)?-.5:0})})})}),os=({isTurned:e})=>G.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:ut(e).map(({letter:e,from:t,to:n},r)=>G.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:o[et(e)],stroke:lo,strokeWidth:.02},r))}),ss=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),cs=({stickers:e,onChange:t,onClear:n,onSolve:i})=>{let a=V.square1,{placed:o,next:s}=f(e),l=c(e),[u,d]=K.useState(o.length>0),[p,m]=K.useState(null),[h,g]=K.useState(null),[_,v]=K.useState(!1),x=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),m(null),g(null)},S=n=>{if(g(null),p===null||p===n){m(p===n?null:n);return}let[r,i]=[p,n].map(e=>o[e].code);H(r)===H(i)?(t(ss(e,p,n)),m(null)):m(n)},C=e=>p===null?!s||!y(e,s):H(e)!==H(o[p].code),w=e=>{C(e)?g(p===null?`overCut`:`otherSize`):x(p??o.length,e)},T=()=>{let t=e.findLastIndex(Boolean);x(t,null)},E=()=>{window.confirm(a.confirmClear)&&(n(),m(null),g(null),d(!1))},D=async()=>{v(!0),await new Promise(e=>setTimeout(e,50));try{await i()}catch(e){console.error(`Failed to solve this Square-1:`,e),g(`failed`)}v(!1)},O=u?p===null?s?s.layer===`U`?`upper`:`lower`:l?`compare`:`middle`:s?`correct`:`swap`:`hold`,A=(p===null?s:o[p])?.layer??`U`,j=u&&!!s;return G.jsxs(G.Fragment,{children:[u&&G.jsx(so,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*uo} ${2*uo}`,role:`group`,"aria-label":a.layers,children:[...`UD`].map(e=>G.jsx(rs,{layer:e,placed:o,next:u&&p===null?s:null,chosen:p,onChoose:S},e))})}),G.jsxs(lr,{"data-wrong":!!h,"aria-live":`polite`,children:[G.jsx(k,{variant:`subtitle1`,component:`h2`,children:h?V.problems.title:a.steps[O].title}),G.jsx(sr,{children:G.jsx(or,{children:h?a.problems[h]??V.problems[h]:a.steps[O].text})})]}),j&&G.jsx(co,{dir:`ltr`,role:`group`,"aria-label":a.pieces,children:it.flat().map(t=>G.jsx(as,{code:t,layer:A,isUsed:e.includes(t),isBlocked:C(t),onChoose:w},t))}),u&&!j&&G.jsx(co,{"data-count":`2`,role:`group`,"aria-label":a.middleLayer,children:[`straight`,`turned`].map(t=>G.jsxs(`button`,{type:`button`,"aria-pressed":e[r]===t,onClick:()=>x(r,t),children:[G.jsx(os,{isTurned:t===`turned`}),a.middle[t]]},t))}),!u&&G.jsx(co,{"data-count":`2`,children:[!1,!0].map(e=>G.jsxs(`div`,{children:[G.jsx(os,{isTurned:e}),e?a.orLikeThis:a.likeThis]},e))}),G.jsx(li,{children:G.jsxs(an,{"data-spread":`true`,children:[G.jsx(b,{onClick:E,children:V.clear}),o.length>0&&G.jsx(b,{onClick:T,children:a.undo}),!u&&G.jsx(b,{variant:`contained`,onClick:()=>d(!0),children:a.ready}),l&&G.jsx(b,{variant:`contained`,disabled:_,onClick:D,children:_?V.solving:V.solve})]})})]})},ls=.76,us=100*ls,ds=W.div`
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
`,ec=W.div`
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
`,tc=W.div`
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
`,nc=W.div`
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
`,rc=W.div`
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
`,ic=({side:e,children:t})=>{let{top:n,...r}=e?a(e):{};return G.jsxs(rc,{dir:`ltr`,children:[t,e&&G.jsx(`b`,{"data-at":`top`,dir:`auto`,style:U(n),children:V.onTop[n]}),Object.entries(r).map(([e,t])=>G.jsx(`i`,{"data-at":e,style:U(t)},e))]})},ac=[0,1,2,3],oc=e=>{let t=e.length/z.length;return z.map((n,r)=>e.slice(r*t,(r+1)*t))},sc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return sc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},cc=e=>ac.map(t=>sc(e,t)),lc=(e,t)=>oc(e).flatMap((e,n)=>z[n]===t?sc(e):e),uc=z.reduce(e=>e.flatMap(e=>ac.map(t=>[...e,t])),[[]]),dc=e=>e.every(e=>e===0)?0:new Set(e).size,el=e=>e>3?10:4,tl=(e,t)=>{if(!z.every(n=>w(t,n).every(t=>e[t])))return null;let n=oc(e).map(cc),r=e=>I(e.all,t)===null,i=uc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:ir(r,t),numHolds:dc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>el(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=z.filter(n=>w(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},nl={F:[108,196,32],B:[54,158,212]},rl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},il=.04,al=.004,Y=e=>{let t=e.map(rl),n=il*Math.max(...t,al),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ol=e=>Math.log(e.map(rl).reduce((e,t)=>e+t,0)/3+il),sl=e=>Object.fromEntries(B.map(t=>[t,Y(e[t])])),cl=sl(J),ll=[{...J,...nl},{...J,F:nl.F},{...J,B:nl.B}].map(sl),ul=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},dl=e=>e.reduce((e,t)=>e+t,0),X=e=>dl(e)/e.length,eu=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),tu=(e,t)=>e.map((e,n)=>e-t[n]),nu=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=tu(e,t);return n*n+r*r},ru=(e,t)=>e.filter(e=>v(Number(e),t)),iu=.15,au=(e,t,n)=>{if(!s(n))return()=>0;let r=C(t,n),i=er(n,r);if(!e[i])return()=>0;let a=ol(e[t])-ol(e[i]);return e=>{let t=ol(J[e])-ol(J[r]);return iu*(a-t)**2}},ou=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return B.reduce((e,t)=>r(t)<r(e)?t:e)},su=(e,t)=>e.length===B.length*dn(t),cu=(e,t=cl)=>Object.fromEntries(B.map(n=>[n,nu(t[n],e)])),lu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),uu=.6,du=3,ed=(e,t,n)=>{let r=Object.keys(e);if(su(r,n))return cu(tu(eu(Object.values(e),X),eu(Object.values(cl),X)));let i=ru(r,n),a=a=>dl(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?du*o(C(r,n)):Math.min(...B.map(o))})),o=(e,t)=>lu.map(t=>cu(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(cl,0).concat(ll.flatMap(e=>o(e,uu))).reduce((e,t)=>t.cost<e.cost?t:e).known},td=(e,t,n)=>{let r=Object.keys(e),i=ru(r,n),a=(r,a)=>i.includes(r)&&C(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(B.map(e=>[e,dn(n)])),s={};for(let e of i)s[e]=C(e,n),o[s[e]]--;r.flatMap(e=>B.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of B)for(let t of B){if(e===t)continue;let n=[c(e,t),c(t,e)],r=B.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},nd=4,rd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Y(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,au(e,n,t)])),a=ed(n,i,t),o=su(r,t),s={};for(let e=0;e<(o?nd:1);e++)s=o?td(n,a,t):Object.fromEntries(r.map(e=>[e,ou(n[e],a,i[e])])),a=Object.fromEntries(B.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,eu(t.map(e=>n[e]),ul)]:[e,a[e]]}));for(let e of ru(r,t))s[e]=C(e,t);return s},id=`URL`,ad=(e,t)=>{let n=Y(e),[r]=ll;if(ou(n,r)===t)return!1;let i=ou(n,cl);return i===t||id.includes(i)&&id.includes(t)?!1:![i,t].includes(`D`)},od=20,sd=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<od},cd=.15,ld=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(Y));return r.some(e=>cc(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<cd))},ud=.4,dd=.25,ef=.5,tf=.6,nf=[.05,.2],rf=[.85,1],af=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>dl(e)-dl(t))},of=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},sf=200,cf=245,lf=e=>{let t=of(e,nf),n=of(e,rf),r=n.map((e,n)=>e>cf?1:rl(e)-rl(t[n]));return Math.max(...n)>sf&&Z(Y(t),Y(n))>.09&&Math.min(...r)>.1*Math.max(...r)},uf=(e,t,n,r)=>{let i=i=>af(e,t,n,r,i);return lf(i(ef))?of(i(tf),nf):of(i(ud),[dd,.75])},df=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(w(t,n).map((n,i)=>[n,uf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ep,save:tp,subscribe:np}=te(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),rp=()=>ep().hand,ip=()=>tp({hand:rp()===`left`?`right`:`left`}),ap=np,op=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,sp=[`NotAllowedError`,`SecurityError`],cp=e=>{let[t,n]=K.useState(`waiting`),[r,i]=K.useState(!1);return K.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(sp.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},lp=e=>32*Math.max(3,e),up=250,dp=[1,2],em=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ls*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},tm=(e,t,n,r)=>{if(t.length>0&&sd(e,t.at(-1)))return`sameSide`;let i=er(n,r);return i===null?ld(e,t)?`shownSide`:null:ad(e[i],r)?`otherSide`:null},nm=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=K.useRef(null),o=K.useRef(null),{state:c,isBack:l}=cp(a),u=K.useSyncExternalStore(ap,rp),[d,f]=K.useState(null),p=d??(l?2:1),[m,h]=K.useState([]),[g,_]=K.useState({}),[v,y]=K.useState(null),x=e[m.length],S=x?w(t,x):[];K.useEffect(()=>{if(c!==`on`||!x)return;let e=setInterval(()=>{let e=em(a.current,o.current,p);if(!e)return;let n=df(e,t,x);_(rd(Object.assign({},...m,n),t)),tm(n,m,t,x)||y(null)},up);return()=>clearInterval(e)},[c,t,x,m,p]);let C=()=>{let i=em(a.current,o.current,p);if(!i)return;let s=df(i,t,x),c=tm(s,m,t,x);if(!v&&c){y(c);return}y(null);let l=[...m,s];n(rd(Object.assign({},...l),t)),l.length===e.length?r():h(l)},T=()=>{y(null),h(m.slice(0,-1))},E=c===`on`,O=V.howToHold[s(t)?`normal`:`mini`][x];return G.jsxs(ds,{children:[G.jsxs(`header`,{children:[G.jsx(k,{variant:`h6`,component:`h2`,children:V.sideTitle(m.length+1,V.sides[x])}),G.jsxs(`div`,{children:[E&&G.jsx(ne,{exclusive:!0,size:`small`,color:`primary`,value:p,"aria-label":V.camera.zoom,onChange:(e,t)=>t&&f(t),children:dp.map(e=>G.jsx(ln,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),G.jsx(D,{"aria-label":V.camera.close,onClick:i,children:G.jsx(nr,{})})]})]}),G.jsx(sr,{as:`p`,"data-doubtful":!!v,"aria-live":`polite`,children:G.jsx(or,{children:E?v===`sameSide`?`${V.camera.sameSide} ${O}`:v===`shownSide`?V.camera.shownSide:v?V.camera.otherSide(V.holdColours[x]):O:V.camera[c]})}),G.jsxs(tc,{children:[G.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${p})`}}),G.jsx(`canvas`,{ref:o,width:lp(t),height:lp(t),hidden:!0}),E&&G.jsx(ic,{side:s(t)?x:null,children:G.jsx(nc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:S.map(e=>G.jsx(`span`,{children:g[e]&&G.jsx(`i`,{style:U(g[e])})},e))})})]}),G.jsxs(ec,{"data-hand":u,dir:`ltr`,children:[G.jsx(b,{variant:`contained`,size:`large`,startIcon:G.jsx(ea,{}),disabled:!E,onClick:C,children:v?V.camera.takeAnyway:V.camera.take}),G.jsx(D,{"aria-label":V.camera.otherHand,title:V.camera.otherHand,onClick:ip,children:G.jsx(na,{})}),G.jsx(b,{disabled:m.length===0,onClick:T,children:V.camera.previous})]}),G.jsxs(k,{variant:`body2`,color:`text.secondary`,children:[s(t)&&V.camera.edges,!s(t)&&m.length>0&&V.camera.anyOrder,` `,m.length===0&&`${V.camera.fit} ${V.camera.private}`,G.jsx(`span`,{children:V.camera.shiny})]})]})},rm=({isOpen:e,...t})=>G.jsx(_,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:G.jsx(nm,{...t})}),im=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],am=(e,t,n)=>n===0?e:am(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),om=e=>im.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:am(w(e,t),e,r)}))),sm=z.indexOf(`F`),cm=[...`RUDLB`].map(e=>z.indexOf(e)),lm=3,um=(e,t,n)=>{let r=[],i=e[sm][0].map(()=>null),a=z.map(()=>i);a[sm]=e[sm][0];let o=(s,c,l,u)=>{if(s===cm.length){let e=a.flat();r.push({stickers:e,numWrong:ir(e,t),numMoved:u,numHolds:dc(l)});return}let d=cm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,un(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,cm,[0],0),r},dm=(e,t)=>{let n=oc(e).map(cc),r=t>2?lm:0;for(let e=0;e<=r;e++){let[r]=um(n,t,e).filter(({numWrong:e})=>e<=el(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},eh=(e,t)=>{let n=tl(e,t),r=z.every(n=>w(t,n).every(t=>e[t]));if(s(t)||!r)return n;let i=n?.stickers??e;if(!I(i,t))return n;let a=dm(e,t);return a&&(a.numWrong<ir(i,t)||!I(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},th=(e,t,n,r)=>{let i=om(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=tl(s,r);return c&&!I(c.stickers,r)?c.stickers:s},nh=W.div`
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
`,rh=.87,ih=.42,ah=[0,1],oh={top:{start:[0,-2*ih],row:[rh,ih],column:[-.87,ih]},before:{start:[-.87,-.42],row:[rh,ih],column:ah},next:{start:[0,0],row:[rh,-.42],column:ah}},sh=`#16181c`,ch=.09,lh=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),uh=({spots:e,place:n,stickers:r,cubeSize:i,number:a})=>{let o=lh(oh[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return G.jsxs(G.Fragment,{children:[G.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:sh,stroke:sh}),e.map((e,n)=>{let[a,s]=[ch,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=U(r[e]);return G.jsxs(`g`,{children:[G.jsx(`polygon`,{"data-colour":r[e],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),G.jsx(t,{letter:r[e],x:c,y:u,size:.7/i})]},e)}),a&&G.jsxs(`g`,{"data-number":!0,children:[G.jsx(`circle`,{cx:s,cy:c,r:.17}),G.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},dh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>G.jsx(nh,{dir:`ltr`,children:om(t).map(a=>{let[{face:o}]=a;return G.jsxs(`figure`,{children:[G.jsx(`figcaption`,{dir:`auto`,style:s(t)?U(o):null,children:s(t)?V.onTop[o]:V.sides[o]}),G.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>G.jsx(`g`,{"aria-label":V.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ii(()=>i(a)),children:G.jsx(uh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),Q=[...`FRBLUD`],eg={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},$=(e,t,n)=>w(t,n).every(t=>e[t]),tg=({stickers:e,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>G.jsx(oi,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":V.allSides,children:Q.map(o=>{let[s,c]=eg[o],l=3/n;return G.jsxs(`g`,{"aria-label":V.sides[o],"data-current":r.includes(o),...ii(()=>a(o)),children:[w(n,o).map((r,a)=>G.jsxs(K.Fragment,{children:[G.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:U(e[r]).background}),G.jsx(t,{letter:e[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),G.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?V.problems.tooMany(V.colours[t],n,r):V.problems[e],rg=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,i]=K.useState(Q[0]),[a,o]=K.useState(null),[c,l]=K.useState(null),[u,d]=K.useState(!1),[f,p]=K.useState(!1),[m,h]=K.useState(!1),[g,_]=K.useState(!1),[y,x]=K.useState(!1),[S,T]=K.useState([]),[E,D]=K.useState(!1),[O,A]=K.useState(null),j=s(t),ee=w(t,r),M=a??ee.find(t=>!e[t])??null,te=c?.spots??[],N=u?c:null,P=Q.every(n=>$(e,t,n)),ne=Q.indexOf(r),F=e=>{i(e),o(null),d(!1),_(!1),x(!1),T([]),D(!1),A(null)},L=()=>{F(Q[0]),l(null),_(!0)},ae=e=>{R(e.stickers),L(),T(Q.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},oe=()=>{L(),A({numbers:{}})},se=n=>{let[r]=Object.keys(O.numbers);r?r===n?A({numbers:{}}):(R(th(e,r,n,t)),A({numbers:{[n]:1,[r]:2},isDone:!0})):A({numbers:{[n]:1}})},le=O!==null&&!O.isDone,ue=O?.numbers??{},de=le?se:F;return G.jsxs(G.Fragment,{children:[op()&&G.jsxs(ni,{children:[G.jsx(b,{variant:`outlined`,startIcon:G.jsx(ea,{}),onClick:()=>{(!e.some((e,n)=>e&&!v(n,t))||window.confirm(V.camera.confirm))&&h(!0)},children:V.camera.open}),G.jsx(rm,{isOpen:m,order:Q,cubeSize:t,onSee:e=>{R(e),l(null)},onDone:()=>{h(!1);let e=eh(nn().stickers[t],t);e?ae(e):(L(),x(!0))},onClose:()=>h(!1)})]}),G.jsx(tg,{stickers:e,cubeSize:t,sides:g?Object.keys(ue):[r],wrongSpots:te,onSelect:de}),G.jsxs(lr,{"data-wrong":!!N,"aria-live":`polite`,children:[G.jsx(k,{variant:`subtitle1`,component:`h2`,children:N?V.problems.title:O?V.swap.title:E?V.moved.title:S.length>0?V.turned.title:y?V.camera.doneTitle:g?V.compare.title:V.sideTitle(ne+1,V.sides[r])}),G.jsx(sr,{children:G.jsx(or,{children:(()=>{if(N)return ng(N);if(O?.isDone)return V.swap.done;if(O)return Object.keys(ue).length>0?V.swap.second:V.swap.first;if(E)return`${V.moved.text} ${V.compare.text}`;if(S.length>0){let e=j?V.holdColours:V.sides,t=S.map(t=>e[t]).join(V.comma);return`${V.turned[j?`normal`:`mini`](t)} ${V.compare.text}`}return y?`${V.compare.text} ${V.camera.done}`:g?V.compare.text:V.howToHold[j?`normal`:`mini`][r]})()})})]}),g?G.jsx(dh,{stickers:e,cubeSize:t,numbers:ue,hasSwapped:O?.isDone,onSelect:de}):G.jsxs(G.Fragment,{children:[G.jsxs(ri,{children:[G.jsx(ic,{side:j?r:null,children:G.jsx(ci,{stickers:e,cubeSize:t,side:r,spots:ee,spot:M,wrongSpots:te,onChoose:o})}),G.jsxs(b,{disabled:!$(e,t,r),onClick:()=>{R(lc(e,r)),o(null),l(null)},children:[G.jsx(ta,{}),V.turnSide]})]}),G.jsx(ai,{getNumLeft:n=>dn(t)-re(e,n),onPaint:e=>{M!==null&&(ce(M,e),o(null),l(null))}})]}),G.jsx(li,{children:G.jsxs(an,{"data-spread":`true`,children:[G.jsx(b,{onClick:()=>{window.confirm(V.confirmClear)&&(ie(),l(null),F(Q[0]))},children:V.clear}),P&&!g&&G.jsx(b,{onClick:L,children:V.compare.button}),P&&g&&!j&&G.jsx(b,{onClick:le?L:oe,children:le?V.swap.cancel:V.swap.button}),P?G.jsx(b,{variant:`contained`,disabled:f,onClick:async()=>{let r=I(e,t),i=r&&eh(e,t);if(i&&!I(i.stickers,t))ae(i);else if(l(r),r)r.spots.length>0&&F(C(r.spots[0],t)),d(!0);else{p(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}p(!1)}},children:f?V.solving:V.solve}):G.jsx(b,{variant:$(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...Q.slice(ne+1),...Q.slice(0,ne)];F(n.find(n=>!$(e,t,n))??n[0])},children:V.nextSide})]})})]})},ig={[g]:sa,[tr]:eo,[e]:cs,[M]:oo},ag=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=K.useSyncExternalStore(dt,nn);K.useEffect(()=>{n===5?ti():ig[n]||F()},[n]),K.useEffect(()=>ue(`solver`,se(n)),[n]);let i=async()=>{sn(await lt(r[n],n)),t(n)},a=ig[n],{title:o}=ee.screens[a?`own${n}`:`own`];return G.jsxs(ct,{children:[G.jsx(cr,{title:o,onBack:e}),G.jsxs(ur,{children:[G.jsx(di,{children:G.jsx(L,{sizes:tn,value:n,onChange:nt})}),a?G.jsx(a,{stickers:r[n],onChange:R,onClear:ie,onSolve:i}):G.jsx(rg,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{ag as default};