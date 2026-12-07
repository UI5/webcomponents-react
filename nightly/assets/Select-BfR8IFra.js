import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bu as t,Di as n,Lu as r,Mi as i,Ni as a,Oi as o,Ru as s,bp as c,cn as l,sn as u,xp as d,yp as f,zu as p}from"./iframe-DR_oqdne.js";import{n as m,t as h}from"./ListItemBaseTemplate-Cu8Z97Ci.js";import{i as g,r as _}from"./Option-DJpNQSPW.js";import{n as v,t as y}from"./Option-CPfitolQ.js";import{a as b,i as x,n as S,o as C,r as w,t as T}from"./Select.stories-DUOjy9WV.js";import{U as E,W as D,_ as O,d as k,o as A,r as j,u as M}from"./blocks-Wkqz4X91.js";import{S as N,b as P,f as F,t as I,u as L}from"./components-DEcKPtz7.js";import{n as R,t as z}from"./SubcomponentsSection-esobHq9N.js";function B(){return h.call(this,{listItemContent:V},{role:`option`,title:this.tooltip})}function V(){return a(`slot`,{})}function H(){return(H=e((()=>{i(),m()})))()}var U,W;function G(){return(G=e((()=>{p(),o(),r(),l(),H(),g(),U=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},W=class extends u{get effectiveDisplayText(){return this.displayText||this.textContent||``}},U([s()],W.prototype,`displayText`,void 0),U([s()],W.prototype,`value`,void 0),U([n({type:Node,default:!0,invalidateOnChildChange:!0})],W.prototype,`content`,void 0),U([s()],W.prototype,`tooltip`,void 0),U([s({type:Boolean})],W.prototype,`selected`,void 0),W=U([t({tag:`ui5-option-custom`,template:B,styles:[u.styles,_]})],W),W.define()})))()}var K;function q(){return(q=e((()=>{G(),f(),K=c(`ui5-option-custom`,[`displayText`,`tooltip`,`value`],[`selected`],[],[`click`]),K.displayName=`OptionCustom`;try{K.displayName=`OptionCustom`,K.__docgenInfo={description:`The \`OptionCustom\` component defines a custom content of an option in the \`Select\`.
A component to be the same way as the standard \`Option\`.
The component accepts arbitrary HTML content to allow full customization.



__Note:__ This is a UI5 Web Component! [OptionCustom UI5 Web Component Documentation](https://ui5.github.io/webcomponents/components/OptionCustom) | [Repository](https://github.com/UI5/webcomponents)`,displayName:`OptionCustom`,filePath:`/home/runner/work/webcomponents-react/webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomPropTypes`}],description:`Defines the content of the component.

__Supported Node Type/s:__ \`Array<Node>\``,name:`children`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`ReactNode | ReactNode[]`,value:[{value:`string`},{value:`number`},{value:`bigint`},{value:`false`},{value:`true`},{value:`ReactElement<unknown, string | JSXElementConstructor<any>>`,description:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.`,fullComment:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.
@template P The type of the props object
@template T The type of the component or tag
@example \`\`\`tsx
const element: ReactElement = <div />;
\`\`\``,tags:{template:`P The type of the props object
T The type of the component or tag`,example:"```tsx\nconst element: ReactElement = <div />;\n```"}},{value:`Iterable<ReactNode>`,description:``,fullComment:``,tags:{}},{value:`ReactPortal`,description:``,fullComment:``,tags:{}},{value:`Promise<AwaitedReactNode>`,description:`Represents the completion of an asynchronous operation`,fullComment:`Represents the completion of an asynchronous operation`,tags:{}},{value:`ReactNode[]`,description:``,fullComment:``,tags:{}}]}},onClick:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomPropTypes`}],description:`Fired when the component is activated either with a mouse/tap or by using the Enter or Space key.

**Note:** The event will not be fired if the \`disabled\` property is set to \`true\`.

**Note:** Available since [v2.23.0](https://github.com/UI5/webcomponents/releases/tag/v2.23.0) of **@ui5/webcomponents**.

| cancelable | bubbles |
| :--------: | :-----: |
| ❌|✅|`,name:`onClick`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomPropTypes`},required:!1,tags:{},type:{name:`(event: Ui5CustomEvent<OptionCustomDomRef, ListItemBaseClickEventDetail>) => void`}},displayText:{defaultValue:{value:`undefined`},declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`}],description:"Defines the text, displayed inside the `Select` input filed\nwhen the option gets selected.",name:`displayText`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`},required:!1,tags:{default:`undefined`},type:{name:`string`}},selected:{defaultValue:{value:`false`},declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`}],description:`Defines the selected state of the component.`,name:`selected`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`},required:!1,tags:{default:`false`},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}},tooltip:{defaultValue:{value:`undefined`},declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`}],description:`Defines the tooltip of the option.`,name:`tooltip`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`},required:!1,tags:{default:`undefined`},type:{name:`string`}},value:{defaultValue:{value:`undefined`},declarations:[{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`}],description:"Defines the value of the `Select` inside an HTML Form element when this component is selected.\nFor more information on HTML Form support, see the `name` property of `Select`.",name:`value`,parent:{fileName:`webcomponents-react/packages/main/dist/webComponents/OptionCustom/index.d.ts`,name:`OptionCustomAttributes`},required:!1,tags:{default:`undefined`},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`CSS Class Name which will be appended to the most outer element of a component.
Use this prop carefully, overwriting CSS rules might break the component.`,name:`className`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`Element style which will be appended to the most outer element of a component.
Use this prop carefully, some css properties might break the component.`,name:`style`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`CSSProperties`}},waitForDefine:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/wrapper/withWebComponent.d.ts`,name:`WithWebComponentPropTypes`}],description:`Defines whether the component should wait for the underlying custom element of the web component to be defined. This can be useful, for example, for using instance methods when mounting the component.

