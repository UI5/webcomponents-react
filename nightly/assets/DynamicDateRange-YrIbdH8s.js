import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-BNM0xAYU.js";import{i as n,n as r,r as i,t as a}from"./DynamicDateRange.stories-4PaYNCjN.js";import{U as o,W as s,_ as c,d as l,r as u}from"./blocks-C3kB8oWB.js";import{b as d,f,t as p,u as m}from"./components-DNkU256o.js";function h(e){let t={code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,pre:`pre`,...s(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(l,{of:r}),`
`,(0,_.jsx)(f,{of:r}),`
`,(0,_.jsx)(`br`,{}),`
`,(0,_.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,_.jsx)(u,{of:a}),`
`,(0,_.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,_.jsx)(d,{of:a}),`
`,(0,_.jsx)(t.h2,{id:`more-examples`,children:`More examples`}),`
`,(0,_.jsx)(t.h3,{id:`value-change`,children:`Value Change`}),`
`,(0,_.jsx)(u,{of:i}),`
`,(0,_.jsx)(t.h4,{id:`code`,children:`Code`}),`
`,(0,_.jsx)(t.pre,{children:(0,_.jsx)(t.code,{className:`language-tsx`,children:`function DynamicDateRangeComponent() {
  const [selValue, setSelValue] = useState("");
  const [convertedDates, setConvertedDates] = useState("");
  return (
    <>
      <DynamicDateRange
        onChange={(e) => {
          const selectedValue = e.detail.value;
          setSelValue(JSON.stringify(selectedValue));

          const dates = e.currentTarget.toDates(selectedValue);
          setConvertedDates(
            dates.map((date) => date.toLocaleString()).join(" - "),
          );
        }}
      />
      <hr />
      <FlexBox alignItems="Center" gap="0.5rem">
        <Label for="sel-val" showColon>
          Selected Value
        </Label>
        <Input
          id="sel-val"
          readonly
          value={selValue}
          style={{ width: "100%", maxWidth: "400px" }}
        />
      </FlexBox>
      <FlexBox alignItems="Center" gap="0.5rem">
        <Label for="conv-val" showColon>
          Converted Dates
        </Label>
        <Input
          id="conv-val"
          readonly
          value={convertedDates}
          style={{ width: "100%", maxWidth: "400px" }}
        />
      </FlexBox>
    </>
  );
}
`})}),`
`,(0,_.jsx)(m,{})]})}function g(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),o(),p(),c(),n()})))()}v();export{g as default};