import{$i as e,Al as t,At as n,Bt as r,Bu as i,C as a,Di as o,Dt as s,Du as c,Et as l,Eu as u,Fu as d,Gu as f,Hi as p,It as m,Iu as h,Ki as g,Ku as _,Ll as ee,Ls as te,Lu as ne,Mc as re,Mi as ie,Mt as ae,Nt as oe,O as v,Ot as se,Ou as y,Pt as ce,Qc as b,Qt as le,Qu as ue,Ru as x,S,Sa as C,Tt as w,Tu as de,Ul as T,Uu as E,Vs as D,Wl as et,Xc as O,Xs as tt,Zi as k,_c as nt,ao as rt,as as it,d as A,dc as at,ds as ot,ea as j,ed as st,fs as ct,g as M,jl as lt,js as ut,jt as dt,ka as en,kl as tn,kt as nn,ku as rn,la as an,ls as on,na as sn,oa as cn,ou as ln,q as un,ql as dn,qu as er,rc as tr,tc as nr,u as rr,v as N,va as ir,vs as ar,ws as or,wt as sr,wu as P,xt as F,ys as cr,zu as lr}from"./index-jPcMY6Rc.js";import{t as ur}from"./TextField-DEXq8IBt.js";import{a as dr,c as ei,i as ti,o as I,s as ni,t as ri}from"./useTrainerView-Da8p5obD.js";import{n as L,o as ii,r as ai}from"./LessonText-ByzR9g5r.js";import{t as oi}from"./TopBar-1fw1t64F.js";var R=ne(),si=P(R.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),ci=P(R.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),li=P(R.jsx(`path`,{d:`M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9m5.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m-3-4c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9M5 11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S7.33 13 6.5 13 5 12.33 5 11.5m6-4c0 .83-.67 1.5-1.5 1.5S8 8.33 8 7.5 8.67 6 9.5 6s1.5.67 1.5 1.5`}),`Palette`),ui=P(R.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),di=P(R.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function ea(e){return h(`MuiChip`,e)}var z=d(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),B=st(ue(),1),ta=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${E(r)}`,`color${E(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return f(c,ea,t)},na=y(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>rn(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${z.avatar}`]:t.avatar},{[`& .${z.icon}`]:t.icon},{[`& .${z.deleteIcon}`]:t.deleteIcon},t.root,t[`size${E(o)}`],t[`color${E(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(c(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...de(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${z.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${z.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${z.icon}`]:{marginLeft:5,marginRight:-6},[`& .${z.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${z.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${z.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${z.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(T([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${z.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${z.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(T([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(T([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${z.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${z.avatar}`]:{marginLeft:4},[`& .${z.icon}`]:{marginLeft:4},[`& .${z.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${z.avatar}`]:{marginLeft:2},[`& .${z.icon}`]:{marginLeft:2},[`& .${z.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(T()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${z.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ra=y(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function ia(e){return e.key===`Backspace`||e.key===`Delete`}var V=B.forwardRef(function(e,t){let n=u({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:l=!1,icon:d,label:f,onClick:p,onDelete:m,onKeyDown:h,onKeyUp:g,size:ee=`medium`,variant:te=`filled`,tabIndex:ne,skipFocusWhenDisabled:re=!1,slots:ie={},slotProps:ae={},...oe}=n,{nativeButton:v,...se}=oe,y=B.useRef(null),ce=ln(y,t),b=e=>{e.stopPropagation(),m(e)},le=e=>{e.currentTarget===e.target&&ia(e)&&e.preventDefault(),h&&h(e)},ue=e=>{e.currentTarget===e.target&&m&&!l&&ia(e)&&m(e),g&&g(e)},x=a!==!1&&p?!0:a,S=x||m?et:s||`div`,C={...n,component:S,disabled:l,size:ee,color:o,iconColor:B.isValidElement(d)&&d.props.color||o,onDelete:!!m,clickable:x,variant:te},w=ta(C),de=S===et?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:w.focusVisible,...m&&{disableRipple:!0},...v!==void 0&&{nativeButton:v}}:{},T=null;m&&(T=c&&B.isValidElement(c)?B.cloneElement(c,{className:_(c.props.className,w.deleteIcon),onClick:b}):R.jsx(di,{className:w.deleteIcon,onClick:b}));let E=null;r&&B.isValidElement(r)&&(E=B.cloneElement(r,{className:_(w.avatar,r.props.className)}));let D=null;d&&B.isValidElement(d)&&(D=B.cloneElement(d,{className:_(w.icon,d.props.className)}));let O={slots:ie,slotProps:ae},[tt,k]=dn(`root`,{elementType:na,externalForwardedProps:{...O,...se},ownerState:C,shouldForwardComponentProp:!0,ref:ce,className:_(w.root,i),additionalProps:{disabled:x&&l?!0:void 0,tabIndex:re&&l?-1:ne,...de},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),p?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),le(t)},onKeyUp:t=>{e.onKeyUp?.(t),ue(t)}})}),[nt,rt]=dn(`label`,{elementType:ra,externalForwardedProps:O,ownerState:C,className:w.label});return R.jsxs(tt,{as:S,...k,children:[E||D,R.jsx(nt,{...rt,children:f}),T]})}),aa=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,oa=Object.entries(v).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),sa=x.div`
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
`,ca=x.nav`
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
`,la=x.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,ua=x(ai)`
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

    ${oa}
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
    font-family: ${aa};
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
`,da=x.header`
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
`,eo=x.div`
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
`,to=x.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,no=x.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,ro=x.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,io=x.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,H=x.div`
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
`,U=x.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,ao=x.div`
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
`,oo=x.span`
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
`,so=x.div`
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
`,W=x.div`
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
`,co=x.figure`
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
`,lo=x.h2`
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
`,uo=x.div`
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
`,es=x.aside`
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
`,ts=x.div`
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
`,ns=x.div`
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
    ${un}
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
`,rs=x.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,is=x.section`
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
  ${un}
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
`,as=x.div`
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
`,os=x.div`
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
`,G=x.section`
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
`,ss=x.ul`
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
    font-family: ${aa};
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
`,cs=x.div`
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
`,ls=x.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,us=x.aside`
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
`,ds=x.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ec=x.footer`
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
`,tc=x.div`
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
`,nc=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,rc=(e,t)=>{let n=new Map(it(t).shown.map(on));return{size:3,stickers:Object.entries(ot(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:nc(r,`L`,`R`),row:nc(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},ic=[`topCorners`,`winterTop`],ac=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=B.useMemo(()=>{if(ri(r))return null;let e=b(O(n));return ic.includes(t)?rc(e,t):ae(t)?dt(e,t):null},[t,n,r]);return i?R.jsx(dr,{figure:i}):R.jsx(rr,{trainerCase:e})},oc=({group:{lessonId:t,cases:n},extraCard:r})=>R.jsxs(is,{"data-group":!0,"data-is-wide":n[0].cubeSize===cr,children:[R.jsxs(`h2`,{children:[ti(t),` `,R.jsx(F,{children:oe(t)})]}),R.jsxs(`ul`,{children:[n.map(t=>{let{id:n,algorithm:r}=t;return R.jsxs(`li`,{children:[R.jsx(ac,{sheetCase:t}),R.jsxs(`div`,{children:[R.jsxs(`p`,{children:[e.cases[n],` `,R.jsx(F,{children:se(n)})]}),R.jsx(L,{children:`\`${r}\``})]})]},n)}),r&&R.jsxs(es,{as:`li`,"data-info-card":`true`,children:[R.jsx(`h3`,{children:r.title}),R.jsx(`ul`,{children:r.items.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]})]})]}),sc=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=I(e),o=n.length>0||r.length>0;return R.jsxs(as,{children:[R.jsx(`ol`,{children:t.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:k.blind.plan[e]})},e))}),R.jsxs(`figure`,{children:[R.jsx(ni,{letterKind:e,title:a,buffers:n,swaps:r}),R.jsxs(`figcaption`,{children:[R.jsx(L,{children:i}),o&&R.jsxs(os,{children:[n.length>0&&R.jsx(`span`,{"data-kind":`buffer`,children:k.letterNet.buffer}),r.length>0&&R.jsx(`span`,{"data-kind":`swap`,children:k.letterNet.swap})]})]})]})]})},K=({title:e,moves:t})=>R.jsxs(ts,{children:[e,` `,R.jsx(L,{children:`\`${t}\``})]}),q=({children:e})=>R.jsx(`code`,{dir:`ltr`,children:e}),cc=({before:e,parts:t})=>R.jsxs(q,{children:[e&&R.jsxs(`span`,{children:[r(e),`: `]}),R.jsxs(`span`,{children:[`[`,t.map(r).join(`, `),`]`]})]}),lc=({groups:e})=>R.jsx(q,{children:e.map((e,t)=>R.jsxs(B.Fragment,{children:[t>0&&` `,R.jsx(`span`,{children:e.includes(` `)?`(${r(e)})`:r(e)})]},t))}),uc=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=g[e].steps.watch;return R.jsx(cs,{children:r.map((e,r)=>R.jsxs(`figure`,{children:[R.jsx(a,{setup:e,shown:t,open:n,size:3,label:k.cube}),R.jsx(`figcaption`,{children:R.jsx(L,{children:i[r]})})]},e))})},dc=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=k.blind.pairs;return R.jsxs(G,{"data-group":!0,children:[R.jsx(`h2`,{children:n}),R.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(`h2`,{children:i}),R.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>R.jsxs(`li`,{children:[R.jsx(`span`,{dir:`ltr`,children:R.jsx(L,{children:`{${e}} {${t}}`})}),R.jsx(cc,{...r}),R.jsx(lc,{groups:n})]},e+t))}),R.jsx(`p`,{children:R.jsx(L,{children:k.openSide})}),R.jsx(uc,{...t})]})},el=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=k;return R.jsxs(G,{"data-group":!0,"data-is-pairs":`true`,children:[R.jsx(`h2`,{children:t}),R.jsxs(`p`,{children:[R.jsx(L,{children:a.pairs.start(n)}),` `,R.jsx(L,{children:a.pairs.table})]}),R.jsx(ss,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return R.jsxs(B.Fragment,{children:[r&&R.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),R.jsxs(`li`,{dir:`ltr`,children:[R.jsx(`b`,{children:e}),` `,R.jsx(cc,{...t})]})]},e)})}),r&&R.jsx(K,{title:a.repair,moves:r})]})},tl=({section:e,title:t})=>{let{kind:n,start:i,spot:a,swap:o,repair:s,letters:c,own:l,trades:u}=e,{blind:d}=k;return R.jsxs(G,{"data-group":!0,children:[R.jsx(`h2`,{children:t}),R.jsxs(`header`,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:d.places(i,a)}),d.notes[n]&&R.jsxs(R.Fragment,{children:[` `,R.jsx(L,{children:d.notes[n]})]})]}),R.jsx(K,{title:d.swap,moves:o})]}),R.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),t?R.jsx(q,{children:r(t)}):R.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&R.jsxs(R.Fragment,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:d.own}),` `,d.trade,u.map(([e,t])=>R.jsx(ls,{children:R.jsx(L,{children:`{${e}} ⇄ {${t}}`})},e))]}),R.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),R.jsx(lc,{groups:t})]},e))})]}),s&&R.jsx(K,{title:d.repair,moves:s})]})},nl=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},rl=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=I(r===`mini`?`both`:r),l=nn(e),u=!a||l.length>0,d=a?el:tl,{buffers:f,swaps:p}=nl(e);return R.jsxs(R.Fragment,{children:[n===0&&R.jsxs(R.Fragment,{children:[R.jsx(sc,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&R.jsxs(H,{children:[R.jsx(U,{children:k.notationKey}),R.jsxs(rs,{children:[!a&&R.jsx(`li`,{children:R.jsx(L,{children:k.blind.table})}),l.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${k.otherLetters[e]}`})},e))]})]}),a&&R.jsx(dc,{examples:o,pictures:s})]}),t.sections.map(e=>R.jsx(d,{section:e,title:c[e.name]},e.name))]})},il=re.filter(e=>`UFRLHJ`.includes(e)),al=at.filter(e=>e.includes(`R`)),ol=()=>{let{letters:e,moves:t}=k.megaminx;return R.jsxs(W,{children:[R.jsx(S,{setup:``,shown:at,look:`front`,letters:il}),R.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>R.jsxs(`figure`,{children:[R.jsx(S,{setup:``,shown:al,look:`side`,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t[e]})})]},e)),R.jsxs(`figure`,{children:[R.jsx(S,{setup:`R2'`,shown:al,look:`side`,turn:`side`}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t.twice})})]})]})},sl=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],J=new Uint8Array(512),Y=new Uint8Array(256);for(let e=0,t=1;e<255;e++)J[e]=t,J[e+255]=t,Y[t]=e,t=t<<1^(t&128?285:0);var cl=(e,t)=>e&&t?J[Y[e]+Y[t]]:0,ll=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=J[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=cl(t[n],r);t=e}return t},ul=(e,t)=>{let n=ll(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=cl(n[i+1],e)}return r},dl=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},eu=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},tu=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],nu=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},ru=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},iu=e=>{let t=new TextEncoder().encode(e),n=sl.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=dl(t,a),l=[...c,...ul(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<tu.length;e++){let t=u.map(e=>e.slice()),n=tu[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);nu(t,i,eu(e));let r=ru(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},au=e=>{let{size:t,matrix:n}=iu(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:ou,bottom:su}=ar,cu={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(ou.slice(0,6)+su.slice(0,6))].map(or),isWide:!0}},lu=()=>R.jsxs(W,{children:[R.jsx(A,{setup:``,shown:ct,isWide:!0,hasMiddle:!0}),R.jsx(`ul`,{children:k.square1.signs.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),Object.entries(k.square1.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(A,{setup:``,...cu[e]}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),uu=i`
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
`,du={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},ed={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},td=e=>ir.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,nd=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},X=({children:e})=>R.jsx(L,{children:`\`${e}\``}),rd=({moves:e,name:t})=>R.jsxs(ts,{children:[R.jsx(X,{children:e}),t&&R.jsx(`small`,{children:j.algorithms[t]})]}),Z=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?k.triggers.hammer:j.algorithms[e];return R.jsxs(so,{children:[R.jsx(`strong`,{children:k.triggers.label}),e.map(e=>R.jsxs(`span`,{children:[R.jsx(X,{children:ed[e]}),R.jsx(`span`,{children:t(e)})]},e))]})},id=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=B.useMemo(()=>ut(n),[n]);return R.jsx(A,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ad=({stage:e,sheetCase:t,text:r})=>{let{setup:i,shown:o,moves:s,name:c,times:l,isLeft:u,open:d,hasWays:f,way:p}=t,{look:m}=t,{size:h}=e,g=B.useMemo(()=>e.isFlat&&dt(b(i),e.figureId),[e,i]);return R.jsxs(`figure`,{"data-flat":e.isFlat,children:[g&&R.jsx(dr,{figure:g,kept:n(g)}),h===`pyraminx`&&R.jsx(N,{setup:i,shown:o,hasWays:f,label:k.pyramid.picture}),h===`skewb`&&R.jsx(M,{setup:i,shown:o,way:p,label:k.skewb.picture}),h===`square1`&&R.jsx(id,{sheetCase:t,isWide:!0,label:k.square1.picture}),h===`megaminx`&&R.jsx(S,{setup:i,shown:o,look:m,label:k.megaminx.picture}),!g&&!rt(h)&&R.jsx(a,{setup:i,shown:o,isLeft:u,open:d,size:h,label:k.cube}),R.jsxs(`figcaption`,{children:[r,c&&R.jsxs(R.Fragment,{children:[` `,R.jsx(`b`,{children:j.algorithms[c]})]}),l&&R.jsxs(R.Fragment,{children:[` `,R.jsxs(`b`,{dir:`ltr`,children:[`×`,l]})]}),s&&!c&&R.jsx(`div`,{children:R.jsx(X,{children:s})})]})]})},od=({goal:e,size:t})=>{let n=e.isBelow?k.goalBelow:k.goal,r=e.isBelow?k.goalBelowTag:k.goalTag;return R.jsxs(co,{children:[t===`pyraminx`?R.jsx(N,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?R.jsx(M,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?R.jsx(id,{sheetCase:e,hasCut:!1,label:n}):t===`megaminx`?R.jsx(S,{setup:e.setup,shown:e.shown,look:e.look,label:n}):R.jsx(a,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),R.jsxs(`figcaption`,{children:[`✓ `,r]})]})},sd=({stageId:e})=>{let t=du[e],n=k.stageCallouts[e];return!t||!n?null:R.jsxs(uo,{"data-kind":t,children:[R.jsx(`strong`,{children:k.callouts[t]}),R.jsx(L,{children:n})]})},cd=({stage:e,title:t})=>{let{cases:n,points:r}=k.stages[e.id],{number:i,text:a}=nd(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return R.jsxs(`section`,{"data-layout":e.layout,children:[R.jsx(od,{goal:e.goal,size:e.size}),R.jsxs(`div`,{children:[R.jsxs(lo,{"aria-label":i?t:void 0,children:[i&&R.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>R.jsx(rd,{moves:e,name:t},e)),R.jsx(`ul`,{children:r.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(sd,{stageId:e.id})]}),s?R.jsxs(es,{children:[R.jsx(`h3`,{children:k.cards.bigParityTitle}),R.jsx(`ul`,{children:k.cards.bigParityItems.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]}):R.jsx(ns,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>R.jsx(ad,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},ld=[`U`,`D`,`F`,`B`,`R`,`L`],ud=[`U`,`F`,`R`],dd=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ef=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:ud,tf=({size:e})=>R.jsxs(W,{children:[R.jsx(a,{setup:``,shown:ef(e),size:e,hasLetters:!0}),R.jsx(`ul`,{children:ld.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${k.letters[e]}`})},e))}),Object.entries(k.moves).map(([t,n])=>R.jsxs(`figure`,{children:[R.jsx(a,{setup:``,shown:dd,size:e,turn:t}),R.jsx(`figcaption`,{children:R.jsx(L,{children:n})})]},t))]}),nf=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],rf=[`tDRF`],af=()=>R.jsxs(W,{children:[R.jsx(N,{setup:``,shown:tt,view:`front`,hasLetters:!0}),R.jsx(`ul`,{children:Object.keys(nr).map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${k.letters[e]}`})},e))}),Object.entries(k.pyramid.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(N,{setup:``,shown:e===`tip`?rf:nf,view:`front`,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),of=[`R`,`DRB`,`URB`,`DRF`],sf={corner:of,back:of,wheel:te},cf=()=>R.jsxs(W,{children:[R.jsx(M,{setup:``,shown:te,hasLetters:!0}),R.jsx(`ul`,{children:Object.entries(k.skewb.letters).map(([e,t])=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${t}`})},e))}),Object.entries(k.skewb.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(M,{setup:``,shown:sf[e],turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),lf={[tr]:af,[D]:cf,[cr]:lu,[nt]:ol},uf=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=k,{megaminx:s}=k,c={pyraminx:{sides:Object.keys(nr),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]},megaminx:{sides:Object.keys(s.letters),letters:s.letters,moves:s.moves}}[e.puzzle]??{sides:ld,letters:t,moves:n};return R.jsx(rs,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...sr(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})},df=({texts:e,showRimSwatch:t})=>R.jsxs(ao,{children:[e.map(e=>R.jsx(`p`,{children:R.jsx(L,{children:e})},e)),t&&R.jsx(oo,{children:k.cards.sq1RimNote})]}),ep=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),tp=({puzzle:e,size:t})=>{let n=lf[e]??tf;return R.jsx(n,{size:t})},np=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return R.jsxs(R.Fragment,{children:[i&&R.jsxs(H,{children:[R.jsx(U,{children:k.notationKey}),R.jsx(tp,{puzzle:e.puzzle,size:t.stages[0].size}),R.jsx(Z,{triggers:r})]}),R.jsx(df,{texts:[...k.legends[t.id],...ep(t)?[k.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&R.jsxs(H,{children:[R.jsx(U,{children:k.notationKey}),R.jsx(uf,{shown:e}),R.jsx(Z,{triggers:r})]}),t.stages.map(t=>R.jsx(cd,{stage:t,title:e.isList?ti(t.id):g[t.id].title},t.id))]})},rp=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:k.cards.pyraGuideTitle,items:k.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:k.cards.pllGuideTitle,items:k.cards.pllGuideItems}:null,ip=({shown:e,page:t,index:n,triggers:r})=>R.jsxs(R.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&R.jsxs(R.Fragment,{children:[R.jsx(df,{texts:k.lists[e.id]}),R.jsxs(H,{children:[R.jsx(U,{children:k.notationKey}),R.jsx(uf,{shown:e}),R.jsx(Z,{triggers:r})]})]}),t.groups.map(t=>R.jsx(oc,{group:t,extraCard:rp(e.id,t.lessonId)},t.lessonId))]}),ap=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:R.jsxs(us,{"data-on-paper":!0,children:[R.jsxs(`header`,{children:[R.jsx(`h3`,{children:k.tracker.title}),t&&R.jsxs(`small`,{children:[k.tracker.nextPrefix,` `,R.jsx(`b`,{children:Q(t)})]})]}),R.jsx(`ul`,{children:n.map(e=>R.jsx(`li`,{children:g[e.id].title},e.id))}),R.jsxs(`footer`,{children:[R.jsxs(`span`,{children:[k.tracker.firstSolve,R.jsx(ds,{})]}),R.jsxs(`span`,{children:[k.tracker.bestTime,R.jsx(ds,{})]})]})]})},op=({shown:e,showQr:t})=>{let n=l(e.puzzle),r=B.useMemo(()=>t?au(n):null,[t,n]);return R.jsxs(ec,{children:[R.jsxs(`div`,{children:[R.jsx(`strong`,{children:p.name}),R.jsx(`span`,{children:Q(e)}),R.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&R.jsxs(tc,{children:[R.jsx(`span`,{children:k.footer.scan}),R.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:R.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},sp=14,cp=6,lp=({groups:e})=>e.flatMap(({cases:e})=>e).length,up=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,Q=({puzzle:e,level:t,letterKind:n})=>n?p.blindPuzzle(en(e)):j.levels[t],$=({id:e,level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${I(r).kinds[i]}`:k.blind.names[e]??n??ce(t),dp=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),p=n===u.length-1,m=d?up(e):0,h=n===0?`h1`:`p`;return R.jsxs(ua,{"data-accent":td(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||lp(t)<=sp),"data-has-few":d&&lp(t)<=cp,"data-is-dense":s||o&&!d,children:[R.jsxs(da,{children:[R.jsxs(eo,{children:[R.jsx(`span`,{children:R.jsx(an,{puzzle:e.puzzle})}),R.jsxs(`div`,{children:[R.jsx(h,{children:Q(e)}),R.jsxs(to,{children:[R.jsx(F,{children:R.jsx(`bdi`,{children:$(e)})}),k.blind.credits[e.id]&&R.jsx(`span`,{children:k.blind.credits[e.id]}),t.stages&&R.jsx(`span`,{children:k.pages[t.id]}),f&&R.jsx(`span`,{"data-on-paper":!0,children:k.tick})]})]})]}),R.jsxs(no,{children:[m>0&&n===u.findIndex(({groups:e})=>e)&&R.jsx(io,{"data-on-paper":!0,children:k.tracker.mastered(m)}),R.jsxs(ro,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&R.jsx(ip,{shown:e,page:t,index:n,triggers:r}),t.stages&&R.jsx(np,{shown:e,page:t,index:n,triggers:r}),l&&R.jsx(rl,{shown:e,page:t,index:n}),p&&R.jsx(ap,{shown:e,nextSheet:a}),R.jsx(op,{shown:e,showQr:p})]})},em=({sheets:e,shown:t,onChoose:n})=>R.jsx(ur,{id:`sheet`,select:!0,size:`small`,label:k.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>R.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),tm=()=>{let[e,n]=B.useState(!1),r=j.blind;return R.jsxs(R.Fragment,{children:[R.jsx(V,{icon:R.jsx(li,{}),label:r.hold.open,variant:`outlined`,"aria-haspopup":`dialog`,onClick:()=>n(!0)}),R.jsxs(lt,{open:e,fullWidth:!0,maxWidth:`xs`,"aria-label":r.hold.title,onClose:()=>n(!1),children:[R.jsx(tn,{children:R.jsx(m,{})}),R.jsx(t,{children:R.jsx(ee,{onClick:()=>n(!1),children:r.close})})]})]})},nm=e=>{B.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},rm=({puzzle:e,onBack:t})=>{let n=s(e),[r,i]=B.useState(!1),[a,c]=B.useState(!1),[l,u]=B.useState(()=>{let{isCoach:e,session:t}=er(),r=e?ie.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:C.find(({key:e})=>e===o().lastStep)?.lesson,i=n.find(({id:e})=>sn().endsWith(`/${e}`));return i?i.id:(n.find(({level:e,levels:t=[e]})=>t.includes(r?.level))??n[0]).id});B.useEffect(()=>cn(e,`sheet${e}`,l),[e,l]);let d=n.findIndex(({id:e})=>e===l),f=n[d],p=n[d+1],m=B.useMemo(()=>w(f),[f]);return nm(f.letterKind?`${Q(f)} (${$(f)})`:Q(f)),R.jsx(ii,{value:e===tr,children:R.jsxs(sa,{children:[R.jsx(lr,{styles:uu}),R.jsx(oi,{title:k.open,onBack:t}),R.jsxs(ca,{"aria-label":k.open,children:[n.length>1&&R.jsx(em,{sheets:n,shown:f,onChoose:u}),R.jsxs(la,{children:[R.jsx(V,{icon:R.jsx(si,{}),label:k.options.bwSymbols,variant:r?`filled`:`outlined`,color:r?`primary`:`default`,onClick:()=>i(e=>!e),"aria-pressed":r}),R.jsx(V,{icon:R.jsx(ci,{}),label:k.options.inkSaver,variant:a?`filled`:`outlined`,color:a?`primary`:`default`,onClick:()=>c(e=>!e),"aria-pressed":a}),f.letterKind&&R.jsx(tm,{})]}),R.jsx(ee,{variant:`contained`,startIcon:R.jsx(ui,{}),sx:{minHeight:48},onClick:()=>window.print(),children:k.print})]}),R.jsx(ei,{isBlind:!!f.letterKind,children:R.jsx(le,{value:r,children:R.jsx(`main`,{"data-theme":`light`,"data-signs":r?`true`:void 0,children:f.pages.map((e,t)=>R.jsx(dp,{shown:f,page:e,index:t,triggers:m,inkSaver:a,nextSheet:p},`${l} ${e.id}`))})})})]})})};export{rm as default};