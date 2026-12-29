import{$t as e,$u as t,Ar as n,Br as r,Cr as i,Ds as a,E as o,Er as s,Fr as c,Gr as l,Hr as u,Hs as d,Ir as f,J as p,Kr as m,Ml as h,Or as g,Pr as _,Rl as v,Rr as y,Ru as b,Sr as x,Tr as S,Ts as C,Tu as w,Ui as T,Ul as E,Ur as D,Vl as O,Wr as k,Yi as A,Zu as j,_ as M,_i as N,_l as ee,_r as te,aa as ne,ar as re,bi as P,br as F,bs as ie,bt as I,ci as L,da as R,di as ae,dr as oe,f as se,fa as ce,fr as z,gi as B,h as V,hi as le,hr as H,ia as ue,ic as de,ir as et,jr as tt,li as nt,m as U,ma as rt,mi as it,mr as W,nt as at,or as ot,p as st,pa as ct,pr as lt,rn as G,rr as ut,sr as dt,td as en,tt as tn,ui as nn,ul as rn,ur as an,vc as on,vi as sn,vl as cn,vr as ln,wr as un,xr as dn,xu as er,yi as tr,yr as nr,zr as rr,zu as K}from"./index-wot15IOZ.js";import{n as ir,r as ar}from"./LessonText-BvgrjS2c.js";import{t as or}from"./TopBar-C_8cjDQq.js";import{a as sr,c as cr,d as lr,f as ur,h as dr,i as ei,l as ti,m as ni,n as ri,o as ii,p as ai,r as oi,s as si,t as ci,u as li}from"./pyramidSides-2RUPEOg_.js";var q=b(),ui=w([q.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),q.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),di=w(q.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ea=w(q.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),J=en(t(),1),ta=(e=1)=>({"--line-scale":e}),na=({puzzle:t,names:n,stickers:r,side:i,wrongSpots:a,onSelect:o})=>q.jsx(ai,{dir:`ltr`,style:ta(t.net.scale),children:q.jsx(`svg`,{viewBox:t.net.box,role:`group`,"aria-label":A.allSides,children:t.sides.map(s=>{let c=t.net.draw(s);return q.jsxs(`g`,{"aria-label":n[s],"data-current":s===i,transform:`translate(${t.net.places[s].join()})`,...ni(()=>o(s)),children:[t.getSpots(s).map(n=>{let{points:i,middle:o}=c.stickers[t.getPlace(n)];return q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:i,"data-wrong":a.includes(n),fill:G(r[n]).background}),q.jsx(e,{letter:r[n],x:o[0],y:o[1],size:t.signSize})]},n)}),q.jsx(`polygon`,{"data-frame":!0,points:c.whole})]},s)})})}),ra=({id:e,colour:t,count:n,needed:r},{problems:i},a)=>e===`tooMany`?i.tooMany(a[t],n,r):i[e]??A.problems[e],ia=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:s}=e,c=t(),l=c.sides??A.sides,u={...A.colours,...c.colours},[d,f]=J.useState(o[0]),[p,m]=J.useState(null),[h,g]=J.useState(null),[_,y]=J.useState(!1),[b,x]=J.useState(null),S=p??s(d).find(e=>!n[e])??null,C=h?.spots??[],w=_?h:null,T=!n.includes(null),E=o.indexOf(d),D=e=>s(e).every(e=>n[e]),k=e=>{f(e),m(null),y(!1),x(null)},j=t=>{g(t);let n=t.spots.some(t=>e.getSide(t)===d);t.spots.length>0&&!n&&k(e.getSide(t.spots[0])),y(!0)};return q.jsxs(q.Fragment,{children:[q.jsx(na,{puzzle:e,names:l,stickers:n,side:d,wrongSpots:C,onSelect:k}),q.jsxs(sr,{"data-wrong":!!w,"aria-live":`polite`,children:[q.jsx(O,{variant:`subtitle1`,component:`h2`,children:w?A.problems.title:b?b.isMoved?A.moved.title:A.turned.title:c.sideTitle(E+1,l[d])}),q.jsx(ar,{children:q.jsx(ir,{children:(()=>{if(w)return ra(w,c,u);if(b){let e=b.sides.map(e=>l[e]);return`${b.isMoved?A.moved.text:A.turned.mini(e.join(A.comma))} ${c.solveNow}`}return c.howToHold[d]})()})})]}),q.jsxs(ur,{children:[q.jsx(lr,{puzzle:e,sideNames:l,colourNames:u,stickers:n,side:d,chosenSpot:S,wrongSpots:C,onChoose:m}),e.turnSide&&q.jsxs(v,{disabled:!D(d),onClick:()=>{r(e.turnSide(n,d)),m(null),g(null),x(null)},children:[q.jsx(di,{}),A.turnSide]})]}),q.jsx(ri,{colours:e.colours,names:u,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:t=>{S===null||e.isFixed?.(S)||(r(n.map((e,n)=>n===S?t:e)),m(null),g(null),x(null))}}),q.jsx(si,{children:q.jsxs(tn,{"data-spread":`true`,children:[q.jsx(v,{onClick:()=>{window.confirm(c.confirmClear)&&(i(),g(null),k(o[0]))},children:A.clear}),T?q.jsx(v,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),k(o[0]),g(null),x(i)):t?j(t):(g(null),a())},children:A.solve}):q.jsx(v,{variant:D(d)?`contained`:`outlined`,onClick:()=>{let t=w?null:e.findEarly?.(n);if(t){j(t);return}let r=[...o.slice(E+1),...o.slice(0,E)];k(r.find(e=>!D(e))??r[0])},children:A.nextSide})]})})]})},aa=e=>q.jsx(ia,{puzzle:ci,getWords:()=>A.pyramid,...e}),oa=M(.2),sa=M(.16),ca=3.35,la={sides:rr,colours:y,numOfColour:5,getSpots:k,getPlace:u,getSide:D,findProblem:r,putTogether:l,turnSide:m,signSize:.75,net:{box:`-0.2 -0.2 ${4*ca+.05} ${3*ca+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ca)])),draw:()=>oa},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>sa}},ua=e=>q.jsx(ia,{puzzle:la,getWords:()=>({sideTitle:A.sideTitle,...A.skewb}),...e}),da=e=>Object.fromEntries(nt.map(t=>[t,e(t)])),eo=ct(.08),to=da(e=>N(eo[e])),no=da(e=>N(rt(e,.07))),ro=ce+.12,io={sides:nt,colours:L,numOfColour:11,getSpots:le,getPlace:it,getSide:B,isFixed:sn,findEarly:nn,findProblem:ae,putTogether:()=>null,turnSide:tr,signSize:.26,net:{box:R.join(` `),places:da(e=>eo[e].at),draw:e=>to[e],scale:.4},big:{box:`${-ro} ${-ro} ${2*ro} ${2*ro}`,draw:e=>no[e],scale:.4}},ao=e=>q.jsx(ia,{puzzle:io,getWords:()=>A.megaminx,...e}),oo=K.div`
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
  ${rn} {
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
`,so=K.div`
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
  ${rn} {
    svg {
      height: clamp(3rem, 10vh, 6rem);
    }
  }
  ${p} {
    svg {
      height: clamp(1.75rem, 11vh, 3rem);
    }
  }
`,co=`#1b1f26`,lo=1.95,uo={U:0,D:2*lo},es=({drawing:{body:t,stickers:n}})=>q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:t,fill:co,stroke:co,strokeWidth:.08}),n.map(({letter:t,points:n,middle:r},i)=>q.jsxs(`g`,{children:[q.jsx(`polygon`,{points:n,fill:o[V(t)]}),q.jsx(e,{letter:V(t),x:r[0],y:r[1],size:i===0?.55:.3})]},t))]}),ts=e=>[...C(e)].map(e=>A.colours[V(e)]).join(A.comma),ns=({layer:e,placed:t,next:n,chosen:r,onChoose:i})=>{let o=t.findIndex(t=>t.layer===e),s=t.filter(t=>t.layer===e),c=s.reduce((e,{code:t})=>e+(a(t)?2:1),0),[l,u]=se(e);return q.jsxs(`g`,{transform:`translate(${uo[e]} 0)`,children:[Array.from({length:12-c},(t,r)=>{let i=c+r,{body:a}=U({name:`UF`,layer:e,start:i}),o=n?.layer===e&&n.start===i;return q.jsx(`polygon`,{points:a,[o?`data-next`:`data-empty`]:!0},i)}),s.map((e,t)=>{let n=U(e),a=o+t;return q.jsx(`g`,{"aria-label":A.sticker(a+1,ts(e.code)),"aria-pressed":r===a,...ni(()=>i(a)),children:q.jsx(es,{drawing:n})},e.code)}),t[r]?.layer===e&&q.jsx(`polygon`,{"data-rim":!0,points:U(t[r]).body}),q.jsx(`line`,{x1:l[0],y1:l[1],x2:u[0],y2:u[1],stroke:`var(--cut, #00b8d4)`,strokeWidth:.07,strokeDasharray:`0.17 0.12`})]})},rs={U:`-1.05 -0.1 2.1 2`,D:`-1.05 -1.9 2.1 2`},is=({code:e,layer:t,isUsed:n,isBlocked:r,onChoose:i})=>q.jsx(`button`,{type:`button`,"aria-label":ts(e),"aria-disabled":r,disabled:n,onClick:()=>i(e),children:q.jsx(`svg`,{viewBox:rs[t],"aria-hidden":!0,children:q.jsx(es,{drawing:U({name:C(e),layer:t,start:a(e)?-.5:0})})})}),as=({isTurned:e})=>q.jsx(`svg`,{viewBox:`-0.03 -0.05 1.06 0.4`,"aria-hidden":!0,children:st(e).map(({letter:e,from:t,to:n},r)=>q.jsx(`rect`,{x:t+.01,y:0,width:n-t-.02,height:.3,rx:.03,fill:o[V(e)],stroke:co,strokeWidth:.02},r))}),os=(e,t,n)=>e.map((r,i)=>i===t?e[n]:i===n?e[t]:r),ss=({stickers:e,onChange:t,onClear:r,onSolve:i})=>{let o=A.square1,{placed:s,next:l}=f(e),u=c(e),[d,p]=J.useState(s.length>0),[m,h]=J.useState(null),[g,y]=J.useState(null),[b,x]=J.useState(!1),S=(n,r)=>{t(e.map((e,t)=>t===n?r:e)),h(null),y(null)},C=n=>{if(y(null),m===null||m===n){h(m===n?null:n);return}let[r,i]=[m,n].map(e=>s[e].code);a(r)===a(i)?(t(os(e,m,n)),h(null)):h(n)},w=e=>m===null?!l||!_(e,l):a(e)!==a(s[m].code),T=e=>{w(e)?y(m===null?`overCut`:`otherSize`):S(m??s.length,e)},E=()=>{let t=e.findLastIndex(Boolean);S(t,null)},D=()=>{window.confirm(o.confirmClear)&&(r(),h(null),y(null),p(!1))},k=async()=>{x(!0),await new Promise(e=>setTimeout(e,50));try{await i()}catch(e){console.error(`Failed to solve this Square-1:`,e),y(`failed`)}x(!1)},j=d?m===null?l?l.layer===`U`?`upper`:`lower`:u?`compare`:`middle`:l?`correct`:`swap`:`hold`,M=(m===null?l:s[m])?.layer??`U`,N=d&&!!l;return q.jsxs(q.Fragment,{children:[d&&q.jsx(oo,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-1.95 -1.95 ${4*lo} ${2*lo}`,role:`group`,"aria-label":o.layers,children:[...`UD`].map(e=>q.jsx(ns,{layer:e,placed:s,next:d&&m===null?l:null,chosen:m,onChoose:C},e))})}),q.jsxs(sr,{"data-wrong":!!g,"aria-live":`polite`,children:[q.jsx(O,{variant:`subtitle1`,component:`h2`,children:g?A.problems.title:o.steps[j].title}),q.jsx(ar,{children:q.jsx(ir,{children:g?o.problems[g]??A.problems[g]:o.steps[j].text})})]}),N&&q.jsx(so,{dir:`ltr`,role:`group`,"aria-label":o.pieces,children:tt.flat().map(t=>q.jsx(is,{code:t,layer:M,isUsed:e.includes(t),isBlocked:w(t),onChoose:T},t))}),d&&!N&&q.jsx(so,{"data-count":`2`,role:`group`,"aria-label":o.middleLayer,children:[`straight`,`turned`].map(t=>q.jsxs(`button`,{type:`button`,"aria-pressed":e[n]===t,onClick:()=>S(n,t),children:[q.jsx(as,{isTurned:t===`turned`}),o.middle[t]]},t))}),!d&&q.jsx(so,{"data-count":`2`,children:[!1,!0].map(e=>q.jsxs(`div`,{children:[q.jsx(as,{isTurned:e}),e?o.orLikeThis:o.likeThis]},e))}),q.jsx(si,{children:q.jsxs(tn,{"data-spread":`true`,children:[q.jsx(v,{onClick:D,children:A.clear}),s.length>0&&q.jsx(v,{onClick:E,children:o.undo}),!d&&q.jsx(v,{variant:`contained`,onClick:()=>p(!0),children:o.ready}),u&&q.jsx(v,{variant:`contained`,disabled:b,onClick:k,children:b?A.solving:A.solve})]})})]})},cs=.76,ls=100*cs,us=K.div`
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
`,ds=K.div`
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
`,ec=K.div`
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
`,tc=K.div`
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
`,nc=K.div`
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
`,rc=({side:e,children:t})=>{let{top:n,...r}=e?i(e):{};return q.jsxs(nc,{dir:`ltr`,children:[t,e&&q.jsx(`b`,{"data-at":`top`,dir:`auto`,style:G(n),children:A.onTop[n]}),Object.entries(r).map(([e,t])=>q.jsx(`i`,{"data-at":e,style:G(t)},e))]})},ic=[0,1,2,3],ac=e=>{let t=e.length/H.length;return H.map((n,r)=>e.slice(r*t,(r+1)*t))},oc=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return oc(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sc=e=>ic.map(t=>oc(e,t)),cc=(e,t)=>ac(e).flatMap((e,n)=>H[n]===t?oc(e):e),lc=H.reduce(e=>e.flatMap(e=>ic.map(t=>[...e,t])),[[]]),uc=e=>e.every(e=>e===0)?0:new Set(e).size,dc=e=>e>3?10:4,el=(e,t)=>{if(!H.every(n=>S(t,n).every(t=>e[t])))return null;let n=ac(e).map(sc),r=e=>F(e.all,t)===null,i=lc.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:nr(r,t),numHolds:uc(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>dc(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=H.filter(n=>S(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tl={F:[108,196,32],B:[54,158,212]},nl=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},rl=.04,il=.004,X=e=>{let t=e.map(nl),n=rl*Math.max(...t,il),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},al=e=>Math.log(e.map(nl).reduce((e,t)=>e+t,0)/3+rl),ol=e=>Object.fromEntries(W.map(t=>[t,X(e[t])])),sl=ol(Y),cl=[{...Y,...tl},{...Y,F:tl.F},{...Y,B:tl.B}].map(ol),ll=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},ul=e=>e.reduce((e,t)=>e+t,0),Z=e=>ul(e)/e.length,dl=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),eu=(e,t)=>e.map((e,n)=>e-t[n]),tu=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=eu(e,t);return n*n+r*r},nu=(e,t)=>e.filter(e=>g(Number(e),t)),ru=.15,iu=(e,t,n)=>{if(!s(n))return()=>0;let r=x(t,n),i=dn(n,r);if(!e[i])return()=>0;let a=al(e[t])-al(e[i]);return e=>{let t=al(Y[e])-al(Y[r]);return ru*(a-t)**2}},au=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return W.reduce((e,t)=>r(t)<r(e)?t:e)},ou=(e,t)=>e.length===W.length*un(t),su=(e,t=sl)=>Object.fromEntries(W.map(n=>[n,tu(t[n],e)])),cu=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),lu=.6,uu=3,du=(e,t,n)=>{let r=Object.keys(e);if(ou(r,n))return su(eu(dl(Object.values(e),Z),dl(Object.values(sl),Z)));let i=nu(r,n),a=a=>ul(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?uu*o(x(r,n)):Math.min(...W.map(o))})),o=(e,t)=>cu.map(t=>su(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(sl,0).concat(cl.flatMap(e=>o(e,lu))).reduce((e,t)=>t.cost<e.cost?t:e).known},ed=(e,t,n)=>{let r=Object.keys(e),i=nu(r,n),a=(r,a)=>i.includes(r)&&x(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(W.map(e=>[e,un(n)])),s={};for(let e of i)s[e]=x(e,n),o[s[e]]--;r.flatMap(e=>W.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of W)for(let t of W){if(e===t)continue;let n=[c(e,t),c(t,e)],r=W.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},td=4,nd=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,iu(e,n,t)])),a=du(n,i,t),o=ou(r,t),s={};for(let e=0;e<(o?td:1);e++)s=o?ed(n,a,t):Object.fromEntries(r.map(e=>[e,au(n[e],a,i[e])])),a=Object.fromEntries(W.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,dl(t.map(e=>n[e]),ll)]:[e,a[e]]}));for(let e of nu(r,t))s[e]=x(e,t);return s},rd=`URL`,id=(e,t)=>{let n=X(e),[r]=cl;if(au(n,r)===t)return!1;let i=au(n,sl);return i===t||rd.includes(i)&&rd.includes(t)?!1:![i,t].includes(`D`)},ad=20,od=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ad},sd=.15,cd=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>sc(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<sd))},ld=.4,ud=.25,dd=.5,ef=.6,tf=[.05,.2],nf=[.85,1],rf=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>ul(e)-ul(t))},af=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},of=200,sf=245,cf=e=>{let t=af(e,tf),n=af(e,nf),r=n.map((e,n)=>e>sf?1:nl(e)-nl(t[n]));return Math.max(...n)>of&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},lf=(e,t,n,r)=>{let i=i=>rf(e,t,n,r,i);return cf(i(dd))?af(i(ef),tf):af(i(ld),[ud,.75])},uf=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(S(t,n).map((n,i)=>[n,lf(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:df,save:ep,subscribe:tp}=j(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),np=()=>df().hand,rp=()=>ep({hand:np()===`left`?`right`:`left`}),ip=tp,ap=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,op=[`NotAllowedError`,`SecurityError`],sp=e=>{let[t,n]=J.useState(`waiting`),[r,i]=J.useState(!1);return J.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(op.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},cp=e=>32*Math.max(3,e),lp=250,up=[1,2],dp=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=cs*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},em=(e,t,n,r)=>{if(t.length>0&&od(e,t.at(-1)))return`sameSide`;let i=dn(n,r);return i===null?cd(e,t)?`shownSide`:null:id(e[i],r)?`otherSide`:null},tm=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=J.useRef(null),o=J.useRef(null),{state:c,isBack:l}=sp(a),u=J.useSyncExternalStore(ip,np),[d,f]=J.useState(null),p=d??(l?2:1),[m,h]=J.useState([]),[g,_]=J.useState({}),[y,b]=J.useState(null),x=e[m.length],C=x?S(t,x):[];J.useEffect(()=>{if(c!==`on`||!x)return;let e=setInterval(()=>{let e=dp(a.current,o.current,p);if(!e)return;let n=uf(e,t,x);_(nd(Object.assign({},...m,n),t)),em(n,m,t,x)||b(null)},lp);return()=>clearInterval(e)},[c,t,x,m,p]);let w=()=>{let i=dp(a.current,o.current,p);if(!i)return;let s=uf(i,t,x),c=em(s,m,t,x);if(!y&&c){b(c);return}b(null);let l=[...m,s];n(nd(Object.assign({},...l),t)),l.length===e.length?r():h(l)},T=()=>{b(null),h(m.slice(0,-1))},D=c===`on`,k=A.howToHold[s(t)?`normal`:`mini`][x];return q.jsxs(us,{children:[q.jsxs(`header`,{children:[q.jsx(O,{variant:`h6`,component:`h2`,children:A.sideTitle(m.length+1,A.sides[x])}),q.jsxs(`div`,{children:[D&&q.jsx(ee,{exclusive:!0,size:`small`,color:`primary`,value:p,"aria-label":A.camera.zoom,onChange:(e,t)=>t&&f(t),children:up.map(e=>q.jsx(cn,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),q.jsx(E,{"aria-label":A.camera.close,onClick:i,children:q.jsx(er,{})})]})]}),q.jsx(ar,{as:`p`,"data-doubtful":!!y,"aria-live":`polite`,children:q.jsx(ir,{children:D?y===`sameSide`?`${A.camera.sameSide} ${k}`:y===`shownSide`?A.camera.shownSide:y?A.camera.otherSide(A.holdColours[x]):k:A.camera[c]})}),q.jsxs(ec,{children:[q.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${p})`}}),q.jsx(`canvas`,{ref:o,width:cp(t),height:cp(t),hidden:!0}),D&&q.jsx(rc,{side:s(t)?x:null,children:q.jsx(tc,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:C.map(e=>q.jsx(`span`,{children:g[e]&&q.jsx(`i`,{style:G(g[e])})},e))})})]}),q.jsxs(ds,{"data-hand":u,dir:`ltr`,children:[q.jsx(v,{variant:`contained`,size:`large`,startIcon:q.jsx(ui,{}),disabled:!D,onClick:w,children:y?A.camera.takeAnyway:A.camera.take}),q.jsx(E,{"aria-label":A.camera.otherHand,title:A.camera.otherHand,onClick:rp,children:q.jsx(ea,{})}),q.jsx(v,{disabled:m.length===0,onClick:T,children:A.camera.previous})]}),q.jsxs(O,{variant:`body2`,color:`text.secondary`,children:[s(t)&&A.camera.edges,!s(t)&&m.length>0&&A.camera.anyOrder,` `,m.length===0&&`${A.camera.fit} ${A.camera.private}`,q.jsx(`span`,{children:A.camera.shiny})]})]})},nm=({isOpen:e,...t})=>q.jsx(h,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:q.jsx(tm,{...t})}),rm=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],im=(e,t,n)=>n===0?e:im(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),am=e=>rm.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:im(S(e,t),e,r)}))),om=H.indexOf(`F`),sm=[...`RUDLB`].map(e=>H.indexOf(e)),cm=3,lm=(e,t,n)=>{let r=[],i=e[om][0].map(()=>null),a=H.map(()=>i);a[om]=e[om][0];let o=(s,c,l,u)=>{if(s===sm.length){let e=a.flat();r.push({stickers:e,numWrong:nr(e,t),numMoved:u,numHolds:uc(l)});return}let d=sm[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,ln(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,sm,[0],0),r},um=(e,t)=>{let n=ac(e).map(sc),r=t>2?cm:0;for(let e=0;e<=r;e++){let[r]=lm(n,t,e).filter(({numWrong:e})=>e<=dc(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},dm=(e,t)=>{let n=el(e,t),r=H.every(n=>S(t,n).every(t=>e[t]));if(s(t)||!r)return n;let i=n?.stickers??e;if(!F(i,t))return n;let a=um(e,t);return a&&(a.numWrong<nr(i,t)||!F(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},eh=(e,t,n,r)=>{let i=am(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=el(s,r);return c&&!F(c.stickers,r)?c.stickers:s},th=K.div`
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
`,nh=.87,rh=.42,ih=[0,1],ah={top:{start:[0,-2*rh],row:[nh,rh],column:[-.87,rh]},before:{start:[-.87,-.42],row:[nh,rh],column:ih},next:{start:[0,0],row:[nh,-.42],column:ih}},oh=`#16181c`,sh=.09,ch=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lh=({spots:t,place:n,stickers:r,cubeSize:i,number:a})=>{let o=ch(ah[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return q.jsxs(q.Fragment,{children:[q.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:oh,stroke:oh}),t.map((t,n)=>{let[a,s]=[sh,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=G(r[t]);return q.jsxs(`g`,{children:[q.jsx(`polygon`,{"data-colour":r[t],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),q.jsx(e,{letter:r[t],x:c,y:u,size:.7/i})]},t)}),a&&q.jsxs(`g`,{"data-number":!0,children:[q.jsx(`circle`,{cx:s,cy:c,r:.17}),q.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},uh=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>q.jsx(th,{dir:`ltr`,children:am(t).map(a=>{let[{face:o}]=a;return q.jsxs(`figure`,{children:[q.jsx(`figcaption`,{dir:`auto`,style:s(t)?G(o):null,children:s(t)?A.onTop[o]:A.sides[o]}),q.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>q.jsx(`g`,{"aria-label":A.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,...ni(()=>i(a)),children:q.jsx(lh,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],dh={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},eg=(e,t,n)=>S(t,n).every(t=>e[t]),tg=({stickers:t,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>q.jsx(ii,{dir:`ltr`,children:q.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":A.allSides,children:$.map(o=>{let[s,c]=dh[o],l=3/n;return q.jsxs(`g`,{"aria-label":A.sides[o],"data-current":r.includes(o),...ni(()=>a(o)),children:[S(n,o).map((r,a)=>q.jsxs(J.Fragment,{children:[q.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:G(t[r]).background}),q.jsx(e,{letter:t[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),q.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ng=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?A.problems.tooMany(A.colours[t],n,r):A.problems[e],rg=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,i]=J.useState($[0]),[a,o]=J.useState(null),[c,l]=J.useState(null),[u,d]=J.useState(!1),[f,p]=J.useState(!1),[m,h]=J.useState(!1),[_,y]=J.useState(!1),[b,C]=J.useState(!1),[w,T]=J.useState([]),[E,D]=J.useState(!1),[k,j]=J.useState(null),M=s(t),N=S(t,r),ee=a??N.find(t=>!e[t])??null,ne=c?.spots??[],P=u?c:null,ie=$.every(n=>eg(e,t,n)),I=$.indexOf(r),L=e=>{i(e),o(null),d(!1),y(!1),C(!1),T([]),D(!1),j(null)},R=()=>{L($[0]),l(null),y(!0)},ae=e=>{z(e.stickers),R(),T($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},se=()=>{R(),j({numbers:{}})},ce=n=>{let[r]=Object.keys(k.numbers);r?r===n?j({numbers:{}}):(z(eh(e,r,n,t)),j({numbers:{[n]:1,[r]:2},isDone:!0})):j({numbers:{[n]:1}})},B=k!==null&&!k.isDone,V=k?.numbers??{},le=B?ce:L;return q.jsxs(q.Fragment,{children:[ap()&&q.jsxs(ei,{children:[q.jsx(v,{variant:`outlined`,startIcon:q.jsx(ui,{}),onClick:()=>{(!e.some((e,n)=>e&&!g(n,t))||window.confirm(A.camera.confirm))&&h(!0)},children:A.camera.open}),q.jsx(nm,{isOpen:m,order:$,cubeSize:t,onSee:e=>{z(e),l(null)},onDone:()=>{h(!1);let e=dm(dt().stickers[t],t);e?ae(e):(R(),C(!0))},onClose:()=>h(!1)})]}),q.jsx(tg,{stickers:e,cubeSize:t,sides:_?Object.keys(V):[r],wrongSpots:ne,onSelect:le}),q.jsxs(sr,{"data-wrong":!!P,"aria-live":`polite`,children:[q.jsx(O,{variant:`subtitle1`,component:`h2`,children:P?A.problems.title:k?A.swap.title:E?A.moved.title:w.length>0?A.turned.title:b?A.camera.doneTitle:_?A.compare.title:A.sideTitle(I+1,A.sides[r])}),q.jsx(ar,{children:q.jsx(ir,{children:(()=>{if(P)return ng(P);if(k?.isDone)return A.swap.done;if(k)return Object.keys(V).length>0?A.swap.second:A.swap.first;if(E)return`${A.moved.text} ${A.compare.text}`;if(w.length>0){let e=M?A.holdColours:A.sides,t=w.map(t=>e[t]).join(A.comma);return`${A.turned[M?`normal`:`mini`](t)} ${A.compare.text}`}return b?`${A.compare.text} ${A.camera.done}`:_?A.compare.text:A.howToHold[M?`normal`:`mini`][r]})()})})]}),_?q.jsx(uh,{stickers:e,cubeSize:t,numbers:V,hasSwapped:k?.isDone,onSelect:le}):q.jsxs(q.Fragment,{children:[q.jsxs(ti,{children:[q.jsx(rc,{side:M?r:null,children:q.jsx(oi,{stickers:e,cubeSize:t,side:r,spots:N,spot:ee,wrongSpots:ne,onChoose:o})}),q.jsxs(v,{disabled:!eg(e,t,r),onClick:()=>{z(cc(e,r)),o(null),l(null)},children:[q.jsx(di,{}),A.turnSide]})]}),q.jsx(ri,{getNumLeft:n=>un(t)-te(e,n),onPaint:e=>{ee!==null&&(oe(ee,e),o(null),l(null))}})]}),q.jsx(si,{children:q.jsxs(tn,{"data-spread":`true`,children:[q.jsx(v,{onClick:()=>{window.confirm(A.confirmClear)&&(re(),l(null),L($[0]))},children:A.clear}),ie&&!_&&q.jsx(v,{onClick:R,children:A.compare.button}),ie&&_&&!M&&q.jsx(v,{onClick:B?R:se,children:B?A.swap.cancel:A.swap.button}),ie?q.jsx(v,{variant:`contained`,disabled:f,onClick:async()=>{let r=F(e,t),i=r&&dm(e,t);if(i&&!F(i.stickers,t))ae(i);else if(l(r),r)r.spots.length>0&&L(x(r.spots[0],t)),d(!0);else{p(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),l({id:`failed`,spots:[]}),d(!0)}p(!1)}},children:f?A.solving:A.solve}):q.jsx(v,{variant:eg(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(I+1),...$.slice(0,I)];L(n.find(n=>!eg(e,t,n))??n[0])},children:A.nextSide})]})})]})},ig={[de]:aa,[d]:ua,[ie]:ss,[on]:ao},ag=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=J.useSyncExternalStore(lt,dt);J.useEffect(()=>{n===5?dr():ig[n]||P()},[n]),J.useEffect(()=>ne(`solver`,ue(n)),[n]);let i=async()=>{an(await ot(r[n],n)),t(n)},a=ig[n],{title:o}=T.screens[a?`own${n}`:`own`];return q.jsxs(at,{children:[q.jsx(or,{title:o,onBack:e}),q.jsxs(cr,{children:[q.jsx(li,{children:q.jsx(I,{sizes:ut,value:n,onChange:et})}),a?q.jsx(a,{stickers:r[n],onChange:z,onClear:re,onSolve:i}):q.jsx(rg,{stickers:r[n],cubeSize:n,onSolve:i},n)]})]})};export{ag as default};