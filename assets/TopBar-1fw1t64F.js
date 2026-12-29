import{Bl as e,Hi as t,Hl as n,Lu as r,Qu as i,Ru as a,ea as o,ed as s,it as c,wu as l}from"./index-jPcMY6Rc.js";var u=r(),d=l(u.jsx(`path`,{d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`}),`ArrowBack`),f=l(u.jsx(`path`,{d:`M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z`}),`Fullscreen`),p=l(u.jsx(`path`,{d:`M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z`}),`FullscreenExit`),m=s(i(),1),h=a.button`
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
`,g=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},_=()=>{let[e,t]=m.useState(!1);return m.useEffect(()=>{let e=()=>{t(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),u.jsx(h,{type:`button`,onClick:g,title:e?o.exitFullscreen:o.enterFullscreen,"aria-label":e?o.exitFullscreen:o.enterFullscreen,children:e?u.jsx(p,{}):u.jsx(f,{})})},v=({title:r,onBack:i,actions:a,children:o})=>u.jsxs(c,{children:[u.jsx(n,{color:`inherit`,size:`large`,"aria-label":t.backToMenu,onClick:i,children:u.jsx(d,{sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})}),u.jsxs(`div`,{children:[r&&u.jsx(e,{variant:`h6`,component:`h1`,noWrap:!0,children:r}),!r&&o]}),r&&o,a,u.jsx(_,{})]});export{g as n,v as t};