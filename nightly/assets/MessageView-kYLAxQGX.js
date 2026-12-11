import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{xp as t}from"./iframe-fasZtaAW.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c}from"./MessageView.stories-HYmeV9uo.js";import{n as l,t as u}from"./MessageViewButton-W7U2qUBj.js";import{U as d,W as f,_ as p,d as m,o as h,r as g,u as _}from"./blocks-C3Y1TB3p.js";import{S as v,b as y,f as b,t as x,u as S}from"./components-BH3JOvXD.js";import{n as C,t as w}from"./SubcomponentsSection-esobHq9N.js";function T(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...f(),...e.components};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(m,{of:o}),`
`,(0,D.jsx)(b,{of:o,subComponents:[`MessageItem`,`MessageViewButton`]}),`
`,(0,D.jsx)(t.h2,{id:`example`,children:`Example`}),`
`,(0,D.jsx)(g,{of:c}),`
`,(0,D.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,D.jsx)(y,{of:c}),`
`,(0,D.jsx)(t.h2,{id:`methods`,children:`Methods`}),`
`,(0,D.jsx)(t.p,{children:`This component exposes public methods. You can invoke them directly on the instance of the component, e.g. by using React Refs.`}),`
`,(0,D.jsxs)(t.table,{children:[(0,D.jsx)(t.thead,{children:(0,D.jsxs)(t.tr,{children:[(0,D.jsx)(t.th,{children:`Name`}),(0,D.jsx)(t.th,{children:`Parameters`}),(0,D.jsx)(t.th,{children:`Description`})]})}),(0,D.jsx)(t.tbody,{children:(0,D.jsxs)(t.tr,{children:[(0,D.jsx)(t.td,{children:(0,D.jsx)(t.strong,{children:(0,D.jsx)(t.code,{children:`navigateBack`})})}),(0,D.jsx)(t.td,{children:`—`}),(0,D.jsx)(t.td,{children:`Navigates back to the list view if you are in the details view of a message`})]})})]}),`
`,(0,D.jsx)(t.h2,{id:`usage-notes`,children:`Usage Notes`}),`
`,(0,D.jsxs)(t.p,{children:[`The `,(0,D.jsx)(t.code,{children:`MessageView`}),` can be used in several scenarios, but most likely in Dialogs or Popovers.`]}),`
`,(0,D.jsxs)(t.p,{children:[`If used in a Popover it is recommended that the `,(0,D.jsx)(t.code,{children:`MessageViewButton`}),` is used as an opener.
The `,(0,D.jsx)(t.code,{children:`type`}),` of the button should always reflect the highest severity (Error -> Warning -> Success -> Information).`]}),`
`,(0,D.jsxs)(t.p,{children:[`If the `,(0,D.jsx)(t.code,{children:`MessageView`}),` is used in a standalone way, you can set the prop `,(0,D.jsx)(t.code,{children:`showDetailsPageHeader`}),` to `,(0,D.jsx)(t.code,{children:`true`}),`.
This will add a bar to the details page where a back button is contained.`]}),`
`,(0,D.jsxs)(t.p,{children:[`When used in a `,(0,D.jsx)(t.code,{children:`Dialog`}),` or a `,(0,D.jsx)(t.code,{children:`Popover`}),`, we recommend not setting the `,(0,D.jsx)(t.code,{children:`showDetailsPageHeader`}),` prop but rather listen
to the `,(0,D.jsx)(t.code,{children:`onItemSelect`}),` event and add a back button to your Dialog or Popover header and use the `,(0,D.jsx)(t.code,{children:`navigateBack()`}),` method
to get back to the list view.`]}),`
`,(0,D.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,D.jsxs)(t.p,{children:[`When the details page is opened, `,(0,D.jsx)(t.code,{children:`MessageView`}),` announces the opened message (its value state and title) to screen readers and, with `,(0,D.jsx)(t.code,{children:`showDetailsPageHeader={true}`}),`, also handles focus for the details page.`]}),`
`,(0,D.jsxs)(t.p,{children:[`With `,(0,D.jsx)(t.code,{children:`showDetailsPageHeader={false}`}),`, focus is not managed, so the details page needs to be made accessible manually — e.g. move focus to an interactive element (such as a back button) and provide any additional information for assistive technologies in the `,(0,D.jsx)(t.code,{children:`onItemSelect`}),` handler (see the example below).`]}),`
`,(0,D.jsx)(t.h2,{id:`more-examples`,children:`More Examples`}),`
`,(0,D.jsx)(t.h3,{id:`messageview-in-a-dialog`,children:`MessageView in a Dialog`}),`
`,(0,D.jsx)(g,{of:i}),`
`,(0,D.jsxs)(t.p,{children:[`Sample Code: `,(0,D.jsx)(t.em,{children:`(Button and Dialog opening are omitted here)`})]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-tsx`,children:`function MyComponent() {
  const messageViewRef = useRef<MessageViewDomRef>(null);
  const backBtnRef = useRef<ButtonDomRef>(null);
  const [isOnDetailsPage, setIsOnDetailsPage] = useState(false);
  return (
    <Dialog
      resizable
      style={{ width: '500px' }}
      className="modal-without-padding"
      onClose={() => {
        messageViewRef.current.navigateBack();
      }}
      header={
        <Bar
          startContent={
            <FlexBox alignItems={FlexBoxAlignItems.Center}>
              {isOnDetailsPage && (
                <Button
                  ref={backBtnRef}
                  icon="slim-arrow-left"
                  design={ButtonDesign.Transparent}
                  onClick={() => {
                    setIsOnDetailsPage(false);
                    messageViewRef.current.navigateBack();
                  }}
                  style={{ marginInline: '0 0.5rem' }}
                />
              )}
              <Title level={TitleLevel.H4}>Messages</Title>
            </FlexBox>
          }
        />
      }
    >
      <MessageView
        ref={messageViewRef}
        showDetailsPageHeader={false}
        onItemSelect={() => {
          setIsOnDetailsPage(true);
          // move focus to the back button so keyboard/screen reader users are oriented
          requestAnimationFrame(() => backBtnRef.current?.focus());
        }}
      >
        {/* children */}
      </MessageView>
    </Dialog>
  );
}
`})}),`
`,(0,D.jsx)(t.h3,{id:`messageview-in-popover-with-messageviewbutton`,children:`MessageView in Popover with MessageViewButton`}),`
`,(0,D.jsx)(g,{of:r}),`
`,(0,D.jsx)(_,{children:w}),`
`,(0,D.jsx)(t.h2,{id:`messageitem`,children:`MessageItem`}),`
`,(0,D.jsx)(h,{of:a}),`
`,(0,D.jsx)(v,{metaOf:o,of:a}),`
`,(0,D.jsx)(t.h2,{id:`messageviewbutton`,children:`MessageViewButton`}),`
`,(0,D.jsx)(h,{of:u}),`
`,(0,D.jsx)(v,{metaOf:o,of:u}),`
`,(0,D.jsx)(S,{})]})}function E(e={}){let{wrapper:t}={...f(),...e.components};return t?(0,D.jsx)(t,{...e,children:(0,D.jsx)(T,{...e})}):T(e)}var D;function O(){return(O=e((()=>{D=t(),d(),x(),p(),n(),C(),s(),l()})))()}O();export{E as default};