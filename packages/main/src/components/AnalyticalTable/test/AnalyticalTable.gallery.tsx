import '@ui5/webcomponents/dist/features/InputSuggestions.js';
import type { ComponentProps } from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { AnalyticalTableSelectionMode } from '../../../enums/AnalyticalTableSelectionMode.js';
import { AnalyticalTableSubComponentsBehavior } from '../../../enums/AnalyticalTableSubComponentsBehavior.js';
import { Button } from '../../../webComponents/Button/index.js';
import { ComboBox } from '../../../webComponents/ComboBox/index.js';
import { ComboBoxItem } from '../../../webComponents/ComboBoxItem/index.js';
import { Input } from '../../../webComponents/Input/index.js';
import { Link } from '../../../webComponents/Link/index.js';
import { MultiComboBox } from '../../../webComponents/MultiComboBox/index.js';
import { MultiComboBoxItem } from '../../../webComponents/MultiComboBoxItem/index.js';
import { MultiInput } from '../../../webComponents/MultiInput/index.js';
import { Panel } from '../../../webComponents/Panel/index.js';
import { SuggestionItem } from '../../../webComponents/SuggestionItem/index.js';
import { Tab } from '../../../webComponents/Tab/index.js';
import { TabContainer } from '../../../webComponents/TabContainer/index.js';
import { Token } from '../../../webComponents/Token/index.js';
import { AnalyticalTable } from '../index.js';
import type {
  AnalyticalTableCellInstance,
  AnalyticalTableColumnDefinition,
  AnalyticalTableInstance,
  AnalyticalTablePropTypes,
} from '../index.js';
import * as AnalyticalTableHooks from '../pluginHooks/AnalyticalTableHooks.js';
import type {
  AnalyticalTableStickyAutoToggleDetail,
  AnalyticalTableStickyColumnsChangeDetail,
} from '../pluginHooks/useStickyColumns.js';

const data = Array.from({ length: 12 }, (_, i) => ({
  name: `Name-${i}`,
  age: i,
  friend: { name: `Friend-${i}`, age: i + 100 },
  status: i % 2 === 0 ? 'even' : 'odd',
}));

const treeData = Array.from({ length: 6 }, (_, i) => ({
  name: `Parent-${i}`,
  age: i,
  friend: { name: `PFriend-${i}`, age: i + 100 },
  status: 'even',
  subRows: [{ name: `Child-${i}`, age: i + 50, friend: { name: `CFriend-${i}`, age: i + 200 }, status: 'odd' }],
}));

const noData: typeof data = [];

interface StickyHarnessProps extends Pick<
  AnalyticalTablePropTypes,
  | 'sortable'
  | 'groupable'
  | 'withRowHighlight'
  | 'highlightField'
  | 'withNavigationHighlight'
  | 'selectionMode'
  | 'scaleWidthMode'
  | 'visibleRows'
  | 'infiniteScroll'
  | 'infiniteScrollThreshold'
  | 'reactTableOptions'
> {
  columns: AnalyticalTableColumnDefinition[];
  /** When set, renders a "toggle" button that programmatically pins/unpins this column id. */
  toggleId?: string;
  /** Include the `useStickyColumns` plugin (default `true`). */
  withHook?: boolean;
  containerWidth?: string;
  /** When set, renders `set-narrow`/`set-wide` buttons that switch the container width at runtime. */
  resizable?: boolean;
  narrowWidth?: string;
  wideWidth?: string;
  tree?: boolean;
  empty?: boolean;
}

const markNoRowNavigated = () => false;

