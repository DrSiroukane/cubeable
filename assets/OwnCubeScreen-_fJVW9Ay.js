import{An as e,Ct as t,Dn as n,Ei as r,Fi as i,Fn as a,Gn as o,H as s,Hn as c,Hr as l,I as u,In as d,J as f,Jn as p,Jr as m,Kn as h,Li as g,Ln as _,Ma as v,Mi as y,On as b,Pn as x,Qn as S,Rn as C,Sr as w,U as T,Un as E,Vn as D,Wn as O,Xn as k,Yn as A,_r as j,ar as ee,br as te,bt as M,di as N,er as P,f as F,fi as ne,fr as I,gc as re,gr as L,ii as R,ir as ie,ja as z,jn as ae,kn as oe,ks as B,ma as se,mc as ce,mr as le,ms as V,nr as H,or as ue,p as U,pr as de,qn as et,rr as tt,sr as nt,tr as rt,va as it,vc as at,vr as ot,yr as st,zn as W}from"./index-DGh8Krdm.js";import{n as ct,r as lt}from"./LessonText-BIOge7_I.js";import{t as ut}from"./TopBar-Ak5sCNx5.js";import{a as dt,c as en,i as tn,l as nn,n as rn,o as an,r as on,s as sn,t as cn,u as ln}from"./SideEditor-CmtIRBMG.js";var G=z(),un=it([G.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),G.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),dn=it(G.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),er=it(G.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),K=at(re(),1),tr=v.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${R} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${u} {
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
`,nr=v.div`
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
`,rr=v.div`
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
  ${R} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${u} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${R} {
      width: min(34vw, 50vh, 26rem);
    }
    ${u} {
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
`,ir=({puzzle:e,stickers:n,side:r,wrongSpots:i,onSelect:a})=>G.jsx(tr,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:e.net.box,role:`group`,"aria-label":m.allSides,children:e.sides.map(o=>{let s=e.net.draw(o);return G.jsxs(`g`,{role:`button`,"aria-label":m.sides[o],"data-current":o===r,transform:`translate(${e.net.places[o].join()})`,onClick:()=>a(o),children:[e.getSpots(o).map(r=>{let{points:a,middle:o}=s.stickers[e.getPlace(r)];return G.jsxs(`g`,{children:[G.jsx(`polygon`,{points:a,"data-wrong":i.includes(r),fill:t(n[r]).background}),G.jsx(M,{letter:n[r],x:o[0],y:o[1],size:e.signSize})]},r)}),G.jsx(`polygon`,{"data-frame":!0,points:s.whole})]},o)})})}),ar=({puzzle:e,stickers:n,side:r,chosenSpot:i,wrongSpots:a,onChoose:o})=>{let s=e.big.draw(r);return G.jsx(rr,{dir:`ltr`,"data-turns":!!e.turnSide,children:G.jsxs(`svg`,{viewBox:e.big.box,role:`group`,"aria-label":m.sides[r],children:[G.jsx(`polygon`,{"data-body":!0,points:s.whole}),e.getSpots(r).map((r,c)=>{let{points:l,middle:u}=s.stickers[e.getPlace(r)],d=n[r];return G.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":m.sticker(c+1,m.colours[d]??m.noColour),"aria-pressed":r===i,"data-empty":!d,"data-wrong":a.includes(r),onClick:()=>o(r),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),o(r))},children:[G.jsx(`polygon`,{points:l,fill:t(d).background}),G.jsx(M,{letter:d,x:u[0],y:u[1],size:e.signSize})]},r)})]})})},or=({id:e,colour:t,count:n,needed:r},{problems:i})=>e===`tooMany`?i.tooMany(m.colours[t],n,r):i[e]??m.problems[e],sr=({puzzle:e,getWords:t,stickers:n,onChange:r,onClear:a,onSolve:o})=>{let{sides:c,getSpots:l}=e,u=t(),[d,f]=K.useState(c[0]),[p,h]=K.useState(null),[g,_]=K.useState(null),[v,b]=K.useState(!1),[x,S]=K.useState(null),C=p??l(d).find(e=>!n[e])??null,w=g?.spots??[],T=v?g:null,E=!n.includes(null),D=c.indexOf(d),O=e=>l(e).every(e=>n[e]),k=e=>{f(e),h(null),b(!1),S(null)};return G.jsxs(G.Fragment,{children:[G.jsx(ir,{puzzle:e,stickers:n,side:d,wrongSpots:w,onSelect:k}),G.jsxs(tn,{"data-wrong":!!T,"aria-live":`polite`,children:[G.jsx(i,{variant:`subtitle1`,component:`h2`,children:T?m.problems.title:x?x.isMoved?m.moved.title:m.turned.title:u.sideTitle(D+1,m.sides[d])}),G.jsx(lt,{children:G.jsx(ct,{children:(()=>{if(T)return or(T,u);if(x){let e=x.sides.map(e=>m.sides[e]);return`${x.isMoved?m.moved.text:m.turned.mini(e.join(m.comma))} ${u.solveNow}`}return u.howToHold[d]})()})})]}),G.jsxs(nr,{children:[G.jsx(ar,{puzzle:e,stickers:n,side:d,chosenSpot:C,wrongSpots:w,onChoose:h}),e.turnSide&&G.jsxs(y,{disabled:!O(d),onClick:()=>{r(e.turnSide(n,d)),h(null),_(null),S(null)},children:[G.jsx(dn,{}),m.turnSide]})]}),G.jsx(cn,{colours:e.colours,getNumLeft:t=>e.numOfColour-n.filter(e=>e===t).length,onPaint:e=>{C!==null&&(r(n.map((t,n)=>n===C?e:t)),h(null),_(null),S(null))}}),G.jsx(an,{children:G.jsxs(s,{"data-spread":`true`,children:[G.jsx(y,{onClick:()=>{window.confirm(u.confirmClear)&&(a(),_(null),k(c[0]))},children:m.clear}),E?G.jsx(y,{variant:`contained`,onClick:()=>{let t=e.findProblem(n),i=t&&e.putTogether(n);i?(r(i.stickers),k(c[0]),_(null),S(i)):(_(t),t?(t.spots.length>0&&k(e.getSide(t.spots[0])),b(!0)):o())},children:m.solve}):G.jsx(y,{variant:O(d)?`contained`:`outlined`,onClick:()=>{let e=[...c.slice(D+1),...c.slice(0,D)];k(e.find(e=>!O(e))??e[0])},children:m.nextSide})]})})]})},cr={true:U(!0,.78),false:U(!1,.78)},lr={true:U(!0,.8),false:U(!1,.8)},q=.35,ur={sides:de,colours:I,numOfColour:9,getSpots:j,getPlace:L,getSide:ot,findProblem:le,putTogether:te,signSize:.5,net:{box:`-0.2 -0.2 ${9+2*q+.4} ${2*F+q+.4}`,places:{L:[0,0],F:[3+q,0],R:[2*(3+q),0],D:[3+q,F+q]},draw:e=>cr[st(e)]},big:{box:`-0.15 -0.15 3.3 ${F+.3}`,draw:e=>lr[st(e)]}},dr=e=>G.jsx(sr,{puzzle:ur,getWords:()=>m.pyramid,...e}),J=1.5,ei=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),ti=e=>{let t=e/2,n=t*Math.SQRT2,r=[[J,n],[3-n,J],[J,3-n],[n,J]],i=J-t-n,a=(e,n)=>{let r=([t,r])=>[e?3-t:t,n?3-r:r];return{middle:r([t+i/3,t+i/3]),points:ei([[t,t],[t+i,t],[t,t+i]].map(r))}};return{whole:ei([[0,0],[3,0],[3,3],[0,3]]),stickers:[a(!1,!1),a(!0,!1),{middle:[J,J],points:ei(r)},a(!1,!0),a(!0,!0)]}},ni=ti(.2),ri=ti(.16),ii=3.35,ai={sides:rt,colours:P,numOfColour:5,getSpots:ee,getPlace:tt,getSide:ie,findProblem:H,putTogether:ue,turnSide:nt,signSize:.75,net:{box:`-0.2 -0.2 ${4*ii+.05} ${3*ii+.05}`,places:Object.fromEntries(Object.entries({U:[1,0],L:[0,1],F:[1,1],R:[2,1],B:[3,1],D:[1,2]}).map(([e,t])=>[e,t.map(e=>e*ii)])),draw:()=>ni},big:{box:`-0.15 -0.15 3.3 3.3`,draw:()=>ri}},oi=e=>G.jsx(sr,{puzzle:ai,getWords:()=>({sideTitle:m.sideTitle,...m.skewb}),...e}),si=.76,ci=100*si,li=v.div`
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

  ${u} {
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
`,ui=v.div`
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

  ${u} {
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
`,di=v.div`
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
    grid-template: ${12}% ${ci}% ${12}% / ${12}% ${ci}% ${12}%;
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
`,ea=v.div`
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
`,ta=v.div`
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
`,na=({side:e,children:n})=>{let{top:r,...i}=e?et(e):{};return G.jsxs(ta,{dir:`ltr`,children:[n,e&&G.jsx(`b`,{"data-at":`top`,dir:`auto`,style:t(r),children:m.onTop[r]}),Object.entries(i).map(([e,n])=>G.jsx(`i`,{"data-at":e,style:t(n)},e))]})},ra=[0,1,2,3],ia=e=>{let t=e.length/W.length;return W.map((n,r)=>e.slice(r*t,(r+1)*t))},aa=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return aa(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},oa=e=>ra.map(t=>aa(e,t)),sa=(e,t)=>ia(e).flatMap((e,n)=>W[n]===t?aa(e):e),ca=W.reduce(e=>e.flatMap(e=>ra.map(t=>[...e,t])),[[]]),la=e=>e.every(e=>e===0)?0:new Set(e).size,ua=e=>e>3?10:4,da=(e,t)=>{if(!W.every(n=>A(t,n).every(t=>e[t])))return null;let n=ia(e).map(oa),r=e=>O(e.all,t)===null,i=ca.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:E(r,t),numHolds:la(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ua(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=W.filter(n=>A(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},Y={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},eo={F:[108,196,32],B:[54,158,212]},to=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},no=.04,ro=.004,X=e=>{let t=e.map(to),n=no*Math.max(...t,ro),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},io=e=>Math.log(e.map(to).reduce((e,t)=>e+t,0)/3+no),ao=e=>Object.fromEntries(C.map(t=>[t,X(e[t])])),oo=ao(Y),so=[{...Y,...eo},{...Y,F:eo.F},{...Y,B:eo.B}].map(ao),co=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},lo=e=>e.reduce((e,t)=>e+t,0),Z=e=>lo(e)/e.length,uo=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),es=(e,t)=>e.map((e,n)=>e-t[n]),ts=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=es(e,t);return n*n+r*r},ns=(e,t)=>e.filter(e=>S(Number(e),t)),rs=.15,is=(e,t,n)=>{if(!k(n))return()=>0;let r=h(t,n),i=o(n,r);if(!e[i])return()=>0;let a=io(e[t])-io(e[i]);return e=>{let t=io(Y[e])-io(Y[r]);return rs*(a-t)**2}},as=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return C.reduce((e,t)=>r(t)<r(e)?t:e)},os=(e,t)=>e.length===C.length*p(t),ss=(e,t=oo)=>Object.fromEntries(C.map(n=>[n,ts(t[n],e)])),cs=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ls=.6,us=3,ds=(e,t,n)=>{let r=Object.keys(e);if(os(r,n))return ss(es(uo(Object.values(e),Z),uo(Object.values(oo),Z)));let i=ns(r,n),a=a=>lo(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?us*o(h(r,n)):Math.min(...C.map(o))})),o=(e,t)=>cs.map(t=>ss(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(oo,0).concat(so.flatMap(e=>o(e,ls))).reduce((e,t)=>t.cost<e.cost?t:e).known},ec=(e,t,n)=>{let r=Object.keys(e),i=ns(r,n),a=(r,a)=>i.includes(r)&&h(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(C.map(e=>[e,p(n)])),s={};for(let e of i)s[e]=h(e,n),o[s[e]]--;r.flatMap(e=>C.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of C)for(let t of C){if(e===t)continue;let n=[c(e,t),c(t,e)],r=C.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},tc=4,nc=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,is(e,n,t)])),a=ds(n,i,t),o=os(r,t),s={};for(let e=0;e<(o?tc:1);e++)s=o?ec(n,a,t):Object.fromEntries(r.map(e=>[e,as(n[e],a,i[e])])),a=Object.fromEntries(C.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,uo(t.map(e=>n[e]),co)]:[e,a[e]]}));for(let e of ns(r,t))s[e]=h(e,t);return s},rc=`URL`,ic=(e,t)=>{let n=X(e),[r]=so;if(as(n,r)===t)return!1;let i=as(n,oo);return i===t||rc.includes(i)&&rc.includes(t)?!1:![i,t].includes(`D`)},ac=20,oc=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ac},sc=.15,cc=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>oa(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<sc))},lc=.4,uc=.25,dc=.5,el=.6,tl=[.05,.2],nl=[.85,1],rl=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>lo(e)-lo(t))},il=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},al=200,ol=245,sl=e=>{let t=il(e,tl),n=il(e,nl),r=n.map((e,n)=>e>ol?1:to(e)-to(t[n]));return Math.max(...n)>al&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},cl=(e,t,n,r)=>{let i=i=>rl(e,t,n,r,i);return sl(i(dc))?il(i(el),tl):il(i(lc),[uc,.75])},ll=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(A(t,n).map((n,i)=>[n,cl(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ul,save:dl,subscribe:eu}=ce(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),tu=()=>ul().hand,nu=()=>dl({hand:tu()===`left`?`right`:`left`}),ru=eu,iu=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,au=[`NotAllowedError`,`SecurityError`],ou=e=>{let[t,n]=K.useState(`waiting`),[r,i]=K.useState(!1);return K.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(au.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},su=e=>32*Math.max(3,e),cu=250,lu=[1,2],uu=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=si*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},du=(e,t,n,r)=>{if(t.length>0&&oc(e,t.at(-1)))return`sameSide`;let i=o(n,r);return i===null?cc(e,t)?`shownSide`:null:ic(e[i],r)?`otherSide`:null},ed=({order:e,cubeSize:n,onSee:r,onDone:a,onClose:o})=>{let s=K.useRef(null),c=K.useRef(null),{state:l,isBack:u}=ou(s),d=K.useSyncExternalStore(ru,tu),[f,p]=K.useState(null),h=f??(u?2:1),[_,v]=K.useState([]),[b,x]=K.useState({}),[S,C]=K.useState(null),w=e[_.length],T=w?A(n,w):[];K.useEffect(()=>{if(l!==`on`||!w)return;let e=setInterval(()=>{let e=uu(s.current,c.current,h);if(!e)return;let t=ll(e,n,w);x(nc(Object.assign({},..._,t),n)),du(t,_,n,w)||C(null)},cu);return()=>clearInterval(e)},[l,n,w,_,h]);let E=()=>{let t=uu(s.current,c.current,h);if(!t)return;let i=ll(t,n,w),o=du(i,_,n,w);if(!S&&o){C(o);return}C(null);let l=[..._,i];r(nc(Object.assign({},...l),n)),l.length===e.length?a():v(l)},D=()=>{C(null),v(_.slice(0,-1))},O=l===`on`,j=m.howToHold[k(n)?`normal`:`mini`][w];return G.jsxs(li,{children:[G.jsxs(`header`,{children:[G.jsx(i,{variant:`h6`,component:`h2`,children:m.sideTitle(_.length+1,m.sides[w])}),G.jsxs(`div`,{children:[O&&G.jsx(N,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":m.camera.zoom,onChange:(e,t)=>t&&p(t),children:lu.map(e=>G.jsx(ne,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),G.jsx(g,{"aria-label":m.camera.close,onClick:o,children:G.jsx(se,{})})]})]}),G.jsx(lt,{as:`p`,"data-doubtful":!!S,"aria-live":`polite`,children:G.jsx(ct,{children:O?S===`sameSide`?`${m.camera.sameSide} ${j}`:S===`shownSide`?m.camera.shownSide:S?m.camera.otherSide(m.holdColours[w]):j:m.camera[l]})}),G.jsxs(di,{children:[G.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${h})`}}),G.jsx(`canvas`,{ref:c,width:su(n),height:su(n),hidden:!0}),O&&G.jsx(na,{side:k(n)?w:null,children:G.jsx(ea,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:T.map(e=>G.jsx(`span`,{children:b[e]&&G.jsx(`i`,{style:t(b[e])})},e))})})]}),G.jsxs(ui,{"data-hand":d,dir:`ltr`,children:[G.jsx(y,{variant:`contained`,size:`large`,startIcon:G.jsx(un,{}),disabled:!O,onClick:E,children:S?m.camera.takeAnyway:m.camera.take}),G.jsx(g,{"aria-label":m.camera.otherHand,title:m.camera.otherHand,onClick:nu,children:G.jsx(er,{})}),G.jsx(y,{disabled:_.length===0,onClick:D,children:m.camera.previous})]}),G.jsxs(i,{variant:`body2`,color:`text.secondary`,children:[k(n)&&m.camera.edges,!k(n)&&_.length>0&&m.camera.anyOrder,` `,_.length===0&&`${m.camera.fit} ${m.camera.private}`,G.jsx(`span`,{children:m.camera.shiny})]})]})},td=({isOpen:e,...t})=>G.jsx(r,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:G.jsx(ed,{...t})}),nd=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],rd=(e,t,n)=>n===0?e:rd(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),id=e=>nd.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:rd(A(e,t),e,r)}))),ad=W.indexOf(`F`),od=[...`RUDLB`].map(e=>W.indexOf(e)),sd=3,cd=(e,t,n)=>{let r=[],i=e[ad][0].map(()=>null),a=W.map(()=>i);a[ad]=e[ad][0];let o=(s,l,u,d)=>{if(s===od.length){let e=a.flat();r.push({stickers:e,numWrong:E(e,t),numMoved:d,numHolds:la(u)});return}let f=od[s];for(let r of l)e[r].forEach((e,i)=>{a[f]=e,c(a.flat(),t)>n||o(s+1,l.filter(e=>e!==r),[...u,i],d+(r===f?0:1))});a[f]=i};return o(0,od,[0],0),r},ld=(e,t)=>{let n=ia(e).map(oa),r=t>2?sd:0;for(let e=0;e<=r;e++){let[r]=cd(n,t,e).filter(({numWrong:e})=>e<=ua(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},ud=(e,t)=>{let n=da(e,t),r=W.every(n=>A(t,n).every(t=>e[t]));if(k(t)||!r)return n;let i=n?.stickers??e;if(!O(i,t))return n;let a=ld(e,t);return a&&(a.numWrong<E(i,t)||!O(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},dd=(e,t,n,r)=>{let i=id(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=da(s,r);return c&&!O(c.stickers,r)?c.stickers:s},ef=v.div`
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

  ${u} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,tf=.87,nf=.42,rf=[0,1],af={top:{start:[0,-2*nf],row:[tf,nf],column:[-.87,nf]},before:{start:[-.87,-.42],row:[tf,nf],column:rf},next:{start:[0,0],row:[tf,-.42],column:rf}},of=`#16181c`,sf=.09,cf=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),lf=({spots:e,place:n,stickers:r,cubeSize:i,number:a})=>{let o=cf(af[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return G.jsxs(G.Fragment,{children:[G.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:of,stroke:of}),e.map((e,n)=>{let[a,s]=[sf,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=t(r[e]);return G.jsxs(`g`,{children:[G.jsx(`polygon`,{"data-colour":r[e],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),G.jsx(M,{letter:r[e],x:c,y:u,size:.7/i})]},e)}),a&&G.jsxs(`g`,{"data-number":!0,children:[G.jsx(`circle`,{cx:s,cy:c,r:.17}),G.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},uf=({stickers:e,cubeSize:n,numbers:r={},hasSwapped:i,onSelect:a})=>G.jsx(ef,{dir:`ltr`,children:id(n).map(o=>{let[{face:s}]=o;return G.jsxs(`figure`,{children:[G.jsx(`figcaption`,{dir:`auto`,style:k(n)?t(s):null,children:k(n)?m.onTop[s]:m.sides[s]}),G.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:t,place:o,spots:s})=>G.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":m.sides[t],"data-chosen":t in r,"data-moved":i&&t in r,onClick:()=>a(t),onKeyDown:({key:e})=>e===`Enter`&&a(t),children:G.jsx(lf,{spots:s,place:o,stickers:e,cubeSize:n,number:r[t]})},t))})]},s)})}),$=[...`FRBLUD`],df={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ep=(e,t,n)=>A(t,n).every(t=>e[t]),tp=({stickers:e,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>G.jsx(dt,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":m.allSides,children:$.map(o=>{let[s,c]=df[o],l=3/n;return G.jsxs(`g`,{role:`button`,"aria-label":m.sides[o],"data-current":r.includes(o),onClick:()=>a(o),children:[A(n,o).map((r,a)=>G.jsxs(K.Fragment,{children:[G.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:t(e[r]).background}),G.jsx(M,{letter:e[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),G.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),np=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?m.problems.tooMany(m.colours[t],n,r):m.problems[e],rp=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,o]=K.useState($[0]),[c,l]=K.useState(null),[u,f]=K.useState(null),[g,_]=K.useState(!1),[v,b]=K.useState(!1),[x,S]=K.useState(!1),[C,w]=K.useState(!1),[T,E]=K.useState(!1),[j,ee]=K.useState([]),[te,M]=K.useState(!1),[N,P]=K.useState(null),F=k(t),ne=A(t,r),I=c??ne.find(t=>!e[t])??null,re=u?.spots??[],L=g?u:null,R=$.every(n=>ep(e,t,n)),ie=$.indexOf(r),z=e=>{o(e),l(null),_(!1),w(!1),E(!1),ee([]),M(!1),P(null)},B=()=>{z($[0]),f(null),w(!0)},se=e=>{d(e.stickers),B(),ee($.filter(t=>e.sides.includes(t))),M(!!e.isMoved)},ce=()=>{B(),P({numbers:{}})},le=n=>{let[r]=Object.keys(N.numbers);r?r===n?P({numbers:{}}):(d(dd(e,r,n,t)),P({numbers:{[n]:1,[r]:2},isDone:!0})):P({numbers:{[n]:1}})},V=N!==null&&!N.isDone,H=N?.numbers??{},ue=V?le:z;return G.jsxs(G.Fragment,{children:[iu()&&G.jsxs(on,{children:[G.jsx(y,{variant:`outlined`,startIcon:G.jsx(un,{}),onClick:()=>S(!0),children:m.camera.open}),G.jsx(td,{isOpen:x,order:$,cubeSize:t,onSee:e=>{d(e),f(null)},onDone:()=>{S(!1);let e=ud(ae().stickers[t],t);e?se(e):(B(),E(!0))},onClose:()=>S(!1)})]}),G.jsx(tp,{stickers:e,cubeSize:t,sides:C?Object.keys(H):[r],wrongSpots:re,onSelect:ue}),G.jsxs(tn,{"data-wrong":!!L,"aria-live":`polite`,children:[G.jsx(i,{variant:`subtitle1`,component:`h2`,children:L?m.problems.title:N?m.swap.title:te?m.moved.title:j.length>0?m.turned.title:T?m.camera.doneTitle:C?m.compare.title:m.sideTitle(ie+1,m.sides[r])}),G.jsx(lt,{children:G.jsx(ct,{children:(()=>{if(L)return np(L);if(N?.isDone)return m.swap.done;if(N)return Object.keys(H).length>0?m.swap.second:m.swap.first;if(te)return`${m.moved.text} ${m.compare.text}`;if(j.length>0){let e=F?m.holdColours:m.sides,t=j.map(t=>e[t]).join(m.comma);return`${m.turned[F?`normal`:`mini`](t)} ${m.compare.text}`}return T?`${m.compare.text} ${m.camera.done}`:C?m.compare.text:m.howToHold[F?`normal`:`mini`][r]})()})})]}),C?G.jsx(uf,{stickers:e,cubeSize:t,numbers:H,hasSwapped:N?.isDone,onSelect:ue}):G.jsxs(G.Fragment,{children:[G.jsxs(en,{children:[G.jsx(na,{side:F?r:null,children:G.jsx(rn,{stickers:e,cubeSize:t,side:r,spots:ne,spot:I,wrongSpots:re,onChoose:l})}),G.jsxs(y,{disabled:!ep(e,t,r),onClick:()=>{d(sa(e,r)),l(null),f(null)},children:[G.jsx(dn,{}),m.turnSide]})]}),G.jsx(cn,{getNumLeft:n=>p(t)-D(e,n),onPaint:e=>{I!==null&&(a(I,e),l(null),f(null))}})]}),G.jsx(an,{children:G.jsxs(s,{"data-spread":`true`,children:[G.jsx(y,{onClick:()=>{window.confirm(m.confirmClear)&&(oe(),f(null),z($[0]))},children:m.clear}),R&&!C&&G.jsx(y,{onClick:B,children:m.compare.button}),R&&C&&!F&&G.jsx(y,{onClick:V?B:ce,children:V?m.swap.cancel:m.swap.button}),R?G.jsx(y,{variant:`contained`,disabled:v,onClick:async()=>{let r=O(e,t),i=r&&ud(e,t);if(i&&!O(i.stickers,t))se(i);else if(f(r),r)r.spots.length>0&&z(h(r.spots[0],t)),_(!0);else{b(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),_(!0)}b(!1)}},children:v?m.solving:m.solve}):G.jsx(y,{variant:ep(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(ie+1),...$.slice(0,ie)];z(n.find(n=>!ep(e,t,n))??n[0])},children:m.nextSide})]})})]})},ip={[B]:dr,[V]:oi},ap=({onBack:t,onOpenSolution:r})=>{let{cubeSize:i,stickers:a}=K.useSyncExternalStore(_,ae);K.useEffect(()=>{i===5?ln():ip[i]||w()},[i]);let o=async()=>{x(await e(a[i],i)),r(i)},s=ip[i],{title:c}=l.screens[s?`own${i}`:`own`];return G.jsxs(T,{children:[G.jsx(ut,{title:c,onBack:t}),G.jsxs(sn,{children:[G.jsx(nn,{children:G.jsx(f,{sizes:n,value:i,onChange:b})}),s?G.jsx(s,{stickers:a[i],onChange:d,onClear:oe,onSolve:o}):G.jsx(rp,{stickers:a[i],cubeSize:i,onSolve:o},i)]})]})};export{ap as default};