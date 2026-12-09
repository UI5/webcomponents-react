import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-DMQgZr3A.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c}from"./SplitterLayout.stories-H8hHThyX.js";import{U as l,W as u,_ as d,d as f,o as p,r as m,u as h}from"./blocks-Coy4zvuN.js";import{S as g,b as _,f as v,t as y,u as b}from"./components-phynGwvQ.js";import{n as x,t as S}from"./SubcomponentsSection-esobHq9N.js";function C(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...u(),...e.components};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(f,{of:r}),`
`,(0,T.jsx)(v,{of:r,subComponents:[`SplitterElement`]}),`
`,(0,T.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,T.jsx)(m,{of:c}),`
`,(0,T.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,T.jsx)(_,{of:c}),`
`,(0,T.jsx)(t.h3,{id:`splitterlayoutoptions`,children:`SplitterLayoutOptions`}),`
`,(0,T.jsxs)(t.table,{children:[(0,T.jsx)(t.thead,{children:(0,T.jsxs)(t.tr,{children:[(0,T.jsx)(t.th,{children:`Property`}),(0,T.jsx)(t.th,{children:`Type`}),(0,T.jsx)(t.th,{children:`Description`})]})}),(0,T.jsxs)(t.tbody,{children:[(0,T.jsxs)(t.tr,{children:[(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`resetOnSizeChange`})}),(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`boolean`})}),(0,T.jsxs)(t.td,{children:[`Defines whether the `,(0,T.jsx)(t.code,{children:`SplitterLayout`}),` should be reset when its size changes depending on the orientation.`]})]}),(0,T.jsxs)(t.tr,{children:[(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`resetOnChildrenChange`})}),(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`boolean`})}),(0,T.jsxs)(t.td,{children:[`Defines whether the `,(0,T.jsx)(t.code,{children:`SplitterLayout`}),` should be reset when its `,(0,T.jsx)(t.code,{children:`children`}),` change.`]})]}),(0,T.jsxs)(t.tr,{children:[(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`resetOnCustomDepsChange`})}),(0,T.jsx)(t.td,{children:(0,T.jsx)(t.code,{children:`React.DependencyList`})}),(0,T.jsxs)(t.td,{children:[`Defines a list of dependencies that trigger a reset of the `,(0,T.jsx)(t.code,{children:`SplitterLayout`}),` when they are changed.`]})]})]})]}),`
`,(0,T.jsx)(t.h2,{id:`splitterlayout-with-non-resizable-areas--areas-with-min-width`,children:`SplitterLayout with non-resizable areas & areas with min-width`}),`
`,(0,T.jsx)(m,{of:i,sourceState:`none`}),`
`,(0,T.jsxs)(`details`,{children:[(0,T.jsx)(`summary`,{children:`Show Code`}),(0,T.jsx)(t.pre,{children:(0,T.jsx)(t.code,{className:`language-tsx`,children:`function SplitterElementContent({ text, background = 'transparent' }) {
  return (
    <FlexBox style={{ height: '100%', width: '100%', background }} alignItems="Center" justifyContent="Center">
      <Text>{text}</Text>
    </FlexBox>
  );
}

function SplitterLayoutComponent(props) {
  return (
    <SplitterLayout {...props}>
      <SplitterElement size="10%">
        <SplitterElementContent text="Content 1 - (size: 10%)" background="cadetblue" />
      </SplitterElement>
      <SplitterElement>
        <SplitterElementContent text="Content 2" background="skyblue" />
      </SplitterElement>
      <SplitterElement minSize={200}>
        <SplitterElementContent text="Content 3 (minSize: 200)" background="lightblue" />
      </SplitterElement>
      <SplitterElement>
        <SplitterElementContent text="Content 4" background="paleturquoise" />
      </SplitterElement>
      <SplitterElement>
        <SplitterElementContent text="Content 5" background="lightskyblue" />
      </SplitterElement>
      <SplitterElement resizable={false} size="150px">
        <SplitterElementContent text="Content 6 (not resizable - size: 150px)" background="powderblue" />
      </SplitterElement>
      <SplitterElement>
        <SplitterElementContent text="Content 7" background="aliceblue" />
      </SplitterElement>
      <SplitterElement>
        <SplitterElementContent text="Content 8" background="lightsteelblue" />
      </SplitterElement>
    </SplitterLayout>
  );
}
`})})]}),`
`,(0,T.jsx)(t.h2,{id:`nested-splitterlayouts`,children:`Nested SplitterLayouts`}),`
`,(0,T.jsx)(m,{of:o}),`
`,(0,T.jsx)(h,{children:S}),`
`,(0,T.jsx)(t.h2,{id:`splitterelement`,children:`SplitterElement`}),`
`,(0,T.jsx)(p,{of:a}),`
`,(0,T.jsx)(g,{metaOf:r,of:a}),`
`,(0,T.jsx)(b,{})]})}function w(e={}){let{wrapper:t}={...u(),...e.components};return t?(0,T.jsx)(t,{...e,children:(0,T.jsx)(C,{...e})}):C(e)}var T;function E(){return(E=e((()=>{T=t(),l(),y(),d(),n(),x(),s()})))()}E();export{w as default};