export const StickyHarness = ({
  columns,
  toggleId,
  withHook = true,
  containerWidth = '500px',
  resizable,
  narrowWidth = '180px',
  wideWidth = '600px',
  tree,
  empty,
  ...tableProps
}: StickyHarnessProps) => {
  const tableInstanceRef = useRef<AnalyticalTableInstance>(null);
  const [changeCount, setChangeCount] = useState(0);
  const [lastDetail, setLastDetail] = useState('');
  const [loadMoreCount, setLoadMoreCount] = useState(0);
  const [autoToggleCount, setAutoToggleCount] = useState(0);
  const [autoToggleLast, setAutoToggleLast] = useState('');
  const [width, setWidth] = useState(containerWidth);

  const handleStickyChange = useCallback((detail: AnalyticalTableStickyColumnsChangeDetail) => {
    setChangeCount((c) => c + 1);
    setLastDetail(JSON.stringify({ sticky: detail.sticky, stickyColumns: detail.stickyColumns }));
  }, []);
  const handleAutoToggle = useCallback((detail: AnalyticalTableStickyAutoToggleDetail) => {
    setAutoToggleCount((c) => c + 1);
    setAutoToggleLast(JSON.stringify({ enabled: detail.enabled, stickyColumns: detail.stickyColumns }));
  }, []);
  const handleLoadMore = useCallback(() => {
    setLoadMoreCount((c) => c + 1);
  }, []);

  const tableHooks = useMemo(
    () =>
      withHook
        ? [
            // eslint-disable-next-line react-hooks/rules-of-hooks -- factory, not a React hook
            AnalyticalTableHooks.useStickyColumns({
              onStickyColumnsChange: handleStickyChange,
              onAutoToggleSticky: handleAutoToggle,
            }),
          ]
        : [],
    [withHook, handleStickyChange, handleAutoToggle],
  );
  const style = useMemo(() => ({ width }), [width]);

  return (
    <>
      {toggleId && (
        <button
          type="button"
          data-testid="toggle"
          onClick={() => tableInstanceRef.current?.toggleStickyColumn(toggleId)}
        >
          toggle
        </button>
      )}
      {resizable && (
        <>
          <button type="button" data-testid="set-narrow" onClick={() => setWidth(narrowWidth)}>
            narrow
          </button>
          <button type="button" data-testid="set-wide" onClick={() => setWidth(wideWidth)}>
            wide
          </button>
        </>
      )}
      <AnalyticalTable
        tableInstance={tableInstanceRef}
        style={style}
        data={empty ? noData : tree ? treeData : data}
        columns={columns}
        tableHooks={tableHooks}
        isTreeTable={tree}
        onLoadMore={handleLoadMore}
        markNavigatedRow={tableProps.withNavigationHighlight ? markNoRowNavigated : undefined}
        {...tableProps}
      />
      <span data-testid="sticky-change-count">{changeCount}</span>
      <span data-testid="sticky-last">{lastDetail}</span>
      <span data-testid="auto-toggle-count">{autoToggleCount}</span>
      <span data-testid="auto-toggle-last">{autoToggleLast}</span>
      <span data-testid="load-more-count">{loadMoreCount}</span>
    </>
  );
};

const ROW_COUNT = 155;
const COLUMN_COUNT = 16;

// Reproduces the drifted `scrollOffset` bug: virtual-core drifts it on re-measure and a scroll element that can't
// scroll never reconciles it. The body can't scroll (`visibleRows={data.length}`); the collapsed Panel forces the
// re-measure on reveal. "Make scrollable" then lowers `visibleRows` (row count unchanged, so the re-sync effect doesn't
// run): a still-drifted offset is then written back and the body jumps to the end.
export const EmptyBlockHideRevealTestComp = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [scrollable, setScrollable] = useState(false);
  const data = useMemo(
    () => Array.from({ length: ROW_COUNT }, (_, index) => ({ name: `Name ${index}`, age: 20 + (index % 40) })),
    [],
  );
  const columns = useMemo<AnalyticalTableColumnDefinition[]>(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Age', accessor: 'age' },
    ],
    [],
  );
  return (
    <>
      <button onClick={() => setScrollable(true)}>Make scrollable</button>
      <div style={{ height: '510px', overflow: 'auto', border: '1px solid var(--sapList_BorderColor)' }}>
        <Panel
          headerText="Collapsible Section"
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
          noAnimation
        >
          <AnalyticalTable data={data} columns={columns} visibleRows={scrollable ? 10 : data.length} minRows={1} />
        </Panel>
      </div>
    </>
  );
};

