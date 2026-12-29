import{$o as e,$u as t,Ac as n,Al as r,As as i,At as a,Au as o,Bt as s,Bu as c,C as l,Dt as u,Du as d,Et as f,Eu as p,Fs as m,Gl as h,Go as g,Gs as _,It as ee,Iu as te,Jl as ne,Ju as re,Ko as ie,Ku as ae,Ls as v,Lu as oe,Mc as y,Ml as se,Mt as ce,Ni as le,Nt as b,O as ue,Oi as de,Ot as x,Ou as S,Pt as C,Qi as w,Qo as et,Qt as tt,Rl as T,Ru as nt,S as E,Tt as rt,Tu as D,Ui as it,Uo as at,Vu as ot,Wl as O,Wu as k,Xc as st,Zs as ct,_s as lt,al as A,cl as j,d as M,ds as ut,el as N,fc as dt,g as P,is as en,jl as tn,jt as nn,kt as rn,ku as an,la as on,ml as sn,na as cn,nn as ln,q as un,qu as F,sl as dn,su as er,td as tr,tn as nr,u as rr,ul as ir,v as I,wt as ar,xs as or,xt as sr,za as cr,zo as lr,zu as L}from"./index-BCwxH-4j.js";import{t as ur}from"./TextField-DQ7yq6V4.js";import{a as dr,c as ei,i as ti,o as R,s as ni,t as ri}from"./useTrainerView-BWFCdz_T.js";import{n as z,o as ii,r as ai}from"./LessonText-CL7yu3hR.js";import{t as oi}from"./TopBar-BW4ONOoQ.js";var B=nt(),si=D(B.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),ci=D(B.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),li=D(B.jsx(`path`,{d:`M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9m5.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m-3-4c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9M5 11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S7.33 13 6.5 13 5 12.33 5 11.5m6-4c0 .83-.67 1.5-1.5 1.5S8 8.33 8 7.5 8.67 6 9.5 6s1.5.67 1.5 1.5`}),`Palette`),ui=D(B.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),di=D(B.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function ea(e){return oe(`MuiChip`,e)}var V=te(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),H=tr(t(),1),ta=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${k(r)}`,`color${k(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return ae(c,ea,t)},na=an(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>o(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${V.avatar}`]:t.avatar},{[`& .${V.icon}`]:t.icon},{[`& .${V.deleteIcon}`]:t.deleteIcon},t.root,t[`size${k(o)}`],t[`color${k(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(S(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...p(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${V.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${V.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${V.icon}`]:{marginLeft:5,marginRight:-6},[`& .${V.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${V.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${V.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${V.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${V.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${V.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(O([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${V.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${V.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${V.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${V.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(O([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${V.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${V.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(O([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${V.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${V.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${V.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${V.avatar}`]:{marginLeft:4},[`& .${V.icon}`]:{marginLeft:4},[`& .${V.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${V.avatar}`]:{marginLeft:2},[`& .${V.icon}`]:{marginLeft:2},[`& .${V.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(O()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${V.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${V.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${V.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ra=an(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function ia(e){return e.key===`Backspace`||e.key===`Delete`}var U=H.forwardRef(function(e,t){let n=d({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:l=!1,icon:u,label:f,onClick:p,onDelete:m,onKeyDown:g,onKeyUp:_,size:ee=`medium`,variant:te=`filled`,tabIndex:re,skipFocusWhenDisabled:ie=!1,slots:ae={},slotProps:v={},...oe}=n,{nativeButton:y,...se}=oe,ce=H.useRef(null),le=er(ce,t),b=e=>{e.stopPropagation(),m(e)},ue=e=>{e.currentTarget===e.target&&ia(e)&&e.preventDefault(),g&&g(e)},de=e=>{e.currentTarget===e.target&&m&&!l&&ia(e)&&m(e),_&&_(e)},x=a!==!1&&p?!0:a,S=x||m?h:s||`div`,C={...n,component:S,disabled:l,size:ee,color:o,iconColor:H.isValidElement(u)&&u.props.color||o,onDelete:!!m,clickable:x,variant:te},w=ta(C),et=S===h?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:w.focusVisible,...m&&{disableRipple:!0},...y!==void 0&&{nativeButton:y}}:{},tt=null;m&&(tt=c&&H.isValidElement(c)?H.cloneElement(c,{className:F(c.props.className,w.deleteIcon),onClick:b}):B.jsx(di,{className:w.deleteIcon,onClick:b}));let T=null;r&&H.isValidElement(r)&&(T=H.cloneElement(r,{className:F(w.avatar,r.props.className)}));let nt=null;u&&H.isValidElement(u)&&(nt=H.cloneElement(u,{className:F(w.icon,u.props.className)}));let E={slots:ae,slotProps:v},[rt,D]=ne(`root`,{elementType:na,externalForwardedProps:{...E,...se},ownerState:C,shouldForwardComponentProp:!0,ref:le,className:F(w.root,i),additionalProps:{disabled:x&&l?!0:void 0,tabIndex:ie&&l?-1:re,...et},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),p?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),ue(t)},onKeyUp:t=>{e.onKeyUp?.(t),de(t)}})}),[it,at]=ne(`label`,{elementType:ra,externalForwardedProps:E,ownerState:C,className:w.label});return B.jsxs(rt,{as:S,...D,children:[T||nt,B.jsx(it,{...at,children:f}),tt]})}),aa=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,oa=Object.entries(ue).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),sa={white:[`D`,`#ffffff`],yellow:[`U`,`#ffe500`],green:[`F`,`#0a8a2a`],blue:[`B`,`#1450d8`],orange:[`R`,`#ff8c00`],red:[`L`,`#dc2626`],lightGreen:[`lightGreen`,`#7be032`],lightBlue:[`lightBlue`,`#5fcbff`],pink:[`pink`,`#ff8ac8`],cream:[`cream`,`#f6dfa4`],purple:[`purple`,`#8a2bd0`]},ca=e=>{let t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1.6 -1.6 3.2 3.2"><path fill="${nr[e].ink}" fill-rule="evenodd" d="${ln(e)}"/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(t)}")`},la=Object.entries(sa).map(([e,[t,n]])=>{let r=`[data-colour="${e}"]:not(code *)::before`;return`
  [data-theme="light"] && ${r} { background-color: ${n}; }
  [data-signs="true"] && ${r} { background-image: ${ca(t)}; }`}).join(``),ua=L.div`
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
`,da=L.nav`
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
`,eo=L.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,to=L(ai)`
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
    /* So that the word stays on the line of the words around it. */
    align-items: baseline;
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
  ${la}

  /* The sign needs a little more room. */
  [data-signs="true"] && [data-colour]:not(code *)::before {
    position: relative;
    top: 0.14em;
    width: 0.95em;
    height: 0.95em;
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
`,no=L.header`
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
`,ro=L.div`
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
`,io=L.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,ao=L.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,oo=L.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,so=L.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,W=L.div`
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
`,G=L.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,co=L.div`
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
`,lo=L.span`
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
`,uo=L.div`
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
`,K=L.div`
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
`,es=L.figure`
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
`,ts=L.h2`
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
`,ns=L.div`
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
`,rs=L.aside`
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
`,is=L.div`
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
`,as=L.div`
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
`,os=L.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,ss=L.section`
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
`,cs=L.div`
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
`,ls=L.div`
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
`,q=L.section`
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
`,us=L.ul`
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
`,ds=L.div`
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
`,ec=L.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,tc=L.aside`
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
`,nc=L.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,rc=L.footer`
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
`,ic=L.div`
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
`,ac=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,oc=(e,t)=>{let n=new Map(lr(t).shown.map(at));return{size:3,stickers:Object.entries(g(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:ac(r,`L`,`R`),row:ac(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},sc=[`topCorners`,`winterTop`],cc=({sheetCase:e})=>{let{stageId:t,algorithm:r,cubeSize:i}=e,a=H.useMemo(()=>{if(ri(i))return null;let e=y(n(r));return sc.includes(t)?oc(e,t):ce(t)?nn(e,t):null},[t,r,i]);return a?B.jsx(dr,{figure:a}):B.jsx(rr,{trainerCase:e})},lc=({group:{lessonId:t,cases:n},extraCard:r})=>B.jsxs(ss,{"data-group":!0,"data-is-wide":n[0].cubeSize===e,children:[B.jsxs(`h2`,{children:[ti(t),` `,B.jsx(sr,{children:b(t)})]}),B.jsxs(`ul`,{children:[n.map(e=>{let{id:t,algorithm:n}=e;return B.jsxs(`li`,{children:[B.jsx(cc,{sheetCase:e}),B.jsxs(`div`,{children:[B.jsxs(`p`,{children:[dn.cases[t],` `,B.jsx(sr,{children:x(t)})]}),B.jsx(z,{children:`\`${n}\``})]})]},t)}),r&&B.jsxs(rs,{as:`li`,"data-info-card":`true`,children:[B.jsx(`h3`,{children:r.title}),B.jsx(`ul`,{children:r.items.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))})]})]})]}),uc=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=R(e),o=n.length>0||r.length>0;return B.jsxs(cs,{children:[B.jsx(`ol`,{children:t.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:A.blind.plan[e]})},e))}),B.jsxs(`figure`,{children:[B.jsx(ni,{letterKind:e,title:a,buffers:n,swaps:r}),B.jsxs(`figcaption`,{children:[B.jsx(z,{children:i}),o&&B.jsxs(ls,{children:[n.length>0&&B.jsx(`span`,{"data-kind":`buffer`,children:A.letterNet.buffer}),r.length>0&&B.jsx(`span`,{"data-kind":`swap`,children:A.letterNet.swap})]})]})]})]})},J=({title:e,moves:t})=>B.jsxs(is,{children:[e,` `,B.jsx(z,{children:`\`${t}\``})]}),Y=({children:e})=>B.jsx(`code`,{dir:`ltr`,children:e}),dc=({before:e,parts:t})=>B.jsxs(Y,{children:[e&&B.jsxs(`span`,{children:[s(e),`: `]}),B.jsxs(`span`,{children:[`[`,t.map(s).join(`, `),`]`]})]}),el=({groups:e})=>B.jsx(Y,{children:e.map((e,t)=>B.jsxs(H.Fragment,{children:[t>0&&` `,B.jsx(`span`,{children:e.includes(` `)?`(${s(e)})`:s(e)})]},t))}),tl=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=N[e].steps.watch;return B.jsx(ds,{children:r.map((e,r)=>B.jsxs(`figure`,{children:[B.jsx(l,{setup:e,shown:t,open:n,size:3,label:A.cube}),B.jsx(`figcaption`,{children:B.jsx(z,{children:i[r]})})]},e))})},nl=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=A.blind.pairs;return B.jsxs(q,{"data-group":!0,children:[B.jsx(`h2`,{children:n}),B.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))}),B.jsx(`h2`,{children:i}),B.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>B.jsxs(`li`,{children:[B.jsx(`span`,{dir:`ltr`,children:B.jsx(z,{children:`{${e}} {${t}}`})}),B.jsx(dc,{...r}),B.jsx(el,{groups:n})]},e+t))}),B.jsx(`p`,{children:B.jsx(z,{children:A.openSide})}),B.jsx(tl,{...t})]})},rl=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=A;return B.jsxs(q,{"data-group":!0,"data-is-pairs":`true`,children:[B.jsx(`h2`,{children:t}),B.jsxs(`p`,{children:[B.jsx(z,{children:a.pairs.start(n)}),` `,B.jsx(z,{children:a.pairs.table})]}),B.jsx(us,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return B.jsxs(H.Fragment,{children:[r&&B.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),B.jsxs(`li`,{dir:`ltr`,children:[B.jsx(`b`,{children:e}),` `,B.jsx(dc,{...t})]})]},e)})}),r&&B.jsx(J,{title:a.repair,moves:r})]})},il=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:c,own:l,trades:u}=e,{blind:d}=A;return B.jsxs(q,{"data-group":!0,children:[B.jsx(`h2`,{children:t}),B.jsxs(`header`,{children:[B.jsxs(`p`,{children:[B.jsx(z,{children:d.places(r,i)}),d.notes[n]&&B.jsxs(B.Fragment,{children:[` `,B.jsx(z,{children:d.notes[n]})]})]}),B.jsx(J,{title:d.swap,moves:a})]}),B.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>B.jsxs(`li`,{children:[B.jsx(z,{children:`{${e}}`}),t?B.jsx(Y,{children:s(t)}):B.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&B.jsxs(B.Fragment,{children:[B.jsxs(`p`,{children:[B.jsx(z,{children:d.own}),` `,d.trade,u.map(([e,t])=>B.jsx(ec,{children:B.jsx(z,{children:`{${e}} ⇄ {${t}}`})},e))]}),B.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>B.jsxs(`li`,{children:[B.jsx(z,{children:`{${e}}`}),B.jsx(el,{groups:t})]},e))})]}),o&&B.jsx(J,{title:d.repair,moves:o})]})},al=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},ol=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=R(r===`mini`?`both`:r),l=rn(e),u=!a||l.length>0,d=a?rl:il,{buffers:f,swaps:p}=al(e);return B.jsxs(B.Fragment,{children:[n===0&&B.jsxs(B.Fragment,{children:[B.jsx(uc,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&B.jsxs(W,{children:[B.jsx(G,{children:A.notationKey}),B.jsxs(os,{children:[!a&&B.jsx(`li`,{children:B.jsx(z,{children:A.blind.table})}),l.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:`\`${e}\` ${A.otherLetters[e]}`})},e))]})]}),a&&B.jsx(nl,{examples:o,pictures:s})]}),t.sections.map(e=>B.jsx(d,{section:e,title:c[e.name]},e.name))]})},sl=dt.filter(e=>`UFRLHJ`.includes(e)),cl=_.filter(e=>e.includes(`R`)),ll=()=>{let{letters:e,moves:t}=A.megaminx;return B.jsxs(K,{children:[B.jsx(E,{setup:``,shown:_,look:`front`,letters:sl}),B.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>B.jsx(`li`,{children:B.jsx(z,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>B.jsxs(`figure`,{children:[B.jsx(E,{setup:``,shown:cl,look:`side`,turn:e}),B.jsx(`figcaption`,{children:B.jsx(z,{children:t[e]})})]},e)),B.jsxs(`figure`,{children:[B.jsx(E,{setup:`R2'`,shown:cl,look:`side`,turn:`side`}),B.jsx(`figcaption`,{children:B.jsx(z,{children:t.twice})})]})]})},ul=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],X=new Uint8Array(512),Z=new Uint8Array(256);for(let e=0,t=1;e<255;e++)X[e]=t,X[e+255]=t,Z[t]=e,t=t<<1^(t&128?285:0);var dl=(e,t)=>e&&t?X[Z[e]+Z[t]]:0,eu=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=X[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=dl(t[n],r);t=e}return t},tu=(e,t)=>{let n=eu(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=dl(n[i+1],e)}return r},nu=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},ru=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},iu=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],au=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},ou=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},su=e=>{let t=new TextEncoder().encode(e),n=ul.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=nu(t,a),l=[...c,...tu(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<iu.length;e++){let t=u.map(e=>e.slice()),n=iu[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);au(t,i,ru(e));let r=ou(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},cu=e=>{let{size:t,matrix:n}=su(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:lu,bottom:uu}=et,du={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(lu.slice(0,6)+uu.slice(0,6))].map(en),isWide:!0}},ed=()=>B.jsxs(K,{children:[B.jsx(M,{setup:``,shown:ie,isWide:!0,hasMiddle:!0}),B.jsx(`ul`,{children:A.square1.signs.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))}),Object.entries(A.square1.moves).map(([e,t])=>B.jsxs(`figure`,{children:[B.jsx(M,{setup:``,...du[e]}),B.jsx(`figcaption`,{children:B.jsx(z,{children:t})})]},e))]}),td=ot`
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
`,nd={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},rd={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},id=e=>w.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,ad=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},Q=({children:e})=>B.jsx(z,{children:`\`${e}\``}),od=({moves:e,name:t})=>B.jsxs(is,{children:[B.jsx(Q,{children:e}),t&&B.jsx(`small`,{children:j.algorithms[t]})]}),sd=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?A.triggers.hammer:j.algorithms[e];return B.jsxs(uo,{children:[B.jsx(`strong`,{children:A.triggers.label}),e.map(e=>B.jsxs(`span`,{children:[B.jsx(Q,{children:rd[e]}),B.jsx(`span`,{children:t(e)})]},e))]})},cd=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=H.useMemo(()=>ut(n),[n]);return B.jsx(M,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ld=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:o,name:s,times:c,isLeft:u,open:d,hasWays:f,way:p}=t,{look:m}=t,{size:h}=e,g=H.useMemo(()=>e.isFlat&&nn(y(r),e.figureId),[e,r]);return B.jsxs(`figure`,{"data-flat":e.isFlat,children:[g&&B.jsx(dr,{figure:g,kept:a(g)}),h===`pyraminx`&&B.jsx(I,{setup:r,shown:i,hasWays:f,label:A.pyramid.picture}),h===`skewb`&&B.jsx(P,{setup:r,shown:i,way:p,label:A.skewb.picture}),h===`square1`&&B.jsx(cd,{sheetCase:t,isWide:!0,label:A.square1.picture}),h===`megaminx`&&B.jsx(E,{setup:r,shown:i,look:m,label:A.megaminx.picture}),!g&&!cr(h)&&B.jsx(l,{setup:r,shown:i,isLeft:u,open:d,size:h,label:A.cube}),B.jsxs(`figcaption`,{children:[n,s&&B.jsxs(B.Fragment,{children:[` `,B.jsx(`b`,{children:j.algorithms[s]})]}),c&&B.jsxs(B.Fragment,{children:[` `,B.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&B.jsx(`div`,{children:B.jsx(Q,{children:o})})]})]})},ud=({goal:e,size:t})=>{let n=e.isBelow?A.goalBelow:A.goal,r=e.isBelow?A.goalBelowTag:A.goalTag;return B.jsxs(es,{children:[t===`pyraminx`?B.jsx(I,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?B.jsx(P,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?B.jsx(cd,{sheetCase:e,hasCut:!1,label:n}):t===`megaminx`?B.jsx(E,{setup:e.setup,shown:e.shown,look:e.look,label:n}):B.jsx(l,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),B.jsxs(`figcaption`,{children:[`✓ `,r]})]})},dd=({stageId:e})=>{let t=nd[e],n=A.stageCallouts[e];return!t||!n?null:B.jsxs(ns,{"data-kind":t,children:[B.jsx(`strong`,{children:A.callouts[t]}),B.jsx(z,{children:n})]})},ef=({stage:e,title:t})=>{let{cases:n,points:r}=A.stages[e.id],{number:i,text:a}=ad(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return B.jsxs(`section`,{"data-layout":e.layout,children:[B.jsx(ud,{goal:e.goal,size:e.size}),B.jsxs(`div`,{children:[B.jsxs(ts,{"aria-label":i?t:void 0,children:[i&&B.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>B.jsx(od,{moves:e,name:t},e)),B.jsx(`ul`,{children:r.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))}),B.jsx(dd,{stageId:e.id})]}),s?B.jsxs(rs,{children:[B.jsx(`h3`,{children:A.cards.bigParityTitle}),B.jsx(`ul`,{children:A.cards.bigParityItems.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))})]}):B.jsx(as,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>B.jsx(ld,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},tf=[`U`,`D`,`F`,`B`,`R`,`L`],nf=[`U`,`F`,`R`],rf=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],af=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:nf,of=({size:e})=>B.jsxs(K,{children:[B.jsx(l,{setup:``,shown:af(e),size:e,hasLetters:!0}),B.jsx(`ul`,{children:tf.map(e=>B.jsx(`li`,{children:B.jsx(z,{children:`\`${e}\` ${A.letters[e]}`})},e))}),Object.entries(A.moves).map(([t,n])=>B.jsxs(`figure`,{children:[B.jsx(l,{setup:``,shown:rf,size:e,turn:t}),B.jsx(`figcaption`,{children:B.jsx(z,{children:n})})]},t))]}),sf=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],cf=[`tDRF`],lf=()=>B.jsxs(K,{children:[B.jsx(I,{setup:``,shown:i,view:`front`,hasLetters:!0}),B.jsx(`ul`,{children:Object.keys(m).map(e=>B.jsx(`li`,{children:B.jsx(z,{children:`\`${e}\` ${A.letters[e]}`})},e))}),Object.entries(A.pyramid.moves).map(([e,t])=>B.jsxs(`figure`,{children:[B.jsx(I,{setup:``,shown:e===`tip`?cf:sf,view:`front`,turn:e}),B.jsx(`figcaption`,{children:B.jsx(z,{children:t})})]},e))]}),uf=[`R`,`DRB`,`URB`,`DRF`],df={corner:uf,back:uf,wheel:lt},ep=()=>B.jsxs(K,{children:[B.jsx(P,{setup:``,shown:lt,hasLetters:!0}),B.jsx(`ul`,{children:Object.entries(A.skewb.letters).map(([e,t])=>B.jsx(`li`,{children:B.jsx(z,{children:`\`${e}\` ${t}`})},e))}),Object.entries(A.skewb.moves).map(([e,t])=>B.jsxs(`figure`,{children:[B.jsx(P,{setup:``,shown:df[e],turn:e}),B.jsx(`figcaption`,{children:B.jsx(z,{children:t})})]},e))]}),tp={[v]:lf,[or]:ep,[e]:ed,[ct]:ll},np=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=A,{megaminx:s}=A,c={pyraminx:{sides:Object.keys(m),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]},megaminx:{sides:Object.keys(s.letters),letters:s.letters,moves:s.moves}}[e.puzzle]??{sides:tf,letters:t,moves:n};return B.jsx(os,{children:[...c.sides.map(e=>`\`${e}\` ${c.letters[e]}`),...Object.values(c.moves),...ar(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>B.jsx(`li`,{children:B.jsx(z,{children:e})},e))})},rp=({texts:e,showRimSwatch:t})=>B.jsxs(co,{children:[e.map(e=>B.jsx(`p`,{children:B.jsx(z,{children:e})},e)),t&&B.jsx(lo,{children:A.cards.sq1RimNote})]}),ip=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ap=({puzzle:e,size:t})=>{let n=tp[e]??of;return B.jsx(n,{size:t})},op=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return B.jsxs(B.Fragment,{children:[i&&B.jsxs(W,{children:[B.jsx(G,{children:A.notationKey}),B.jsx(ap,{puzzle:e.puzzle,size:t.stages[0].size}),B.jsx(sd,{triggers:r})]}),B.jsx(rp,{texts:[...A.legends[t.id],...ip(t)?[A.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&B.jsxs(W,{children:[B.jsx(G,{children:A.notationKey}),B.jsx(np,{shown:e}),B.jsx(sd,{triggers:r})]}),t.stages.map(t=>B.jsx(ef,{stage:t,title:e.isList?ti(t.id):N[t.id].title},t.id))]})},sp=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:A.cards.pyraGuideTitle,items:A.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:A.cards.pllGuideTitle,items:A.cards.pllGuideItems}:null,cp=({shown:e,page:t,index:n,triggers:r})=>B.jsxs(B.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&B.jsxs(B.Fragment,{children:[B.jsx(rp,{texts:A.lists[e.id]}),B.jsxs(W,{children:[B.jsx(G,{children:A.notationKey}),B.jsx(np,{shown:e}),B.jsx(sd,{triggers:r})]})]}),t.groups.map(t=>B.jsx(lc,{group:t,extraCard:sp(e.id,t.lessonId)},t.lessonId))]}),lp=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:B.jsxs(tc,{"data-on-paper":!0,children:[B.jsxs(`header`,{children:[B.jsx(`h3`,{children:A.tracker.title}),t&&B.jsxs(`small`,{children:[A.tracker.nextPrefix,` `,B.jsx(`b`,{children:$(t)})]})]}),B.jsx(`ul`,{children:n.map(e=>B.jsx(`li`,{children:N[e.id].title},e.id))}),B.jsxs(`footer`,{children:[B.jsxs(`span`,{children:[A.tracker.firstSolve,B.jsx(nc,{})]}),B.jsxs(`span`,{children:[A.tracker.bestTime,B.jsx(nc,{})]})]})]})},up=({shown:e,showQr:t})=>{let n=f(e.puzzle),r=H.useMemo(()=>t?cu(n):null,[t,n]);return B.jsxs(rc,{children:[B.jsxs(`div`,{children:[B.jsx(`strong`,{children:st.name}),B.jsx(`span`,{children:$(e)}),B.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&B.jsxs(ic,{children:[B.jsx(`span`,{children:A.footer.scan}),B.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:B.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},dp=14,em=6,tm=({groups:e})=>e.flatMap(({cases:e})=>e).length,nm=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:e,level:t,letterKind:n})=>n?st.blindPuzzle(on(e)):j.levels[t],rm=({id:e,level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${R(r).kinds[i]}`:A.blind.names[e]??n??C(t),im=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),p=n===u.length-1,m=d?nm(e):0,h=n===0?`h1`:`p`;return B.jsxs(to,{"data-accent":id(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||tm(t)<=dp),"data-has-few":d&&tm(t)<=em,"data-is-dense":s||o&&!d,children:[B.jsxs(no,{children:[B.jsxs(ro,{children:[B.jsx(`span`,{children:B.jsx(it,{puzzle:e.puzzle})}),B.jsxs(`div`,{children:[B.jsx(h,{children:$(e)}),B.jsxs(io,{children:[B.jsx(sr,{children:B.jsx(`bdi`,{children:rm(e)})}),A.blind.credits[e.id]&&B.jsx(`span`,{children:A.blind.credits[e.id]}),t.stages&&B.jsx(`span`,{children:A.pages[t.id]}),f&&B.jsx(`span`,{"data-on-paper":!0,children:A.tick})]})]})]}),B.jsxs(ao,{children:[m>0&&n===u.findIndex(({groups:e})=>e)&&B.jsx(so,{"data-on-paper":!0,children:A.tracker.mastered(m)}),B.jsxs(oo,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&B.jsx(cp,{shown:e,page:t,index:n,triggers:r}),t.stages&&B.jsx(op,{shown:e,page:t,index:n,triggers:r}),l&&B.jsx(ol,{shown:e,page:t,index:n}),p&&B.jsx(lp,{shown:e,nextSheet:a}),B.jsx(up,{shown:e,showQr:p})]})},am=({sheets:e,shown:t,onChoose:n})=>B.jsx(ur,{id:`sheet`,select:!0,size:`small`,label:A.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>B.jsxs(`option`,{value:e.id,children:[$(e),` (`,rm(e),`)`]},e.id))}),om=()=>{let[e,t]=H.useState(!1),n=j.blind;return B.jsxs(B.Fragment,{children:[B.jsx(U,{icon:B.jsx(li,{}),label:n.hold.open,variant:`outlined`,"aria-haspopup":`dialog`,onClick:()=>t(!0)}),B.jsxs(se,{open:e,fullWidth:!0,maxWidth:`xs`,"aria-label":n.hold.title,onClose:()=>t(!1),children:[B.jsx(r,{children:B.jsx(ee,{})}),B.jsx(tn,{children:B.jsx(T,{onClick:()=>t(!1),children:n.close})})]})]})},sm=e=>{H.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},cm=({puzzle:e,onBack:t})=>{let n=u(e),[r,i]=H.useState(!1),[a,o]=H.useState(!1),[s,l]=H.useState(()=>{let{isCoach:e,session:t}=re(),r=e?le.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:cn.find(({key:e})=>e===de().lastStep)?.lesson,i=n.find(({id:e})=>ir().endsWith(`/${e}`));return i?i.id:(n.find(({level:e,levels:t=[e]})=>t.includes(r?.level))??n[0]).id});H.useEffect(()=>sn(e,`sheet${e}`,s),[e,s]);let d=n.findIndex(({id:e})=>e===s),f=n[d],p=n[d+1],m=H.useMemo(()=>rt(f),[f]);return sm(f.letterKind?`${$(f)} (${rm(f)})`:$(f)),B.jsx(ii,{value:e===v,children:B.jsxs(ua,{children:[B.jsx(c,{styles:td}),B.jsx(oi,{title:A.open,onBack:t}),B.jsxs(da,{"aria-label":A.open,children:[n.length>1&&B.jsx(am,{sheets:n,shown:f,onChoose:l}),B.jsxs(eo,{children:[B.jsx(U,{icon:B.jsx(si,{}),label:A.options.bwSymbols,variant:r?`filled`:`outlined`,color:r?`primary`:`default`,onClick:()=>i(e=>!e),"aria-pressed":r}),B.jsx(U,{icon:B.jsx(ci,{}),label:A.options.inkSaver,variant:a?`filled`:`outlined`,color:a?`primary`:`default`,onClick:()=>o(e=>!e),"aria-pressed":a}),f.letterKind&&B.jsx(om,{})]}),B.jsx(T,{variant:`contained`,startIcon:B.jsx(ui,{}),sx:{minHeight:48},onClick:()=>window.print(),children:A.print})]}),B.jsx(ei,{isBlind:!!f.letterKind,children:B.jsx(tt,{value:r,children:B.jsx(`main`,{"data-theme":`light`,"data-signs":r?`true`:void 0,children:f.pages.map((e,t)=>B.jsx(im,{shown:f,page:e,index:t,triggers:m,inkSaver:a,nextSheet:p},`${s} ${e.id}`))})})})]})})};export{cm as default};