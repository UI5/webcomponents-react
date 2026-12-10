import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ar as n,Ct as r,St as i,f_ as a,fr as o,ft as s,hr as c,i as l,jr as u,mr as d,pr as f,pt as p,xp as m}from"./iframe-fnJxBPea.js";import{n as h,t as g}from"./List-D8SqWell.js";import{n as _,t as v}from"./ListItemStandard-nL4zJM3T.js";import{t as y}from"./settings-CH1wASVn.js";var b=t({Default:()=>w,__namedExportsOrder:()=>T,default:()=>C}),x,S,C,w,T;function E(){return(E=e((()=>{y(),l(),u(),c(),f(),x=a(),p(),h(),_(),r(),S=m(),C={title:`Modals & Popovers / Popover`,component:i,argTypes:{children:{control:{disable:!0}},footer:{control:{disable:!0}},header:{control:{disable:!0}}},args:{children:(0,S.jsxs)(g,{children:[(0,S.jsx)(v,{additionalText:`Fruits`,text:`Apples`}),(0,S.jsx)(v,{additionalText:`Fruits`,text:`Bananas`}),(0,S.jsx)(v,{additionalText:`Vegetables`,text:`Potato`})]}),headerText:`Popover Header`,horizontalAlign:n.Center,placement:d.End,verticalAlign:o.Center,className:`footerPartNoPadding`,open:!1},tags:[`package:@ui5/webcomponents`]},w={render(e){let[t,n]=(0,x.useState)(e.open);return(0,x.useEffect)(()=>{n(e.open)},[e.open]),(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(s,{id:`openPopoverBtn`,onClick:()=>{n(!0)},children:`Open Popover`}),(0,S.jsx)(i,{...e,onClose:()=>{n(!1)},opener:`openPopoverBtn`,open:t})]})}},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render(args) {
    const [open, setOpen] = useState(args.open);
    useEffect(() => {
      setOpen(args.open);
    }, [args.open]);
    return <>
        <Button id={'openPopoverBtn'} onClick={() => {
        setOpen(true);
      }}>
          Open Popover
        </Button>
        <Popover {...args} onClose={() => {
        setOpen(false);
      }} opener="openPopoverBtn" open={open} />
      </>;
  }
}`,...w.parameters?.docs?.source}}}})))()}export{b as n,E as r,w as t};