// Same bug on the horizontal axis: the root can't scroll because the columns fit its width; the initially-unselected
// tab forces the re-measure on the tab switch. "Make scrollable" then narrows the container: a still-drifted offset is
// then written back and the root jumps to the end.
export const ColumnsFitWidthHideRevealTestComp = () => {
  const [scrollable, setScrollable] = useState(false);
  const data = useMemo(
    () =>
      Array.from({ length: 20 }, (_, rowIndex) => {
        const row: Record<string, string> = {};
        for (let colIndex = 0; colIndex < COLUMN_COUNT; colIndex++) {
          row[`col${colIndex}`] = `R${rowIndex}C${colIndex}`;
        }
        return row;
      }),
    [],
  );
  const columns = useMemo<AnalyticalTableColumnDefinition[]>(
    () =>
      // No explicit `width` → columns fill the width, so the root can't scroll horizontally.
      Array.from({ length: COLUMN_COUNT }, (_, colIndex) => ({
        Header: `Col ${colIndex}`,
        accessor: `col${colIndex}`,
      })),
    [],
  );
  return (
    <>
      <button onClick={() => setScrollable(true)}>Make scrollable</button>
      {/* Sized so the columns fill the width at ~60px each (no horizontal scroll). */}
      <div style={{ width: scrollable ? '500px' : '1080px' }}>
        <TabContainer>
          <Tab text="Other" selected>
            <div style={{ padding: '1rem' }}>Placeholder tab.</div>
          </Tab>
          <Tab text="Table">
            <AnalyticalTable data={data} columns={columns} />
          </Tab>
        </TabContainer>
      </div>
    </>
  );
};

const borderlessData = Array.from({ length: 20 }, (_, i) => ({
  name: `Name-${i}`,
  age: i,
  friend: { name: `Friend-${i}`, age: i + 100 },
}));

const borderlessColumns: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name' },
  { Header: 'Age', accessor: 'age' },
  { Header: 'Friend Name', accessor: 'friend.name' },
];

// A/B harness for the documented borderless recipes: `default` is the untouched baseline, `outer` removes the
// container frame, `vertical` removes the inter-column cell borders. 20 rows / visibleRows 5 → the custom vertical
// scrollbar renders.
export const BorderlessHarness = () => (
  <>
    <style>{`
      .at-borderless-container {
        --_ui5wcr-AnalyticalTable-OuterBorderBlock: none;
        --_ui5wcr-AnalyticalTable-OuterBorderInline: none;
        --sapList_TableFooterBorder: transparent;
      }
      .at-borderless-container [data-component-name="AnalyticalTableContainer"]::after {
        display: none;
      }
      .at-no-vertical-cell-borders [role="columnheader"],
      .at-no-vertical-cell-borders [data-column-id-cell] {
        border-inline-end: none;
      }
    `}</style>
    <div data-testid="default">
      <AnalyticalTable
        data={borderlessData}
        columns={borderlessColumns}
        selectionMode={AnalyticalTableSelectionMode.Multiple}
        visibleRows={5}
      />
    </div>
    <div data-testid="outer">
      <AnalyticalTable
        className="at-borderless-container"
        data={borderlessData}
        columns={borderlessColumns}
        selectionMode={AnalyticalTableSelectionMode.Multiple}
        visibleRows={5}
      />
    </div>
    <div data-testid="vertical">
      <AnalyticalTable
        className="at-no-vertical-cell-borders"
        data={borderlessData}
        columns={borderlessColumns}
        selectionMode={AnalyticalTableSelectionMode.Multiple}
        visibleRows={5}
      />
    </div>
  </>
);

// Virtualized, scrollable table with variable-height row subcomponents — drives the #6923 RO-loop regression spec.
const subComponentData = Array.from({ length: 200 }, (_, i) => ({
  name: `Name-${i}`,
  age: i,
  friend: { name: `Friend-${i}`, age: i + 100 },
}));

const subComponentColumns: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name' },
  { Header: 'Age', accessor: 'age' },
  { Header: 'Friend Name', accessor: 'friend.name' },
];

