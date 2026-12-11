import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-C6rTslso.js";import{n,t as r}from"./Token-BHtIKcPA.js";import{i,n as a,r as o,t as s}from"./Tokenizer.stories-XREyyCbn.js";import{U as c,W as l,_ as u,d,o as f,r as p,u as m}from"./blocks-BIRkgalB.js";import{S as h,b as g,f as _,t as v,u as y}from"./components-CoG2qj6f.js";import{n as b,t as x}from"./SubcomponentsSection-esobHq9N.js";function S(e){let t={code:`code`,h2:`h2`,pre:`pre`,...l(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{of:a}),`
`,(0,w.jsx)(_,{of:a,subComponents:[`Token`],experimental:!0}),`
`,(0,w.jsx)(`br`,{}),`
`,(0,w.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,w.jsx)(p,{of:s}),`
`,(0,w.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,w.jsx)(g,{of:s}),`
`,(0,w.jsx)(t.h2,{id:`more-examples`,children:`More examples`}),`
`,(0,w.jsx)(t.h2,{id:`tokenizer-with-selection--delete-logic`,children:`Tokenizer with selection & delete logic`}),`
`,(0,w.jsx)(p,{of:o}),`
`,(0,w.jsxs)(`details`,{children:[(0,w.jsx)(`summary`,{children:`Show Code`}),(0,w.jsx)(t.pre,{children:(0,w.jsx)(t.code,{className:`language-tsx`,children:`function TokenizerComponent(props) {
  const [countries, setCountries] = useState([
    'Andorra',
    'Bulgaria',
    'Canada',
    'Denmark',
    'Estonia',
    'Fiji',
    'Ghana',
    'India',
    'Japan',
    'Kenya',
    'Luxembourg',
    'Mexico',
    'Nepal',
    'Qatar',
    'Uganda'
  ]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const handleTokenDelete: TokenizerPropTypes['onTokenDelete'] = (e) => {
    const { tokens } = e.detail;
    if (tokens) {
      const tokensToDelete = tokens.map((token) => token.text);
      setCountries((prev) => prev.filter((country) => !tokensToDelete.includes(country)));
      setSelectedCountries([]);
    }
  };
  const handleSelectionChange: TokenizerPropTypes['onSelectionChange'] = (e) => {
    const { tokens } = e.detail;
    if (tokens) {
      const selectedTokens = tokens.map((token) => token.text);
      setSelectedCountries(selectedTokens);
    }
  };
  return (
    <>
      <Tokenizer {...props} onTokenDelete={handleTokenDelete} onSelectionChange={handleSelectionChange}>
        {countries.map((country) => (
          <Token key={country} text={country} />
        ))}
      </Tokenizer>
      <br />
      <div style={{ display: 'flex', gap: '0.2rem' }}>
        <Label showColon>Selected countries</Label>
        <Text>{selectedCountries.join(', ')}</Text>
      </div>
    </>
  );
}
`})})]}),`
`,(0,w.jsx)(m,{children:x}),`
`,(0,w.jsx)(t.h2,{id:`token`,children:`Token`}),`
`,(0,w.jsx)(f,{of:r}),`
`,(0,w.jsx)(h,{metaOf:a,of:r}),`
`,(0,w.jsx)(y,{})]})}function C(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=t(),c(),v(),u(),i(),n(),b()})))()}T();export{C as default};