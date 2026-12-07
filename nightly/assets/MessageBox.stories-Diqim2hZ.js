import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Q as n,X as r,Y as i,Z as a,f_ as o,ft as s,g as c,h as l,i as u,pt as d,xp as f}from"./iframe-DR_oqdne.js";var p=t({Default:()=>_,WithCustomActions:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{u(),m=o(),n(),r(),d(),c(),h=f(),g={title:`Modals & Popovers / MessageBox`,component:l,argTypes:{header:{control:{disable:!0}},actions:{control:{disable:!0}},icon:{control:{disable:!0}}},args:{open:!1,type:i.Confirm,children:`You can close the MessageBox by pressing "Escape" or selecting one of the footer buttons.`},parameters:{chromatic:{delay:1e3}},tags:[`extends:@ui5/webcomponents`,`cem-module:Dialog`,`package:@ui5/webcomponents-react`]},_={render(e){let[t,n]=(0,m.useState)(e.open),r=()=>{n(!0)},i=t=>{n(!1),e.onClose(t)};return(0,m.useEffect)(()=>{n(e.open)},[e.open]),(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{onClick:r,children:`Open Messagebox`}),(0,h.jsx)(l,{...e,open:t,onClose:i})]})}},v={args:{actions:[a.OK,`Custom Action`,a.Cancel,(0,h.jsx)(s,{id:`custom-action`,children:`Custom Button`},`0`)]},render(e){let[t,n]=(0,m.useState)(!1),r=()=>{n(!0)},i=(t,r)=>{n(!1),e.onClose(t,r)};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{onClick:r,children:`Open Messagebox`}),(0,h.jsx)(l,{...e,open:t,onClose:i})]})}},y=[`Default`,`WithCustomActions`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render(args) {
    const [open, setOpen] = useState(args.open);
    const onButtonClick = () => {
      setOpen(true);
    };
    const handleClose = e => {
      setOpen(false);
      args.onClose(e);
    };
    useEffect(() => {
      setOpen(args.open);
    }, [args.open]);
    return <>
        <Button onClick={onButtonClick}>Open Messagebox</Button>
        <MessageBox {...args} open={open} onClose={handleClose} />
      </>;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [MessageBoxAction.OK, 'Custom Action', MessageBoxAction.Cancel, <Button key="0" id="custom-action">
        Custom Button
      </Button>]
  },
  render(args) {
    const [open, setOpen] = useState(false);
    const onButtonClick = () => {
      setOpen(true);
    };
    const handleClose = (action, escPressed) => {
      if (action === 'Custom Action') {
        // do something on "Custom Action" button click
      }
      setOpen(false);
      args.onClose(action, escPressed);
    };
    return <>
        <Button onClick={onButtonClick}>Open Messagebox</Button>
        <MessageBox {...args} open={open} onClose={handleClose} />
      </>;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as i,p as n,v as r,_ as t};