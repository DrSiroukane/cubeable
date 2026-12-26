import{An as e,Ct as t,Dn as n,Ei as r,Fn as i,Gn as a,H as o,Hn as s,I as c,In as l,J as u,Jn as d,Kn as f,Ln as p,Lr as m,On as h,Pn as g,Qn as _,Rn as v,U as y,Un as b,Vn as x,Wn as S,Xn as C,Yn as w,Ys as T,Zs as E,ar as D,ba as O,bt as k,cr as A,dr as ee,ei as te,er as j,f as M,hi as N,jn as ne,jr as re,kn as ie,lr as ae,nr as oe,or as P,p as F,qn as I,qr as L,qs as R,ra as se,rr as ce,sa as le,sr as ue,ss as z,ti as de,tr as B,wi as V,xa as H,xi as U,zn as W}from"./index-Bcf0EO7B.js";import{n as et,r as tt}from"./LessonText-O5g6rzsf.js";import{t as nt}from"./TopBar-WGLK6CJi.js";import{a as rt,c as it,i as at,l as ot,n as st,o as ct,r as lt,s as ut,t as dt,u as en}from"./SideEditor-CSC3g_c9.js";var G=O(),tn=le([G.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),G.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),nn=le(G.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),rn=le(G.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),K=E(T(),1),an=H.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${L} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${c} {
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
`,on=H.div`
  grid-area: side;
  align-self: center;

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
  ${L} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${c} {
    svg {
      width: min(100%, 46vh);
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
`,sn={true:F(!0,.78),false:F(!1,.78)},cn={true:F(!0,.8),false:F(!1,.8)},q=.35,ln={L:[0,0],F:[3+q,0],R:[2*(3+q),0],D:[3+q,M+q]},un=`-0.2 -0.2 ${9+2*q+.4} ${2*M+q+.4}`,dn=.5,er=({stickers:e,side:n,wrongSpots:r,onSelect:i})=>G.jsx(an,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:un,role:`group`,"aria-label":m.allSides,children:B.map(a=>{let o=sn[A(a)];return G.jsxs(`g`,{role:`button`,"aria-label":m.sides[a],"data-current":a===n,transform:`translate(${ln[a].join()})`,onClick:()=>i(a),children:[P(a).map(n=>{let{points:i,middle:a}=o.stickers[D(n)];return G.jsxs(`g`,{children:[G.jsx(`polygon`,{points:i,"data-wrong":r.includes(n),fill:t(e[n]).background}),G.jsx(k,{letter:e[n],x:a[0],y:a[1],size:dn})]},n)}),G.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),tr=({stickers:e,side:n,chosenSpot:r,wrongSpots:i,onChoose:a})=>{let o=cn[A(n)];return G.jsx(on,{dir:`ltr`,children:G.jsxs(`svg`,{viewBox:`-0.15 -0.15 3.3 ${M+.3}`,role:`group`,"aria-label":m.sides[n],children:[G.jsx(`polygon`,{"data-body":!0,points:o.whole}),P(n).map((n,s)=>{let{points:c,middle:l}=o.stickers[D(n)],u=e[n];return G.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":m.sticker(s+1,m.colours[u]??m.noColour),"aria-pressed":n===r,"data-empty":!u,"data-wrong":i.includes(n),onClick:()=>a(n),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(n))},children:[G.jsx(`polygon`,{points:c,fill:t(u).background}),G.jsx(k,{letter:u,x:l[0],y:l[1],size:dn})]},n)})]})})},nr=({id:e,colour:t,count:n,needed:r})=>{let{problems:i}=m.pyramid;return e===`tooMany`?i.tooMany(m.colours[t],n,r):i[e]??m.problems[e]},rr=(e,t)=>P(t).every(t=>e[t]),ir=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let[i,a]=K.useState(B[0]),[s,c]=K.useState(null),[l,u]=K.useState(null),[d,f]=K.useState(!1),[p,h]=K.useState(null),g=s??P(i).find(t=>!e[t])??null,_=l?.spots??[],v=d?l:null,y=!e.includes(null),b=B.indexOf(i),x=e=>{a(e),c(null),f(!1),h(null)};return G.jsxs(G.Fragment,{children:[G.jsx(er,{stickers:e,side:i,wrongSpots:_,onSelect:x}),G.jsxs(at,{"data-wrong":!!v,"aria-live":`polite`,children:[G.jsx(V,{variant:`subtitle1`,component:`h2`,children:v?m.problems.title:p?p.isMoved?m.moved.title:m.turned.title:m.pyramid.sideTitle(b+1,m.sides[i])}),G.jsx(tt,{children:G.jsx(et,{children:(()=>{if(v)return nr(v);if(p){let e=p.sides.map(e=>m.sides[e]);return`${p.isMoved?m.moved.text:m.turned.mini(e.join(m.comma))} ${m.pyramid.solveNow}`}return m.pyramid.howToHold[i]})()})})]}),G.jsx(tr,{stickers:e,side:i,chosenSpot:g,wrongSpots:_,onChoose:c}),G.jsx(dt,{colours:j,getNumLeft:t=>9-oe(e,t),onPaint:n=>{g!==null&&(t(e.map((e,t)=>t===g?n:e)),c(null),u(null),h(null))}}),G.jsx(ct,{children:G.jsxs(o,{"data-spread":`true`,children:[G.jsx(U,{onClick:()=>{window.confirm(m.pyramid.confirmClear)&&(n(),u(null),x(B[0]))},children:m.clear}),y?G.jsx(U,{variant:`contained`,onClick:()=>{let n=ce(e),i=n&&ae(e);i?(t(i.stickers),x(B[0]),u(null),h(i)):(u(n),n?(n.spots.length>0&&x(ue(n.spots[0])),f(!0)):r())},children:m.solve}):G.jsx(U,{variant:rr(e,i)?`contained`:`outlined`,onClick:()=>{let t=[...B.slice(b+1),...B.slice(0,b)];x(t.find(t=>!rr(e,t))??t[0])},children:m.nextSide})]})})]})},ar=.76,or=100*ar,sr=H.div`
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

  ${c} {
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
`,cr=H.div`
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

  ${c} {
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
`,lr=H.div`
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
    grid-template: ${12}% ${or}% ${12}% / ${12}% ${or}% ${12}%;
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
`,ur=H.div`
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
`,dr=H.div`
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
`,ei=({side:e,children:n})=>{let{top:r,...i}=e?I(e):{};return G.jsxs(dr,{dir:`ltr`,children:[n,e&&G.jsx(`b`,{"data-at":`top`,dir:`auto`,style:t(r),children:m.onTop[r]}),Object.entries(i).map(([e,n])=>G.jsx(`i`,{"data-at":e,style:t(n)},e))]})},ti=[0,1,2,3],ni=e=>{let t=e.length/W.length;return W.map((n,r)=>e.slice(r*t,(r+1)*t))},ri=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ri(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ii=e=>ti.map(t=>ri(e,t)),ai=(e,t)=>ni(e).flatMap((e,n)=>W[n]===t?ri(e):e),oi=W.reduce(e=>e.flatMap(e=>ti.map(t=>[...e,t])),[[]]),si=e=>e.every(e=>e===0)?0:new Set(e).size,ci=e=>e>3?10:4,li=(e,t)=>{if(!W.every(n=>w(t,n).every(t=>e[t])))return null;let n=ni(e).map(ii),r=e=>S(e.all,t)===null,i=oi.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:b(r,t),numHolds:si(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ci(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=W.filter(n=>w(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ui={F:[108,196,32],B:[54,158,212]},Y=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},di=.04,ea=.004,X=e=>{let t=e.map(Y),n=di*Math.max(...t,ea),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ta=e=>Math.log(e.map(Y).reduce((e,t)=>e+t,0)/3+di),na=e=>Object.fromEntries(v.map(t=>[t,X(e[t])])),ra=na(J),ia=[{...J,...ui},{...J,F:ui.F},{...J,B:ui.B}].map(na),aa=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},oa=e=>e.reduce((e,t)=>e+t,0),Z=e=>oa(e)/e.length,sa=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ca=(e,t)=>e.map((e,n)=>e-t[n]),la=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ca(e,t);return n*n+r*r},ua=(e,t)=>e.filter(e=>_(Number(e),t)),da=.15,eo=(e,t,n)=>{if(!C(n))return()=>0;let r=f(t,n),i=a(n,r);if(!e[i])return()=>0;let o=ta(e[t])-ta(e[i]);return e=>{let t=ta(J[e])-ta(J[r]);return da*(o-t)**2}},to=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return v.reduce((e,t)=>r(t)<r(e)?t:e)},no=(e,t)=>e.length===v.length*d(t),ro=(e,t=ra)=>Object.fromEntries(v.map(n=>[n,la(t[n],e)])),io=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ao=.6,oo=3,so=(e,t,n)=>{let r=Object.keys(e);if(no(r,n))return ro(ca(sa(Object.values(e),Z),sa(Object.values(ra),Z)));let i=ua(r,n),a=a=>oa(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?oo*o(f(r,n)):Math.min(...v.map(o))})),o=(e,t)=>io.map(t=>ro(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(ra,0).concat(ia.flatMap(e=>o(e,ao))).reduce((e,t)=>t.cost<e.cost?t:e).known},co=(e,t,n)=>{let r=Object.keys(e),i=ua(r,n),a=(r,a)=>i.includes(r)&&f(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(v.map(e=>[e,d(n)])),s={};for(let e of i)s[e]=f(e,n),o[s[e]]--;r.flatMap(e=>v.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of v)for(let t of v){if(e===t)continue;let n=[c(e,t),c(t,e)],r=v.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},lo=4,uo=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,eo(e,n,t)])),a=so(n,i,t),o=no(r,t),s={};for(let e=0;e<(o?lo:1);e++)s=o?co(n,a,t):Object.fromEntries(r.map(e=>[e,to(n[e],a,i[e])])),a=Object.fromEntries(v.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,sa(t.map(e=>n[e]),aa)]:[e,a[e]]}));for(let e of ua(r,t))s[e]=f(e,t);return s},es=`URL`,ts=(e,t)=>{let n=X(e),[r]=ia;if(to(n,r)===t)return!1;let i=to(n,ra);return i===t||es.includes(i)&&es.includes(t)?!1:![i,t].includes(`D`)},ns=20,rs=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ns},is=.15,as=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ii(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<is))},os=.4,ss=.25,cs=.5,ls=.6,us=[.05,.2],ds=[.85,1],ec=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>oa(e)-oa(t))},tc=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},nc=200,rc=245,ic=e=>{let t=tc(e,us),n=tc(e,ds),r=n.map((e,n)=>e>rc?1:Y(e)-Y(t[n]));return Math.max(...n)>nc&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ac=(e,t,n,r)=>{let i=i=>ec(e,t,n,r,i);return ic(i(cs))?tc(i(ls),us):tc(i(os),[ss,.75])},oc=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(w(t,n).map((n,i)=>[n,ac(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:sc,save:cc,subscribe:lc}=R(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),uc=()=>sc().hand,dc=()=>cc({hand:uc()===`left`?`right`:`left`}),el=lc,tl=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,nl=[`NotAllowedError`,`SecurityError`],rl=e=>{let[t,n]=K.useState(`waiting`),[r,i]=K.useState(!1);return K.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(nl.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},il=e=>32*Math.max(3,e),al=250,ol=[1,2],sl=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ar*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},cl=(e,t,n,r)=>{if(t.length>0&&rs(e,t.at(-1)))return`sameSide`;let i=a(n,r);return i===null?as(e,t)?`shownSide`:null:ts(e[i],r)?`otherSide`:null},ll=({order:e,cubeSize:n,onSee:i,onDone:a,onClose:o})=>{let s=K.useRef(null),c=K.useRef(null),{state:l,isBack:u}=rl(s),d=K.useSyncExternalStore(el,uc),[f,p]=K.useState(null),h=f??(u?2:1),[g,_]=K.useState([]),[v,y]=K.useState({}),[b,x]=K.useState(null),S=e[g.length],T=S?w(n,S):[];K.useEffect(()=>{if(l!==`on`||!S)return;let e=setInterval(()=>{let e=sl(s.current,c.current,h);if(!e)return;let t=oc(e,n,S);y(uo(Object.assign({},...g,t),n)),cl(t,g,n,S)||x(null)},al);return()=>clearInterval(e)},[l,n,S,g,h]);let E=()=>{let t=sl(s.current,c.current,h);if(!t)return;let r=oc(t,n,S),o=cl(r,g,n,S);if(!b&&o){x(o);return}x(null);let l=[...g,r];i(uo(Object.assign({},...l),n)),l.length===e.length?a():_(l)},D=()=>{x(null),_(g.slice(0,-1))},O=l===`on`,k=m.howToHold[C(n)?`normal`:`mini`][S];return G.jsxs(sr,{children:[G.jsxs(`header`,{children:[G.jsx(V,{variant:`h6`,component:`h2`,children:m.sideTitle(g.length+1,m.sides[S])}),G.jsxs(`div`,{children:[O&&G.jsx(te,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":m.camera.zoom,onChange:(e,t)=>t&&p(t),children:ol.map(e=>G.jsx(de,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),G.jsx(r,{"aria-label":m.camera.close,onClick:o,children:G.jsx(se,{})})]})]}),G.jsx(tt,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:G.jsx(et,{children:O?b===`sameSide`?`${m.camera.sameSide} ${k}`:b===`shownSide`?m.camera.shownSide:b?m.camera.otherSide(m.holdColours[S]):k:m.camera[l]})}),G.jsxs(lr,{children:[G.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${h})`}}),G.jsx(`canvas`,{ref:c,width:il(n),height:il(n),hidden:!0}),O&&G.jsx(ei,{side:C(n)?S:null,children:G.jsx(ur,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:T.map(e=>G.jsx(`span`,{children:v[e]&&G.jsx(`i`,{style:t(v[e])})},e))})})]}),G.jsxs(cr,{"data-hand":d,dir:`ltr`,children:[G.jsx(U,{variant:`contained`,size:`large`,startIcon:G.jsx(tn,{}),disabled:!O,onClick:E,children:b?m.camera.takeAnyway:m.camera.take}),G.jsx(r,{"aria-label":m.camera.otherHand,title:m.camera.otherHand,onClick:dc,children:G.jsx(rn,{})}),G.jsx(U,{disabled:g.length===0,onClick:D,children:m.camera.previous})]}),G.jsxs(V,{variant:`body2`,color:`text.secondary`,children:[C(n)&&m.camera.edges,!C(n)&&g.length>0&&m.camera.anyOrder,` `,g.length===0&&`${m.camera.fit} ${m.camera.private}`,G.jsx(`span`,{children:m.camera.shiny})]})]})},ul=({isOpen:e,...t})=>G.jsx(N,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:G.jsx(ll,{...t})}),dl=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],eu=(e,t,n)=>n===0?e:eu(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),tu=e=>dl.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:eu(w(e,t),e,r)}))),nu=W.indexOf(`F`),ru=[...`RUDLB`].map(e=>W.indexOf(e)),iu=3,au=(e,t,n)=>{let r=[],i=e[nu][0].map(()=>null),a=W.map(()=>i);a[nu]=e[nu][0];let o=(c,l,u,d)=>{if(c===ru.length){let e=a.flat();r.push({stickers:e,numWrong:b(e,t),numMoved:d,numHolds:si(u)});return}let f=ru[c];for(let r of l)e[r].forEach((e,i)=>{a[f]=e,s(a.flat(),t)>n||o(c+1,l.filter(e=>e!==r),[...u,i],d+(r===f?0:1))});a[f]=i};return o(0,ru,[0],0),r},ou=(e,t)=>{let n=ni(e).map(ii),r=t>2?iu:0;for(let e=0;e<=r;e++){let[r]=au(n,t,e).filter(({numWrong:e})=>e<=ci(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},su=(e,t)=>{let n=li(e,t),r=W.every(n=>w(t,n).every(t=>e[t]));if(C(t)||!r)return n;let i=n?.stickers??e;if(!S(i,t))return n;let a=ou(e,t);return a&&(a.numWrong<b(i,t)||!S(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},cu=(e,t,n,r)=>{let i=tu(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=li(s,r);return c&&!S(c.stickers,r)?c.stickers:s},lu=H.div`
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

  ${c} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,uu=.87,du=.42,ed=[0,1],td={top:{start:[0,-2*du],row:[uu,du],column:[-.87,du]},before:{start:[-.87,-.42],row:[uu,du],column:ed},next:{start:[0,0],row:[uu,-.42],column:ed}},nd=`#16181c`,rd=.09,id=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),ad=({spots:e,place:n,stickers:r,cubeSize:i,number:a})=>{let o=id(td[n]),[s,c]=o(.5,.5),l=(...e)=>e.map(([e,t])=>o(e,t).join()).join(` `);return G.jsxs(G.Fragment,{children:[G.jsx(`polygon`,{points:l([0,0],[1,0],[1,1],[0,1]),fill:nd,stroke:nd}),e.map((e,n)=>{let[a,s]=[rd,.91].map(e=>[(n%i+e)/i,(Math.floor(n/i)+e)/i]),[c,u]=o((a[0]+s[0])/2,(a[1]+s[1])/2),{background:d}=t(r[e]);return G.jsxs(`g`,{children:[G.jsx(`polygon`,{"data-colour":r[e],points:l(a,[s[0],a[1]],s,[a[0],s[1]]),fill:d,stroke:d}),G.jsx(k,{letter:r[e],x:c,y:u,size:.7/i})]},e)}),a&&G.jsxs(`g`,{"data-number":!0,children:[G.jsx(`circle`,{cx:s,cy:c,r:.17}),G.jsx(`text`,{x:s,y:c,dy:`0.36em`,children:a})]})]})},od=({stickers:e,cubeSize:n,numbers:r={},hasSwapped:i,onSelect:a})=>G.jsx(lu,{dir:`ltr`,children:tu(n).map(o=>{let[{face:s}]=o;return G.jsxs(`figure`,{children:[G.jsx(`figcaption`,{dir:`auto`,style:C(n)?t(s):null,children:C(n)?m.onTop[s]:m.sides[s]}),G.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:t,place:o,spots:s})=>G.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":m.sides[t],"data-chosen":t in r,"data-moved":i&&t in r,onClick:()=>a(t),onKeyDown:({key:e})=>e===`Enter`&&a(t),children:G.jsx(ad,{spots:s,place:o,stickers:e,cubeSize:n,number:r[t]})},t))})]},s)})}),$=[...`FRBLUD`],sd={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},cd=(e,t,n)=>w(t,n).every(t=>e[t]),ld=({stickers:e,cubeSize:n,sides:r,wrongSpots:i,onSelect:a})=>G.jsx(rt,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":m.allSides,children:$.map(o=>{let[s,c]=sd[o],l=3/n;return G.jsxs(`g`,{role:`button`,"aria-label":m.sides[o],"data-current":r.includes(o),onClick:()=>a(o),children:[w(n,o).map((r,a)=>G.jsxs(K.Fragment,{children:[G.jsx(`rect`,{x:s+.15+a%n*l*.9,y:c+.15+Math.floor(a/n)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(r),fill:t(e[r]).background}),G.jsx(k,{letter:e[r],x:s+.15+(a%n*.9+.4)*l,y:c+.15+(Math.floor(a/n)*.9+.4)*l,size:.8*l})]},r)),G.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ud=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?m.problems.tooMany(m.colours[t],n,r):m.problems[e],dd=({stickers:e,cubeSize:t,onSolve:n})=>{let[r,a]=K.useState($[0]),[s,c]=K.useState(null),[u,p]=K.useState(null),[h,g]=K.useState(!1),[_,v]=K.useState(!1),[y,b]=K.useState(!1),[T,E]=K.useState(!1),[D,O]=K.useState(!1),[k,A]=K.useState([]),[ee,te]=K.useState(!1),[j,M]=K.useState(null),N=C(t),re=w(t,r),ae=s??re.find(t=>!e[t])??null,oe=u?.spots??[],P=h?u:null,F=$.every(n=>cd(e,t,n)),I=$.indexOf(r),L=e=>{a(e),c(null),g(!1),E(!1),O(!1),A([]),te(!1),M(null)},R=()=>{L($[0]),p(null),E(!0)},se=e=>{l(e.stickers),R(),A($.filter(t=>e.sides.includes(t))),te(!!e.isMoved)},ce=()=>{R(),M({numbers:{}})},le=n=>{let[r]=Object.keys(j.numbers);r?r===n?M({numbers:{}}):(l(cu(e,r,n,t)),M({numbers:{[n]:1,[r]:2},isDone:!0})):M({numbers:{[n]:1}})},ue=j!==null&&!j.isDone,z=j?.numbers??{},de=ue?le:L;return G.jsxs(G.Fragment,{children:[tl()&&G.jsxs(lt,{children:[G.jsx(U,{variant:`outlined`,startIcon:G.jsx(tn,{}),onClick:()=>b(!0),children:m.camera.open}),G.jsx(ul,{isOpen:y,order:$,cubeSize:t,onSee:e=>{l(e),p(null)},onDone:()=>{b(!1);let e=su(ne().stickers[t],t);e?se(e):(R(),O(!0))},onClose:()=>b(!1)})]}),G.jsx(ld,{stickers:e,cubeSize:t,sides:T?Object.keys(z):[r],wrongSpots:oe,onSelect:de}),G.jsxs(at,{"data-wrong":!!P,"aria-live":`polite`,children:[G.jsx(V,{variant:`subtitle1`,component:`h2`,children:P?m.problems.title:j?m.swap.title:ee?m.moved.title:k.length>0?m.turned.title:D?m.camera.doneTitle:T?m.compare.title:m.sideTitle(I+1,m.sides[r])}),G.jsx(tt,{children:G.jsx(et,{children:(()=>{if(P)return ud(P);if(j?.isDone)return m.swap.done;if(j)return Object.keys(z).length>0?m.swap.second:m.swap.first;if(ee)return`${m.moved.text} ${m.compare.text}`;if(k.length>0){let e=N?m.holdColours:m.sides,t=k.map(t=>e[t]).join(m.comma);return`${m.turned[N?`normal`:`mini`](t)} ${m.compare.text}`}return D?`${m.compare.text} ${m.camera.done}`:T?m.compare.text:m.howToHold[N?`normal`:`mini`][r]})()})})]}),T?G.jsx(od,{stickers:e,cubeSize:t,numbers:z,hasSwapped:j?.isDone,onSelect:de}):G.jsxs(G.Fragment,{children:[G.jsxs(it,{children:[G.jsx(ei,{side:N?r:null,children:G.jsx(st,{stickers:e,cubeSize:t,side:r,spots:re,spot:ae,wrongSpots:oe,onChoose:c})}),G.jsxs(U,{disabled:!cd(e,t,r),onClick:()=>{l(ai(e,r)),c(null),p(null)},children:[G.jsx(nn,{}),m.turnSide]})]}),G.jsx(dt,{getNumLeft:n=>d(t)-x(e,n),onPaint:e=>{ae!==null&&(i(ae,e),c(null),p(null))}})]}),G.jsx(ct,{children:G.jsxs(o,{"data-spread":`true`,children:[G.jsx(U,{onClick:()=>{window.confirm(m.confirmClear)&&(ie(),p(null),L($[0]))},children:m.clear}),F&&!T&&G.jsx(U,{onClick:R,children:m.compare.button}),F&&T&&!N&&G.jsx(U,{onClick:ue?R:ce,children:ue?m.swap.cancel:m.swap.button}),F?G.jsx(U,{variant:`contained`,disabled:_,onClick:async()=>{let r=S(e,t),i=r&&su(e,t);if(i&&!S(i.stickers,t))se(i);else if(p(r),r)r.spots.length>0&&L(f(r.spots[0],t)),g(!0);else{v(!0);try{await n()}catch(e){console.error(`Failed to solve this cube:`,e),p({id:`failed`,spots:[]}),g(!0)}v(!1)}},children:_?m.solving:m.solve}):G.jsx(U,{variant:cd(e,t,r)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(I+1),...$.slice(0,I)];L(n.find(n=>!cd(e,t,n))??n[0])},children:m.nextSide})]})})]})},ef=({onBack:t,onOpenSolution:r})=>{let{cubeSize:i,stickers:a}=K.useSyncExternalStore(p,ne);K.useEffect(()=>{i===5?en():i!==`pyraminx`&&ee()},[i]);let o=async()=>{g(await e(a[i],i)),r(i)},s=i===z,{title:c}=re.screens[s?`own${z}`:`own`];return G.jsxs(y,{children:[G.jsx(nt,{title:c,onBack:t}),G.jsxs(ut,{children:[G.jsx(ot,{children:G.jsx(u,{sizes:n,value:i,onChange:h})}),s?G.jsx(ir,{stickers:a[i],onChange:l,onClear:ie,onSolve:o}):G.jsx(dd,{stickers:a[i],cubeSize:i,onSolve:o},i)]})]})};export{ef as default};