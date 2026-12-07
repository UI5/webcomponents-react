import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-DR_oqdne.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./Tree.stories-BRzFBuI6.js";import{U as u,W as d,_ as f,d as p,o as m,r as h,u as g}from"./blocks-Wkqz4X91.js";import{S as _,b as v,f as y,t as b,u as x}from"./components-DEcKPtz7.js";import{n as S,t as C}from"./SubcomponentsSection-esobHq9N.js";function w(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,pre:`pre`,...d(),...e.components};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(p,{of:s}),`
`,(0,E.jsx)(y,{of:s,since:`0.10.0`}),`
`,(0,E.jsx)(`br`,{}),`
`,(0,E.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,E.jsx)(h,{of:l}),`
`,(0,E.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,E.jsx)(v,{of:l}),`
`,(0,E.jsx)(t.h1,{id:`more-examples`,children:`More Examples`}),`
`,(0,E.jsx)(`br`,{}),`
`,(0,E.jsx)(t.h2,{id:`lazy-load-treeitems`,children:`Lazy Load TreeItems`}),`
`,(0,E.jsx)(h,{of:a}),`
`,(0,E.jsx)(t.h3,{id:`code`,children:`Code`}),`
`,(0,E.jsx)(t.pre,{children:(0,E.jsx)(t.code,{className:`language-jsx`,children:`const LazyLoadingTree = () => {
  const [lazyChildren, setLazyChildren] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleItemToggle = (e) => {
    if (e.detail.item.dataset.id === 'lazychildren' && !lazyChildren) {
      e.preventDefault();
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setLazyChildren(
          <>
            <TreeItem text="Tree 3.1" />
            <TreeItem text="Tree 3.2" />
          </>
        );
        e.detail.item.toggle();
      }, 3000);
    }
  };
  return (
    <BusyIndicator active={loading} style={{ width: '100%' }}>
      <Tree onItemToggle={handleItemToggle}>
        <TreeItem text="Has pre-loaded children">
          <TreeItem text="Tree 1.1" />
          <TreeItem text="Tree 1.2" />
        </TreeItem>
        <TreeItem text="Has no children" />
        <TreeItem text="Has children but not yet loaded" hasChildren icon={dlCloutIcon} data-id="lazychildren">
          {lazyChildren}
        </TreeItem>
      </Tree>
    </BusyIndicator>
  );
};
`})}),`
`,(0,E.jsx)(g,{children:C}),`
`,(0,E.jsx)(t.h2,{id:`treeitem`,children:`TreeItem`}),`
`,(0,E.jsx)(m,{of:c}),`
`,(0,E.jsx)(_,{metaOf:s,of:c}),`
`,(0,E.jsx)(t.h2,{id:`treeitemcustom`,children:`TreeItemCustom`}),`
`,(0,E.jsx)(m,{of:n}),`
`,(0,E.jsx)(_,{metaOf:s,of:n}),`
`,(0,E.jsx)(x,{})]})}function T(e={}){let{wrapper:t}={...d(),...e.components};return t?(0,E.jsx)(t,{...e,children:(0,E.jsx)(w,{...e})}):w(e)}var E;function D(){return(D=e((()=>{E=t(),u(),b(),S(),f(),r(),o(),i()})))()}D();export{T as default};