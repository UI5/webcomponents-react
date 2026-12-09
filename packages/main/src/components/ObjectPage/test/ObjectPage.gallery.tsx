import { useRef, useState } from 'react';
import { ObjectPageMode } from '../../../enums/ObjectPageMode.js';
import { Button } from '../../../webComponents/Button/index.js';
import { Link } from '../../../webComponents/Link/index.js';
import { MessageStrip } from '../../../webComponents/MessageStrip/index.js';
import { Title } from '../../../webComponents/Title/index.js';
import { FlexBox } from '../../FlexBox/index.js';
import { ObjectPageHeader } from '../../ObjectPageHeader/index.js';
import { ObjectPageSection } from '../../ObjectPageSection/index.js';
import { ObjectPageSubSection } from '../../ObjectPageSubSection/index.js';
import { ObjectPageTitle } from '../../ObjectPageTitle/index.js';
import { ObjectPage } from '../index.js';

// long expandable header + a last section shorter than the viewport (relies on the bottom spacer)
export const ObjectPageLongHeaderTestComp = () => {
  return (
    <ObjectPage
      style={{ height: '100vh' }}
      titleArea={
        <ObjectPageTitle
          header={<Title>Denise Smith</Title>}
          snappedHeader={<Title>Denise Smith (snapped)</Title>}
          subHeader="Senior UI Developer"
          snappedSubHeader="Senior UI Developer (snapped)"
          expandedContent={
            <MessageStrip hideCloseButton>
              {Array.from({ length: 18 }, () => 'Information (only visible if header content is expanded)').join(' ')}
            </MessageStrip>
          }
          snappedContent={
            <MessageStrip hideCloseButton>Information (only visible if header content is snapped)</MessageStrip>
          }
        />
      }
      headerArea={
        <ObjectPageHeader>
          <FlexBox direction="Column">
            <Link>+33 6 4512 5158</Link>
            <Link href="mailto:ui5-webcomponents-react@sap.com">DeniseSmith@sap.com</Link>
          </FlexBox>
        </ObjectPageHeader>
      }
    >
      <ObjectPageSection titleText="Goals" id="goals" aria-label="Goals">
        <div style={{ height: '120px', width: '100%', background: 'lightblue' }} />
      </ObjectPageSection>
      <ObjectPageSection titleText="Personal" id="personal" aria-label="Personal">
        <div style={{ height: '400px', width: '100%', background: 'lightyellow' }} />
      </ObjectPageSection>
      <ObjectPageSection titleText="Employment" id="employment" aria-label="Employment">
        <div style={{ height: '120px', width: '100%', background: 'orange' }} />
      </ObjectPageSection>
    </ObjectPage>
  );
};

// IconTabBar + fitContent sections: switching tabs while the header is collapsed must not
// reintroduce the top header spacer, which would otherwise leave a gap above the content.
export const ObjectPageFitContentTabSwitchTestComp = () => {
  return (
    <ObjectPage
      mode={ObjectPageMode.IconTabBar}
      style={{ height: '600px' }}
      titleArea={
        <ObjectPageTitle
          header={<Title>Denise Smith</Title>}
          snappedHeader={<Title>Denise Smith (snapped)</Title>}
          subHeader="Senior UI Developer"
        />
      }
      headerArea={
        <ObjectPageHeader>
          <div style={{ height: '200px', width: '100%', background: 'lightyellow' }}>Header content</div>
        </ObjectPageHeader>
      }
    >
      <ObjectPageSection titleText="Fit 1" id="fit1" aria-label="Fit 1" fitContent>
        <div style={{ flex: 1, minHeight: 0, background: 'lightblue' }}>Fit section 1</div>
      </ObjectPageSection>
      <ObjectPageSection titleText="Fit 2" id="fit2" aria-label="Fit 2" fitContent>
        <div style={{ flex: 1, minHeight: 0, background: 'lightgreen' }}>Fit section 2</div>
      </ObjectPageSection>
      <ObjectPageSection titleText="Normal" id="normal" aria-label="Normal">
        <div style={{ height: '2000px', width: '100%', background: 'lightsalmon' }}>Normal section</div>
      </ObjectPageSection>
    </ObjectPage>
  );
};

