import{$n as e,Bn as t,Di as n,Dl as r,Dr as i,Er as a,Fi as o,Hn as s,Jn as c,Kn as l,La as u,Mt as d,Or as f,Pi as p,S as m,Sr as h,Tc as g,Tl as _,Tr as v,U as y,Un as b,Va as x,Vc as S,Vn as C,Wr as w,X as ee,Xn as T,Yi as E,Yn as D,Z as O,Zn as k,_ as te,_i as A,_r as ne,ar as re,br as j,cc as M,cr as N,di as ie,eo as P,er as F,f as ae,fr as oe,gr as se,h as I,ia as L,ir as R,kl as z,kt as B,m as V,nr as H,nt as ce,oa as le,or as ue,p as de,pr as et,qn as tt,rc as nt,rr as rt,sr as U,ta as W,to as G,tr as it,uc as K,ur as at,vr as ot,wr as st,xr as ct,zn as lt}from"./index-DHNAuYDb.js";import{n as ut,r as dt}from"./LessonText-AlrRYoqF.js";import{t as en}from"./TopBar-CIrRfiTa.js";import{a as tn,c as nn,d as rn,f as an,i as on,l as sn,m as cn,n as ln,o as un,p as dn,r as er,s as tr,t as nr,u as rr}from"./pyramidSides-Dyo6IQ7c.js";var q=P(),ir=x([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ar=x(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),or=x(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=z(r(),1),sr=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>q.jsx(dn,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":A.allSides,children:e.sides.map(a=>{let o=e.net.draw(a);return q.jsxs(`g`,{role:`button`,"aria-label":A.sides[a],"data-current":a===n,transform:`translate(${e.net.places[a].join()})`,onClick:()=>i(a),children:[e.getSpots(a).map(n=>{let{points:i,middle:a}=o.stickers[e.getPlace(n)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:d(t[n]).background}),q.jsx(B,{letter:t[n],x:a[0],y:a[1],size:e.signSize})]},n)}),q.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),cr=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(A.colours[t],n,r):i[e]??A.problems[e],lr=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),[l,u]=J.useState(o[0]),[d,f]=J.useState(null),[p,m]=J.useState(null),[h,g]=J.useState(!1),[_,v]=J.useState(null),y=d??s(l).find(e=>!n[e])??null,b=p?.spots??[],x=h?p:null,S=!n.includes(null),C=o.indexOf(l),w=e=>s(e).every(e=>n[e]),T=e=>{u(e),f(null),g(!1),v(null)};return q.jsxs(q.Fragment,{children:[q.jsx(sr,{puzzle:e,stickers:n,side:l,wrongSpots:b,onSelect:T}),q.jsxs(tn,{"data-wrong":!!x,"aria-live":`polite`,children:[q.jsx(L,{variant:`subtitle1`,component:`h2`,children:x?A.problems.title:_?_.isMoved?A.moved.title:A.turned.title:c.sideTitle(C+1,A.sides[l])}),q.jsx(dt,{children:q.jsx(ut,{children:(()=>{if(x)return cr(x,c);if(_){let e=_.sides.map(e=>A.sides[e]);return`${_.isMoved?A.moved.text:A.turned.mini(e.join(A.comma))} ${c.solveNow}`}return c.howToHold[l]})()})})]}),q.jsxs(an,{children:[q.jsx(rn,{puzzle:e,stickers:n,side:l,chosenSpot:y,wrongSpots:b,onChoose:f}),e.turnSide&&q.jsxs(W,{disabled:!w(l),onClick:()=>{r(e.turnSide(n,l)),f(null),m(null),v(null)},children:[q.jsx(ar,{}),A.turnSide]})]}),q.jsx(ln,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{y!==null&&(r(n.map((t,n)=>n===y?e:t)),f(null),m(null),v(null))}}),q.jsx(tr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(W,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),m(null),T(o[0]))},children:A.clear}),S?q.jsx(W,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),T(o[0]),m(null),v(i)):(m(t),t?(t.spots.length>0&&T(e.getSide(t.spots[0])),g(!0)):a())},children:A.solve}):q.jsx(W,{variant:w(l)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(C+1),...o.slice(0,C)];T(e.find(e=>!w(e))??e[0])},children:A.nextSide})]})})]})},ur=e=>q.jsx(lr,{puzzle:nr,getWords:()=>A.pyramid,...e}),dr=te(.2),ei=te(.16),ti=3.35,ni={sides:ct,colours:j,numOfColour:5,getSpots:a,getPlace:st,getSide:v,findProblem:h,putTogether:i,turnSide:f,signSize:.75,net:{box:`-0.2 -0.2 ${4*ti+.05} ${3*ti+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ti)])),draw:()=>dr},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ei}},ri=e=>q.jsx(lr,{puzzle:ni,getWords:()=>({sideTitle:A.sideTitle,...A.skewb}),...e}),ii=G.div`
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
  ${y} {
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
`,ai=G.div`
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
  ${y} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,oi=`#1b1f26`,si=1.95,ci={U:0,D:2*si},li=({drawing:{body:e,stickers:t}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:e,fill:oi,stroke:oi,strokeWidth:.08}),t.map(({letter:e,points:t,middle:n},r)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:t,fill:m[I(e)]}),q.jsx(B,{letter:I(e),x:n[0],y:n[1],size:r===0?.55:.3})]},e))]}),ui=e=>[...M(e)].map(e=>A.colours[I(e)]).join(A.comma),di=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let a=t.findIndex(t=>t.layer===e),o=t.filter(t=>t.layer===e),s=o.reduce((e,{code:t})=>e+(K(t)?2:1),0),[c,l]=ae(e);return q.jsxs(`g`,{transform:`translate(${ci[e]} 0)`,children:[Array.from({length:12-s},(t,r)=>{let i=s+r,{body:a}=V({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),o.map((e,t)=>{let n=V(e),o=a+t;return q.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":A.sticker(o+1,ui(e.code)),"aria-pressed":r===o,onClick:()=>i(o),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(o))},children:q.jsx(li,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:V(t[r]).body}),q.jsx(`line`,{x1:c[0],y1:c[1],x2:l[0],y2:l[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},ea={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},ta=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":ui(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:ea[t],"aria-hidden":!0,children:q.jsx(li,{drawing:V({name:M(e),layer:t,start:K(e)?-.5:0})})})}),na=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:de(e).map(({letter:e,from:t,to:n},r)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:m[I(e)],stroke:oi,strokeWidth:.02},r))}),ra=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),ia=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let i=A.square1,{placed:a,next:o}=ot(e),s=ne(e),[c,l]=J.useState(a.length>0),[u,d]=J.useState(null),[f,p]=J.useState(null),[m,h]=J.useState(!1),g=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),d(null),p(null)},_=n=>{if(p(null),u===null||u===n){d(u===n?null:n);return}let[r,i]=[u,n].map(e=>a[e].code);K(r)===K(i)?(t(ra(e,u,n)),d(null)):d(n)},v=e=>u===null?!o||!se(e,o):K(e)!==K(a[u].code),y=e=>{v(e)?p(u===null?`overCut`:`otherSize`):g(u??a.length,e)},b=()=>{let t=e.findLastIndex(Boolean);g(t,null)},x=()=>{window.confirm(i.confirmClear)&&(n(),d(null),p(null),l(!1))},S=async()=>{h(!0),await new Promise(e=>setTimeout(e,50));try{await r()}catch(e){console.error(`Failed to solve this Square-1:`,e),p(`failed`)}h(!1)},C=c?u===null?o?o.layer===`U`?`upper`:`lower`:s?`compare`:`middle`:o?`correct`:`swap`:`hold`,w=(u===null?o:a[u])?.layer??`U`,T=c&&!!o;return q.jsxs(q.Fragment,{children:[c&&q.jsx(ii,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*si} ${2*si}`,role:`group`,"aria-label":i.layers,children:[...`UD`].map(e=>q.jsx(di,{layer:e,placed:a,next:c&&u===null?o:null,chosen:u,onChoose:_},e))})}),q.jsxs(tn,{"data-wrong":!!f,"aria-live":`polite`,children:[q.jsx(L,{variant:`subtitle1`,component:`h2`,children:f?A.problems.title:i.steps[C].title}),q.jsx(dt,{children:q.jsx(ut,{children:f?i.problems[f]??A.problems[f]:i.steps[C].text})})]}),T&&q.jsx(ai,{dir:`ltr`,role:`group`,"aria-label":i.pieces,children:et.flat().map(t=>q.jsx(ta,{code:t,layer:w,isUsed:e.includes(t),isBlocked:v(t),onChoose:y},t))}),c&&!T&&q.jsx(ai,{"data-count":`2`,role:`group`,"aria-label":i.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[oe]===t,onClick:()=>g(oe,t),children:[q.jsx(na,{isTurned:t===`turned`}),i.middle[t]]},t))}),!c&&q.jsx(ai,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(na,{isTurned:e}),e?i.orLikeThis:i.likeThis]},e))}),q.jsx(tr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(W,{onClick:x,children:A.clear}),a.length>0&&q.jsx(W,{onClick:b,children:i.undo}),!c&&q.jsx(W,{variant:`contained`,onClick:()=>l(!0),children:i.ready}),s&&q.jsx(W,{variant:`contained`,disabled:m,onClick:S,children:m?A.solving:A.solve})]})})]})},aa=.76,oa=100*aa,sa=G.div`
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

  ${y} {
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
`,ca=G.div`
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

  ${y} {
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
`,la=G.div`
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
    grid-template: ${12}% ${oa}% ${12}% / ${12}% ${oa}% ${12}%;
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
`,ua=G.div`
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
`,da=G.div`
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
`,eo=({side:e,children:t})=>{let{top:n,...r}=e?re(e):{};return q.jsxs(da,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:d(n),children:A.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:d(t)},e))]})},to=[0,1,2,3],no=e=>{let t=e.length/k.length;return k.map((n,r)=>e.slice(r*t,(r+1)*t))},ro=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ro(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},io=e=>to.map(t=>ro(e,t)),ao=(e,t)=>no(e).flatMap((e,n)=>k[n]===t?ro(e):e),oo=k.reduce(e=>e.flatMap(e=>to.map(t=>[...e,t])),[[]]),so=e=>e.every(e=>e===0)?0:new Set(e).size,co=e=>e>3?10:4,lo=(e,t)=>{if(!k.every(n=>U(t,n).every(t=>e[t])))return null;let n=no(e).map(io),r=e=>H(e.all,t)===null,i=oo.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:it(r,t),numHolds:so(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>co(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=k.filter(n=>U(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},uo={F:[108,196,32],B:[54,158,212]},es=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},ts=.04,ns=.004,X=e=>{let t=e.map(es),n=ts*Math.max(...t,ns),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},rs=e=>Math.log(e.map(es).reduce((e,t)=>e+t,0)/3+ts),is=e=>Object.fromEntries(T.map(t=>[t,X(e[t])])),as=is(Y),os=[{...Y,...uo},{...Y,F:uo.F},{...Y,B:uo.B}].map(is),ss=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},cs=e=>e.reduce((e,t)=>e+t,0),Z=e=>cs(e)/e.length,ls=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),us=(e,t)=>e.map((e,n)=>e-t[n]),ds=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=us(e,t);return n*n+r*r},ec=(e,t)=>e.filter(e=>at(Number(e),t)),tc=.15,nc=(e,t,n)=>{if(!N(n))return()=>0;let r=R(t,n),i=rt(n,r);if(!e[i])return()=>0;let a=rs(e[t])-rs(e[i]);return e=>{let t=rs(Y[e])-rs(Y[r]);return tc*(a-t)**2}},rc=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return T.reduce((e,t)=>r(t)<r(e)?t:e)},ic=(e,t)=>e.length===T.length*ue(t),ac=(e,t=as)=>Object.fromEntries(T.map(n=>[n,ds(t[n],e)])),oc=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),sc=.6,cc=3,lc=(e,t,n)=>{let r=Object.keys(e);if(ic(r,n))return ac(us(ls(Object.values(e),Z),ls(Object.values(as),Z)));let i=ec(r,n),a=a=>cs(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?cc*o(R(r,n)):Math.min(...T.map(o))})),o=(e,t)=>oc.map(t=>ac(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(as,0).concat(os.flatMap(e=>o(e,sc))).reduce((e,t)=>t.cost<e.cost?t:e).known},uc=(e,t,n)=>{let r=Object.keys(e),i=ec(r,n),a=(r,a)=>i.includes(r)&&R(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(T.map(e=>[e,ue(n)])),s={};for(let e of i)s[e]=R(e,n),o[s[e]]--;r.flatMap(e=>T.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of T)for(let t of T){if(e===t)continue;let n=[c(e,t),c(t,e)],r=T.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},dc=4,el=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,nc(e,n,t)])),a=lc(n,i,t),o=ic(r,t),s={};for(let e=0;e<(o?dc:1);e++)s=o?uc(n,a,t):Object.fromEntries(r.map(e=>[e,rc(n[e],a,i[e])])),a=Object.fromEntries(T.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ls(t.map(e=>n[e]),ss)]:[e,a[e]]}));for(let e of ec(r,t))s[e]=R(e,t);return s},tl=`URL`,nl=(e,t)=>{let n=X(e),[r]=os;if(rc(n,r)===t)return!1;let i=rc(n,as);return i===t||tl.includes(i)&&tl.includes(t)?!1:![i,t].includes(`D`)},rl=20,il=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<rl},al=.15,ol=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>io(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<al))},sl=.4,cl=.25,ll=.5,ul=.6,dl=[.05,.2],eu=[.85,1],tu=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>cs(e)-cs(t))},nu=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},ru=200,iu=245,au=e=>{let t=nu(e,dl),n=nu(e,eu),r=n.map((e,n)=>e>iu?1:es(e)-es(t[n]));return Math.max(...n)>ru&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ou=(e,t,n,r)=>{let i=i=>tu(e,t,n,r,i);return au(i(ll))?nu(i(ul),dl):nu(i(sl),[cl,.75])},su=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(U(t,n).map((n,i)=>[n,ou(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:cu,save:lu,subscribe:uu}=_(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),du=()=>cu().hand,ed=()=>lu({hand:du()===`left`?`right`:`left`}),td=uu,nd=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,rd=[`NotAllowedError`,`SecurityError`],id=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(rd.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ad=e=>32*Math.max(3,e),od=250,sd=[1,2],cd=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=aa*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ld=(e,t,n,r)=>{if(t.length>0&&il(e,t.at(-1)))return`sameSide`;let i=rt(n,r);return i===null?ol(e,t)?`shownSide`:null:nl(e[i],r)?`otherSide`:null},ud=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=J.useRef(null),s=J.useRef(null),{state:c,isBack:l}=id(a),f=J.useSyncExternalStore(td,du),[m,h]=J.useState(null),g=m??(l?2:1),[_,v]=J.useState([]),[y,b]=J.useState({}),[x,S]=J.useState(null),C=e[_.length],w=C?U(t,C):[];J.useEffect(()=>{if(c!==`on`||!C)return;let e=setInterval(()=>{let e=cd(a.current,s.current,g);if(!e)return;let n=su(e,t,C);b(el(Object.assign({},..._,n),t)),ld(n,_,t,C)||S(null)},od);return()=>clearInterval(e)},[c,t,C,_,g]);let ee=()=>{let i=cd(a.current,s.current,g);if(!i)return;let o=su(i,t,C),c=ld(o,_,t,C);if(!x&&c){S(c);return}S(null);let l=[..._,o];n(el(Object.assign({},...l),t)),l.length===e.length?r():v(l)},T=()=>{S(null),v(_.slice(0,-1))},E=c===`on`,D=A.howToHold[N(t)?`normal`:`mini`][C];return q.jsxs(sa,{children:[q.jsxs(`header`,{children:[q.jsx(L,{variant:`h6`,component:`h2`,children:A.sideTitle(_.length+1,A.sides[C])}),q.jsxs(`div`,{children:[E&&q.jsx(p,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":A.camera.zoom,onChange:(e,t)=>t&&h(t),children:sd.map(e=>q.jsx(o,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(le,{"aria-label":A.camera.close,onClick:i,children:q.jsx(u,{})})]})]}),q.jsx(dt,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:q.jsx(ut,{children:E?x===`sameSide`?`${A.camera.sameSide} ${D}`:x===`shownSide`?A.camera.shownSide:x?A.camera.otherSide(A.holdColours[C]):D:A.camera[c]})}),q.jsxs(la,{children:[q.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${g})`}}),q.jsx(`canvas`,{ref:s,width:ad(t),height:ad(t),hidden:!0}),E&&q.jsx(eo,{side:N(t)?C:null,children:q.jsx(ua,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>q.jsx(`span`,{children:y[e]&&q.jsx(`i`,{style:d(y[e])})},e))})})]}),q.jsxs(ca,{"data-hand":f,dir:`ltr`,children:[q.jsx(W,{variant:`contained`,size:`large`,startIcon:q.jsx(ir,{}),disabled:!E,onClick:ee,children:x?A.camera.takeAnyway:A.camera.take}),q.jsx(le,{"aria-label":A.camera.otherHand,title:A.camera.otherHand,onClick:ed,children:q.jsx(or,{})}),q.jsx(W,{disabled:_.length===0,onClick:T,children:A.camera.previous})]}),q.jsxs(L,{variant:`body2`,color:`text.secondary`,children:[N(t)&&A.camera.edges,!N(t)&&_.length>0&&A.camera.anyOrder,` `,_.length===0&&`${A.camera.fit} ${A.camera.private}`,q.jsx(`span`,{children:A.camera.shiny})]})]})},dd=({isOpen:e,...t})=>q.jsx(E,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(ud,{...t})}),ef=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],tf=(e,t,n)=>n===0?e:tf(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),nf=e=>ef.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:tf(U(e,t),e,r)}))),rf=k.indexOf(`F`),af=[...`RUDLB`].map(e=>k.indexOf(e)),of=3,sf=(e,t,n)=>{let r=[],i=e[rf][0].map(()=>null),a=k.map(()=>i);a[rf]=e[rf][0];let o=(s,c,l,u)=>{if(s===af.length){let e=a.flat();r.push({stickers:e,numWrong:it(e,t),numMoved:u,numHolds:so(l)});return}let d=af[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,F(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,af,[0],0),r},cf=(e,t)=>{let n=no(e).map(io),r=t>2?of:0;for(let e=0;e<=r;e++){let[r]=sf(n,t,e).filter(({numWrong:e})=>e<=co(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},lf=(e,t)=>{let n=lo(e,t),r=k.every(n=>U(t,n).every(t=>e[t]));if(N(t)||!r)return n;let i=n?.stickers??e;if(!H(i,t))return n;let a=cf(e,t);return a&&(a.numWrong<it(i,t)||!H(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},uf=(e,t,n,r)=>{let i=nf(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=lo(s,r);return c&&!H(c.stickers,r)?c.stickers:s},df=G.div`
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

  ${y} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,ep=.87,tp=.42,np=[0,1],rp={top:{start:[0,-2*tp],row:[ep,tp],column:[-.87,tp]},before:{start:[-.87,-.42],row:[ep,tp],column:np},next:{start:[0,0],row:[ep,-.42],column:np}},ip=`#16181c`,ap=.09,op=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),sp=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=op(rp[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:ip,stroke:ip}),e.map((e,t)=>{let[i,o]=[ap,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=d(n[e]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),q.jsx(B,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:o,cy:s,r:.17}),q.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},cp=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(df,{dir:`ltr`,children:nf(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:N(t)?d(o):null,children:N(t)?A.onTop[o]:A.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":A.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:q.jsx(sp,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],lp={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},up=(e,t,n)=>U(t,n).every(t=>e[t]),dp=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>q.jsx(un,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":A.allSides,children:$.map(a=>{let[o,s]=lp[a],c=3/t;return q.jsxs(`g`,{role:`button`,"aria-label":A.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[U(t,a).map((n,i)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:d(e[n]).background}),q.jsx(B,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),q.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),em=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?A.problems.tooMany(A.colours[t],n,r):A.problems[e],tm=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,a]=J.useState($[0]),[o,s]=J.useState(null),[l,u]=J.useState(null),[d,f]=J.useState(!1),[p,m]=J.useState(!1),[h,g]=J.useState(!1),[_,v]=J.useState(!1),[y,x]=J.useState(!1),[S,w]=J.useState([]),[T,E]=J.useState(!1),[D,O]=J.useState(null),k=N(n),te=U(n,i),ne=o??te.find(e=>!t[e])??null,re=l?.spots??[],j=d?l:null,M=$.every(e=>up(t,n,e)),ie=$.indexOf(i),P=e=>{a(e),s(null),f(!1),v(!1),x(!1),w([]),E(!1),O(null)},F=()=>{P($[0]),u(null),v(!0)},ae=e=>{c(e.stickers),F(),w($.filter(t=>e.sides.includes(t))),E(!!e.isMoved)},oe=()=>{F(),O({numbers:{}})},se=e=>{let[r]=Object.keys(D.numbers);r?r===e?O({numbers:{}}):(c(uf(t,r,e,n)),O({numbers:{[e]:1,[r]:2},isDone:!0})):O({numbers:{[e]:1}})},I=D!==null&&!D.isDone,z=D?.numbers??{},B=I?se:P;return q.jsxs(q.Fragment,{children:[nd()&&q.jsxs(on,{children:[q.jsx(W,{variant:`outlined`,startIcon:q.jsx(ir,{}),onClick:()=>g(!0),children:A.camera.open}),q.jsx(dd,{isOpen:h,order:$,cubeSize:n,onSee:e=>{c(e),u(null)},onDone:()=>{g(!1);let e=lf(b().stickers[n],n);e?ae(e):(F(),x(!0))},onClose:()=>g(!1)})]}),q.jsx(dp,{stickers:t,cubeSize:n,sides:_?Object.keys(z):[i],wrongSpots:re,onSelect:B}),q.jsxs(tn,{"data-wrong":!!j,"aria-live":`polite`,children:[q.jsx(L,{variant:`subtitle1`,component:`h2`,children:j?A.problems.title:D?A.swap.title:T?A.moved.title:S.length>0?A.turned.title:y?A.camera.doneTitle:_?A.compare.title:A.sideTitle(ie+1,A.sides[i])}),q.jsx(dt,{children:q.jsx(ut,{children:(()=>{if(j)return em(j);if(D?.isDone)return A.swap.done;if(D)return Object.keys(z).length>0?A.swap.second:A.swap.first;if(T)return`${A.moved.text} ${A.compare.text}`;if(S.length>0){let e=k?A.holdColours:A.sides,t=S.map(t=>e[t]).join(A.comma);return`${A.turned[k?`normal`:`mini`](t)} ${A.compare.text}`}return y?`${A.compare.text} ${A.camera.done}`:_?A.compare.text:A.howToHold[k?`normal`:`mini`][i]})()})})]}),_?q.jsx(cp,{stickers:t,cubeSize:n,numbers:z,hasSwapped:D?.isDone,onSelect:B}):q.jsxs(q.Fragment,{children:[q.jsxs(sn,{children:[q.jsx(eo,{side:k?i:null,children:q.jsx(er,{stickers:t,cubeSize:n,side:i,spots:te,spot:ne,wrongSpots:re,onChoose:s})}),q.jsxs(W,{disabled:!up(t,n,i),onClick:()=>{c(ao(t,i)),s(null),u(null)},children:[q.jsx(ar,{}),A.turnSide]})]}),q.jsx(ln,{getNumLeft:r=>ue(n)-e(t,r),onPaint:e=>{ne!==null&&(tt(ne,e),s(null),u(null))}})]}),q.jsx(tr,{children:q.jsxs(ee,{"data-spread":`true`,children:[q.jsx(W,{onClick:()=>{window.confirm(A.confirmClear)&&(C(),u(null),P($[0]))},children:A.clear}),M&&!_&&q.jsx(W,{onClick:F,children:A.compare.button}),M&&_&&!k&&q.jsx(W,{onClick:I?F:oe,children:I?A.swap.cancel:A.swap.button}),M?q.jsx(W,{variant:`contained`,disabled:p,onClick:async()=>{let e=H(t,n),i=e&&lf(t,n);if(i&&!H(i.stickers,n))ae(i);else if(u(e),e)e.spots.length>0&&P(R(e.spots[0],n)),f(!0);else{m(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),f(!0)}m(!1)}},children:p?A.solving:A.solve}):q.jsx(W,{variant:up(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(ie+1),...$.slice(0,ie)];P(e.find(e=>!up(t,n,e))??e[0])},children:A.nextSide})]})})]})},nm={[S]:ur,[g]:ri,[nt]:ia},rm=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:i}=J.useSyncExternalStore(D,b);J.useEffect(()=>{r===5?cn():nm[r]||w()},[r]);let a=async()=>{l(await s(i[r],r)),n(r)},o=nm[r],{title:u}=ie.screens[o?`own${r}`:`own`];return q.jsxs(O,{children:[q.jsx(en,{title:u,onBack:e}),q.jsxs(nn,{children:[q.jsx(rr,{children:q.jsx(ce,{sizes:lt,value:r,onChange:t})}),o?q.jsx(o,{stickers:i[r],onChange:c,onClear:C,onSolve:a}):q.jsx(tm,{stickers:i[r],cubeSize:r,onSolve:a},r)]})]})};export{rm as default};