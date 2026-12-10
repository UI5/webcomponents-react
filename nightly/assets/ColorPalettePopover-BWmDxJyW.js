import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-fnJxBPea.js";import{n,t as r}from"./ColorPaletteItem-sidWgeap.js";import{n as i,r as a,t as o}from"./ColorPalettePopover.stories-DXGLmXdw.js";import{U as s,W as c,_ as l,d as u,n as d,o as f,r as p,u as m}from"./blocks-B8PJCQ27.js";import{b as h,f as g,t as _,u as v}from"./components-BwsefIgS.js";import{n as y,t as b}from"./SubcomponentsSection-esobHq9N.js";function x(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...c(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(u,{of:o}),`
`,(0,C.jsx)(g,{of:o,since:`0.20.0`}),`
`,(0,C.jsx)(`br`,{}),`
`,(0,C.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,C.jsx)(p,{of:i}),`
`,(0,C.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,C.jsx)(h,{of:i}),`
`,(0,C.jsx)(t.h2,{id:`opening-colorpalettepopovers`,children:`Opening ColorPalettePopovers`}),`
`,(0,C.jsxs)(t.p,{children:[`You can open and close the `,(0,C.jsx)(t.code,{children:`ColorPalettePopover`}),` component in a declarative way using the `,(0,C.jsx)(t.code,{children:`open`}),` and `,(0,C.jsx)(t.code,{children:`opener`}),` prop.`]}),`
`,(0,C.jsx)(t.pre,{children:(0,C.jsx)(t.code,{className:`language-jsx`,children:`const ColorPalettePopoverComponent = () => {
  const [showPopover, setShowPopover] = useState(false);
  const buttonRef = useRef(null);
  const onButtonClick = (e) => {
    setShowPopover((prev) => !prev);
  };
  return (
    <>
      <Button ref={buttonRef} onClick={onButtonClick}>
        Open ColorPalettePopover
      </Button>
      <ColorPalettePopover open={showPopover} opener={buttonRef.current}>
        <ColorPaletteItem value="pink" />
        <ColorPaletteItem value="darkblue" />
      </ColorPalettePopover>
    </>
  );
};
`})}),`
`,(0,C.jsx)(m,{children:b}),`
`,(0,C.jsx)(t.h2,{id:`colorpaletteitem`,children:`ColorPaletteItem`}),`
`,(0,C.jsx)(f,{of:r}),`
`,(0,C.jsx)(d,{of:r}),`
`,(0,C.jsx)(v,{})]})}function S(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=t(),s(),_(),l(),a(),y(),n()})))()}w();export{S as default};