import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-DR_oqdne.js";import{U as n,W as r,_ as i,r as a}from"./blocks-Wkqz4X91.js";function o(e){let t={h3:`h3`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t.h3,{id:`with-stack-aggregate-totals`,children:`With Stack Aggregate Totals`}),`
`,(0,c.jsx)(`p`,{children:e.description}),`
`,(0,c.jsx)(a,{of:e.of})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),i()})))()}function u(e){let t={code:`code`,h3:`h3`,pre:`pre`,...r(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(t.h3,{id:`with-custom-tooltip-total`,children:`With Custom Tooltip Total`}),`
`,(0,f.jsx)(`p`,{children:e.description}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-jsx`,children:`import { ThemingParameters } from '@ui5/webcomponents-react-base/ThemingParameters';
import { DefaultTooltipContent } from 'recharts';

const stackedAccessors = new Set(['users', 'sessions']);

const CustomTooltipContent = (props) => {
  const { payload, ...rest } = props;
  if (!payload?.length) {
    return <DefaultTooltipContent {...rest} payload={payload} />;
  }
  const stackedEntries = payload.filter((entry) => stackedAccessors.has(entry.dataKey));
  if (!stackedEntries.length) {
    return <DefaultTooltipContent {...rest} payload={payload} />;
  }
  const total = stackedEntries.reduce((sum, entry) => sum + (Number(entry.value) || 0), 0);
  const augmentedPayload = [
    ...payload,
    {
      name: \`Total (\${stackedEntries.map((entry) => entry.name).join(' + ')})\`,
      value: total,
      color: ThemingParameters.sapTextColor,
    },
  ];
  return (
    <DefaultTooltipContent
      {...rest}
      payload={augmentedPayload}
      wrapperClassName="custom-stacked-tooltip"
    />
  );
};

// CSS: bold the Total row (last item)
// .custom-stacked-tooltip .recharts-tooltip-item:last-child { font-weight: bold; }

<MyChart
  {...props}
  tooltipConfig={{
    content: <CustomTooltipContent />
  }}
/>
`})}),`
`,(0,f.jsx)(a,{of:e.of})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),i()})))()}export{l as i,p as n,s as r,d as t};