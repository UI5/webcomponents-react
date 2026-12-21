import type { ConsoleMessage, Locator, Page } from '@playwright/test';
import { expect, test } from '../../../../../../playwright/fixtures/gallery-fixtures.js';
import { AnalyticalTableScaleWidthMode } from '../../../enums/AnalyticalTableScaleWidthMode.js';
import { AnalyticalTableSelectionMode } from '../../../enums/AnalyticalTableSelectionMode.js';
import { AnalyticalTableSubComponentsBehavior } from '../../../enums/AnalyticalTableSubComponentsBehavior.js';
import type { AnalyticalTableColumnDefinition } from '../index.js';
import type {
  CellPropsEventLeakHarness,
  CustomFilterPopoverHarness,
  ScrollOffsetAfterFilterHarness,
  StickyHarness,
  SubComponentResizeHarness,
} from './AnalyticalTable.gallery.js';

const waitForFrames = (page: Page, count: number) =>
  page.evaluate(async (frames) => {
    for (let i = 0; i < frames; i++) {
      await new Promise(requestAnimationFrame);
    }
  }, count);

// 5×150 = 750px total; container 500px → guaranteed horizontal overflow.
const wideCols: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name', width: 150, sticky: 'start' },
  { Header: 'Age', accessor: 'age', width: 150 },
  { Header: 'Friend Name', accessor: 'friend.name', width: 150 },
  { Header: 'Friend Age', accessor: 'friend.age', width: 150 },
  { Header: 'Status', accessor: 'status', width: 150 },
];

// No sticky seed and no sort/filter/group → the popover only opens once the sticky hook contributes the freeze item.
const plainCols: AnalyticalTableColumnDefinition[] = wideCols.map((col) => ({ ...col, sticky: undefined }));

const scaleCols: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name', sticky: 'start' },
  { Header: 'Age', accessor: 'age', width: 500 },
  { Header: 'Friend Name', accessor: 'friend.name' },
];

// 3×150 = 450px total. In a ~440px container the columns fill the width (no end border); widening past 450px
// leaves empty space so the end border appears — the last column is 'friend.name' in both states.
const borderCols: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name', width: 150 },
  { Header: 'Age', accessor: 'age', width: 150 },
  { Header: 'Friend Name', accessor: 'friend.name', width: 150 },
];

const disableStickyOn =
  (accessor: string) =>
  (col: AnalyticalTableColumnDefinition): AnalyticalTableColumnDefinition =>
    col.accessor === accessor ? { ...col, disableSticky: true } : col;

const STORY = 'AnalyticalTable/StickyHarness';

const columnHeader = (page: Page, id: string) => page.locator(`[data-column-id="${id}"]`);
const stickyAncestor = (locator: Locator) => locator.locator('xpath=ancestor-or-self::*[@data-sticky-start]');
const boxWidth = async (locator: Locator) => (await locator.boundingBox()).width;
const borderInlineEnd = (locator: Locator) =>
  locator.evaluate((el) => {
    const cs = getComputedStyle(el);
    return `${cs.borderInlineEndWidth} ${cs.borderInlineEndStyle} ${cs.borderInlineEndColor}`;
  });
const listItem = (page: Page, text: string) => page.locator(`[ui5-li][text="${text}"]`);
const popover = (page: Page) => page.locator('[data-component-name="ATHeaderPopover"]');
const openHeaderPopover = (page: Page, text: string) => page.getByText(text, { exact: true }).click();

// Real sticky invariant: the pinned column keeps its viewport x-position while a non-sticky column scrolls under it.
async function expectPinnedDuringScroll(page: Page, stickyId: string, scrollingId: string) {
  const sticky = columnHeader(page, stickyId);
  const scrolling = columnHeader(page, scrollingId);
  const stickyBefore = (await sticky.boundingBox()).x;
  const scrollBefore = (await scrolling.boundingBox()).x;
  await page.locator('[data-component-name="AnalyticalTableContainer"]').evaluate((el) => el.scrollTo(260, 0));
  await page.waitForTimeout(100);
  expect(Math.abs((await sticky.boundingBox()).x - stickyBefore)).toBeLessThanOrEqual(2);
  expect((await scrolling.boundingBox()).x).toBeLessThan(scrollBefore - 80);
}

// Height of the freeze line (::after on the last sticky header) vs. the header row height.
async function freezeLineVsHeader(page: Page) {
  return page
    .locator('[data-sticky-start-last]')
    .first()
    .evaluate((el) => ({
      lineHeight: parseFloat(getComputedStyle(el, '::after').height),
      headerHeight: el.getBoundingClientRect().height,
    }));
}

