import{$n as e,Ac as t,Ai as n,Ar as r,Cr as i,Dr as a,Er as o,Ga as s,Gn as c,Hn as l,Jn as u,Kc as d,Kr as f,Li as p,Nl as m,Or as h,Pt as g,Qi as _,Qn as v,Ri as y,S as b,Sr as x,U as S,Un as C,Va as w,Vn as T,Wn as E,X as D,Xn as O,Yn as ee,Z as k,Zn as te,_ as A,ao as j,ar as M,br as ne,cc as N,cr as re,f as P,fr as F,h as I,hc as L,hr as ie,ia as R,io as ae,ir as z,jl as oe,jt as B,kl as se,kr as ce,la as le,lr as V,m as ue,mr as de,nr as et,nt as tt,or as H,p as nt,pc as rt,pi as it,rr as at,sa as U,sr as ot,tr as st,ur as W,vr as ct,wr as lt,yi as G,yr as ut}from"./index-eJnCHgah.js";import{n as dt,r as en}from"./LessonText-DqgfB1qi.js";import{t as tn}from"./TopBar-LwKbrPr-.js";import{a as nn,c as rn,d as an,f as on,h as sn,i as cn,l as ln,m as un,n as dn,o as er,p as tr,r as nr,s as rr,t as ir,u as ar}from"./pyramidSides-CMNa2GBB.js";var K=ae(),or=s([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),sr=s(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),cr=s(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=m(oe(),1),lr=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(tr,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":G.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return K.jsxs(`g`,{"aria-label":G.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,...un(()=>i(a)),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:g(t[n]).background}),K.jsx(B,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),ur=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(G.colours[t],n,r):i[e]??G.problems[e],dr=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=q.useState(o[0]),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,g]=q.useState(!1),[_,v]=q.useState(null),y=d??s(l).find(e=>!n[e])??null,b=p?.spots??[],x=h?p:null,S=!n.includes(null),C=o.indexOf(l),w=e=>s(e).every(e=>n[e]),T=e=>{u(e),f(null),g(!1),v(null)};return K.jsxs(K.Fragment,{children:[K.jsx(lr,{puzzle:e,stickers:n,side:l,wrongSpots:b,onSelect:T}),K.jsxs(nn,{"data-wrong":!!x,"aria-live":`polite`,children:[K.jsx(U,{variant:`subtitle1`,component:`h2`,children:x?G.problems.title:_?_.isMoved?G.moved.title:G.turned.title:c.sideTitle(C+1,G.sides[l])}),K.jsx(en,{children:K.jsx(dt,{children:(()=>{if(x)return ur(x,c);if(_){let e=_.sides.map(e=>G.sides[e]);return`${_.isMoved?G.moved.text:G.turned.mini(e.join(G.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),K.jsxs(on,{children:[K.jsx(an,{puzzle:e,stickers:n,side:l,chosenSpot:y,wrongSpots:b,onChoose:f}),e.turnSide&&K.jsxs(R,{disabled:!w(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),v(null)},children:[K.jsx(sr,{}),G.turnSide]})]}),K.jsx(dn,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{y!==null&&(r(n.map((t,n)=>n===y?e:t)),f(null),m(null),v(null))}}),K.jsx(rr,{children:K.jsxs(D,{"data-spread":`true`,children:[K.jsx(R,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),T(o[0]))},children:G.clear}),S?K.jsx(R,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),T(o[0]),m(null),v(i)):(m(t),t?(t.spots.length>0&&T(e.getSide(t.spots[0])),g(!0)):a())},children:G.solve}):K.jsx(R,{variant:w(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(C+1),...o.slice(0,C)];T(e.find(e=>!w(e))??e[0])},children:G.nextSide})]})})]})},ei=e=>K.jsx(dr,{puzzle:ir,getWords:()=>G.pyramid,...e}),ti=A(.2),ni=A(.16),ri=3.35,ii={sides:i,colours:x,numOfColour:5,getSpots:h,getPlace:o,getSide:a,findProblem:lt,putTogether:ce,turnSide:r,signSize:.75,net:{box:`-0.2 -0.2 ${4*ri+.05} ${3*ri+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ri)])),draw:()=>ti},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ni}},ai=e=>K.jsx(dr,{puzzle:ii,getWords:()=>({sideTitle:G.sideTitle,...G.skewb}),...e}),oi=j.div`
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
  ${n} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${S} {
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
`,si=j.div`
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
  ${n} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${S} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,ci=`#1b1f26`,li=1.95,ui={U:0,D:2*li},di=({drawing:{body:e,stickers:t}})=>K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:e,fill:ci,stroke:ci,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:t,fill:b[I(e)]}),K.jsx(B,{letter:I(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),ea=e=>[...rt(e)].map(e=>G.colours[I(e)]).join(G.comma),ta=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(L(t)?2:1),0),[c,l]=P(e);return K.jsxs(`g`,{transform:`translate(${ui[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ue({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return K.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ue(e),o=a+t;return K.jsx(`g`,{"aria-label":G.sticker(o+1,ea(e.code)),"aria-pressed":r===o,...un(()=>i(o)),children:K.jsx(di,{drawing:n})},e.code)}),t[r]?.layer===e&&K.jsx(`polygon`,{"data-rim":!0,points:ue(t[r]).body}),K.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},na={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ra=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>K.jsx(`button`,{type:`button`,"aria-label":ea(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:K.jsx(`svg`,{viewBox:na[t],"aria-hidden":!0,children:K.jsx(di,{drawing:ue({name:rt(e),layer:t,start:L(e)?-.5:0})})})}),ia=({isTurned:e})=>K.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:nt(e).map(({letter:e,from:t,to:n},r)=>K.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:b[I(e)],stroke:ci,strokeWidth:.02},r))}),aa=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),oa=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=G.square1,{placed:a,next:o}=ne(e),s=ut(e),[c,l]=q.useState(a.length>0),[u,d]=q.useState(null),[f,p]=q.useState(null),[m,h]=q.useState(!1),g=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),d(null),p(null)},_=n=>{if(p(null),u===null||u===n){d(u===n?null:n);return}let[r,i]=[u,n].map(e=>a[e].code);L(r)===L(i)?(t(aa(e,u,n)),d(null)):d(n)},v=e=>u===null?!o||!ct(e,o):L(e)!==L(a[u].code),y=e=>{v(e)?p(u===null?`overCut`:`otherSize`):g(u??a.length,e)},b=()=>{let t=e.findLastIndex(Boolean);g(t,null)},x=()=>{window.confirm(i.confirmClear)&&(n(),d(null),p(null),l(!1))},S=async()=>{h(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),p(`failed`)}h(!1)},C=c?u===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,w=(u===null?o:a[u])?.layer??`U`,T=c&&!!o;return K.jsxs(K.Fragment,{children:[c&&K.jsx(oi,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*li} ${2*li}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>K.jsx(ta,{layer:e,placed:a,next:c&&u===null?o:null,chosen:u,onChoose:_},e))})}),K.jsxs(nn,{"data-wrong":!!f,"aria-live":`polite`,children:[K.jsx(U,{variant:`subtitle1`,component:`h2`,children:f?G.problems.title:i.steps[C].title}),K.jsx(en,{children:K.jsx(dt,{children:f?i.problems[f]??G.problems[f]:i.steps[C].text})})]}),T&&K.jsx(si,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:ie.flat().map(t=>K.jsx(ra,{code:t,layer:w,isUsed:e.includes(t),isBlocked:v(t),onChoose:y},t))}),c&&!T&&K.jsx(si,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>K.jsxs(`button`,{type:`button`,"aria-pressed":e[de]===t,onClick:()=>g(de,t),children:[K.jsx(ia,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&K.jsx(si,{"data-count":`2`,children:[!1,!0].map(e=>K.jsxs(`div`,{children:[K.jsx(ia,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),K.jsx(rr,{children:K.jsxs(D,{"data-spread":`true`,children:[K.jsx(R,{onClick:x,children:G.clear}),a.length>0&&K.jsx(R,{onClick:b,children:i.undo}),!c&&K.jsx(R,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&K.jsx(R,{variant:`contained`,disabled:m,onClick:S,children:m?G.solving:G.solve})]})})]})},sa=.76,ca=100*sa,la=j.div`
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

  ${S} {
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
`,ua=j.div`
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

  ${S} {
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
`,da=j.div`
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
    grid-template: ${12}% ${ca}% ${12}% / ${12}% ${ca}% ${12}%;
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
`,eo=j.div`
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
`,to=j.div`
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
`,no=({side:e,children:t})=>{let{top:n,...r}=e?ot(e):{};return K.jsxs(to,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:g(n),children:G.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:g(t)},e))]})},ro=[0,1,2,3],io=t=>{let n=t.length/e.length;return e.map((e,r)=>t.slice(r*n,(r+1)*n))},ao=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ao(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},oo=e=>ro.map(t=>ao(e,t)),so=(t,n)=>io(t).flatMap((t,r)=>e[r]===n?ao(t):t),co=e.reduce(e=>e.flatMap(e=>ro.map(t=>[...e,t])),[[]]),lo=e=>e.every(e=>e===0)?0:new Set(e).size,uo=e=>e>3?10:4,es=(t,n)=>{if(!e.every(e=>V(n,e).every(e=>t[e])))return null;let r=io(t).map(oo),i=e=>z(e.all,n)===null,a=co.map(e=>{let t=e.flatMap((e,t)=>r[t][e]);return{all:t,numWrong:at(t,n),numHolds:lo(e)}}),[o]=a;if(i(o))return null;let s=Math.min(...a.map(({numWrong:e})=>e));if(s>uo(n))return null;let c=a.filter(({numWrong:e})=>e===s).sort((e,t)=>e.numHolds-t.numHolds),l=c.find(i)??c[0],u=e.filter(e=>V(n,e).some(e=>l.all[e]!==t[e]));return u.length===0?null:{stickers:l.all,sides:u}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ts={F:[108,196,32],B:[54,158,212]},ns=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rs=.04,is=.004,Y=e=>{let t=e.map(ns),n=rs*Math.max(...t,is),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},as=e=>Math.log(e.map(ns).reduce((e,t)=>e+t,0)/3+rs),os=e=>Object.fromEntries(v.map(t=>[t,Y(e[t])])),ss=os(J),cs=[{...J,...ts},{...J,F:ts.F},{...J,B:ts.B}].map(os),ls=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},X=e=>e.reduce((e,t)=>e+t,0),Z=e=>X(e)/e.length,us=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ds=(e,t)=>e.map((e,n)=>e-t[n]),ec=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ds(e,t);return n*n+r*r},tc=(e,t)=>e.filter(e=>F(Number(e),t)),nc=.15,rc=(e,t,n)=>{if(!W(n))return()=>0;let r=H(t,n),i=M(n,r);if(!e[i])return()=>0;let a=as(e[t])-as(e[i]);return e=>{let t=as(J[e])-as(J[r]);return nc*(a-t)**2}},ic=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return v.reduce((e,t)=>r(t)<r(e)?t:e)},ac=(e,t)=>e.length===v.length*re(t),oc=(e,t=ss)=>Object.fromEntries(v.map(n=>[n,ec(t[n],e)])),sc=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),cc=.6,lc=3,uc=(e,t,n)=>{let r=Object.keys(e);if(ac(r,n))return oc(ds(us(Object.values(e),Z),us(Object.values(ss),Z)));let i=tc(r,n),a=a=>X(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?lc*o(H(r,n)):Math.min(...v.map(o))})),o=(e,t)=>sc.map(t=>oc(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(ss,0).concat(cs.flatMap(e=>o(e,cc))).reduce((e,t)=>t.cost<e.cost?t:e).known},dc=(e,t,n)=>{let r=Object.keys(e),i=tc(r,n),a=(r,a)=>i.includes(r)&&H(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(v.map(e=>[e,re(n)])),s={};for(let e of i)s[e]=H(e,n),o[s[e]]--;r.flatMap(e=>v.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of v)for(let t of v){if(e===t)continue;let n=[c(e,t),c(t,e)],r=v.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},el=4,tl=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Y(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,rc(e,n,t)])),a=uc(n,i,t),o=ac(r,t),s={};for(let e=0;e<(o?el:1);e++)s=o?dc(n,a,t):Object.fromEntries(r.map(e=>[e,ic(n[e],a,i[e])])),a=Object.fromEntries(v.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,us(t.map(e=>n[e]),ls)]:[e,a[e]]}));for(let e of tc(r,t))s[e]=H(e,t);return s},nl=`URL`,rl=(e,t)=>{let n=Y(e),[r]=cs;if(ic(n,r)===t)return!1;let i=ic(n,ss);return i===t||nl.includes(i)&&nl.includes(t)?!1:![i,t].includes(`D`)},il=20,al=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<il},ol=.15,sl=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(Y));return r.some(e=>oo(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ol))},cl=.4,ll=.25,ul=.5,dl=.6,eu=[.05,.2],tu=[.85,1],nu=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>X(e)-X(t))},ru=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},iu=200,au=245,ou=e=>{let t=ru(e,eu),n=ru(e,tu),r=n.map((e,n)=>e>au?1:ns(e)-ns(t[n]));return Math.max(...n)>iu&&Q(Y(t),Y(n))>.09&&Math.min(...r)>.1*Math.max(...r)},su=(e,t,n,r)=>{let i=i=>nu(e,t,n,r,i);return ou(i(ul))?ru(i(dl),eu):ru(i(cl),[ll,.75])},cu=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(V(t,n).map((n,i)=>[n,su(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:lu,save:uu,subscribe:du}=se(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),ed=()=>lu().hand,td=()=>uu({hand:ed()===`left`?`right`:`left`}),nd=du,rd=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,id=[`NotAllowedError`,`SecurityError`],ad=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(id.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},od=e=>32*Math.max(3,e),sd=250,cd=[1,2],ld=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=sa*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ud=(e,t,n,r)=>{if(t.length>0&&al(e,t.at(-1)))return`sameSide`;let i=M(n,r);return i===null?sl(e,t)?`shownSide`:null:rl(e[i],r)?`otherSide`:null},dd=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=q.useRef(null),o=q.useRef(null),{state:s,isBack:c}=ad(a),l=q.useSyncExternalStore(nd,ed),[u,d]=q.useState(null),f=u??(c?2:1),[m,h]=q.useState([]),[_,v]=q.useState({}),[b,x]=q.useState(null),S=e[m.length],C=S?V(t,S):[];q.useEffect(()=>{if(s!==`on`||!S)return;let e=setInterval(()=>{let e=ld(a.current,o.current,f);if(!e)return;let n=cu(e,t,S);v(tl(Object.assign({},...m,n),t)),ud(n,m,t,S)||x(null)},sd);return()=>clearInterval(e)},[s,t,S,m,f]);let T=()=>{let i=ld(a.current,o.current,f);if(!i)return;let s=cu(i,t,S),c=ud(s,m,t,S);if(!b&&c){x(c);return}x(null);let l=[...m,s];n(tl(Object.assign({},...l),t)),l.length===e.length?r():h(l)},E=()=>{x(null),h(m.slice(0,-1))},D=s===`on`,O=G.howToHold[W(t)?`normal`:`mini`][S];return K.jsxs(la,{children:[K.jsxs(`header`,{children:[K.jsx(U,{variant:`h6`,component:`h2`,children:G.sideTitle(m.length+1,G.sides[S])}),K.jsxs(`div`,{children:[D&&K.jsx(p,{exclusive:!0,size:`small`,color:`primary`,value:f,"aria-label":G.camera.zoom,onChange:(e,t)=>t&&d(t),children:cd.map(e=>K.jsx(y,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(le,{"aria-label":G.camera.close,onClick:i,children:K.jsx(w,{})})]})]}),K.jsx(en,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:K.jsx(dt,{children:D?b===`sameSide`?`${G.camera.sameSide} ${O}`:b===`shownSide`?G.camera.shownSide:b?G.camera.otherSide(G.holdColours[S]):O:G.camera[s]})}),K.jsxs(da,{children:[K.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${f})`}}),K.jsx(`canvas`,{ref:o,width:od(t),height:od(t),hidden:!0}),D&&K.jsx(no,{side:W(t)?S:null,children:K.jsx(eo,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:C.map(e=>K.jsx(`span`,{children:_[e]&&K.jsx(`i`,{style:g(_[e])})},e))})})]}),K.jsxs(ua,{"data-hand":l,dir:`ltr`,children:[K.jsx(R,{variant:`contained`,size:`large`,startIcon:K.jsx(or,{}),disabled:!D,onClick:T,children:b?G.camera.takeAnyway:G.camera.take}),K.jsx(le,{"aria-label":G.camera.otherHand,title:G.camera.otherHand,onClick:td,children:K.jsx(cr,{})}),K.jsx(R,{disabled:m.length===0,onClick:E,children:G.camera.previous})]}),K.jsxs(U,{variant:`body2`,color:`text.secondary`,children:[W(t)&&G.camera.edges,!W(t)&&m.length>0&&G.camera.anyOrder,` `,m.length===0&&`${G.camera.fit} ${G.camera.private}`,K.jsx(`span`,{children:G.camera.shiny})]})]})},ef=({isOpen:e,...t})=>K.jsx(_,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(dd,{...t})}),tf=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],nf=(e,t,n)=>n===0?e:nf(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),rf=e=>tf.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:nf(V(e,t),e,r)}))),af=e.indexOf(`F`),of=[...`RUDLB`].map(t=>e.indexOf(t)),sf=3,cf=(t,n,r)=>{let i=[],a=t[af][0].map(()=>null),o=e.map(()=>a);o[af]=t[af][0];let s=(e,c,l,u)=>{if(e===of.length){let e=o.flat();i.push({stickers:e,numWrong:at(e,n),numMoved:u,numHolds:lo(l)});return}let d=of[e];for(let i of c)t[i].forEach((t,a)=>{o[d]=t,et(o.flat(),n)>r||s(e+1,c.filter(e=>e!==i),[...l,a],u+(i===d?0:1))});o[d]=a};return s(0,of,[0],0),i},lf=(e,t)=>{let n=io(e).map(oo),r=t>2?sf:0;for(let e=0;e<=r;e++){let[r]=cf(n,t,e).filter(({numWrong:e})=>e<=uo(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},uf=(t,n)=>{let r=es(t,n),i=e.every(e=>V(n,e).every(e=>t[e]));if(W(n)||!i)return r;let a=r?.stickers??t;if(!z(a,n))return r;let o=lf(t,n);return o&&(o.numWrong<at(a,n)||!z(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},df=(e,t,n,r)=>{let i=rf(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=es(s,r);return c&&!z(c.stickers,r)?c.stickers:s},ep=j.div`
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

  ${S} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,tp=.87,np=.42,rp=[0,1],ip={top:{start:[0,-2*np],row:[tp,np],column:[-.87,np]},before:{start:[-.87,-.42],row:[tp,np],column:rp},next:{start:[0,0],row:[tp,-.42],column:rp}},ap=`#16181c`,op=.09,sp=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),cp=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=sp(ip[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:ap,stroke:ap}),e.map((e,t)=>{let[i,o]=[op,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=g(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),K.jsx(B,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:o,cy:s,r:.17}),K.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},lp=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>K.jsx(ep,{dir:`ltr`,children:rf(t).map(a=>{let[{face:o}]=a;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:W(t)?g(o):null,children:W(t)?G.onTop[o]:G.sides[o]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>K.jsx(`g`,{"aria-label":G.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...un(()=>i(a)),children:K.jsx(cp,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],up={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},dp=(e,t,n)=>V(t,n).every(t=>e[t]),em=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>K.jsx(er,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":G.allSides,children:$.map(a=>{let[o,s]=up[a],c=3/t;return K.jsxs(`g`,{"aria-label":G.sides[a],"data-current":n.includes(a),...un(()=>i(a)),children:[V(t,a).map((n,i)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:g(e[n]).background}),K.jsx(B,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),K.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),tm=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?G.problems.tooMany(G.colours[t],n,r):G.problems[e],nm=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,i]=q.useState($[0]),[a,o]=q.useState(null),[s,l]=q.useState(null),[u,d]=q.useState(!1),[f,p]=q.useState(!1),[m,h]=q.useState(!1),[g,_]=q.useState(!1),[v,y]=q.useState(!1),[b,x]=q.useState([]),[S,w]=q.useState(!1),[T,E]=q.useState(null),k=W(t),te=V(t,r),A=a??te.find(t=>!e[t])??null,j=s?.spots??[],M=u?s:null,ne=$.every(n=>dp(e,t,n)),N=$.indexOf(r),P=e=>{i(e),o(null),d(!1),_(!1),y(!1),x([]),w(!1),E(null)},F=()=>{P($[0]),l(null),_(!0)},I=e=>{O(e.stickers),F(),x($.filter(t=>e.sides.includes(t))),w(!!e.isMoved)},L=()=>{F(),E({numbers:{}})},ie=n=>{let[r]=Object.keys(T.numbers);r?r===n?E({numbers:{}}):(O(df(e,r,n,t)),E({numbers:{[n]:1,[r]:2},isDone:!0})):E({numbers:{[n]:1}})},ae=T!==null&&!T.isDone,oe=T?.numbers??{},B=ae?ie:P;return K.jsxs(K.Fragment,{children:[rd()&&K.jsxs(cn,{children:[K.jsx(R,{variant:`outlined`,startIcon:K.jsx(or,{}),onClick:()=>h(!0),children:G.camera.open}),K.jsx(ef,{isOpen:m,order:$,cubeSize:t,onSee:e=>{O(e),l(null)},onDone:()=>{h(!1);let e=uf(c().stickers[t],t);e?I(e):(F(),y(!0))},onClose:()=>h(!1)})]}),K.jsx(em,{stickers:e,cubeSize:t,sides:g?Object.keys(oe):[r],wrongSpots:j,onSelect:B}),K.jsxs(nn,{"data-wrong":!!M,"aria-live":`polite`,children:[K.jsx(U,{variant:`subtitle1`,component:`h2`,children:M?G.problems.title:T?G.swap.title:S?G.moved.title:b.length>0?G.turned.title:v?G.camera.doneTitle:g?G.compare.title:G.sideTitle(N+1,G.sides[r])}),K.jsx(en,{children:K.jsx(dt,{children:(()=>{if(M)return tm(M);if(T?.isDone)return G.swap.done;if(T)return Object.keys(oe).length>0?G.swap.second:G.swap.first;if(S)return`${G.moved.text} ${G.compare.text}`;if(b.length>0){let e=k?G.holdColours:G.sides,t=b.map(t=>e[t]).join(G.comma);return`${G.turned[k?`normal`:`mini`](t)} ${G.compare.text}`}return v?`${G.compare.text} ${G.camera.done}`:g?G.compare.text:G.howToHold[k?`normal`:`mini`][r]})()})})]}),g?K.jsx(lp,{stickers:e,cubeSize:t,numbers:oe,hasSwapped:T?.isDone,onSelect:B}):K.jsxs(K.Fragment,{children:[K.jsxs(ln,{children:[K.jsx(no,{side:k?r:null,children:K.jsx(nr,{stickers:e,cubeSize:t,side:r,spots:te,spot:A,wrongSpots:j,onChoose:o})}),K.jsxs(R,{disabled:!dp(e,t,r),onClick:()=>{O(so(e,r)),o(null),l(null)},children:[K.jsx(sr,{}),G.turnSide]})]}),K.jsx(dn,{getNumLeft:n=>re(t)-st(e,n),onPaint:e=>{A!==null&&(ee(A,e),o(null),l(null))}})]}),K.jsx(rr,{children:K.jsxs(D,{"data-spread":`true`,children:[K.jsx(R,{onClick:()=>{window.confirm(G.confirmClear)&&(C(),l(null),P($[0]))},children:G.clear}),ne&&!g&&K.jsx(R,{onClick:F,children:G.compare.button}),ne&&g&&!k&&K.jsx(R,{onClick:ae?F:L,children:ae?G.swap.cancel:G.swap.button}),ne?K.jsx(R,{variant:`contained`,disabled:f,onClick:async()=>{let r=z(e,t),i=r&&uf(e,t);if(i&&!z(i.stickers,t))I(i);else if(l(r),r)r.spots.length>0&&P(H(r.spots[0],t)),d(!0);else{p(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}p(!1)}},children:f?G.solving:G.solve}):K.jsx(R,{variant:dp(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(N+1),...$.slice(0,N)];P(n.find(n=>!dp(e,t,n))??n[0])},children:G.nextSide})]})})]})},rm={[d]:ei,[t]:ai,[N]:oa},im=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=q.useSyncExternalStore(te,c);q.useEffect(()=>{n===5?sn():rm[n]||f()},[n]);let i=async()=>{u(await E(r[n],n)),t(n)},a=rm[n],{title:o}=it.screens[a?`own${n}`:`own`];return K.jsxs(k,{children:[K.jsx(tn,{title:o,onBack:e}),K.jsxs(rn,{children:[K.jsx(ar,{children:K.jsx(tt,{sizes:T,value:n,onChange:l})}),a?K.jsx(a,{stickers:r[n],onChange:O,onClear:C,onSolve:i}):K.jsx(nm,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{im as default};