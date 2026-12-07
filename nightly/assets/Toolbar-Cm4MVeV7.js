import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-BNM0xAYU.js";import{n,t as r}from"./ToolbarButton-ByaEVV0z.js";import{a as i,c as a,d as o,f as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,t as _,u as v}from"./Toolbar.stories-D_fgn1eo.js";import{U as y,W as b,_ as x,d as S,o as C,r as w,u as T}from"./blocks-C3kB8oWB.js";import{S as E,b as D,f as O,t as k,u as A}from"./components-DNkU256o.js";import{n as j,t as M}from"./SubcomponentsSection-esobHq9N.js";function N(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,...b(),...e.components};return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(S,{of:h}),`
`,(0,F.jsx)(O,{of:h,since:`1.19.0`}),`
`,(0,F.jsx)(`br`,{}),`
`,(0,F.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,F.jsx)(w,{of:_}),`
`,(0,F.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,F.jsx)(D,{of:_}),`
`,(0,F.jsx)(t.h2,{id:`toolbaritem`,children:`ToolbarItem`}),`
`,(0,F.jsx)(t.p,{children:`ToolbarItem wrapper used to add any component to Toolbar.`}),`
`,(0,F.jsxs)(t.p,{children:[(0,F.jsx)(t.strong,{children:`Note:`}),` To display the radio buttons and checkboxes in a column in the overflow popover, the `,(0,F.jsx)(t.code,{children:`toolbar-item-group`}),` CSS class is used:`]}),`
`,(0,F.jsx)(t.pre,{children:(0,F.jsx)(t.code,{className:`language-css`,children:`/* Use :state(overflowed) to style items differently when in overflow popover */
[ui5-toolbar-item]:state(overflowed) .toolbar-item-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}
`})}),`
`,(0,F.jsx)(w,{of:l}),`
`,(0,F.jsx)(t.h2,{id:`opening-popovers-via-toolbarbutton`,children:`Opening Popovers via ToolbarButton`}),`
`,(0,F.jsxs)(t.p,{children:[`Since the `,(0,F.jsx)(t.code,{children:`ToolbarButton`}),` is an `,(0,F.jsx)(t.a,{href:`?path=/docs/knowledge-base-faq--docs#what-are-abstract-ui5-web-components`,children:`abstract UI5 web component`}),`, the opener of the `,(0,F.jsx)(t.code,{children:`Popover`}),` needs the DOM reference of the actual element to position the popover correctly.
Starting with v2.5.0 of `,(0,F.jsx)(t.code,{children:`@ui5/webcomponents(-react)`}),`, the `,(0,F.jsx)(t.code,{children:`detail`}),` property of the `,(0,F.jsx)(t.code,{children:`ToolbarButton`}),`'s click handler now includes a `,(0,F.jsx)(t.code,{children:`targetRef`}),` property, which can be used as the opener.`]}),`
`,(0,F.jsxs)(t.p,{children:[(0,F.jsx)(t.strong,{children:`Note:`}),` To prevent the overflow popover from closing when the opener `,(0,F.jsx)(t.code,{children:`ToolbarButton`}),` of the Popover is clicked, you can call `,(0,F.jsx)(t.code,{children:`event.preventDefault()`}),` in the `,(0,F.jsx)(t.code,{children:`onClick`}),` event handler.`]}),`
`,(0,F.jsx)(w,{of:f}),`
`,(0,F.jsx)(t.h3,{id:`example-code`,children:`Example Code`}),`
`,(0,F.jsx)(t.pre,{children:(0,F.jsx)(t.code,{className:`language-tsx`,children:`function ToolbarWithPopover() {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<PopoverDomRef>(null);
  return (
    <>
      <Toolbar>
        <ToolbarButton
          onClick={(e) => {
            const { targetRef } = e.detail;
            e.preventDefault();
            if (popoverRef.current) {
              popoverRef.current.opener = targetRef;
              setPopoverOpen(true);
            }
          }}
          text="Open Popover"
        />
      </Toolbar>
      <Popover
        open={popoverOpen}
        ref={popoverRef}
        onClose={() => {
          setPopoverOpen(false);
        }}
      >
        Content
      </Popover>
    </>
  );
}
`})}),`
`,(0,F.jsx)(T,{children:M}),`
`,(0,F.jsx)(t.h2,{id:`toolbaritem-1`,children:`ToolbarItem`}),`
`,(0,F.jsx)(C,{of:d}),`
`,(0,F.jsx)(E,{metaOf:h,of:d}),`
`,(0,F.jsx)(t.h2,{id:`toolbarbutton`,children:`ToolbarButton`}),`
`,(0,F.jsx)(C,{of:r}),`
`,(0,F.jsx)(E,{metaOf:h,of:r}),`
`,(0,F.jsx)(t.h2,{id:`toolbarselect`,children:`ToolbarSelect`}),`
`,(0,F.jsx)(C,{of:s}),`
`,(0,F.jsx)(E,{metaOf:h,of:s}),`
`,(0,F.jsx)(t.h2,{id:`toolbarselectoption`,children:`ToolbarSelectOption`}),`
`,(0,F.jsx)(C,{of:v}),`
`,(0,F.jsx)(E,{metaOf:h,of:v}),`
`,(0,F.jsx)(t.h2,{id:`toolbarseparator`,children:`ToolbarSeparator`}),`
`,(0,F.jsx)(C,{of:a}),`
`,(0,F.jsx)(E,{metaOf:h,of:a}),`
`,(0,F.jsx)(t.h2,{id:`toolbarspacer`,children:`ToolbarSpacer`}),`
`,(0,F.jsx)(C,{of:p}),`
`,(0,F.jsx)(E,{metaOf:h,of:p}),`
`,(0,F.jsx)(A,{})]})}function P(e={}){let{wrapper:t}={...b(),...e.components};return t?(0,F.jsx)(t,{...e,children:(0,F.jsx)(N,{...e})}):N(e)}var F;function I(){return(I=e((()=>{F=t(),y(),k(),j(),x(),n(),c(),m(),o(),u(),g(),i()})))()}I();export{P as default};