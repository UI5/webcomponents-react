import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ap as n,Fp as r,Gt as i,Ip as a,Kh as o,Kt as s,Mp as c,Np as l,Pp as u,Zh as d,_p as f,_t as p,bh as m,er as h,f_ as g,ff as _,ft as v,gp as y,gt as b,ht as x,i as S,jp as C,kp as w,mt as T,pt as E,qh as ee,tr as D,vh as O,vp as k,xp as A}from"./iframe-CE5CTs8l.js";import{n as te,t as j}from"./useCurrentTheme-Dzzw9uvC.js";import{n as ne,t as re}from"./useIsRTL-CCpXJQoN.js";import{n as ie,t as M}from"./FlexBox-BH7nRfgZ.js";import{n as ae,t as oe}from"./Label-CyChC-IQ.js";import{i as se,n as ce,r as le,t as ue}from"./SegmentedButtonItem-CjUAt_US.js";import{n as de,t as fe}from"./vertical-grip-DsWdcMqK.js";var pe,N;function P(){return(P=e((()=>{pe=g(),N=(0,pe.createContext)({vertical:!0,reset:!1})})))()}var me,he;function ge(){return(ge=e((()=>{me=`@layer ui5-webcomponents-react{._splitterElement_5jt3n_1{display:flex;overflow:hidden;position:relative;will-change:flex-basis;min-width:0;min-height:0}}`,he={splitterElement:`_splitterElement_5jt3n_1`}})))()}var F,_e,I;function L(){return(L=e((()=>{ee(),l(),C(),f(),x(),F=g(),P(),ge(),_e=A(),I=(0,F.forwardRef)((e,t)=>{let{children:n,style:r,className:i,minSize:a=0,size:s=`auto`,resizable:l,...d}=e,[f,p]=c(t),{vertical:m,reset:h}=(0,F.useContext)(N),g=o()?{width:`min-content`,flex:`1 1 auto`}:{},_=typeof s==`number`?`${s}px`:s,[v,y]=(0,F.useState)(!1),[b,x]=(0,F.useState)(null),S=h?void 0:_===`auto`?b??{flex:`1 0 min-content`,...g}:{flex:`0 1 ${_}`};return k(me,I.displayName),(0,F.useEffect)(()=>{if(_!==`auto`)return;let e=new ResizeObserver(([e])=>{if(e.target.getBoundingClientRect().width!==0&&!v){let t=o()?{width:`unset`}:{};x({flex:`0 0 ${e.target.getBoundingClientRect()[m?`height`:`width`]}px`,...t}),y(!0)}});return p.current&&e.observe(p.current),()=>{e.disconnect()}},[_,v,p,m]),u(()=>{h&&(x(null),y(!1))},[h]),(0,_e.jsx)(`div`,{ref:f,className:T(he.splitterElement,i),style:{minHeight:m&&a?`${a}px`:void 0,minWidth:!m&&a?`${a}px`:void 0,...S,...r},...d,"data-min-size":a,children:n})}),I.displayName=`SplitterElement`;try{I.displayName=`SplitterElement`,I.__docgenInfo={description:"The `SplitterElement` holds the component of the content area. Allowed size values are of the type css property width or\nheight according to the orientation of the `SplitterLayout`. If `size` isn't passed to the element, the width or\nheight of the content area will be calculated automatically according to the size of the given `SplitterLayout`.\nThe `minSize` defines the minimum width or height of the area and is set to 0 when no minimum size is given, so the\ncontent can be completely collapsed.",displayName:`SplitterElement`,filePath:`/home/runner/work/webcomponents-react/webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,methods:[],props:{resizable:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`}],description:"Defines whether a resizer element is displayed.\n\nIf the next `SplitterElement` has the prop `resizable={false}`, no resizer element will be shown after this\n`SplitterElement`. The resizer element is only shown when all siblings of the resizer are resizable.\nDefault value of resizable is `true`.",name:`resizable`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}},size:{defaultValue:{value:'`"auto"`'},declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`}],description:"Defines the initial size of the `SplitterElement`.\n\n__Note:__ In order to preserve the intended design, at least one `SplitterElement` should have a dynamic `size`.",name:`size`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`},required:!1,tags:{default:'`"auto"`'},type:{name:`enum`,raw:`string | number | (string & {})`,value:[{value:`string`},{value:`number`},{value:`string & {}`}]}},minSize:{defaultValue:{value:"`0`"},declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`}],description:"Defines the minimum size of the `SplitterElement`. The resizer element stops when the minimum size is reached.",name:`minSize`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`},required:!1,tags:{default:"`0`"},type:{name:`number`}},children:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`}],description:"Defines the content which is shown inside the `SplitterElement`.",name:`children`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterElement/index.d.ts`,name:`SplitterElementPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`ReactNode | ReactNode[]`,value:[{value:`string`},{value:`number`},{value:`bigint`},{value:`false`},{value:`true`},{value:`ReactElement<unknown, string | JSXElementConstructor<any>>`,description:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.`,fullComment:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.
@template P The type of the props object
@template T The type of the component or tag
@example \`\`\`tsx
const element: ReactElement = <div />;
\`\`\``,tags:{template:`P The type of the props object
T The type of the component or tag`,example:"```tsx\nconst element: ReactElement = <div />;\n```"}},{value:`Iterable<ReactNode>`,description:``,fullComment:``,tags:{}},{value:`ReactPortal`,description:``,fullComment:``,tags:{}},{value:`Promise<AwaitedReactNode>`,description:`Represents the completion of an asynchronous operation`,fullComment:`Represents the completion of an asynchronous operation`,tags:{}},{value:`ReactNode[]`,description:``,fullComment:``,tags:{}}]}},style:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`Element style which will be appended to the most outer element of a component.
Use this prop carefully, some css properties might break the component.`,name:`style`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`CSSProperties`}},className:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`CSS Class Name which will be appended to the most outer element of a component.
Use this prop carefully, overwriting CSS rules might break the component.`,name:`className`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var ve,ye;function be(){return(be=e((()=>{ve=`@layer ui5-webcomponents-react{._splitterLayout_6n3m3_1{--_ui5wcr-SplitterSize:1rem;display:flex;overflow:hidden;position:relative;&[data-splitter-orientation=horizontal]{flex-direction:row;width:100%;&>*{height:100%}}&[data-splitter-orientation=vertical]{flex-direction:column;height:100%;&>*{width:100%}}}}`,ye={splitterLayout:`_splitterLayout_6n3m3_1`}})))()}var xe,Se,Ce;function we(){return(we=e((()=>{O(),xe=`horizontal-grip`,Se=`M1 7h2v2H1V7Zm12 0h2v2h-2V7ZM9 7h2v2H9V7ZM5 7h2v2H5V7Z`,Ce=`0 0 16 16`,m(xe,{pathData:Se,ltr:!1,viewBox:Ce,collection:`SAP-icons-v4`,packageName:`@ui5/webcomponents-icons`})})))()}var Te,Ee,De;function Oe(){return(Oe=e((()=>{O(),Te=`horizontal-grip`,Ee=`M1.5 9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM6 9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-13-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM6 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z`,De=`0 0 16 16`,m(Te,{pathData:Ee,ltr:!1,viewBox:De,collection:`SAP-icons-v5`,packageName:`@ui5/webcomponents-icons`})})))()}var R;function ke(){return(ke=e((()=>{d(),we(),Oe(),R=`horizontal-grip`})))()}var Ae,z;function je(){return(je=e((()=>{Ae=`@layer ui5-webcomponents-react{._splitter_ce1yt_1{touch-action:none;position:relative;display:flex;will-change:flex;background-color:var(--sapShell_Background);align-items:center;justify-content:center;box-sizing:border-box;&[data-splitter-vertical]{&:focus{outline-offset:-.2rem;outline:var(--_ui5wcr_Splitter_BarOutline)}}&[data-splitter-vertical=horizontal]{cursor:col-resize;border-inline:var(--_ui5wcr_Splitter_BarBorderStyle);min-width:var(--_ui5wcr-SplitterSize);width:var(--_ui5wcr-SplitterSize);height:100%;flex-direction:column;&:focus{border-block:var(--_ui5wcr_Splitter_BarBorderHighContrastFix);border-inline:var(--_ui5wcr_Splitter_BarBorderFocus)}._lineAfter_ce1yt_30,._lineBefore_ce1yt_29{background-size:.0625rem 100%;width:var(--_ui5wcr-SplitterSize);height:4rem}._lineBefore_ce1yt_29{background-image:linear-gradient(to top,var(--_ui5wcr_Splitter_ContentBorderColor),#0000)}._icon_ce1yt_38{padding:.5rem 0}._lineAfter_ce1yt_30{background-image:linear-gradient(to bottom,var(--_ui5wcr_Splitter_ContentBorderColor),#0000)}._gripContainer_ce1yt_44{height:2rem;width:1.5rem}._gripButton_ce1yt_48{min-width:1.5rem;height:1.625rem}}&[data-splitter-vertical=vertical]{cursor:row-resize;border-block:var(--_ui5wcr_Splitter_BarBorderStyle);min-height:var(--_ui5wcr-SplitterSize);height:var(--_ui5wcr-SplitterSize);width:100%;flex-direction:row;&:focus{border-block:var(--_ui5wcr_Splitter_BarBorderFocus);border-inline:var(--_ui5wcr_Splitter_BarBorderHighContrastFix)}._lineAfter_ce1yt_30,._lineBefore_ce1yt_29{background-size:100% .0625rem;width:5rem;height:var(--_ui5wcr-SplitterSize)}._lineBefore_ce1yt_29{background-image:linear-gradient(to left,var(--_ui5wcr_Splitter_ContentBorderColor),#0000);&:dir(rtl){background-image:linear-gradient(to right,var(--_ui5wcr_Splitter_ContentBorderColor),#0000)}}._icon_ce1yt_38{padding:0 .5rem}._lineAfter_ce1yt_30{background-image:linear-gradient(to right,var(--_ui5wcr_Splitter_ContentBorderColor),#0000);&:dir(rtl){background-image:linear-gradient(to left,var(--_ui5wcr_Splitter_ContentBorderColor),#0000)}}._gripContainer_ce1yt_44{height:1.5rem;width:2rem}._gripButton_ce1yt_48{height:1.5rem;min-width:1.625rem}}&:hover{._lineAfter_ce1yt_30,._lineBefore_ce1yt_29{flex-grow:1;transition:all .1s ease-in}}}._gripContainer_ce1yt_44{display:flex;justify-content:center;align-items:center;z-index:1}._gripButton_ce1yt_48{cursor:inherit;&:active{z-index:2}}._icon_ce1yt_38{box-sizing:initial;color:var(--_ui5wcr_Splitter_IconColor)}._lineAfter_ce1yt_30,._lineBefore_ce1yt_29{background-position:50%;background-repeat:no-repeat}}`,z={splitter:`_splitter_ce1yt_1`,lineBefore:`_lineBefore_ce1yt_29`,lineAfter:`_lineAfter_ce1yt_30`,icon:`_icon_ce1yt_38`,gripContainer:`_gripContainer_ce1yt_44`,gripButton:`_gripButton_ce1yt_48`}})))()}var B,V,Me,Ne,H;function Pe(){return(Pe=e((()=>{s(),ke(),fe(),j(),r(),re(),C(),f(),B=g(),y(),E(),D(),je(),V=A(),Me={start:`top`,startUppercase:`Top`,end:`bottom`,position:`Y`,positionRect:`y`,size:`height`,min:`minHeight`,offset:`offsetY`},Ne={start:`left`,startUppercase:`Left`,end:`right`,position:`X`,positionRect:`x`,size:`width`,min:`minWidth`,offset:`offsetX`},H=(0,B.forwardRef)((e,t)=>{let{vertical:n,onResize:r}=e,o=a(`@ui5/webcomponents-react`),[s,l]=c(t),u=ne(l),d=(0,B.useRef)(null);k(Ae,H.displayName);let f=(0,B.useRef)(null),p=(0,B.useRef)(null),m=(0,B.useRef)(null),g=(0,B.useRef)(null),y=(0,B.useRef)(0),b=n?Me:Ne,[x,S]=(0,B.useState)(!1),C=u&&!n?[`nextSibling`,`previousSibling`]:[`previousSibling`,`nextSibling`],w=(0,B.useRef)(null),T=(e,t)=>{w.current&&cancelAnimationFrame(w.current),typeof r==`function`&&(w.current=requestAnimationFrame(()=>{let n=u?t:e,i=u?e:t,a=l.current.getBoundingClientRect()[b.size];r({areas:[{size:n.getBoundingClientRect()?.[b.size]+a,area:n},{size:i.getBoundingClientRect()?.[b.size]+(i.nextElementSibling===null?0:a),area:i}],splitter:l.current}),w.current=null}))},E=e=>{let t=y.current,n=l.current[C[0]],r=l.current[C[1]],i=x===`touch`?e.touches[0][`client${b.position}`]:e[`client${b.position}`],a=i-d.current,o=l.current.getBoundingClientRect()[b.size],s=a<0,c=()=>{n.style.flex=`0 0 ${f.current+a}px`,r.nextSibling&&f.current+a>0&&(r.style.flex=`0 0 ${p.current-a}px`),T(n,r)};f.current+a>0&&i+(o-t)<=g.current&&(parseInt(n.dataset.minSize,10)<=f.current+a&&s&&c(),p.current-a>=parseInt(r.dataset.minSize,10)&&!s&&c()),!r[C[1]]&&!u&&(r.style.flex=`1 0 0px`)},ee=(e,t)=>{if(!l.current)return;let n=l.current[C[0]],r=l.current[C[1]],i=l.current[C[0]].getBoundingClientRect(),a=l.current[C[1]].getBoundingClientRect(),o=t?Math.round(e.changedTouches[0][`client${b.position}`]):e[`client${b.position}`];!l.current.contains(e.target)&&o-l.current[`offset${b.startUppercase}`]+1<0&&(n.style.flex=`0 0 0px`,n.style?.[b.min]?r.style.flex=`0 0 ${a?.[b.size]+(i?.[b.size]-n.style?.[b.min].replace(`px`,``))}px`:r.style.flex=`0 0 ${a?.[b.size]+i?.[b.size]}px`,T(n,r)),g.current<o&&(r.style.flex=`0 0 0px`,r.style?.[b.min]?n.style.flex=`0 0 ${i?.[b.size]+(a?.[b.size]-r.style?.[b.min].replace(`px`,``))}px`:n.style.flex=`0 0 ${i?.[b.size]+a?.[b.size]}px`,T(n,r))},D=e=>{(e.type!==`pointerdown`||e.pointerType===`touch`)&&(e.currentTarget.focus(),e.preventDefault(),S(e.pointerType??`mouse`),y.current=e.nativeEvent[b.offset],m.current=l.current[C[0]].getBoundingClientRect()?.[b.end],l.current[C[1]][C[1]]?g.current=l.current[C[1]][C[1]].getBoundingClientRect()?.[b.start]:g.current=l.current.parentElement.getBoundingClientRect()[b.end],f.current=l.current[C[0]].getBoundingClientRect()?.[b.size],p.current=l.current[C[1]].getBoundingClientRect()?.[b.size],d.current=e[`client${b.position}`])},O=e=>{let t=e.code??e.key;if(t===`ArrowRight`||t===`ArrowLeft`||t===`ArrowUp`||t===`ArrowDown`){e.preventDefault();let n=l.current[C[0]],r=l.current[C[1]];(t===`ArrowLeft`||t===`ArrowUp`)&&(r=l.current[C[0]],n=l.current[C[1]]);let i=r.style[b.min]?r.getBoundingClientRect()?.[b.size]-Number(r.style[b.min].replace(`px`,``)):r.getBoundingClientRect()?.[b.size];if(document.activeElement===l.current){let e=i>=20?20:i,a=n.getBoundingClientRect()?.[b.size],o=r.getBoundingClientRect()?.[b.size];r.style.flex=`0 0 ${o-e}px`,n.style.flex=`0 0 ${a+e}px`,t===`ArrowLeft`||t===`ArrowUp`?T(r,n):T(n,r)}}},A=e=>{ee(e,x===`touch`),S(!1)};(0,B.useEffect)(()=>{let e=()=>{x===`touch`?(document.removeEventListener(`touchmove`,E),document.removeEventListener(`touchend`,A)):(document.removeEventListener(`mouseup`,A),document.removeEventListener(`mousemove`,E))};return x?x===`touch`?(document.addEventListener(`touchmove`,E),document.addEventListener(`touchend`,A)):(document.addEventListener(`mousemove`,E),document.addEventListener(`mouseup`,A)):e(),()=>{e()}},[x]);let j=te(),re=j===`sap_fiori_3_hcb`||j===`sap_fiori_3_hcw`||j===`sap_horizon_hcb`||j===`sap_horizon_hcw`||j===`sap_horizon_hc_auto`;return(0,V.jsxs)(`div`,{className:z.splitter,tabIndex:0,onKeyDown:O,onPointerDown:D,onMouseDown:D,ref:s,role:`separator`,"data-splitter-vertical":n?`vertical`:`horizontal`,title:o.getText(_),"aria-orientation":n?`vertical`:`horizontal`,"aria-label":o.getText(_),children:[(0,V.jsx)(`div`,{className:z.lineBefore}),(0,V.jsx)(`div`,{className:z.gripContainer,children:re?(0,V.jsx)(v,{className:z.gripButton,tabIndex:-1,icon:n?R:de,design:i.Transparent,"data-component-name":`SplitterLayoutSplitterGrip`}):(0,V.jsx)(h,{className:z.icon,name:n?R:de,"data-component-name":`SplitterLayoutSplitterGrip`})}),(0,V.jsx)(`div`,{className:z.lineAfter})]})}),H.displayName=`Splitter`;try{H.displayName=`Splitter`,H.__docgenInfo={description:``,displayName:`Splitter`,filePath:`/home/runner/work/webcomponents-react/webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,methods:[],props:{height:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`}],description:``,name:`height`,parent:{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`},required:!0,tags:{},type:{name:`enum`,raw:`string | number`,value:[{value:`string`},{value:`number`}]}},width:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`}],description:``,name:`width`,parent:{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`},required:!0,tags:{},type:{name:`enum`,raw:`string | number`,value:[{value:`string`},{value:`number`}]}},vertical:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`}],description:``,name:`vertical`,parent:{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`},required:!0,tags:{},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}},onResize:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`}],description:``,name:`onResize`,parent:{fileName:`webcomponents-react/packages/main/dist/components/Splitter/index.d.ts`,name:`SplitterPropTypes`},required:!0,tags:{},type:{name:`(e: OnResizeParam) => void`}}},tags:{}}}catch{}})))()}var U,Fe,W;function Ie(){return(Ie=e((()=>{U=g(),Pe(),Fe=A(),W=e=>(0,U.useMemo)(()=>{if((0,U.isValidElement)(e?.children))return e?.children;let t=U.Children.toArray(e?.children).filter(U.isValidElement),n=0,r=[];return t.forEach((i,a)=>{let o=t[a+n],s=Object.prototype.hasOwnProperty.call(o.props,`minSize`)?o.props.minSize:0;if(t.length-n-1>a&&(o.props.resizable||o.props.resizable===void 0)&&s!==void 0)t.splice(a+n+1,0,(0,Fe.jsx)(H,{height:e?.height,width:e?.width,vertical:e?.vertical,onResize:e?.onResize},`splitter${a}`)),r.push(a+1+n-1),++n;else if(a>0&&o?.props.resizable===!1){let e=t.findIndex(e=>e===o)-1;t[e].props.minSize===void 0&&t.splice(e,1),r.pop(),--n}}),r.forEach(e=>{let n=t[e]?.props?.size,r=typeof n==`number`?`${n}px`:n;n&&n!==`auto`&&(t[e]=(0,U.cloneElement)(t[e],{size:`calc(${r} - var(--_ui5wcr-SplitterSize))`}))}),t},[e]);try{W.displayName=`useConcatSplitterElements`,W.__docgenInfo={description:``,displayName:`useConcatSplitterElements`,filePath:`/home/runner/work/webcomponents-react/webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,methods:[],props:{width:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`}],description:``,name:`width`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`},required:!0,tags:{},type:{name:`enum`,raw:`Width<string | number>`,value:[{value:`string`},{value:`number`},{value:`string & {}`}]}},height:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`}],description:``,name:`height`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`},required:!0,tags:{},type:{name:`enum`,raw:`Height<string | number>`,value:[{value:`string`},{value:`number`},{value:`string & {}`}]}},vertical:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`}],description:``,name:`vertical`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`},required:!0,tags:{},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}},onResize:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`}],description:``,name:`onResize`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/useConcatSplitterElements.d.ts`,name:`ConcatSplitterElements`},required:!0,tags:{},type:{name:`(e: OnResizeParam) => void`}}},tags:{}}}catch{}})))()}var G,K,q;function Le(){return(Le=e((()=>{n(),f(),C(),x(),G=g(),P(),be(),Ie(),K=A(),q=(0,G.forwardRef)((e,t)=>{let{vertical:n,children:r,title:i,style:a,className:o,options:s,onResize:l,...u}=e,[d,f]=c(t),[p,m]=(0,G.useState)(void 0),h=(0,G.useRef)({width:void 0,height:void 0}),g=(0,G.useRef)(!0),_=(0,G.useRef)(!0),v=W({children:r??[],width:a?.width,height:a?.height,vertical:n,onResize:l});return k(ve,q.displayName),(0,G.useEffect)(()=>{!g.current&&s?.resetOnChildrenChange&&m(!0),g.current=!1},[r,s?.resetOnChildrenChange]),(0,G.useEffect)(()=>{_.current||m(!0),_.current=!1},s?.resetOnCustomDepsChange??[]),(0,G.useEffect)(()=>{if(s?.resetOnSizeChange){let e=new ResizeObserver(w(([e])=>{let t=e.target.getBoundingClientRect();!n&&t.width!==h.current.width?(h.current.width=t.width,m(!0)):n&&t.height!==h.current.height&&(h.current.height=t.height,m(!0))},60));return e.observe(f.current),()=>{e.disconnect()}}},[n,s?.resetOnSizeChange,f]),(0,G.useEffect)(()=>{p&&m(!1)},[p]),(0,K.jsx)(N.Provider,{value:{vertical:n,reset:p},children:(0,K.jsx)(`div`,{style:{flexDirection:n?`column`:`row`,...a},title:i,...u,className:T(ye.splitterLayout,o),ref:d,"data-splitter-vertical":n,children:v})})}),q.displayName=`SplitterLayout`;try{q.displayName=`SplitterLayout`,q.__docgenInfo={description:"A layout that contains several content areas. The content that is added to the `SplitterLayout` should be wrapped\ninto 0-n `SplitterElement`s which define the size and size constraints of the content area.\nThe orientation of the `SplitterLayout` can be set to horizontal (default) or vertical. All content areas of the\nlayout will be arranged in that way. In order to split vertically and horizontally at the same time, splitters need\nto be nested.\nBy adding or changing `SplitterElement`s to the `SplitterLayout` that make up the content areas, the size can be changed\nprogrammatically. Additionally, the content areas can be made non-resizable individually and a minimal size (in px)\ncan be set.\nThe splitter bars are focusable to enable resizing of the content areas via keyboard. The size of the content areas\ncan be manipulated when the splitter bar is focused and Left/Down/Right/Up are pressed.\n\n__Note:__ In order to preserve the intended design, at least one `SplitterElement` should have a dynamic `size`.",displayName:`SplitterLayout`,filePath:`/home/runner/work/webcomponents-react/webcomponents-react/packages/main/dist/components/SplitterLayout/index.d.ts`,methods:[],props:{vertical:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`}],description:"Controls if a vertical or horizontal `SplitterLayout` is rendered.",name:`vertical`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`boolean`,value:[{value:`false`},{value:`true`}]}},children:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`}],description:`The content areas (optional) to be split. The control will show n-1 splitter bars between n controls in this aggregation.`,name:`children`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`},required:!1,tags:{},type:{name:`enum`,raw:`SplitterLayoutChild | SplitterLayoutChild[]`,value:[{value:`false`},{value:`ReactElement<SplitterElementPropTypes, string | JSXElementConstructor<any>>`,description:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.`,fullComment:`Represents a JSX element.

Where {@link ReactNode} represents everything that can be rendered, \`ReactElement\`
only represents JSX.
@template P The type of the props object
@template T The type of the component or tag
@example \`\`\`tsx
const element: ReactElement = <div />;
\`\`\``,tags:{template:`P The type of the props object
T The type of the component or tag`,example:"```tsx\nconst element: ReactElement = <div />;\n```"}},{value:`SplitterLayoutChild[]`,description:``,fullComment:``,tags:{}}]}},options:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`}],description:`Defines options to customize the behavior of the SplitterLayout.`,name:`options`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`},required:!1,tags:{},type:{name:`SplitterLayoutOptions`}},onResize:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`}],description:`Fired when contents are resized.

