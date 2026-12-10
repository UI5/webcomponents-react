import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,r as n,xp as r}from"./iframe-CE5CTs8l.js";import{a as i,c as a,d as o,f as s,i as c,l,m as u,n as d,o as f,p,r as m,s as h,t as g,u as _}from"./ViewSettingsDialog.stories-DkcrE8vS.js";import{U as v,W as y,_ as b,d as x,n as S,o as C,r as w,u as T}from"./blocks-Cmoj3WE2.js";import{b as E,f as D,t as O,u as k}from"./components-CjQ5dCiK.js";import{n as A,t as j}from"./SubcomponentsSection-esobHq9N.js";function M(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...y(),...e.components};return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(x,{of:d}),`
`,(0,P.jsx)(D,{of:d,since:`0.20.0`}),`
`,(0,P.jsx)(`br`,{}),`
`,(0,P.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,P.jsx)(w,{of:g}),`
`,(0,P.jsx)(t.h2,{id:`with-custom-tabs`,children:`With Custom Tabs`}),`
`,(0,P.jsx)(w,{of:m}),`
`,(0,P.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,P.jsx)(E,{of:g}),`
`,(0,P.jsx)(t.h2,{id:`opening-viewsettingsdialog`,children:`Opening ViewSettingsDialog`}),`
`,(0,P.jsxs)(t.p,{children:[`You can open and close the `,(0,P.jsx)(t.code,{children:`ViewSettingsDialog`}),` component in a declarative way using the `,(0,P.jsx)(t.code,{children:`open`}),` prop.`]}),`
`,(0,P.jsx)(t.pre,{children:(0,P.jsx)(t.code,{className:`language-jsx`,children:`const ViewSettingsDialogComponent = () => {
  const [showVSD, setShowVSD] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setShowVSD(true);
        }}
      >
        Open ViewSettingsDialog
      </Button>
      <ViewSettingsDialog
        open={showVSD}
        onClose={() => {
          setShowVSD(false);
        }}
        sortItems={
          <>
            <SortItem text="Name" />
            <SortItem text="Position" />
            <SortItem text="Company" />
            <SortItem text="Department" />
          </>
        }
      />
    </>
  );
};
`})}),`
`,(0,P.jsx)(T,{children:j}),`
`,(0,P.jsx)(t.h2,{id:`sortitem`,children:`SortItem`}),`
`,(0,P.jsx)(C,{of:h}),`
`,(0,P.jsx)(S,{exclude:n,of:h}),`
`,(0,P.jsx)(t.h2,{id:`filteritem`,children:`FilterItem`}),`
`,(0,P.jsx)(C,{of:p}),`
`,(0,P.jsx)(S,{exclude:n,of:p}),`
`,(0,P.jsx)(t.h2,{id:`filteritemoption`,children:`FilterItemOption`}),`
`,(0,P.jsx)(C,{of:o}),`
`,(0,P.jsx)(S,{exclude:n,of:o}),`
`,(0,P.jsx)(t.h2,{id:`groupitem`,children:`GroupItem`}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.strong,{children:`Since v2.15.0`})}),`
`,(0,P.jsx)(C,{of:l}),`
`,(0,P.jsx)(S,{exclude:n,of:l}),`
`,(0,P.jsx)(t.h2,{id:`viewsettingsdialogcustomtab`,children:`ViewSettingsDialogCustomTab`}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.strong,{children:`Since v2.22.0`})}),`
`,(0,P.jsx)(C,{of:i}),`
`,(0,P.jsx)(S,{exclude:n,of:i}),`
`,(0,P.jsx)(k,{})]})}function N(e={}){let{wrapper:t}={...y(),...e.components};return t?(0,P.jsx)(t,{...e,children:(0,P.jsx)(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=r(),v(),O(),A(),b(),u(),s(),a(),_(),f(),c(),t()})))()}F();export{N as default};