import{j as r}from"./data-BJBhI2fU.js";import{c as m,q as i,e as j}from"./index-B2lx0xFH.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=m("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=m("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=m("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);function k({columns:n,rows:s,rowKey:x,loading:c,fetching:o,sort:a,onSortChange:d,onRowClick:l,empty:y,caption:u,skeletonRows:b=8}){const f=e=>{d&&((a==null?void 0:a.sortBy)!==e?d({sortBy:e,sortDir:"asc"}):a.sortDir==="asc"?d({sortBy:e,sortDir:"desc"}):d({sortBy:void 0,sortDir:void 0}))},h=e=>e==="right"?"text-right":e==="center"?"text-center":"text-left";return r.jsxs("div",{className:"scrollbar-thin relative w-full overflow-x-auto",children:[r.jsxs("table",{className:i("w-full min-w-[720px] border-collapse text-sm transition-opacity",o&&!c&&"opacity-60"),children:[r.jsx("caption",{className:"sr-only",children:u}),r.jsx("thead",{children:r.jsx("tr",{className:"border-b border-border bg-surface-muted/50",children:n.map(e=>{const t=e.sortKey&&(a==null?void 0:a.sortBy)===e.sortKey,p=t?(a==null?void 0:a.sortDir)==="asc"?"ascending":"descending":e.sortKey?"none":void 0;return r.jsx("th",{scope:"col","aria-sort":p,className:i("whitespace-nowrap px-4 py-3 text-xs font-medium uppercase tracking-wide text-fg-muted",h(e.align),e.headerClassName),children:e.sortKey?r.jsxs("button",{type:"button",onClick:()=>f(e.sortKey),className:i("inline-flex items-center gap-1 rounded uppercase hover:text-fg",t&&"text-fg"),children:[e.header,t?(a==null?void 0:a.sortDir)==="asc"?r.jsx(v,{className:"h-3.5 w-3.5","aria-hidden":!0}):r.jsx(g,{className:"h-3.5 w-3.5","aria-hidden":!0}):r.jsx(N,{className:"h-3.5 w-3.5 opacity-40","aria-hidden":!0})]}):e.header},e.id)})})}),r.jsx("tbody",{children:c?Array.from({length:b}).map((e,t)=>r.jsx("tr",{className:"border-b border-border last:border-0",children:n.map(p=>r.jsx("td",{className:"px-4 py-3.5",children:r.jsx(j,{className:"h-4 w-full max-w-[140px]"})},p.id))},t)):s==null?void 0:s.map(e=>r.jsx("tr",{onClick:l?()=>l(e):void 0,className:i("border-b border-border transition-colors last:border-0",l&&"cursor-pointer hover:bg-surface-muted/60"),children:n.map(t=>r.jsx("td",{className:i("px-4 py-3 align-middle text-fg",h(t.align),t.className),children:t.cell(e)},t.id))},x(e)))})]}),!c&&s&&s.length===0&&y]})}export{k as D};
