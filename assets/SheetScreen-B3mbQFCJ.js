import{Bi as e,Bs as t,C as n,Du as r,E as i,Eu as a,Fi as o,Fu as s,Gi as c,Hi as l,Ho as u,Jo as d,Js as f,Ko as p,Mt as m,Nc as h,Ns as g,Nt as _,Nu as ee,Ol as te,Ou as ne,Qi as re,Rs as v,S as y,Sc as ie,T as b,Tl as ae,Ui as x,Vl as oe,W as S,Yi as se,Yo as C,_a as ce,_t as le,_u as w,at as T,au as E,bs as D,bt as O,bu as k,ct as ue,cu as de,d as A,da as et,dt as tt,ec as nt,ft as rt,g as j,gi as it,gt as at,gu as ot,hc as st,ht as ct,jc as lt,ji as ut,lt as dt,lu as en,ms as tn,mt as nn,ns as rn,ou as an,pt as on,qa as sn,qo as cn,sa as ln,ss as un,su as dn,ts as er,u as tr,ut as nr,uu as rr,v as M,vl as ir,vt as ar,vu as or,wl as N,ws as sr,wu as P,xi as cr,xu as lr,yu as F}from"./index-Ctpsu9oA.js";import{t as ur}from"./TextField-C2YitMrU.js";import{a as dr,i as ei,o as I,s as ti,t as ni}from"./useTrainerView-CCaOb7UE.js";import{n as L,o as ri,r as ii}from"./LessonText-DFI0BlZ_.js";import{t as ai}from"./TopBar-4h7WsIL6.js";var R=or(),oi=E(R.jsx(`path`,{d:`M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10m1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93z`}),`Contrast`),si=E(R.jsx(`path`,{d:`M18 14c0-4-6-10.8-6-10.8s-1.33 1.51-2.73 3.52l8.59 8.59c.09-.42.14-.86.14-1.31m-.88 3.12L12.5 12.5 5.27 5.27 4 6.55l3.32 3.32C6.55 11.32 6 12.79 6 14c0 3.31 2.69 6 6 6 1.52 0 2.9-.57 3.96-1.5l2.63 2.63 1.27-1.27z`}),`FormatColorReset`),ci=E(R.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),li=E(R.jsx(`path`,{d:`M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z`}),`Cancel`);function ui(e){return w(`MuiChip`,e)}var z=ot(`MuiChip`,[`root`,`sizeSmall`,`sizeMedium`,`colorDefault`,`colorError`,`colorInfo`,`colorPrimary`,`colorSecondary`,`colorSuccess`,`colorWarning`,`disabled`,`clickable`,`deletable`,`outlined`,`filled`,`avatar`,`icon`,`label`,`deleteIcon`,`focusVisible`]),B=s(ee(),1),di=e=>{let{classes:t,disabled:n,size:r,color:i,onDelete:o,clickable:s,variant:c}=e,l={root:[`root`,c,n&&`disabled`,`size${P(r)}`,`color${P(i)}`,s&&`clickable`,o&&`deletable`],label:[`label`],avatar:[`avatar`],icon:[`icon`],deleteIcon:[`deleteIcon`]};return a(l,ui,t)},ea=en(`div`,{name:`MuiChip`,slot:`Root`,shouldForwardProp:e=>rr(e)&&e!==`focusableWhenDisabled`&&e!==`skipFocusWhenDisabled`,overridesResolver:(e,t)=>{let{ownerState:n}=e,{color:r,clickable:i,onDelete:a,size:o,variant:s}=n;return[{[`& .${z.avatar}`]:t.avatar},{[`& .${z.icon}`]:t.icon},{[`& .${z.deleteIcon}`]:t.deleteIcon},t.root,t[`size${P(o)}`],t[`color${P(r)}`],i&&t.clickable,a&&t.deletable,t[s]]}})(de(({theme:e})=>{let t=e.palette.mode===`light`?e.palette.grey[700]:e.palette.grey[300],n=e.palette.mode===`light`?e.palette.common.black:e.palette.common.white;return{maxWidth:`100%`,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(13),display:`inline-flex`,alignItems:`center`,justifyContent:`center`,height:32,lineHeight:1.5,color:(e.vars||e).palette.text.primary,backgroundColor:(e.vars||e).palette.action.selected,borderRadius:16,whiteSpace:`nowrap`,...an(e,[`background-color`,`box-shadow`]),cursor:`unset`,outline:0,textDecoration:`none`,border:0,padding:0,verticalAlign:`middle`,boxSizing:`border-box`,[`&.${z.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity,pointerEvents:`none`},[`& .${z.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:e.vars?e.vars.palette.Chip.defaultAvatarColor:n,fontSize:e.typography.pxToRem(12)},[`& .${z.icon}`]:{marginLeft:5,marginRight:-6},[`& .${z.deleteIcon}`]:{WebkitTapHighlightColor:`transparent`,color:e.alpha((e.vars||e).palette.text.primary,.26),fontSize:22,cursor:`pointer`,margin:`0 5px 0 -6px`,"&:hover":{color:e.alpha((e.vars||e).palette.text.primary,.4)}},variants:[{props:{color:`primary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.primary.contrastText,backgroundColor:(e.vars||e).palette.primary.dark}}},{props:{color:`secondary`},style:{[`& .${z.avatar}`]:{color:(e.vars||e).palette.secondary.contrastText,backgroundColor:(e.vars||e).palette.secondary.dark}}},{props:{size:`small`},style:{height:24,[`& .${z.avatar}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:e.typography.pxToRem(10)},[`& .${z.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${z.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(e.palette).filter(N([`contrastText`])).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main,color:(e.vars||e).palette[t].contrastText,[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].contrastText,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].contrastText}}}})),{props:e=>e.iconColor===e.color,style:{[`& .${z.icon}`]:{color:e.vars?e.vars.palette.Chip.defaultIconColor:t}}},{props:e=>e.iconColor===e.color&&e.color!=="default",style:{[`& .${z.icon}`]:{color:`inherit`}}},{props:{onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}}},...Object.entries(e.palette).filter(N([`dark`])).map(([t])=>({props:{color:t,onDelete:!0},style:!e.focusVisible&&{[`&.${z.focusVisible}`]:{background:(e.vars||e).palette[t].dark}}})),{props:{clickable:!0},style:{userSelect:`none`,WebkitTapHighlightColor:`transparent`,cursor:`pointer`,"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette.action.selected,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.focusOpacity}`)}},"&:active":{boxShadow:(e.vars||e).shadows[1]}}},...Object.entries(e.palette).filter(N([`dark`])).map(([t])=>({props:{color:t,clickable:!0},style:{"&:hover":{backgroundColor:(e.vars||e).palette[t].dark},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette[t].dark}}}})),{props:{variant:`outlined`},style:{backgroundColor:`transparent`,border:e.vars?`1px solid ${e.vars.palette.Chip.defaultBorder}`:`1px solid ${e.palette.mode===`light`?e.palette.grey[400]:e.palette.grey[700]}`,[`&.${z.clickable}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus}},[`& .${z.avatar}`]:{marginLeft:4},[`& .${z.icon}`]:{marginLeft:4},[`& .${z.deleteIcon}`]:{marginRight:5}}},{props:{size:`small`,variant:`outlined`},style:{[`& .${z.avatar}`]:{marginLeft:2},[`& .${z.icon}`]:{marginLeft:2},[`& .${z.deleteIcon}`]:{marginRight:3}}},...Object.entries(e.palette).filter(N()).map(([t])=>({props:{variant:`outlined`,color:t},style:{color:(e.vars||e).palette[t].main,border:`1px solid ${e.alpha((e.vars||e).palette[t].main,.7)}`,[`&.${z.clickable}:hover`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)},...!e.focusVisible&&{[`&.${z.focusVisible}`]:{backgroundColor:e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.focusOpacity)}},[`& .${z.deleteIcon}`]:{color:e.alpha((e.vars||e).palette[t].main,.7),"&:hover, &:active":{color:(e.vars||e).palette[t].main}}}}))]}})),ta=en(`span`,{name:`MuiChip`,slot:`Label`})({overflow:`hidden`,textOverflow:`ellipsis`,paddingLeft:12,paddingRight:12,whiteSpace:`nowrap`,variants:[{props:{variant:`outlined`},style:{paddingLeft:11,paddingRight:11}},{props:{size:`small`},style:{paddingLeft:8,paddingRight:8}},{props:{size:`small`,variant:`outlined`},style:{paddingLeft:7,paddingRight:7}}]});function na(e){return e.key===`Backspace`||e.key===`Delete`}var ra=B.forwardRef(function(e,t){let n=dn({props:e,name:`MuiChip`}),{avatar:i,className:a,clickable:o,color:s=`default`,component:c,deleteIcon:l,disabled:u=!1,icon:d,label:f,onClick:p,onDelete:m,onKeyDown:h,onKeyUp:g,size:_=`medium`,variant:ee=`filled`,tabIndex:ne,skipFocusWhenDisabled:re=!1,slots:v={},slotProps:y={},...ie}=n,{nativeButton:b,...x}=ie,S=B.useRef(null),se=oe(S,t),C=e=>{e.stopPropagation(),m(e)},ce=e=>{e.currentTarget===e.target&&na(e)&&e.preventDefault(),h&&h(e)},le=e=>{e.currentTarget===e.target&&m&&!u&&na(e)&&m(e),g&&g(e)},w=o!==!1&&p?!0:o,T=w||m?ae:c||`div`,E={...n,component:T,disabled:u,size:_,color:s,iconColor:B.isValidElement(d)&&d.props.color||s,onDelete:!!m,clickable:w,variant:ee},D=di(E),O=T===ae?{component:c||`div`,internalNativeButton:!1,focusVisibleClassName:D.focusVisible,...m&&{disableRipple:!0},...b!==void 0&&{nativeButton:b}}:{},k=null;m&&(k=l&&B.isValidElement(l)?B.cloneElement(l,{className:r(l.props.className,D.deleteIcon),onClick:C}):R.jsx(li,{className:D.deleteIcon,onClick:C}));let ue=null;i&&B.isValidElement(i)&&(ue=B.cloneElement(i,{className:r(D.avatar,i.props.className)}));let de=null;d&&B.isValidElement(d)&&(de=B.cloneElement(d,{className:r(D.icon,d.props.className)}));let A={slots:v,slotProps:y},[et,tt]=te(`root`,{elementType:ea,externalForwardedProps:{...A,...x},ownerState:E,shouldForwardComponentProp:!0,ref:se,className:r(D.root,a),additionalProps:{disabled:w&&u?!0:void 0,tabIndex:re&&u?-1:ne,...O},getSlotProps:e=>({...e,onClick:t=>{e.onClick?.(t),p?.(t)},onKeyDown:t=>{e.onKeyDown?.(t),ce(t)},onKeyUp:t=>{e.onKeyUp?.(t),le(t)}})}),[nt,rt]=te(`label`,{elementType:ta,externalForwardedProps:A,ownerState:E,className:D.label});return R.jsxs(et,{as:T,...tt,children:[ue||de,R.jsx(nt,{...rt,children:f}),k]})}),ia=`"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,aa=Object.entries(b).map(([e,t])=>`svg [fill="${e}"] { fill: ${t}; }`).join(`
`),oa=F.div`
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
`,sa=F.nav`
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
`,ca=F.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`,la=F(ii)`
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
`,ua=F.header`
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
`,da=F.div`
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
`,eo=F.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.5rem;
  margin-top: 0.12rem;
  font-size: 0.88em;
  color: var(--text-muted);
`,to=F.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.6rem;
  margin-inline-start: auto;
`,no=F.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  font-size: 0.8em;
  font-weight: 700;
  white-space: nowrap;
`,ro=F.span`
  display: inline-block;
  padding: 0.14rem 0.55rem;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.8em;
  font-weight: 600;
  white-space: nowrap;
`,V=F.div`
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
`,H=F.div`
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.3rem;

  @media print {
    margin-bottom: 0.6mm;
  }
`,io=F.div`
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
`,ao=F.span`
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
`,oo=F.div`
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
`,U=F.div`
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
`,so=F.figure`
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
`,co=F.h2`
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
`,lo=F.div`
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
`,uo=F.aside`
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
`,es=F.div`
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
`,ts=F.div`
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
    ${S}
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
`,ns=F.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.18rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.88em;
  }
`,rs=F.section`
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
  ${S}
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
`,is=F.div`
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
`,as=F.div`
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
`,W=F.section`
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
`,os=F.ul`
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
`,ss=F.div`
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
`,cs=F.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,ls=F.aside`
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
`,us=F.span`
  display: inline-block;
  min-width: 4.5rem;
  border-bottom: 1px solid var(--border-strong);
  margin-inline-start: 0.25rem;
`,ds=F.footer`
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
`,ec=F.div`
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
`,tc=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,nc=(e,t)=>{let n=new Map(u(t).shown.map(p));return{size:3,stickers:Object.entries(d(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:tc(r,`L`,`R`),row:tc(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},rc=[`topCorners`,`winterTop`],ic=({sheetCase:e})=>{let{stageId:t,algorithm:n,cubeSize:r}=e,i=B.useMemo(()=>{if(ni(r))return null;let e=h(lt(n));return rc.includes(t)?nc(e,t):at(t)?ct(e,t):null},[t,n,r]);return i?R.jsx(dr,{figure:i}):R.jsx(tr,{trainerCase:e})},ac=({group:{lessonId:e,cases:t},extraCard:n})=>R.jsxs(rs,{"data-group":!0,"data-is-wide":t[0].cubeSize===rn,children:[R.jsxs(`h2`,{children:[ei(e),` `,R.jsx(T,{children:le(e)})]}),R.jsxs(`ul`,{children:[t.map(e=>{let{id:t,algorithm:n}=e;return R.jsxs(`li`,{children:[R.jsx(ic,{sheetCase:e}),R.jsxs(`div`,{children:[R.jsxs(`p`,{children:[l.cases[t],` `,R.jsx(T,{children:rt(t)})]}),R.jsx(L,{children:`\`${n}\``})]})]},t)}),n&&R.jsxs(uo,{as:`li`,"data-info-card":`true`,children:[R.jsx(`h3`,{children:n.title}),R.jsx(`ul`,{children:n.items.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]})]})]}),G={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},oc={L:1.25,R:1.25,D:1.35},sc=Math.PI-.35,cc=3*Math.PI/4,lc=(e,t)=>e===`B`?sc:t===`F`?oc[e]:cc,uc={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},dc={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},el=(e,t)=>[0,1,2].find(n=>G[e][n]===0&&G[t][n]===0),tl=(e,t,n)=>t.filter(t=>t!==dc[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),K=34*Math.PI/180,nl=28*Math.PI/180,q=1.5,J=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(nl)-t*Math.cos(nl)],rl=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>G[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,J(s,r)})},il=e=>[-1.15,1.15].map(t=>J([q-q/e,t,q],K)),al=e=>J(G[e].map(e=>e*q),K),ol=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+G[n][t],0)),sl=(e,t,n)=>Object.entries(d(h(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ol(Object.values(r)),a=n===3?1:q/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),cl=`-`,ll=(e,t,n)=>{let{PLACES:r,turnColours:i}=ie(n),a=i(r.map(({piece:e,face:n})=>t(cn(e),n)?n:cl).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*q/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===cl?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-q)}))},ul=({face:e,centre:t})=>t.map((t,n)=>G[e][n]===0?t:G[e][n]*q),dl=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},eu=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},tu=(e,t)=>{let n=dl(e),r=eu(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},nu=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ru=(e,t,n)=>{let r=dl(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>nu(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},iu=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*q/i,c=ul({face:t,centre:r}),l=e=>q-c.reduce((t,n,r)=>t+n*G[e][r],0),u=tl(t,o,l),d=l(u),f=lc(t,u),p=(e,n)=>J(c.map((r,i)=>{let[a,o]=[G[t][i],G[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===el(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},au=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-K:K,o=uc[n?`left`:`right`],s=new Map(t.map(p)),c=(r>3?ll:sl)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:ru(tu(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>iu(e,r,a,o)),sides:o.map(e=>({key:e,points:rl(e,G[e].map(e=>e*q),q,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=ul({face:e,centre:t});return{...n,face:e,points:rl(e,i,1.29/r,a),centre:J(i,a)}})}},Y=`#16202c`,X=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ou=({turn:e,size:t})=>{let n=il(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return R.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[R.jsx(`path`,{d:c,stroke:Y,strokeWidth:.42}),R.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},su=[`U`,`F`,`R`],cu={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},lu=({letter:e,x:t,y:n,isOutside:r})=>R.jsxs(R.Fragment,{children:[r&&R.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:Y,strokeWidth:.07}),R.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:Y,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),uu=({page:e,size:t})=>R.jsxs(`g`,{"data-page":e.face,children:[R.jsx(`polygon`,{points:X(e.points),fill:i.line,stroke:i.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:r})=>R.jsx(`polygon`,{points:X(r),fill:n[t]??i.hidden,stroke:t?Y:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>R.jsx(_,{letter:n,x:r,y:i,size:2.1/t},e))]}),du=[-2.36,-2.36,2.36,2.36],ed=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=du.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},Z=({setup:e,shown:t,isLeft:r,size:i=3,label:a,open:o,turn:s,hasLetters:c})=>{let{sides:l,stickers:u,pages:d}=au(e,t,{isLeft:r,size:i,open:o}),f=ed(d);return R.jsxs(`svg`,{viewBox:c?`-3.25 -2.5 6.2 5.6`:f.map(e=>e.toFixed(2)).join(` `),"data-is-open":d.length>0||void 0,...a?{role:`img`,"aria-label":a}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[d.map(e=>R.jsx(uu,{page:e,size:i},e.key)),l.map(({key:e,points:t})=>R.jsx(`polygon`,{points:X(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),u.map(({key:e,letter:t,points:r})=>R.jsx(`polygon`,{"data-sticker":t??`hidden`,points:X(r),fill:n[t]??`#5b616b`},e)),!c&&u.map(({key:e,letter:t,centre:[n,r]})=>R.jsx(_,{letter:t,x:n,y:r,size:2.1/i},e)),c&&su.map(e=>{let[t,n]=al(e);return R.jsx(lu,{letter:e,x:t,y:n},e)}),c&&Object.entries(cu).map(([e,[t,n]])=>R.jsx(lu,{letter:e,x:t,y:n,isOutside:!0},e)),s&&R.jsx(ou,{turn:s,size:i})]})},td=({letterKind:t,plan:n,buffers:r,swaps:i})=>{let{mapText:a,mapTitle:o}=I(t),s=r.length>0||i.length>0;return R.jsxs(is,{children:[R.jsx(`ol`,{children:n.map(t=>R.jsx(`li`,{children:R.jsx(L,{children:e.blind.plan[t]})},t))}),R.jsxs(`figure`,{children:[R.jsx(ti,{letterKind:t,title:o,buffers:r,swaps:i}),R.jsxs(`figcaption`,{children:[R.jsx(L,{children:a}),s&&R.jsxs(as,{children:[r.length>0&&R.jsx(`span`,{"data-kind":`buffer`,children:e.letterNet.buffer}),i.length>0&&R.jsx(`span`,{"data-kind":`swap`,children:e.letterNet.swap})]})]})]})]})},nd=({title:e,moves:t})=>R.jsxs(es,{children:[e,` `,R.jsx(L,{children:`\`${t}\``})]}),rd=({children:e})=>R.jsx(`code`,{dir:`ltr`,children:e}),id=({before:e,parts:t})=>R.jsxs(rd,{children:[e&&R.jsxs(`span`,{children:[O(e),`: `]}),R.jsxs(`span`,{children:[`[`,t.map(O).join(`, `),`]`]})]}),ad=({groups:e})=>R.jsx(rd,{children:e.map((e,t)=>R.jsxs(B.Fragment,{children:[t>0&&` `,R.jsx(`span`,{children:e.includes(` `)?`(${O(e)})`:O(e)})]},t))}),od=({lessonId:t,shown:n,open:r,setups:i})=>{let{notes:a}=o[t].steps.watch;return R.jsx(ss,{children:i.map((t,i)=>R.jsxs(`figure`,{children:[R.jsx(Z,{setup:t,shown:n,open:r,size:3,label:e.cube}),R.jsx(`figcaption`,{children:R.jsx(L,{children:a[i]})})]},t))})},sd=({examples:t,pictures:n})=>{let{title:r,points:i,written:a}=e.blind.pairs;return R.jsxs(W,{"data-group":!0,children:[R.jsx(`h2`,{children:r}),R.jsx(`ul`,{"data-has-points":!0,children:i.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(`h2`,{children:a}),R.jsx(`ul`,{"data-has-examples":!0,children:t.map(({letters:[e,t],groups:n,...r})=>R.jsxs(`li`,{children:[R.jsx(`span`,{dir:`ltr`,children:R.jsx(L,{children:`{${e}} {${t}}`})}),R.jsx(id,{...r}),R.jsx(ad,{groups:n})]},e+t))}),R.jsx(`p`,{children:R.jsx(L,{children:e.openSide})}),R.jsx(od,{...n})]})},cd=({section:t,title:n})=>{let{start:r,repair:i,pairs:a}=t,{blind:o}=e;return R.jsxs(W,{"data-group":!0,"data-is-pairs":`true`,children:[R.jsx(`h2`,{children:n}),R.jsxs(`p`,{children:[R.jsx(L,{children:o.pairs.start(r)}),` `,R.jsx(L,{children:o.pairs.table})]}),R.jsx(os,{children:a.map(({letters:e,...t},n)=>{let r=e[0]!==a[n-1]?.letters[0];return R.jsxs(B.Fragment,{children:[r&&R.jsx(`li`,{"data-group-head":`true`,dir:`ltr`,children:e[0]}),R.jsxs(`li`,{dir:`ltr`,children:[R.jsx(`b`,{children:e}),` `,R.jsx(id,{...t})]})]},e)})}),i&&R.jsx(nd,{title:o.repair,moves:i})]})},ld=({section:t,title:n})=>{let{kind:r,start:i,spot:a,swap:o,repair:s,letters:c,own:l,trades:u}=t,{blind:d}=e;return R.jsxs(W,{"data-group":!0,children:[R.jsx(`h2`,{children:n}),R.jsxs(`header`,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:d.places(i,a)}),d.notes[r]&&R.jsxs(R.Fragment,{children:[` `,R.jsx(L,{children:d.notes[r]})]})]}),R.jsx(nd,{title:d.swap,moves:o})]}),R.jsx(`ul`,{"data-columns":t.numColumns,children:c.map(({letter:e,moves:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),t?R.jsx(rd,{children:O(t)}):R.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&R.jsxs(R.Fragment,{children:[R.jsxs(`p`,{children:[R.jsx(L,{children:d.own}),` `,d.trade,u.map(([e,t])=>R.jsx(cs,{children:R.jsx(L,{children:`{${e}} ⇄ {${t}}`})},e))]}),R.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>R.jsxs(`li`,{children:[R.jsx(L,{children:`{${e}}`}),R.jsx(ad,{groups:t})]},e))})]}),s&&R.jsx(nd,{title:d.repair,moves:s})]})},ud=e=>{let t=e.pages.flatMap(({sections:e=[]})=>e);return{buffers:t.filter(({start:e})=>e).map(({start:e,name:t})=>({letter:e,kind:t})),swaps:t.filter(({spot:e})=>e).map(({spot:e,name:t})=>({letter:e,kind:t}))}},dd=({shown:t,page:n,index:r})=>{let{letterKind:i,plan:a,pairsOf:o,examples:s,pictures:c}=t,{kinds:l}=I(i===`mini`?`both`:i),u=on(t),d=!o||u.length>0,f=o?cd:ld,{buffers:p,swaps:m}=ud(t);return R.jsxs(R.Fragment,{children:[r===0&&R.jsxs(R.Fragment,{children:[R.jsx(td,{letterKind:i,plan:a,buffers:p,swaps:m}),d&&R.jsxs(V,{children:[R.jsx(H,{children:e.notationKey}),R.jsxs(ns,{children:[!o&&R.jsx(`li`,{children:R.jsx(L,{children:e.blind.table})}),u.map(t=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${t}\` ${e.otherLetters[t]}`})},t))]})]}),o&&R.jsx(sd,{examples:s,pictures:c})]}),n.sections.map(e=>R.jsx(f,{section:e,title:l[e.name]},e.name))]})},ef=st.filter(e=>`UFRLHJ`.includes(e)),tf=f.filter(e=>e.includes(`R`)),nf=()=>{let{letters:t,moves:n}=e.megaminx;return R.jsxs(U,{children:[R.jsx(y,{setup:``,shown:f,look:`front`,letters:ef}),R.jsx(`ul`,{children:Object.entries(t).map(([e,t])=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${t}`})},e))}),[`side`,`back`].map(e=>R.jsxs(`figure`,{children:[R.jsx(y,{setup:``,shown:tf,look:`side`,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:n[e]})})]},e)),R.jsxs(`figure`,{children:[R.jsx(y,{setup:`R2'`,shown:tf,look:`side`,turn:`side`}),R.jsx(`figcaption`,{children:R.jsx(L,{children:n.twice})})]})]})},rf=[{version:2,size:25,dataBytes:34,ecBytes:10,align:[6,18]},{version:3,size:29,dataBytes:55,ecBytes:15,align:[6,22]},{version:4,size:33,dataBytes:80,ecBytes:20,align:[6,26]}],Q=new Uint8Array(512),af=new Uint8Array(256);for(let e=0,t=1;e<255;e++)Q[e]=t,Q[e+255]=t,af[t]=e,t=t<<1^(t&128?285:0);var of=(e,t)=>e&&t?Q[af[e]+af[t]]:0,sf=e=>{let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=Q[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=of(t[n],r);t=e}return t},cf=(e,t)=>{let n=sf(t),r=new Uint8Array(t);for(let i of e){let e=i^r[0];if(r.copyWithin(0,1),r[t-1]=0,e)for(let i=0;i<t;i++)r[i]^=of(n[i+1],e)}return r},lf=(e,t)=>{let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,8);for(let t of e)r(t,8);let i=t*8;for(r(0,Math.min(4,i-n.length));n.length%8!=0;)n.push(0);let a=[];for(let e=0;e<n.length;e+=8){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e+r];a.push(t)}for(let e=0;a.length<t;e++)a.push(e%2==0?236:17);return a},uf=e=>{let t=8|e,n=t<<10;for(let e=14;e>=10;e--)n>>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522},df=[(e,t)=>(e+t)%2==0,e=>e%2==0,(e,t)=>t%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/2)+Math.floor(t/3))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0],ep=(e,t,n)=>{let r=e=>n>>>e&1;[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]].forEach(([t,n],i)=>{e[t][n]=r(14-i)});for(let n=0;n<7;n++)e[t-1-n][8]=r(14-n);for(let n=0;n<8;n++)e[8][t-8+n]=r(7-n)},tp=(e,t)=>{let n=0;for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[r][a]===e[r][a-1]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t;r++){let i=1;for(let a=1;a<t;a++)e[a][r]===e[a-1][r]?i++:(i>=5&&(n+=i-2),i=1);i>=5&&(n+=i-2)}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];t===e[r][i+1]&&t===e[r+1][i]&&t===e[r+1][i+1]&&(n+=3)}return n},np=e=>{let t=new TextEncoder().encode(e),n=rf.find(({dataBytes:e})=>t.length+2<=e);if(!n)throw Error(`QR payload too long: ${t.length} bytes`);let{version:r,size:i,dataBytes:a,ecBytes:o,align:s}=n,c=lf(t,a),l=[...c,...cf(c,o)],u=Array.from({length:i},()=>new Uint8Array(i)),d=Array.from({length:i},()=>new Uint8Array(i)),f=(e,t,n)=>{e<0||t<0||e>=i||t>=i||(u[e][t]=n,d[e][t]=1)},p=(e,t)=>{for(let n=-1;n<=7;n++)for(let r=-1;r<=7;r++){let i=n>=0&&n<=6&&r>=0&&r<=6&&(n===0||n===6||r===0||r===6||n>=2&&n<=4&&r>=2&&r<=4);f(e+n,t+r,+!!i)}};p(0,0),p(0,i-7),p(i-7,0);for(let e of s)for(let t of s)if(!d[e][t])for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=Math.max(Math.abs(n),Math.abs(r));f(e+n,t+r,i===1?0:1)}for(let e=8;e<i-8;e++)f(6,e,+(e%2==0)),f(e,6,+(e%2==0));f(4*r+9,8,1);for(let e=0;e<9;e++)d[8][e]=1,d[e][8]=1;for(let e=0;e<8;e++)d[8][i-1-e]=1,d[i-1-e][8]=1;let m=0,h=!0;for(let e=i-1;e>0;e-=2){e===6&&e--;for(let t=0;t<i;t++){let n=h?i-1-t:t;for(let t of[0,-1]){let r=e+t;if(d[n][r])continue;let i=(l[m>>>3]??0)>>>7-(m&7)&1;u[n][r]=i,m++}}h=!h}let g=null,_=1/0;for(let e=0;e<df.length;e++){let t=u.map(e=>e.slice()),n=df[e];for(let e=0;e<i;e++)for(let r=0;r<i;r++)!d[e][r]&&n(e,r)&&(t[e][r]^=1);ep(t,i,uf(e));let r=tp(t,i);r<_&&(_=r,g=t)}return{size:i,matrix:g}},rp=e=>{let{size:t,matrix:n}=np(e),r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++)n[e][i]&&r.push(`M${i},${e}h1v1h-1z`);return{size:t,path:r.join(``),matrix:n}},{top:ip,bottom:ap}=er,op={top:{layers:`U`,hasTurn:!0},bottom:{layers:`D`,hasTurn:!0},slash:{shown:[...new Set(ip.slice(0,6)+ap.slice(0,6))].map(un),isWide:!0}},sp=()=>R.jsxs(U,{children:[R.jsx(A,{setup:``,shown:C,isWide:!0,hasMiddle:!0}),R.jsx(`ul`,{children:e.square1.signs.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),Object.entries(e.square1.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(A,{setup:``,...op[e]}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),cp=lr`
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
`,lp={corners:`stuck`,yellowCross:`tip`,twistCorners:`watchOut`,miniTwist:`watchOut`,bigFlip:`watchOut`},up={rightHand:`R U R' U'`,leftHand:`L' U' L U`,hammer:`R' F R F'`,lift:`R' D' R D`},dp=e=>ln.includes(e)?`blind`:e===`pyraminx`?`pyraminx`:e===`skewb`?`skewb`:e===`square1`?`square1`:e===`megaminx`?`megaminx`:e===4||e===5?`big`:`cube`,em=e=>{let t=e.match(/^(\d+)\.\s+(.+)$/);return t?{number:t[1],text:t[2]}:{text:e}},tm=({children:e})=>R.jsx(L,{children:`\`${e}\``}),nm=({moves:e,name:t})=>R.jsxs(es,{children:[R.jsx(tm,{children:e}),t&&R.jsx(`small`,{children:x.algorithms[t]})]}),rm=({triggers:t})=>{if(t.length===0)return null;let n=t=>t===`hammer`?e.triggers.hammer:x.algorithms[t];return R.jsxs(oo,{children:[R.jsx(`strong`,{children:e.triggers.label}),t.map(e=>R.jsxs(`span`,{children:[R.jsx(tm,{children:up[e]}),R.jsx(`span`,{children:n(e)})]},e))]})},im=({sheetCase:e,...t})=>{let{setup:n,shown:r,lit:i,layers:a,hasMiddle:o}=e,s=B.useMemo(()=>tn(n),[n]);return R.jsx(A,{pieces:s,shown:r,layers:a,hasMiddle:o,lit:s.filter(({name:e})=>i?.includes(e)).map(({id:e})=>e),...t})},am=({stage:t,sheetCase:n,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u,hasWays:d,way:f}=n,{look:p}=n,{size:m}=t,g=B.useMemo(()=>t.isFlat&&ct(h(i),t.figureId),[t,i]);return R.jsxs(`figure`,{"data-flat":t.isFlat,children:[g&&R.jsx(dr,{figure:g,kept:nn(g)}),m===`pyraminx`&&R.jsx(M,{setup:i,shown:a,hasWays:d,label:e.pyramid.picture}),m===`skewb`&&R.jsx(j,{setup:i,shown:a,way:f,label:e.skewb.picture}),m===`square1`&&R.jsx(im,{sheetCase:n,isWide:!0,label:e.square1.picture}),m===`megaminx`&&R.jsx(y,{setup:i,shown:a,look:p,label:e.megaminx.picture}),!g&&!sn(m)&&R.jsx(Z,{setup:i,shown:a,isLeft:l,open:u,size:m,label:e.cube}),R.jsxs(`figcaption`,{children:[r,s&&R.jsxs(R.Fragment,{children:[` `,R.jsx(`b`,{children:x.algorithms[s]})]}),c&&R.jsxs(R.Fragment,{children:[` `,R.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&R.jsx(`div`,{children:R.jsx(tm,{children:o})})]})]})},om=({goal:t,size:n})=>{let r=t.isBelow?e.goalBelow:e.goal,i=t.isBelow?e.goalBelowTag:e.goalTag;return R.jsxs(so,{children:[n===`pyraminx`?R.jsx(M,{setup:t.setup,shown:t.shown,view:t.isBelow?`below`:`above`,label:r}):n===`skewb`?R.jsx(j,{setup:t.setup,shown:t.shown,label:r}):n===`square1`?R.jsx(im,{sheetCase:t,hasCut:!1,label:r}):n===`megaminx`?R.jsx(y,{setup:t.setup,shown:t.shown,look:t.look,label:r}):R.jsx(Z,{setup:t.setup,shown:t.shown,isLeft:t.isLeft,size:n,label:r}),R.jsxs(`figcaption`,{children:[`✓ `,i]})]})},sm=({stageId:t})=>{let n=lp[t],r=e.stageCallouts[t];return!n||!r?null:R.jsxs(lo,{"data-kind":n,children:[R.jsx(`strong`,{children:e.callouts[n]}),R.jsx(L,{children:r})]})},cm=({stage:t,title:n})=>{let{cases:r,points:i}=e.stages[t.id],{number:a,text:o}=em(n),s=[t,...t.cases.filter(({name:e})=>e)].filter(({moves:e})=>e),c=t.id===`bigRest`&&t.cases.length===0;return R.jsxs(`section`,{"data-layout":t.layout,children:[R.jsx(om,{goal:t.goal,size:t.size}),R.jsxs(`div`,{children:[R.jsxs(co,{"aria-label":a?n:void 0,children:[a&&R.jsx(`span`,{"aria-hidden":`true`,dir:`ltr`,children:a}),o]}),s.map(({moves:e,name:t})=>R.jsx(nm,{moves:e,name:t},e)),R.jsx(`ul`,{children:i.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))}),R.jsx(sm,{stageId:t.id})]}),c?R.jsxs(uo,{children:[R.jsx(`h3`,{children:e.cards.bigParityTitle}),R.jsx(`ul`,{children:e.cards.bigParityItems.map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})]}):R.jsx(ts,{"data-is-square":t.cases.length===4,children:t.cases.map(e=>R.jsx(am,{stage:t,sheetCase:e,text:r[e.id]},e.id))})]})},lm=[`U`,`D`,`F`,`B`,`R`,`L`],um=[`U`,`F`,`R`],dm=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],eh=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:um,th=({size:t})=>R.jsxs(U,{children:[R.jsx(Z,{setup:``,shown:eh(t),size:t,hasLetters:!0}),R.jsx(`ul`,{children:lm.map(t=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${t}\` ${e.letters[t]}`})},t))}),Object.entries(e.moves).map(([e,n])=>R.jsxs(`figure`,{children:[R.jsx(Z,{setup:``,shown:dm,size:t,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:n})})]},e))]}),nh=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],rh=[`tDRF`],ih=()=>R.jsxs(U,{children:[R.jsx(M,{setup:``,shown:g,view:`front`,hasLetters:!0}),R.jsx(`ul`,{children:Object.keys(v).map(t=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${t}\` ${e.letters[t]}`})},t))}),Object.entries(e.pyramid.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(M,{setup:``,shown:e===`tip`?rh:nh,view:`front`,turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),ah=[`R`,`DRB`,`URB`,`DRF`],oh={corner:ah,back:ah,wheel:D},sh=()=>R.jsxs(U,{children:[R.jsx(j,{setup:``,shown:D,hasLetters:!0}),R.jsx(`ul`,{children:Object.entries(e.skewb.letters).map(([e,t])=>R.jsx(`li`,{children:R.jsx(L,{children:`\`${e}\` ${t}`})},e))}),Object.entries(e.skewb.moves).map(([e,t])=>R.jsxs(`figure`,{children:[R.jsx(j,{setup:``,shown:oh[e],turn:e}),R.jsx(`figcaption`,{children:R.jsx(L,{children:t})})]},e))]}),ch={[t]:ih,[sr]:sh,[rn]:sp,[nt]:nf},lh=({shown:t})=>{let{letters:n,moves:r,otherLetters:i,pyramid:a,skewb:o,square1:s}=e,{megaminx:c}=e,l={pyraminx:{sides:Object.keys(v),letters:n,moves:a.moves},skewb:{sides:Object.keys(o.allLetters),letters:o.allLetters,moves:o.allMoves},square1:{sides:[],moves:[...Object.values(s.moves),...s.signs]},megaminx:{sides:Object.keys(c.letters),letters:c.letters,moves:c.moves}}[t.puzzle]??{sides:lm,letters:n,moves:r};return R.jsx(ns,{children:[...l.sides.map(e=>`\`${e}\` ${l.letters[e]}`),...Object.values(l.moves),...ue(t).map(e=>`\`${e}\` ${i[e]}`)].map(e=>R.jsx(`li`,{children:R.jsx(L,{children:e})},e))})},uh=({texts:t,showRimSwatch:n})=>R.jsxs(io,{children:[t.map(e=>R.jsx(`p`,{children:R.jsx(L,{children:e})},e)),n&&R.jsx(ao,{children:e.cards.sq1RimNote})]}),dh=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),eg=({puzzle:e,size:t})=>{let n=ch[e]??th;return R.jsx(n,{size:t})},tg=({shown:t,page:n,index:r,triggers:i})=>{let a=r===0&&!t.isList&&!t.letters,s=r===0&&t.letters;return R.jsxs(R.Fragment,{children:[a&&R.jsxs(V,{children:[R.jsx(H,{children:e.notationKey}),R.jsx(eg,{puzzle:t.puzzle,size:n.stages[0].size}),R.jsx(rm,{triggers:i})]}),R.jsx(uh,{texts:[...e.legends[n.id],...dh(n)?[e.openSide]:[]],showRimSwatch:n.id===`square1Colours`}),s&&R.jsxs(V,{children:[R.jsx(H,{children:e.notationKey}),R.jsx(lh,{shown:t}),R.jsx(rm,{triggers:i})]}),n.stages.map(e=>R.jsx(cm,{stage:e,title:t.isList?ei(e.id):o[e.id].title},e.id))]})},ng=(t,n)=>t===`pyraFast`&&n===`pyraEdges`?{title:e.cards.pyraGuideTitle,items:e.cards.pyraGuideItems}:t===`lastPieces`&&n===`lastCorners`?{title:e.cards.pllGuideTitle,items:e.cards.pllGuideItems}:null,rg=({shown:t,page:n,index:r,triggers:i})=>R.jsxs(R.Fragment,{children:[t.pages.findIndex(({groups:e})=>e)===r&&R.jsxs(R.Fragment,{children:[R.jsx(uh,{texts:e.lists[t.id]}),R.jsxs(V,{children:[R.jsx(H,{children:e.notationKey}),R.jsx(lh,{shown:t}),R.jsx(rm,{triggers:i})]})]}),n.groups.map(e=>R.jsx(ac,{group:e,extraCard:ng(t.id,e.lessonId)},e.lessonId))]}),ig=({shown:t,nextSheet:n})=>{let r=t.pages.flatMap(({stages:e=[]})=>e);return r.length===0||t.isList||t.isDense?null:R.jsxs(ls,{"data-on-paper":!0,children:[R.jsxs(`header`,{children:[R.jsx(`h3`,{children:e.tracker.title}),n&&R.jsxs(`small`,{children:[e.tracker.nextPrefix,` `,R.jsx(`b`,{children:$(n)})]})]}),R.jsx(`ul`,{children:r.map(e=>R.jsx(`li`,{children:o[e.id].title},e.id))}),R.jsxs(`footer`,{children:[R.jsxs(`span`,{children:[e.tracker.firstSolve,R.jsx(us,{})]}),R.jsxs(`span`,{children:[e.tracker.bestTime,R.jsx(us,{})]})]})]})},ag=({shown:t,showQr:n})=>{let r=nr(t.puzzle),i=B.useMemo(()=>n?rp(r):null,[n,r]);return R.jsxs(ds,{children:[R.jsxs(`div`,{children:[R.jsx(`strong`,{children:ut.name}),R.jsx(`span`,{children:$(t)}),R.jsx(`span`,{dir:`ltr`,children:r.replace(/^https?:\/\//,``)})]}),i&&R.jsxs(ec,{children:[R.jsx(`span`,{children:e.footer.scan}),R.jsx(`svg`,{viewBox:`0 0 ${i.size} ${i.size}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:R.jsx(`path`,{d:i.path,fill:`#141e2e`})})]})]})},og=14,sg=6,cg=({groups:e})=>e.flatMap(({cases:e})=>e).length,lg=({pages:e})=>e.flatMap(({groups:e=[]})=>e).flatMap(({cases:e})=>e).length,$=({puzzle:e,level:t,letterKind:n})=>n?ut.blindPuzzle(ce(e)):x.levels[t],ug=({id:t,level:n,name:r,letterKind:i,pairsOf:a})=>a?`${r} – ${I(i).kinds[a]}`:e.blind.names[t]??r??ar(n),dg=({shown:t,page:n,index:r,triggers:i,inkSaver:a,nextSheet:o})=>{let{isList:s,isDense:c,isRoomy:l,letterKind:u,pages:d}=t,f=!!n.groups,p=f||n.sections?.some(({pairs:e})=>e),m=r===d.length-1,h=f?lg(t):0,g=r===0?`h1`:`p`;return R.jsxs(la,{"data-accent":dp(t.puzzle),"data-ink-saver":a||void 0,"data-is-roomy":f&&(l||cg(n)<=og),"data-has-few":f&&cg(n)<=sg,"data-is-dense":c||s&&!f,children:[R.jsxs(ua,{children:[R.jsxs(da,{children:[R.jsx(`span`,{children:R.jsx(re,{puzzle:t.puzzle})}),R.jsxs(`div`,{children:[R.jsx(g,{children:$(t)}),R.jsxs(eo,{children:[R.jsx(T,{children:R.jsx(`bdi`,{children:ug(t)})}),e.blind.credits[t.id]&&R.jsx(`span`,{children:e.blind.credits[t.id]}),n.stages&&R.jsx(`span`,{children:e.pages[n.id]}),p&&R.jsx(`span`,{"data-on-paper":!0,children:e.tick})]})]})]}),R.jsxs(to,{children:[h>0&&r===d.findIndex(({groups:e})=>e)&&R.jsx(ro,{"data-on-paper":!0,children:e.tracker.mastered(h)}),R.jsxs(no,{dir:`ltr`,children:[r+1,` / `,d.length]})]})]}),f&&R.jsx(rg,{shown:t,page:n,index:r,triggers:i}),n.stages&&R.jsx(tg,{shown:t,page:n,index:r,triggers:i}),u&&R.jsx(dd,{shown:t,page:n,index:r}),m&&R.jsx(ig,{shown:t,nextSheet:o}),R.jsx(ag,{shown:t,showQr:m})]})},e_=({sheets:t,shown:n,onChoose:r})=>R.jsx(ur,{id:`sheet`,select:!0,size:`small`,label:e.choose,value:n.id,onChange:e=>r(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:t.map(e=>R.jsxs(`option`,{value:e.id,children:[$(e),` (`,ug(e),`)`]},e.id))}),t_=e=>{B.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},n_=({puzzle:n,onBack:r})=>{let i=tt(n),[a,o]=B.useState(!1),[s,l]=B.useState(!1),[u,d]=B.useState(()=>{let{isCoach:e,session:t}=ne(),n=e?cr.find(({id:e})=>e===t)?.rounds[0].show[0].lesson:et.find(({key:e})=>e===it().lastStep)?.lesson,r=i.find(({id:e})=>c().endsWith(`/${e}`));return r?r.id:(i.find(({level:e,levels:t=[e]})=>t.includes(n?.level))??i[0]).id});B.useEffect(()=>se(n,`sheet${n}`,u),[n,u]);let f=i.findIndex(({id:e})=>e===u),p=i[f],h=i[f+1],g=B.useMemo(()=>dt(p),[p]);return t_(p.letterKind?`${$(p)} (${ug(p)})`:$(p)),R.jsx(ri,{value:n===t,children:R.jsxs(oa,{children:[R.jsx(k,{styles:cp}),R.jsx(ai,{title:e.open,onBack:r}),R.jsxs(sa,{"aria-label":e.open,children:[i.length>1&&R.jsx(e_,{sheets:i,shown:p,onChoose:d}),R.jsxs(ca,{children:[R.jsx(ra,{icon:R.jsx(oi,{}),label:e.options.bwSymbols,variant:a?`filled`:`outlined`,color:a?`primary`:`default`,onClick:()=>o(e=>!e),"aria-pressed":a}),R.jsx(ra,{icon:R.jsx(si,{}),label:e.options.inkSaver,variant:s?`filled`:`outlined`,color:s?`primary`:`default`,onClick:()=>l(e=>!e),"aria-pressed":s})]}),R.jsx(ir,{variant:`contained`,startIcon:R.jsx(ci,{}),sx:{minHeight:48},onClick:()=>window.print(),children:e.print})]}),R.jsx(m,{value:a,children:R.jsx(`main`,{"data-theme":`light`,"data-signs":a?`true`:void 0,children:p.pages.map((e,t)=>R.jsx(dg,{shown:p,page:e,index:t,triggers:g,inkSaver:s,nextSheet:h},`${u} ${e.id}`))})})]})})};export{n_ as default};