// IconTabBar + a section in the "collapse dead-band": scrollable while the header is expanded, but short enough to fit
// once collapsed. The header must stay expanded on scroll instead of looping collapse/expand. Heights are viewport-
// relative so the section stays in the band for any test viewport.
export const ObjectPageHeaderTwitchTestComp = () => {
  return (
    <ObjectPage
      mode={ObjectPageMode.IconTabBar}
      style={{ height: '100vh' }}
      titleArea={
        <ObjectPageTitle
          header={<Title>Denise Smith</Title>}
          snappedHeader={<Title>Denise Smith (snapped)</Title>}
          subHeader="Senior UI Developer"
        />
      }
      headerArea={
        <ObjectPageHeader>
          <div>Priority: Very High</div>
          <div>Status: Sent</div>
        </ObjectPageHeader>
      }
    >
      <ObjectPageSection titleText="Discussion" id="discussion" aria-label="Discussion">
        <div
          style={{ height: 'calc(100vh - 150px)', display: 'flex', flexDirection: 'column', background: 'lightblue' }}
        >
          <div>Scroll me down to see the bottom</div>
          <div style={{ marginTop: 'auto' }}>Bottom content</div>
        </div>
      </ObjectPageSection>
      <ObjectPageSection titleText="Details" id="details" aria-label="Details">
        <div style={{ height: '1500px', width: '100%', background: 'lightsalmon' }}>Details content</div>
      </ObjectPageSection>
    </ObjectPage>
  );
};

// Differing-height title (wrapping expanded vs one-line snapped) so topHeaderHeight changes between collapse states.
export const ObjectPageHeaderTwitchWrappingTitleTestComp = ({
  contentHeightOffset = 150,
  variant = 'wrapping',
  includeShortSection = false,
}: {
  contentHeightOffset?: number;
  variant?: 'wrapping' | 'expandedContent' | 'tallSnapped' | 'growingSnapped';
  includeShortSection?: boolean;
}) => {
  let title = (
    <ObjectPageTitle
      header={<Title>An example ObjectPage demo that shows some bug, please scroll down to reproduce</Title>}
      snappedHeader={
        <Title wrappingType="None">
          An example ObjectPage demo that shows some bug, please scroll down to reproduce
        </Title>
      }
      subHeader="Updated on 11/10/2026, 1:49 PM, created by xxxx"
    />
  );
  if (variant === 'expandedContent') {
    title = (
      <ObjectPageTitle header="Title" expandedContent={<div style={{ height: 100 }}>Expanded information</div>} />
    );
  } else if (variant === 'tallSnapped' || variant === 'growingSnapped') {
    title = (
      <ObjectPageTitle
        header={<div style={{ height: variant === 'tallSnapped' ? 300 : 100 }}>Expanded title</div>}
        snappedHeader={<div style={{ height: 200 }}>Snapped title</div>}
      />
    );
  }
  return (
    <ObjectPage
      mode={ObjectPageMode.IconTabBar}
      style={{ height: '100vh' }}
      titleArea={title}
      headerArea={
        <ObjectPageHeader>
          <div>Priority: Very High</div>
          <div>Status: Sent</div>
        </ObjectPageHeader>
      }
    >
      <ObjectPageSection titleText="Discussion" id="discussion" aria-label="Discussion">
        <div
          style={{
            height: `calc(100vh - ${contentHeightOffset}px)`,
            display: 'flex',
            flexDirection: 'column',
            background: 'lightblue',
          }}
        >
          <div>Scroll me down to see the bottom</div>
          <div style={{ marginTop: 'auto' }}>Bottom content</div>
        </div>
      </ObjectPageSection>
      <ObjectPageSection titleText="Details" id="details" aria-label="Details">
        <div style={{ height: '1500px', width: '100%', background: 'lightsalmon' }}>Details content</div>
      </ObjectPageSection>
      {includeShortSection && (
        <ObjectPageSection titleText="Short" id="short">
          <div style={{ height: 40 }}>Short content</div>
        </ObjectPageSection>
      )}
    </ObjectPage>
  );
};

export const ObjectPageTitleRefAndFormTestComp = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const [snapped, setSnapped] = useState(true);
  return (
    <form>
      <button type="button" onClick={() => setSnapped((value) => !value)}>
        Toggle snapped title
      </button>
      <button
        type="button"
        onClick={() => {
          titleRef.current?.focus();
        }}
      >
        Focus title
      </button>
      <button
        type="button"
        onClick={() => {
          fieldRef.current?.focus();
        }}
      >
        Focus field
      </button>
      <ObjectPage
        mode={ObjectPageMode.IconTabBar}
        style={{ height: 700 }}
        titleArea={
          <ObjectPageTitle
            ref={titleRef}
            tabIndex={0}
            header="Expanded title"
            snappedHeader={snapped ? 'Snapped title' : undefined}
          >
            <input ref={fieldRef} name="title-field" required aria-label="Title field" />
          </ObjectPageTitle>
        }
        headerArea={<ObjectPageHeader>Header content</ObjectPageHeader>}
      >
        <ObjectPageSection id="section" titleText="Section">
          <div style={{ height: 1000 }}>Content</div>
        </ObjectPageSection>
      </ObjectPage>
    </form>
  );
};

