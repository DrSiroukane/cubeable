import{$n as e,An as t,Bi as n,Bn as r,Cr as i,Ct as a,Fa as o,Fi as s,Fs as c,Gn as l,Gr as u,H as d,Hn as f,I as p,J as m,Jn as h,Kn as g,Ln as _,Mn as v,Nn as y,Pa as b,Pn as x,Qn as S,Ri as ee,Rn as C,Sc as w,Sr as T,Tr as E,U as D,Vn as O,Wn as te,Xn as ne,Yn as k,Zn as re,Zr as A,_a as j,_r as M,ar as N,bc as ie,br as P,bt as F,cr as I,dr as L,f as R,gr as z,hi as B,hr as ae,ir as oe,jn as se,ki as V,lr as H,mi as ce,p as U,qn as W,rr as le,si as ue,sr as de,tr as et,ur as tt,vs as nt,wc as rt,xa as it,xr as at,yr as ot,zn as G}from"./index-q2a7ZrGp.js";import{n as st,r as ct}from"./LessonText-CZBIFmoj.js";import{t as lt}from"./TopBar-MX537gPq.js";import{a as ut,c as dt,i as en,l as tn,n as nn,o as rn,r as an,s as on,t as sn,u as cn}from"./SideEditor-BoA4FRKM.js";import{t as ln}from"./drawSkewbSide-CKyjSS_A.js";var K=b(),un=it([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),dn=it(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),er=it(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=rt(w(),1),tr=o.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${ue} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${p} {
    height: 20vh;
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  polygon {
    stroke: var(--line);
    stroke-width: 0.04;
    stroke-linejoin: round;
  }
  polygon[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.16;
  }
  g[data-current="true"] polygon[data-frame] {
    stroke: var(--accent);
  }
  polygon[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.2;
  }
`,nr=o.div`
  grid-area: side;
  align-self: center;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.25rem;

  > div {
    grid-area: 1 / 2;
  }
  > div:only-child {
    grid-column: 1 / -1;
  }
  > button {
    grid-column: 3;
    justify-self: center;
    min-width: 0;
    flex-direction: column;
    font-size: 0.8125rem;
    line-height: 1.25;
  }
`,rr=o.div`
  svg {
    display: block;
    width: min(100%, 36vh, 26rem);
    margin: 0 auto;
    touch-action: manipulation;
  }
  @media (max-height: 700px) {
    svg {
      width: min(100%, 32vh);
    }
  }
  ${ue} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${p} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${ue} {
      width: min(34vw, 50vh, 26rem);
    }
    ${p} {
      width: min(28vw, 46vh);
    }
  }

  polygon {
    stroke-linejoin: round;
  }
  polygon[data-body] {
    fill: #282828;
    stroke: #282828;
    stroke-width: 0.16;
  }
  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  g[role="button"] polygon {
    stroke: var(--line);
    stroke-width: 0.03;
  }
  g[data-empty="true"] polygon {
    stroke: #9aa0a8;
    stroke-width: 0.03;
    stroke-dasharray: 0.08 0.06;
  }
  g[data-wrong="true"] polygon {
    stroke: #ff3df2;
    stroke-width: 0.08;
    stroke-dasharray: none;
  }
  g[aria-pressed="true"] polygon,
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
    stroke-width: 0.07;
    stroke-dasharray: none;
  }
`,ir=({puzzle:e,stickers:t,side:n,wrongSpots:r,onSelect:i})=>K.jsx(tr,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":A.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return K.jsxs(`g`,{role:`button`,"aria-label":A.sides[o],"data-current":o===n,transform:`translate(${e.net.places[o].join()})`,onClick:()=>i(o),children:[e.getSpots(o).map(n=>{let{points:i,middle:o}=s.stickers[e.getPlace(n)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:a(t[n]).background}),K.jsx(F,{letter:t[n],x:o[0],y:o[1],size:e.signSize})]},n)}),K.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ar=({puzzle:e,stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:o})=>{let s=e.big.draw(n);return K.jsx(rr,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":A.sides[n],children:[K.jsx(`polygon`,{"data-body":!0,points:s.whole}),e.getSpots(n).map((n,c)=>{let{points:l,middle:u}=s.stickers[e.getPlace(n)],d=t[n];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":A.sticker(c+1,A.colours[d]??A.noColour),"aria-pressed":n===r,"data-empty":!d,"data-wrong":i.includes(n),onClick:()=>o(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(n))},children:[K.jsx(`polygon`,{points:l,fill:a(d).background}),K.jsx(F,{letter:d,x:u[0],y:u[1],size:e.signSize})]},n)})]})})},or=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(A.colours[t],n,r):i[e]??A.problems[e],sr=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:i,onSolve:a})=>{let{sides:o,getSpots:c}=e,l=t(),[u,f]=q.useState(o[0]),[p,m]=q.useState(null),[h,g]=q.useState(null),[_,v]=q.useState(!1),[y,b]=q.useState(null),x=p??c(u).find(e=>!n[e])??null,S=h?.spots??[],C=_?h:null,w=!n.includes(null),T=o.indexOf(u),E=e=>c(e).every(e=>n[e]),D=e=>{f(e),m(null),v(!1),b(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ir,{puzzle:e,stickers:n,side:u,wrongSpots:S,onSelect:D}),K.jsxs(en,{"data-wrong":!!C,"aria-live":`polite`,children:[K.jsx(ee,{variant:`subtitle1`,component:`h2`,children:C?A.problems.title:y?y.isMoved?A.moved.title:A.turned.title:l.sideTitle(T+1,A.sides[u])}),K.jsx(ct,{children:K.jsx(st,{children:(()=>{if(C)return or(C,l);if(y){let e=y.sides.map(e=>A.sides[e]);return`${y.isMoved?A.moved.text:A.turned.mini(e.join(A.comma))} ${l.solveNow}`}return l.howToHold[u]})()})})]}),K.jsxs(nr,{children:[K.jsx(ar,{puzzle:e,stickers:n,side:u,chosenSpot:x,wrongSpots:S,onChoose:m}),e.turnSide&&K.jsxs(s,{disabled:!E(u),onClick:()=>{r(e.turnSide(n,u)),m(null),g(null),b(null)},children:[K.jsx(dn,{}),A.turnSide]})]}),K.jsx(sn,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{x!==null&&(r(n.map((t,n)=>n===x?e:t)),m(null),g(null),b(null))}}),K.jsx(rn,{children:K.jsxs(d,{"data-spread":`true`,children:[K.jsx(s,{onClick:()=>{window.confirm(l.confirmClear)&&(i(),g(null),D(o[0]))},children:A.clear}),w?K.jsx(s,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),D(o[0]),g(null),b(i)):(g(t),t?(t.spots.length>0&&D(e.getSide(t.spots[0])),v(!0)):a())},children:A.solve}):K.jsx(s,{variant:E(u)?`contained`:`outlined`,onClick:()=>{let e=[...o.slice(T+1),...o.slice(0,T)];D(e.find(e=>!E(e))??e[0])},children:A.nextSide})]})})]})},cr={true:U(!0,.78),false:U(!1,.78)},lr={true:U(!0,.8),false:U(!1,.8)},J=.35,ur={sides:z,colours:ae,numOfColour:9,getSpots:P,getPlace:ot,getSide:at,findProblem:M,putTogether:i,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*R+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,R+J]},draw:e=>cr[T(e)]},big:{box:`-0.15 -0.15 3.3 ${R+.3}`,draw:e=>lr[T(e)]}},dr=e=>K.jsx(sr,{puzzle:ur,getWords:()=>A.pyramid,...e}),ei=ln(.2),ti=ln(.16),ni=3.35,ri={sides:oe,colours:le,numOfColour:5,getSpots:H,getPlace:de,getSide:I,findProblem:N,putTogether:tt,turnSide:L,signSize:.75,net:{box:`-0.2 -0.2 ${4*ni+.05} ${3*ni+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ni)])),draw:()=>ei},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ti}},ii=e=>K.jsx(sr,{puzzle:ri,getWords:()=>({sideTitle:A.sideTitle,...A.skewb}),...e}),ai=.76,oi=100*ai,si=o.div`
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
`,ci=o.div`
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
`,li=o.div`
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
    grid-template: ${12}% ${oi}% ${12}% / ${12}% ${oi}% ${12}%;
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
`,ui=o.div`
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
`,di=o.div`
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
`,ea=({side:e,children:t})=>{let{top:n,...r}=e?ne(e):{};return K.jsxs(di,{dir:`ltr`,children:[t,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:a(n),children:A.onTop[n]}),Object.entries(r).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:a(t)},e))]})},ta=[0,1,2,3],na=e=>{let t=e.length/f.length;return f.map((n,r)=>e.slice(r*t,(r+1)*t))},ra=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ra(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ia=e=>ta.map(t=>ra(e,t)),aa=(e,t)=>na(e).flatMap((e,n)=>f[n]===t?ra(e):e),oa=f.reduce(e=>e.flatMap(e=>ta.map(t=>[...e,t])),[[]]),sa=e=>e.every(e=>e===0)?0:new Set(e).size,ca=e=>e>3?10:4,la=(e,t)=>{if(!f.every(n=>S(t,n).every(t=>e[t])))return null;let n=na(e).map(ia),r=e=>W(e.all,t)===null,i=oa.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:g(r,t),numHolds:sa(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ca(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=f.filter(n=>S(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ua={F:[108,196,32],B:[54,158,212]},da=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},eo=.04,to=.004,X=e=>{let t=e.map(da),n=eo*Math.max(...t,to),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},no=e=>Math.log(e.map(da).reduce((e,t)=>e+t,0)/3+eo),ro=e=>Object.fromEntries(O.map(t=>[t,X(e[t])])),io=ro(Y),ao=[{...Y,...ua},{...Y,F:ua.F},{...Y,B:ua.B}].map(ro),oo=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},so=e=>e.reduce((e,t)=>e+t,0),Z=e=>so(e)/e.length,co=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),lo=(e,t)=>e.map((e,n)=>e-t[n]),uo=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=lo(e,t);return n*n+r*r},es=(e,t)=>e.filter(e=>et(Number(e),t)),ts=.15,ns=(t,n,r)=>{if(!e(r))return()=>0;let i=k(n,r),a=h(r,i);if(!t[a])return()=>0;let o=no(t[n])-no(t[a]);return e=>{let t=no(Y[e])-no(Y[i]);return ts*(o-t)**2}},rs=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return O.reduce((e,t)=>r(t)<r(e)?t:e)},is=(e,t)=>e.length===O.length*re(t),as=(e,t=io)=>Object.fromEntries(O.map(n=>[n,uo(t[n],e)])),os=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ss=.6,cs=3,ls=(e,t,n)=>{let r=Object.keys(e);if(is(r,n))return as(lo(co(Object.values(e),Z),co(Object.values(io),Z)));let i=es(r,n),a=a=>so(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?cs*o(k(r,n)):Math.min(...O.map(o))})),o=(e,t)=>os.map(t=>as(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(io,0).concat(ao.flatMap(e=>o(e,ss))).reduce((e,t)=>t.cost<e.cost?t:e).known},us=(e,t,n)=>{let r=Object.keys(e),i=es(r,n),a=(r,a)=>i.includes(r)&&k(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(O.map(e=>[e,re(n)])),s={};for(let e of i)s[e]=k(e,n),o[s[e]]--;r.flatMap(e=>O.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of O)for(let t of O){if(e===t)continue;let n=[c(e,t),c(t,e)],r=O.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},ds=4,ec=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,ns(e,n,t)])),a=ls(n,i,t),o=is(r,t),s={};for(let e=0;e<(o?ds:1);e++)s=o?us(n,a,t):Object.fromEntries(r.map(e=>[e,rs(n[e],a,i[e])])),a=Object.fromEntries(O.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,co(t.map(e=>n[e]),oo)]:[e,a[e]]}));for(let e of es(r,t))s[e]=k(e,t);return s},tc=`URL`,nc=(e,t)=>{let n=X(e),[r]=ao;if(rs(n,r)===t)return!1;let i=rs(n,io);return i===t||tc.includes(i)&&tc.includes(t)?!1:![i,t].includes(`D`)},rc=20,ic=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<rc},ac=.15,oc=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ia(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ac))},sc=.4,cc=.25,lc=.5,uc=.6,dc=[.05,.2],el=[.85,1],tl=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>so(e)-so(t))},nl=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},rl=200,il=245,al=e=>{let t=nl(e,dc),n=nl(e,el),r=n.map((e,n)=>e>il?1:da(e)-da(t[n]));return Math.max(...n)>rl&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ol=(e,t,n,r)=>{let i=i=>tl(e,t,n,r,i);return al(i(lc))?nl(i(uc),dc):nl(i(sc),[cc,.75])},sl=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(S(t,n).map((n,i)=>[n,ol(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:cl,save:ll,subscribe:ul}=ie(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),dl=()=>cl().hand,eu=()=>ll({hand:dl()===`left`?`right`:`left`}),tu=ul,nu=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ru=[`NotAllowedError`,`SecurityError`],iu=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ru.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},au=e=>32*Math.max(3,e),ou=250,su=[1,2],cu=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ai*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},lu=(e,t,n,r)=>{if(t.length>0&&ic(e,t.at(-1)))return`sameSide`;let i=h(n,r);return i===null?oc(e,t)?`shownSide`:null:nc(e[i],r)?`otherSide`:null},uu=({order:t,cubeSize:r,onSee:i,onDone:o,onClose:c})=>{let l=q.useRef(null),u=q.useRef(null),{state:d,isBack:f}=iu(l),p=q.useSyncExternalStore(tu,dl),[m,h]=q.useState(null),g=m??(f?2:1),[_,v]=q.useState([]),[y,b]=q.useState({}),[x,C]=q.useState(null),w=t[_.length],T=w?S(r,w):[];q.useEffect(()=>{if(d!==`on`||!w)return;let e=setInterval(()=>{let e=cu(l.current,u.current,g);if(!e)return;let t=sl(e,r,w);b(ec(Object.assign({},..._,t),r)),lu(t,_,r,w)||C(null)},ou);return()=>clearInterval(e)},[d,r,w,_,g]);let E=()=>{let e=cu(l.current,u.current,g);if(!e)return;let n=sl(e,r,w),a=lu(n,_,r,w);if(!x&&a){C(a);return}C(null);let s=[..._,n];i(ec(Object.assign({},...s),r)),s.length===t.length?o():v(s)},D=()=>{C(null),v(_.slice(0,-1))},O=d===`on`,te=A.howToHold[e(r)?`normal`:`mini`][w];return K.jsxs(si,{children:[K.jsxs(`header`,{children:[K.jsx(ee,{variant:`h6`,component:`h2`,children:A.sideTitle(_.length+1,A.sides[w])}),K.jsxs(`div`,{children:[O&&K.jsx(ce,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":A.camera.zoom,onChange:(e,t)=>t&&h(t),children:su.map(e=>K.jsx(B,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(n,{"aria-label":A.camera.close,onClick:c,children:K.jsx(j,{})})]})]}),K.jsx(ct,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:K.jsx(st,{children:O?x===`sameSide`?`${A.camera.sameSide} ${te}`:x===`shownSide`?A.camera.shownSide:x?A.camera.otherSide(A.holdColours[w]):te:A.camera[d]})}),K.jsxs(li,{children:[K.jsx(`video`,{ref:l,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${g})`}}),K.jsx(`canvas`,{ref:u,width:au(r),height:au(r),hidden:!0}),O&&K.jsx(ea,{side:e(r)?w:null,children:K.jsx(ui,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${r}, 1fr)`},children:T.map(e=>K.jsx(`span`,{children:y[e]&&K.jsx(`i`,{style:a(y[e])})},e))})})]}),K.jsxs(ci,{"data-hand":p,dir:`ltr`,children:[K.jsx(s,{variant:`contained`,size:`large`,startIcon:K.jsx(un,{}),disabled:!O,onClick:E,children:x?A.camera.takeAnyway:A.camera.take}),K.jsx(n,{"aria-label":A.camera.otherHand,title:A.camera.otherHand,onClick:eu,children:K.jsx(er,{})}),K.jsx(s,{disabled:_.length===0,onClick:D,children:A.camera.previous})]}),K.jsxs(ee,{variant:`body2`,color:`text.secondary`,children:[e(r)&&A.camera.edges,!e(r)&&_.length>0&&A.camera.anyOrder,` `,_.length===0&&`${A.camera.fit} ${A.camera.private}`,K.jsx(`span`,{children:A.camera.shiny})]})]})},du=({isOpen:e,...t})=>K.jsx(V,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(uu,{...t})}),ed=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],td=(e,t,n)=>n===0?e:td(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),nd=e=>ed.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:td(S(e,t),e,r)}))),rd=f.indexOf(`F`),id=[...`RUDLB`].map(e=>f.indexOf(e)),ad=3,od=(e,t,n)=>{let r=[],i=e[rd][0].map(()=>null),a=f.map(()=>i);a[rd]=e[rd][0];let o=(s,c,u,d)=>{if(s===id.length){let e=a.flat();r.push({stickers:e,numWrong:g(e,t),numMoved:d,numHolds:sa(u)});return}let f=id[s];for(let r of c)e[r].forEach((e,i)=>{a[f]=e,l(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...u,i],d+(r===f?0:1))});a[f]=i};return o(0,id,[0],0),r},sd=(e,t)=>{let n=na(e).map(ia),r=t>2?ad:0;for(let e=0;e<=r;e++){let[r]=od(n,t,e).filter(({numWrong:e})=>e<=ca(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},cd=(t,n)=>{let r=la(t,n),i=f.every(e=>S(n,e).every(e=>t[e]));if(e(n)||!i)return r;let a=r?.stickers??t;if(!W(a,n))return r;let o=sd(t,n);return o&&(o.numWrong<g(a,n)||!W(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},ld=(e,t,n,r)=>{let i=nd(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=la(s,r);return c&&!W(c.stickers,r)?c.stickers:s},ud=o.div`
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
`,dd=.87,ef=.42,tf=[0,1],nf={top:{start:[0,-2*ef],row:[dd,ef],column:[-.87,ef]},before:{start:[-.87,-.42],row:[dd,ef],column:tf},next:{start:[0,0],row:[dd,-.42],column:tf}},rf=`#16181c`,af=.09,of=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),sf=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let o=of(nf[t]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:rf,stroke:rf}),e.map((e,t)=>{let[i,s]=[af,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[c,u]=o((i[0]+s[0])/2,(i[1]+s[1])/2),{background:d}=a(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:l(i,[s[0],i[1]],s,[i[0],s[1]]),fill:d,stroke:d}),K.jsx(F,{letter:n[e],x:c,y:u,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:s,cy:c,r:.17}),K.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:i})]})]})},cf=({stickers:t,cubeSize:n,numbers:r={},hasSwapped:i,onSelect:o})=>K.jsx(ud,{dir:`ltr`,children:nd(n).map(s=>{let[{face:c}]=s;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:e(n)?a(c):null,children:e(n)?A.onTop[c]:A.sides[c]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:s.map(({face:e,place:a,spots:s})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":A.sides[e],"data-chosen":e in r,"data-moved":i&&e in r,onClick:()=>o(e),onKeyDown:({key:t})=>t===`Enter`&&o(e),children:K.jsx(sf,{spots:s,place:a,stickers:t,cubeSize:n,number:r[e]})},e))})]},c)})}),$=[...`FRBLUD`],lf={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},uf=(e,t,n)=>S(t,n).every(t=>e[t]),df=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>K.jsx(ut,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":A.allSides,children:$.map(o=>{let[s,c]=lf[o],l=3/t;return K.jsxs(`g`,{role:`button`,"aria-label":A.sides[o],"data-current":n.includes(o),onClick:()=>i(o),children:[S(t,o).map((n,i)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:s+.15+i%t*l*.9,y:c+.15+Math.floor(i/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":r.includes(n),fill:a(e[n]).background}),K.jsx(F,{letter:e[n],x:s+.15+(i%t*.9+.4)*l,y:c+.15+(Math.floor(i/t)*.9+.4)*l,size:.8*l})]},n)),K.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ep=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?A.problems.tooMany(A.colours[t],n,r):A.problems[e],tp=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,a]=q.useState($[0]),[o,c]=q.useState(null),[l,u]=q.useState(null),[f,p]=q.useState(!1),[m,h]=q.useState(!1),[g,_]=q.useState(!1),[y,b]=q.useState(!1),[w,T]=q.useState(!1),[E,D]=q.useState([]),[O,ne]=q.useState(!1),[j,M]=q.useState(null),N=e(n),ie=S(n,i),P=o??ie.find(e=>!t[e])??null,F=l?.spots??[],I=f?l:null,L=$.every(e=>uf(t,n,e)),R=$.indexOf(i),z=e=>{a(e),c(null),p(!1),b(!1),T(!1),D([]),ne(!1),M(null)},B=()=>{z($[0]),u(null),b(!0)},ae=e=>{G(e.stickers),B(),D($.filter(t=>e.sides.includes(t))),ne(!!e.isMoved)},oe=()=>{B(),M({numbers:{}})},se=e=>{let[r]=Object.keys(j.numbers);r?r===e?M({numbers:{}}):(G(ld(t,r,e,n)),M({numbers:{[e]:1,[r]:2},isDone:!0})):M({numbers:{[e]:1}})},V=j!==null&&!j.isDone,H=j?.numbers??{},ce=V?se:z;return K.jsxs(K.Fragment,{children:[nu()&&K.jsxs(an,{children:[K.jsx(s,{variant:`outlined`,startIcon:K.jsx(un,{}),onClick:()=>_(!0),children:A.camera.open}),K.jsx(du,{isOpen:g,order:$,cubeSize:n,onSee:e=>{G(e),u(null)},onDone:()=>{_(!1);let e=cd(x().stickers[n],n);e?ae(e):(B(),T(!0))},onClose:()=>_(!1)})]}),K.jsx(df,{stickers:t,cubeSize:n,sides:y?Object.keys(H):[i],wrongSpots:F,onSelect:ce}),K.jsxs(en,{"data-wrong":!!I,"aria-live":`polite`,children:[K.jsx(ee,{variant:`subtitle1`,component:`h2`,children:I?A.problems.title:j?A.swap.title:O?A.moved.title:E.length>0?A.turned.title:w?A.camera.doneTitle:y?A.compare.title:A.sideTitle(R+1,A.sides[i])}),K.jsx(ct,{children:K.jsx(st,{children:(()=>{if(I)return ep(I);if(j?.isDone)return A.swap.done;if(j)return Object.keys(H).length>0?A.swap.second:A.swap.first;if(O)return`${A.moved.text} ${A.compare.text}`;if(E.length>0){let e=N?A.holdColours:A.sides,t=E.map(t=>e[t]).join(A.comma);return`${A.turned[N?`normal`:`mini`](t)} ${A.compare.text}`}return w?`${A.compare.text} ${A.camera.done}`:y?A.compare.text:A.howToHold[N?`normal`:`mini`][i]})()})})]}),y?K.jsx(cf,{stickers:t,cubeSize:n,numbers:H,hasSwapped:j?.isDone,onSelect:ce}):K.jsxs(K.Fragment,{children:[K.jsxs(dt,{children:[K.jsx(ea,{side:N?i:null,children:K.jsx(nn,{stickers:t,cubeSize:n,side:i,spots:ie,spot:P,wrongSpots:F,onChoose:c})}),K.jsxs(s,{disabled:!uf(t,n,i),onClick:()=>{G(aa(t,i)),c(null),u(null)},children:[K.jsx(dn,{}),A.turnSide]})]}),K.jsx(sn,{getNumLeft:e=>re(n)-te(t,e),onPaint:e=>{P!==null&&(C(P,e),c(null),u(null))}})]}),K.jsx(rn,{children:K.jsxs(d,{"data-spread":`true`,children:[K.jsx(s,{onClick:()=>{window.confirm(A.confirmClear)&&(v(),u(null),z($[0]))},children:A.clear}),L&&!y&&K.jsx(s,{onClick:B,children:A.compare.button}),L&&y&&!N&&K.jsx(s,{onClick:V?B:oe,children:V?A.swap.cancel:A.swap.button}),L?K.jsx(s,{variant:`contained`,disabled:m,onClick:async()=>{let e=W(t,n),i=e&&cd(t,n);if(i&&!W(i.stickers,n))ae(i);else if(u(e),e)e.spots.length>0&&z(k(e.spots[0],n)),p(!0);else{h(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),p(!0)}h(!1)}},children:m?A.solving:A.solve}):K.jsx(s,{variant:uf(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(R+1),...$.slice(0,R)];z(e.find(e=>!uf(t,n,e))??e[0])},children:A.nextSide})]})})]})},np={[c]:dr,[nt]:ii},rp=({onBack:e,onOpenSolution:n})=>{let{cubeSize:i,stickers:a}=q.useSyncExternalStore(r,x);q.useEffect(()=>{i===5?cn():np[i]||E()},[i]);let o=async()=>{_(await y(a[i],i)),n(i)},s=np[i],{title:c}=u.screens[s?`own${i}`:`own`];return K.jsxs(D,{children:[K.jsx(lt,{title:c,onBack:e}),K.jsxs(on,{children:[K.jsx(tn,{children:K.jsx(m,{sizes:t,value:i,onChange:se})}),s?K.jsx(s,{stickers:a[i],onChange:G,onClear:v,onSolve:o}):K.jsx(tp,{stickers:a[i],cubeSize:i,onSolve:o},i)]})]})};export{rp as default};