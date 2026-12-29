import{$o as e,Au as t,C as n,Ci as r,Ct as i,Dt as a,Du as o,Ec as s,Eu as c,Fl as l,Fs as u,Gu as d,Hi as f,Iu as p,Lu as m,O as h,Oi as g,Ol as _,Ou as ee,Pl as v,Pu as y,Qi as te,Ri as b,Rl as ne,Ru as re,S as x,Sl as S,Ts as ie,Uc as ae,Uu as oe,Vc as C,Ws as se,Xi as w,Yi as T,Ys as E,Zl as ce,Zs as D,_t as O,_u as le,aa as ue,ac as k,as as A,bl as j,bt as de,bu as et,ct as M,d as N,dc as tt,dt as nt,eo as rt,fs as it,ft as at,g as P,gt as ot,gu as st,ht as ct,hu as F,js as lt,ju as ut,ku as I,ma as dt,mt as en,na as tn,os as nn,ps as rn,pt as an,q as on,qi as L,rs as sn,u as cn,v as R,va as ln,vs as un,vt as dn,vu as er,wa as tr,xl as nr,xt as rr,yt as ir,yu as ar,zt as or}from"./index-DJLlcZNu.js";import{t as sr}from"./TextField-CPUGxX-q.js";import{a as cr,c as lr,i as ur,o as z,s as dr,t as ei}from"./useTrainerView-Dts-P0ng.js";import{n as B,o as ti,r as ni}from"./LessonText-DIgnr-pD.js";import{t as ri}from"./TopBar-DUhtTWED.js";var V=ee(),ii=F(V.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),ai=F(V.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),oi=F(V.jsx(`path`,{d:`M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9m5.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m-3-4c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9M5 11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S7.33 13 6.5 13 5 12.33 5 11.5m6-4c0 .83-.67 1.5-1.5 1.5S8 8.33 8 7.5 8.67 6 9.5 6s1.5.67 1.5 1.5`}),`Palette`),si=F(V.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),ci=F(V.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function li(e){return o(`MuiChip`,e)}var H=c(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),U=d(oe(),1),ui=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${y(r)}`,`color${y(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return p(c,li,t)},di=ar(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>et(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${H.avatar}`]:t.avatar},{[`& .${H.icon}`]:t.icon},{[`& .${H.deleteIcon}`]:t.deleteIcon},t.root,t[`size${y(o)}`],t[`color${y(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(er(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...st(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${H.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${H.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${H.icon}`]:{marginLeft:5,marginRight:-6},[`& .${H.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${H.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${H.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${H.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${H.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${H.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(v([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${H.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${H.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${H.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${H.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(v([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${H.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${H.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(v([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${H.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${H.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${H.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${H.avatar}`]:{marginLeft:4},[`& .${H.icon}`]:{marginLeft:4},[`& .${H.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${H.avatar}`]:{marginLeft:2},[`& .${H.icon}`]:{marginLeft:2},[`& .${H.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(v()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${H.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${H.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${H.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ea=ar(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function ta(e){return e.key===`Backspace`||e.key===`Delete`}var W=U.forwardRef(function(e,t){let n=le({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:u=!1,icon:d,label:f,onClick:p,onDelete:h,onKeyDown:g,onKeyUp:_,size:ee=`medium`,variant:v=`filled`,tabIndex:y,skipFocusWhenDisabled:te=!1,slots:b={},slotProps:re={},...x}=n,{nativeButton:S,...ie}=x,ae=U.useRef(null),oe=ce(ae,t),C=e=>{e.stopPropagation(),h(e)},se=e=>{e.currentTarget===e.target&&ta(e)&&e.preventDefault(),g&&g(e)},w=e=>{e.currentTarget===e.target&&h&&!u&&ta(e)&&h(e),_&&_(e)},T=a!==!1&&p?!0:a,E=T||h?l:s||`div`,D={...n,component:E,disabled:u,size:ee,color:o,iconColor:U.isValidElement(d)&&d.props.color||o,onDelete:!!h,clickable:T,variant:v},O=ui(D),ue=E===l?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:O.focusVisible,...h&&{disableRipple:!0},...S!==void 0&&{nativeButton:S}}:{},k=null;h&&(k=c&&U.isValidElement(c)?U.cloneElement(c,{className:m(c.props.className,O.deleteIcon),onClick:C}):V.jsx(ci,{className:O.deleteIcon,onClick:C}));let A=null;r&&U.isValidElement(r)&&(A=U.cloneElement(r,{className:m(O.avatar,r.props.className)}));let j=null;d&&U.isValidElement(d)&&(j=U.cloneElement(d,{className:m(O.icon,d.props.className)}));let de={slots:b,slotProps:re},[et,M]=ne(`root`,{elementType:di,externalForwardedProps:{...de,...ie},ownerState:D,shouldForwardComponentProp:!0,ref:oe,className:m(O.root,i),additionalProps:{disabled:T&&u?!0:void 0,tabIndex:te&&u?-1:y,...ue},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),p?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),se(t)},onKeyUp:t=>{e.onKeyUp?.(t),w(t)}})}),[N,tt]=ne(`label`,{elementType:ea,externalForwardedProps:de,ownerState:D,className:O.label});return V.jsxs(et,{as:E,...M,children:[A||j,V.jsx(N,{...tt,children:f}),k]})}),na=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,ra=Object.entries(h).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),ia=I.div`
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
`,aa=I.nav`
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
`,oa=I.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,sa=I(ni)`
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

    ${ra}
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
`,ca=I.header`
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
`,la=I.div`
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
`,ua=I.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,da=I.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,eo=I.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,to=I.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,G=I.div`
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
`,K=I.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,no=I.div`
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
`,ro=I.span`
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
`,io=I.div`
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
`,q=I.div`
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
`,ao=I.figure`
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
`,oo=I.h2`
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
`,so=I.div`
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
`,co=I.aside`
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
`,lo=I.div`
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
`,uo=I.div`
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
    ${on}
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
`,es=I.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,ts=I.section`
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
  ${on}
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
`,ns=I.div`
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
`,rs=I.div`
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
`,J=I.section`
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
`,is=I.ul`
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
`,as=I.div`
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
`,os=I.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ss=I.aside`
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
`,cs=I.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ls=I.footer`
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
`,us=I.div`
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
`,ds=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ec=(t,n)=>{let r=new Map(e(n).shown.map(sn));return{size:3,stickers:Object.entries(A(t)).flatMap(([e,t])=>{let n=Object.values(t);if(!n.includes(`U`))return[];let i={column:ds(n,`L`,`R`),row:ds(n,`B`,`F`)};return Object.entries(t).map(([t,n])=>({name:e,face:n,...i,letter:r.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},tc=[`topCorners`,`winterTop`],nc=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=U.useMemo(()=>{if(ei(r))return null;let e=ae(C(n));return tc.includes(t)?ec(e,t):ir(t)?dn(e,t):null},[t,n,r]);return i?V.jsx(cr,{figure:i}):V.jsx(cn,{trainerCase:e})},rc=({group:{lessonId:e,cases:t},extraCard:n})=>V.jsxs(ts,{"data-group":!0,"data-is-wide":t[0].cubeSize===rn,children:[V.jsxs(`h2`,{children:[ur(e),` `,V.jsx(M,{children:de(e)})]}),V.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return V.jsxs(`li`,{children:[V.jsx(nc,{sheetCase:e}),V.jsxs(`div`,{children:[V.jsxs(`p`,{children:[T.cases[t],` `,V.jsx(M,{children:ct(t)})]}),V.jsx(B,{children:`\`${n}\``})]})]},t)}),n&&V.jsxs(co,{as:`li`,"data-info-card":`true`,children:[V.jsx(`h3`,{children:n.title}),V.jsx(`ul`,{children:n.items.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))})]})]})]}),ic=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=z(e),o=n.length>0||r.length>0;return V.jsxs(ns,{children:[V.jsx(`ol`,{children:t.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:L.blind.plan[e]})},e))}),V.jsxs(`figure`,{children:[V.jsx(dr,{letterKind:e,title:a,buffers:n,swaps:r}),V.jsxs(`figcaption`,{children:[V.jsx(B,{children:i}),o&&V.jsxs(rs,{children:[n.length>0&&V.jsx(`span`,{"data-kind":`buffer`,children:L.letterNet.buffer}),r.length>0&&V.jsx(`span`,{"data-kind":`swap`,children:L.letterNet.swap})]})]})]})]})},Y=({title:e,moves:t})=>V.jsxs(lo,{children:[e,` `,V.jsx(B,{children:`\`${t}\``})]}),ac=({children:e})=>V.jsx(`code`,{dir:`ltr`,children:e}),oc=({before:e,parts:t})=>V.jsxs(ac,{children:[e&&V.jsxs(`span`,{children:[a(e),`: `]}),V.jsxs(`span`,{children:[`[`,t.map(a).join(`, `),`]`]})]}),sc=({groups:e})=>V.jsx(ac,{children:e.map((e,t)=>V.jsxs(U.Fragment,{children:[t>0&&` `,V.jsx(`span`,{children:e.includes(` `)?`(${a(e)})`:a(e)})]},t))}),cc=({lessonId:e,shown:t,open:r,setups:i})=>{let{notes:a}=f[e].steps.watch;return V.jsx(as,{children:i.map((e,i)=>V.jsxs(`figure`,{children:[V.jsx(n,{setup:e,shown:t,open:r,size:3,label:L.cube}),V.jsx(`figcaption`,{children:V.jsx(B,{children:a[i]})})]},e))})},lc=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=L.blind.pairs;return V.jsxs(J,{"data-group":!0,children:[V.jsx(`h2`,{children:n}),V.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))}),V.jsx(`h2`,{children:i}),V.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>V.jsxs(`li`,{children:[V.jsx(`span`,{dir:`ltr`,children:V.jsx(B,{children:`{${e}} {${t}}`})}),V.jsx(oc,{...r}),V.jsx(sc,{groups:n})]},e+t))}),V.jsx(`p`,{children:V.jsx(B,{children:L.openSide})}),V.jsx(cc,{...t})]})},uc=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=L;return V.jsxs(J,{"data-group":!0,"data-is-pairs":`true`,children:[V.jsx(`h2`,{children:t}),V.jsxs(`p`,{children:[V.jsx(B,{children:a.pairs.start(n)}),` `,V.jsx(B,{children:a.pairs.table})]}),V.jsx(is,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return V.jsxs(U.Fragment,{children:[r&&V.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),V.jsxs(`li`,{dir:`ltr`,children:[V.jsx(`b`,{children:e}),` `,V.jsx(oc,{...t})]})]},e)})}),r&&V.jsx(Y,{title:a.repair,moves:r})]})},dc=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:o,repair:s,letters:c,own:l,trades:u}=e,{blind:d}=L;return V.jsxs(J,{"data-group":!0,children:[V.jsx(`h2`,{children:t}),V.jsxs(`header`,{children:[V.jsxs(`p`,{children:[V.jsx(B,{children:d.places(r,i)}),d.notes[n]&&V.jsxs(V.Fragment,{children:[` `,V.jsx(B,{children:d.notes[n]})]})]}),V.jsx(Y,{title:d.swap,moves:o})]}),V.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>V.jsxs(`li`,{children:[V.jsx(B,{children:`{${e}}`}),t?V.jsx(ac,{children:a(t)}):V.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&V.jsxs(V.Fragment,{children:[V.jsxs(`p`,{children:[V.jsx(B,{children:d.own}),` `,d.trade,u.map(([e,t])=>V.jsx(os,{children:V.jsx(B,{children:`{${e}} ⇄ {${t}}`})},e))]}),V.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>V.jsxs(`li`,{children:[V.jsx(B,{children:`{${e}}`}),V.jsx(sc,{groups:t})]},e))})]}),s&&V.jsx(Y,{title:d.repair,moves:s})]})},el=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},tl=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=z(r===`mini`?`both`:r),l=ot(e),u=!a||l.length>0,d=a?uc:dc,{buffers:f,swaps:p}=el(e);return V.jsxs(V.Fragment,{children:[n===0&&V.jsxs(V.Fragment,{children:[V.jsx(ic,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&V.jsxs(G,{children:[V.jsx(K,{children:L.notationKey}),V.jsxs(es,{children:[!a&&V.jsx(`li`,{children:V.jsx(B,{children:L.blind.table})}),l.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:`\`${e}\` ${L.otherLetters[e]}`})},e))]})]}),a&&V.jsx(lc,{examples:o,pictures:s})]}),t.sections.map(e=>V.jsx(d,{section:e,title:c[e.name]},e.name))]})},nl=s.filter(e=>`UFRLHJ`.includes(e)),rl=k.filter(e=>e.includes(`R`)),il=()=>{let{letters:e,moves:t}=L.megaminx;return V.jsxs(q,{children:[V.jsx(x,{setup:``,shown:k,look:`front`,letters:nl}),V.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>V.jsx(`li`,{children:V.jsx(B,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>V.jsxs(`figure`,{children:[V.jsx(x,{setup:``,shown:rl,look:`side`,turn:e}),V.jsx(`figcaption`,{children:V.jsx(B,{children:t[e]})})]},e)),V.jsxs(`figure`,{children:[V.jsx(x,{setup:`R2'`,shown:rl,look:`side`,turn:`side`}),V.jsx(`figcaption`,{children:V.jsx(B,{children:t.twice})})]})]})},al=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],X=new Uint8Array(512),Z=new Uint8Array(256);for(let e=0,t=1;e<255;e++)X[e]=t,X[e+255]=t,Z[t]=e,t=t<<1^(t&128?285:0);var ol=(e,t)=>e&&t?X[Z[e]+Z[t]]:0,sl=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=X[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=ol(t[n],r);t=e}return t},cl=(e,t)=>{let n=sl(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=ol(n[i+1],e)}return r},ll=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},ul=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},dl=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],eu=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},tu=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},nu=e=>{let t=new TextEncoder().encode(e),n=al.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=ll(t,a),l=[...c,...cl(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<dl.length;e++){let t=u.map(e=>e.slice()),n=dl[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);eu(t,i,ul(e));let r=tu(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},ru=e=>{let{size:t,matrix:n}=nu(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:iu,bottom:au}=it,ou={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(iu.slice(0,6)+au.slice(0,6))].map(un),isWide:!0}},su=()=>V.jsxs(q,{children:[V.jsx(N,{setup:``,shown:nn,isWide:!0,hasMiddle:!0}),V.jsx(`ul`,{children:L.square1.signs.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))}),Object.entries(L.square1.moves).map(([e,t])=>V.jsxs(`figure`,{children:[V.jsx(N,{setup:``,...ou[e]}),V.jsx(`figcaption`,{children:V.jsx(B,{children:t})})]},e))]}),cu=ut`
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
`,lu={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},uu={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},du=e=>dt.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,ed=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},td=({children:e})=>V.jsx(B,{children:`\`${e}\``}),nd=({moves:e,name:t})=>V.jsxs(lo,{children:[V.jsx(td,{children:e}),t&&V.jsx(`small`,{children:w.algorithms[t]})]}),rd=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?L.triggers.hammer:w.algorithms[e];return V.jsxs(io,{children:[V.jsx(`strong`,{children:L.triggers.label}),e.map(e=>V.jsxs(`span`,{children:[V.jsx(td,{children:uu[e]}),V.jsx(`span`,{children:t(e)})]},e))]})},id=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=U.useMemo(()=>ie(n),[n]);return V.jsx(N,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ad=({stage:e,sheetCase:t,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:d,way:f}=t,{look:p}=t,{size:m}=e,h=U.useMemo(()=>e.isFlat&&dn(ae(i),e.figureId),[e,i]);return V.jsxs(`figure`,{"data-flat":e.isFlat,children:[h&&V.jsx(cr,{figure:h,kept:O(h)}),m===`pyraminx`&&V.jsx(R,{setup:i,shown:a,hasWays:d,label:L.pyramid.picture}),m===`skewb`&&V.jsx(P,{setup:i,shown:a,way:f,label:L.skewb.picture}),m===`square1`&&V.jsx(id,{sheetCase:t,isWide:!0,label:L.square1.picture}),m===`megaminx`&&V.jsx(x,{setup:i,shown:a,look:p,label:L.megaminx.picture}),!h&&!rt(m)&&V.jsx(n,{setup:i,shown:a,isLeft:l,open:u,size:m,label:L.cube}),V.jsxs(`figcaption`,{children:[r,s&&V.jsxs(V.Fragment,{children:[` `,V.jsx(`b`,{children:w.algorithms[s]})]}),c&&V.jsxs(V.Fragment,{children:[` `,V.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&V.jsx(`div`,{children:V.jsx(td,{children:o})})]})]})},od=({goal:e,size:t})=>{let r=e.isBelow?L.goalBelow:L.goal,i=e.isBelow?L.goalBelowTag:L.goalTag;return V.jsxs(ao,{children:[t===`pyraminx`?V.jsx(R,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:r}):t===`skewb`?V.jsx(P,{setup:e.setup,shown:e.shown,label:r}):t===`square1`?V.jsx(id,{sheetCase:e,hasCut:!1,label:r}):t===`megaminx`?V.jsx(x,{setup:e.setup,shown:e.shown,look:e.look,label:r}):V.jsx(n,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:r}),V.jsxs(`figcaption`,{children:[`✓ `,i]})]})},sd=({stageId:e})=>{let t=lu[e],n=L.stageCallouts[e];return!t||!n?null:V.jsxs(so,{"data-kind":t,children:[V.jsx(`strong`,{children:L.callouts[t]}),V.jsx(B,{children:n})]})},cd=({stage:e,title:t})=>{let{cases:n,points:r}=L.stages[e.id],{number:i,text:a}=ed(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return V.jsxs(`section`,{"data-layout":e.layout,children:[V.jsx(od,{goal:e.goal,size:e.size}),V.jsxs(`div`,{children:[V.jsxs(oo,{"aria-label":i?t:void 0,children:[i&&V.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>V.jsx(nd,{moves:e,name:t},e)),V.jsx(`ul`,{children:r.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))}),V.jsx(sd,{stageId:e.id})]}),s?V.jsxs(co,{children:[V.jsx(`h3`,{children:L.cards.bigParityTitle}),V.jsx(`ul`,{children:L.cards.bigParityItems.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))})]}):V.jsx(uo,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>V.jsx(ad,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},ld=[`U`,`D`,`F`,`B`,`R`,`L`],ud=[`U`,`F`,`R`],dd=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ef=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:ud,tf=({size:e})=>V.jsxs(q,{children:[V.jsx(n,{setup:``,shown:ef(e),size:e,hasLetters:!0}),V.jsx(`ul`,{children:ld.map(e=>V.jsx(`li`,{children:V.jsx(B,{children:`\`${e}\` ${L.letters[e]}`})},e))}),Object.entries(L.moves).map(([t,r])=>V.jsxs(`figure`,{children:[V.jsx(n,{setup:``,shown:dd,size:e,turn:t}),V.jsx(`figcaption`,{children:V.jsx(B,{children:r})})]},t))]}),nf=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],rf=[`tDRF`],af=()=>V.jsxs(q,{children:[V.jsx(R,{setup:``,shown:se,view:`front`,hasLetters:!0}),V.jsx(`ul`,{children:Object.keys(E).map(e=>V.jsx(`li`,{children:V.jsx(B,{children:`\`${e}\` ${L.letters[e]}`})},e))}),Object.entries(L.pyramid.moves).map(([e,t])=>V.jsxs(`figure`,{children:[V.jsx(R,{setup:``,shown:e===`tip`?rf:nf,view:`front`,turn:e}),V.jsx(`figcaption`,{children:V.jsx(B,{children:t})})]},e))]}),of=[`R`,`DRB`,`URB`,`DRF`],sf={corner:of,back:of,wheel:lt},cf=()=>V.jsxs(q,{children:[V.jsx(P,{setup:``,shown:lt,hasLetters:!0}),V.jsx(`ul`,{children:Object.entries(L.skewb.letters).map(([e,t])=>V.jsx(`li`,{children:V.jsx(B,{children:`\`${e}\` ${t}`})},e))}),Object.entries(L.skewb.moves).map(([e,t])=>V.jsxs(`figure`,{children:[V.jsx(P,{setup:``,shown:sf[e],turn:e}),V.jsx(`figcaption`,{children:V.jsx(B,{children:t})})]},e))]}),lf={[D]:af,[u]:cf,[rn]:su,[tt]:il},uf=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=L,{megaminx:s}=L,c={pyraminx:{sides:Object.keys(E),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]},megaminx:{sides:Object.keys(s.letters),letters:s.letters,moves:s.moves}}[e.puzzle]??{sides:ld,letters:t,moves:n};return V.jsx(es,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...nt(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>V.jsx(`li`,{children:V.jsx(B,{children:e})},e))})},df=({texts:e,showRimSwatch:t})=>V.jsxs(no,{children:[e.map(e=>V.jsx(`p`,{children:V.jsx(B,{children:e})},e)),t&&V.jsx(ro,{children:L.cards.sq1RimNote})]}),ep=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),tp=({puzzle:e,size:t})=>{let n=lf[e]??tf;return V.jsx(n,{size:t})},np=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return V.jsxs(V.Fragment,{children:[i&&V.jsxs(G,{children:[V.jsx(K,{children:L.notationKey}),V.jsx(tp,{puzzle:e.puzzle,size:t.stages[0].size}),V.jsx(rd,{triggers:r})]}),V.jsx(df,{texts:[...L.legends[t.id],...ep(t)?[L.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&V.jsxs(G,{children:[V.jsx(K,{children:L.notationKey}),V.jsx(uf,{shown:e}),V.jsx(rd,{triggers:r})]}),t.stages.map(t=>V.jsx(cd,{stage:t,title:e.isList?ur(t.id):f[t.id].title},t.id))]})},rp=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:L.cards.pyraGuideTitle,items:L.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:L.cards.pllGuideTitle,items:L.cards.pllGuideItems}:null,ip=({shown:e,page:t,index:n,triggers:r})=>V.jsxs(V.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&V.jsxs(V.Fragment,{children:[V.jsx(df,{texts:L.lists[e.id]}),V.jsxs(G,{children:[V.jsx(K,{children:L.notationKey}),V.jsx(uf,{shown:e}),V.jsx(rd,{triggers:r})]})]}),t.groups.map(t=>V.jsx(rc,{group:t,extraCard:rp(e.id,t.lessonId)},t.lessonId))]}),ap=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:V.jsxs(ss,{"data-on-paper":!0,children:[V.jsxs(`header`,{children:[V.jsx(`h3`,{children:L.tracker.title}),t&&V.jsxs(`small`,{children:[L.tracker.nextPrefix,` `,V.jsx(`b`,{children:Q(t)})]})]}),V.jsx(`ul`,{children:n.map(e=>V.jsx(`li`,{children:f[e.id].title},e.id))}),V.jsxs(`footer`,{children:[V.jsxs(`span`,{children:[L.tracker.firstSolve,V.jsx(cs,{})]}),V.jsxs(`span`,{children:[L.tracker.bestTime,V.jsx(cs,{})]})]})]})},op=({shown:e,showQr:t})=>{let n=an(e.puzzle),r=U.useMemo(()=>t?ru(n):null,[t,n]);return V.jsxs(ls,{children:[V.jsxs(`div`,{children:[V.jsx(`strong`,{children:b.name}),V.jsx(`span`,{children:Q(e)}),V.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&V.jsxs(us,{children:[V.jsx(`span`,{children:L.footer.scan}),V.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:V.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},sp=14,cp=6,lp=({groups:e})=>e.flatMap(({cases:e})=>e).length,up=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?b.blindPuzzle(tr(e)):w.levels[t],$=({id:e,level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${z(r).kinds[i]}`:L.blind.names[e]??n??rr(t),dp=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),p=n===u.length-1,m=d?up(e):0,h=n===0?`h1`:`p`;return V.jsxs(sa,{"data-accent":du(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||lp(t)<=sp),"data-has-few":d&&lp(t)<=cp,"data-is-dense":s||o&&!d,children:[V.jsxs(ca,{children:[V.jsxs(la,{children:[V.jsx(`span`,{children:V.jsx(ue,{puzzle:e.puzzle})}),V.jsxs(`div`,{children:[V.jsx(h,{children:Q(e)}),V.jsxs(ua,{children:[V.jsx(M,{children:V.jsx(`bdi`,{children:$(e)})}),L.blind.credits[e.id]&&V.jsx(`span`,{children:L.blind.credits[e.id]}),t.stages&&V.jsx(`span`,{children:L.pages[t.id]}),f&&V.jsx(`span`,{"data-on-paper":!0,children:L.tick})]})]})]}),V.jsxs(da,{children:[m>0&&n===u.findIndex(({groups:e})=>e)&&V.jsx(to,{"data-on-paper":!0,children:L.tracker.mastered(m)}),V.jsxs(eo,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&V.jsx(ip,{shown:e,page:t,index:n,triggers:r}),t.stages&&V.jsx(np,{shown:e,page:t,index:n,triggers:r}),l&&V.jsx(tl,{shown:e,page:t,index:n}),p&&V.jsx(ap,{shown:e,nextSheet:a}),V.jsx(op,{shown:e,showQr:p})]})},em=({sheets:e,shown:t,onChoose:n})=>V.jsx(sr,{id:`sheet`,select:!0,size:`small`,label:L.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>V.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),tm=()=>{let[e,t]=U.useState(!1),n=w.blind;return V.jsxs(V.Fragment,{children:[V.jsx(W,{icon:V.jsx(oi,{}),label:n.hold.open,variant:`outlined`,"aria-haspopup":`dialog`,onClick:()=>t(!0)}),V.jsxs(S,{open:e,fullWidth:!0,maxWidth:`xs`,"aria-label":n.hold.title,onClose:()=>t(!1),children:[V.jsx(j,{children:V.jsx(i,{})}),V.jsx(nr,{children:V.jsx(_,{onClick:()=>t(!1),children:n.close})})]})]})},nm=e=>{U.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},rm=({puzzle:e,onBack:n})=>{let i=en(e),[a,o]=U.useState(!1),[s,c]=U.useState(!1),[l,u]=U.useState(()=>{let{isCoach:e,session:t}=re(),n=e?g.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:ln.find(({key:e})=>e===r().lastStep)?.lesson,a=i.find(({id:e})=>te().endsWith(`/${e}`));return a?a.id:(i.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??i[0]).id});U.useEffect(()=>tn(e,`sheet${e}`,l),[e,l]);let d=i.findIndex(({id:e})=>e===l),f=i[d],p=i[d+1],m=U.useMemo(()=>at(f),[f]);return nm(f.letterKind?`${Q(f)} (${$(f)})`:Q(f)),V.jsx(ti,{value:e===D,children:V.jsxs(ia,{children:[V.jsx(t,{styles:cu}),V.jsx(ri,{title:L.open,onBack:n}),V.jsxs(aa,{"aria-label":L.open,children:[i.length>1&&V.jsx(em,{sheets:i,shown:f,onChoose:u}),V.jsxs(oa,{children:[V.jsx(W,{icon:V.jsx(ii,{}),label:L.options.bwSymbols,variant:a?`filled`:`outlined`,color:a?`primary`:`default`,onClick:()=>o(e=>!e),"aria-pressed":a}),V.jsx(W,{icon:V.jsx(ai,{}),label:L.options.inkSaver,variant:s?`filled`:`outlined`,color:s?`primary`:`default`,onClick:()=>c(e=>!e),"aria-pressed":s}),f.letterKind&&V.jsx(tm,{})]}),V.jsx(_,{variant:`contained`,startIcon:V.jsx(si,{}),sx:{minHeight:48},onClick:()=>window.print(),children:L.print})]}),V.jsx(lr,{isBlind:!!f.letterKind,children:V.jsx(or,{value:a,children:V.jsx(`main`,{"data-theme":`light`,"data-signs":a?`true`:void 0,children:f.pages.map((e,t)=>V.jsx(dp,{shown:f,page:e,index:t,triggers:m,inkSaver:s,nextSheet:p},`${l} ${e.id}`))})})})]})})};export{rm as default};