import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Au as n,er as r,f_ as i,ku as a,tr as o,xp as s}from"./iframe-CjoE0SL-.js";import{d as c,f as l}from"./Input-DDSFLlXS.js";import{n as u,t as d}from"./Input-QtxHh9IE.js";import{n as f,t as p}from"./search-ClL_95L2.js";import{n as m,t as h}from"./employee-Br4jfcUS.js";import{n as g,t as _}from"./InputIcon-A-XGB7bE.js";import{n as v,t as y}from"./SuggestionItem-CI-MT0CZ.js";import{n as b,t as x}from"./SuggestionItemGroup-CLHbiMXF.js";var S=t({Default:()=>E,FullyControlled:()=>D,WithInputIcon:()=>k,WithSuggestionItem:()=>O,__namedExportsOrder:()=>A,default:()=>T}),C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{l(),a(),m(),p(),C=i(),o(),g(),v(),b(),u(),w=s(),T={title:`Inputs / Input`,component:d,argTypes:{children:{control:{disable:!0}},icon:{control:{disable:!0}},valueStateMessage:{control:{disable:!0}}},args:{type:c.Text,valueState:n.None,icon:(0,w.jsx)(r,{name:h})},tags:[`package:@ui5/webcomponents`]},E={},D={render(e){let[t,n]=(0,C.useState)(``);return(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(d,{...e,value:t,onInput:t=>{t.preventDefault(),e.onInput(t),/^[a-zA-Z]*$/.test(t.target.value)&&n(t.target.value)}})})}},O={name:`with SuggestionItem`,args:{showSuggestions:!0,placeholder:`type anything to show suggestions`,icon:null},render:e=>(0,w.jsxs)(d,{...e,style:{width:`400px`},children:[(0,w.jsxs)(x,{headerText:`A Group`,children:[(0,w.jsx)(y,{text:`United States`,additionalText:`USA`}),(0,w.jsx)(y,{text:`Bulgaria`})]}),(0,w.jsxs)(x,{headerText:`Another Group Items`,children:[(0,w.jsx)(y,{text:`Argentina`}),(0,w.jsx)(y,{text:`Germany`}),(0,w.jsx)(y,{text:`Iceland`}),(0,w.jsx)(y,{text:`Moldova`})]})]})},k={name:`with InputIcon`,argTypes:{icon:{control:{disable:!0}}},args:{placeholder:`Search`,icon:(0,w.jsx)(_,{name:f,accessibleName:`Search`})},render:e=>(0,w.jsx)(d,{...e})},A=[`Default`,`FullyControlled`,`WithSuggestionItem`,`WithInputIcon`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render(args) {
    const [value, setValue] = useState('');
    return <>
        <Input {...args} value={value} onInput={e => {
        e.preventDefault();
        args.onInput(e);
        if (/^[a-zA-Z]*$/.test(e.target.value)) {
          setValue(e.target.value);
        }
      }} />
      </>;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'with SuggestionItem',
  args: {
    showSuggestions: true,
    placeholder: 'type anything to show suggestions',
    icon: null
  },
  render: args => {
    return <Input {...args} style={{
      width: '400px'
    }}>
        <SuggestionItemGroup headerText="A Group">
          <SuggestionItem text="United States" additionalText={'USA'} />
          <SuggestionItem text="Bulgaria" />
        </SuggestionItemGroup>
        <SuggestionItemGroup headerText="Another Group Items">
          <SuggestionItem text="Argentina" />
          <SuggestionItem text="Germany" />
          <SuggestionItem text="Iceland" />
          <SuggestionItem text="Moldova" />
        </SuggestionItemGroup>
      </Input>;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'with InputIcon',
  argTypes: {
    icon: {
      control: {
        disable: true
      }
    }
  },
  args: {
    placeholder: 'Search',
    icon: <InputIcon name={searchIcon} accessibleName="Search" />
  },
  render: args => {
    return <Input {...args} />;
  }
}`,...k.parameters?.docs?.source}}}})))()}export{O as a,k as i,D as n,j as o,S as r,E as t};