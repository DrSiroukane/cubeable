import{$a as e,$n as t,Ba as n,Bc as r,Bn as i,Cl as a,Cr as o,Dl as s,Dr as c,Ei as l,Er as u,Gn as d,Hn as f,Ia as p,Ji as m,Jn as h,Kn as g,Ni as _,Ot as v,Pi as y,Qn as b,Rn as x,S,Tl as C,Tr as w,U as T,Ur as E,Vn as D,X as ee,Xn as O,Yn as k,Z as te,_ as A,_r as ne,aa as j,ar as re,br as ie,dr as M,ea as N,eo as P,er as F,f as ae,fr as oe,gi as I,gr as se,h as L,hr as R,ir as ce,jt as z,lc as B,lr as le,m as ue,nc as de,nr as et,nt as tt,or as V,p as nt,qn as H,ra as U,rr as W,sc as rt,sr as G,tr as K,ui as it,wc as at,wr as ot,xr as st,yr as ct,zn as lt}from"./index-BOKmB5AS.js";import{n as ut,r as dt}from"./LessonText-BBFkpSJh.js";import{t as en}from"./TopBar-Yd5aoEl7.js";import{a as tn,c as nn,d as rn,f as an,h as on,i as sn,l as cn,m as ln,n as un,o as dn,p as er,r as tr,s as nr,t as rr,u as ir}from"./pyramidSides-CGbQ3m56.js";var q=e(),ar=n([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),or=n(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),sr=n(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=s(C(),1),cr=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>q.jsx(er,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":I.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return q.jsxs(`g`,{"aria-label":I.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,...ln(()=>i(a)),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:z(t[n]).background}),q.jsx(v,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),q.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),lr=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(I.colours[t],n,r):i[e]??I.problems[e],ur=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=J.useState(o[0]),[d,f]=J.useState(null),[p,m]=J.useState(null),[h,g]=J.useState(!1),[_,v]=J.useState(null),y=d??s(l).find(e=>!n[e])??null,b=p?.spots??[],x=h?p:null,S=!n.includes(null),C=o.indexOf(l),w=e=>s(e).every(e=>n[e]),T=e=>{u(e),f(null),g(!1),v(null)};return q.jsxs(q.Fragment,{children:[q.jsx(cr,{puzzle:e,stickers:n,side:l,wrongSpots:b,onSelect:T}),q.jsxs(tn,{"data-wrong":!!x,"aria-live":`polite`,children:[q.jsx(U,{variant:`subtitle1`,component:`h2`,children:x?I.problems.title:_?_.isMoved?I.moved.title:I.turned.title:c.sideTitle(C+1,I.sides[l])}),q.jsx(dt,{children:q.jsx(ut,{children:(()=>{if(x)return lr(x,c);if(_){let e=_.sides.map(e=>I.sides[e]);return`${_.isMoved?I.moved.text:I.turned.mini(e.join(I.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),q.jsxs(an,{children:[q.jsx(rn,{puzzle:e,stickers:n,side:l,chosenSpot:y,wrongSpots:b,onChoose:f}),e.turnSide&&q.jsxs(N,{disabled:!w(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),v(null)},children:[q.jsx(or,{}),I.turnSide]})]}),q.jsx(un,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{y!==null&&(r(n.map((t,n)=>n===y?e:t)),f(null),m(null),v(null))}}),q.jsx(nr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(N,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),T(o[0]))},children:I.clear}),S?q.jsx(N,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),T(o[0]),m(null),v(i)):(m(t),t?(t.spots.length>0&&T(e.getSide(t.spots[0])),g(!0)):a())},children:I.solve}):q.jsx(N,{variant:w(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(C+1),...o.slice(0,C)];T(e.find(e=>!w(e))??e[0])},children:I.nextSide})]})})]})},dr=e=>q.jsx(ur,{puzzle:rr,getWords:()=>I.pyramid,...e}),ei=A(.2),ti=A(.16),ni=3.35,ri={sides:ie,colours:ct,numOfColour:5,getSpots:w,getPlace:o,getSide:ot,findProblem:st,putTogether:u,turnSide:c,signSize:.75,net:{box:`-0.2 -0.2 ${4*ni+.05} ${3*ni+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ni)])),draw:()=>ei},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ti}},ii=e=>q.jsx(ur,{puzzle:ri,getWords:()=>({sideTitle:I.sideTitle,...I.skewb}),...e}),ai=P.div`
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
  ${l} {
    svg {
      width: min(100%, 70vh, 34rem);
    }
  }
  ${T} {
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
`,oi=P.div`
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
  ${l} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${T} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,si=`#1b1f26`,ci=1.95,li={U:0,D:2*ci},ui=({drawing:{body:e,stickers:t}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:e,fill:si,stroke:si,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:t,fill:S[L(e)]}),q.jsx(v,{letter:L(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),di=e=>[...rt(e)].map(e=>I.colours[L(e)]).join(I.comma),ea=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(B(t)?2:1),0),[c,l]=ae(e);return q.jsxs(`g`,{transform:`translate(${li[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=ue({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=ue(e),o=a+t;return q.jsx(`g`,{"aria-label":I.sticker(o+1,di(e.code)),"aria-pressed":r===o,...ln(()=>i(o)),children:q.jsx(ui,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:ue(t[r]).body}),q.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},ta={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},na=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":di(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:ta[t],"aria-hidden":!0,children:q.jsx(ui,{drawing:ue({name:rt(e),layer:t,start:B(e)?-.5:0})})})}),ra=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:nt(e).map(({letter:e,from:t,to:n},r)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:S[L(e)],stroke:si,strokeWidth:.02},r))}),ia=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),aa=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=I.square1,{placed:a,next:o}=ne(e),s=se(e),[c,l]=J.useState(a.length>0),[u,d]=J.useState(null),[f,p]=J.useState(null),[m,h]=J.useState(!1),g=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),d(null),p(null)},_=n=>{if(p(null),u===null||u===n){d(u===n?null:n);return}let[r,i]=[u,n].map(e=>a[e].code);B(r)===B(i)?(t(ia(e,u,n)),d(null)):d(n)},v=e=>u===null?!o||!R(e,o):B(e)!==B(a[u].code),y=e=>{v(e)?p(u===null?`overCut`:`otherSize`):g(u??a.length,e)},b=()=>{let t=e.findLastIndex(Boolean);g(t,null)},x=()=>{window.confirm(i.confirmClear)&&(n(),d(null),p(null),l(!1))},S=async()=>{h(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),p(`failed`)}h(!1)},C=c?u===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,w=(u===null?o:a[u])?.layer??`U`,T=c&&!!o;return q.jsxs(q.Fragment,{children:[c&&q.jsx(ai,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*ci} ${2*ci}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>q.jsx(ea,{layer:e,placed:a,next:c&&u===null?o:null,chosen:u,onChoose:_},e))})}),q.jsxs(tn,{"data-wrong":!!f,"aria-live":`polite`,children:[q.jsx(U,{variant:`subtitle1`,component:`h2`,children:f?I.problems.title:i.steps[C].title}),q.jsx(dt,{children:q.jsx(ut,{children:f?i.problems[f]??I.problems[f]:i.steps[C].text})})]}),T&&q.jsx(oi,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:oe.flat().map(t=>q.jsx(na,{code:t,layer:w,isUsed:e.includes(t),isBlocked:v(t),onChoose:y},t))}),c&&!T&&q.jsx(oi,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[M]===t,onClick:()=>g(M,t),children:[q.jsx(ra,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&q.jsx(oi,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(ra,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),q.jsx(nr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(N,{onClick:x,children:I.clear}),a.length>0&&q.jsx(N,{onClick:b,children:i.undo}),!c&&q.jsx(N,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&q.jsx(N,{variant:`contained`,disabled:m,onClick:S,children:m?I.solving:I.solve})]})})]})},oa=.76,sa=100*oa,ca=P.div`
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

  ${T} {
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
`,la=P.div`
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

  ${T} {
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
`,ua=P.div`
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
    grid-template: ${12}% ${sa}% ${12}% / ${12}% ${sa}% ${12}%;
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
`,da=P.div`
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
`,eo=P.div`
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
`,to=({side:e,children:t})=>{let{top:n,...r}=e?ce(e):{};return q.jsxs(eo,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:z(n),children:I.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:z(t)},e))]})},no=[0,1,2,3],ro=e=>{let t=e.length/O.length;return O.map((n,r)=>e.slice(r*t,(r+1)*t))},io=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return io(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ao=e=>no.map(t=>io(e,t)),oo=(e,t)=>ro(e).flatMap((e,n)=>O[n]===t?io(e):e),so=O.reduce(e=>e.flatMap(e=>no.map(t=>[...e,t])),[[]]),co=e=>e.every(e=>e===0)?0:new Set(e).size,lo=e=>e>3?10:4,uo=(e,t)=>{if(!O.every(n=>V(t,n).every(t=>e[t])))return null;let n=ro(e).map(ao),r=e=>K(e.all,t)===null,i=so.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:F(r,t),numHolds:co(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>lo(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=O.filter(n=>V(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},es={F:[108,196,32],B:[54,158,212]},ts=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},ns=.04,rs=.004,X=e=>{let t=e.map(ts),n=ns*Math.max(...t,rs),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},is=e=>Math.log(e.map(ts).reduce((e,t)=>e+t,0)/3+ns),as=e=>Object.fromEntries(k.map(t=>[t,X(e[t])])),os=as(Y),ss=[{...Y,...es},{...Y,F:es.F},{...Y,B:es.B}].map(as),cs=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},ls=e=>e.reduce((e,t)=>e+t,0),Z=e=>ls(e)/e.length,us=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ds=(e,t)=>e.map((e,n)=>e-t[n]),ec=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ds(e,t);return n*n+r*r},tc=(e,t)=>e.filter(e=>le(Number(e),t)),nc=.15,rc=(e,t,n)=>{if(!G(n))return()=>0;let r=W(t,n),i=et(n,r);if(!e[i])return()=>0;let a=is(e[t])-is(e[i]);return e=>{let t=is(Y[e])-is(Y[r]);return nc*(a-t)**2}},ic=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return k.reduce((e,t)=>r(t)<r(e)?t:e)},ac=(e,t)=>e.length===k.length*re(t),oc=(e,t=os)=>Object.fromEntries(k.map(n=>[n,ec(t[n],e)])),sc=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),cc=.6,lc=3,uc=(e,t,n)=>{let r=Object.keys(e);if(ac(r,n))return oc(ds(us(Object.values(e),Z),us(Object.values(os),Z)));let i=tc(r,n),a=a=>ls(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?lc*o(W(r,n)):Math.min(...k.map(o))})),o=(e,t)=>sc.map(t=>oc(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(os,0).concat(ss.flatMap(e=>o(e,cc))).reduce((e,t)=>t.cost<e.cost?t:e).known},dc=(e,t,n)=>{let r=Object.keys(e),i=tc(r,n),a=(r,a)=>i.includes(r)&&W(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(k.map(e=>[e,re(n)])),s={};for(let e of i)s[e]=W(e,n),o[s[e]]--;r.flatMap(e=>k.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of k)for(let t of k){if(e===t)continue;let n=[c(e,t),c(t,e)],r=k.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},el=4,tl=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,rc(e,n,t)])),a=uc(n,i,t),o=ac(r,t),s={};for(let e=0;e<(o?el:1);e++)s=o?dc(n,a,t):Object.fromEntries(r.map(e=>[e,ic(n[e],a,i[e])])),a=Object.fromEntries(k.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,us(t.map(e=>n[e]),cs)]:[e,a[e]]}));for(let e of tc(r,t))s[e]=W(e,t);return s},nl=`URL`,rl=(e,t)=>{let n=X(e),[r]=ss;if(ic(n,r)===t)return!1;let i=ic(n,os);return i===t||nl.includes(i)&&nl.includes(t)?!1:![i,t].includes(`D`)},il=20,al=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<il},ol=.15,sl=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ao(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ol))},cl=.4,ll=.25,ul=.5,dl=.6,eu=[.05,.2],tu=[.85,1],nu=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>ls(e)-ls(t))},ru=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},iu=200,au=245,ou=e=>{let t=ru(e,eu),n=ru(e,tu),r=n.map((e,n)=>e>au?1:ts(e)-ts(t[n]));return Math.max(...n)>iu&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},su=(e,t,n,r)=>{let i=i=>nu(e,t,n,r,i);return ou(i(ul))?ru(i(dl),eu):ru(i(cl),[ll,.75])},cu=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(V(t,n).map((n,i)=>[n,su(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:lu,save:uu,subscribe:du}=a(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),ed=()=>lu().hand,td=()=>uu({hand:ed()===`left`?`right`:`left`}),nd=du,rd=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,id=[`NotAllowedError`,`SecurityError`],ad=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(id.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},od=e=>32*Math.max(3,e),sd=250,cd=[1,2],ld=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=oa*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ud=(e,t,n,r)=>{if(t.length>0&&al(e,t.at(-1)))return`sameSide`;let i=et(n,r);return i===null?sl(e,t)?`shownSide`:null:rl(e[i],r)?`otherSide`:null},dd=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=J.useRef(null),o=J.useRef(null),{state:s,isBack:c}=ad(a),l=J.useSyncExternalStore(nd,ed),[u,d]=J.useState(null),f=u??(c?2:1),[m,h]=J.useState([]),[g,v]=J.useState({}),[b,x]=J.useState(null),S=e[m.length],C=S?V(t,S):[];J.useEffect(()=>{if(s!==`on`||!S)return;let e=setInterval(()=>{let e=ld(a.current,o.current,f);if(!e)return;let n=cu(e,t,S);v(tl(Object.assign({},...m,n),t)),ud(n,m,t,S)||x(null)},sd);return()=>clearInterval(e)},[s,t,S,m,f]);let w=()=>{let i=ld(a.current,o.current,f);if(!i)return;let s=cu(i,t,S),c=ud(s,m,t,S);if(!b&&c){x(c);return}x(null);let l=[...m,s];n(tl(Object.assign({},...l),t)),l.length===e.length?r():h(l)},T=()=>{x(null),h(m.slice(0,-1))},E=s===`on`,D=I.howToHold[G(t)?`normal`:`mini`][S];return q.jsxs(ca,{children:[q.jsxs(`header`,{children:[q.jsx(U,{variant:`h6`,component:`h2`,children:I.sideTitle(m.length+1,I.sides[S])}),q.jsxs(`div`,{children:[E&&q.jsx(_,{exclusive:!0,size:`small`,color:`primary`,value:f,"aria-label":I.camera.zoom,onChange:(e,t)=>t&&d(t),children:cd.map(e=>q.jsx(y,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(j,{"aria-label":I.camera.close,onClick:i,children:q.jsx(p,{})})]})]}),q.jsx(dt,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:q.jsx(ut,{children:E?b===`sameSide`?`${I.camera.sameSide} ${D}`:b===`shownSide`?I.camera.shownSide:b?I.camera.otherSide(I.holdColours[S]):D:I.camera[s]})}),q.jsxs(ua,{children:[q.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${f})`}}),q.jsx(`canvas`,{ref:o,width:od(t),height:od(t),hidden:!0}),E&&q.jsx(to,{side:G(t)?S:null,children:q.jsx(da,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:C.map(e=>q.jsx(`span`,{children:g[e]&&q.jsx(`i`,{style:z(g[e])})},e))})})]}),q.jsxs(la,{"data-hand":l,dir:`ltr`,children:[q.jsx(N,{variant:`contained`,size:`large`,startIcon:q.jsx(ar,{}),disabled:!E,onClick:w,children:b?I.camera.takeAnyway:I.camera.take}),q.jsx(j,{"aria-label":I.camera.otherHand,title:I.camera.otherHand,onClick:td,children:q.jsx(sr,{})}),q.jsx(N,{disabled:m.length===0,onClick:T,children:I.camera.previous})]}),q.jsxs(U,{variant:`body2`,color:`text.secondary`,children:[G(t)&&I.camera.edges,!G(t)&&m.length>0&&I.camera.anyOrder,` `,m.length===0&&`${I.camera.fit} ${I.camera.private}`,q.jsx(`span`,{children:I.camera.shiny})]})]})},ef=({isOpen:e,...t})=>q.jsx(m,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(dd,{...t})}),tf=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],nf=(e,t,n)=>n===0?e:nf(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),rf=e=>tf.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:nf(V(e,t),e,r)}))),af=O.indexOf(`F`),of=[...`RUDLB`].map(e=>O.indexOf(e)),sf=3,cf=(e,n,r)=>{let i=[],a=e[af][0].map(()=>null),o=O.map(()=>a);o[af]=e[af][0];let s=(c,l,u,d)=>{if(c===of.length){let e=o.flat();i.push({stickers:e,numWrong:F(e,n),numMoved:d,numHolds:co(u)});return}let f=of[c];for(let i of l)e[i].forEach((e,a)=>{o[f]=e,t(o.flat(),n)>r||s(c+1,l.filter(e=>e!==i),[...u,a],d+(i===f?0:1))});o[f]=a};return s(0,of,[0],0),i},lf=(e,t)=>{let n=ro(e).map(ao),r=t>2?sf:0;for(let e=0;e<=r;e++){let[r]=cf(n,t,e).filter(({numWrong:e})=>e<=lo(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},uf=(e,t)=>{let n=uo(e,t),r=O.every(n=>V(t,n).every(t=>e[t]));if(G(t)||!r)return n;let i=n?.stickers??e;if(!K(i,t))return n;let a=lf(e,t);return a&&(a.numWrong<F(i,t)||!K(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},df=(e,t,n,r)=>{let i=rf(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=uo(s,r);return c&&!K(c.stickers,r)?c.stickers:s},ep=P.div`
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

  ${T} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,tp=.87,np=.42,rp=[0,1],ip={top:{start:[0,-2*np],row:[tp,np],column:[-.87,np]},before:{start:[-.87,-.42],row:[tp,np],column:rp},next:{start:[0,0],row:[tp,-.42],column:rp}},ap=`#16181c`,op=.09,sp=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),cp=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=sp(ip[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:ap,stroke:ap}),e.map((e,t)=>{let[i,o]=[op,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=z(n[e]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),q.jsx(v,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:o,cy:s,r:.17}),q.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},lp=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(ep,{dir:`ltr`,children:rf(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:G(t)?z(o):null,children:G(t)?I.onTop[o]:I.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":I.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ln(()=>i(a)),children:q.jsx(cp,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],up={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},dp=(e,t,n)=>V(t,n).every(t=>e[t]),em=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>q.jsx(dn,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":I.allSides,children:$.map(a=>{let[o,s]=up[a],c=3/t;return q.jsxs(`g`,{"aria-label":I.sides[a],"data-current":n.includes(a),...ln(()=>i(a)),children:[V(t,a).map((n,i)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:z(e[n]).background}),q.jsx(v,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),q.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),tm=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?I.problems.tooMany(I.colours[t],n,r):I.problems[e],nm=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,a]=J.useState($[0]),[o,s]=J.useState(null),[c,l]=J.useState(null),[u,d]=J.useState(!1),[p,m]=J.useState(!1),[h,_]=J.useState(!1),[v,y]=J.useState(!1),[x,S]=J.useState(!1),[C,w]=J.useState([]),[T,E]=J.useState(!1),[D,O]=J.useState(null),k=G(t),te=V(t,r),A=o??te.find(t=>!e[t])??null,ne=c?.spots??[],j=u?c:null,ie=$.every(n=>dp(e,t,n)),M=$.indexOf(r),P=e=>{a(e),s(null),d(!1),y(!1),S(!1),w([]),E(!1),O(null)},F=()=>{P($[0]),l(null),y(!0)},ae=e=>{H(e.stickers),F(),w($.filter(t=>e.sides.includes(t))),E(!!e.isMoved)},oe=()=>{F(),O({numbers:{}})},se=n=>{let[r]=Object.keys(D.numbers);r?r===n?O({numbers:{}}):(H(df(e,r,n,t)),O({numbers:{[n]:1,[r]:2},isDone:!0})):O({numbers:{[n]:1}})},L=D!==null&&!D.isDone,R=D?.numbers??{},ce=L?se:P;return q.jsxs(q.Fragment,{children:[rd()&&q.jsxs(sn,{children:[q.jsx(N,{variant:`outlined`,startIcon:q.jsx(ar,{}),onClick:()=>_(!0),children:I.camera.open}),q.jsx(ef,{isOpen:h,order:$,cubeSize:t,onSee:e=>{H(e),l(null)},onDone:()=>{_(!1);let e=uf(f().stickers[t],t);e?ae(e):(F(),S(!0))},onClose:()=>_(!1)})]}),q.jsx(em,{stickers:e,cubeSize:t,sides:v?Object.keys(R):[r],wrongSpots:ne,onSelect:ce}),q.jsxs(tn,{"data-wrong":!!j,"aria-live":`polite`,children:[q.jsx(U,{variant:`subtitle1`,component:`h2`,children:j?I.problems.title:D?I.swap.title:T?I.moved.title:C.length>0?I.turned.title:x?I.camera.doneTitle:v?I.compare.title:I.sideTitle(M+1,I.sides[r])}),q.jsx(dt,{children:q.jsx(ut,{children:(()=>{if(j)return tm(j);if(D?.isDone)return I.swap.done;if(D)return Object.keys(R).length>0?I.swap.second:I.swap.first;if(T)return`${I.moved.text} ${I.compare.text}`;if(C.length>0){let e=k?I.holdColours:I.sides,t=C.map(t=>e[t]).join(I.comma);return`${I.turned[k?`normal`:`mini`](t)} ${I.compare.text}`}return x?`${I.compare.text} ${I.camera.done}`:v?I.compare.text:I.howToHold[k?`normal`:`mini`][r]})()})})]}),v?q.jsx(lp,{stickers:e,cubeSize:t,numbers:R,hasSwapped:D?.isDone,onSelect:ce}):q.jsxs(q.Fragment,{children:[q.jsxs(cn,{children:[q.jsx(to,{side:k?r:null,children:q.jsx(tr,{stickers:e,cubeSize:t,side:r,spots:te,spot:A,wrongSpots:ne,onChoose:s})}),q.jsxs(N,{disabled:!dp(e,t,r),onClick:()=>{H(oo(e,r)),s(null),l(null)},children:[q.jsx(or,{}),I.turnSide]})]}),q.jsx(un,{getNumLeft:n=>re(t)-b(e,n),onPaint:e=>{A!==null&&(g(A,e),s(null),l(null))}})]}),q.jsx(nr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(N,{onClick:()=>{window.confirm(I.confirmClear)&&(i(),l(null),P($[0]))},children:I.clear}),ie&&!v&&q.jsx(N,{onClick:F,children:I.compare.button}),ie&&v&&!k&&q.jsx(N,{onClick:L?F:oe,children:L?I.swap.cancel:I.swap.button}),ie?q.jsx(N,{variant:`contained`,disabled:p,onClick:async()=>{let r=K(e,t),i=r&&uf(e,t);if(i&&!K(i.stickers,t))ae(i);else if(l(r),r)r.spots.length>0&&P(W(r.spots[0],t)),d(!0);else{m(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}m(!1)}},children:p?I.solving:I.solve}):q.jsx(N,{variant:dp(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(M+1),...$.slice(0,M)];P(n.find(n=>!dp(e,t,n))??n[0])},children:I.nextSide})]})})]})},rm={[r]:dr,[at]:ii,[de]:aa},im=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=J.useSyncExternalStore(h,f);J.useEffect(()=>{n===5?on():rm[n]||E()},[n]);let a=async()=>{d(await D(r[n],n)),t(n)},o=rm[n],{title:s}=it.screens[o?`own${n}`:`own`];return q.jsxs(te,{children:[q.jsx(en,{title:s,onBack:e}),q.jsxs(nn,{children:[q.jsx(ir,{children:q.jsx(tt,{sizes:x,value:n,onChange:lt})}),o?q.jsx(o,{stickers:r[n],onChange:H,onClear:i,onSolve:a}):q.jsx(nm,{stickers:r[n],cubeSize:n,onSolve:a},n)]})]})};export{im as default};