test.describe('AnalyticalTable sticky columns — behavior', () => {
  test('seeded column stays pinned during scroll and the freeze line spans header + body', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: wideCols });
    await expect(page.getByText('Name-0')).toBeVisible();
    await expectPinnedDuringScroll(page, 'name', 'friend.age');
    const { lineHeight, headerHeight } = await freezeLineVsHeader(page);
    expect(lineHeight).toBeGreaterThan(headerHeight + 20);
  });

  test('no data: sticky stays active but the freeze line is limited to the header row', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: wideCols, empty: true });
    await expect(page.locator('[data-sticky-start]').first()).toBeAttached();
    const { lineHeight, headerHeight } = await freezeLineVsHeader(page);
    expect(Math.abs(lineHeight - headerHeight)).toBeLessThanOrEqual(2);
  });

  test('runtime toggle pins a column during scroll and keeps its own width', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: wideCols, toggleId: 'friend.name' });
    await page.getByTestId('toggle').click();
    await expect(stickyAncestor(columnHeader(page, 'friend.name'))).toBeAttached();
    expect(Math.abs((await boxWidth(stickyAncestor(columnHeader(page, 'friend.name')))) - 150)).toBeLessThanOrEqual(5);
    await expectPinnedDuringScroll(page, 'friend.name', 'friend.age');
  });

  test('a grouped column auto-pins and stays during scroll', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, {
      columns: wideCols,
      groupable: true,
      reactTableOptions: { initialState: { groupBy: ['friend.age'] } },
    });
    await expect(stickyAncestor(columnHeader(page, 'friend.age'))).toBeAttached();
    await expectPinnedDuringScroll(page, 'friend.age', 'status');
  });

  test('tree table: sticky column pins during scroll and rows still expand', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: wideCols, tree: true });
    await expect(page.getByRole('treegrid')).toBeVisible();
    await expectPinnedDuringScroll(page, 'name', 'friend.age');
    await page.getByRole('treegrid').evaluate((el) => el.scrollTo(0, 0));
    await page.locator('[title="Expand Node"]').first().locator('[ui5-button], [ui5-icon]').first().click();
    await expect(page.getByText('Child-0')).toBeVisible();
  });

  test('drag & drop excludes sticky columns but keeps non-sticky columns draggable', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: wideCols });
    await expect(columnHeader(page, 'name')).toHaveAttribute('draggable', 'false');
    await expect(columnHeader(page, 'age')).toHaveAttribute('draggable', 'true');
    await expect(columnHeader(page, 'friend.name')).toHaveAttribute('draggable', 'true');
  });

  test('double-clicking a sticky column resizer resizes it to content', async ({ mount, page }) => {
    const autoCols = wideCols.map((c) => ({ ...c, autoResizable: true }));
    await mount<typeof StickyHarness>(STORY, { columns: autoCols });
    expect(Math.abs((await boxWidth(stickyAncestor(columnHeader(page, 'name')))) - 150)).toBeLessThanOrEqual(5);
    await page.locator('[data-component-name="AnalyticalTableResizer"]').first().dblclick();
    await expect
      .poll(async () => Math.abs((await boxWidth(stickyAncestor(columnHeader(page, 'name')))) - 150))
      .toBeGreaterThan(5);
  });

  for (const variant of [
    { label: 'withRowHighlight', internalCols: 1, props: { withRowHighlight: true, highlightField: 'status' } },
    {
      label: 'selectionMode Multiple',
      internalCols: 1,
      props: { selectionMode: AnalyticalTableSelectionMode.Multiple },
    },
    {
      label: 'withRowHighlight + selectionMode Multiple',
      internalCols: 2,
      props: { withRowHighlight: true, highlightField: 'status', selectionMode: AnalyticalTableSelectionMode.Multiple },
    },
  ]) {
    test(`internal start column(s) auto-pin and stay during scroll — ${variant.label}`, async ({ mount, page }) => {
      await mount<typeof StickyHarness>(STORY, { columns: wideCols, ...variant.props });
      // Every prepended internal start column must pin (2 when highlight + selection are both active).
      for (let i = 0; i < variant.internalCols; i++) {
        await expect(
          stickyAncestor(page.locator(`[data-visible-column-index="${i}"][data-row-index="0"]`)),
        ).toBeAttached();
      }
      await expectPinnedDuringScroll(page, 'name', 'friend.age');
    });
  }

  for (const scaleWidthMode of [AnalyticalTableScaleWidthMode.Smart, AnalyticalTableScaleWidthMode.Grow]) {
    test(`scaleWidthMode ${scaleWidthMode}: runtime toggle recalculates widths (no oversized column)`, async ({
      mount,
      page,
    }) => {
      await mount<typeof StickyHarness>(STORY, {
        columns: scaleCols,
        toggleId: 'friend.name',
        containerWidth: '900px',
        scaleWidthMode,
      });
      await page.getByTestId('toggle').click();
      await expect(stickyAncestor(columnHeader(page, 'friend.name'))).toBeAttached();
      await expect.poll(async () => boxWidth(stickyAncestor(columnHeader(page, 'friend.name')))).toBeLessThan(400);
    });
  }

  test('infiniteScroll: onLoadMore fires in sticky mode', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, {
      columns: wideCols,
      visibleRows: 4,
      infiniteScroll: true,
      infiniteScrollThreshold: 2,
    });
    const grid = page.getByRole('grid');
    await expect(grid).toBeVisible();
    await grid.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await expect(page.getByTestId('load-more-count')).not.toHaveText('0');
  });

  test('onAutoToggleSticky fires when sticky auto-disables (too narrow) and re-enables (fits again)', async ({
    mount,
    page,
  }) => {
    await mount<typeof StickyHarness>(STORY, {
      columns: wideCols,
      containerWidth: '600px',
      resizable: true,
      narrowWidth: '180px',
      wideWidth: '600px',
    });
    // Fits at mount → no transition yet.
    await expect(page.locator('[data-sticky-start]').first()).toBeAttached();
    await expect(page.getByTestId('auto-toggle-count')).toHaveText('0');

    // Narrow past the fit threshold → sticky auto-disables, callback fires with enabled:false.
    await page.getByTestId('set-narrow').click();
    await expect(page.locator('[data-sticky-start]')).toHaveCount(0);
    await expect(page.getByTestId('auto-toggle-count')).toHaveText('1');
    await expect(page.getByTestId('auto-toggle-last')).toContainText('"enabled":false');

    // Widen again → sticky re-enables, callback fires with enabled:true.
    await page.getByTestId('set-wide').click();
    await expect(page.locator('[data-sticky-start]').first()).toBeAttached();
    await expect(page.getByTestId('auto-toggle-count')).toHaveText('2');
    await expect(page.getByTestId('auto-toggle-last')).toContainText('"enabled":true');
  });
});