// IconTabBar + non-fitContent sections: after collapsing the header and switching to a section shorter than the
// viewport, the top header spacer must not remain as dead space above the section (it can't be scrolled away).
// A tall section keeps the spacer so scroll-up can re-expand the collapsed header.
export const ObjectPageShortSectionTabSwitchTestComp = () => {
  return (
    <ObjectPage
      mode={ObjectPageMode.IconTabBar}
      style={{ height: '600px' }}
      titleArea={
        <ObjectPageTitle
          header={<Title>Denise Smith</Title>}
          snappedHeader={<Title>Denise Smith (snapped)</Title>}
          subHeader="Senior UI Developer"
        />
      }
      headerArea={
        <ObjectPageHeader>
          <div style={{ height: '200px', width: '100%', background: 'lightyellow' }}>Header content</div>
        </ObjectPageHeader>
      }
    >
      <ObjectPageSection titleText="Short" id="short" aria-label="Short">
        <div style={{ height: '40px', width: '100%', background: 'lightblue' }}>Short section</div>
      </ObjectPageSection>
      <ObjectPageSection titleText="Tall" id="tall" aria-label="Tall">
        <div style={{ height: '2000px', width: '100%', background: 'lightsalmon' }}>Tall section</div>
      </ObjectPageSection>
    </ObjectPage>
  );
};

export const ObjectPageAccessibleNameTestComp = () => {
  return (
    <>
      <span id="external-section-label">External section label</span>
      <ObjectPageSection id="automatic" titleText="Automatic section">
        <ObjectPageSubSection id="automatic-subsection" titleText="Automatic subsection">
          Content
        </ObjectPageSubSection>
      </ObjectPageSection>
      <ObjectPageSection id="aria-label" titleText="Section with aria-label" aria-label="Custom section label">
        Content
      </ObjectPageSection>
      <ObjectPageSection
        id="aria-labelledby"
        titleText="Section with aria-labelledby"
        aria-labelledby="external-section-label"
      >
        Content
      </ObjectPageSection>
    </>
  );
};

export const ObjectPageSingleSectionTestComp = () => {
  return (
    <>
      <ObjectPage>
        <ObjectPageSection id="single" titleText="Single section">
          <ObjectPageSubSection id="first" titleText="First subsection">
            First subsection content
          </ObjectPageSubSection>
          <ObjectPageSubSection id="second" titleText="Second subsection">
            Second subsection content
          </ObjectPageSubSection>
        </ObjectPageSection>
      </ObjectPage>
      <button type="button">After ObjectPage</button>
    </>
  );
};

export const ObjectPageSingleSectionIconTabBarTestComp = () => {
  return (
    <ObjectPage mode={ObjectPageMode.IconTabBar}>
      <ObjectPageSection id="single" titleText="Single section">
        Single section content
      </ObjectPageSection>
    </ObjectPage>
  );
};

// Focusable element in the first section + enough content to scroll it out of view (tab-return scroll test).
export const ObjectPageTabReturnScrollTestComp = () => {
  return (
    <ObjectPage
      style={{ height: '500px' }}
      titleArea={<ObjectPageTitle header={<Title>Denise Smith</Title>} snappedHeader={<Title>Denise Smith</Title>} />}
    >
      <ObjectPageSection titleText="First" id="first" aria-label="First">
        <Button id="focus-target">Focus me</Button>
        <div style={{ height: '120px', width: '100%', background: 'lightblue' }} />
      </ObjectPageSection>
      <ObjectPageSection titleText="Second" id="second" aria-label="Second">
        <div style={{ height: '1200px', width: '100%', background: 'lightyellow' }} />
      </ObjectPageSection>
      <ObjectPageSection titleText="Third" id="third" aria-label="Third">
        <div style={{ height: '1200px', width: '100%', background: 'orange' }} />
      </ObjectPageSection>
    </ObjectPage>
  );
};
