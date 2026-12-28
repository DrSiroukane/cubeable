import{$s as e,Ac as t,At as n,Da as r,Do as i,Ec as a,El as o,Ga as s,H as c,Ja as l,Js as u,Ka as d,Kc as f,Nl as p,Qs as m,S as h,Si as g,Ti as _,Wc as ee,Xa as te,Ya as v,_i as y,_o as ne,ao as b,bc as x,cc as S,ct as re,d as C,da as ie,dt as ae,ec as oe,ei as se,fo as w,ft as T,g as E,gt as D,hl as O,ht as ce,ia as le,il as ue,io as de,jl as et,jt as k,ki as tt,lt as nt,ma as rt,mo as it,mt as at,no as ot,oo as st,ot as ct,pc as lt,pi as ut,pl as dt,po as A,pt as en,qa as tn,ro as nn,rt as j,sc as rn,so as an,st as on,tc as sn,u as cn,ua as M,uo as N,ut as ln,v as P,vt as F,w as I,wi as un,xo as dn,zc as er}from"./index-eJnCHgah.js";import{t as tr}from"./TextField-BpY87RhU.js";import{a as nr,i as rr,o as ir,s as ar,t as or}from"./useTrainerView-DgczBnQO.js";import{n as L,o as sr,r as cr}from"./LessonText-DqgfB1qi.js";import{t as lr}from"./TopBar-LwKbrPr-.js";var R=de(),ur=s(R.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),dr=s(R.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),ei=s(R.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),ti=s(R.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function ni(e){return nn(`MuiChip`,e)}var z=ot(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),B=p(et(),1),ri=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:a,clickable:o,variant:s}=e,c={root:[`root`,s,n&&`disabled`,`size${N(r)}`,`color${N(i)}`,o&&`clickable`,a&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return w(c,ni,t)},ii=v(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>te(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${z.avatar}`]:t.avatar},{[`& .${z.icon}`]:t.icon},{[`& .${z.deleteIcon}`]:t.deleteIcon},t.root,t[`size${N(o)}`],t[`color${N(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(l(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...d(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${z.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${z.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${z.icon}`]:{marginLeft:5,marginRight:-6},[`& .${z.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${z.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${z.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${z.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(M([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${z.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${z.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(M([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(M([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${z.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${z.avatar}`]:{marginLeft:4},[`& .${z.icon}`]:{marginLeft:4},[`& .${z.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${z.avatar}`]:{marginLeft:2},[`& .${z.icon}`]:{marginLeft:2},[`& .${z.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(M()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${z.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ai=v(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function oi(e){return e.key===`Backspace`||e.key===`Delete`}var si=B.forwardRef(function(e,t){let n=tn({props:e,name:`MuiChip`}),{avatar:i,className:a,clickable:o,color:s=`default`,component:c,deleteIcon:l,disabled:u=!1,icon:d,label:f,onClick:p,onDelete:m,onKeyDown:h,onKeyUp:g,size:_=`medium`,variant:ee=`filled`,tabIndex:te,skipFocusWhenDisabled:v=!1,slots:y={},slotProps:ne={},...b}=n,{nativeButton:x,...S}=b,re=B.useRef(null),C=r(re,t),ae=e=>{e.stopPropagation(),m(e)},oe=e=>{e.currentTarget===e.target&&oi(e)&&e.preventDefault(),h&&h(e)},se=e=>{e.currentTarget===e.target&&m&&!u&&oi(e)&&m(e),g&&g(e)},w=o!==!1&&p?!0:o,T=w||m?ie:c||`div`,E={...n,component:T,disabled:u,size:_,color:s,iconColor:B.isValidElement(d)&&d.props.color||s,onDelete:!!m,clickable:w,variant:ee},D=ri(E),O=T===ie?{component:c||`div`,internalNativeButton:!1,focusVisibleClassName:D.focusVisible,...m&&{disableRipple:!0},...x!==void 0&&{nativeButton:x}}:{},ce=null;m&&(ce=l&&B.isValidElement(l)?B.cloneElement(l,{className:A(l.props.className,D.deleteIcon),onClick:ae}):R.jsx(ti,{className:D.deleteIcon,onClick:ae}));let le=null;i&&B.isValidElement(i)&&(le=B.cloneElement(i,{className:A(D.avatar,i.props.className)}));let ue=null;d&&B.isValidElement(d)&&(ue=B.cloneElement(d,{className:A(D.icon,d.props.className)}));let de={slots:y,slotProps:ne},[et,k]=rt(`root`,{elementType:ii,externalForwardedProps:{...de,...S},ownerState:E,shouldForwardComponentProp:!0,ref:C,className:A(D.root,a),additionalProps:{disabled:w&&u?!0:void 0,tabIndex:v&&u?-1:te,...O},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),p?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),oe(t)},onKeyUp:t=>{e.onKeyUp?.(t),se(t)}})}),[tt,nt]=rt(`label`,{elementType:ai,externalForwardedProps:de,ownerState:E,className:D.label});return R.jsxs(et,{as:T,...k,children:[le||ue,R.jsx(tt,{...nt,children:f}),ce]})}),ci=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,li=b.div`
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
`,ui=b.nav`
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
`,di=b.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,ea=b(cr)`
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
    font-family: ${ci};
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
`,ta=b.header`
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
`,na=b.div`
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
`,ra=b.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,ia=b.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,aa=b.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,oa=b.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,V=b.div`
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
`,H=b.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,sa=b.div`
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
`,ca=b.span`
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
`,la=b.div`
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
`,U=b.div`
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
`,ua=b.figure`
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
`,da=b.h2`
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
`,eo=b.div`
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
`,to=b.aside`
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
`,no=b.div`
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
`,ro=b.div`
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
    ${c}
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
`,io=b.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,ao=b.section`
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
  ${c}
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
`,oo=b.div`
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
`,so=b.div`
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
`,W=b.section`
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
`,co=b.ul`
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
    font-family: ${ci};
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
`,lo=b.div`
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
`,uo=b.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,es=b.aside`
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
`,ts=b.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ns=b.footer`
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
`,rs=b.div`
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
`,is=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,as=(e,t)=>{let n=new Map(u(t).shown.map(m));return{size:3,stickers:Object.entries(oe(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:is(r,`L`,`R`),row:is(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},os=[`topCorners`,`winterTop`],ss=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=B.useMemo(()=>{if(or(r))return null;let e=O(dt(n));return os.includes(t)?as(e,t):at(t)?en(e,t):null},[t,n,r]);return i?R.jsx(nr,{figure:i}):R.jsx(cn,{trainerCase:e})},cs=({group:{lessonId:e,cases:t},extraCard:n})=>R.jsxs(ao,{"data-group":!0,"data-is-wide":t[0].cubeSize===S,children:[R.jsxs(`h2`,{children:[rr(e),` `,R.jsx(j,{children:ce(e)})]}),R.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return R.jsxs(`li`,{children:[R.jsx(ss,{sheetCase:e}),R.jsxs(`div`,{children:[R.jsxs(`p`,{children:[un.cases[t],` `,R.jsx(j,{children:ln(t)})]}),R.jsx(L,{children:`\`${n}\``})]})]},t)}),n&&R.jsxs(to,{as:`li`,"data-info-card":`true`,children:[R.jsx(`h3`,{children:n.title}),R.jsx(`ul`,{children:n.items.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]})]})]}),G={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},ls={L:1.25,R:1.25,D:1.35},us=Math.PI-.35,ds=3*Math.PI/4,ec=(e,t)=>e===`B`?us:t===`F`?ls[e]:ds,tc={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},nc={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},rc=(e,t)=>[0,1,2].find(n=>G[e][n]===0&&G[t][n]===0),ic=(e,t,n)=>t.filter(t=>t!==nc[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),K=34*Math.PI/180,ac=28*Math.PI/180,q=1.5,J=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(ac)-t*Math.cos(ac)],oc=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>G[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,J(s,r)})},sc=e=>[-1.15,1.15].map(t=>J([q-q/e,t,q],K)),cc=e=>J(G[e].map(e=>e*q),K),lc=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+G[n][t],0)),uc=(e,t,n)=>Object.entries(oe(O(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=lc(Object.values(r)),a=n===3?1:q/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),dc=`-`,el=(t,n,r)=>{let{PLACES:i,turnColours:a}=ue(r),o=a(i.map(({piece:t,face:r})=>n(e(t),r)?r:dc).join(``),t),s=[...new Set(i.map(({position:e})=>e[0]))];s.sort((e,t)=>e-t);let c=2*q/r;return i.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:o[e]===dc?null:o[e],centre:n.map(e=>(s.indexOf(e)+.5)*c-q)}))},tl=({face:e,centre:t})=>t.map((t,n)=>G[e][n]===0?t:G[e][n]*q),nl=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},rl=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},il=(e,t)=>{let n=nl(e),r=rl(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},al=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ol=(e,t,n)=>{let r=nl(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>al(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},sl=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*q/i,c=tl({face:t,centre:r}),l=e=>q-c.reduce((t,n,r)=>t+n*G[e][r],0),u=ic(t,o,l),d=l(u),f=ec(t,u),p=(e,n)=>J(c.map((r,i)=>{let[a,o]=[G[t][i],G[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===rc(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},cl=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-K:K,o=tc[n?`left`:`right`],s=new Map(t.map(m)),c=(r>3?el:uc)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:ol(il(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>sl(e,r,a,o)),sides:o.map(e=>({key:e,points:oc(e,G[e].map(e=>e*q),q,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=tl({face:e,centre:t});return{...n,face:e,points:oc(e,i,1.29/r,a),centre:J(i,a)}})}},Y=`#16202c`,X=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ll=({turn:e,size:t})=>{let n=sc(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return R.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[R.jsx(`path`,{d:c,stroke:Y,strokeWidth:.42}),R.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ul=[`U`,`F`,`R`],dl={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},eu=({letter:e,x:t,y:n,isOutside:r})=>R.jsxs(R.Fragment,{children:[r&&R.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:Y,strokeWidth:.07}),R.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:Y,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),tu=({page:e,size:t})=>R.jsxs(`g`,{"data-page":e.face,children:[R.jsx(`polygon`,{points:X(e.points),fill:I.line,stroke:I.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>R.jsx(`polygon`,{points:X(n),fill:h[t]??I.hidden,stroke:t?Y:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>R.jsx(k,{letter:n,x:r,y:i,size:2.1/t},e))]}),nu=[-2.36,-2.36,2.36,2.36],ru=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=nu.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},Z=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=cl(e,t,{isLeft:n,size:r,open:a}),d=ru(u);return R.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>R.jsx(tu,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>R.jsx(`polygon`,{points:X(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>R.jsx(`polygon`,{"data-sticker":t??`hidden`,points:X(n),fill:h[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>R.jsx(k,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ul.map(e=>{let[t,n]=cc(e);return R.jsx(eu,{letter:e,x:t,y:n},e)}),s&&Object.entries(dl).map(([e,[t,n]])=>R.jsx(eu,{letter:e,x:t,y:n,isOutside:!0},e)),o&&R.jsx(ll,{turn:o,size:r})]})},iu=({letterKind:e,plan:t,buffers:n,swaps:r})=>{let{mapText:i,mapTitle:a}=ir(e),o=n.length>0||r.length>0;return R.jsxs(oo,{children:[R.jsx(`ol`,{children:t.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:g.blind.plan[e]})},e))}),R.jsxs(`figure`,{children:[R.jsx(ar,{letterKind:e,title:a,buffers:n,swaps:r}),R.jsxs(`figcaption`,{children:[R.jsx(L,{children:i}),o&&R.jsxs(so,{children:[n.length>0&&R.jsx(`span`,{"data-kind":`buffer`,children:g.letterNet.buffer}),r.length>0&&R.jsx(`span`,{"data-kind":`swap`,children:g.letterNet.swap})]})]})]})]})},au=({title:e,moves:t})=>R.jsxs(no,{children:[e,` `,R.jsx(L,{children:`\`${t}\``})]}),ou=({children:e})=>R.jsx(`code`,{dir:`ltr`,children:e}),su=({before:e,parts:t})=>R.jsxs(ou,{children:[e&&R.jsxs(`span`,{children:[F(e),`: `]}),R.jsxs(`span`,{children:[`[`,t.map(F).join(`, `),`]`]})]}),cu=({groups:e})=>R.jsx(ou,{children:e.map((e,t)=>R.jsxs(B.Fragment,{children:[t>0&&` `,R.jsx(`span`,{children:e.includes(` `)?`(${F(e)})`:F(e)})]},t))}),lu=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=y[e].steps.watch;return R.jsx(lo,{children:r.map((e,r)=>R.jsxs(`figure`,{children:[R.jsx(Z,{setup:e,shown:t,open:n,size:3,label:g.cube}),R.jsx(`figcaption`,{children:R.jsx(L,{children:i[r]})})]},e))})},uu=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=g.blind.pairs;return R.jsxs(W,{"data-group":!0,children:[R.jsx(`h2`,{children:n}),R.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(`h2`,{children:i}),R.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>R.jsxs(`li`,{children:[R.jsx(`span`,{dir:`ltr`,children:R.jsx(L,{children:`{${e}} {${t}}`})}),R.jsx(su,{...r}),R.jsx(cu,{groups:n})]},e+t))}),R.jsx(`p`,{children:R.jsx(L,{children:g.openSide})}),R.jsx(lu,{...t})]})},du=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=g;return R.jsxs(W,{"data-group":!0,"data-is-pairs":`true`,children:[R.jsx(`h2`,{children:t}),R.jsxs(`p`,{children:[R.jsx(L,{children:a.pairs.start(n)}),` `,R.jsx(L,{children:a.pairs.table})]}),R.jsx(co,{children:i.map(({letters:e,...t},n)=>{let r=e[0]!==i[n-1]?.letters[0];return R.jsxs(B.Fragment,{children:[r&&R.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),R.jsxs(`li`,{dir:`ltr`,children:[R.jsx(`b`,{children:e}),` `,R.jsx(su,{...t})]})]},e)})}),r&&R.jsx(au,{title:a.repair,moves:r})]})},ed=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=g;return R.jsxs(W,{"data-group":!0,children:[R.jsx(`h2`,{children:t}),R.jsxs(`header`,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:u.places(r,i)}),u.notes[n]&&R.jsxs(R.Fragment,{children:[` `,R.jsx(L,{children:u.notes[n]})]})]}),R.jsx(au,{title:u.swap,moves:a})]}),R.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),t?R.jsx(ou,{children:F(t)}):R.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&R.jsxs(R.Fragment,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:u.own}),` `,u.trade,l.map(([e,t])=>R.jsx(uo,{children:R.jsx(L,{children:`{${e}} ⇄ {${t}}`})},e))]}),R.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),R.jsx(cu,{groups:t})]},e))})]}),o&&R.jsx(au,{title:u.repair,moves:o})]})},td=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},nd=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=ir(r===`mini`?`both`:r),l=ae(e),u=!a||l.length>0,d=a?du:ed,{buffers:f,swaps:p}=td(e);return R.jsxs(R.Fragment,{children:[n===0&&R.jsxs(R.Fragment,{children:[R.jsx(iu,{letterKind:r,plan:i,buffers:f,swaps:p}),u&&R.jsxs(V,{children:[R.jsx(H,{children:g.notationKey}),R.jsxs(io,{children:[!a&&R.jsx(`li`,{children:R.jsx(L,{children:g.blind.table})}),l.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${g.otherLetters[e]}`})},e))]})]}),a&&R.jsx(uu,{examples:o,pictures:s})]}),t.sections.map(e=>R.jsx(d,{section:e,title:c[e.name]},e.name))]})},rd=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],Q=new Uint8Array(512),id=new Uint8Array(256);for(let e=0,t=1;e<255;e++)Q[e]=t,Q[e+255]=t,id[t]=e,t=t<<1^(t&128?285:0);var ad=(e,t)=>e&&t?Q[id[e]+id[t]]:0,od=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=Q[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=ad(t[n],r);t=e}return t},sd=(e,t)=>{let n=od(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=ad(n[i+1],e)}return r},cd=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},ld=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},ud=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],dd=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},ef=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},tf=e=>{let t=new TextEncoder().encode(e),n=rd.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=cd(t,a),l=[...c,...sd(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<ud.length;e++){let t=u.map(e=>e.slice()),n=ud[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);dd(t,i,ld(e));let r=ef(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},nf=e=>{let{size:t,matrix:n}=tf(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:rf,bottom:af}=rn,of={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(rf.slice(0,6)+af.slice(0,6))].map(lt),isWide:!0}},sf=()=>R.jsxs(U,{children:[R.jsx(C,{setup:``,shown:sn,isWide:!0,hasMiddle:!0}),R.jsx(`ul`,{children:g.square1.signs.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),Object.entries(g.square1.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(C,{setup:``,...of[e]}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),cf=an`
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
`,lf={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},uf={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},df=e=>ne.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===4||e===5?`big`:`cube`,ep=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},tp=({children:e})=>R.jsx(L,{children:`\`${e}\``}),np=({moves:e,name:t})=>R.jsxs(no,{children:[R.jsx(tp,{children:e}),t&&R.jsx(`small`,{children:_.algorithms[t]})]}),rp=({triggers:e})=>{if(e.length===0)return null;let t=e=>e===`hammer`?g.triggers.hammer:_.algorithms[e];return R.jsxs(la,{children:[R.jsx(`strong`,{children:g.triggers.label}),e.map(e=>R.jsxs(`span`,{children:[R.jsx(tp,{children:uf[e]}),R.jsx(`span`,{children:t(e)})]},e))]})},ip=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=B.useMemo(()=>x(n),[n]);return R.jsx(C,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},ap=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u,way:d}=t,{size:f}=e,p=B.useMemo(()=>e.isFlat&&en(O(r),e.figureId),[e,r]);return R.jsxs(`figure`,{"data-flat":e.isFlat,children:[p&&R.jsx(nr,{figure:p,kept:T(p)}),f===`pyraminx`&&R.jsx(P,{setup:r,shown:i,hasWays:u,label:g.pyramid.picture}),f===`skewb`&&R.jsx(E,{setup:r,shown:i,way:d,label:g.skewb.picture}),f===`square1`&&R.jsx(ip,{sheetCase:t,isWide:!0,label:g.square1.picture}),!p&&![`pyraminx`,`skewb`,`square1`].includes(f)&&R.jsx(Z,{setup:r,shown:i,isLeft:c,open:l,size:f,label:g.cube}),R.jsxs(`figcaption`,{children:[n,o&&R.jsxs(R.Fragment,{children:[` `,R.jsx(`b`,{children:_.algorithms[o]})]}),s&&R.jsxs(R.Fragment,{children:[` `,R.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&R.jsx(`div`,{children:R.jsx(tp,{children:a})})]})]})},op=({goal:e,size:t})=>{let n=e.isBelow?g.goalBelow:g.goal,r=e.isBelow?g.goalBelowTag:g.goalTag;return R.jsxs(ua,{children:[t===`pyraminx`?R.jsx(P,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):t===`skewb`?R.jsx(E,{setup:e.setup,shown:e.shown,label:n}):t===`square1`?R.jsx(ip,{sheetCase:e,hasCut:!1,label:n}):R.jsx(Z,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),R.jsxs(`figcaption`,{children:[`✓ `,r]})]})},sp=({stageId:e})=>{let t=lf[e],n=g.stageCallouts[e];return!t||!n?null:R.jsxs(eo,{"data-kind":t,children:[R.jsx(`strong`,{children:g.callouts[t]}),R.jsx(L,{children:n})]})},cp=({stage:e,title:t})=>{let{cases:n,points:r}=g.stages[e.id],{number:i,text:a}=ep(t),o=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),s=e.id===`bigRest`&&e.cases.length===0;return R.jsxs(`section`,{"data-layout":e.layout,children:[R.jsx(op,{goal:e.goal,size:e.size}),R.jsxs(`div`,{children:[R.jsxs(da,{"aria-label":i?t:void 0,children:[i&&R.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:i}),a]}),o.map(({moves:e,name:t})=>R.jsx(np,{moves:e,name:t},e)),R.jsx(`ul`,{children:r.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(sp,{stageId:e.id})]}),s?R.jsxs(to,{children:[R.jsx(`h3`,{children:g.cards.bigParityTitle}),R.jsx(`ul`,{children:g.cards.bigParityItems.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]}):R.jsx(ro,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>R.jsx(ap,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},lp=[`U`,`D`,`F`,`B`,`R`,`L`],up=[`U`,`F`,`R`],dp=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],em=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:up,tm=({size:e})=>R.jsxs(U,{children:[R.jsx(Z,{setup:``,shown:em(e),size:e,hasLetters:!0}),R.jsx(`ul`,{children:lp.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${g.letters[e]}`})},e))}),Object.entries(g.moves).map(([t,n])=>R.jsxs(`figure`,{children:[R.jsx(Z,{setup:``,shown:dp,size:e,turn:t}),R.jsx(`figcaption`,{children:R.jsx(L,{children:n})})]},t))]}),nm=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],rm=[`tDRF`],im=()=>R.jsxs(U,{children:[R.jsx(P,{setup:``,shown:er,view:`front`,hasLetters:!0}),R.jsx(`ul`,{children:Object.keys(ee).map(e=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${g.letters[e]}`})},e))}),Object.entries(g.pyramid.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(P,{setup:``,shown:e===`tip`?rm:nm,view:`front`,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),am=[`R`,`DRB`,`URB`,`DRF`],om={corner:am,back:am,wheel:a},sm=()=>R.jsxs(U,{children:[R.jsx(E,{setup:``,shown:a,hasLetters:!0}),R.jsx(`ul`,{children:Object.entries(g.skewb.letters).map(([e,t])=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${t}`})},e))}),Object.entries(g.skewb.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(E,{setup:``,shown:om[e],turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),cm={[f]:im,[t]:sm,[S]:sf},lm=({shown:e})=>{let{letters:t,moves:n,otherLetters:r,pyramid:i,skewb:a,square1:o}=g,s={pyraminx:{sides:Object.keys(ee),letters:t,moves:i.moves},skewb:{sides:Object.keys(a.allLetters),letters:a.allLetters,moves:a.allMoves},square1:{sides:[],moves:[...Object.values(o.moves),...o.signs]}}[e.puzzle]??{sides:lp,letters:t,moves:n};return R.jsx(io,{children:[...s.sides.map(e=>`\`${e}\` ${s.letters[e]}`),...Object.values(s.moves),...ct(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})},um=({texts:e,showRimSwatch:t})=>R.jsxs(sa,{children:[e.map(e=>R.jsx(`p`,{children:R.jsx(L,{children:e})},e)),t&&R.jsx(ca,{children:g.cards.sq1RimNote})]}),dm=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),eh=({puzzle:e,size:t})=>{let n=cm[e]??tm;return R.jsx(n,{size:t})},th=({shown:e,page:t,index:n,triggers:r})=>{let i=n===0&&!e.isList&&!e.letters,a=n===0&&e.letters;return R.jsxs(R.Fragment,{children:[i&&R.jsxs(V,{children:[R.jsx(H,{children:g.notationKey}),R.jsx(eh,{puzzle:e.puzzle,size:t.stages[0].size}),R.jsx(rp,{triggers:r})]}),R.jsx(um,{texts:[...g.legends[t.id],...dm(t)?[g.openSide]:[]],showRimSwatch:t.id===`square1Colours`}),a&&R.jsxs(V,{children:[R.jsx(H,{children:g.notationKey}),R.jsx(lm,{shown:e}),R.jsx(rp,{triggers:r})]}),t.stages.map(t=>R.jsx(cp,{stage:t,title:e.isList?rr(t.id):y[t.id].title},t.id))]})},nh=(e,t)=>e===`pyraFast`&&t===`pyraEdges`?{title:g.cards.pyraGuideTitle,items:g.cards.pyraGuideItems}:e===`lastPieces`&&t===`lastCorners`?{title:g.cards.pllGuideTitle,items:g.cards.pllGuideItems}:null,rh=({shown:e,page:t,index:n,triggers:r})=>R.jsxs(R.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&R.jsxs(R.Fragment,{children:[R.jsx(um,{texts:g.lists[e.id]}),R.jsxs(V,{children:[R.jsx(H,{children:g.notationKey}),R.jsx(lm,{shown:e}),R.jsx(rp,{triggers:r})]})]}),t.groups.map(t=>R.jsx(cs,{group:t,extraCard:nh(e.id,t.lessonId)},t.lessonId))]}),ih=({shown:e,nextSheet:t})=>{let n=e.pages.flatMap(({stages:e=[]})=>e);return n.length===0||e.isList||e.isDense?null:R.jsxs(es,{"data-on-paper":!0,children:[R.jsxs(`header`,{children:[R.jsx(`h3`,{children:g.tracker.title}),t&&R.jsxs(`small`,{children:[g.tracker.nextPrefix,` `,R.jsx(`b`,{children:$(t)})]})]}),R.jsx(`ul`,{children:n.map(e=>R.jsx(`li`,{children:y[e.id].title},e.id))}),R.jsxs(`footer`,{children:[R.jsxs(`span`,{children:[g.tracker.firstSolve,R.jsx(ts,{})]}),R.jsxs(`span`,{children:[g.tracker.bestTime,R.jsx(ts,{})]})]})]})},ah=({shown:e,showQr:t})=>{let n=re(e.puzzle),r=B.useMemo(()=>t?nf(n):null,[t,n]);return R.jsxs(ns,{children:[R.jsxs(`div`,{children:[R.jsx(`strong`,{children:ut.name}),R.jsx(`span`,{children:$(e)}),R.jsx(`span`,{dir:`ltr`,children:n.replace(/^https?:\/\//,``)})]}),r&&R.jsxs(rs,{children:[R.jsx(`span`,{children:g.footer.scan}),R.jsx(`svg`,{viewBox:`0 0 ${r.size} ${r.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:R.jsx(`path`,{d:r.path,fill:`#141e2e`})})]})]})},oh=14,sh=6,ch=({groups:e})=>e.flatMap(({cases:e})=>e).length,lh=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:e,level:t,letterKind:n})=>n?ut.blindPuzzle(i(e)):_.levels[t],uh=({level:e,name:t,letterKind:n,pairsOf:r})=>r?`${t} – ${ir(n).kinds[r]}`:t??D(e),dh=({shown:e,page:t,index:n,triggers:r,inkSaver:i,nextSheet:a})=>{let{isList:o,isDense:s,letterKind:c,pages:l}=e,u=!!t.groups,d=u||t.sections?.some(({pairs:e})=>e),f=n===l.length-1,p=u?lh(e):0,m=n===0?`h1`:`p`;return R.jsxs(ea,{"data-accent":df(e.puzzle),"data-ink-saver":i||void 0,"data-is-roomy":u&&ch(t)<=oh,"data-has-few":u&&ch(t)<=sh,"data-is-dense":s||o&&!u,children:[R.jsxs(ta,{children:[R.jsxs(na,{children:[R.jsx(`span`,{children:R.jsx(tt,{puzzle:e.puzzle})}),R.jsxs(`div`,{children:[R.jsx(m,{children:$(e)}),R.jsxs(ra,{children:[R.jsx(j,{children:uh(e)}),t.stages&&R.jsx(`span`,{children:g.pages[t.id]}),d&&R.jsx(`span`,{"data-on-paper":!0,children:g.tick})]})]})]}),R.jsxs(ia,{children:[p>0&&n===l.findIndex(({groups:e})=>e)&&R.jsx(oa,{"data-on-paper":!0,children:g.tracker.mastered(p)}),R.jsxs(aa,{dir:`ltr`,children:[n+1,` / `,l.length]})]})]}),u&&R.jsx(rh,{shown:e,page:t,index:n,triggers:r}),t.stages&&R.jsx(th,{shown:e,page:t,index:n,triggers:r}),c&&R.jsx(nd,{shown:e,page:t,index:n}),f&&R.jsx(ih,{shown:e,nextSheet:a}),R.jsx(ah,{shown:e,showQr:f})]})},eg=({sheets:e,shown:t,onChoose:n})=>R.jsx(tr,{id:`sheet`,select:!0,size:`small`,label:g.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>R.jsxs(`option`,{value:e.id,children:[$(e),` (`,uh(e),`)`]},e.id))}),tg=e=>{B.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},ng=({puzzle:e,onBack:t})=>{let r=nt(e),[i,a]=B.useState(!1),[s,c]=B.useState(!1),[l,u]=B.useState(()=>{let{isCoach:e,session:t}=o(),n=e?it.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:dn.find(({key:e})=>e===se().lastStep)?.lesson;return(r.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??r[0]).id}),d=r.findIndex(({id:e})=>e===l),p=r[d],m=r[d+1],h=B.useMemo(()=>on(p),[p]);return tg(p.letterKind?`${$(p)} (${uh(p)})`:$(p)),R.jsx(sr,{value:e===f,children:R.jsxs(li,{children:[R.jsx(st,{styles:cf}),R.jsx(lr,{title:g.open,onBack:t}),R.jsxs(ui,{"aria-label":g.open,children:[r.length>1&&R.jsx(eg,{sheets:r,shown:p,onChoose:u}),R.jsxs(di,{children:[R.jsx(si,{icon:R.jsx(ur,{}),label:g.options.bwSymbols,variant:i?`filled`:`outlined`,color:i?`primary`:`default`,onClick:()=>a(e=>!e),"aria-pressed":i}),R.jsx(si,{icon:R.jsx(dr,{}),label:g.options.inkSaver,variant:s?`filled`:`outlined`,color:s?`primary`:`default`,onClick:()=>c(e=>!e),"aria-pressed":s})]}),R.jsx(le,{variant:`contained`,startIcon:R.jsx(ei,{}),sx:{minHeight:48},onClick:()=>window.print(),children:g.print})]}),R.jsx(n,{value:i,children:R.jsx(`main`,{"data-theme":`light`,"data-signs":i?`true`:void 0,children:p.pages.map((e,t)=>R.jsx(dh,{shown:p,page:e,index:t,triggers:h,inkSaver:s,nextSheet:m},`${l} ${e.id}`))})})]})})};export{ng as default};