export const SubComponentResizeHarness = ({
  subComponentsBehavior = AnalyticalTableSubComponentsBehavior.Visible,
}: {
  subComponentsBehavior?: AnalyticalTablePropTypes['subComponentsBehavior'];
}) => {
  const renderRowSubComponent = useCallback((row) => {
    // Vary heights so re-measurement moves rows; one row has no subcomponent.
    if (row.index % 7 === 2) {
      return null;
    }
    const height = row.index % 3 === 0 ? 240 : row.index % 3 === 1 ? 120 : 60;
    return (
      <div
        data-testid={`subcomponent-${row.id}`}
        style={{ height: `${height}px`, background: 'var(--sapList_Background)' }}
      >
        {`subcomponent ${row.id} — ${height}px`}
      </div>
    );
  }, []);
  return (
    <AnalyticalTable
      data={subComponentData}
      columns={subComponentColumns}
      renderRowSubComponent={renderRowSubComponent}
      subComponentsBehavior={subComponentsBehavior}
      visibleRows={5}
    />
  );
};

// Scrolled near the end, then an async filter empties and refills with fewer rows than minRows: the DOM clamps
// scrollTop with no scroll event, and minRows (20) > result keeps itemCount constant so the re-sync effect can only
// re-fire via its rows.length dep. Drives the scrollOffset regression test (origin PR #8631).
export const ScrollOffsetAfterFilterHarness = () => {
  const full = useMemo(() => Array.from({ length: 500 }, (_, i) => ({ name: `Row-${i}`, age: i })), []);
  const [tableData, setTableData] = useState(full);
  const [loading, setLoading] = useState(false);
  const columns = useMemo<AnalyticalTableColumnDefinition[]>(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Age', accessor: 'age' },
    ],
    [],
  );
  const reactTableOptions = useMemo(() => ({ manualFilters: true }), []);
  const onTableScroll = useCallback(() => {
    const w = window as unknown as { __tableScrollCount?: number };
    w.__tableScrollCount = (w.__tableScrollCount ?? 0) + 1;
  }, []);
  return (
    <>
      <Button
        data-testid="filter"
        onClick={() => {
          setTableData([]);
          setLoading(true);
          setTimeout(() => {
            setTableData(full.filter((row) => row.age < 5));
            setLoading(false);
          }, 100);
        }}
      >
        Filter
      </Button>
      <AnalyticalTable
        data={tableData}
        columns={columns}
        loading={loading}
        reactTableOptions={reactTableOptions}
        onTableScroll={onTableScroll}
        visibleRows={15}
        minRows={20}
      />
    </>
  );
};

const placeholderColumns: AnalyticalTableColumnDefinition[] = [
  { Header: 'Name', accessor: 'name' },
  { Header: 'Age', accessor: 'age' },
];

export const LoadingPlaceholderHarness = (props: Partial<AnalyticalTablePropTypes>) => (
  <AnalyticalTable
    columns={placeholderColumns}
    data={noData}
    loading
    selectionMode={AnalyticalTableSelectionMode.Multiple}
    {...props}
  />
);

interface CustomFilterPopoverHarnessProps extends Partial<AnalyticalTablePropTypes> {
  filterControl?: 'MultiComboBox' | 'ComboBox' | 'Input' | 'MultiInput';
}