__Note:__ This adds a rendering cycle to your component.`,name:`waitForDefine`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/wrapper/withWebComponent.d.ts`,name:`WithWebComponentPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}}},tags:{since:`[2.0.0](https://github.com/UI5/webcomponents/releases/tag/v2.0.0) of __@ui5/webcomponents__.`}}}catch{}})))()}function J(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...D(),...e.components};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(k,{of:S}),`
`,(0,X.jsx)(F,{of:S,since:`0.4.0`,mergeSubComponents:!0,subComponents:[`OptionCustom`,`OptionGroup`]}),`
`,(0,X.jsx)(`br`,{}),`
`,(0,X.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,X.jsx)(j,{of:T}),`
`,(0,X.jsx)(t.h2,{id:`grouping-options`,children:`Grouping Options`}),`
`,(0,X.jsxs)(t.p,{children:[`You can group options by wrapping them in `,(0,X.jsx)(t.code,{children:`OptionGroup`}),` components. Use the `,(0,X.jsx)(t.code,{children:`headerText`}),` prop to define the group's header.`]}),`
`,(0,X.jsx)(j,{of:w}),`
`,(0,X.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,X.jsx)(P,{of:T}),`
`,(0,X.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,X.jsxs)(t.h3,{id:`get-the-id-of-the-selected-item-with-onchange`,children:[`Get the ID of the selected item with `,(0,X.jsx)(t.code,{children:`onChange`})]}),`
`,(0,X.jsxs)(t.p,{children:[`With the help of the HTML5 `,(0,X.jsx)(t.code,{children:`data-`}),` API you can define any primitive value (like numbers, strings)
as an attribute on an element.
This data will be available on the `,(0,X.jsx)(t.code,{children:`onChange`}),` event as part of the `,(0,X.jsx)(t.code,{children:`dataset`}),` object of the `,(0,X.jsx)(t.code,{children:`selectedOption`}),`:`]}),`
`,(0,X.jsx)(t.pre,{children:(0,X.jsx)(t.code,{className:`language-jsx`,children:`const data = [
  { id: 1, text: 'Option 1' },
  { id: 2, text: 'Option 2' }
];

const onChange = (event) => {
  // event.detail.selectedOption is a reference to the selected HTML Element
  // dataset contains all attributes that were passed with the data- prefix.
  console.log(event.detail.selectedOption.dataset.id);
};

<Select onChange={onChange}>
  {data.map((item) => (
    <Option key={item.id} data-id={item.id}>
      {item.text}
    </Option>
  ))}
</Select>;
`})}),`
`,(0,X.jsx)(M,{children:z}),`
`,(0,X.jsx)(t.h2,{id:`option`,children:`Option`}),`
`,(0,X.jsx)(A,{of:y}),`
`,(0,X.jsx)(N,{metaOf:S,of:y}),`
`,(0,X.jsx)(t.h2,{id:`optioncustom`,children:`OptionCustom`}),`
`,(0,X.jsx)(A,{of:K}),`
`,(0,X.jsx)(N,{metaOf:S,of:K}),`
`,(0,X.jsx)(t.h2,{id:`optiongroup`,children:`OptionGroup`}),`
`,(0,X.jsx)(A,{of:b}),`
`,(0,X.jsx)(N,{metaOf:S,of:b}),`
`,(0,X.jsx)(L,{})]})}function Y(e={}){let{wrapper:t}={...D(),...e.components};return t?(0,X.jsx)(t,{...e,children:(0,X.jsx)(J,{...e})}):J(e)}var X;function Z(){return(Z=e((()=>{X=d(),E(),O(),I(),v(),q(),C(),R(),x()})))()}Z();export{Y as default};