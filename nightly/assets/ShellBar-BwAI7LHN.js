import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,r as n,xp as r}from"./iframe-fasZtaAW.js";import{a as i,c as a,d as o,f as s,l as c,o as l,s as u,u as d}from"./sys-help-BrpEAE_7.js";import{U as f,W as p,_ as m,d as h,n as g,o as _,r as v,u as y}from"./blocks-C3Y1TB3p.js";import{b,f as x,t as S,u as C}from"./components-BH3JOvXD.js";import{n as w,t as T}from"./SubcomponentsSection-esobHq9N.js";import{a as E,c as D,i as O,l as k,n as A,o as j,r as M,s as N,t as P}from"./ShellBar.stories-CzGGGh7j.js";var F;function I(){return(I=e((()=>{F=`## Design-Compliant Examples

These examples demonstrate the implementation of design specifications. They primarily illustrate design concepts and mostly do not provide additional functionality. You can reference them to select the appropriate design patterns.
`})))()}function L(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...p(),...e.components};return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(h,{of:N}),`
`,(0,z.jsx)(x,{of:N,since:`0.4.0`}),`
`,(0,z.jsx)(`br`,{}),`
`,(0,z.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,z.jsx)(v,{of:A}),`
`,(0,z.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,z.jsx)(b,{of:A}),`
`,(0,z.jsx)(y,{children:F}),`
`,(0,z.jsx)(t.h3,{id:`all-features`,children:`All Features`}),`
`,(0,z.jsx)(t.p,{children:`A comprehensive ShellBar demonstrating all available features including notifications, search, content items, and profile.`}),`
`,(0,z.jsx)(v,{of:P}),`
`,(0,z.jsx)(t.h3,{id:`embedded-back-navigation`,children:`Embedded Back Navigation`}),`
`,(0,z.jsx)(t.p,{children:`ShellBar with embedded back navigation button in the start area.`}),`
`,(0,z.jsx)(v,{of:M}),`
`,(0,z.jsx)(t.h3,{id:`trial-example`,children:`Trial Example`}),`
`,(0,z.jsx)(t.p,{children:`ShellBar configured for trial environments with trial tags and remaining days indicator.`}),`
`,(0,z.jsx)(v,{of:D}),`
`,(0,z.jsx)(t.h3,{id:`multiple-productive-instances`,children:`Multiple Productive Instances`}),`
`,(0,z.jsx)(t.p,{children:`ShellBar setup for multiple productive system instances with region indicators.`}),`
`,(0,z.jsx)(v,{of:E}),`
`,(0,z.jsx)(t.h3,{id:`multiple-non-productive-instances`,children:`Multiple Non-Productive Instances`}),`
`,(0,z.jsx)(t.p,{children:`ShellBar setup for multiple non-productive system instances with system and region tags.`}),`
`,(0,z.jsx)(v,{of:O}),`
`,(0,z.jsx)(t.h2,{id:`more-examples`,children:`More examples`}),`
`,(0,z.jsx)(t.h3,{id:`open-a-popover-on-shellbaritem-click`,children:`Open a Popover on ShellBarItem click`}),`
`,(0,z.jsxs)(t.p,{children:[`To open a popover with the `,(0,z.jsx)(t.code,{children:`ShellBarItem`}),` you can use the `,(0,z.jsx)(t.code,{children:`detail.targetRef`}),` property of the `,(0,z.jsx)(t.code,{children:`onClick`}),` event.`]}),`
`,(0,z.jsx)(t.pre,{children:(0,z.jsx)(t.code,{className:`language-tsx`,children:`const ShellBarComponent = () => {
  const popoverRef = useRef<PopoverDomRef>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const handleShellBarItemClick: ShellBarItemPropTypes['onClick'] = (e) => {
    popoverRef.current!.opener = e.detail.targetRef;
    setPopoverOpen(true);
  };
  return (
    <>
      <ShellBar>
        <ShellBarItem onClick={handleShellBarItemClick} icon="add" text="add" />
      </ShellBar>
      <Popover
        ref={popoverRef}
        open={popoverOpen}
        onClose={() => {
          setPopoverOpen(false);
        }}
      >
        Hello there!
      </Popover>
    </>
  );
};
`})}),`
`,(0,z.jsx)(t.h3,{id:`shellbar-with-shellbarbranding-slot`,children:`ShellBar with ShellBarBranding slot`}),`
`,(0,z.jsx)(v,{of:j}),`
`,(0,z.jsx)(y,{children:T}),`
`,(0,z.jsx)(t.h2,{id:`shellbaritem`,children:`ShellBarItem`}),`
`,(0,z.jsx)(_,{of:c}),`
`,(0,z.jsx)(g,{hideHTMLPropsNote:!0,exclude:n,of:c}),`
`,(0,z.jsx)(t.h2,{id:`shellbarspacer`,children:`ShellBarSpacer`}),`
`,(0,z.jsx)(_,{of:i}),`
`,(0,z.jsx)(g,{hideHTMLPropsNote:!0,exclude:n,of:i}),`
`,(0,z.jsx)(t.h2,{id:`shellbarsearch-experimental`,children:`ShellBarSearch (experimental)`}),`
`,(0,z.jsx)(_,{of:u}),`
`,(0,z.jsx)(g,{hideHTMLPropsNote:!0,of:u}),`
`,(0,z.jsx)(t.h2,{id:`shellbarbranding-experimental`,children:`ShellBarBranding (experimental)`}),`
`,(0,z.jsx)(_,{of:o}),`
`,(0,z.jsx)(g,{hideHTMLPropsNote:!0,of:o}),`
`,(0,z.jsx)(C,{})]})}function R(e={}){let{wrapper:t}={...p(),...e.components};return t?(0,z.jsx)(t,{...e,children:(0,z.jsx)(L,{...e})}):L(e)}var z;function B(){return(B=e((()=>{z=r(),f(),S(),w(),I(),m(),d(),l(),a(),s(),k(),t()})))()}B();export{R as default};