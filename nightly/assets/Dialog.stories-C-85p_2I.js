import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,f_ as r,ft as i,i as a,pt as o,q as s,xp as c}from"./iframe-xvT_EkJG.js";import{n as l,t as u}from"./List-CPEYQ0Uf.js";import{n as d,t as f}from"./ListItemStandard-Dev9VwQS.js";import{n as p,t as m}from"./Bar-DpeMC6ku.js";var h=t({Default:()=>y,__namedExportsOrder:()=>b,default:()=>v}),g,_,v,y,b;function x(){return(x=e((()=>{a(),g=r(),p(),o(),l(),d(),n(),_=c(),v={title:`Modals & Popovers / Dialog`,component:s,argTypes:{footer:{control:{disable:!0}},header:{control:{disable:!0}},children:{control:{disable:!0}}},args:{children:(0,_.jsxs)(u,{children:[(0,_.jsx)(f,{additionalText:`Fruits`,text:`Apples`}),(0,_.jsx)(f,{additionalText:`Fruits`,text:`Bananas`}),(0,_.jsx)(f,{additionalText:`Vegetables`,text:`Potato`})]}),headerText:`Dialog Header`,open:!1},tags:[`package:@ui5/webcomponents`]},y={render:e=>{let[t,n]=(0,g.useState)(e.open);return(0,g.useEffect)(()=>{n(e.open)},[e.open]),(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{onClick:()=>{n(!0)},children:`Open Dialog`}),(0,_.jsx)(s,{...e,"data-sap-ui-fastnavgroup":`true`,className:`contentPartNoPadding footerPartNoPadding`,open:t,onClose:t=>{e.onClose(t),n(!1)},footer:(0,_.jsx)(m,{design:`Footer`,endContent:(0,_.jsx)(i,{"data-sap-ui-fastnavgroup":`true`,onClick:()=>{n(!1)},children:`Close`})})})]})}},b=[`Default`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [dialogOpen, setDialogOpen] = useState(args.open);
    useEffect(() => {
      setDialogOpen(args.open);
    }, [args.open]);
    return <>
        <Button onClick={() => {
        setDialogOpen(true);
      }}>
          Open Dialog
        </Button>
        <Dialog {...args} data-sap-ui-fastnavgroup="true" className="contentPartNoPadding footerPartNoPadding" open={dialogOpen} onClose={e => {
        args.onClose(e);
        setDialogOpen(false);
      }} footer={<Bar design="Footer" endContent={<Button data-sap-ui-fastnavgroup="true" onClick={() => {
        setDialogOpen(false);
      }}>
                  Close
                </Button>} />} />
      </>;
  }
}`,...y.parameters?.docs?.source}}}})))()}export{h as n,x as r,y as t};