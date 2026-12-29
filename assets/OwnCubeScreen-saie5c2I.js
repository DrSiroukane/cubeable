import{$i as e,$n as t,Ar as n,Br as r,Bt as i,Cr as a,E as o,Er as s,Fr as c,Fs as l,Gu as u,J as d,Lr as f,Nl as p,Nr as m,Ol as h,Ou as g,Pr as _,Qn as v,Ri as y,Rr as b,Sl as x,Tr as S,Ut as C,Uu as w,Vr as T,Vu as E,Wi as D,Zs as O,_ as k,_r as A,ai as ee,ar as te,br as j,bs as M,ca as ne,cl as re,cr as N,dc as P,di as ie,du as ae,ea as oe,el as F,er as se,f as I,fi as L,fr as ce,gr as le,h as ue,hi as de,hr as R,hu as et,ii as tt,jl as z,jr as nt,kr as rt,ku as B,la as it,li as at,lr as V,m as ot,mi as st,mr as ct,nr as lt,nt as ut,oa as dt,oi as en,or as tn,p as nn,pi as rn,pr as an,ps as on,ri as sn,sa as cn,sl as ln,sr as H,st as un,tr as dn,tt as er,ui as tr,ur as U,vr as nr,vs as rr,xr as W,yr as ir,zr as ar}from"./index-DJLlcZNu.js";import{n as G,r as or}from"./LessonText-DIgnr-pD.js";import{t as sr}from"./TopBar-DUhtTWED.js";import{a as cr,c as lr,d as ur,f as dr,h as ei,i as ti,l as ni,m as ri,n as ii,o as ai,p as oi,r as si,s as ci,t as li,u as ui}from"./pyramidSides-BTAR6HXW.js";var K=g(),di=et([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ea=et(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ta=et(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=u(w(),1),na=(e=1)=>({"--line-scale":e}),ra=({puzzle:e,names:t,stickers:n,side:r,wrongSpots:a,onSelect:o})=>K.jsx(oi,{dir:`ltr`,style:na(e.net.scale),children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":D.allSides,children:e.sides.map(s=>{let c=e.net.draw(s);return K.jsxs(`g`,{"aria-label":t[s],"data-current":s===r,transform:`translate(${e.net.places[s].join()})`,...ri(()=>o(s)),children:[e.getSpots(s).map(t=>{let{points:r,middle:o}=c.stickers[e.getPlace(t)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:r,"data-wrong":a.includes(t),fill:C(n[t]).background}),K.jsx(i,{letter:n[t],x:o[0],y:o[1],size:e.signSize})]},t)}),K.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},s)})})}),ia=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??D.problems[e],aa=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),l=c.sides??D.sides,u={...D.colours,...c.colours},[d,f]=q.useState(o[0]),[p,m]=q.useState(null),[g,_]=q.useState(null),[v,y]=q.useState(!1),[b,x]=q.useState(null),S=p??s(d).find(e=>!n[e])??null,C=g?.spots??[],w=v?g:null,T=!n.includes(null),E=o.indexOf(d),O=e=>s(e).every(e=>n[e]),k=e=>{f(e),m(null),y(!1),x(null)},A=t=>{_(t);let n=t.spots.some(t=>e.getSide(t)===d);t.spots.length>0&&!n&&k(e.getSide(t.spots[0])),y(!0)};return K.jsxs(K.Fragment,{children:[K.jsx(ra,{puzzle:e,names:l,stickers:n,side:d,wrongSpots:C,onSelect:k}),K.jsxs(cr,{"data-wrong":!!w,"aria-live":`polite`,children:[K.jsx(z,{variant:`subtitle1`,component:`h2`,children:w?D.problems.title:b?b.isMoved?D.moved.title:D.turned.title:c.sideTitle(E+1,l[d])}),K.jsx(or,{children:K.jsx(G,{children:(()=>{if(w)return ia(w,c,u);if(b){let e=b.sides.map(e=>l[e]);return`${b.isMoved?D.moved.text:D.turned.mini(e.join(D.comma))} ${c.solveNow}`}return c.howToHold[d]})()})})]}),K.jsxs(dr,{children:[K.jsx(ur,{puzzle:e,sideNames:l,colourNames:u,stickers:n,side:d,chosenSpot:S,wrongSpots:C,onChoose:m}),e.turnSide&&K.jsxs(h,{disabled:!O(d),onClick:()=>{r(e.turnSide(n,d)),m(null),_(null),x(null)},children:[K.jsx(ea,{}),D.turnSide]})]}),K.jsx(ii,{colours:e.colours,names:u,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{S===null||e.isFixed?.(S)||(r(n.map((e,n)=>n===S?t:e)),m(null),_(null),x(null))}}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(h,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),_(null),k(o[0]))},children:D.clear}),T?K.jsx(h,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),k(o[0]),_(null),x(i)):t?A(t):(_(null),a())},children:D.solve}):K.jsx(h,{variant:O(d)?`contained`:`outlined`,onClick:()=>{let t=w?null:e.findEarly?.(n);if(t){A(t);return}let r=[...o.slice(E+1),...o.slice(0,E)];k(r.find(e=>!O(e))??r[0])},children:D.nextSide})]})})]})},oa=e=>K.jsx(aa,{puzzle:li,getWords:()=>D.pyramid,...e}),sa=k(.2),ca=k(.16),la=3.35,ua={sides:_,colours:m,numOfColour:5,getSpots:ar,getPlace:f,getSide:b,findProblem:c,putTogether:r,turnSide:T,signSize:.75,net:{box:`-0.2 -0.2 ${4*la+.05} ${3*la+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*la)])),draw:()=>sa},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ca}},da=e=>K.jsx(aa,{puzzle:ua,getWords:()=>({sideTitle:D.sideTitle,...D.skewb}),...e}),eo=e=>Object.fromEntries(tt.map(t=>[t,e(t)])),to=ne(.08),no=eo(e=>L(to[e])),ro=eo(e=>L(it(e,.07))),io=cn+.12,ao={sides:tt,colours:sn,numOfColour:11,getSpots:tr,getPlace:at,getSide:ie,isFixed:rn,findEarly:ee,findProblem:en,putTogether:()=>null,turnSide:st,signSize:.26,net:{box:dt.join(` `),places:eo(e=>to[e].at),draw:e=>no[e],scale:.4},big:{box:`${-io} ${-io} ${2*io} ${2*io}`,draw:e=>ro[e],scale:.4}},oo=e=>K.jsx(aa,{puzzle:ao,getWords:()=>D.megaminx,...e}),so=B.div`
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
  ${d} {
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
`,co=B.div`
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
  ${d} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,lo=`#1b1f26`,uo=1.95,es={U:0,D:2*uo},ts=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:lo,stroke:lo,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:o[ue(e)]}),K.jsx(i,{letter:ue(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),ns=e=>[...rr(e)].map(e=>D.colours[ue(e)]).join(D.comma),rs=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(M(t)?2:1),0),[c,l]=I(e);return K.jsxs(`g`,{transform:`translate(${es[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ot({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ot(e),o=a+t;return K.jsx(`g`,{"aria-label":D.sticker(o+1,ns(e.code)),"aria-pressed":r===o,...ri(()=>i(o)),children:K.jsx(ts,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:ot(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},is={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},as=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":ns(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:is[t],"aria-hidden":!0,children:K.jsx(ts,{drawing:ot({name:rr(e),layer:t,start:M(e)?-.5:0})})})}),os=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:nn(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:o[ue(e)],stroke:lo,strokeWidth:.02},r))}),ss=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),cs=({stickers:e,onChange:t,onClear:r,onSolve:i})=>{let a=D.square1,{placed:o,next:c}=nt(e),l=n(e),[u,d]=q.useState(o.length>0),[f,p]=q.useState(null),[m,g]=q.useState(null),[_,v]=q.useState(!1),y=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),p(null),g(null)},b=n=>{if(g(null),f===null||f===n){p(f===n?null:n);return}let[r,i]=[f,n].map(e=>o[e].code);M(r)===M(i)?(t(ss(e,f,n)),p(null)):p(n)},x=e=>f===null?!c||!rt(e,c):M(e)!==M(o[f].code),C=e=>{x(e)?g(f===null?`overCut`:`otherSize`):y(f??o.length,e)},w=()=>{let t=e.findLastIndex(Boolean);y(t,null)},T=()=>{window.confirm(a.confirmClear)&&(r(),p(null),g(null),d(!1))},E=async()=>{v(!0),await new Promise(e=>setTimeout(e,50));try{await i()}catch(e){console.error(`Failed to solve this Square-1:`,e),g(`failed`)}v(!1)},O=u?f===null?c?c.layer===`U`?`upper`:`lower`:l?`compare`:`middle`:c?`correct`:`swap`:`hold`,k=(f===null?c:o[f])?.layer??`U`,A=u&&!!c;return K.jsxs(K.Fragment,{children:[u&&K.jsx(so,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*uo} ${2*uo}`,role:`group`,"aria-label":a.layers,children:[...`UD`].map(e=>K.jsx(rs,{layer:e,placed:o,next:u&&f===null?c:null,chosen:f,onChoose:b},e))})}),K.jsxs(cr,{"data-wrong":!!m,"aria-live":`polite`,children:[K.jsx(z,{variant:`subtitle1`,component:`h2`,children:m?D.problems.title:a.steps[O].title}),K.jsx(or,{children:K.jsx(G,{children:m?a.problems[m]??D.problems[m]:a.steps[O].text})})]}),A&&K.jsx(co,{dir:`ltr`,role:`group`,"aria-label":a.pieces,children:s.flat().map(t=>K.jsx(as,{code:t,layer:k,isUsed:e.includes(t),isBlocked:x(t),onChoose:C},t))}),u&&!A&&K.jsx(co,{"data-count":`2`,role:`group`,"aria-label":a.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[S]===t,onClick:()=>y(S,t),children:[K.jsx(os,{isTurned:t===`turned`}),a.middle[t]]},t))}),!u&&K.jsx(co,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(os,{isTurned:e}),e?a.orLikeThis:a.likeThis]},e))}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(h,{onClick:T,children:D.clear}),o.length>0&&K.jsx(h,{onClick:w,children:a.undo}),!u&&K.jsx(h,{variant:`contained`,onClick:()=>d(!0),children:a.ready}),l&&K.jsx(h,{variant:`contained`,disabled:_,onClick:E,children:_?D.solving:D.solve})]})})]})},ls=.76,us=100*ls,ds=B.div`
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

  ${d} {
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
`,ec=B.div`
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

  ${d} {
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
`,tc=B.div`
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
`,nc=B.div`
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
`,rc=B.div`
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
`,ic=({side:e,children:t})=>{let{top:n,...r}=e?nr(e):{};return K.jsxs(rc,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:C(n),children:D.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:C(t)},e))]})},ac=[0,1,2,3],oc=e=>{let t=e.length/U.length;return U.map((n,r)=>e.slice(r*t,(r+1)*t))},sc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return sc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},cc=e=>ac.map(t=>sc(e,t)),lc=(e,t)=>oc(e).flatMap((e,n)=>U[n]===t?sc(e):e),uc=U.reduce(e=>e.flatMap(e=>ac.map(t=>[...e,t])),[[]]),dc=e=>e.every(e=>e===0)?0:new Set(e).size,el=e=>e>3?10:4,tl=(e,t)=>{if(!U.every(n=>j(t,n).every(t=>e[t])))return null;let n=oc(e).map(cc),r=e=>R(e.all,t)===null,i=uc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:ct(r,t),numHolds:dc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>el(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=U.filter(n=>j(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},nl={F:[108,196,32],B:[54,158,212]},rl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},il=.04,al=.004,Y=e=>{let t=e.map(rl),n=il*Math.max(...t,al),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ol=e=>Math.log(e.map(rl).reduce((e,t)=>e+t,0)/3+il),sl=e=>Object.fromEntries(V.map(t=>[t,Y(e[t])])),cl=sl(J),ll=[{...J,...nl},{...J,F:nl.F},{...J,B:nl.B}].map(sl),ul=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},dl=e=>e.reduce((e,t)=>e+t,0),X=e=>dl(e)/e.length,eu=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),tu=(e,t)=>e.map((e,n)=>e-t[n]),nu=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=tu(e,t);return n*n+r*r},ru=(e,t)=>e.filter(e=>a(Number(e),t)),iu=.15,au=(e,t,n)=>{if(!W(n))return()=>0;let r=A(t,n),i=le(n,r);if(!e[i])return()=>0;let a=ol(e[t])-ol(e[i]);return e=>{let t=ol(J[e])-ol(J[r]);return iu*(a-t)**2}},ou=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return V.reduce((e,t)=>r(t)<r(e)?t:e)},su=(e,t)=>e.length===V.length*ir(t),cu=(e,t=cl)=>Object.fromEntries(V.map(n=>[n,nu(t[n],e)])),lu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),uu=.6,du=3,ed=(e,t,n)=>{let r=Object.keys(e);if(su(r,n))return cu(tu(eu(Object.values(e),X),eu(Object.values(cl),X)));let i=ru(r,n),a=a=>dl(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?du*o(A(r,n)):Math.min(...V.map(o))})),o=(e,t)=>lu.map(t=>cu(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(cl,0).concat(ll.flatMap(e=>o(e,uu))).reduce((e,t)=>t.cost<e.cost?t:e).known},td=(e,t,n)=>{let r=Object.keys(e),i=ru(r,n),a=(r,a)=>i.includes(r)&&A(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(V.map(e=>[e,ir(n)])),s={};for(let e of i)s[e]=A(e,n),o[s[e]]--;r.flatMap(e=>V.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of V)for(let t of V){if(e===t)continue;let n=[c(e,t),c(t,e)],r=V.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},nd=4,rd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Y(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,au(e,n,t)])),a=ed(n,i,t),o=su(r,t),s={};for(let e=0;e<(o?nd:1);e++)s=o?td(n,a,t):Object.fromEntries(r.map(e=>[e,ou(n[e],a,i[e])])),a=Object.fromEntries(V.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,eu(t.map(e=>n[e]),ul)]:[e,a[e]]}));for(let e of ru(r,t))s[e]=A(e,t);return s},id=`URL`,ad=(e,t)=>{let n=Y(e),[r]=ll;if(ou(n,r)===t)return!1;let i=ou(n,cl);return i===t||id.includes(i)&&id.includes(t)?!1:![i,t].includes(`D`)},od=20,sd=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<od},cd=.15,ld=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(Y));return r.some(e=>cc(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<cd))},ud=.4,dd=.25,ef=.5,tf=.6,nf=[.05,.2],rf=[.85,1],af=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>dl(e)-dl(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},of=200,sf=245,cf=e=>{let t=Q(e,nf),n=Q(e,rf),r=n.map((e,n)=>e>sf?1:rl(e)-rl(t[n]));return Math.max(...n)>of&&Z(Y(t),Y(n))>.09&&Math.min(...r)>.1*Math.max(...r)},lf=(e,t,n,r)=>{let i=i=>af(e,t,n,r,i);return cf(i(ef))?Q(i(tf),nf):Q(i(ud),[dd,.75])},uf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(j(t,n).map((n,i)=>[n,lf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:df,save:ep,subscribe:tp}=E(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),np=()=>df().hand,rp=()=>ep({hand:np()===`left`?`right`:`left`}),ip=tp,ap=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,op=[`NotAllowedError`,`SecurityError`],sp=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(op.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cp=e=>32*Math.max(3,e),lp=250,up=[1,2],dp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ls*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},em=(e,t,n,r)=>{if(t.length>0&&sd(e,t.at(-1)))return`sameSide`;let i=le(n,r);return i===null?ld(e,t)?`shownSide`:null:ad(e[i],r)?`otherSide`:null},tm=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=q.useRef(null),o=q.useRef(null),{state:s,isBack:c}=sp(a),l=q.useSyncExternalStore(ip,np),[u,d]=q.useState(null),f=u??(c?2:1),[m,g]=q.useState([]),[_,v]=q.useState({}),[y,b]=q.useState(null),x=e[m.length],S=x?j(t,x):[];q.useEffect(()=>{if(s!==`on`||!x)return;let e=setInterval(()=>{let e=dp(a.current,o.current,f);if(!e)return;let n=uf(e,t,x);v(rd(Object.assign({},...m,n),t)),em(n,m,t,x)||b(null)},lp);return()=>clearInterval(e)},[s,t,x,m,f]);let w=()=>{let i=dp(a.current,o.current,f);if(!i)return;let s=uf(i,t,x),c=em(s,m,t,x);if(!y&&c){b(c);return}b(null);let l=[...m,s];n(rd(Object.assign({},...l),t)),l.length===e.length?r():g(l)},T=()=>{b(null),g(m.slice(0,-1))},E=s===`on`,O=D.howToHold[W(t)?`normal`:`mini`][x];return K.jsxs(ds,{children:[K.jsxs(`header`,{children:[K.jsx(z,{variant:`h6`,component:`h2`,children:D.sideTitle(m.length+1,D.sides[x])}),K.jsxs(`div`,{children:[E&&K.jsx(ln,{exclusive:!0,size:`small`,color:`primary`,value:f,"aria-label":D.camera.zoom,onChange:(e,t)=>t&&d(t),children:up.map(e=>K.jsx(re,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(p,{"aria-label":D.camera.close,onClick:i,children:K.jsx(ae,{})})]})]}),K.jsx(or,{as:`p`,"data-doubtful":!!y,"aria-live":`polite`,children:K.jsx(G,{children:E?y===`sameSide`?`${D.camera.sameSide} ${O}`:y===`shownSide`?D.camera.shownSide:y?D.camera.otherSide(D.holdColours[x]):O:D.camera[s]})}),K.jsxs(tc,{children:[K.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${f})`}}),K.jsx(`canvas`,{ref:o,width:cp(t),height:cp(t),hidden:!0}),E&&K.jsx(ic,{side:W(t)?x:null,children:K.jsx(nc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:S.map(e=>K.jsx(`span`,{children:_[e]&&K.jsx(`i`,{style:C(_[e])})},e))})})]}),K.jsxs(ec,{"data-hand":l,dir:`ltr`,children:[K.jsx(h,{variant:`contained`,size:`large`,startIcon:K.jsx(di,{}),disabled:!E,onClick:w,children:y?D.camera.takeAnyway:D.camera.take}),K.jsx(p,{"aria-label":D.camera.otherHand,title:D.camera.otherHand,onClick:rp,children:K.jsx(ta,{})}),K.jsx(h,{disabled:m.length===0,onClick:T,children:D.camera.previous})]}),K.jsxs(z,{variant:`body2`,color:`text.secondary`,children:[W(t)&&D.camera.edges,!W(t)&&m.length>0&&D.camera.anyOrder,` `,m.length===0&&`${D.camera.fit} ${D.camera.private}`,K.jsx(`span`,{children:D.camera.shiny})]})]})},nm=({isOpen:e,...t})=>K.jsx(x,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(tm,{...t})}),rm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],im=(e,t,n)=>n===0?e:im(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),am=e=>rm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:im(j(e,t),e,r)}))),om=U.indexOf(`F`),sm=[...`RUDLB`].map(e=>U.indexOf(e)),cm=3,lm=(e,t,n)=>{let r=[],i=e[om][0].map(()=>null),a=U.map(()=>i);a[om]=e[om][0];let o=(s,c,l,u)=>{if(s===sm.length){let e=a.flat();r.push({stickers:e,numWrong:ct(e,t),numMoved:u,numHolds:dc(l)});return}let d=sm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,an(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sm,[0],0),r},um=(e,t)=>{let n=oc(e).map(cc),r=t>2?cm:0;for(let e=0;e<=r;e++){let[r]=lm(n,t,e).filter(({numWrong:e})=>e<=el(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dm=(e,t)=>{let n=tl(e,t),r=U.every(n=>j(t,n).every(t=>e[t]));if(W(t)||!r)return n;let i=n?.stickers??e;if(!R(i,t))return n;let a=um(e,t);return a&&(a.numWrong<ct(i,t)||!R(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},eh=(e,t,n,r)=>{let i=am(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=tl(s,r);return c&&!R(c.stickers,r)?c.stickers:s},th=B.div`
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

  ${d} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,nh=.87,rh=.42,ih=[0,1],ah={top:{start:[0,-2*rh],row:[nh,rh],column:[-.87,rh]},before:{start:[-.87,-.42],row:[nh,rh],column:ih},next:{start:[0,0],row:[nh,-.42],column:ih}},oh=`#16181c`,sh=.09,ch=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lh=({spots:e,place:t,stickers:n,cubeSize:r,number:a})=>{let o=ch(ah[t]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:oh,stroke:oh}),e.map((e,t)=>{let[a,s]=[sh,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=C(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),K.jsx(i,{letter:n[e],x:c,y:u,size:.7/r})]},e)}),a&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:s,cy:c,r:.17}),K.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},uh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(th,{dir:`ltr`,children:am(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:W(t)?C(o):null,children:W(t)?D.onTop[o]:D.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{"aria-label":D.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ri(()=>i(a)),children:K.jsx(lh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eg=(e,t,n)=>j(t,n).every(t=>e[t]),tg=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:a})=>K.jsx(ai,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":D.allSides,children:$.map(o=>{let[s,c]=dh[o],l=3/t;return K.jsxs(`g`,{"aria-label":D.sides[o],"data-current":n.includes(o),...ri(()=>a(o)),children:[j(t,o).map((n,a)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:s+.15+a%t*l*.9,y:c+.15+Math.floor(a/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":r.includes(n),fill:C(e[n]).background}),K.jsx(i,{letter:e[n],x:s+.15+(a%t*.9+.4)*l,y:c+.15+(Math.floor(a/t)*.9+.4)*l,size:.8*l})]},n)),K.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?D.problems.tooMany(D.colours[t],n,r):D.problems[e],rg=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,i]=q.useState($[0]),[o,s]=q.useState(null),[c,l]=q.useState(null),[u,d]=q.useState(!1),[f,p]=q.useState(!1),[m,g]=q.useState(!1),[_,v]=q.useState(!1),[y,b]=q.useState(!1),[x,S]=q.useState([]),[C,w]=q.useState(!1),[T,E]=q.useState(null),O=W(t),k=j(t,r),ee=o??k.find(t=>!e[t])??null,te=c?.spots??[],M=u?c:null,ne=$.every(n=>eg(e,t,n)),re=$.indexOf(r),N=e=>{i(e),s(null),d(!1),v(!1),b(!1),S([]),w(!1),E(null)},P=()=>{N($[0]),l(null),v(!0)},ie=e=>{H(e.stickers),P(),S($.filter(t=>e.sides.includes(t))),w(!!e.isMoved)},ae=()=>{P(),E({numbers:{}})},oe=n=>{let[r]=Object.keys(T.numbers);r?r===n?E({numbers:{}}):(H(eh(e,r,n,t)),E({numbers:{[n]:1,[r]:2},isDone:!0})):E({numbers:{[n]:1}})},F=T!==null&&!T.isDone,I=T?.numbers??{},L=F?oe:N;return K.jsxs(K.Fragment,{children:[ap()&&K.jsxs(ti,{children:[K.jsx(h,{variant:`outlined`,startIcon:K.jsx(di,{}),onClick:()=>{(!e.some((e,n)=>e&&!a(n,t))||window.confirm(D.camera.confirm))&&g(!0)},children:D.camera.open}),K.jsx(nm,{isOpen:m,order:$,cubeSize:t,onSee:e=>{H(e),l(null)},onDone:()=>{g(!1);let e=dm(lt().stickers[t],t);e?ie(e):(P(),b(!0))},onClose:()=>g(!1)})]}),K.jsx(tg,{stickers:e,cubeSize:t,sides:_?Object.keys(I):[r],wrongSpots:te,onSelect:L}),K.jsxs(cr,{"data-wrong":!!M,"aria-live":`polite`,children:[K.jsx(z,{variant:`subtitle1`,component:`h2`,children:M?D.problems.title:T?D.swap.title:C?D.moved.title:x.length>0?D.turned.title:y?D.camera.doneTitle:_?D.compare.title:D.sideTitle(re+1,D.sides[r])}),K.jsx(or,{children:K.jsx(G,{children:(()=>{if(M)return ng(M);if(T?.isDone)return D.swap.done;if(T)return Object.keys(I).length>0?D.swap.second:D.swap.first;if(C)return`${D.moved.text} ${D.compare.text}`;if(x.length>0){let e=O?D.holdColours:D.sides,t=x.map(t=>e[t]).join(D.comma);return`${D.turned[O?`normal`:`mini`](t)} ${D.compare.text}`}return y?`${D.compare.text} ${D.camera.done}`:_?D.compare.text:D.howToHold[O?`normal`:`mini`][r]})()})})]}),_?K.jsx(uh,{stickers:e,cubeSize:t,numbers:I,hasSwapped:T?.isDone,onSelect:L}):K.jsxs(K.Fragment,{children:[K.jsxs(ni,{children:[K.jsx(ic,{side:O?r:null,children:K.jsx(si,{stickers:e,cubeSize:t,side:r,spots:k,spot:ee,wrongSpots:te,onChoose:s})}),K.jsxs(h,{disabled:!eg(e,t,r),onClick:()=>{H(lc(e,r)),s(null),l(null)},children:[K.jsx(ea,{}),D.turnSide]})]}),K.jsx(ii,{getNumLeft:n=>ir(t)-ce(e,n),onPaint:e=>{ee!==null&&(tn(ee,e),s(null),l(null))}})]}),K.jsx(ci,{children:K.jsxs(er,{"data-spread":`true`,children:[K.jsx(h,{onClick:()=>{window.confirm(D.confirmClear)&&(se(),l(null),N($[0]))},children:D.clear}),ne&&!_&&K.jsx(h,{onClick:P,children:D.compare.button}),ne&&_&&!O&&K.jsx(h,{onClick:F?P:ae,children:F?D.swap.cancel:D.swap.button}),ne?K.jsx(h,{variant:`contained`,disabled:f,onClick:async()=>{let r=R(e,t),i=r&&dm(e,t);if(i&&!R(i.stickers,t))ie(i);else if(l(r),r)r.spots.length>0&&N(A(r.spots[0],t)),d(!0);else{p(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}p(!1)}},children:f?D.solving:D.solve}):K.jsx(h,{variant:eg(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(re+1),...$.slice(0,re)];N(n.find(n=>!eg(e,t,n))??n[0])},children:D.nextSide})]})})]})},ig={[O]:oa,[l]:da,[on]:cs,[P]:oo},ag=({onBack:n,onOpenSolution:r})=>{let{cubeSize:i,stickers:a}=q.useSyncExternalStore(N,lt);q.useEffect(()=>{i===5?ei():ig[i]||de()},[i]),q.useEffect(()=>oe(`solver`,e(i)),[i]);let o=async()=>{te(await dn(a[i],i)),r(i)},s=ig[i],{title:c}=y.screens[s?`own${i}`:`own`];return K.jsxs(ut,{children:[K.jsx(sr,{title:c,onBack:n}),K.jsxs(lr,{children:[K.jsx(ui,{children:K.jsx(un,{sizes:v,value:i,onChange:t})}),s?K.jsx(s,{stickers:a[i],onChange:H,onClear:se,onSolve:o}):K.jsx(rg,{stickers:a[i],cubeSize:i,onSolve:o},i)]})]})};export{ag as default};