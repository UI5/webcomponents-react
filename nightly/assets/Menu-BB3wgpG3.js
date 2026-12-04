import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,r as n,xp as r}from"./iframe-LB6c-Rqn.js";import{n as i,t as a}from"./MenuItem-DvAEgxB2.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./Menu.stories-DeLCckeN.js";import{U as f,W as p,_ as m,d as h,o as g,r as _,u as v}from"./blocks-BU_HQJzn.js";import{S as y,b,f as x,t as S,u as C}from"./components-DsCveLTV.js";import{n as w,t as T}from"./SubcomponentsSection-esobHq9N.js";function E(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...p(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{of:c}),`
`,(0,O.jsx)(x,{of:c,since:`0.23.0`}),`
`,(0,O.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,O.jsx)(_,{of:d}),`
`,(0,O.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,O.jsx)(b,{of:d}),`
`,(0,O.jsx)(t.h2,{id:`opening-menus`,children:`Opening Menus`}),`
`,(0,O.jsxs)(t.p,{children:[`You can open and close the `,(0,O.jsx)(t.code,{children:`Menu`}),` component in a declarative way using the `,(0,O.jsx)(t.code,{children:`open`}),` and `,(0,O.jsx)(t.code,{children:`opener`}),` prop.`]}),`
`,(0,O.jsx)(t.pre,{children:(0,O.jsx)(t.code,{className:`language-jsx`,children:`const MyComponentWithMenu = () => {
  const buttonRef = useRef(null);
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  return (
    <>
      <Button
        ref={buttonRef}
        onClick={() => {
          setMenuIsOpen(true);
        }}
      >
        Open Action Sheet
      </Button>
      <Menu
        opener={buttonRef.current}
        open={menuIsOpen}
        onClose={() => {
          setMenuIsOpen(false);
        }}
      />
    </>
  );
};
`})}),`
`,(0,O.jsx)(t.h2,{id:`more-examples`,children:`More examples`}),`
`,(0,O.jsx)(t.h3,{id:`menu-with-submenu`,children:`Menu with Submenu`}),`
`,(0,O.jsx)(_,{of:u}),`
`,(0,O.jsx)(v,{children:T}),`
`,(0,O.jsx)(t.h2,{id:`menuitem`,children:`MenuItem`}),`
`,(0,O.jsx)(g,{of:a}),`
`,(0,O.jsx)(y,{metaOf:c,hideHTMLPropsNote:!0,exclude:n,of:a}),`
`,(0,O.jsx)(t.h2,{id:`menuitemgroup`,children:`MenuItemGroup`}),`
`,(0,O.jsx)(g,{of:o}),`
`,(0,O.jsx)(y,{metaOf:c,hideHTMLPropsNote:!0,exclude:n,of:o}),`
`,(0,O.jsx)(C,{})]})}function D(e={}){let{wrapper:t}={...p(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=r(),f(),S(),m(),s(),i(),l(),w(),t()})))()}k();export{D as default};