test.describe('AnalyticalTable sticky columns — freeze/unfreeze popover item', () => {
  test('freeze then unfreeze the same column via the popover', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: plainCols });
    await expect(page.getByText('Name-0')).toBeVisible();
    await expect(page.locator('[data-sticky-start]')).toHaveCount(0);

    // popover opens purely because of the contributed freeze item (hasPopover gate)
    await openHeaderPopover(page, 'Age');
    await expect(popover(page)).toBeVisible();
    await listItem(page, 'Freeze Column').click();
    await expect(stickyAncestor(columnHeader(page, 'age'))).toBeAttached();

    await openHeaderPopover(page, 'Age');
    await expect(listItem(page, 'Unfreeze Column')).toBeVisible();
    await expect(listItem(page, 'Freeze Column')).toHaveCount(0);
    await listItem(page, 'Unfreeze Column').click();
    await expect(page.locator('[data-sticky-start]')).toHaveCount(0);
  });

  for (const c of [
    {
      label: 'hook not used',
      props: { columns: plainCols, withHook: false, sortable: true },
      click: 'Name',
      present: 'Sort Ascending',
    },
    {
      label: 'grouped column',
      props: { columns: wideCols, groupable: true, reactTableOptions: { initialState: { groupBy: ['age'] } } },
      click: 'Age',
      present: 'Ungroup',
    },
  ]) {
    test(`no freeze/unfreeze item — ${c.label}`, async ({ mount, page }) => {
      await mount<typeof StickyHarness>(STORY, c.props);
      await openHeaderPopover(page, c.click);
      await expect(popover(page)).toBeVisible();
      await expect(listItem(page, c.present)).toBeVisible();
      await expect(listItem(page, 'Freeze Column')).toHaveCount(0);
      await expect(listItem(page, 'Unfreeze Column')).toHaveCount(0);
    });
  }

  test('onStickyColumnsChange fires for popover toggles but not for programmatic toggling', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: plainCols, toggleId: 'age' });
    await expect(page.getByText('Name-0')).toBeVisible();

    // programmatic pinning must NOT fire the callback
    await page.getByTestId('toggle').click();
    await expect(stickyAncestor(columnHeader(page, 'age'))).toBeAttached();
    await expect(page.getByTestId('sticky-change-count')).toHaveText('0');

    // unfreeze the (now pinned) Age column via the popover → callback fires with sticky:false
    await openHeaderPopover(page, 'Age');
    await listItem(page, 'Unfreeze Column').click();
    await expect(page.getByTestId('sticky-change-count')).toHaveText('1');
    await expect(page.getByTestId('sticky-last')).toHaveText(JSON.stringify({ sticky: false, stickyColumns: [] }));

    // freeze Friend Name via the popover → callback fires with sticky:true and the new list
    await openHeaderPopover(page, 'Friend Name');
    await listItem(page, 'Freeze Column').click();
    await expect(page.getByTestId('sticky-change-count')).toHaveText('2');
    await expect(page.getByTestId('sticky-last')).toHaveText(
      JSON.stringify({ sticky: true, stickyColumns: ['friend.name'] }),
    );
  });

  for (const c of [
    {
      label: 'unseeded, no other options',
      columns: plainCols.map(disableStickyOn('age')),
      click: 'Age',
      seeded: false,
    },
    {
      label: 'seeded sticky:start (locked)',
      columns: wideCols.map(disableStickyOn('name')),
      click: 'Name',
      seeded: true,
    },
  ]) {
    test(`disableSticky offers no popover — ${c.label}`, async ({ mount, page }) => {
      await mount<typeof StickyHarness>(STORY, { columns: c.columns });
      await expect(page.getByText('Name-0')).toBeVisible();
      if (c.seeded) {
        // state APIs are not gated: sticky:'start' still pins it ...
        await expect(stickyAncestor(columnHeader(page, 'name'))).toBeAttached();
      }
      // ... but with no other popover option there is no UI affordance to (un)freeze it
      await openHeaderPopover(page, c.click);
      await expect(popover(page)).toHaveCount(0);
    });
  }

  test('disableSticky drops the freeze item but keeps other options; programmatic freeze still works', async ({
    mount,
    page,
  }) => {
    await mount<typeof StickyHarness>(STORY, {
      columns: plainCols.map(disableStickyOn('age')),
      toggleId: 'age',
      sortable: true,
    });
    await expect(page.getByText('Name-0')).toBeVisible();
    await openHeaderPopover(page, 'Age');
    await expect(popover(page)).toBeVisible();
    await expect(listItem(page, 'Sort Ascending')).toBeVisible();
    await expect(listItem(page, 'Freeze Column')).toHaveCount(0);
    await expect(listItem(page, 'Unfreeze Column')).toHaveCount(0);
    await page.keyboard.press('Escape');
    // UI gate only: programmatic freeze still pins the column
    await page.getByTestId('toggle').click();
    await expect(stickyAncestor(columnHeader(page, 'age'))).toBeAttached();
  });
});

