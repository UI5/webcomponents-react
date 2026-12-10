import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Au as n,_t as r,gt as i,ku as a,xp as o}from"./iframe-DOfnoyBp.js";import{n as s,t as c}from"./FlexBox-153lTZtC.js";import{n as l,t as u}from"./MessageViewButton-zvKC-rJj.js";var d=t({Default:()=>m,Severities:()=>h,__namedExportsOrder:()=>g,default:()=>p}),f,p,m,h,g;function _(){return(_=e((()=>{a(),r(),s(),l(),f=o(),p={title:`Inputs / MessageViewButton`,component:u,argTypes:{},args:{},tags:[`package:@ui5/webcomponents-react`]},m={},h={render(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{children:`These buttons are ordered by severity, from high to low.`}),(0,f.jsxs)(c,{style:{gap:`1rem`},children:[(0,f.jsx)(u,{...e,type:n.Negative}),(0,f.jsx)(u,{...e,type:n.Critical}),(0,f.jsx)(u,{...e,type:n.Positive}),(0,f.jsx)(u,{...e,type:n.Information})]})]})}},g=[`Default`,`Severities`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render(args) {
    return <>
        <Text>These buttons are ordered by severity, from high to low.</Text>
        <FlexBox style={{
        gap: '1rem'
      }}>
          <MessageViewButton {...args} type={ValueState.Negative} />
          <MessageViewButton {...args} type={ValueState.Critical} />
          <MessageViewButton {...args} type={ValueState.Positive} />
          <MessageViewButton {...args} type={ValueState.Information} />
        </FlexBox>
      </>;
  }
}`,...h.parameters?.docs?.source}}}})))()}export{_ as i,d as n,h as r,m as t};