export const CustomFilterPopoverHarness = ({
  filterControl = 'MultiComboBox',
  ...props
}: CustomFilterPopoverHarnessProps) => {
  const columns = useMemo<AnalyticalTableColumnDefinition[]>(
    () => [
      {
        Header: 'Name',
        accessor: 'name',
        filter: (rows, columnIds, filterValue) => {
          const selected = (filterValue as unknown as string[]) ?? [];
          if (!selected.length) {
            return rows;
          }
          return rows.filter((row) => selected.includes(row.values[columnIds[0]]));
        },
        Filter: ({ column }: ComponentProps<NonNullable<AnalyticalTableColumnDefinition['Filter']>>) => {
          const names = ['Name-0', 'Name-1', 'Name-2'];
          if (filterControl === 'ComboBox') {
            return (
              <ComboBox
                accessibleName="Name filter"
                value={column.filterValue?.[0] ?? ''}
                onChange={(e) => column.setFilter(e.target.value ? [e.target.value] : undefined)}
              >
                {names.map((name) => (
                  <ComboBoxItem key={name} text={name} />
                ))}
              </ComboBox>
            );
          }
          if (filterControl === 'MultiInput') {
            return (
              <MultiInput
                accessibleName="Name filter"
                showSuggestions
                noTypeahead
                value=""
                onChange={(e) => {
                  if (names.includes(e.target.value)) {
                    column.setFilter([...new Set([...(column.filterValue ?? []), e.target.value])]);
                    e.target.value = '';
                  }
                }}
                tokens={(column.filterValue ?? []).map((name) => (
                  <Token key={name} text={name} />
                ))}
              >
                {names.map((name) => (
                  <SuggestionItem key={name} text={name} />
                ))}
              </MultiInput>
            );
          }
          if (filterControl === 'Input') {
            return (
              <Input
                accessibleName="Name filter"
                showSuggestions
                noTypeahead
                value={column.filterValue?.[0] ?? ''}
                onChange={(e) => column.setFilter(e.target.value ? [e.target.value] : undefined)}
              >
                {names.map((name) => (
                  <SuggestionItem key={name} text={name} />
                ))}
              </Input>
            );
          }
          return (
            <MultiComboBox
              accessibleName="Name filter"
              selectedValues={column.filterValue ?? []}
              onSelectionChange={(e) => {
                const values = e.detail.items.map((item) => item.getAttribute('value'));
                column.setFilter(values.length ? values : undefined);
              }}
            >
              {names.map((name) => (
                <MultiComboBoxItem key={name} text={name} value={name} />
              ))}
            </MultiComboBox>
          );
        },
      },
      { Header: 'Age', accessor: 'age' },
    ],
    [filterControl],
  );
  return <AnalyticalTable data={data} columns={columns} filterable sortable {...props} />;
};

const LinkCell = (props: AnalyticalTableCellInstance) => {
  const callbackRef = AnalyticalTableHooks.useF2CellEdit.useCallbackRef(props);
  return (
    <Link href="#review" ref={callbackRef}>
      {props.value}
    </Link>
  );
};

const f2Columns: AnalyticalTableColumnDefinition[] = [
  // Interactive column without a `cellLabel` — the hook builds the cell `aria-label` from `interactiveElementName`.
  { Header: 'Title', accessor: 'title', Cell: LinkCell, interactiveElementName: 'Link' },
  // Plain column with neither `interactiveElementName` nor `cellLabel` — must keep its `aria-labelledby`.
  { Header: 'Status', accessor: 'status' },
];

const f2Data = [{ title: 'Annual Review', status: 'open' }];
const f2TableHooks = [AnalyticalTableHooks.useF2CellEdit];

export const F2CellEditHarness = () => <AnalyticalTable columns={f2Columns} data={f2Data} tableHooks={f2TableHooks} />;

// React (dev) walks props up to depth 3 for its performance tracks; reaching `window` there exposes `window.top`.
const reachesWindow = (value: unknown, depth = 0): boolean => {
  if (value === window) {
    return true;
  }
  if (depth >= 3 || value === null || typeof value !== 'object') {
    return false;
  }
  return Object.keys(value).some((key) => key[0] !== '_' && reachesWindow(value[key], depth + 1));
};

const propsLeakCheckColumns: AnalyticalTableColumnDefinition[] = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (props: AnalyticalTableCellInstance) => (
      <span data-testid={`cell-${props.row.id}`} data-props-reach-window={String(reachesWindow(props))}>
        {props.value}
      </span>
    ),
  },
  { Header: 'Age', accessor: 'age' },
];

export const CellPropsEventLeakHarness = ({ selectionMode }: Pick<AnalyticalTablePropTypes, 'selectionMode'>) => {
  const [selectCount, setSelectCount] = useState(0);
  return (
    <>
      <span data-testid="select-count">{selectCount}</span>
      <AnalyticalTable
        columns={propsLeakCheckColumns}
        data={data}
        selectionMode={selectionMode}
        onRowSelect={() => {
          setSelectCount((prev) => prev + 1);
        }}
      />
    </>
  );
};