test.describe('AnalyticalTable', () => {
  // Root cause: virtual-core drifts the cached `scrollOffset` on re-measure, and a scroll element that can't scroll
  // never fires a scroll event to reconcile it. Here the body can't scroll (`visibleRows === data.length`).
  test('renders rows from the top after a hide/reveal cycle (no empty block)', async ({ mount, page }) => {
    await mount('AnalyticalTable/EmptyBlockHideRevealTestComp');
    const header = page.getByText('Collapsible Section');

    // expand → collapse → re-expand: the hide/reveal cycle that used to desync the offset.
    await header.click();
    await expect(page.locator('[role="row"][aria-rowindex="2"]')).toBeVisible();
    await header.click();
    await header.click();

    const firstDataRow = page.locator('[role="row"][aria-rowindex="2"]');
    await expect(firstDataRow).toBeVisible();

    const state = await page.evaluate(() => {
      const tbody = document.querySelector('[role="rowgroup"]');
      const rows = tbody ? tbody.querySelectorAll('[role="row"][aria-rowindex]') : [];
      const first = rows[0] as HTMLElement | undefined;
      return { rowsInDom: rows.length, firstTransform: first?.style.transform ?? null };
    });

    expect(state.rowsInDom).toBeGreaterThan(0);
    expect(state.firstTransform).toBe('translateY(0px)');

    // The render clamps the offset while the body can't scroll, so make it scrollable: a still-drifted offset is then
    // written back and the body jumps to the end.
    await page.getByRole('button', { name: 'Make scrollable' }).click();
    const tbody = page.locator('[data-component-name="AnalyticalTableBody"]');
    await expect.poll(() => tbody.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    await waitForFrames(page, 2);
    expect(await tbody.evaluate((el) => el.scrollTop)).toBe(0);
    await expect(firstDataRow).toBeVisible();
    expect(await firstDataRow.evaluate((el) => el.style.transform)).toBe('translateY(0px)');
  });

  // Same root cause on the horizontal axis: here the table root can't scroll horizontally because the columns fit its
  // width, so the drifted `scrollOffset` culls the leftmost columns.
  test('renders columns from the left after a tab-switch cycle (no culled leading columns)', async ({
    mount,
    page,
  }) => {
    await mount('AnalyticalTable/ColumnsFitWidthHideRevealTestComp');
    const tableTab = page.getByRole('tab', { name: 'Table' });
    const otherTab = page.getByRole('tab', { name: 'Other' });

    // select Table → away → back: the hide/reveal cycle that used to desync the offset.
    await tableTab.click();
    await expect(page.locator('[data-column-index="0"]').first()).toBeVisible();
    await otherTab.click();
    await tableTab.click();

    await expect(page.locator('[data-column-index="0"]').first()).toBeVisible();

    const firstRenderedColumnIndex = await page.evaluate(() => {
      const cells = document.querySelectorAll('[data-column-index]');
      let min = Infinity;
      cells.forEach((cell) => {
        const index = Number((cell as HTMLElement).dataset.columnIndex);
        if (!Number.isNaN(index)) {
          min = Math.min(min, index);
        }
      });
      return min;
    });

    expect(firstRenderedColumnIndex).toBe(0);

    // The render clamps the offset while the root can't scroll, so make it scrollable: a still-drifted offset is then
    // written back and the root jumps to the end.
    await page.getByRole('button', { name: 'Make scrollable' }).click();
    const table = page.locator('[data-component-name="AnalyticalTableContainer"]');
    await expect.poll(() => table.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    await waitForFrames(page, 2);
    expect(await table.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(page.locator('[data-column-index="0"]').first()).toBeVisible();
  });
});

test.describe('AnalyticalTable — last header cell end border', () => {
  // Regression guard: the sticky feature added an absolute `.resizerLayer`. If it renders as the last child of the
  // header row, `.thContainer:last-child` no longer matches the last column and the border logic breaks.
  test('resizer layer is not the last child of the header row', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, { columns: borderCols, withHook: false });
    await expect(columnHeader(page, 'friend.name')).toBeVisible();
    const lastChildComponent = await page
      .locator('[data-component-name="AnalyticalTableHeaderRow"]')
      .first()
      .evaluate((el) => el.lastElementChild?.getAttribute('data-component-name') ?? null);
    expect(lastChildComponent).toMatch(/^ATHeaderContainer/);
  });

  // The last header cell must mirror the last body cell: no end border when the columns fill the table width,
  // a border when they don't — the exact behavior the fix restores.
  test('mirrors the body: no border when columns fill the width, border when they do not', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, {
      columns: borderCols,
      withHook: false,
      resizable: true,
      containerWidth: '440px', // 450px of columns → they fill the width, so no end border
      narrowWidth: '440px',
      wideWidth: '900px',
    });
    const lastHeader = columnHeader(page, 'friend.name');
    const lastCell = page.locator('[data-column-id-cell="friend.name"]').first();
    await expect(lastHeader).toBeVisible();

    // Columns fill the width → last header matches the body (both use the transparent outer-cell border).
    const headerFilled = await borderInlineEnd(lastHeader);
    expect(headerFilled).toBe(await borderInlineEnd(lastCell));

    // Widen so the columns no longer fill the width → an end border appears, still matching the body.
    await page.getByTestId('set-wide').click();
    await expect.poll(() => borderInlineEnd(lastHeader)).not.toBe(headerFilled);
    expect(await borderInlineEnd(lastHeader)).toBe(await borderInlineEnd(lastCell));
  });
});

