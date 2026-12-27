import{$n as e,$r as t,Bi as n,Bn as r,Ca as i,Cc as a,Cr as o,Dc as s,Dr as c,Fn as l,Gn as u,Hi as d,Hn as f,Ia as p,Jn as m,Kn as h,L as g,La as _,Li as v,Mn as y,Nn as b,Pn as x,Qn as S,Rn as C,Rs as w,Sr as T,Tc as E,Tr as D,U as O,Un as k,Vn as A,W as ee,Xn as j,Y as te,Yn as M,Zn as N,_i as P,_r as F,ar as ne,bs as I,cr as re,dr as L,er as R,f as z,gi as B,ir as V,ji as H,jn as ie,li as ae,lr as oe,nr as se,or as ce,p as U,pr as le,qn as ue,qr as de,ur as et,vr as tt,wr as nt,wt as W,xr as rt,xt as G,ya as it,yr as at,zn as ot}from"./index-IoNVxIZv.js";import{n as st,r as ct}from"./LessonText-C8z6-Bp3.js";import{t as lt}from"./TopBar-CebcfApI.js";import{a as ut,c as dt,i as en,l as tn,n as nn,o as rn,r as an,s as on,t as sn,u as cn}from"./SideEditor-CL3-R9Mz.js";import{t as ln}from"./drawSkewbSide-Czcvx3_4.js";var K=p(),un=i([K.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),K.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),dn=i(K.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),er=i(K.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),q=s(E(),1),tr=_.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${ae} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${g} {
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
`,nr=_.div`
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
`,rr=_.div`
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
  ${ae} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${g} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${ae} {
      width: min(34vw, 50vh, 26rem);
    }
    ${g} {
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
`,ir=({puzzle:e,stickers:n,side:r,wrongSpots:i,onSelect:a})=>K.jsx(tr,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":t.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return K.jsxs(`g`,{role:`button`,"aria-label":t.sides[o],"data-current":o===r,transform:`translate(${e.net.places[o].join()})`,onClick:()=>a(o),children:[e.getSpots(o).map(t=>{let{points:r,middle:a}=s.stickers[e.getPlace(t)];return K.jsxs(`g`,{children:[K.jsx(`polygon`,{points:r,"data-wrong":i.includes(t),fill:W(n[t]).background}),K.jsx(G,{letter:n[t],x:a[0],y:a[1],size:e.signSize})]},t)}),K.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ar=({puzzle:e,stickers:n,side:r,chosenSpot:i,wrongSpots:a,onChoose:o})=>{let s=e.big.draw(r);return K.jsx(rr,{dir:`ltr`,"data-turns":!!e.turnSide,children:K.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":t.sides[r],children:[K.jsx(`polygon`,{"data-body":!0,points:s.whole}),e.getSpots(r).map((r,c)=>{let{points:l,middle:u}=s.stickers[e.getPlace(r)],d=n[r];return K.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":t.sticker(c+1,t.colours[d]??t.noColour),"aria-pressed":r===i,"data-empty":!d,"data-wrong":a.includes(r),onClick:()=>o(r),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(r))},children:[K.jsx(`polygon`,{points:l,fill:W(d).background}),K.jsx(G,{letter:d,x:u[0],y:u[1],size:e.signSize})]},r)})]})})},or=({id:e,colour:n,count:r,needed:i},{problems:a})=>e===`tooMany`?a.tooMany(t.colours[n],r,i):a[e]??t.problems[e],sr=({puzzle:e,getWords:r,stickers:i,onChange:a,onClear:o,onSolve:s})=>{let{sides:c,getSpots:l}=e,u=r(),[d,f]=q.useState(c[0]),[p,m]=q.useState(null),[h,g]=q.useState(null),[_,y]=q.useState(!1),[b,x]=q.useState(null),S=p??l(d).find(e=>!i[e])??null,C=h?.spots??[],w=_?h:null,T=!i.includes(null),E=c.indexOf(d),D=e=>l(e).every(e=>i[e]),k=e=>{f(e),m(null),y(!1),x(null)};return K.jsxs(K.Fragment,{children:[K.jsx(ir,{puzzle:e,stickers:i,side:d,wrongSpots:C,onSelect:k}),K.jsxs(en,{"data-wrong":!!w,"aria-live":`polite`,children:[K.jsx(n,{variant:`subtitle1`,component:`h2`,children:w?t.problems.title:b?b.isMoved?t.moved.title:t.turned.title:u.sideTitle(E+1,t.sides[d])}),K.jsx(ct,{children:K.jsx(st,{children:(()=>{if(w)return or(w,u);if(b){let e=b.sides.map(e=>t.sides[e]);return`${b.isMoved?t.moved.text:t.turned.mini(e.join(t.comma))} ${u.solveNow}`}return u.howToHold[d]})()})})]}),K.jsxs(nr,{children:[K.jsx(ar,{puzzle:e,stickers:i,side:d,chosenSpot:S,wrongSpots:C,onChoose:m}),e.turnSide&&K.jsxs(v,{disabled:!D(d),onClick:()=>{a(e.turnSide(i,d)),m(null),g(null),x(null)},children:[K.jsx(dn,{}),t.turnSide]})]}),K.jsx(sn,{colours:e.colours,getNumLeft:t=>e.numOfColour-i.filter(e=>e===t).length,onPaint:e=>{S!==null&&(a(i.map((t,n)=>n===S?e:t)),m(null),g(null),x(null))}}),K.jsx(rn,{children:K.jsxs(O,{"data-spread":`true`,children:[K.jsx(v,{onClick:()=>{window.confirm(u.confirmClear)&&(o(),g(null),k(c[0]))},children:t.clear}),T?K.jsx(v,{variant:`contained`,onClick:()=>{let t=e.findProblem(i),n=t&&e.putTogether(i);n?(a(n.stickers),k(c[0]),g(null),x(n)):(g(t),t?(t.spots.length>0&&k(e.getSide(t.spots[0])),y(!0)):s())},children:t.solve}):K.jsx(v,{variant:D(d)?`contained`:`outlined`,onClick:()=>{let e=[...c.slice(E+1),...c.slice(0,E)];k(e.find(e=>!D(e))??e[0])},children:t.nextSide})]})})]})},cr={true:U(!0,.78),false:U(!1,.78)},lr={true:U(!0,.8),false:U(!1,.8)},J=.35,ur={sides:tt,colours:F,numOfColour:9,getSpots:T,getPlace:rt,getSide:o,findProblem:at,putTogether:D,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*J+.4} ${2*z+J+.4}`,places:{L:[0,0],F:[3+J,0],R:[2*(3+J),0],D:[3+J,z+J]},draw:e=>cr[nt(e)]},big:{box:`-0.15 -0.15 3.3 ${z+.3}`,draw:e=>lr[nt(e)]}},dr=e=>K.jsx(sr,{puzzle:ur,getWords:()=>t.pyramid,...e}),ei=ln(.2),ti=ln(.16),ni=3.35,ri={sides:ne,colours:V,numOfColour:5,getSpots:et,getPlace:re,getSide:oe,findProblem:ce,putTogether:L,turnSide:le,signSize:.75,net:{box:`-0.2 -0.2 ${4*ni+.05} ${3*ni+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ni)])),draw:()=>ei},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ti}},ii=e=>K.jsx(sr,{puzzle:ri,getWords:()=>({sideTitle:t.sideTitle,...t.skewb}),...e}),ai=.76,oi=100*ai,si=_.div`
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

  ${g} {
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
`,ci=_.div`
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

  ${g} {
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
`,li=_.div`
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
`,ui=_.div`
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
`,di=_.div`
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
`,ea=({side:e,children:n})=>{let{top:r,...i}=e?N(e):{};return K.jsxs(di,{dir:`ltr`,children:[n,e&&K.jsx(`b`,{"data-at":`top`,dir:`auto`,style:W(r),children:t.onTop[r]}),Object.entries(i).map(([e,t])=>K.jsx(`i`,{"data-at":e,style:W(t)},e))]})},ta=[0,1,2,3],na=e=>{let t=e.length/k.length;return k.map((n,r)=>e.slice(r*t,(r+1)*t))},ra=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ra(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ia=e=>ta.map(t=>ra(e,t)),aa=(e,t)=>na(e).flatMap((e,n)=>k[n]===t?ra(e):e),oa=k.reduce(e=>e.flatMap(e=>ta.map(t=>[...e,t])),[[]]),sa=e=>e.every(e=>e===0)?0:new Set(e).size,ca=e=>e>3?10:4,la=(t,n)=>{if(!k.every(r=>e(n,r).every(e=>t[e])))return null;let r=na(t).map(ia),i=e=>m(e.all,n)===null,a=oa.map(e=>{let t=e.flatMap((e,t)=>r[t][e]);return{all:t,numWrong:ue(t,n),numHolds:sa(e)}}),[o]=a;if(i(o))return null;let s=Math.min(...a.map(({numWrong:e})=>e));if(s>ca(n))return null;let c=a.filter(({numWrong:e})=>e===s).sort((e,t)=>e.numHolds-t.numHolds),l=c.find(i)??c[0],u=k.filter(r=>e(n,r).some(e=>l.all[e]!==t[e]));return u.length===0?null:{stickers:l.all,sides:u}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ua={F:[108,196,32],B:[54,158,212]},da=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},eo=.04,to=.004,X=e=>{let t=e.map(da),n=eo*Math.max(...t,to),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},no=e=>Math.log(e.map(da).reduce((e,t)=>e+t,0)/3+eo),ro=e=>Object.fromEntries(f.map(t=>[t,X(e[t])])),io=ro(Y),ao=[{...Y,...ua},{...Y,F:ua.F},{...Y,B:ua.B}].map(ro),oo=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},so=e=>e.reduce((e,t)=>e+t,0),Z=e=>so(e)/e.length,co=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),lo=(e,t)=>e.map((e,n)=>e-t[n]),uo=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=lo(e,t);return n*n+r*r},es=(e,t)=>e.filter(e=>se(Number(e),t)),ts=.15,ns=(e,t,n)=>{if(!R(n))return()=>0;let r=j(t,n),i=M(n,r);if(!e[i])return()=>0;let a=no(e[t])-no(e[i]);return e=>{let t=no(Y[e])-no(Y[r]);return ts*(a-t)**2}},rs=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return f.reduce((e,t)=>r(t)<r(e)?t:e)},is=(e,t)=>e.length===f.length*S(t),as=(e,t=io)=>Object.fromEntries(f.map(n=>[n,uo(t[n],e)])),os=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ss=.6,cs=3,ls=(e,t,n)=>{let r=Object.keys(e);if(is(r,n))return as(lo(co(Object.values(e),Z),co(Object.values(io),Z)));let i=es(r,n),a=a=>so(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?cs*o(j(r,n)):Math.min(...f.map(o))})),o=(e,t)=>os.map(t=>as(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(io,0).concat(ao.flatMap(e=>o(e,ss))).reduce((e,t)=>t.cost<e.cost?t:e).known},us=(e,t,n)=>{let r=Object.keys(e),i=es(r,n),a=(r,a)=>i.includes(r)&&j(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(f.map(e=>[e,S(n)])),s={};for(let e of i)s[e]=j(e,n),o[s[e]]--;r.flatMap(e=>f.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of f)for(let t of f){if(e===t)continue;let n=[c(e,t),c(t,e)],r=f.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},ds=4,ec=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,ns(e,n,t)])),a=ls(n,i,t),o=is(r,t),s={};for(let e=0;e<(o?ds:1);e++)s=o?us(n,a,t):Object.fromEntries(r.map(e=>[e,rs(n[e],a,i[e])])),a=Object.fromEntries(f.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,co(t.map(e=>n[e]),oo)]:[e,a[e]]}));for(let e of es(r,t))s[e]=j(e,t);return s},tc=`URL`,nc=(e,t)=>{let n=X(e),[r]=ao;if(rs(n,r)===t)return!1;let i=rs(n,io);return i===t||tc.includes(i)&&tc.includes(t)?!1:![i,t].includes(`D`)},rc=20,ic=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<rc},ac=.15,oc=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ia(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<ac))},sc=.4,cc=.25,lc=.5,uc=.6,dc=[.05,.2],el=[.85,1],tl=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>so(e)-so(t))},nl=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},rl=200,il=245,al=e=>{let t=nl(e,dc),n=nl(e,el),r=n.map((e,n)=>e>il?1:da(e)-da(t[n]));return Math.max(...n)>rl&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ol=(e,t,n,r)=>{let i=i=>tl(e,t,n,r,i);return al(i(lc))?nl(i(uc),dc):nl(i(sc),[cc,.75])},sl=(t,n,r)=>{let i=t.width/n;return Object.fromEntries(e(n,r).map((e,r)=>[e,ol(t,r%n*i,Math.floor(r/n)*i,i)]))},{get:cl,save:ll,subscribe:ul}=a(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),dl=()=>cl().hand,eu=()=>ll({hand:dl()===`left`?`right`:`left`}),tu=ul,nu=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ru=[`NotAllowedError`,`SecurityError`],iu=e=>{let[t,n]=q.useState(`waiting`),[r,i]=q.useState(!1);return q.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ru.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},au=e=>32*Math.max(3,e),ou=250,su=[1,2],cu=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ai*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},lu=(e,t,n,r)=>{if(t.length>0&&ic(e,t.at(-1)))return`sameSide`;let i=M(n,r);return i===null?oc(e,t)?`shownSide`:null:nc(e[i],r)?`otherSide`:null},uu=({order:r,cubeSize:i,onSee:a,onDone:o,onClose:s})=>{let c=q.useRef(null),l=q.useRef(null),{state:u,isBack:f}=iu(c),p=q.useSyncExternalStore(tu,dl),[m,h]=q.useState(null),g=m??(f?2:1),[_,y]=q.useState([]),[b,x]=q.useState({}),[S,C]=q.useState(null),w=r[_.length],T=w?e(i,w):[];q.useEffect(()=>{if(u!==`on`||!w)return;let e=setInterval(()=>{let e=cu(c.current,l.current,g);if(!e)return;let t=sl(e,i,w);x(ec(Object.assign({},..._,t),i)),lu(t,_,i,w)||C(null)},ou);return()=>clearInterval(e)},[u,i,w,_,g]);let E=()=>{let e=cu(c.current,l.current,g);if(!e)return;let t=sl(e,i,w),n=lu(t,_,i,w);if(!S&&n){C(n);return}C(null);let s=[..._,t];a(ec(Object.assign({},...s),i)),s.length===r.length?o():y(s)},D=()=>{C(null),y(_.slice(0,-1))},O=u===`on`,k=t.howToHold[R(i)?`normal`:`mini`][w];return K.jsxs(si,{children:[K.jsxs(`header`,{children:[K.jsx(n,{variant:`h6`,component:`h2`,children:t.sideTitle(_.length+1,t.sides[w])}),K.jsxs(`div`,{children:[O&&K.jsx(B,{exclusive:!0,size:`small`,color:`primary`,value:g,"aria-label":t.camera.zoom,onChange:(e,t)=>t&&h(t),children:su.map(e=>K.jsx(P,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),K.jsx(d,{"aria-label":t.camera.close,onClick:s,children:K.jsx(it,{})})]})]}),K.jsx(ct,{as:`p`,"data-doubtful":!!S,"aria-live":`polite`,children:K.jsx(st,{children:O?S===`sameSide`?`${t.camera.sameSide} ${k}`:S===`shownSide`?t.camera.shownSide:S?t.camera.otherSide(t.holdColours[w]):k:t.camera[u]})}),K.jsxs(li,{children:[K.jsx(`video`,{ref:c,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${g})`}}),K.jsx(`canvas`,{ref:l,width:au(i),height:au(i),hidden:!0}),O&&K.jsx(ea,{side:R(i)?w:null,children:K.jsx(ui,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${i}, 1fr)`},children:T.map(e=>K.jsx(`span`,{children:b[e]&&K.jsx(`i`,{style:W(b[e])})},e))})})]}),K.jsxs(ci,{"data-hand":p,dir:`ltr`,children:[K.jsx(v,{variant:`contained`,size:`large`,startIcon:K.jsx(un,{}),disabled:!O,onClick:E,children:S?t.camera.takeAnyway:t.camera.take}),K.jsx(d,{"aria-label":t.camera.otherHand,title:t.camera.otherHand,onClick:eu,children:K.jsx(er,{})}),K.jsx(v,{disabled:_.length===0,onClick:D,children:t.camera.previous})]}),K.jsxs(n,{variant:`body2`,color:`text.secondary`,children:[R(i)&&t.camera.edges,!R(i)&&_.length>0&&t.camera.anyOrder,` `,_.length===0&&`${t.camera.fit} ${t.camera.private}`,K.jsx(`span`,{children:t.camera.shiny})]})]})},du=({isOpen:e,...t})=>K.jsx(H,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:K.jsx(uu,{...t})}),ed=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],td=(e,t,n)=>n===0?e:td(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),nd=t=>ed.map(n=>n.map(({face:n,place:r,quarters:i})=>({face:n,place:r,spots:td(e(t,n),t,i)}))),rd=k.indexOf(`F`),id=[...`RUDLB`].map(e=>k.indexOf(e)),ad=3,od=(e,t,n)=>{let r=[],i=e[rd][0].map(()=>null),a=k.map(()=>i);a[rd]=e[rd][0];let o=(s,c,l,u)=>{if(s===id.length){let e=a.flat();r.push({stickers:e,numWrong:ue(e,t),numMoved:u,numHolds:sa(l)});return}let d=id[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,h(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,id,[0],0),r},sd=(e,t)=>{let n=na(e).map(ia),r=t>2?ad:0;for(let e=0;e<=r;e++){let[r]=od(n,t,e).filter(({numWrong:e})=>e<=ca(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},cd=(t,n)=>{let r=la(t,n),i=k.every(r=>e(n,r).every(e=>t[e]));if(R(n)||!i)return r;let a=r?.stickers??t;if(!m(a,n))return r;let o=sd(t,n);return o&&(o.numWrong<ue(a,n)||!m(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},ld=(e,t,n,r)=>{let i=nd(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=la(s,r);return c&&!m(c.stickers,r)?c.stickers:s},ud=_.div`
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

  ${g} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,dd=.87,ef=.42,tf=[0,1],nf={top:{start:[0,-2*ef],row:[dd,ef],column:[-.87,ef]},before:{start:[-.87,-.42],row:[dd,ef],column:tf},next:{start:[0,0],row:[dd,-.42],column:tf}},rf=`#16181c`,af=.09,of=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),sf=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=of(nf[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return K.jsxs(K.Fragment,{children:[K.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:rf,stroke:rf}),e.map((e,t)=>{let[i,o]=[af,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=W(n[e]);return K.jsxs(`g`,{children:[K.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),K.jsx(G,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&K.jsxs(`g`,{"data-number":!0,children:[K.jsx(`circle`,{cx:o,cy:s,r:.17}),K.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},cf=({stickers:e,cubeSize:n,numbers:r={},hasSwapped:i,onSelect:a})=>K.jsx(ud,{dir:`ltr`,children:nd(n).map(o=>{let[{face:s}]=o;return K.jsxs(`figure`,{children:[K.jsx(`figcaption`,{dir:`auto`,style:R(n)?W(s):null,children:R(n)?t.onTop[s]:t.sides[s]}),K.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:o,place:s,spots:c})=>K.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":t.sides[o],"data-chosen":o in r,"data-moved":i&&o in r,onClick:()=>a(o),onKeyDown:({key:e})=>e===`Enter`&&a(o),children:K.jsx(sf,{spots:c,place:s,stickers:e,cubeSize:n,number:r[o]})},o))})]},s)})}),$=[...`FRBLUD`],lf={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},uf=(t,n,r)=>e(n,r).every(e=>t[e]),df=({stickers:n,cubeSize:r,sides:i,wrongSpots:a,onSelect:o})=>K.jsx(ut,{dir:`ltr`,children:K.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":t.allSides,children:$.map(s=>{let[c,l]=lf[s],u=3/r;return K.jsxs(`g`,{role:`button`,"aria-label":t.sides[s],"data-current":i.includes(s),onClick:()=>o(s),children:[e(r,s).map((e,t)=>K.jsxs(q.Fragment,{children:[K.jsx(`rect`,{x:c+.15+t%r*u*.9,y:l+.15+Math.floor(t/r)*u*.9,width:.8*u,height:.8*u,rx:.15,"data-wrong":a.includes(e),fill:W(n[e]).background}),K.jsx(G,{letter:n[e],x:c+.15+(t%r*.9+.4)*u,y:l+.15+(Math.floor(t/r)*.9+.4)*u,size:.8*u})]},e)),K.jsx(`rect`,{"data-frame":!0,x:c,y:l,width:2.9,height:2.9,rx:.3})]},s)})})}),ep=({id:e,colour:n,count:r,needed:i})=>e===`tooMany`?t.problems.tooMany(t.colours[n],r,i):t.problems[e],tp=({stickers:i,cubeSize:a,onSolve:o})=>{let[s,c]=q.useState($[0]),[d,f]=q.useState(null),[p,h]=q.useState(null),[g,_]=q.useState(!1),[y,x]=q.useState(!1),[C,w]=q.useState(!1),[T,E]=q.useState(!1),[D,k]=q.useState(!1),[A,ee]=q.useState([]),[te,M]=q.useState(!1),[N,P]=q.useState(null),F=R(a),ne=e(a,s),I=d??ne.find(e=>!i[e])??null,re=p?.spots??[],L=g?p:null,z=$.every(e=>uf(i,a,e)),B=$.indexOf(s),V=e=>{c(e),f(null),_(!1),E(!1),k(!1),ee([]),M(!1),P(null)},H=()=>{V($[0]),h(null),E(!0)},ie=e=>{r(e.stickers),H(),ee($.filter(t=>e.sides.includes(t))),M(!!e.isMoved)},ae=()=>{H(),P({numbers:{}})},oe=e=>{let[t]=Object.keys(N.numbers);t?t===e?P({numbers:{}}):(r(ld(i,t,e,a)),P({numbers:{[e]:1,[t]:2},isDone:!0})):P({numbers:{[e]:1}})},se=N!==null&&!N.isDone,ce=N?.numbers??{},U=se?oe:V;return K.jsxs(K.Fragment,{children:[nu()&&K.jsxs(an,{children:[K.jsx(v,{variant:`outlined`,startIcon:K.jsx(un,{}),onClick:()=>w(!0),children:t.camera.open}),K.jsx(du,{isOpen:C,order:$,cubeSize:a,onSee:e=>{r(e),h(null)},onDone:()=>{w(!1);let e=cd(l().stickers[a],a);e?ie(e):(H(),k(!0))},onClose:()=>w(!1)})]}),K.jsx(df,{stickers:i,cubeSize:a,sides:T?Object.keys(ce):[s],wrongSpots:re,onSelect:U}),K.jsxs(en,{"data-wrong":!!L,"aria-live":`polite`,children:[K.jsx(n,{variant:`subtitle1`,component:`h2`,children:L?t.problems.title:N?t.swap.title:te?t.moved.title:A.length>0?t.turned.title:D?t.camera.doneTitle:T?t.compare.title:t.sideTitle(B+1,t.sides[s])}),K.jsx(ct,{children:K.jsx(st,{children:(()=>{if(L)return ep(L);if(N?.isDone)return t.swap.done;if(N)return Object.keys(ce).length>0?t.swap.second:t.swap.first;if(te)return`${t.moved.text} ${t.compare.text}`;if(A.length>0){let e=F?t.holdColours:t.sides,n=A.map(t=>e[t]).join(t.comma);return`${t.turned[F?`normal`:`mini`](n)} ${t.compare.text}`}return D?`${t.compare.text} ${t.camera.done}`:T?t.compare.text:t.howToHold[F?`normal`:`mini`][s]})()})})]}),T?K.jsx(cf,{stickers:i,cubeSize:a,numbers:ce,hasSwapped:N?.isDone,onSelect:U}):K.jsxs(K.Fragment,{children:[K.jsxs(dt,{children:[K.jsx(ea,{side:F?s:null,children:K.jsx(nn,{stickers:i,cubeSize:a,side:s,spots:ne,spot:I,wrongSpots:re,onChoose:f})}),K.jsxs(v,{disabled:!uf(i,a,s),onClick:()=>{r(aa(i,s)),f(null),h(null)},children:[K.jsx(dn,{}),t.turnSide]})]}),K.jsx(sn,{getNumLeft:e=>S(a)-u(i,e),onPaint:e=>{I!==null&&(ot(I,e),f(null),h(null))}})]}),K.jsx(rn,{children:K.jsxs(O,{"data-spread":`true`,children:[K.jsx(v,{onClick:()=>{window.confirm(t.confirmClear)&&(b(),h(null),V($[0]))},children:t.clear}),z&&!T&&K.jsx(v,{onClick:H,children:t.compare.button}),z&&T&&!F&&K.jsx(v,{onClick:se?H:ae,children:se?t.swap.cancel:t.swap.button}),z?K.jsx(v,{variant:`contained`,disabled:y,onClick:async()=>{let e=m(i,a),t=e&&cd(i,a);if(t&&!m(t.stickers,a))ie(t);else if(h(e),e)e.spots.length>0&&V(j(e.spots[0],a)),_(!0);else{x(!0);try{await o()}catch(e){console.error(`Failed to solve this cube:`,e),h({id:`failed`,spots:[]}),_(!0)}x(!1)}},children:y?t.solving:t.solve}):K.jsx(v,{variant:uf(i,a,s)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(B+1),...$.slice(0,B)];V(e.find(e=>!uf(i,a,e))??e[0])},children:t.nextSide})]})})]})},np={[w]:dr,[I]:ii},rp=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:i}=q.useSyncExternalStore(A,l);q.useEffect(()=>{n===5?cn():np[n]||c()},[n]);let a=async()=>{C(await x(i[n],n)),t(n)},o=np[n],{title:s}=de.screens[o?`own${n}`:`own`];return K.jsxs(ee,{children:[K.jsx(lt,{title:s,onBack:e}),K.jsxs(on,{children:[K.jsx(tn,{children:K.jsx(te,{sizes:ie,value:n,onChange:y})}),o?K.jsx(o,{stickers:i[n],onChange:r,onClear:b,onSolve:a}):K.jsx(tp,{stickers:i[n],cubeSize:n,onSolve:a},n)]})]})};export{rp as default};