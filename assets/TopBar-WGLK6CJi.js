import{Ei as e,G as t,Ur as n,Ys as r,Zs as i,ba as a,jr as o,sa as s,wi as c,xa as l}from"./index-Bcf0EO7B.js";var u=a(),d=s(u.jsx(`path`,{d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`}),`ArrowBack`),f=s(u.jsx(`path`,{d:`M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z`}),`Fullscreen`),p=s(u.jsx(`path`,{d:`M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z`}),`FullscreenExit`),m=i(r(),1),h=l.button`
  color: var(--text);
  opacity: 0.5;
  cursor: pointer;
  display: flex;
  padding: 0.75rem;
  border: none;
  background: none;

  &:hover {
    opacity: 1;
    transform: scale(1.2);
  }
`,g=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},_=()=>{let[e,t]=m.useState(!1);return m.useEffect(()=>{let e=()=>{t(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),u.jsx(h,{type:`button`,onClick:g,"aria-label":e?n.exitFullscreen:n.enterFullscreen,children:e?u.jsx(p,{}):u.jsx(f,{})})},v=({title:n,onBack:r,actions:i,children:a})=>u.jsxs(t,{children:[u.jsx(e,{color:`inherit`,size:`large`,"aria-label":o.backToMenu,onClick:r,children:u.jsx(d,{sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})}),u.jsxs(`div`,{children:[n&&u.jsx(c,{variant:`h6`,component:`h1`,noWrap:!0,children:n}),!n&&a]}),n&&a,i,u.jsx(_,{})]});export{g as n,v as t};