test.describe('AnalyticalTable Smart scaleWidthMode — shrink to fit', () => {
  // Total width of all rendered column headers (horizontal virtualization is off in Smart mode, so all are in DOM).
  const sumColumnWidths = (page: Page) =>
    page
      .locator('[role="columnheader"]')
      .evaluateAll((els) => els.reduce((acc, el) => acc + el.getBoundingClientRect().width, 0));
  const tableClientWidth = (page: Page) =>
    page.locator('[data-component-name="AnalyticalTableContainer"]').evaluate((el) => el.clientWidth);

  // One wide content column ('name') plus three columns whose fair share is narrower than their header (so Smart
  // bumps them up to their header width and the row overflows), and a fixed 100px column — all in a 540px container.
  // The shrink pass must take the whole overflow out of the content column; the header-bumped and fixed columns stay.
  const columns: AnalyticalTableColumnDefinition[] = [
    { Header: 'Name', accessor: 'name', scaleWidthModeOptions: { headerString: 'Name', cellString: 'x'.repeat(70) } },
    {
      Header: 'Age',
      accessor: 'age',
      scaleWidthModeOptions: { headerString: 'Wide Header1', cellString: 'content valueX' },
    },
    {
      Header: 'Friend Name',
      accessor: 'friend.name',
      scaleWidthModeOptions: { headerString: 'Wide Header2', cellString: 'content valueX' },
    },
    {
      Header: 'Friend Age',
      accessor: 'friend.age',
      scaleWidthModeOptions: { headerString: 'Wide Header3', cellString: 'content valueX' },
    },
    { Header: 'Fixed', accessor: 'status', width: 100 },
  ];
  const smartTableProps = {
    columns,
    withHook: false,
    scaleWidthMode: AnalyticalTableScaleWidthMode.Smart,
    containerWidth: '540px',
  } as const;

  // Resolves once Smart has settled the widths so the columns fit the container (the width calc runs async, after
  // fonts are ready, so the pre-shrink overflow is briefly visible).
  const expectColumnsToFit = async (page: Page) =>
    expect.poll(async () => (await sumColumnWidths(page)) - (await tableClientWidth(page))).toBeLessThanOrEqual(5);

  test('shrinks overflowing columns to fit', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, smartTableProps);
    await expect(columnHeader(page, 'name')).toBeVisible();
    // Columns fit the table → no horizontal overflow (without the shrink pass the sum stays well above the width).
    await expectColumnsToFit(page);
    // The fixed-width column keeps its width.
    expect(Math.abs((await boxWidth(columnHeader(page, 'status'))) - 100)).toBeLessThanOrEqual(5);
  });

  test('does not shrink below header width', async ({ mount, page }) => {
    await mount<typeof StickyHarness>(STORY, smartTableProps);
    await expect(columnHeader(page, 'friend.name')).toBeVisible();
    await expectColumnsToFit(page);
    // The Smart calc keeps adjusting after the first fit, so let the widths fully settle before reading them.
    await page.waitForTimeout(1500);
    // 'Friend Name' must stay at its header width: the shrink floors there, not at the 60px default, so only the wide
    // 'name' column absorbs the overflow instead of every column collapsing toward 60px.
    expect(await boxWidth(columnHeader(page, 'friend.name'))).toBeGreaterThanOrEqual(100);
  });
});

