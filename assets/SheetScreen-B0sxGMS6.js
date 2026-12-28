import{Bi as e,C as t,Dc as n,Do as r,Du as i,Ea as a,Ec as o,El as s,Eo as c,Fo as l,Ia as u,Io as d,Kc as f,Li as p,Ma as m,Mi as h,Ml as g,Mo as _,Mt as v,Na as ee,Nc as te,Oi as y,Oo as ne,Pc as re,Po as ie,Qc as b,S as x,Su as ae,T as S,Tc as oe,To as se,Ts as ce,U as le,Uo as C,Wi as w,Ya as ue,Yo as T,_o as E,_t as de,bc as D,ct as O,d as k,dl as et,dt as tt,du as A,eu as nt,ft as rt,g as j,gl as it,go as at,gt as ot,hi as st,ho as ct,ht as lt,it as ut,jt as dt,ko as en,ku as tn,lt as nn,lu as rn,mo as an,mt as on,nl as sn,po as M,pt as cn,ql as ln,st as un,u as dn,ut as er,v as N,vl as tr,vo as nr,wc as rr,wo as ir,yt as P,zc as ar,zi as or,zo as sr}from"./index-DTciTEx3.js";import{t as cr}from"./TextField-BUYKeQb5.js";import{a as lr,i as ur,o as F,s as dr,t as ei}from"./useTrainerView-BEqyx3qZ.js";import{n as I,o as ti,r as ni}from"./LessonText-C25xSsFn.js";import{t as ri}from"./TopBar-Cdi56DXu.js";var L=c(),ii=M(L.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),ai=M(L.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),oi=M(L.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),si=M(L.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function ci(e){return se(`MuiChip`,e)}var R=ir(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),z=tn(i(),1),li=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${_(r)}`,`color${_(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return ie(c,ci,t)},ui=E(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>nr(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${R.avatar}`]:t.avatar},{[`& .${R.icon}`]:t.icon},{[`& .${R.deleteIcon}`]:t.deleteIcon},t.root,t[`size${_(o)}`],t[`color${_(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(at(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...an(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${R.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${R.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${R.icon}`]:{marginLeft:5,marginRight:-6},[`& .${R.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${R.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${R.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${R.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${R.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${R.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(m([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${R.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${R.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${R.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${R.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(m([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${R.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${R.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(m([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${R.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${R.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${R.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${R.avatar}`]:{marginLeft:4},[`& .${R.icon}`]:{marginLeft:4},[`& .${R.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${R.avatar}`]:{marginLeft:2},[`& .${R.icon}`]:{marginLeft:2},[`& .${R.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(m()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${R.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${R.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${R.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),di=E(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function ea(e){return e.key===`Backspace`||e.key===`Delete`}var ta=z.forwardRef(function(e,t){let n=ct({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:d=!1,icon:f,label:p,onClick:m,onDelete:h,onKeyDown:g,onKeyUp:_,size:v=`medium`,variant:te=`filled`,tabIndex:y,skipFocusWhenDisabled:ne=!1,slots:re={},slotProps:ie={},...b}=n,{nativeButton:x,...ae}=b,S=z.useRef(null),oe=ue(S,t),se=e=>{e.stopPropagation(),h(e)},ce=e=>{e.currentTarget===e.target&&ea(e)&&e.preventDefault(),g&&g(e)},le=e=>{e.currentTarget===e.target&&h&&!d&&ea(e)&&h(e),_&&_(e)},C=a!==!1&&m?!0:a,w=C||h?ee:s||`div`,T={...n,component:w,disabled:d,size:v,color:o,iconColor:z.isValidElement(f)&&f.props.color||o,onDelete:!!h,clickable:C,variant:te},E=li(T),de=w===ee?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:E.focusVisible,...h&&{disableRipple:!0},...x!==void 0&&{nativeButton:x}}:{},D=null;h&&(D=c&&z.isValidElement(c)?z.cloneElement(c,{className:l(c.props.className,E.deleteIcon),onClick:se}):L.jsx(si,{className:E.deleteIcon,onClick:se}));let O=null;r&&z.isValidElement(r)&&(O=z.cloneElement(r,{className:l(E.avatar,r.props.className)}));let k=null;f&&z.isValidElement(f)&&(k=z.cloneElement(f,{className:l(E.icon,f.props.className)}));let et={slots:re,slotProps:ie},[tt,A]=u(`root`,{elementType:ui,externalForwardedProps:{...et,...ae},ownerState:T,shouldForwardComponentProp:!0,ref:oe,className:l(E.root,i),additionalProps:{disabled:C&&d?!0:void 0,tabIndex:ne&&d?-1:y,...de},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),m?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),ce(t)},onKeyUp:t=>{e.onKeyUp?.(t),le(t)}})}),[nt,rt]=u(`label`,{elementType:di,externalForwardedProps:et,ownerState:T,className:E.label});return L.jsxs(tt,{as:w,...A,children:[O||k,L.jsx(nt,{...rt,children:p}),D]})}),na=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,ra=r.div`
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
`,ia=r.nav`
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
`,aa=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,oa=r(ni)`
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

  /* Ink-saver softens tinted fills and dark puzzle bodies for home/classroom printing. */
  &[data-ink-saver="true"] {
    --surface-subtle: #ffffff;
    --surface-tint: #ffffff;
    --accent-soft: #ffffff;
    --border: #cbd5e1;

    svg polygon[fill="#1b1f26"] {
      fill: #334155;
      stroke: #334155;
    }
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
    font-family: ${na};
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
`,sa=r.header`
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
`,ca=r.div`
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
`,la=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,ua=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,da=r.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,eo=r.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,B=r.div`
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
`,V=r.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,to=r.div`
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
`,no=r.span`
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
`,ro=r.div`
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
`,H=r.div`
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
`,io=r.figure`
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
`,ao=r.h2`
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
`,oo=r.div`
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
`,so=r.aside`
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
`,co=r.div`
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
`,lo=r.div`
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
    ${le}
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
`,uo=r.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,es=r.section`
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
  ${le}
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
`,ts=r.div`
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
`,ns=r.div`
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
`,U=r.section`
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
`,rs=r.ul`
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
    font-family: ${na};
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
`,is=r.div`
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
`,as=r.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,os=r.aside`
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
`,ss=r.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,cs=r.footer`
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
`,ls=r.div`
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
`,us=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ds=(e,t)=>{let n=new Map(D(t).shown.map(rr));return{size:3,stickers:Object.entries(o(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:us(r,`L`,`R`),row:us(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ec=[`topCorners`,`winterTop`],tc=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=z.useMemo(()=>{if(ei(r))return null;let e=A(rn(n));return ec.includes(t)?ds(e,t):lt(t)?on(e,t):null},[t,n,r]);return i?L.jsx(lr,{figure:i}):L.jsx(dn,{trainerCase:e})},nc=({group:{lessonId:e,cases:t},extraCard:n})=>L.jsxs(es,{"data-group":!0,"data-is-wide":t[0].cubeSize===re,children:[L.jsxs(`h2`,{children:[ur(e),` `,L.jsx(ut,{children:ot(e)})]}),L.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return L.jsxs(`li`,{children:[L.jsx(tc,{sheetCase:e}),L.jsxs(`div`,{children:[L.jsxs(`p`,{children:[or.cases[t],` `,L.jsx(ut,{children:tt(t)})]}),L.jsx(I,{children:`\`${n}\``})]})]},t)}),n&&L.jsxs(so,{as:`li`,"data-info-card":`true`,children:[L.jsx(`h3`,{children:n.title}),L.jsx(`ul`,{children:n.items.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))})]})]})]}),W={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},rc={L:1.25,R:1.25,D:1.35},ic=Math.PI-.35,ac=3*Math.PI/4,oc=(e,t)=>e===`B`?ic:t===`F`?rc[e]:ac,sc={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},cc={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},lc=(e,t)=>[0,1,2].find(n=>W[e][n]===0&&W[t][n]===0),uc=(e,t,n)=>t.filter(t=>t!==cc[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),G=34*Math.PI/180,dc=28*Math.PI/180,K=1.5,q=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(dc)-t*Math.cos(dc)],el=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>W[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,q(s,r)})},tl=e=>[-1.15,1.15].map(t=>q([K-K/e,t,K],G)),nl=e=>q(W[e].map(e=>e*K),G),rl=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+W[n][t],0)),il=(e,t,n)=>Object.entries(o(A(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=rl(Object.values(r)),a=n===3?1:K/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),al=`-`,ol=(e,t,n)=>{let{PLACES:r,turnColours:i}=nt(n),a=i(r.map(({piece:e,face:n})=>t(oe(e),n)?n:al).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*K/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===al?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-K)}))},sl=({face:e,centre:t})=>t.map((t,n)=>W[e][n]===0?t:W[e][n]*K),cl=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ll=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},ul=(e,t)=>{let n=cl(e),r=ll(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},dl=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),eu=(e,t,n)=>{let r=cl(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>dl(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},tu=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*K/i,c=sl({face:t,centre:r}),l=e=>K-c.reduce((t,n,r)=>t+n*W[e][r],0),u=uc(t,o,l),d=l(u),f=oc(t,u),p=(e,n)=>q(c.map((r,i)=>{let[a,o]=[W[t][i],W[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===lc(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},nu=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-G:G,o=sc[n?`left`:`right`],s=new Map(t.map(rr)),c=(r>3?ol:il)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:eu(ul(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>tu(e,r,a,o)),sides:o.map(e=>({key:e,points:el(e,W[e].map(e=>e*K),K,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=sl({face:e,centre:t});return{...n,face:e,points:el(e,i,1.29/r,a),centre:q(i,a)}})}},J=`#16202c`,Y=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ru=({turn:e,size:t})=>{let n=tl(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return L.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[L.jsx(`path`,{d:c,stroke:J,strokeWidth:.42}),L.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},iu=[`U`,`F`,`R`],au={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},ou=({letter:e,x:t,y:n,isOutside:r})=>L.jsxs(L.Fragment,{children:[r&&L.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:J,strokeWidth:.07}),L.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:J,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),su=({page:e,size:n})=>L.jsxs(`g`,{"data-page":e.face,children:[L.jsx(`polygon`,{points:Y(e.points),fill:S.line,stroke:S.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:n,points:r})=>L.jsx(`polygon`,{points:Y(r),fill:t[n]??S.hidden,stroke:n?J:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:t,centre:[r,i]})=>L.jsx(v,{letter:t,x:r,y:i,size:2.1/n},e))]}),cu=[-2.36,-2.36,2.36,2.36],lu=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=cu.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},X=({setup:e,shown:n,isLeft:r,size:i=3,label:a,open:o,turn:s,hasLetters:c})=>{let{sides:l,stickers:u,pages:d}=nu(e,n,{isLeft:r,size:i,open:o}),f=lu(d);return L.jsxs(`svg`,{viewBox:c?`-3.25 -2.5 6.2 5.6`:f.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...a?{role:`img`,"aria-label":a}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>L.jsx(su,{page:e,size:i},e.key)),l.map(({key:e,points:t})=>L.jsx(`polygon`,{points:Y(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:n,points:r})=>L.jsx(`polygon`,{"data-sticker":n??`hidden`,points:Y(r),fill:t[n]??`#5b616b`},e)),!c&&u.map(({key:e,letter:t,centre:[n,r]})=>L.jsx(v,{letter:t,x:n,y:r,size:2.1/i},e)),c&&iu.map(e=>{let[t,n]=nl(e);return L.jsx(ou,{letter:e,x:t,y:n},e)}),c&&Object.entries(au).map(([e,[t,n]])=>L.jsx(ou,{letter:e,x:t,y:n,isOutside:!0},e)),s&&L.jsx(ru,{turn:s,size:i})]})},uu=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=F(e),o=n.length>0||r.length>0;return L.jsxs(ts,{children:[L.jsx(`ol`,{children:t.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:p.blind.plan[e]})},e))}),L.jsxs(`figure`,{children:[L.jsx(dr,{letterKind:e,title:a,buffers:n,swaps:r}),L.jsxs(`figcaption`,{children:[L.jsx(I,{children:i}),o&&L.jsxs(ns,{children:[n.length>0&&L.jsx(`span`,{"data-kind":`buffer`,children:p.letterNet.buffer}),r.length>0&&L.jsx(`span`,{"data-kind":`swap`,children:p.letterNet.swap})]})]})]})]})},du=({title:e,moves:t})=>L.jsxs(co,{children:[e,` `,L.jsx(I,{children:`\`${t}\``})]}),ed=({children:e})=>L.jsx(`code`,{dir:`ltr`,children:e}),td=({before:e,parts:t})=>L.jsxs(ed,{children:[e&&L.jsxs(`span`,{children:[P(e),`: `]}),L.jsxs(`span`,{children:[`[`,t.map(P).join(`, `),`]`]})]}),nd=({groups:e})=>L.jsx(ed,{children:e.map((e,t)=>L.jsxs(z.Fragment,{children:[t>0&&` `,L.jsx(`span`,{children:e.includes(` `)?`(${P(e)})`:P(e)})]},t))}),rd=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=h[e].steps.watch;return L.jsx(is,{children:r.map((e,r)=>L.jsxs(`figure`,{children:[L.jsx(X,{setup:e,shown:t,open:n,size:3,label:p.cube}),L.jsx(`figcaption`,{children:L.jsx(I,{children:i[r]})})]},e))})},id=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=p.blind.pairs;return L.jsxs(U,{"data-group":!0,children:[L.jsx(`h2`,{children:n}),L.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))}),L.jsx(`h2`,{children:i}),L.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>L.jsxs(`li`,{children:[L.jsx(`span`,{dir:`ltr`,children:L.jsx(I,{children:`{${e}} {${t}}`})}),L.jsx(td,{...r}),L.jsx(nd,{groups:n})]},e+t))}),L.jsx(`p`,{children:L.jsx(I,{children:p.openSide})}),L.jsx(rd,{...t})]})},ad=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=p;return L.jsxs(U,{"data-group":!0,"data-is-pairs":`true`,children:[L.jsx(`h2`,{children:t}),L.jsxs(`p`,{children:[L.jsx(I,{children:a.pairs.start(n)}),` `,L.jsx(I,{children:a.pairs.table})]}),L.jsx(rs,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return L.jsxs(z.Fragment,{children:[r&&L.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),L.jsxs(`li`,{dir:`ltr`,children:[L.jsx(`b`,{children:e}),` `,L.jsx(td,{...t})]})]},e)})}),r&&L.jsx(du,{title:a.repair,moves:r})]})},od=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=p;return L.jsxs(U,{"data-group":!0,children:[L.jsx(`h2`,{children:t}),L.jsxs(`header`,{children:[L.jsxs(`p`,{children:[L.jsx(I,{children:u.places(r,i)}),u.notes[n]&&L.jsxs(L.Fragment,{children:[` `,L.jsx(I,{children:u.notes[n]})]})]}),L.jsx(du,{title:u.swap,moves:a})]}),L.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>L.jsxs(`li`,{children:[L.jsx(I,{children:`{${e}}`}),t?L.jsx(ed,{children:P(t)}):L.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&L.jsxs(L.Fragment,{children:[L.jsxs(`p`,{children:[L.jsx(I,{children:u.own}),` `,u.trade,l.map(([e,t])=>L.jsx(as,{children:L.jsx(I,{children:`{${e}} ⇄ {${t}}`})},e))]}),L.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>L.jsxs(`li`,{children:[L.jsx(I,{children:`{${e}}`}),L.jsx(nd,{groups:t})]},e))})]}),o&&L.jsx(du,{title:u.repair,moves:o})]})},sd=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},cd=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=F(r===`mini`?`both`:r),l=rt(e),u=!a||l.length>0,d=a?ad:od,{buffers:f,swaps:m}=sd(e);return L.jsxs(L.Fragment,{children:[n===0&&L.jsxs(L.Fragment,{children:[L.jsx(uu,{letterKind:r,plan:i,buffers:f,swaps:m}),u&&L.jsxs(B,{children:[L.jsx(V,{children:p.notationKey}),L.jsxs(uo,{children:[!a&&L.jsx(`li`,{children:L.jsx(I,{children:p.blind.table})}),l.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:`\`${e}\` ${p.otherLetters[e]}`})},e))]})]}),a&&L.jsx(id,{examples:o,pictures:s})]}),t.sections.map(e=>L.jsx(d,{section:e,title:c[e.name]},e.name))]})},ld=ln.filter(e=>`UFRLHJ`.includes(e)),ud=s.filter(e=>e.includes(`R`)),dd=()=>{let{letters:e,moves:t}=p.megaminx;return L.jsxs(H,{children:[L.jsx(x,{setup:``,shown:s,look:`front`,letters:ld}),L.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>L.jsx(`li`,{children:L.jsx(I,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>L.jsxs(`figure`,{children:[L.jsx(x,{setup:``,shown:ud,look:`side`,turn:e}),L.jsx(`figcaption`,{children:L.jsx(I,{children:t[e]})})]},e)),L.jsxs(`figure`,{children:[L.jsx(x,{setup:`R2'`,shown:ud,look:`side`,turn:`side`}),L.jsx(`figcaption`,{children:L.jsx(I,{children:t.twice})})]})]})},ef=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],Z=new Uint8Array(512),tf=new Uint8Array(256);for(let e=0,t=1;e<255;e++)Z[e]=t,Z[e+255]=t,tf[t]=e,t=t<<1^(t&128?285:0);var nf=(e,t)=>e&&t?Z[tf[e]+tf[t]]:0,rf=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=Z[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=nf(t[n],r);t=e}return t},af=(e,t)=>{let n=rf(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=nf(n[i+1],e)}return r},of=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},sf=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},cf=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],lf=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},uf=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},df=e=>{let t=new TextEncoder().encode(e),n=ef.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=of(t,a),l=[...c,...af(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<cf.length;e++){let t=u.map(e=>e.slice()),n=cf[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);lf(t,i,sf(e));let r=uf(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},ep=e=>{let{size:t,matrix:n}=df(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:tp,bottom:np}=te,rp={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(tp.slice(0,6)+np.slice(0,6))].map(ar),isWide:!0}},ip=()=>L.jsxs(H,{children:[L.jsx(k,{setup:``,shown:n,isWide:!0,hasMiddle:!0}),L.jsx(`ul`,{children:p.square1.signs.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))}),Object.entries(p.square1.moves).map(([e,t])=>L.jsxs(`figure`,{children:[L.jsx(k,{setup:``,...rp[e]}),L.jsx(`figcaption`,{children:L.jsx(I,{children:t})})]},e))]}),ap=en`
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
`,op={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},sp={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},cp=e=>sr.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,lp=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},Q=({children:e})=>L.jsx(I,{children:`\`${e}\``}),up=({moves:t,name:n})=>L.jsxs(co,{children:[L.jsx(Q,{children:t}),n&&L.jsx(`small`,{children:e.algorithms[n]})]}),dp=({triggers:t})=>{if(t.length===0)return null;let n=t=>t===`hammer`?p.triggers.hammer:e.algorithms[t];return L.jsxs(ro,{children:[L.jsx(`strong`,{children:p.triggers.label}),t.map(e=>L.jsxs(`span`,{children:[L.jsx(Q,{children:sp[e]}),L.jsx(`span`,{children:n(e)})]},e))]})},em=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=z.useMemo(()=>f(n),[n]);return L.jsx(k,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},tm=({stage:t,sheetCase:n,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:d,way:f}=n,{look:m}=n,{size:h}=t,g=z.useMemo(()=>t.isFlat&&on(A(i),t.figureId),[t,i]);return L.jsxs(`figure`,{"data-flat":t.isFlat,children:[g&&L.jsx(lr,{figure:g,kept:cn(g)}),h===`pyraminx`&&L.jsx(N,{setup:i,shown:a,hasWays:d,label:p.pyramid.picture}),h===`skewb`&&L.jsx(j,{setup:i,shown:a,way:f,label:p.skewb.picture}),h===`square1`&&L.jsx(em,{sheetCase:n,isWide:!0,label:p.square1.picture}),h===`megaminx`&&L.jsx(x,{setup:i,shown:a,look:m,label:p.megaminx.picture}),!g&&!ce(h)&&L.jsx(X,{setup:i,shown:a,isLeft:l,open:u,size:h,label:p.cube}),L.jsxs(`figcaption`,{children:[r,s&&L.jsxs(L.Fragment,{children:[` `,L.jsx(`b`,{children:e.algorithms[s]})]}),c&&L.jsxs(L.Fragment,{children:[` `,L.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&L.jsx(`div`,{children:L.jsx(Q,{children:o})})]})]})},nm=({goal:e,size:t})=>{let n=e.isBelow?p.goalBelow:p.goal,r=e.isBelow?p.goalBelowTag:p.goalTag;return L.jsxs(io,{children:[t===`pyraminx`?L.jsx(N,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?L.jsx(j,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?L.jsx(em,{sheetCase:e,hasCut:!1,label:n}):t===`megaminx`?L.jsx(x,{setup:e.setup,shown:e.shown,look:e.look,label:n}):L.jsx(X,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),L.jsxs(`figcaption`,{children:[`✓ `,r]})]})},rm=({stageId:e})=>{let t=op[e],n=p.stageCallouts[e];return!t||!n?null:L.jsxs(oo,{"data-kind":t,children:[L.jsx(`strong`,{children:p.callouts[t]}),L.jsx(I,{children:n})]})},im=({stage:e,title:t})=>{let{cases:n,points:r}=p.stages[e.id],{number:i,text:a}=lp(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return L.jsxs(`section`,{"data-layout":e.layout,children:[L.jsx(nm,{goal:e.goal,size:e.size}),L.jsxs(`div`,{children:[L.jsxs(ao,{"aria-label":i?t:void 0,children:[i&&L.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>L.jsx(up,{moves:e,name:t},e)),L.jsx(`ul`,{children:r.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))}),L.jsx(rm,{stageId:e.id})]}),s?L.jsxs(so,{children:[L.jsx(`h3`,{children:p.cards.bigParityTitle}),L.jsx(`ul`,{children:p.cards.bigParityItems.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))})]}):L.jsx(lo,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>L.jsx(tm,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},am=[`U`,`D`,`F`,`B`,`R`,`L`],om=[`U`,`F`,`R`],sm=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],cm=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:om,lm=({size:e})=>L.jsxs(H,{children:[L.jsx(X,{setup:``,shown:cm(e),size:e,hasLetters:!0}),L.jsx(`ul`,{children:am.map(e=>L.jsx(`li`,{children:L.jsx(I,{children:`\`${e}\` ${p.letters[e]}`})},e))}),Object.entries(p.moves).map(([t,n])=>L.jsxs(`figure`,{children:[L.jsx(X,{setup:``,shown:sm,size:e,turn:t}),L.jsx(`figcaption`,{children:L.jsx(I,{children:n})})]},t))]}),um=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],dm=[`tDRF`],eh=()=>L.jsxs(H,{children:[L.jsx(N,{setup:``,shown:et,view:`front`,hasLetters:!0}),L.jsx(`ul`,{children:Object.keys(it).map(e=>L.jsx(`li`,{children:L.jsx(I,{children:`\`${e}\` ${p.letters[e]}`})},e))}),Object.entries(p.pyramid.moves).map(([e,t])=>L.jsxs(`figure`,{children:[L.jsx(N,{setup:``,shown:e===`tip`?dm:um,view:`front`,turn:e}),L.jsx(`figcaption`,{children:L.jsx(I,{children:t})})]},e))]}),th=[`R`,`DRB`,`URB`,`DRF`],nh={corner:th,back:th,wheel:b},rh=()=>L.jsxs(H,{children:[L.jsx(j,{setup:``,shown:b,hasLetters:!0}),L.jsx(`ul`,{children:Object.entries(p.skewb.letters).map(([e,t])=>L.jsx(`li`,{children:L.jsx(I,{children:`\`${e}\` ${t}`})},e))}),Object.entries(p.skewb.moves).map(([e,t])=>L.jsxs(`figure`,{children:[L.jsx(j,{setup:``,shown:nh[e],turn:e}),L.jsx(`figcaption`,{children:L.jsx(I,{children:t})})]},e))]}),ih={[tr]:eh,[sn]:rh,[re]:ip,[g]:dd},ah=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=p,{megaminx:s}=p,c={pyraminx:{sides:Object.keys(it),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]},megaminx:{sides:Object.keys(s.letters),letters:s.letters,moves:s.moves}}[e.puzzle]??{sides:am,letters:t,moves:n};return L.jsx(uo,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...un(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>L.jsx(`li`,{children:L.jsx(I,{children:e})},e))})},oh=({texts:e,showRimSwatch:t})=>L.jsxs(to,{children:[e.map(e=>L.jsx(`p`,{children:L.jsx(I,{children:e})},e)),t&&L.jsx(no,{children:p.cards.sq1RimNote})]}),sh=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ch=({puzzle:e,size:t})=>{let n=ih[e]??lm;return L.jsx(n,{size:t})},lh=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return L.jsxs(L.Fragment,{children:[i&&L.jsxs(B,{children:[L.jsx(V,{children:p.notationKey}),L.jsx(ch,{puzzle:e.puzzle,size:t.stages[0].size}),L.jsx(dp,{triggers:r})]}),L.jsx(oh,{texts:[...p.legends[t.id],...sh(t)?[p.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&L.jsxs(B,{children:[L.jsx(V,{children:p.notationKey}),L.jsx(ah,{shown:e}),L.jsx(dp,{triggers:r})]}),t.stages.map(t=>L.jsx(im,{stage:t,title:e.isList?ur(t.id):h[t.id].title},t.id))]})},uh=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:p.cards.pyraGuideTitle,items:p.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:p.cards.pllGuideTitle,items:p.cards.pllGuideItems}:null,dh=({shown:e,page:t,index:n,triggers:r})=>L.jsxs(L.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&L.jsxs(L.Fragment,{children:[L.jsx(oh,{texts:p.lists[e.id]}),L.jsxs(B,{children:[L.jsx(V,{children:p.notationKey}),L.jsx(ah,{shown:e}),L.jsx(dp,{triggers:r})]})]}),t.groups.map(t=>L.jsx(nc,{group:t,extraCard:uh(e.id,t.lessonId)},t.lessonId))]}),eg=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:L.jsxs(os,{"data-on-paper":!0,children:[L.jsxs(`header`,{children:[L.jsx(`h3`,{children:p.tracker.title}),t&&L.jsxs(`small`,{children:[p.tracker.nextPrefix,` `,L.jsx(`b`,{children:$(t)})]})]}),L.jsx(`ul`,{children:n.map(e=>L.jsx(`li`,{children:h[e.id].title},e.id))}),L.jsxs(`footer`,{children:[L.jsxs(`span`,{children:[p.tracker.firstSolve,L.jsx(ss,{})]}),L.jsxs(`span`,{children:[p.tracker.bestTime,L.jsx(ss,{})]})]})]})},tg=({shown:e,showQr:t})=>{let n=nn(e.puzzle),r=z.useMemo(()=>t?ep(n):null,[t,n]);return L.jsxs(cs,{children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:y.name}),L.jsx(`span`,{children:$(e)}),L.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&L.jsxs(ls,{children:[L.jsx(`span`,{children:p.footer.scan}),L.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:L.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},ng=14,rg=6,ig=({groups:e})=>e.flatMap(({cases:e})=>e).length,ag=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:t,level:n,letterKind:r})=>r?y.blindPuzzle(T(t)):e.levels[n],og=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${F(n).kinds[r]}`:t??de(e),sg=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),m=n===u.length-1,h=d?ag(e):0,g=n===0?`h1`:`p`;return L.jsxs(oa,{"data-accent":cp(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||ig(t)<=ng),"data-has-few":d&&ig(t)<=rg,"data-is-dense":s||o&&!d,children:[L.jsxs(sa,{children:[L.jsxs(ca,{children:[L.jsx(`span`,{children:L.jsx(w,{puzzle:e.puzzle})}),L.jsxs(`div`,{children:[L.jsx(g,{children:$(e)}),L.jsxs(la,{children:[L.jsx(ut,{children:og(e)}),t.stages&&L.jsx(`span`,{children:p.pages[t.id]}),f&&L.jsx(`span`,{"data-on-paper":!0,children:p.tick})]})]})]}),L.jsxs(ua,{children:[h>0&&n===u.findIndex(({groups:e})=>e)&&L.jsx(eo,{"data-on-paper":!0,children:p.tracker.mastered(h)}),L.jsxs(da,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&L.jsx(dh,{shown:e,page:t,index:n,triggers:r}),t.stages&&L.jsx(lh,{shown:e,page:t,index:n,triggers:r}),l&&L.jsx(cd,{shown:e,page:t,index:n}),m&&L.jsx(eg,{shown:e,nextSheet:a}),L.jsx(tg,{shown:e,showQr:m})]})},cg=({sheets:e,shown:t,onChoose:n})=>L.jsx(cr,{id:`sheet`,select:!0,size:`small`,label:p.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>L.jsxs(`option`,{value:e.id,children:[$(e),` (`,og(e),`)`]},e.id))}),lg=e=>{z.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},ug=({puzzle:e,onBack:t})=>{let n=er(e),[r,i]=z.useState(!1),[o,s]=z.useState(!1),[c,l]=z.useState(()=>{let{isCoach:e,session:t}=ae(),r=e?d.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:C.find(({key:e})=>e===st().lastStep)?.lesson;return(n.find(({level:e,levels:t=[e]})=>t.includes(r?.level))??n[0]).id}),u=n.findIndex(({id:e})=>e===c),f=n[u],m=n[u+1],h=z.useMemo(()=>O(f),[f]);return lg(f.letterKind?`${$(f)} (${og(f)})`:$(f)),L.jsx(ti,{value:e===tr,children:L.jsxs(ra,{children:[L.jsx(ne,{styles:ap}),L.jsx(ri,{title:p.open,onBack:t}),L.jsxs(ia,{"aria-label":p.open,children:[n.length>1&&L.jsx(cg,{sheets:n,shown:f,onChoose:l}),L.jsxs(aa,{children:[L.jsx(ta,{icon:L.jsx(ii,{}),label:p.options.bwSymbols,variant:r?`filled`:`outlined`,color:r?`primary`:`default`,onClick:()=>i(e=>!e),"aria-pressed":r}),L.jsx(ta,{icon:L.jsx(ai,{}),label:p.options.inkSaver,variant:o?`filled`:`outlined`,color:o?`primary`:`default`,onClick:()=>s(e=>!e),"aria-pressed":o})]}),L.jsx(a,{variant:`contained`,startIcon:L.jsx(oi,{}),sx:{minHeight:48},onClick:()=>window.print(),children:p.print})]}),L.jsx(dt,{value:r,children:L.jsx(`main`,{"data-theme":`light`,"data-signs":r?`true`:void 0,children:f.pages.map((e,t)=>L.jsx(sg,{shown:f,page:e,index:t,triggers:h,inkSaver:o,nextSheet:m},`${c} ${e.id}`))})})]})})};export{ug as default};