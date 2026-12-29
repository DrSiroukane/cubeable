import{Bu as e,Cu as t,El as n,Ii as r,Ji as i,Ol as a,Ru as o,nt as s,uu as c,wu as l}from"./index-tGzTaMhU.js";var u=t(),d=c(u.jsx(`path`,{d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`}),`ArrowBack`),f=c(u.jsx(`path`,{d:`M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z`}),`Fullscreen`),p=c(u.jsx(`path`,{d:`M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z`}),`FullscreenExit`),m=e(o(),1),h=l.button`
  color: var(--text);
  opacity: 0.78;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  transition:
    background-color var(--transition-fast),
    opacity var(--transition-fast);

  &:hover {
    opacity: 1;
    background: var(--soft);
  }

  &:focus-visible {
    opacity: 1;
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`,g=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},_=()=>{let[e,t]=m.useState(!1);return m.useEffect(()=>{let e=()=>{t(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),u.jsx(h,{type:`button`,onClick:g,title:e?i.exitFullscreen:i.enterFullscreen,"aria-label":e?i.exitFullscreen:i.enterFullscreen,children:e?u.jsx(p,{}):u.jsx(f,{})})},v=({title:e,onBack:t,actions:i,children:o})=>u.jsxs(s,{children:[u.jsx(a,{color:`inherit`,size:`large`,"aria-label":r.backToMenu,onClick:t,children:u.jsx(d,{sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})}),u.jsxs(`div`,{children:[e&&u.jsx(n,{variant:`h6`,component:`h1`,noWrap:!0,children:e}),!e&&o]}),e&&o,i,u.jsx(_,{})]});export{g as n,v as t};