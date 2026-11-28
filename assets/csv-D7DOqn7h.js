import{c as i}from"./index-B2lx0xFH.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=i("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);function a(t){if(t==null)return"";const e=t instanceof Date?t.toISOString():String(t),o=/^[=+\-@\t\r]/.test(e)&&!/^-?\d+(\.\d+)?$/.test(e)?`'${e}`:e;return/[",\n\r]/.test(o)?`"${o.replace(/"/g,'""')}"`:o}function d(t,e){const o=e.map(r=>a(r.header)).join(","),n=t.map(r=>e.map(c=>a(c.value(r))).join(","));return[o,...n].join(`\r
`)}class p extends Error{constructor(){super("There is no data to export for the selected filters."),this.name="EmptyExportError"}}function u(t,e,o){if(e.length===0)throw new p;const n=d(e,o),r=new Blob(["\uFEFF",n],{type:"text/csv;charset=utf-8"}),c=URL.createObjectURL(r),s=document.createElement("a");s.href=c,s.download=t.endsWith(".csv")?t:`${t}.csv`,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(c),0)}function m(t,e,o){const n=c=>c.toISOString().slice(0,10),r=e&&o?`_${n(e)}_to_${n(o)}`:`_${n(new Date)}`;return`commerce-${t}${r}.csv`}export{h as D,p as E,u as d,m as e};
