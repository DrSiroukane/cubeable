import{$s as e,Ac as t,Ai as n,At as r,Bi as i,Bt as a,C as o,Cu as s,Da as c,Dl as l,Dt as u,Du as d,Et as f,Eu as p,Fl as m,Fs as h,Fu as g,Gl as _,Gu as ee,Hl as te,It as ne,Iu as v,Jc as re,Js as ie,Lu as ae,Mt as y,Nt as oe,Nu as se,O as ce,Ol as b,Ot as le,Pt as ue,Pu as x,Qi as S,Qt as C,Qu as w,Ru as de,S as T,Ss as E,Su as D,Ti as O,Tt as et,Tu as tt,Uu as nt,Vl as k,Vu as A,Wi as rt,Wu as j,Xc as it,Xu as at,Yi as M,Zi as ot,_s as st,ba as ct,d as N,ea as lt,g as P,ga as ut,gs as dt,hc as en,ia as tn,iu as nn,jt as rn,kl as an,ks as on,kt as sn,lc as cn,ls as ln,q as un,ro as dn,rs as er,sa as tr,ss as nr,tc as rr,u as ir,us as ar,v as F,wt as or,wu as sr,xt as I,zs as cr}from"./index-Bq-e5gM-.js";import{t as lr}from"./TextField-Cl3Bf7rr.js";import{a as ur,c as dr,i as ei,o as L,s as ti,t as ni}from"./useTrainerView-DTAfZOpD.js";import{n as R,o as ri,r as ii}from"./LessonText-CuJc98SG.js";import{t as ai}from"./TopBar-Bslqy6fU.js";var z=g(),oi=D(z.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),si=D(z.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),ci=D(z.jsx(`path`,{d:`M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9m5.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m-3-4c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9M5 11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S7.33 13 6.5 13 5 12.33 5 11.5m6-4c0 .83-.67 1.5-1.5 1.5S8 8.33 8 7.5 8.67 6 9.5 6s1.5.67 1.5 1.5`}),`Palette`),li=D(z.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),ui=D(z.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function di(e){return x(`MuiChip`,e)}var B=se(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),V=w(at(),1),ea=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${A(r)}`,`color${A(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return nt(c,di,t)},ta=p(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>d(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${B.avatar}`]:t.avatar},{[`& .${B.icon}`]:t.icon},{[`& .${B.deleteIcon}`]:t.deleteIcon},t.root,t[`size${A(o)}`],t[`color${A(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(tt(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...s(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${B.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${B.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${B.icon}`]:{marginLeft:5,marginRight:-6},[`& .${B.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${B.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${B.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${B.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${B.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${B.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(k([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${B.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${B.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${B.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(k([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${B.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(k([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${B.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${B.avatar}`]:{marginLeft:4},[`& .${B.icon}`]:{marginLeft:4},[`& .${B.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${B.avatar}`]:{marginLeft:2},[`& .${B.icon}`]:{marginLeft:2},[`& .${B.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(k()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${B.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${B.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${B.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),na=p(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function ra(e){return e.key===`Backspace`||e.key===`Delete`}var H=V.forwardRef(function(e,t){let n=sr({props:e,name:`MuiChip`}),{avatar:r,className:i,clickable:a,color:o=`default`,component:s,deleteIcon:c,disabled:l=!1,icon:u,label:d,onClick:f,onDelete:p,onKeyDown:m,onKeyUp:h,size:g=`medium`,variant:ee=`filled`,tabIndex:ne,skipFocusWhenDisabled:v=!1,slots:re={},slotProps:ie={},...ae}=n,{nativeButton:y,...oe}=ae,se=V.useRef(null),ce=nn(se,t),b=e=>{e.stopPropagation(),p(e)},le=e=>{e.currentTarget===e.target&&ra(e)&&e.preventDefault(),m&&m(e)},ue=e=>{e.currentTarget===e.target&&p&&!l&&ra(e)&&p(e),h&&h(e)},x=a!==!1&&f?!0:a,S=x||p?te:s||`div`,C={...n,component:S,disabled:l,size:g,color:o,iconColor:V.isValidElement(u)&&u.props.color||o,onDelete:!!p,clickable:x,variant:ee},w=ea(C),de=S===te?{component:s||`div`,internalNativeButton:!1,focusVisibleClassName:w.focusVisible,...p&&{disableRipple:!0},...y!==void 0&&{nativeButton:y}}:{},T=null;p&&(T=c&&V.isValidElement(c)?V.cloneElement(c,{className:j(c.props.className,w.deleteIcon),onClick:b}):z.jsx(ui,{className:w.deleteIcon,onClick:b}));let E=null;r&&V.isValidElement(r)&&(E=V.cloneElement(r,{className:j(w.avatar,r.props.className)}));let D=null;u&&V.isValidElement(u)&&(D=V.cloneElement(u,{className:j(w.icon,u.props.className)}));let O={slots:re,slotProps:ie},[et,tt]=_(`root`,{elementType:ta,externalForwardedProps:{...O,...oe},ownerState:C,shouldForwardComponentProp:!0,ref:ce,className:j(w.root,i),additionalProps:{disabled:x&&l?!0:void 0,tabIndex:v&&l?-1:ne,...de},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),f?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),le(t)},onKeyUp:t=>{e.onKeyUp?.(t),ue(t)}})}),[nt,k]=_(`label`,{elementType:na,externalForwardedProps:O,ownerState:C,className:w.label});return z.jsxs(et,{as:S,...tt,children:[E||D,z.jsx(nt,{...k,children:d}),T]})}),ia=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,aa=Object.entries(ce).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),oa=v.div`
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
`,sa=v.nav`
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
`,ca=v.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,la=v(ii)`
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

    ${aa}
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
    font-family: ${ia};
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
`,ua=v.header`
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
`,da=v.div`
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
`,eo=v.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,to=v.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,no=v.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,ro=v.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,U=v.div`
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
`,W=v.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,io=v.div`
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
`,ao=v.span`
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
`,oo=v.div`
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
`,G=v.div`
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
`,so=v.figure`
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
`,co=v.h2`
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
`,lo=v.div`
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
`,uo=v.aside`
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
`,es=v.div`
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
`,ts=v.div`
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
`,ns=v.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,rs=v.section`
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
`,is=v.div`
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
`,as=v.div`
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
`,K=v.section`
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
`,os=v.ul`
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
    font-family: ${ia};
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
`,ss=v.div`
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
`,cs=v.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ls=v.aside`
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
`,us=v.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ds=v.footer`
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
`,ec=v.div`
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
`,tc=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,nc=(e,t)=>{let n=new Map(er(t).shown.map(nr));return{size:3,stickers:Object.entries(ln(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:tc(r,`L`,`R`),row:tc(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},rc=[`topCorners`,`winterTop`],ic=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=V.useMemo(()=>{if(ni(r))return null;let e=it(re(n));return rc.includes(t)?nc(e,t):y(t)?rn(e,t):null},[t,n,r]);return i?z.jsx(ur,{figure:i}):z.jsx(ir,{trainerCase:e})},ac=({group:{lessonId:e,cases:t},extraCard:n})=>z.jsxs(rs,{"data-group":!0,"data-is-wide":t[0].cubeSize===st,children:[z.jsxs(`h2`,{children:[ei(e),` `,z.jsx(I,{children:oe(e)})]}),z.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return z.jsxs(`li`,{children:[z.jsx(ic,{sheetCase:e}),z.jsxs(`div`,{children:[z.jsxs(`p`,{children:[ot.cases[t],` `,z.jsx(I,{children:le(t)})]}),z.jsx(R,{children:`\`${n}\``})]})]},t)}),n&&z.jsxs(uo,{as:`li`,"data-info-card":`true`,children:[z.jsx(`h3`,{children:n.title}),z.jsx(`ul`,{children:n.items.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})]})]})]}),oc=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=L(e),o=n.length>0||r.length>0;return z.jsxs(is,{children:[z.jsx(`ol`,{children:t.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:M.blind.plan[e]})},e))}),z.jsxs(`figure`,{children:[z.jsx(ti,{letterKind:e,title:a,buffers:n,swaps:r}),z.jsxs(`figcaption`,{children:[z.jsx(R,{children:i}),o&&z.jsxs(as,{children:[n.length>0&&z.jsx(`span`,{"data-kind":`buffer`,children:M.letterNet.buffer}),r.length>0&&z.jsx(`span`,{"data-kind":`swap`,children:M.letterNet.swap})]})]})]})]})},q=({title:e,moves:t})=>z.jsxs(es,{children:[e,` `,z.jsx(R,{children:`\`${t}\``})]}),J=({children:e})=>z.jsx(`code`,{dir:`ltr`,children:e}),sc=({before:e,parts:t})=>z.jsxs(J,{children:[e&&z.jsxs(`span`,{children:[a(e),`: `]}),z.jsxs(`span`,{children:[`[`,t.map(a).join(`, `),`]`]})]}),cc=({groups:e})=>z.jsx(J,{children:e.map((e,t)=>z.jsxs(V.Fragment,{children:[t>0&&` `,z.jsx(`span`,{children:e.includes(` `)?`(${a(e)})`:a(e)})]},t))}),lc=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=rt[e].steps.watch;return z.jsx(ss,{children:r.map((e,r)=>z.jsxs(`figure`,{children:[z.jsx(o,{setup:e,shown:t,open:n,size:3,label:M.cube}),z.jsx(`figcaption`,{children:z.jsx(R,{children:i[r]})})]},e))})},uc=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=M.blind.pairs;return z.jsxs(K,{"data-group":!0,children:[z.jsx(`h2`,{children:n}),z.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),z.jsx(`h2`,{children:i}),z.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>z.jsxs(`li`,{children:[z.jsx(`span`,{dir:`ltr`,children:z.jsx(R,{children:`{${e}} {${t}}`})}),z.jsx(sc,{...r}),z.jsx(cc,{groups:n})]},e+t))}),z.jsx(`p`,{children:z.jsx(R,{children:M.openSide})}),z.jsx(lc,{...t})]})},dc=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=M;return z.jsxs(K,{"data-group":!0,"data-is-pairs":`true`,children:[z.jsx(`h2`,{children:t}),z.jsxs(`p`,{children:[z.jsx(R,{children:a.pairs.start(n)}),` `,z.jsx(R,{children:a.pairs.table})]}),z.jsx(os,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return z.jsxs(V.Fragment,{children:[r&&z.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),z.jsxs(`li`,{dir:`ltr`,children:[z.jsx(`b`,{children:e}),` `,z.jsx(sc,{...t})]})]},e)})}),r&&z.jsx(q,{title:a.repair,moves:r})]})},el=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:o,repair:s,letters:c,own:l,trades:u}=e,{blind:d}=M;return z.jsxs(K,{"data-group":!0,children:[z.jsx(`h2`,{children:t}),z.jsxs(`header`,{children:[z.jsxs(`p`,{children:[z.jsx(R,{children:d.places(r,i)}),d.notes[n]&&z.jsxs(z.Fragment,{children:[` `,z.jsx(R,{children:d.notes[n]})]})]}),z.jsx(q,{title:d.swap,moves:o})]}),z.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>z.jsxs(`li`,{children:[z.jsx(R,{children:`{${e}}`}),t?z.jsx(J,{children:a(t)}):z.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&z.jsxs(z.Fragment,{children:[z.jsxs(`p`,{children:[z.jsx(R,{children:d.own}),` `,d.trade,u.map(([e,t])=>z.jsx(cs,{children:z.jsx(R,{children:`{${e}} ⇄ {${t}}`})},e))]}),z.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>z.jsxs(`li`,{children:[z.jsx(R,{children:`{${e}}`}),z.jsx(cc,{groups:t})]},e))})]}),s&&z.jsx(q,{title:d.repair,moves:s})]})},tl=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},nl=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=L(r===`mini`?`both`:r),l=sn(e),u=!a||l.length>0,d=a?dc:el,{buffers:f,swaps:p}=tl(e);return z.jsxs(z.Fragment,{children:[n===0&&z.jsxs(z.Fragment,{children:[z.jsx(oc,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&z.jsxs(U,{children:[z.jsx(W,{children:M.notationKey}),z.jsxs(ns,{children:[!a&&z.jsx(`li`,{children:z.jsx(R,{children:M.blind.table})}),l.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${M.otherLetters[e]}`})},e))]})]}),a&&z.jsx(uc,{examples:o,pictures:s})]}),t.sections.map(e=>z.jsx(d,{section:e,title:c[e.name]},e.name))]})},rl=t.filter(e=>`UFRLHJ`.includes(e)),il=cn.filter(e=>e.includes(`R`)),al=()=>{let{letters:e,moves:t}=M.megaminx;return z.jsxs(G,{children:[z.jsx(T,{setup:``,shown:cn,look:`front`,letters:rl}),z.jsx(`ul`,{children:Object.entries(e).map(([e,t])=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>z.jsxs(`figure`,{children:[z.jsx(T,{setup:``,shown:il,look:`side`,turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t[e]})})]},e)),z.jsxs(`figure`,{children:[z.jsx(T,{setup:`R2'`,shown:il,look:`side`,turn:`side`}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t.twice})})]})]})},ol=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],Y=new Uint8Array(512),X=new Uint8Array(256);for(let e=0,t=1;e<255;e++)Y[e]=t,Y[e+255]=t,X[t]=e,t=t<<1^(t&128?285:0);var sl=(e,t)=>e&&t?Y[X[e]+X[t]]:0,cl=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=Y[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=sl(t[n],r);t=e}return t},ll=(e,t)=>{let n=cl(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=sl(n[i+1],e)}return r},ul=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},dl=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},eu=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],tu=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},nu=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},ru=e=>{let t=new TextEncoder().encode(e),n=ol.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=ul(t,a),l=[...c,...ll(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<eu.length;e++){let t=u.map(e=>e.slice()),n=eu[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);tu(t,i,dl(e));let r=nu(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},iu=e=>{let{size:t,matrix:n}=ru(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:au,bottom:ou}=dt,su={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(au.slice(0,6)+ou.slice(0,6))].map(E),isWide:!0}},cu=()=>z.jsxs(G,{children:[z.jsx(N,{setup:``,shown:ar,isWide:!0,hasMiddle:!0}),z.jsx(`ul`,{children:M.square1.signs.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),Object.entries(M.square1.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(N,{setup:``,...su[e]}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),lu=de`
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
`,uu={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},du={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},ed=e=>ut.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,td=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},Z=({children:e})=>z.jsx(R,{children:`\`${e}\``}),nd=({moves:e,name:t})=>z.jsxs(es,{children:[z.jsx(Z,{children:e}),t&&z.jsx(`small`,{children:S.algorithms[t]})]}),Q=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?M.triggers.hammer:S.algorithms[e];return z.jsxs(oo,{children:[z.jsx(`strong`,{children:M.triggers.label}),e.map(e=>z.jsxs(`span`,{children:[z.jsx(Z,{children:du[e]}),z.jsx(`span`,{children:t(e)})]},e))]})},rd=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=V.useMemo(()=>on(n),[n]);return z.jsx(N,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},id=({stage:e,sheetCase:t,text:n})=>{let{setup:i,shown:a,moves:s,name:c,times:l,isLeft:u,open:d,hasWays:f,way:p}=t,{look:m}=t,{size:h}=e,g=V.useMemo(()=>e.isFlat&&rn(it(i),e.figureId),[e,i]);return z.jsxs(`figure`,{"data-flat":e.isFlat,children:[g&&z.jsx(ur,{figure:g,kept:r(g)}),h===`pyraminx`&&z.jsx(F,{setup:i,shown:a,hasWays:f,label:M.pyramid.picture}),h===`skewb`&&z.jsx(P,{setup:i,shown:a,way:p,label:M.skewb.picture}),h===`square1`&&z.jsx(rd,{sheetCase:t,isWide:!0,label:M.square1.picture}),h===`megaminx`&&z.jsx(T,{setup:i,shown:a,look:m,label:M.megaminx.picture}),!g&&!dn(h)&&z.jsx(o,{setup:i,shown:a,isLeft:u,open:d,size:h,label:M.cube}),z.jsxs(`figcaption`,{children:[n,c&&z.jsxs(z.Fragment,{children:[` `,z.jsx(`b`,{children:S.algorithms[c]})]}),l&&z.jsxs(z.Fragment,{children:[` `,z.jsxs(`b`,{dir:`ltr`,children:[`×`,l]})]}),s&&!c&&z.jsx(`div`,{children:z.jsx(Z,{children:s})})]})]})},ad=({goal:e,size:t})=>{let n=e.isBelow?M.goalBelow:M.goal,r=e.isBelow?M.goalBelowTag:M.goalTag;return z.jsxs(so,{children:[t===`pyraminx`?z.jsx(F,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?z.jsx(P,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?z.jsx(rd,{sheetCase:e,hasCut:!1,label:n}):t===`megaminx`?z.jsx(T,{setup:e.setup,shown:e.shown,look:e.look,label:n}):z.jsx(o,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),z.jsxs(`figcaption`,{children:[`✓ `,r]})]})},od=({stageId:e})=>{let t=uu[e],n=M.stageCallouts[e];return!t||!n?null:z.jsxs(lo,{"data-kind":t,children:[z.jsx(`strong`,{children:M.callouts[t]}),z.jsx(R,{children:n})]})},sd=({stage:e,title:t})=>{let{cases:n,points:r}=M.stages[e.id],{number:i,text:a}=td(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return z.jsxs(`section`,{"data-layout":e.layout,children:[z.jsx(ad,{goal:e.goal,size:e.size}),z.jsxs(`div`,{children:[z.jsxs(co,{"aria-label":i?t:void 0,children:[i&&z.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>z.jsx(nd,{moves:e,name:t},e)),z.jsx(`ul`,{children:r.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))}),z.jsx(od,{stageId:e.id})]}),s?z.jsxs(uo,{children:[z.jsx(`h3`,{children:M.cards.bigParityTitle}),z.jsx(`ul`,{children:M.cards.bigParityItems.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})]}):z.jsx(ts,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>z.jsx(id,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},cd=[`U`,`D`,`F`,`B`,`R`,`L`],ld=[`U`,`F`,`R`],ud=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],dd=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:ld,ef=({size:e})=>z.jsxs(G,{children:[z.jsx(o,{setup:``,shown:dd(e),size:e,hasLetters:!0}),z.jsx(`ul`,{children:cd.map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${M.letters[e]}`})},e))}),Object.entries(M.moves).map(([t,n])=>z.jsxs(`figure`,{children:[z.jsx(o,{setup:``,shown:ud,size:e,turn:t}),z.jsx(`figcaption`,{children:z.jsx(R,{children:n})})]},t))]}),tf=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],nf=[`tDRF`],rf=()=>z.jsxs(G,{children:[z.jsx(F,{setup:``,shown:ie,view:`front`,hasLetters:!0}),z.jsx(`ul`,{children:Object.keys(e).map(e=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${M.letters[e]}`})},e))}),Object.entries(M.pyramid.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(F,{setup:``,shown:e===`tip`?nf:tf,view:`front`,turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),af=[`R`,`DRB`,`URB`,`DRF`],of={corner:af,back:af,wheel:h},sf=()=>z.jsxs(G,{children:[z.jsx(P,{setup:``,shown:h,hasLetters:!0}),z.jsx(`ul`,{children:Object.entries(M.skewb.letters).map(([e,t])=>z.jsx(`li`,{children:z.jsx(R,{children:`\`${e}\` ${t}`})},e))}),Object.entries(M.skewb.moves).map(([e,t])=>z.jsxs(`figure`,{children:[z.jsx(P,{setup:``,shown:of[e],turn:e}),z.jsx(`figcaption`,{children:z.jsx(R,{children:t})})]},e))]}),cf={[rr]:rf,[cr]:sf,[st]:cu,[en]:al},lf=({shown:t})=>{let{letters:n,moves:r,otherLetters:i,pyramid:a,skewb:o,square1:s}=M,{megaminx:c}=M,l={pyraminx:{sides:Object.keys(e),letters:n,moves:a.moves},skewb:{sides:Object.keys(o.allLetters),letters:o.allLetters,moves:o.allMoves},square1:{sides:[],moves:[...Object.values(s.moves),...s.signs]},megaminx:{sides:Object.keys(c.letters),letters:c.letters,moves:c.moves}}[t.puzzle]??{sides:cd,letters:n,moves:r};return z.jsx(ns,{children:[...l.sides.map(e=>`\`${e}\` ${l.letters[e]}`),...Object.values(l.moves),...or(t).map(e=>`\`${e}\` ${i[e]}`)].map(e=>z.jsx(`li`,{children:z.jsx(R,{children:e})},e))})},uf=({texts:e,showRimSwatch:t})=>z.jsxs(io,{children:[e.map(e=>z.jsx(`p`,{children:z.jsx(R,{children:e})},e)),t&&z.jsx(ao,{children:M.cards.sq1RimNote})]}),df=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),ep=({puzzle:e,size:t})=>{let n=cf[e]??ef;return z.jsx(n,{size:t})},tp=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return z.jsxs(z.Fragment,{children:[i&&z.jsxs(U,{children:[z.jsx(W,{children:M.notationKey}),z.jsx(ep,{puzzle:e.puzzle,size:t.stages[0].size}),z.jsx(Q,{triggers:r})]}),z.jsx(uf,{texts:[...M.legends[t.id],...df(t)?[M.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&z.jsxs(U,{children:[z.jsx(W,{children:M.notationKey}),z.jsx(lf,{shown:e}),z.jsx(Q,{triggers:r})]}),t.stages.map(t=>z.jsx(sd,{stage:t,title:e.isList?ei(t.id):rt[t.id].title},t.id))]})},np=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:M.cards.pyraGuideTitle,items:M.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:M.cards.pllGuideTitle,items:M.cards.pllGuideItems}:null,rp=({shown:e,page:t,index:n,triggers:r})=>z.jsxs(z.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&z.jsxs(z.Fragment,{children:[z.jsx(uf,{texts:M.lists[e.id]}),z.jsxs(U,{children:[z.jsx(W,{children:M.notationKey}),z.jsx(lf,{shown:e}),z.jsx(Q,{triggers:r})]})]}),t.groups.map(t=>z.jsx(ac,{group:t,extraCard:np(e.id,t.lessonId)},t.lessonId))]}),ip=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:z.jsxs(ls,{"data-on-paper":!0,children:[z.jsxs(`header`,{children:[z.jsx(`h3`,{children:M.tracker.title}),t&&z.jsxs(`small`,{children:[M.tracker.nextPrefix,` `,z.jsx(`b`,{children:$(t)})]})]}),z.jsx(`ul`,{children:n.map(e=>z.jsx(`li`,{children:rt[e.id].title},e.id))}),z.jsxs(`footer`,{children:[z.jsxs(`span`,{children:[M.tracker.firstSolve,z.jsx(us,{})]}),z.jsxs(`span`,{children:[M.tracker.bestTime,z.jsx(us,{})]})]})]})},ap=({shown:e,showQr:t})=>{let n=f(e.puzzle),r=V.useMemo(()=>t?iu(n):null,[t,n]);return z.jsxs(ds,{children:[z.jsxs(`div`,{children:[z.jsx(`strong`,{children:i.name}),z.jsx(`span`,{children:$(e)}),z.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&z.jsxs(ec,{children:[z.jsx(`span`,{children:M.footer.scan}),z.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:z.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},op=14,sp=6,cp=({groups:e})=>e.flatMap(({cases:e})=>e).length,lp=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:e,level:t,letterKind:n})=>n?i.blindPuzzle(c(e)):S.levels[t],up=({id:e,level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${L(r).kinds[i]}`:M.blind.names[e]??n??ue(t),dp=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,isRoomy:c,letterKind:l,pages:u}=e,d=!!t.groups,f=d||t.sections?.some(({pairs:e})=>e),p=n===u.length-1,m=d?lp(e):0,h=n===0?`h1`:`p`;return z.jsxs(la,{"data-accent":ed(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":d&&(c||cp(t)<=op),"data-has-few":d&&cp(t)<=sp,"data-is-dense":s||o&&!d,children:[z.jsxs(ua,{children:[z.jsxs(da,{children:[z.jsx(`span`,{children:z.jsx(tr,{puzzle:e.puzzle})}),z.jsxs(`div`,{children:[z.jsx(h,{children:$(e)}),z.jsxs(eo,{children:[z.jsx(I,{children:z.jsx(`bdi`,{children:up(e)})}),M.blind.credits[e.id]&&z.jsx(`span`,{children:M.blind.credits[e.id]}),t.stages&&z.jsx(`span`,{children:M.pages[t.id]}),f&&z.jsx(`span`,{"data-on-paper":!0,children:M.tick})]})]})]}),z.jsxs(to,{children:[m>0&&n===u.findIndex(({groups:e})=>e)&&z.jsx(ro,{"data-on-paper":!0,children:M.tracker.mastered(m)}),z.jsxs(no,{dir:`ltr`,children:[n+1,` / `,u.length]})]})]}),d&&z.jsx(rp,{shown:e,page:t,index:n,triggers:r}),t.stages&&z.jsx(tp,{shown:e,page:t,index:n,triggers:r}),l&&z.jsx(nl,{shown:e,page:t,index:n}),p&&z.jsx(ip,{shown:e,nextSheet:a}),z.jsx(ap,{shown:e,showQr:p})]})},em=({sheets:e,shown:t,onChoose:n})=>z.jsx(lr,{id:`sheet`,select:!0,size:`small`,label:M.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>z.jsxs(`option`,{value:e.id,children:[$(e),` (`,up(e),`)`]},e.id))}),tm=()=>{let[e,t]=V.useState(!1),n=S.blind;return z.jsxs(z.Fragment,{children:[z.jsx(H,{icon:z.jsx(ci,{}),label:n.hold.open,variant:`outlined`,"aria-haspopup":`dialog`,onClick:()=>t(!0)}),z.jsxs(an,{open:e,fullWidth:!0,maxWidth:`xs`,"aria-label":n.hold.title,onClose:()=>t(!1),children:[z.jsx(l,{children:z.jsx(ne,{})}),z.jsx(b,{children:z.jsx(m,{onClick:()=>t(!1),children:n.close})})]})]})},nm=e=>{V.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},rm=({puzzle:e,onBack:t})=>{let r=u(e),[i,a]=V.useState(!1),[o,s]=V.useState(!1),[c,l]=V.useState(()=>{let{isCoach:e,session:t}=ee(),i=e?n.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:ct.find(({key:e})=>e===O().lastStep)?.lesson,a=r.find(({id:e})=>lt().endsWith(`/${e}`));return a?a.id:(r.find(({level:e,levels:t=[e]})=>t.includes(i?.level))??r[0]).id});V.useEffect(()=>tn(e,`sheet${e}`,c),[e,c]);let d=r.findIndex(({id:e})=>e===c),f=r[d],p=r[d+1],h=V.useMemo(()=>et(f),[f]);return nm(f.letterKind?`${$(f)} (${up(f)})`:$(f)),z.jsx(ri,{value:e===rr,children:z.jsxs(oa,{children:[z.jsx(ae,{styles:lu}),z.jsx(ai,{title:M.open,onBack:t}),z.jsxs(sa,{"aria-label":M.open,children:[r.length>1&&z.jsx(em,{sheets:r,shown:f,onChoose:l}),z.jsxs(ca,{children:[z.jsx(H,{icon:z.jsx(oi,{}),label:M.options.bwSymbols,variant:i?`filled`:`outlined`,color:i?`primary`:`default`,onClick:()=>a(e=>!e),"aria-pressed":i}),z.jsx(H,{icon:z.jsx(si,{}),label:M.options.inkSaver,variant:o?`filled`:`outlined`,color:o?`primary`:`default`,onClick:()=>s(e=>!e),"aria-pressed":o}),f.letterKind&&z.jsx(tm,{})]}),z.jsx(m,{variant:`contained`,startIcon:z.jsx(li,{}),sx:{minHeight:48},onClick:()=>window.print(),children:M.print})]}),z.jsx(dr,{isBlind:!!f.letterKind,children:z.jsx(C,{value:i,children:z.jsx(`main`,{"data-theme":`light`,"data-signs":i?`true`:void 0,children:f.pages.map((e,t)=>z.jsx(dp,{shown:f,page:e,index:t,triggers:h,inkSaver:o,nextSheet:p},`${c} ${e.id}`))})})})]})})};export{rm as default};