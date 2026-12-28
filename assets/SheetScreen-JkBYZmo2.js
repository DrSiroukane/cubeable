import{$c as e,Ao as t,Au as n,Bc as r,Bi as i,Bo as a,C as o,Cu as s,Da as c,Dc as l,Dl as u,Do as d,E as f,Ec as p,Eo as m,Es as h,Fc as g,Fo as _,Gi as ee,Io as v,Jl as te,La as ne,Lo as re,Mt as ie,Na as y,Ni as b,Nl as ae,No as x,Nt as oe,Oc as se,Oo as S,Ou as ce,Pa as le,Pc as C,Ri as w,S as T,T as E,Tc as ue,To as de,Vi as D,W as O,Wo as k,Xa as et,Xo as tt,_l as A,_o as nt,_t as rt,at as j,bt as M,ct as it,d as N,dt as at,fl as ot,ft as st,fu as P,g as F,gi as ct,go as lt,gt as ut,ho as dt,ht as en,ki as tn,ko as nn,lt as rn,mo as I,mt as an,pt as on,qc as sn,rl as cn,tu as ln,u as un,ut as dn,uu as er,v as L,vo as tr,vt as nr,xc as rr,yl as ir,yo as ar}from"./index-B5oG2jhx.js";import{t as or}from"./TextField-BQ0VqkpQ.js";import{a as sr,i as cr,o as lr,s as ur,t as dr}from"./useTrainerView-nhFrbJ52.js";import{n as R,o as ei,r as ti}from"./LessonText-C3otl07w.js";import{t as ni}from"./TopBar-BMwZWKan.js";var z=d(),ri=I(z.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),ii=I(z.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),ai=I(z.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),oi=I(z.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function si(e){return m(`MuiChip`,e)}var B=de(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),V=n(ce(),1),ci=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${x(r)}`,`color${x(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return _(c,si,t)},li=tr(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>ar(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${B.avatar}`]:t.avatar},{[`& .${B.icon}`]:t.icon},{[`& .${B.deleteIcon}`]:t.deleteIcon},t.root,t[`size${x(o)}`],t[`color${x(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(nt(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...dt(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${B.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${B.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${B.icon}`]:{marginLeft:5,marginRight:-6},[`& .${B.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${B.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${B.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${B.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${B.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${B.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(y([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${B.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${B.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${B.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(y([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${B.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(y([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${B.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${B.avatar}`]:{marginLeft:4},[`& .${B.icon}`]:{marginLeft:4},[`& .${B.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${B.avatar}`]:{marginLeft:2},[`& .${B.icon}`]:{marginLeft:2},[`& .${B.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(y()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${B.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${B.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ui=tr(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function di(e){return e.key===`Backspace`||e.key===`Delete`}var ea=V.forwardRef(function(e,t){let n=lt({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:l=!1,icon:u,label:d,onClick:f,onDelete:p,onKeyDown:m,onKeyUp:h,size:g=`medium`,variant:_=`filled`,tabIndex:ee,skipFocusWhenDisabled:te=!1,slots:re={},slotProps:ie={},...y}=n,{nativeButton:b,...ae}=y,x=V.useRef(null),oe=et(x,t),se=e=>{e.stopPropagation(),p(e)},S=e=>{e.currentTarget===e.target&&di(e)&&e.preventDefault(),m&&m(e)},ce=e=>{e.currentTarget===e.target&&p&&!l&&di(e)&&p(e),h&&h(e)},C=a!==!1&&f?!0:a,w=C||p?le:s||`div`,T={...n,component:w,disabled:l,size:g,color:o,iconColor:V.isValidElement(u)&&u.props.color||o,onDelete:!!p,clickable:C,variant:_},E=ci(T),ue=w===le?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:E.focusVisible,...p&&{disableRipple:!0},...b!==void 0&&{nativeButton:b}}:{},de=null;p&&(de=c&&V.isValidElement(c)?V.cloneElement(c,{className:v(c.props.className,E.deleteIcon),onClick:se}):z.jsx(oi,{className:E.deleteIcon,onClick:se}));let D=null;r&&V.isValidElement(r)&&(D=V.cloneElement(r,{className:v(E.avatar,r.props.className)}));let O=null;u&&V.isValidElement(u)&&(O=V.cloneElement(u,{className:v(E.icon,u.props.className)}));let k={slots:re,slotProps:ie},[tt,A]=ne(`root`,{elementType:li,externalForwardedProps:{...k,...ae},ownerState:T,shouldForwardComponentProp:!0,ref:oe,className:v(E.root,i),additionalProps:{disabled:C&&l?!0:void 0,tabIndex:te&&l?-1:ee,...ue},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),f?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),S(t)},onKeyUp:t=>{e.onKeyUp?.(t),ce(t)}})}),[nt,rt]=ne(`label`,{elementType:ui,externalForwardedProps:k,ownerState:T,className:E.label});return z.jsxs(tt,{as:w,...A,children:[D||O,z.jsx(nt,{...rt,children:d}),de]})}),ta=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,na=Object.entries(E).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),ra=S.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    calc(1rem + env(safe-area-inset-bottom)) env(safe-area-inset-left);
  color: var(--text);
  background: var(--screen);

  > main {
    background: none;
  }

  @media print {
    position: static;
    overflow: visible;
    background: none;
    padding: 0;

    /* Only the pages, whatever else is on the screen. */
    > :not(main) {
      display: none;
    }
  }
`,ia=S.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.65rem 0.75rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);

  > div {
    max-width: 100%;
  }
`,aa=S.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,oa=S(ti)`
  /* Self-contained light-paper tokens so printing from dark mode never loses pills or borders. */
  --text: #141e2e;
  --text-muted: #4b5a70;
  --line: #cbd5e1;
  --border: #d5dfec;
  --border-strong: #94a3b8;
  --surface-subtle: #edf2f8;
  --surface-tint: #f7f9fc;
  --soft: rgba(20, 40, 70, 0.08);
  --sticker-line: #475569;

  /* Default puzzle accent (3x3, 2x2): cobalt. */
  --accent: #1d4ed8;
  --accent-soft: #eaf1fd;
  --accent-border: #bfd4f6;

  --part-plain: rgba(20, 30, 46, 0.62);
  --part-hand-r: #7b1fa2;
  --part-hand-l: #006b5f;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  &[data-accent="big"] {
    --accent: #0369a1;
    --accent-soft: #e8f4fb;
    --accent-border: #b6dcf2;
  }
  &[data-accent="pyraminx"] {
    --accent: #047857;
    --accent-soft: #e7f6f0;
    --accent-border: #b2e2cf;
  }
  &[data-accent="skewb"] {
    --accent: #b45309;
    --accent-soft: #fdf3e4;
    --accent-border: #f3d2a2;
  }
  &[data-accent="square1"] {
    --accent: #6d28d9;
    --accent-soft: #f2ecfe;
    --accent-border: #d5c1fb;
  }
  &[data-accent="megaminx"] {
    --accent: #be185d;
    --accent-soft: #fdeef5;
    --accent-border: #f6c3da;
  }
  &[data-accent="blind"] {
    --accent: #3730a3;
    --accent-soft: #eceffd;
    --accent-border: #c3caf9;
  }

  /* Ink-saver softens tinted fills and the stickers that do not matter, for printing at
     home or for a class. */
  &[data-ink-saver="true"] {
    --surface-subtle: #ffffff;
    --surface-tint: #ffffff;
    --accent-soft: #ffffff;
    --border: #cbd5e1;

    ${na}
  }

  box-sizing: border-box;
  max-width: 54rem;
  margin: 0 auto 1.5rem;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  border-top: 4px solid var(--accent);
  color: var(--text);
  background: #ffffff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.22);
  font-size: 1rem;
  line-height: 1.42;
  /* Browsers leave out the backgrounds on paper otherwise. */
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;

  h2 {
    margin: 0;
    font-size: 1.15em;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 1.25;
  }

  ul {
    margin: 0.35rem 0 0;
    padding-inline-start: 1.15rem;
  }

  code {
    font-family: ${ta};
    font-size: 0.93em;
    font-weight: 600;
    letter-spacing: -0.015em;
    background: var(--surface-subtle);
    box-shadow: inset 0 0 0 1px var(--border);
    border-radius: 0.3rem;
    padding: 0.06rem 0.3rem;
    white-space: nowrap;
  }

  /* Calm micro-swatch inline colour pills instead of harsh solid colour blocks. */
  [data-theme="light"] && [data-colour]:not(code *) {
    display: inline-flex;
    align-items: center;
    gap: 0.28em;
    padding: 0.01em 0.38em 0.01em 0.3em;
    border-radius: 0.32em;
    background: var(--surface-tint);
    box-shadow: inset 0 0 0 1px var(--border);
    color: var(--text);
    font-weight: 600;
    line-height: 1.3;
    vertical-align: baseline;
  }

  [data-theme="light"] && [data-colour]:not(code *)::before {
    content: "";
    display: inline-block;
    flex: none;
    width: 0.62em;
    height: 0.62em;
    border-radius: 0.16em;
    box-shadow: inset 0 0 0 0.6px rgba(20, 30, 46, 0.32);
  }
  [data-theme="light"] && [data-colour="white"]:not(code *)::before {
    background: #ffffff;
  }
  [data-theme="light"] && [data-colour="yellow"]:not(code *)::before {
    background: #ffe500;
  }
  [data-theme="light"] && [data-colour="green"]:not(code *)::before {
    background: #0a8a2a;
  }
  [data-theme="light"] && [data-colour="blue"]:not(code *)::before {
    background: #1450d8;
  }
  [data-theme="light"] && [data-colour="orange"]:not(code *)::before {
    background: #ff8c00;
  }
  [data-theme="light"] && [data-colour="red"]:not(code *)::before {
    background: #dc2626;
  }

  /* When B&W / colourblind symbols are active, show the accessible shape instead of a square dot. */
  [data-signs="true"] && [data-colour]:not(code *)::before {
    width: auto;
    height: auto;
    border-radius: 0;
    background: none;
    box-shadow: none;
    font-size: 0.85em;
    line-height: 1;
  }

  [data-on-paper] {
    display: none;
  }

  > section:not([data-group]) {
    display: grid;
    grid-template-columns: 4.8rem minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
    padding: 0.75rem 0;
    border-top: 1px solid var(--border);
    break-inside: avoid;
  }

  /* The cases are below, over the whole width, in as many columns as fit in. */
  > section[data-layout="wide"] > div:nth-of-type(1) {
    grid-column: 2 / -1;
  }
  > section[data-layout="wide"] > div:last-child {
    grid-column: 1 / -1;
    grid-auto-flow: row;
    grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
  }

  @media (min-width: 48rem) {
    display: flex;
    flex-direction: column;
    aspect-ratio: 210 / 297;
    padding: 2rem 2.75rem 1.75rem;

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 5.5rem minmax(0, 1.25fr) minmax(0, 1fr);
      gap: 1.15rem;
      align-items: center;
    }
    > section[data-layout="half"] {
      grid-template-columns: 5.5rem minmax(0, 1fr) minmax(0, 1.15fr);
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    aspect-ratio: auto;
    /* Less than what is left of A4 and of letter paper, so that nothing ever goes on
    to a page of its own. */
    min-height: 245mm;
    max-width: none;
    margin: 0;
    padding: 1.2mm 0 0;
    border-radius: 0;
    border-top-width: 1.2mm;
    box-shadow: none;
    font-size: 9pt;
    line-height: 1.25;

    :dir(rtl) & {
      line-height: 1.35;
    }

    ul {
      margin-top: 0.8mm;
    }

    code {
      padding: 0.15mm 0.9mm;
      border-radius: 0.8mm;
    }

    &[data-ink-saver="true"] {
      border-top-width: 0.8mm;
    }

    & + & {
      break-before: page;
    }
    [data-on-paper] {
      display: revert;
    }

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 18mm minmax(0, 1.45fr) minmax(0, 1fr);
      gap: 2.8mm;
      align-items: center;
      padding: 1.2mm 0;
    }
    > section[data-layout="half"] {
      grid-template-columns: 18mm minmax(0, 1fr) minmax(0, 1.15fr);
    }
    > section[data-layout="wide"] {
      row-gap: 1.2mm;
    }
    > section[data-layout="wide"] svg {
      max-width: 23mm;
    }
    > section[data-layout="wide"] svg[data-is-wide="true"] {
      max-width: 40mm;
    }
  }

  /* A4 is longer than letter paper. */
  @media print and (min-height: 290mm) {
    min-height: 268mm;
  }
`,sa=S.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  padding: 0.35rem 0 0.55rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);

  @media print {
    padding: 0.8mm 0 1.4mm;
    margin-bottom: 1.2mm;
  }
`,ca=S.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;

  > span:first-of-type {
    flex: none;
    display: grid;
    place-items: center;
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 0.45rem;
    background: var(--accent-soft);
    border: 1px solid var(--accent-border);
    padding: 0.25rem;
    box-sizing: border-box;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  > div {
    min-width: 0;
  }

  h1,
  p {
    margin: 0;
    font-size: 1.38em;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  @media print {
    gap: 2mm;

    > span:first-of-type {
      width: 7mm;
      height: 7mm;
      padding: 0.8mm;
      border-radius: 1.4mm;
    }
    h1,
    p {
      font-size: 1.28em;
    }
  }
`,la=S.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,ua=S.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,da=S.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,eo=S.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,H=S.div`
  padding: 0.55rem 0.75rem;
  margin-bottom: 0.55rem;
  border-radius: 0.5rem;
  background: var(--surface-tint);
  border: 1px solid var(--border);

  @media print {
    padding: 1.3mm 2.4mm;
    margin-bottom: 1.3mm;
    border-radius: 1.6mm;
  }
`,U=S.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,to=S.div`
  padding-bottom: 0.45rem;
  font-size: 0.94em;
  color: var(--text-muted);

  p {
    margin: 0 0 0.18rem;
  }
  p:last-child {
    margin-bottom: 0;
  }

  @media print {
    padding-bottom: 1mm;
    font-size: 0.9em;
  }
`,no=S.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  margin-top: 0.15rem;
  padding: 0.06em 0.45em;
  border-radius: 0.3em;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 0.9em;
  font-weight: 600;

  &::before {
    content: "";
    width: 0.7em;
    height: 0.7em;
    border-radius: 0.15em;
    border: 2px solid #b0127a;
    background: #ffffff;
    box-sizing: border-box;
  }
`,ro=S.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.65rem;
  padding-top: 0.35rem;
  margin-top: 0.35rem;
  border-top: 1px dashed var(--border);
  font-size: 0.85em;
  color: var(--text-muted);

  > strong {
    font-size: 0.9em;
    color: var(--text);
    text-decoration: none;
  }

  > span {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    white-space: nowrap;
  }

  @media print {
    padding-top: 0.9mm;
    margin-top: 0.9mm;
    font-size: 0.82em;
  }
`,W=S.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;
  align-items: center;

  svg {
    display: block;
    width: 100%;
    max-width: 6rem;
    margin: 0 auto;
  }
  > svg {
    grid-column: span 3;
    max-width: 8.2rem;
  }
  > ul {
    grid-column: span 3;
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: 0.3rem 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.92em;
  }
  figure {
    grid-column: span 2;
    align-self: start;
    margin: 0;
    text-align: center;
  }
  figcaption {
    font-size: 0.86em;
    line-height: 1.25;
    text-wrap: balance;
    margin-top: 0.15rem;
  }

  @media (min-width: 48rem) {
    grid-template-columns: 1.25fr 1.85fr repeat(3, 1.15fr);

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
  }

  @media print {
    grid-template-columns: 1.25fr 1.85fr repeat(3, 1.15fr);
    gap: 1.5mm;

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
    svg {
      max-width: 16mm;
    }
    svg[data-is-wide="true"] {
      max-width: 28mm;
    }
    > svg {
      max-width: 23mm;
    }
    > svg[data-is-wide="true"] {
      max-width: 30mm;
    }
  }
`,io=S.figure`
  margin: 0;
  padding: 0.35rem 0.25rem;
  border-radius: 0.45rem;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  text-align: center;

  svg {
    display: block;
    width: 100%;
    max-width: 4.4rem;
    margin: 0 auto;
  }
  figcaption {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.18rem;
    margin-top: 0.22rem;
    padding: 0.06rem 0.35rem;
    border-radius: 999px;
    background: #e6f5ed;
    color: #0b6e3c;
    font-size: 0.72em;
    font-weight: 700;
    line-height: 1.2;
  }

  @media print {
    padding: 1mm 0.8mm;
    border-radius: 1.4mm;

    svg {
      max-width: 14.5mm;
    }
  }
`,ao=S.h2`
  display: flex;
  align-items: center;
  gap: 0.45rem;

  > span {
    flex: none;
    display: inline-grid;
    place-items: center;
    min-width: 1.45em;
    height: 1.45em;
    padding: 0 0.25em;
    box-sizing: border-box;
    border-radius: 0.35em;
    background: var(--accent);
    color: #ffffff;
    font-size: 0.78em;
    font-weight: 700;
    line-height: 1;
  }
`,oo=S.div`
  margin-top: 0.4rem;
  padding: 0.32rem 0.55rem;
  border-radius: 0.38rem;
  border-inline-start: 3px solid var(--callout-accent);
  background: var(--callout-bg);
  font-size: 0.88em;
  line-height: 1.32;

  &[data-kind="watchOut"] {
    --callout-accent: #d97706;
    --callout-bg: #fffbeb;
  }
  &[data-kind="stuck"] {
    --callout-accent: #2563eb;
    --callout-bg: #eff6ff;
  }
  &[data-kind="tip"] {
    --callout-accent: #7c3aed;
    --callout-bg: #f5f3ff;
  }

  [data-ink-saver="true"] & {
    background: #ffffff;
    border: 1px solid var(--border);
    border-inline-start: 3px solid var(--callout-accent);
  }

  > strong {
    color: var(--callout-accent);
    text-decoration: none;
    margin-inline-end: 0.35em;
  }

  @media print {
    margin-top: 1mm;
    padding: 0.9mm 1.8mm;
    border-radius: 1mm;
    font-size: 0.84em;
    line-height: 1.24;
  }
`,so=S.aside`
  padding: 0.55rem 0.7rem;
  border-radius: 0.45rem;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  font-size: 0.88em;
  line-height: 1.35;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h3 {
    margin: 0 0 0.25rem;
    font-size: 0.95em;
    font-weight: 700;
    color: var(--accent);
  }

  ul {
    margin: 0;
    padding-inline-start: 1.05rem;
  }

  li {
    margin-bottom: 0.15rem;
  }
  li:last-child {
    margin-bottom: 0;
  }

  @media print {
    padding: 2mm 2.8mm;
    border-radius: 1.8mm;
  }
`,co=S.div`
  margin: 0.25rem 0 0.15rem;
  font-weight: 700;

  code {
    font-size: 1.02em;
    white-space: normal;
    padding: 0.12rem 0.45rem;

    span {
      white-space: nowrap;
    }
  }
  small {
    display: inline-block;
    margin-inline-start: 0.5rem;
    font-size: 0.85em;
    font-weight: 500;
    color: var(--text-muted);
  }
`,lo=S.div`
  display: grid;
  /* On a phone, below the rest. */
  grid-column: 1 / -1;
  grid-auto-flow: column;
  grid-auto-columns: minmax(min-content, 1fr);
  gap: 0.5rem;

  &[data-is-square="true"] {
    grid-auto-flow: row;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 7.5rem;
    margin: 0 auto 0.2rem;
  }
  figcaption {
    font-size: 0.86em;
    line-height: 1.25;
    text-wrap: balance;
  }
  /* Side by side on a phone, the long moves need two lines. */
  figcaption code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }
  [data-flat="true"] {
    ${O}
  }
  [data-is-dense="true"] > section > & svg {
    max-width: 5.2rem;
  }
  /* With a hidden side next to it, the cube itself stays about as big. */
  svg[data-is-open] {
    max-width: 9rem;
  }
  [data-is-dense="true"] > section > & svg[data-is-open] {
    max-width: 6.5rem;
    max-height: 7.5rem;
  }

  @media (min-width: 48rem) {
    grid-column: auto;
  }
  @media print {
    grid-column: auto;
    gap: 1.6mm;

    svg {
      max-width: 21mm;
      margin-bottom: 0.5mm;
    }
    [data-is-dense="true"] > section > & svg {
      max-width: 16.5mm;
    }
    svg[data-is-open] {
      max-width: 24mm;
    }
    [data-is-dense="true"] > section > & svg[data-is-open] {
      max-width: 19mm;
      max-height: 22mm;
    }
    figcaption {
      font-size: 0.84em;
      line-height: 1.18;
    }
  }
`,uo=S.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,es=S.section`
  padding: 0.5rem 0;
  border-top: 1px solid var(--border);
  break-inside: avoid;

  > h2 {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
  }

  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 0.55rem 0.75rem;
    margin: 0;
    padding: 0.45rem 0 0;
    list-style: none;
  }
  && > ul > li:not([data-info-card="true"]) {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.4rem 0.5rem;
    border-radius: 0.45rem;
    background: var(--surface-tint);
    border: 1px solid var(--border);
    break-inside: avoid;
  }
  && > ul > li > svg {
    flex: none;
    width: 4.1rem;
    height: auto;
    --sticker-line: #444c58;
  }
  [data-has-few="true"] > & > ul > li > svg {
    width: 6.5rem;
  }
  /* Two layers beside each other. */
  &&[data-is-wide="true"] > ul > li > svg {
    width: 8rem;
  }
  ${O}
  p {
    margin: 0 0 0.15rem;
    font-weight: 700;
    font-size: 0.94em;
    line-height: 1.2;
  }
  /* What is in brackets stays together. */
  code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    flex: 0 1 auto;
    padding: 1mm 0;

    > h2 {
      font-size: 1.04em;
    }
    && > ul {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.1mm 2mm;
      padding: 0.9mm 0 0;
    }
    && > ul > li:not([data-info-card="true"]) {
      gap: 1.6mm;
      padding: 0.9mm 1.5mm;
      border-radius: 1.2mm;
      line-height: 1.15;
    }
    && > ul > li > svg {
      width: 13.5mm;
    }
    p {
      margin-bottom: 0.4mm;
      font-size: 0.9em;
      line-height: 1.15;
    }
    code {
      padding: 0.2mm 0.8mm;
      font-size: 0.86em;
    }
    [data-is-roomy="true"] > & {
      font-size: 9.4pt;

      > ul > li:not([data-info-card="true"]) {
        padding: 1.5mm 2mm;
      }
      > ul > li > svg {
        width: 17mm;
      }
      code {
        padding: 0.25mm 0.9mm;
        font-size: 0.88em;
      }
    }
    [data-has-few="true"] > && > ul {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2.5mm;
    }
    [data-has-few="true"] > & {
      > ul > li:not([data-info-card="true"]) {
        gap: 3mm;
        padding: 2.4mm 3mm;
      }
      > ul > li > svg {
        width: 34mm;
      }
      p {
        margin-bottom: 1mm;
      }
    }
    &&[data-is-wide="true"] {
      > ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.6mm 2.6mm;
      }
      > ul > li > svg {
        width: 34mm;
      }
    }
    /* Anchored cleanly inside the top-right corner of the card. */
    && > ul > li:not([data-info-card="true"]) > div {
      flex: 1;
      min-width: 0;
      position: relative;
      padding-inline-end: 4mm;
    }
    && > ul > li:not([data-info-card="true"]) > div::after {
      content: "";
      position: absolute;
      top: 0.15mm;
      inset-inline-end: 0;
      width: 2.8mm;
      height: 2.8mm;
      background: #ffffff;
      border: 0.3mm solid var(--border-strong);
      border-radius: 0.6mm;
    }
  }
`,ts=S.div`
  padding-bottom: 0.5rem;

  ol {
    margin: 0;
    padding-inline-start: 1.35rem;
  }
  li {
    margin-bottom: 0.22rem;
  }
  figure {
    margin: 0.75rem 0 0;
    padding: 0.45rem;
    border-radius: 0.5rem;
    background: var(--surface-tint);
    border: 1px solid var(--border);
    --sticker-line: #444c58;
  }
  svg {
    max-height: none;
    margin-bottom: 0.25rem;
  }
  figcaption {
    font-size: 0.84em;
    line-height: 1.28;
    color: var(--text-muted);
    text-align: center;
  }

  @media (min-width: 48rem) {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: 1.15rem;
    align-items: center;

    figure {
      margin: 0;
    }
  }
  @media print {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
    gap: 4.5mm;
    align-items: center;
    padding-bottom: 2mm;

    figure {
      margin: 0;
      padding: 2mm;
      border-radius: 2mm;
    }
  }
`,ns=S.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.2rem 0.75rem;
  margin-top: 0.2rem;
  font-size: 0.88em;
  font-weight: 600;
  color: var(--text);

  > span {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
  }

  > span[data-kind="buffer"]::before {
    content: "";
    width: 0.7em;
    height: 0.7em;
    border: 1.5px solid var(--text);
    border-radius: 0.15em;
    box-sizing: border-box;
  }

  > span[data-kind="swap"]::before {
    content: "";
    width: 0.75em;
    height: 0.75em;
    border: 1.5px dashed var(--text);
    border-radius: 50%;
    box-sizing: border-box;
  }
`,rs=S.section`
  padding: 0.55rem 0;
  border-top: 1px solid var(--border);

  p {
    margin: 0.2rem 0;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.15rem 1rem;
  }
  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
    gap: 0.32rem 0.65rem;
    margin: 0;
    padding: 0.4rem 0;
    list-style: none;
  }
  && > ul[data-is-wide],
  && > ul[data-has-examples] {
    grid-template-columns: minmax(0, 1fr);
  }
  && > ul[data-has-points] {
    display: block;
    padding-inline-start: 1.2rem;
    list-style: disc;

    > li {
      display: list-item;
    }
  }
  [data-has-examples] > li {
    flex-wrap: wrap;
    gap: 0.3rem 0.85rem;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    break-inside: avoid;
  }
  li code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    flex: auto;
    justify-content: center;
    padding: 1.5mm 0;

    &[data-is-pairs="true"] {
      justify-content: flex-start;
    }

    && > ul {
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 1.1mm 2mm;
      padding: 1.5mm 0;
    }
    && > ul[data-columns="4"] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    && > ul[data-columns="3"] {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    && > ul[data-is-wide] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    && > ul[data-has-examples] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`,is=S.ul`
  &&& {
    display: block;
    columns: 14rem;
    column-gap: 1rem;
    margin: 0;
    padding: 0.35rem 0;
    list-style: none;
    font-size: 0.9rem;
  }
  &&& li {
    display: flex;
    align-items: baseline;
    gap: 0.35rem;
    padding: 0.16rem 0.25rem;
    border-radius: 0.2rem;
  }
  &&& li:nth-of-type(even):not([data-group-head="true"]) {
    background: var(--surface-tint);
  }
  &&& li[data-group-head="true"] {
    margin-top: 0.3rem;
    padding: 0.1rem 0.3rem;
    background: var(--accent-soft);
    border-bottom: 1px solid var(--accent-border);
    color: var(--accent);
    font-weight: 700;
    font-size: 0.85em;
    letter-spacing: 0.04em;
    break-after: avoid;
  }
  &&& li[data-group-head="true"]:first-of-type {
    margin-top: 0;
  }
  b {
    flex: none;
    width: 1.65rem;
    font-family: ${ta};
    font-weight: 700;
  }
  code {
    padding: 0;
    background: none;
    box-shadow: none;
    font-weight: 500;
  }

  @media print {
    &&& {
      columns: 4;
      column-gap: 3mm;
      font-size: 6.9pt;
      line-height: 1.12;
      padding: 0.8mm 0;
    }
    &&& li {
      gap: 0.8mm;
      padding: 0.14mm 0.6mm;
    }
    &&& li[data-group-head="true"] {
      margin-top: 0.7mm;
      padding: 0.15mm 0.8mm;
      font-size: 6.8pt;
    }
    b {
      width: 4.5mm;
    }
    /* The box to tick. */
    li:not([data-group-head="true"])::after {
      content: "";
      flex: none;
      width: 2mm;
      height: 2mm;
      margin-inline-start: auto;
      background: #ffffff;
      border: 0.25mm solid var(--border-strong);
      border-radius: 0.45mm;
    }
  }
`,as=S.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  padding-top: 0.5rem;

  figure {
    margin: 0;
    padding: 0.35rem;
    border-radius: 0.45rem;
    background: var(--surface-tint);
    border: 1px solid var(--border);
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 6.2rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.86em;
    line-height: 1.25;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media print {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2mm;
    padding-top: 1.2mm;

    figure {
      padding: 1.2mm;
      border-radius: 1.4mm;
    }
    svg {
      max-width: 19mm;
      margin-bottom: 0.6mm;
    }
  }
`,os=S.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ss=S.aside`
  margin-top: 0.65rem;
  padding: 0.55rem 0.75rem;
  border-radius: 0.5rem;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  break-inside: avoid;

  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.25rem 0.75rem;
    margin-bottom: 0.35rem;
  }

  h3 {
    margin: 0;
    font-size: 0.88em;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--accent);
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.84em;
  }

  li {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  li::before {
    content: "";
    width: 0.85em;
    height: 0.85em;
    border-radius: 0.18em;
    background: #ffffff;
    border: 1.2px solid var(--border-strong);
    box-sizing: border-box;
  }

  > footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 1.25rem;
    margin-top: 0.4rem;
    padding-top: 0.35rem;
    border-top: 1px dashed var(--border);
    font-size: 0.82em;
    color: var(--text-muted);
  }

  @media print {
    margin-top: 1.2mm;
    padding: 1.3mm 2.4mm;
    border-radius: 1.5mm;
    font-size: 0.86em;

    > header {
      margin-bottom: 0.7mm;
    }
    ul {
      gap: 0.4mm 3mm;
    }
    > footer {
      margin-top: 0.9mm;
      padding-top: 0.8mm;
    }
  }
`,cs=S.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ls=S.footer`
  margin-top: auto;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem 0.75rem;
  font-size: 0.78em;
  color: var(--text-muted);

  > div:first-of-type {
    flex: 1 1 11rem;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.15rem 0.65rem;
    overflow-wrap: anywhere;
  }

  strong {
    color: var(--text);
    text-decoration: none;
    font-weight: 700;
  }

  @media print {
    flex-wrap: nowrap;
    padding-top: 1mm;
    margin-top: auto;
    gap: 3mm;
    font-size: 0.75em;
  }
`,us=S.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  margin-inline-start: auto;

  span {
    min-width: 0;
    max-width: 11rem;
    text-align: end;
    line-height: 1.2;
    font-size: 0.92em;
  }

  svg {
    flex: none;
    display: block;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0.15rem;
    background: #ffffff;
    border: 1px solid var(--border);
    border-radius: 0.25rem;
    box-sizing: border-box;
  }

  @media print {
    flex: none;
    gap: 1.8mm;

    svg {
      width: 13.5mm;
      height: 13.5mm;
      padding: 0.7mm;
      border-radius: 1mm;
    }
  }
`,ds=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ec=(e,t)=>{let n=new Map(rr(t).shown.map(ue));return{size:3,stickers:Object.entries(l(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:ds(r,`L`,`R`),row:ds(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},tc=[`topCorners`,`winterTop`],nc=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=V.useMemo(()=>{if(dr(r))return null;let e=P(er(n));return tc.includes(t)?ec(e,t):ut(t)?en(e,t):null},[t,n,r]);return i?z.jsx(sr,{figure:i}):z.jsx(un,{trainerCase:e})},rc=({group:{lessonId:e,cases:t},extraCard:n})=>z.jsxs(es,{"data-group":!0,"data-is-wide":t[0].cubeSize===g,children:[z.jsxs(`h2`,{children:[cr(e),` `,z.jsx(j,{children:rt(e)})]}),z.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return z.jsxs(`li`,{children:[z.jsx(nc,{sheetCase:e}),z.jsxs(`div`,{children:[z.jsxs(`p`,{children:[i.cases[t],` `,z.jsx(j,{children:st(t)})]}),z.jsx(R,{children:`\`${n}\``})]})]},t)}),n&&z.jsxs(so,{as:`li`,"data-info-card":`true`,children:[z.jsx(`h3`,{children:n.title}),z.jsx(`ul`,{children:n.items.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})]})]})]}),G={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ic={L:1.25,R:1.25,D:1.35},ac=Math.PI-.35,oc=3*Math.PI/4,sc=(e,t)=>e===`B`?ac:t===`F`?ic[e]:oc,cc={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},lc={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},uc=(e,t)=>[0,1,2].find(n=>G[e][n]===0&&G[t][n]===0),dc=(e,t,n)=>t.filter(t=>t!==lc[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),K=34*Math.PI/180,el=28*Math.PI/180,q=1.5,J=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(el)-t*Math.cos(el)],tl=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>G[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,J(s,r)})},nl=e=>[-1.15,1.15].map(t=>J([q-q/e,t,q],K)),rl=e=>J(G[e].map(e=>e*q),K),il=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+G[n][t],0)),al=(e,t,n)=>Object.entries(l(P(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=il(Object.values(r)),a=n===3?1:q/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),ol=`-`,sl=(e,t,n)=>{let{PLACES:r,turnColours:i}=ln(n),a=i(r.map(({piece:e,face:n})=>t(p(e),n)?n:ol).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*q/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===ol?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-q)}))},cl=({face:e,centre:t})=>t.map((t,n)=>G[e][n]===0?t:G[e][n]*q),ll=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ul=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},dl=(e,t)=>{let n=ll(e),r=ul(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},eu=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),tu=(e,t,n)=>{let r=ll(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>eu(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},nu=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*q/i,c=cl({face:t,centre:r}),l=e=>q-c.reduce((t,n,r)=>t+n*G[e][r],0),u=dc(t,o,l),d=l(u),f=sc(t,u),p=(e,n)=>J(c.map((r,i)=>{let[a,o]=[G[t][i],G[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===uc(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ru=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-K:K,o=cc[n?`left`:`right`],s=new Map(t.map(ue)),c=(r>3?sl:al)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:tu(dl(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>nu(e,r,a,o)),sides:o.map(e=>({key:e,points:tl(e,G[e].map(e=>e*q),q,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=cl({face:e,centre:t});return{...n,face:e,points:tl(e,i,1.29/r,a),centre:J(i,a)}})}},Y=`#16202c`,X=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),iu=({turn:e,size:t})=>{let n=nl(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return z.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[z.jsx(`path`,{d:c,stroke:Y,strokeWidth:.42}),z.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},au=[`U`,`F`,`R`],ou={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},su=({letter:e,x:t,y:n,isOutside:r})=>z.jsxs(z.Fragment,{children:[r&&z.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:Y,strokeWidth:.07}),z.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:Y,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),cu=({page:e,size:t})=>z.jsxs(`g`,{"data-page":e.face,children:[z.jsx(`polygon`,{points:X(e.points),fill:f.line,stroke:f.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>z.jsx(`polygon`,{points:X(n),fill:o[t]??f.hidden,stroke:t?Y:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>z.jsx(oe,{letter:n,x:r,y:i,size:2.1/t},e))]}),lu=[-2.36,-2.36,2.36,2.36],uu=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=lu.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},Z=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:s,hasLetters:c})=>{let{sides:l,stickers:u,pages:d}=ru(e,t,{isLeft:n,size:r,open:a}),f=uu(d);return z.jsxs(`svg`,{viewBox:c?`-3.25 -2.5 6.2 5.6`:f.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>z.jsx(cu,{page:e,size:r},e.key)),l.map(({key:e,points:t})=>z.jsx(`polygon`,{points:X(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:t,points:n})=>z.jsx(`polygon`,{"data-sticker":t??`hidden`,points:X(n),fill:o[t]??`#5b616b`},e)),!c&&u.map(({key:e,letter:t,centre:[n,i]})=>z.jsx(oe,{letter:t,x:n,y:i,size:2.1/r},e)),c&&au.map(e=>{let[t,n]=rl(e);return z.jsx(su,{letter:e,x:t,y:n},e)}),c&&Object.entries(ou).map(([e,[t,n]])=>z.jsx(su,{letter:e,x:t,y:n,isOutside:!0},e)),s&&z.jsx(iu,{turn:s,size:r})]})},du=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=lr(e),o=n.length>0||r.length>0;return z.jsxs(ts,{children:[z.jsx(`ol`,{children:t.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:w.blind.plan[e]})},e))}),z.jsxs(`figure`,{children:[z.jsx(ur,{letterKind:e,title:a,buffers:n,swaps:r}),z.jsxs(`figcaption`,{children:[z.jsx(R,{children:i}),o&&z.jsxs(ns,{children:[n.length>0&&z.jsx(`span`,{"data-kind":`buffer`,children:w.letterNet.buffer}),r.length>0&&z.jsx(`span`,{"data-kind":`swap`,children:w.letterNet.swap})]})]})]})]})},ed=({title:e,moves:t})=>z.jsxs(co,{children:[e,` `,z.jsx(R,{children:`\`${t}\``})]}),td=({children:e})=>z.jsx(`code`,{dir:`ltr`,children:e}),nd=({before:e,parts:t})=>z.jsxs(td,{children:[e&&z.jsxs(`span`,{children:[M(e),`: `]}),z.jsxs(`span`,{children:[`[`,t.map(M).join(`, `),`]`]})]}),rd=({groups:e})=>z.jsx(td,{children:e.map((e,t)=>z.jsxs(V.Fragment,{children:[t>0&&` `,z.jsx(`span`,{children:e.includes(` `)?`(${M(e)})`:M(e)})]},t))}),id=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=b[e].steps.watch;return z.jsx(as,{children:r.map((e,r)=>z.jsxs(`figure`,{children:[z.jsx(Z,{setup:e,shown:t,open:n,size:3,label:w.cube}),z.jsx(`figcaption`,{children:z.jsx(R,{children:i[r]})})]},e))})},ad=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=w.blind.pairs;return z.jsxs(rs,{"data-group":!0,children:[z.jsx(`h2`,{children:n}),z.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),z.jsx(`h2`,{children:i}),z.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>z.jsxs(`li`,{children:[z.jsx(`span`,{dir:`ltr`,children:z.jsx(R,{children:`{${e}} {${t}}`})}),z.jsx(nd,{...r}),z.jsx(rd,{groups:n})]},e+t))}),z.jsx(`p`,{children:z.jsx(R,{children:w.openSide})}),z.jsx(id,{...t})]})},od=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=w;return z.jsxs(rs,{"data-group":!0,"data-is-pairs":`true`,children:[z.jsx(`h2`,{children:t}),z.jsxs(`p`,{children:[z.jsx(R,{children:a.pairs.start(n)}),` `,z.jsx(R,{children:a.pairs.table})]}),z.jsx(is,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return z.jsxs(V.Fragment,{children:[r&&z.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),z.jsxs(`li`,{dir:`ltr`,children:[z.jsx(`b`,{children:e}),` `,z.jsx(nd,{...t})]})]},e)})}),r&&z.jsx(ed,{title:a.repair,moves:r})]})},sd=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=w;return z.jsxs(rs,{"data-group":!0,children:[z.jsx(`h2`,{children:t}),z.jsxs(`header`,{children:[z.jsxs(`p`,{children:[z.jsx(R,{children:u.places(r,i)}),u.notes[n]&&z.jsxs(z.Fragment,{children:[` `,z.jsx(R,{children:u.notes[n]})]})]}),z.jsx(ed,{title:u.swap,moves:a})]}),z.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>z.jsxs(`li`,{children:[z.jsx(R,{children:`{${e}}`}),t?z.jsx(td,{children:M(t)}):z.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&z.jsxs(z.Fragment,{children:[z.jsxs(`p`,{children:[z.jsx(R,{children:u.own}),` `,u.trade,l.map(([e,t])=>z.jsx(os,{children:z.jsx(R,{children:`{${e}} ⇄ {${t}}`})},e))]}),z.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>z.jsxs(`li`,{children:[z.jsx(R,{children:`{${e}}`}),z.jsx(rd,{groups:t})]},e))})]}),o&&z.jsx(ed,{title:u.repair,moves:o})]})},cd=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},ld=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=lr(r===`mini`?`both`:r),l=on(e),u=!a||l.length>0,d=a?od:sd,{buffers:f,swaps:p}=cd(e);return z.jsxs(z.Fragment,{children:[n===0&&z.jsxs(z.Fragment,{children:[z.jsx(du,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&z.jsxs(H,{children:[z.jsx(U,{children:w.notationKey}),z.jsxs(uo,{children:[!a&&z.jsx(`li`,{children:z.jsx(R,{children:w.blind.table})}),l.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${w.otherLetters[e]}`})},e))]})]}),a&&z.jsx(ad,{examples:o,pictures:s})]}),t.sections.map(e=>z.jsx(d,{section:e,title:c[e.name]},e.name))]})},ud=te.filter(e=>`UFRLHJ`.includes(e)),dd=u.filter(e=>e.includes(`R`)),ef=()=>{let{letters:e,moves:t}=w.megaminx;return z.jsxs(W,{children:[z.jsx(T,{setup:``,shown:u,look:`front`,letters:ud}),z.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>z.jsxs(`figure`,{children:[z.jsx(T,{setup:``,shown:dd,look:`side`,turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t[e]})})]},e)),z.jsxs(`figure`,{children:[z.jsx(T,{setup:`R2'`,shown:dd,look:`side`,turn:`side`}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t.twice})})]})]})},tf=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],Q=new Uint8Array(512),nf=new Uint8Array(256);for(let e=0,t=1;e<255;e++)Q[e]=t,Q[e+255]=t,nf[t]=e,t=t<<1^(t&128?285:0);var rf=(e,t)=>e&&t?Q[nf[e]+nf[t]]:0,af=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=Q[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=rf(t[n],r);t=e}return t},of=(e,t)=>{let n=af(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=rf(n[i+1],e)}return r},sf=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},cf=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},lf=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],uf=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},df=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},ep=e=>{let t=new TextEncoder().encode(e),n=tf.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=sf(t,a),l=[...c,...of(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<lf.length;e++){let t=u.map(e=>e.slice()),n=lf[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);uf(t,i,cf(e));let r=df(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},tp=e=>{let{size:t,matrix:n}=ep(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:np,bottom:rp}=C,ip={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(np.slice(0,6)+rp.slice(0,6))].map(r),isWide:!0}},ap=()=>z.jsxs(W,{children:[z.jsx(N,{setup:``,shown:se,isWide:!0,hasMiddle:!0}),z.jsx(`ul`,{children:w.square1.signs.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),Object.entries(w.square1.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(N,{setup:``,...ip[e]}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),op=t`
  @page {
    margin: 7mm 9.5mm;
  }

  @media print {
    :root[data-theme],
    :root[data-theme] body {
      /* The edges of the paper are dark otherwise. */
      color-scheme: light;
      background: #ffffff;
    }
  }
`,sp={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},cp={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},lp=e=>a.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,up=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},dp=({children:e})=>z.jsx(R,{children:`\`${e}\``}),em=({moves:e,name:t})=>z.jsxs(co,{children:[z.jsx(dp,{children:e}),t&&z.jsx(`small`,{children:D.algorithms[t]})]}),tm=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?w.triggers.hammer:D.algorithms[e];return z.jsxs(ro,{children:[z.jsx(`strong`,{children:w.triggers.label}),e.map(e=>z.jsxs(`span`,{children:[z.jsx(dp,{children:cp[e]}),z.jsx(`span`,{children:t(e)})]},e))]})},nm=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=V.useMemo(()=>sn(n),[n]);return z.jsx(N,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},rm=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{look:f}=t,{size:p}=e,m=V.useMemo(()=>e.isFlat&&en(P(r),e.figureId),[e,r]);return z.jsxs(`figure`,{"data-flat":e.isFlat,children:[m&&z.jsx(sr,{figure:m,kept:an(m)}),p===`pyraminx`&&z.jsx(L,{setup:r,shown:i,hasWays:u,label:w.pyramid.picture}),p===`skewb`&&z.jsx(F,{setup:r,shown:i,way:d,label:w.skewb.picture}),p===`square1`&&z.jsx(nm,{sheetCase:t,isWide:!0,label:w.square1.picture}),p===`megaminx`&&z.jsx(T,{setup:r,shown:i,look:f,label:w.megaminx.picture}),!m&&!h(p)&&z.jsx(Z,{setup:r,shown:i,isLeft:c,open:l,size:p,label:w.cube}),z.jsxs(`figcaption`,{children:[n,o&&z.jsxs(z.Fragment,{children:[` `,z.jsx(`b`,{children:D.algorithms[o]})]}),s&&z.jsxs(z.Fragment,{children:[` `,z.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&z.jsx(`div`,{children:z.jsx(dp,{children:a})})]})]})},im=({goal:e,size:t})=>{let n=e.isBelow?w.goalBelow:w.goal,r=e.isBelow?w.goalBelowTag:w.goalTag;return z.jsxs(io,{children:[t===`pyraminx`?z.jsx(L,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?z.jsx(F,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?z.jsx(nm,{sheetCase:e,hasCut:!1,label:n}):t===`megaminx`?z.jsx(T,{setup:e.setup,shown:e.shown,look:e.look,label:n}):z.jsx(Z,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),z.jsxs(`figcaption`,{children:[`✓ `,r]})]})},am=({stageId:e})=>{let t=sp[e],n=w.stageCallouts[e];return!t||!n?null:z.jsxs(oo,{"data-kind":t,children:[z.jsx(`strong`,{children:w.callouts[t]}),z.jsx(R,{children:n})]})},om=({stage:e,title:t})=>{let{cases:n,points:r}=w.stages[e.id],{number:i,text:a}=up(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return z.jsxs(`section`,{"data-layout":e.layout,children:[z.jsx(im,{goal:e.goal,size:e.size}),z.jsxs(`div`,{children:[z.jsxs(ao,{"aria-label":i?t:void 0,children:[i&&z.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>z.jsx(em,{moves:e,name:t},e)),z.jsx(`ul`,{children:r.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),z.jsx(am,{stageId:e.id})]}),s?z.jsxs(so,{children:[z.jsx(`h3`,{children:w.cards.bigParityTitle}),z.jsx(`ul`,{children:w.cards.bigParityItems.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})]}):z.jsx(lo,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>z.jsx(rm,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},sm=[`U`,`D`,`F`,`B`,`R`,`L`],cm=[`U`,`F`,`R`],lm=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],um=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:cm,dm=({size:e})=>z.jsxs(W,{children:[z.jsx(Z,{setup:``,shown:um(e),size:e,hasLetters:!0}),z.jsx(`ul`,{children:sm.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${w.letters[e]}`})},e))}),Object.entries(w.moves).map(([t,n])=>z.jsxs(`figure`,{children:[z.jsx(Z,{setup:``,shown:lm,size:e,turn:t}),z.jsx(`figcaption`,{children:z.jsx(R,{children:n})})]},t))]}),eh=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],th=[`tDRF`],nh=()=>z.jsxs(W,{children:[z.jsx(L,{setup:``,shown:ot,view:`front`,hasLetters:!0}),z.jsx(`ul`,{children:Object.keys(A).map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${w.letters[e]}`})},e))}),Object.entries(w.pyramid.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(L,{setup:``,shown:e===`tip`?th:eh,view:`front`,turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),rh=[`R`,`DRB`,`URB`,`DRF`],ih={corner:rh,back:rh,wheel:e},ah=()=>z.jsxs(W,{children:[z.jsx(F,{setup:``,shown:e,hasLetters:!0}),z.jsx(`ul`,{children:Object.entries(w.skewb.letters).map(([e,t])=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${t}`})},e))}),Object.entries(w.skewb.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(F,{setup:``,shown:ih[e],turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),oh={[ir]:nh,[cn]:ah,[g]:ap,[ae]:ef},sh=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=w,{megaminx:s}=w,c={pyraminx:{sides:Object.keys(A),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]},megaminx:{sides:Object.keys(s.letters),letters:s.letters,moves:s.moves}}[e.puzzle]??{sides:sm,letters:t,moves:n};return z.jsx(uo,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...it(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})},ch=({texts:e,showRimSwatch:t})=>z.jsxs(to,{children:[e.map(e=>z.jsx(`p`,{children:z.jsx(R,{children:e})},e)),t&&z.jsx(no,{children:w.cards.sq1RimNote})]}),lh=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),uh=({puzzle:e,size:t})=>{let n=oh[e]??dm;return z.jsx(n,{size:t})},dh=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return z.jsxs(z.Fragment,{children:[i&&z.jsxs(H,{children:[z.jsx(U,{children:w.notationKey}),z.jsx(uh,{puzzle:e.puzzle,size:t.stages[0].size}),z.jsx(tm,{triggers:r})]}),z.jsx(ch,{texts:[...w.legends[t.id],...lh(t)?[w.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&z.jsxs(H,{children:[z.jsx(U,{children:w.notationKey}),z.jsx(sh,{shown:e}),z.jsx(tm,{triggers:r})]}),t.stages.map(t=>z.jsx(om,{stage:t,title:e.isList?cr(t.id):b[t.id].title},t.id))]})},eg=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:w.cards.pyraGuideTitle,items:w.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:w.cards.pllGuideTitle,items:w.cards.pllGuideItems}:null,tg=({shown:e,page:t,index:n,triggers:r})=>z.jsxs(z.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&z.jsxs(z.Fragment,{children:[z.jsx(ch,{texts:w.lists[e.id]}),z.jsxs(H,{children:[z.jsx(U,{children:w.notationKey}),z.jsx(sh,{shown:e}),z.jsx(tm,{triggers:r})]})]}),t.groups.map(t=>z.jsx(rc,{group:t,extraCard:eg(e.id,t.lessonId)},t.lessonId))]}),ng=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:z.jsxs(ss,{"data-on-paper":!0,children:[z.jsxs(`header`,{children:[z.jsx(`h3`,{children:w.tracker.title}),t&&z.jsxs(`small`,{children:[w.tracker.nextPrefix,` `,z.jsx(`b`,{children:$(t)})]})]}),z.jsx(`ul`,{children:n.map(e=>z.jsx(`li`,{children:b[e.id].title},e.id))}),z.jsxs(`footer`,{children:[z.jsxs(`span`,{children:[w.tracker.firstSolve,z.jsx(cs,{})]}),z.jsxs(`span`,{children:[w.tracker.bestTime,z.jsx(cs,{})]})]})]})},rg=({shown:e,showQr:t})=>{let n=dn(e.puzzle),r=V.useMemo(()=>t?tp(n):null,[t,n]);return z.jsxs(ls,{children:[z.jsxs(`div`,{children:[z.jsx(`strong`,{children:tn.name}),z.jsx(`span`,{children:$(e)}),z.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&z.jsxs(us,{children:[z.jsx(`span`,{children:w.footer.scan}),z.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:z.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},ig=14,ag=6,og=({groups:e})=>e.flatMap(({cases:e})=>e).length,sg=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:e,level:t,letterKind:n})=>n?tn.blindPuzzle(tt(e)):D.levels[t],cg=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${lr(n).kinds[r]}`:t??nr(e),lg=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),p=n===u.length-1,m=d?sg(e):0,h=n===0?`h1`:`p`;return z.jsxs(oa,{"data-accent":lp(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||og(t)<=ig),"data-has-few":d&&og(t)<=ag,"data-is-dense":s||o&&!d,children:[z.jsxs(sa,{children:[z.jsxs(ca,{children:[z.jsx(`span`,{children:z.jsx(ee,{puzzle:e.puzzle})}),z.jsxs(`div`,{children:[z.jsx(h,{children:$(e)}),z.jsxs(la,{children:[z.jsx(j,{children:cg(e)}),t.stages&&z.jsx(`span`,{children:w.pages[t.id]}),f&&z.jsx(`span`,{"data-on-paper":!0,children:w.tick})]})]})]}),z.jsxs(ua,{children:[m>0&&n===u.findIndex(({groups:e})=>e)&&z.jsx(eo,{"data-on-paper":!0,children:w.tracker.mastered(m)}),z.jsxs(da,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&z.jsx(tg,{shown:e,page:t,index:n,triggers:r}),t.stages&&z.jsx(dh,{shown:e,page:t,index:n,triggers:r}),l&&z.jsx(ld,{shown:e,page:t,index:n}),p&&z.jsx(ng,{shown:e,nextSheet:a}),z.jsx(rg,{shown:e,showQr:p})]})},ug=({sheets:e,shown:t,onChoose:n})=>z.jsx(or,{id:`sheet`,select:!0,size:`small`,label:w.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>z.jsxs(`option`,{value:e.id,children:[$(e),` (`,cg(e),`)`]},e.id))}),dg=e=>{V.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},e_=({puzzle:e,onBack:t})=>{let n=at(e),[r,i]=V.useState(!1),[a,o]=V.useState(!1),[l,u]=V.useState(()=>{let{isCoach:e,session:t}=s(),r=e?re.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:k.find(({key:e})=>e===ct().lastStep)?.lesson;return(n.find(({level:e,levels:t=[e]})=>t.includes(r?.level))??n[0]).id}),d=n.findIndex(({id:e})=>e===l),f=n[d],p=n[d+1],m=V.useMemo(()=>rn(f),[f]);return dg(f.letterKind?`${$(f)} (${cg(f)})`:$(f)),z.jsx(ei,{value:e===ir,children:z.jsxs(ra,{children:[z.jsx(nn,{styles:op}),z.jsx(ni,{title:w.open,onBack:t}),z.jsxs(ia,{"aria-label":w.open,children:[n.length>1&&z.jsx(ug,{sheets:n,shown:f,onChoose:u}),z.jsxs(aa,{children:[z.jsx(ea,{icon:z.jsx(ri,{}),label:w.options.bwSymbols,variant:r?`filled`:`outlined`,color:r?`primary`:`default`,onClick:()=>i(e=>!e),"aria-pressed":r}),z.jsx(ea,{icon:z.jsx(ii,{}),label:w.options.inkSaver,variant:a?`filled`:`outlined`,color:a?`primary`:`default`,onClick:()=>o(e=>!e),"aria-pressed":a})]}),z.jsx(c,{variant:`contained`,startIcon:z.jsx(ai,{}),sx:{minHeight:48},onClick:()=>window.print(),children:w.print})]}),z.jsx(ie,{value:r,children:z.jsx(`main`,{"data-theme":`light`,"data-signs":r?`true`:void 0,children:f.pages.map((e,t)=>z.jsx(lg,{shown:f,page:e,index:t,triggers:m,inkSaver:a,nextSheet:p},`${l} ${e.id}`))})})]})})};export{e_ as default};