test.describe('AnalyticalTable internal column widths', () => {
  // All user columns have a fixed width, so the 1200px container has surplus width no column should absorb.
  const fixedWidthCols: AnalyticalTableColumnDefinition[] = [
    { Header: 'Name', accessor: 'name', width: 200, minWidth: 140 },
    { Header: 'Age', accessor: 'age', width: 120 },
    { Header: 'Status', accessor: 'status', width: 120, minWidth: 120, maxWidth: 120 },
  ];
  const baseProps = { columns: fixedWidthCols, withHook: false, containerWidth: '1200px' } as const;
  const internalHeaderWidth = (page: Page, id: string) =>
    boxWidth(page.locator(`[data-component-name="ATHeaderContainer-__ui5wcr__internal_${id}"]`));

  for (const scaleWidthMode of [
    AnalyticalTableScaleWidthMode.Default,
    AnalyticalTableScaleWidthMode.Smart,
    AnalyticalTableScaleWidthMode.Grow,
  ]) {
    for (const selectionMode of [AnalyticalTableSelectionMode.Multiple, AnalyticalTableSelectionMode.Single]) {
      test(`selection column stays fixed and doesn't absorb surplus width (${scaleWidthMode}, ${selectionMode})`, async ({
        mount,
        page,
      }) => {
        await mount<typeof StickyHarness>(STORY, { ...baseProps, scaleWidthMode, selectionMode });
        await expect.poll(() => internalHeaderWidth(page, 'selection_column')).toBe(44);
      });
    }
  }

  test('selection column uses the compact width', async ({ mount, page }) => {
    // `<html>` attributes set this early don't survive the gallery load, so set the class on `<body>` instead.
    await page.addInitScript(() =>
      document.addEventListener('DOMContentLoaded', () => document.body.classList.add('ui5-content-density-compact')),
    );
    await mount<typeof StickyHarness>(STORY, {
      ...baseProps,
      scaleWidthMode: AnalyticalTableScaleWidthMode.Smart,
      selectionMode: AnalyticalTableSelectionMode.Multiple,
    });
    await expect.poll(() => internalHeaderWidth(page, 'selection_column')).toBe(32);
  });

  for (const scaleWidthMode of [AnalyticalTableScaleWidthMode.Default, AnalyticalTableScaleWidthMode.Smart]) {
    test(`highlight and navigation columns stay fixed (${scaleWidthMode})`, async ({ mount, page }) => {
      await mount<typeof StickyHarness>(STORY, {
        ...baseProps,
        scaleWidthMode,
        selectionMode: AnalyticalTableSelectionMode.Multiple,
        withRowHighlight: true,
        highlightField: 'status',
        withNavigationHighlight: true,
      });
      await expect.poll(() => internalHeaderWidth(page, 'selection_column')).toBe(44);
      await expect.poll(() => internalHeaderWidth(page, 'highlight_column')).toBe(6);
      await expect.poll(() => internalHeaderWidth(page, 'navigation_column')).toBe(6);
    });
  }
});

