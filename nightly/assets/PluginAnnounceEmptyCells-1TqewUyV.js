import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-BHwQ8JpV.js";import{d as n,r}from"./AnalyticalTableHooks.stories-B4n4v3Nu.js";import{U as i,W as a,_ as o,d as s,r as c}from"./blocks-BwdRt_Vv.js";import{t as l,u,v as d,y as f}from"./components-CrW691ch.js";function p(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{title:`Data Display / AnalyticalTable / Plugin Hooks / useAnnounceEmptyCells`}),`
`,(0,h.jsx)(t.h1,{id:`analyticaltable-plugin-useannounceemptycells`,children:`AnalyticalTable Plugin: useAnnounceEmptyCells`}),`
`,(0,h.jsx)(d,{moduleName:`useAnnounceEmptyCells`,packageName:`@ui5/webcomponents-react/AnalyticalTableHooks`}),`
`,(0,h.jsxs)(t.p,{children:[`The `,(0,h.jsx)(t.code,{children:`useAnnounceEmptyCells`}),` plugin hook adds screen reader announcements for empty cells.`]}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.strong,{children:`Note:`}),` Some screen readers (depending on their configuration) automatically detect empty cells, potentially resulting in duplicate announcements of empty cells.`]}),`
`,(0,h.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,h.jsx)(c,{sourceState:`none`,of:r}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-jsx`,children:`const tableHooks = [useAnnounceEmptyCells] // this array should be memoized

<AnalyticalTable
  data={data}
  columns={columns}
  visibleRows={5}
  tableHooks={tableHooks}
/>
`})}),`
`,(0,h.jsx)(t.p,{children:(0,h.jsx)(t.strong,{children:`First data entry with empty values or undefined fields:`})}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-js`,children:`{
  age: undefined,
  friend: {
    name: '',
    age: 0
  },
  status: 'Error'
}
`})}),`
`,(0,h.jsx)(u,{})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),i(),f(),o(),l(),n()})))()}g();export{m as default};