__Note:__
- Resize events can fire many times in quick succession, it’s therefore strongly recommended to debounce your handler if you’re updating React state or causing other expensive operations.
- The \`areas\` array reflects the logical position of the \`SplitterElement\`s relative to the "Splitter".`,name:`onResize`,parent:{fileName:`webcomponents-react/packages/main/dist/components/SplitterLayout/types.d.ts`,name:`SplitterLayoutPropTypes`},required:!1,tags:{},type:{name:`(e: OnResizeParam) => void`}},className:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`CSS Class Name which will be appended to the most outer element of a component.
Use this prop carefully, overwriting CSS rules might break the component.`,name:`className`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`}],description:`Element style which will be appended to the most outer element of a component.
Use this prop carefully, some css properties might break the component.`,name:`style`,parent:{fileName:`webcomponents-react/packages/base/dist/internal/types/CommonProps.d.ts`,name:`CommonProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}})))()}var J,Y;function Re(){return(Re=e((()=>{ie(),p(),J=A(),Y=({text:e,background:t=`transparent`})=>(0,J.jsx)(M,{style:{height:`100%`,width:`100%`,background:t},alignItems:`Center`,justifyContent:`Center`,children:(0,J.jsx)(b,{children:e})})})))()}var ze=t({Default:()=>Z,LimitedAreas:()=>Q,Nested:()=>$,__namedExportsOrder:()=>He,default:()=>Ve}),Be,X,Ve,Z,Q,$,He;function Ue(){return(Ue=e((()=>{Re(),S(),Be=g(),E(),ie(),ae(),se(),ce(),L(),p(),Le(),X=A(),Ve={title:`Layouts & Floorplans / SplitterLayout`,component:q,argTypes:{children:{control:{disable:!0}}},args:{style:{width:`100%`,height:`800px`}},parameters:{chromatic:{delay:1e3,diffThreshold:.4}},tags:[`package:@ui5/webcomponents-react`]},Z={parameters:{chromatic:{diffThreshold:.6}},render(e){return(0,X.jsxs)(q,{...e,children:[(0,X.jsx)(I,{children:(0,X.jsx)(M,{style:{height:`100%`,width:`100%`},alignItems:`Center`,justifyContent:`Center`,children:(0,X.jsx)(b,{children:`Content 1`})})}),(0,X.jsx)(I,{children:(0,X.jsx)(M,{style:{height:`100%`,width:`100%`},alignItems:`Center`,justifyContent:`Center`,children:(0,X.jsx)(b,{style:{whiteSpace:`pre-line`},children:`Content 2
            with
            multi
            lines
            `})})}),(0,X.jsx)(I,{children:(0,X.jsx)(M,{style:{height:`100%`,width:`100%`},alignItems:`Center`,justifyContent:`Center`,children:(0,X.jsx)(b,{children:`Content 3 with long text: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."`})})}),(0,X.jsx)(I,{children:(0,X.jsx)(M,{style:{height:`100%`,width:`100%`},alignItems:`Center`,justifyContent:`Center`,children:(0,X.jsx)(b,{children:`Content 4`})})})]})}},Q={render(e){return(0,X.jsxs)(q,{...e,children:[(0,X.jsx)(I,{size:`10%`,children:(0,X.jsx)(Y,{text:`Content 1 - (size: 10%)`,background:`cadetblue`})}),(0,X.jsx)(I,{children:(0,X.jsx)(Y,{text:`Content 2`,background:`skyblue`})}),(0,X.jsx)(I,{minSize:200,children:(0,X.jsx)(Y,{text:`Content 3 (minSize: 200)`,background:`lightblue`})}),(0,X.jsx)(I,{children:(0,X.jsx)(Y,{text:`Content 4`,background:`paleturquoise`})}),(0,X.jsx)(I,{children:(0,X.jsx)(Y,{text:`Content 5`,background:`lightskyblue`})}),(0,X.jsx)(I,{resizable:!1,size:`150px`,children:(0,X.jsx)(Y,{text:`Content 6 (not resizable - size: 150px)`,background:`powderblue`})}),(0,X.jsx)(I,{children:(0,X.jsx)(Y,{text:`Content 7`,background:`aliceblue`})}),(0,X.jsx)(I,{children:(0,X.jsx)(Y,{text:`Content 8`,background:`lightsteelblue`})})]})}},$={parameters:{chromatic:{disableSnapshot:!0}},render(e){let[t,n]=(0,Be.useState)(e.vertical);return(0,Be.useEffect)(()=>{n(e.vertical)},[e.vertical]),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(M,{direction:`Column`,children:[(0,X.jsx)(oe,{showColon:!0,children:`Orientation of outer SplitterLayout`}),(0,X.jsxs)(le,{onSelectionChange:e=>{n(e.detail.selectedItems[0].textContent===`Vertical`)},children:[(0,X.jsx)(ue,{pressed:!t,children:`Horizontal`}),(0,X.jsx)(ue,{pressed:t,children:`Vertical`})]})]}),(0,X.jsx)(`br`,{}),(0,X.jsx)(`br`,{}),(0,X.jsxs)(q,{style:e.style,vertical:t,children:[(0,X.jsx)(I,{size:`40%`,children:(0,X.jsxs)(M,{direction:`Column`,style:{width:`100%`,height:`100%`},children:[(0,X.jsx)(v,{style:{width:`100%`},children:`Content 1`}),(0,X.jsxs)(q,{style:{height:`100%`},children:[(0,X.jsx)(I,{style:{background:`lightblue`},size:`auto`,children:(0,X.jsx)(v,{children:`Content 2`})}),(0,X.jsx)(I,{style:{background:`skyblue`},size:`10%`,children:(0,X.jsx)(v,{"data-auto":!0,children:`Content 3`})}),(0,X.jsx)(I,{style:{background:`cadetblue`},size:`auto`,children:(0,X.jsx)(v,{children:`Content 4`})}),(0,X.jsx)(I,{style:{background:`lightskyblue`},size:`60%`,children:(0,X.jsxs)(M,{direction:`Column`,style:{width:`100%`},children:[(0,X.jsx)(v,{style:{width:`100%`},children:`Content 5`}),(0,X.jsxs)(q,{style:{height:`100%`},children:[(0,X.jsx)(I,{style:{background:`#E29713`},children:(0,X.jsx)(v,{children:`Content 6`})}),(0,X.jsx)(I,{size:`50%`,children:(0,X.jsxs)(M,{direction:`Column`,style:{width:`100%`,height:`100%`},children:[(0,X.jsx)(v,{style:{width:`100%`},children:`Content 7`}),(0,X.jsxs)(q,{vertical:!0,style:{height:`100%`},children:[(0,X.jsx)(I,{style:{background:`lightgrey`},size:`50%`,children:(0,X.jsx)(v,{children:`Content 8`})}),(0,X.jsx)(I,{style:{background:`grey`},size:`50%`,children:(0,X.jsx)(v,{children:`Content 9`})})]})]})}),(0,X.jsx)(I,{style:{background:`#D3A95E`},children:(0,X.jsx)(v,{children:`Content 10`})})]})]})})]})]})}),(0,X.jsx)(I,{size:`20%`,children:(0,X.jsx)(v,{style:{width:`100%`},children:`Content 11`})}),(0,X.jsx)(I,{children:(0,X.jsxs)(M,{direction:`Column`,style:{width:`100%`},children:[(0,X.jsx)(v,{style:{width:`100%`},children:`Content 12`}),(0,X.jsxs)(q,{style:{height:`100%`},children:[(0,X.jsx)(I,{style:{background:`forestgreen`},size:`15%`,children:(0,X.jsx)(v,{children:`Content 13`})}),(0,X.jsx)(I,{style:{background:`darkgreen`},size:`15%`,children:(0,X.jsx)(v,{children:`Content 14`})}),(0,X.jsx)(I,{style:{background:`olive`},resizable:!1,size:`40%`,children:(0,X.jsx)(v,{children:`Content 15`})}),(0,X.jsx)(I,{style:{background:`green`},size:`15%`,children:(0,X.jsx)(v,{children:`Content 16`})}),(0,X.jsx)(I,{style:{background:`seagreen`},size:`15%`,children:(0,X.jsx)(v,{children:`Content 17`})})]})]})})]})]})}},He=[`Default`,`LimitedAreas`,`Nested`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      diffThreshold: 0.6
    }
  },
  render(args) {
    return <SplitterLayout {...args}>
        <SplitterElement>
          <FlexBox style={{
          height: '100%',
          width: '100%'
        }} alignItems="Center" justifyContent="Center">
            <Text>Content 1</Text>
          </FlexBox>
        </SplitterElement>
        <SplitterElement>
          <FlexBox style={{
          height: '100%',
          width: '100%'
        }} alignItems="Center" justifyContent="Center">
            <Text style={{
            whiteSpace: 'pre-line'
          }}>{\`Content 2
            with
            multi
            lines
            \`}</Text>
          </FlexBox>
        </SplitterElement>
        <SplitterElement>
          <FlexBox style={{
          height: '100%',
          width: '100%'
        }} alignItems="Center" justifyContent="Center">
            <Text>
              Content 3 with long text: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod
              tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et
              justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor
              sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt
              ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et
              ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
            </Text>
          </FlexBox>
        </SplitterElement>
        <SplitterElement>
          <FlexBox style={{
          height: '100%',
          width: '100%'
        }} alignItems="Center" justifyContent="Center">
            <Text>Content 4</Text>
          </FlexBox>
        </SplitterElement>
      </SplitterLayout>;
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render(args) {
    return <SplitterLayout {...args}>
        <SplitterElement size="10%">
          <SplitterElementContent text="Content 1 - (size: 10%)" background="cadetblue" />
        </SplitterElement>
        <SplitterElement>
          <SplitterElementContent text="Content 2" background="skyblue" />
        </SplitterElement>
        <SplitterElement minSize={200}>
          <SplitterElementContent text="Content 3 (minSize: 200)" background="lightblue" />
        </SplitterElement>
        <SplitterElement>
          <SplitterElementContent text="Content 4" background="paleturquoise" />
        </SplitterElement>
        <SplitterElement>
          <SplitterElementContent text="Content 5" background="lightskyblue" />
        </SplitterElement>
        <SplitterElement resizable={false} size="150px">
          <SplitterElementContent text="Content 6 (not resizable - size: 150px)" background="powderblue" />
        </SplitterElement>
        <SplitterElement>
          <SplitterElementContent text="Content 7" background="aliceblue" />
        </SplitterElement>
        <SplitterElement>
          <SplitterElementContent text="Content 8" background="lightsteelblue" />
        </SplitterElement>
      </SplitterLayout>;
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render(args) {
    const [vertical, setVertical] = useState(args.vertical);
    const handleChange = e => {
      setVertical(e.detail.selectedItems[0].textContent === 'Vertical');
    };
    useEffect(() => {
      setVertical(args.vertical);
    }, [args.vertical]);
    return <>
        {!isChromatic && <FlexBox direction="Column">
            <Label showColon>Orientation of outer SplitterLayout</Label>
            <SegmentedButton onSelectionChange={handleChange}>
              <SegmentedButtonItem pressed={!vertical}>Horizontal</SegmentedButtonItem>
              <SegmentedButtonItem pressed={vertical}>Vertical</SegmentedButtonItem>
            </SegmentedButton>
          </FlexBox>}
        <br />
        <br />
        <SplitterLayout style={args.style} vertical={vertical}>
          <SplitterElement size="40%">
            <FlexBox direction="Column" style={{
            width: '100%',
            height: '100%'
          }}>
              <Button style={{
              width: '100%'
            }}>Content 1</Button>
              <SplitterLayout style={{
              height: '100%'
            }}>
                <SplitterElement style={{
                background: 'lightblue'
              }} size="auto">
                  <Button>Content 2</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'skyblue'
              }} size="10%">
                  <Button data-auto>Content 3</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'cadetblue'
              }} size="auto">
                  <Button>Content 4</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'lightskyblue'
              }} size="60%">
                  <FlexBox direction="Column" style={{
                  width: '100%'
                }}>
                    <Button style={{
                    width: '100%'
                  }}>Content 5</Button>
                    <SplitterLayout style={{
                    height: '100%'
                  }}>
                      <SplitterElement style={{
                      background: '#E29713'
                    }}>
                        <Button>Content 6</Button>
                      </SplitterElement>
                      <SplitterElement size="50%">
                        <FlexBox direction="Column" style={{
                        width: '100%',
                        height: '100%'
                      }}>
                          <Button style={{
                          width: '100%'
                        }}>Content 7</Button>
                          <SplitterLayout vertical={true} style={{
                          height: '100%'
                        }}>
                            <SplitterElement style={{
                            background: 'lightgrey'
                          }} size="50%">
                              <Button>Content 8</Button>
                            </SplitterElement>
                            <SplitterElement style={{
                            background: 'grey'
                          }} size="50%">
                              <Button>Content 9</Button>
                            </SplitterElement>
                          </SplitterLayout>
                        </FlexBox>
                      </SplitterElement>
                      <SplitterElement style={{
                      background: '#D3A95E'
                    }}>
                        <Button>Content 10</Button>
                      </SplitterElement>
                    </SplitterLayout>
                  </FlexBox>
                </SplitterElement>
              </SplitterLayout>
            </FlexBox>
          </SplitterElement>
          <SplitterElement size="20%">
            <Button style={{
            width: '100%'
          }}>Content 11</Button>
          </SplitterElement>
          <SplitterElement>
            <FlexBox direction="Column" style={{
            width: '100%'
          }}>
              <Button style={{
              width: '100%'
            }}>Content 12</Button>
              <SplitterLayout style={{
              height: '100%'
            }}>
                <SplitterElement style={{
                background: 'forestgreen'
              }} size="15%">
                  <Button>Content 13</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'darkgreen'
              }} size="15%">
                  <Button>Content 14</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'olive'
              }} resizable={false} size="40%">
                  <Button>Content 15</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'green'
              }} size="15%">
                  <Button>Content 16</Button>
                </SplitterElement>
                <SplitterElement style={{
                background: 'seagreen'
              }} size="15%">
                  <Button>Content 17</Button>
                </SplitterElement>
              </SplitterLayout>
            </FlexBox>
          </SplitterElement>
        </SplitterLayout>
      </>;
  }
}`,...$.parameters?.docs?.source}}}})))()}export{Ue as a,ze as i,Q as n,I as o,$ as r,L as s,Z as t};