test.describe('AnalyticalTable — scroll offset', () => {
  // Guards the scrollOffset re-sync effect (index.tsx) after a filter clamps scrollTop. onTableScroll must fire:
  // on current virtual-core the native range-clamp already fixes the render, so the translateY check alone no longer
  // detects removal — keep both. translateY vs scrollTop: <500 is within the overscan window, stale is ≈3000px.
  test('re-syncs scroll offset after an async filter shrinks the rows', async ({ mount, page }) => {
    await mount<typeof ScrollOffsetAfterFilterHarness>('AnalyticalTable/ScrollOffsetAfterFilterHarness', {});
    const body = page.locator('[data-component-name="AnalyticalTableBody"]');
    await expect(body).toBeVisible();

    await body.evaluate((el) => el.scrollTo(0, 4000));
    await expect.poll(() => body.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await page.waitForTimeout(250);
    await page.evaluate(() => ((window as unknown as { __tableScrollCount: number }).__tableScrollCount = 0));

    await page.getByTestId('filter').click();

    await expect
      .poll(() => page.evaluate(() => (window as unknown as { __tableScrollCount?: number }).__tableScrollCount ?? 0))
      .toBeGreaterThan(0);

    await expect
      .poll(() =>
        body.evaluate((el) => {
          const container = el.querySelector('[data-component-name="AnalyticalTableBodyScrollableContainer"]');
          const firstRow = container?.children?.[0] as HTMLElement | undefined;
          if (!firstRow) {
            return Number.POSITIVE_INFINITY;
          }
          const match = firstRow.style.transform?.match(/translateY\(([\d.]+)px\)/);
          const translateY = match ? parseFloat(match[1]) : 0;
          return Math.abs(translateY - el.scrollTop);
        }),
      )
      .toBeLessThan(500);
  });
});

const RO_LOOP = /ResizeObserver loop/i;

// Collect RO-loop reports from every channel: the window `error` event (where Chromium dispatches it), console, and pageerror.
async function trackResizeObserverLoop(page: Page): Promise<() => Promise<string[]>> {
  const fromListeners: string[] = [];
  page.on('console', (msg: ConsoleMessage) => {
    if (RO_LOOP.test(msg.text())) {
      fromListeners.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    if (RO_LOOP.test(err.message)) {
      fromListeners.push(err.message);
    }
  });
  await page.addInitScript(() => {
    (window as unknown as { __roErrors: string[] }).__roErrors = [];
    window.addEventListener('error', (e: ErrorEvent) => {
      if (/ResizeObserver loop/i.test(e?.message ?? '')) {
        (window as unknown as { __roErrors: string[] }).__roErrors.push(e.message);
      }
    });
  });
  return async () => {
    const fromWindow = await page.evaluate(() => (window as unknown as { __roErrors?: string[] }).__roErrors ?? []);
    return [...fromWindow, ...fromListeners];
  };
}

// Scroll so virtualized rows and their subcomponents mount/unmount while being measured.
async function scrollStress(page: Page) {
  const body = page.locator('[data-component-name="AnalyticalTableBody"]');
  await expect(body).toBeVisible();
  for (const offset of [600, 1800, 400, 2400, 0, 1200]) {
    await body.evaluate((el, top) => el.scrollTo(0, top), offset);
    await page.waitForTimeout(80);
  }
}

// Regression guard for #6923: dynamic subcomponent heights must not trigger a ResizeObserver loop during scroll.
test.describe('AnalyticalTable subcomponents — ResizeObserver loop', () => {
  test('no RO loop while scrolling with always-visible variable-height subcomponents', async ({ mount, page }) => {
    const getErrors = await trackResizeObserverLoop(page);
    await mount<typeof SubComponentResizeHarness>('AnalyticalTable/SubComponentResizeHarness', {
      subComponentsBehavior: AnalyticalTableSubComponentsBehavior.Visible,
    });
    await expect(page.getByRole('grid')).toBeVisible();
    await expect(page.getByTestId('subcomponent-0')).toBeVisible();

    await scrollStress(page);

    expect(await getErrors()).toEqual([]);
  });

  test('no RO loop while expanding/collapsing subcomponents during scroll', async ({ mount, page }) => {
    const getErrors = await trackResizeObserverLoop(page);
    await mount<typeof SubComponentResizeHarness>('AnalyticalTable/SubComponentResizeHarness', {
      subComponentsBehavior: AnalyticalTableSubComponentsBehavior.IncludeHeightExpandable,
    });
    await expect(page.getByRole('grid')).toBeVisible();

    const expander = () => page.locator('[title="Expand Node"]').first().locator('[ui5-button]');
    for (let i = 0; i < 4; i++) {
      await expander().click();
      await scrollStress(page);
      await expander().click();
    }

    expect(await getErrors()).toEqual([]);
  });
});

test.describe('AnalyticalTable custom filter popover', () => {
  const FILTER_STORY = 'AnalyticalTable/CustomFilterPopoverHarness';

  const focusFilterWithKeyboard = async (page: Page) => {
    await page.getByRole('columnheader', { name: 'Name', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(listItem(page, 'Sort Ascending')).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(popover(page).getByRole('menuitem', { name: 'Filter Is Active', exact: true })).toBeFocused();
    await page.keyboard.press('F2');
  };

  const expectSelectedName = async (page: Page, name: string) => {
    await expect(page.getByRole('grid')).toHaveAttribute('aria-rowcount', '1');
    await expect(page.getByRole('gridcell').filter({ hasText: name })).toBeVisible();
    await expect(popover(page)).toBeVisible();
    await expect(columnHeader(page, 'name')).not.toHaveAttribute('aria-sort');
  };

  const openPickerWithKeyboard = async (page: Page, control: Locator, key: string) => {
    // Options become visible before `open` fires; let its focus handlers finish before asserting.
    const picker = await control.evaluateHandle((element) => ({
      opened: new Promise<void>((resolve) => {
        element.addEventListener(
          'ui5-open',
          () => requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          { once: true },
        );
      }),
    }));
    await page.keyboard.press(key);
    await picker.evaluate(({ opened }) => opened);
    await picker.dispose();
  };

  // Select a value in the filter's MultiComboBox via type-ahead.
  const selectFilterItem = async (page: Page, name: string) => {
    await popover(page).getByRole('combobox').focus();
    await page.keyboard.type(name);
    await page.getByRole('option', { name: new RegExp(name) }).click();
  };

  test('applies the custom filter and keeps the popover open on selection', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {});
    const grid = page.getByRole('grid');
    await expect(grid).toHaveAttribute('aria-rowcount', '12');

    await openHeaderPopover(page, 'Name');
    await expect(popover(page)).toBeVisible();

    await selectFilterItem(page, 'Name-1');
    await expect(grid).toHaveAttribute('aria-rowcount', '1');
    // the popover stays open after the selection (the fix)
    await expect(popover(page)).toBeVisible();
  });

  test('selects a MultiComboBox item after entering the filter with F2', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {});
    await focusFilterWithKeyboard(page);
    await expect(popover(page).getByRole('combobox')).toBeFocused();

    await openPickerWithKeyboard(page, popover(page).locator('[ui5-multi-combobox]'), 'F4');
    await expect(page.getByRole('option', { name: 'Not Selected, Name-0', exact: true })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expectSelectedName(page, 'Name-1');
    await expect(popover(page).locator('[ui5-token][text="Name-1"]')).toHaveCount(1);
  });

  for (const filterControl of ['Input', 'MultiInput'] as const) {
    test(`${filterControl} keeps focus while typing after suggestions open`, async ({ mount, page }) => {
      await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, { filterControl });
      await focusFilterWithKeyboard(page);
      const input = popover(page).getByRole('textbox', { name: 'Name filter' });
      await expect(input).toBeFocused();

      // Slow typing lets the suggestions finish opening before subsequent keys.
      await page.keyboard.type('Name-1', { delay: 100 });
      await expect(input).toBeFocused();
      await expect(input).toHaveValue('Name-1');
      await expect(page.getByRole('option', { name: 'Name-1', exact: true })).toBeVisible();

      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await expectSelectedName(page, 'Name-1');
      if (filterControl === 'MultiInput') {
        await expect(popover(page).locator('[ui5-token][text="Name-1"]')).toHaveCount(1);
      }
    });
  }

  for (const openKey of ['F4', 'Alt+ArrowDown', 'Alt+ArrowUp']) {
    test(`selects a ComboBox item using F2 and ${openKey}`, async ({ mount, page }) => {
      await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, { filterControl: 'ComboBox' });
      await focusFilterWithKeyboard(page);
      const input = popover(page).getByRole('combobox', { name: 'Name filter' });
      await expect(input).toBeFocused();

      await openPickerWithKeyboard(page, popover(page).locator('[ui5-combobox]'), openKey);
      await expect(page.getByRole('option', { name: 'Name-0', exact: true })).toBeVisible();
      await expect(input).toBeFocused();
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await expectSelectedName(page, 'Name-1');
      await expect(input).toHaveValue('Name-1');
    });
  }

  test('closes the popover on Enter in the default Input filter', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {});
    // the Age column has no custom Filter, so it uses the default Input filter
    await openHeaderPopover(page, 'Age');
    await expect(popover(page)).toBeVisible();

    await popover(page).locator('[ui5-input]').click();
    await page.keyboard.press('Enter');
    await expect(popover(page)).toHaveCount(0);
  });

  test('clears the filter and restores all rows when the token is removed', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {});
    const grid = page.getByRole('grid');

    await openHeaderPopover(page, 'Name');
    await selectFilterItem(page, 'Name-1');
    await expect(grid).toHaveAttribute('aria-rowcount', '1');

    // removing the only token clears the filter (setFilter(undefined)) without closing the popover
    await popover(page).getByRole('combobox').focus();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await expect(popover(page)).toBeVisible();
    await expect(grid).toHaveAttribute('aria-rowcount', '12');
  });

  test('applies an array of filter values and seeds the control from column.filterValue', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {
      reactTableOptions: { initialState: { filters: [{ id: 'name', value: ['Name-1', 'Name-2'] }] } },
    });
    const grid = page.getByRole('grid');
    // the custom filter fn handles the array → two rows remain
    await expect(grid).toHaveAttribute('aria-rowcount', '2');

    // the MultiComboBox reflects both values from column.filterValue as tokens
    await openHeaderPopover(page, 'Name');
    await expect(popover(page).locator('[ui5-token]')).toHaveCount(2);
  });

  test('still closes on a sort action', async ({ mount, page }) => {
    await mount<typeof CustomFilterPopoverHarness>(FILTER_STORY, {});
    await openHeaderPopover(page, 'Name');
    await expect(popover(page)).toBeVisible();

    await listItem(page, 'Sort Ascending').click();
    await expect(popover(page)).toHaveCount(0);
  });
});

