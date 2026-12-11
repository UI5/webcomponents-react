import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ar as n,f_ as r,fr as i,ft as a,hr as o,i as s,jr as c,mr as l,nt as u,pr as d,pt as f,rt as p,xp as m}from"./iframe-MZbjfKqO.js";import{n as h,t as g}from"./List-CiSNtjJt.js";import{n as _,t as v}from"./ListItemStandard-D0GacNY8.js";import{t as y}from"./settings-DUcUy0V9.js";var b=t({Default:()=>w,__namedExportsOrder:()=>T,default:()=>C}),x,S,C,w,T;function E(){return(E=e((()=>{s(),c(),o(),d(),x=r(),f(),h(),_(),p(),y(),S=m(),C={title:`Modals & Popovers / ResponsivePopover`,component:u,argTypes:{footer:{control:{disable:!0}},children:{control:{disable:!0}},header:{control:{disable:!0}}},args:{children:(0,S.jsxs)(g,{children:[(0,S.jsx)(v,{additionalText:`Fruits`,text:`Apples`}),(0,S.jsx)(v,{additionalText:`Fruits`,text:`Bananas`}),(0,S.jsx)(v,{additionalText:`Vegetables`,text:`Potato`})]}),headerText:`ResponsivePopover Header`,horizontalAlign:n.Center,placement:l.End,verticalAlign:i.Center,opener:`openPopoverBtn`,className:`footerPartNoPadding`,open:!1},tags:[`package:@ui5/webcomponents`]},w={render(e){let[t,n]=(0,x.useState)(e.open);return(0,x.useEffect)(()=>{n(e.open)},[e.open]),(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(a,{id:`openResponsivePopoverBtn`,onClick:()=>{n(!0)},children:`Open Popover`}),(0,S.jsx)(u,{...e,onClose:()=>{n(!1)},opener:`openResponsivePopoverBtn`,open:t})]})}},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render(args) {
    const [open, setOpen] = useState(args.open);
    useEffect(() => {
      setOpen(args.open);
    }, [args.open]);
    return <>
        <Button id={'openResponsivePopoverBtn'} onClick={() => {
        setOpen(true);
      }}>
          Open Popover
        </Button>
        <ResponsivePopover {...args} onClose={() => {
        setOpen(false);
      }} opener="openResponsivePopoverBtn" open={open} />
      </>;
  }
}`,...w.parameters?.docs?.source}}}})))()}export{b as n,E as r,w as t};