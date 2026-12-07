import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{H as n,U as r,_t as i,ft as a,gt as o,pt as s,xp as c}from"./iframe-BHwQ8JpV.js";import{n as l,t as u}from"./FlexBox-BUno5Ig_.js";import{n as d,t as f}from"./Label-CIcUTTg7.js";import{n as p,t as m}from"./Avatar-CtP4WXeS.js";import{n as h,t as g}from"./ShellBar-DBFbRxdl.js";import{a as _,c as v,d as y,f as b,i as x,l as S,n as C,o as w,r as T,s as E,t as D,u as O}from"./sys-help-rQOml9qO.js";import{n as k,t as A}from"./Switch-DMA9OHe7.js";import{n as j,t as M}from"./Tag-Ti_BYHjl.js";import{n as N,t as P}from"./Person-BuLQ7rB3.js";var F=t({AllFeatures:()=>z,Default:()=>R,EmbeddedBackNavigation:()=>B,NonProductiveInstances:()=>U,ProductiveInstances:()=>H,ShellBarBrandingStory:()=>W,TrialExample:()=>V,__namedExportsOrder:()=>G,default:()=>L}),I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{N(),T(),n(),D(),l(),s(),p(),O(),w(),d(),b(),v(),k(),j(),i(),h(),I=c(),L={title:`Layouts & Floorplans / ShellBar`,component:g,argTypes:{children:{control:{disable:!0}},logo:{control:{disable:!0}},menuItems:{control:{disable:!0}},profile:{control:{disable:!0}},searchField:{control:{disable:!0}},startButton:{control:{disable:!0}}},args:{primaryTitle:`Shell Bar`,notificationsCount:`10`,showNotifications:!0,logo:(0,I.jsx)(`img`,{src:`https://ui5.github.io/webcomponents/images/sap-logo-svg.svg`,alt:`SAP Logo`}),profile:(0,I.jsx)(m,{children:(0,I.jsx)(`img`,{src:P,alt:`person-placeholder`})}),startButton:(0,I.jsx)(a,{icon:x,tooltip:`Menu`,accessibleName:`Menu`}),searchField:(0,I.jsx)(E,{showClearIcon:!0,placeholder:`Search Apps, Products`}),children:(0,I.jsx)(S,{text:`Help`,icon:C})},tags:[`package:@ui5/webcomponents-fiori`]},R={},z={args:{showProductSwitch:!0,startButton:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(a,{icon:x,tooltip:`Menu`,accessibleName:`Menu`}),(0,I.jsx)(a,{icon:r,tooltip:`Back`,accessibleName:`Back`})]}),content:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(M,{design:`Set2`,colorScheme:`7`,children:`Trial`}),(0,I.jsx)(o,{children:`30 days remaining`}),(0,I.jsx)(_,{}),(0,I.jsxs)(u,{gap:`0 5px`,alignItems:`Center`,children:[(0,I.jsx)(A,{}),(0,I.jsx)(f,{children:`Try Beta Version`})]})]})}},B={args:{startButton:(0,I.jsx)(a,{icon:r,tooltip:`Back`,accessibleName:`Back`})}},V={args:{content:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(M,{design:`Set2`,colorScheme:`7`,children:`Trial`}),(0,I.jsx)(o,{children:`30 days remaining`})]})}},H={args:{content:(0,I.jsx)(M,{design:`Set2`,colorScheme:`10`,children:`Region EMEA`})},render(e){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(g,{...e}),(0,I.jsx)(g,{...e,content:(0,I.jsx)(M,{design:`Set2`,colorScheme:`10`,children:`Region APJ`})})]})}},U={args:{content:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(M,{design:`Set2`,colorScheme:`8`,children:`Q System`}),(0,I.jsx)(o,{children:`Region EMEA`})]})},render(e){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(g,{...e}),(0,I.jsx)(g,{...e,content:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(M,{design:`Set2`,colorScheme:`8`,children:`Q System`}),(0,I.jsx)(o,{children:`Region APJ`})]})})]})}},W={name:`with ShellBarBranding`,args:{branding:(0,I.jsx)(y,{logo:(0,I.jsx)(`img`,{src:`https://ui5.github.io/webcomponents/images/sap-logo-svg.svg`,alt:`SAP Logo`}),href:`https://ui5.github.io/webcomponents-react/v2/?path=/docs/layouts-floorplans-shellbar--docs`,target:`_blank`,onClick:e=>{console.log(`ShellBarBranding clicked`,e)},children:`ShellBar Branding`})},render(e){return(0,I.jsx)(g,{...e})}},G=[`Default`,`AllFeatures`,`EmbeddedBackNavigation`,`TrialExample`,`ProductiveInstances`,`NonProductiveInstances`,`ShellBarBrandingStory`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    showProductSwitch: true,
    startButton: <>
        <Button icon={menu2Icon} tooltip="Menu" accessibleName="Menu" />
        <Button icon={navBackIcon} tooltip="Back" accessibleName="Back" />
      </>,
    content: <>
        <Tag design="Set2" colorScheme="7">
          Trial
        </Tag>
        <Text>30 days remaining</Text>
        <ShellBarSpacer />
        <FlexBox gap="0 5px" alignItems="Center">
          <Switch />
          <Label>Try Beta Version</Label>
        </FlexBox>
      </>
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    startButton: <Button icon={navBackIcon} tooltip="Back" accessibleName="Back" />
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    content: <>
        <Tag design="Set2" colorScheme="7">
          Trial
        </Tag>
        <Text>30 days remaining</Text>
      </>
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    content: <Tag design="Set2" colorScheme="10">
        Region EMEA
      </Tag>
  },
  render(args) {
    return <>
        <ShellBar {...args} />
        <ShellBar {...args} content={<Tag design="Set2" colorScheme="10">
              Region APJ
            </Tag>} />
      </>;
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    content: <>
        <Tag design="Set2" colorScheme="8">
          Q System
        </Tag>
        <Text>Region EMEA</Text>
      </>
  },
  render(args) {
    return <>
        <ShellBar {...args} />
        <ShellBar {...args} content={<>
              <Tag design="Set2" colorScheme="8">
                Q System
              </Tag>
              <Text>Region APJ</Text>
            </>} />
      </>;
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'with ShellBarBranding',
  args: {
    branding: <ShellBarBranding logo={<img src="https://ui5.github.io/webcomponents/images/sap-logo-svg.svg" alt="SAP Logo" />} href="https://ui5.github.io/webcomponents-react/v2/?path=/docs/layouts-floorplans-shellbar--docs" target="_blank" onClick={e => {
      console.log('ShellBarBranding clicked', e);
    }}>
        ShellBar Branding
      </ShellBarBranding>
  },
  render(args) {
    return <ShellBar {...args} />;
  }
}`,...W.parameters?.docs?.source}}}})))()}export{H as a,V as c,U as i,K as l,R as n,W as o,B as r,F as s,z as t};