test.describe('AnalyticalTable — selection event not leaked into Cell props', () => {
  // React (dev) logs changed props and walks into `event.view.top`, which throws in cross-origin iframes.
  for (const selectionMode of [AnalyticalTableSelectionMode.Single, AnalyticalTableSelectionMode.Multiple]) {
    test(`row & select-all click (${selectionMode})`, async ({ mount, page }) => {
      await mount<typeof CellPropsEventLeakHarness>('AnalyticalTable/CellPropsEventLeakHarness', { selectionMode });
      const firstCell = page.getByTestId('cell-0');
      const selectCount = page.getByTestId('select-count');
      await expect(firstCell).toHaveAttribute('data-props-reach-window', 'false');

      await page.getByText('Name-1', { exact: true }).click();
      await expect(selectCount).toHaveText('1');
      await expect(firstCell).toHaveAttribute('data-props-reach-window', 'false');

      await page.getByText('Name-2', { exact: true }).click();
      await expect(selectCount).toHaveText('2');
      await expect(firstCell).toHaveAttribute('data-props-reach-window', 'false');

      if (selectionMode === AnalyticalTableSelectionMode.Multiple) {
        await page.locator('[data-column-id="__ui5wcr__internal_selection_column"]').first().click();
        await expect(selectCount).toHaveText('3');
        await expect(firstCell).toHaveAttribute('data-props-reach-window', 'false');
      }
    });
  }
});
