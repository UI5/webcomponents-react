import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{_t as n,er as r,gt as i,tr as a,xp as o}from"./iframe-DR_oqdne.js";import{i as s,n as c,r as l,t as u}from"./FlexBox-BT-Th3HR.js";import{n as d,t as f}from"./employee-JA5f8eFy.js";import{i as p,r as m}from"./Tag-BeInhWJV.js";import{n as h,t as g}from"./Tag-D6Nsicqw.js";var _=t({AllColors:()=>x,Default:()=>b,__namedExportsOrder:()=>S,default:()=>y}),v,y,b,x,S;function C(){return(C=e((()=>{p(),d(),c(),s(),n(),a(),h(),v=o(),y={title:`Data Display / Tag`,component:g,argTypes:{children:{control:`text`},icon:{control:{disable:!0}}},args:{children:`Tag Text`,icon:(0,v.jsx)(r,{name:f})},tags:[`package:@ui5/webcomponents`]},b={},x={render(){return(0,v.jsxs)(u,{wrap:l.Wrap,style:{gap:`0.5rem`},children:[(0,v.jsx)(i,{style:{flexGrow:1,width:`100%`},children:`Value States:`}),Object.values(m).filter(e=>!e.startsWith(`Set`)).map(e=>(0,v.jsx)(g,{design:e,children:e},e)),(0,v.jsx)(i,{style:{flexGrow:1,width:`100%`},children:`Set1:`}),Array(10).fill(``).map((e,t)=>(0,v.jsxs)(g,{design:`Set1`,colorScheme:`${t+1}`,children:[`colorScheme: "`,t+1,`"`]},t)),(0,v.jsx)(i,{style:{flexGrow:1,width:`100%`},children:`Set2:`}),Array(10).fill(``).map((e,t)=>(0,v.jsxs)(g,{design:`Set2`,colorScheme:`${t+1}`,children:[`colorScheme: "`,t+1,`"`]},t))]})}},S=[`Default`,`AllColors`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render() {
    return <FlexBox wrap={FlexBoxWrap.Wrap} style={{
      gap: '0.5rem'
    }}>
        <Text style={{
        flexGrow: 1,
        width: '100%'
      }}>Value States:</Text>
        {Object.values(TagDesign).filter(item => !item.startsWith('Set')).map(vs => <Tag key={vs} design={vs}>
              {vs}
            </Tag>)}
        <Text style={{
        flexGrow: 1,
        width: '100%'
      }}>Set1:</Text>
        {new Array(10).fill('').map((_, index) => <Tag key={index} design="Set1" colorScheme={\`\${index + 1}\`}>
            colorScheme: "{index + 1}"
          </Tag>)}
        <Text style={{
        flexGrow: 1,
        width: '100%'
      }}>Set2:</Text>
        {new Array(10).fill('').map((_, index) => <Tag key={index} design="Set2" colorScheme={\`\${index + 1}\`}>
            colorScheme: "{index + 1}"
          </Tag>)}
      </FlexBox>;
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as i,b as n,_ as r,x as t};