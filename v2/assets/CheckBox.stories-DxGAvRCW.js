import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Au as n,ku as r,xp as i}from"./iframe-MZbjfKqO.js";import{n as a,t as o}from"./CheckBox-C_rGgEew.js";var s=t({CheckBoxStates:()=>d,Default:()=>u,__namedExportsOrder:()=>f,default:()=>l}),c,l,u,d,f;function p(){return(p=e((()=>{r(),a(),c=i(),l={title:`Inputs / CheckBox`,component:o,argTypes:{},args:{valueState:n.None,text:`CheckBox`},tags:[`package:@ui5/webcomponents`]},u={},d={name:`CheckBox States`,render(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{text:`Error`,valueState:n.Negative}),(0,c.jsx)(o,{text:`Warning`,valueState:n.Critical}),(0,c.jsx)(o,{text:`Disabled`,disabled:!0,checked:!0}),(0,c.jsx)(o,{text:`Readonly`,readonly:!0,checked:!0}),(0,c.jsx)(o,{text:`Error disabled`,disabled:!0,valueState:n.Negative,checked:!0}),(0,c.jsx)(o,{text:`Warning disabled `,disabled:!0,valueState:n.Critical,checked:!0}),(0,c.jsx)(o,{text:`Error readonly`,readonly:!0,valueState:n.Negative,checked:!0}),(0,c.jsx)(o,{text:`Warning readonly`,readonly:!0,valueState:n.Critical,checked:!0})]})}},f=[`Default`,`CheckBoxStates`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'CheckBox States',
  render() {
    return <>
        <CheckBox text="Error" valueState={ValueState.Negative} />
        <CheckBox text="Warning" valueState={ValueState.Critical} />
        <CheckBox text="Disabled" disabled checked />
        <CheckBox text="Readonly" readonly checked />
        <CheckBox text="Error disabled" disabled valueState={ValueState.Negative} checked />
        <CheckBox text="Warning disabled " disabled valueState={ValueState.Critical} checked />
        <CheckBox text="Error readonly" readonly valueState={ValueState.Negative} checked />
        <CheckBox text="Warning readonly" readonly valueState={ValueState.Critical} checked />
      </>;
  }
}`,...d.parameters?.docs?.source}}}})))()}export{p as i,s as n,u as r,d as t};