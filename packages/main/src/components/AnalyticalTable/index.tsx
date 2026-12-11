'use client';

import { defaultRangeExtractor, useVirtualizer } from '@tanstack/react-virtual';
import type { Virtualizer } from '@tanstack/react-virtual';
import { ARIA_LABEL_EMPTY_CELL } from '@ui5/webcomponents/dist/generated/i18n/i18n-defaults.js';
import {
  debounce,
  enrichEventWithDetails,
  useI18nBundle,
  useIsomorphicLayoutEffect,
  useIsRTL,
  useStylesheet,
  useSyncRef,
} from '@ui5/webcomponents-react-base';
import { clsx } from 'clsx';
import type { CSSProperties } from 'react';
import { forwardRef, useCallback, useEffect, useId, useMemo, useRef } from 'react';
import { AnalyticalTableNoDataReason } from '../../enums/AnalyticalTableNoDataReason.js';
import { AnalyticalTablePopinDisplay } from '../../enums/AnalyticalTablePopinDisplay.js';
import { AnalyticalTableScaleWidthMode } from '../../enums/AnalyticalTableScaleWidthMode.js';
import { AnalyticalTableSelectionBehavior } from '../../enums/AnalyticalTableSelectionBehavior.js';
import { AnalyticalTableSelectionMode } from '../../enums/AnalyticalTableSelectionMode.js';
import { AnalyticalTableSubComponentsBehavior } from '../../enums/AnalyticalTableSubComponentsBehavior.js';
import { AnalyticalTableVisibleRowCountMode } from '../../enums/AnalyticalTableVisibleRowCountMode.js';
import {
  COLLAPSE_NODE,
  COLLAPSE_PRESS_SPACE,
  DESELECT_ALL,
  EXPAND_NODE,
  EXPAND_PRESS_SPACE,
  FILTERED,
  GROUPED,
  HIGHLIGHT_COLUMN,
  INVALID_TABLE,
  LIST_NO_DATA,
  FIXED_COLUMN,
  FREEZE_COLUMN,
  UNFREEZE_COLUMN,
  NAVIGATION_COLUMN,
  NO_DATA_FILTERED,
  PLEASE_WAIT,
  ROW_COLLAPSED,
  ROW_EXPANDED,
  SELECT_ALL,
  SELECT_ALL_PRESS_SPACE,
  SELECT_PRESS_SPACE,
  SELECTION_COLUMN,
  UNSELECT_ALL_PRESS_SPACE,
  UNSELECT_PRESS_SPACE,
} from '../../i18n/i18n-defaults.js';
import { BusyIndicator } from '../../webComponents/BusyIndicator/index.js';
import { FlexBox } from '../FlexBox/index.js';
import { classNames, styleData } from './AnalyticalTable.module.css.js';
import { ColumnHeaderContainer } from './ColumnHeader/ColumnHeaderContainer.js';
import { DefaultColumn } from './defaults/Column/index.js';
import { TablePlaceholder } from './defaults/LoadingComponent/TablePlaceholder.js';
import { DefaultNoDataComponent } from './defaults/NoDataComponent/index.js';
import { useA11y } from './hooks/useA11y.js';
import { useAutoResize } from './hooks/useAutoResize.js';
import { useCanUseVoiceOver } from './hooks/useCanUseVoiceOver.js';
import { useColumnResizing } from './hooks/useColumnResizing.js';
import { useColumnsDeps } from './hooks/useColumnsDeps.js';
import { useColumnDragAndDrop } from './hooks/useDragAndDrop.js';
import { useDynamicColumnWidths } from './hooks/useDynamicColumnWidths.js';
import { useFontsReady } from './hooks/useFontsReady.js';
import { useGroupBy } from './hooks/useGroupBy.js';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation.js';
import { useNativeScrollbar } from './hooks/useNativeScrollbar.js';
import { usePopIn } from './hooks/usePopIn.js';
import { useRowHighlight } from './hooks/useRowHighlight.js';
import { useRowNavigationIndicators } from './hooks/useRowNavigationIndicator.js';
import { useRowSelect } from './hooks/useRowSelect.js';
import { useRowSelectionColumn } from './hooks/useRowSelectionColumn.js';
import { useScrollToRef } from './hooks/useScrollToRef.js';
import { useSelectionChangeCallback } from './hooks/useSelectionChangeCallback.js';
import { useSingleRowStateSelection } from './hooks/useSingleRowStateSelection.js';
import { useStyling } from './hooks/useStyling.js';
import { useSyncScroll } from './hooks/useSyncScroll.js';
import { useToggleRowExpand } from './hooks/useToggleRowExpand.js';
import { useVisibleColumnsWidth } from './hooks/useVisibleColumnsWidth.js';
import { useColumnOrder, useExpanded, useFilters, useGlobalFilter, useSortBy, useTable } from './react-table/index.js';
import { VerticalScrollbar } from './scrollbars/VerticalScrollbar.js';
import { VirtualTableBody } from './TableBody/VirtualTableBody.js';
import { VirtualTableBodyContainer } from './TableBody/VirtualTableBodyContainer.js';
import { stateReducer } from './tableReducer/stateReducer.js';
import { TitleBar } from './TitleBar/index.js';
import type {
  AnalyticalTableColumnDefinition,
  AnalyticalTableDomRef,
  AnalyticalTablePropTypes,
  AnalyticalTableState,
  CellInstance,
  DivWithCustomScrollProp,
  FilterProps,
  ReactTableHooks,
  TableInstance,
} from './types/index.js';
import {
  getCombinedElementsHeight,
  getRowHeight,
  getSubRowsByString,
  tagNamesWhichShouldNotSelectARow,
} from './util/index.js';
import { VerticalResizer } from './VerticalResizer.js';

// When a sorted column is removed from the visible columns array (e.g. when "popped-in"), it doesn't clean up the sorted columns leading to an undefined `sortType`.
const sortTypesFallback = {
  undefined: () => undefined,
};

// A hidden element (e.g. `display: none`) measures 0; reporting that makes virtual-core compensate the
// scroll and bake in a drift that never reconciles. Report the size it already believes the item is - zero delta, no drift.
const stableSize = <ItemElement extends Element>(
  measured: number,
  el: ItemElement,
  instance: Virtualizer<DivWithCustomScrollProp, ItemElement>,
) => {
  if (measured === 0 && el instanceof HTMLElement && el.offsetParent === null) {
    const index = instance.indexFromElement(el);
    const key = instance.options.getItemKey?.(index) ?? index;
    return (
      instance.itemSizeCache.get(key) ?? instance.measurementsCache[index]?.size ?? instance.options.estimateSize(index)
    );
  }
  return measured;
};

const measureElement = (
  el: HTMLElement,
  _entry: ResizeObserverEntry | undefined,
  instance: Virtualizer<DivWithCustomScrollProp, HTMLElement>,
) => {
  return stableSize(el.offsetHeight, el, instance);
};

/**
 * The `AnalyticalTable` provides a set of convenient functions for responsive table design, including virtualization of rows and columns, infinite scrolling and customizable columns that will, unless otherwise defined, distribute the available space equally among themselves.
 * It also provides several possibilities for working with the data, including sorting, filtering, grouping and aggregation.
 *
 * __Note:__ Some features listed below have technical limitations, lack a defined design specification, or should be enabled by default to align with UXC guidelines:
 *
 *| Function / Feature                    | Reason                                                                                                                                                                                                                                                   |
 *|---------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 *| `useF2CellEdit` plugin hook           | To mimic the `sap.ui.table` edit-mode and tabbing behavior, use the `useF2CellEdit` plugin hook.                                                                                                                                                         |
 *| Sticky (frozen-start) columns         | Supported **experimentally** via the `useStickyColumns` plugin hook (`sticky: 'start'` column option and/or `tableInstance.toggleStickyColumn`). `renderRowSubComponent` and `responsivePopIn` are not supported; grouped columns auto-pin. See the "Sticky Columns" docs section.                                            |
 *| Pop-in behavior                       | The `sap.ui.table` doesn’t support pop-in behavior (unlike `sap.m.Table`); it’s unclear whether this should be part of the design.                                                                                                                       |
 *| `visibleRowCountMode: "Auto"`         | `"AutoWithEmptyRows"` is preferred. `"Auto"` mode can lead to inconsistent table heights depending on the container.                                                                                                                                     |
 *| `alwaysShowBusyIndicator`             | Should generally be `true`, only if loading times are over 1 second, the default skeleton loading indicator is sufficient: [Fiori Skeleton Loading](https://www.sap.com/design-system/fiori-design-ios/ui-elements/patterns/skeleton-loading/?external). |
 *| `scaleWidthMode`                      | Only the default mode is available out of the box for the `sap.m.Table`; similar behavior to the `"Grow"` mode can be achieved in `sap.ui.table` using `autoResizeColumn`.                                                                               |
 *| `renderRowSubComponent`               | There is no design/UX concept for this functionality.                                                                                                                                                                                                    |
 *| `useIndeterminateRowSelection`        | There is no design/UX concept for this functionality.                                                                                                                                                                                                    |
 *| `useRowDisableSelection` (deprecated) | Table rows should not be disabled.                                                                                                                                                                                                                       |
 *
 */
const AnalyticalTable = forwardRef<AnalyticalTableDomRef, AnalyticalTablePropTypes>((props, ref) => {
  const {
    accessibleName,
    accessibleNameRef,
    adjustTableHeightOnPopIn,
    alternateRowColor,
    alwaysShowBusyIndicator,
    className,
    columnOrder,
    columns,
    data: rawData,
    extension,
    filterable,
    globalFilterValue,
    groupBy,
    groupable,
    header,
    headerRowHeight,
    highlightField = 'status',
    infiniteScroll,
    infiniteScrollThreshold = 20,
    isTreeTable,
    loading,
    loadingDelay,
    markNavigatedRow,
    minRows = 5,
    noDataText,
    overscanCount,
    overscanCountHorizontal = 10,
    retainColumnWidth,
    reactTableOptions,
    renderRowSubComponent,
    rowHeight,
    scaleWidthMode = AnalyticalTableScaleWidthMode.Default,
    scaleXFactor,
    selectedRowIds,
    selectionBehavior = AnalyticalTableSelectionBehavior.Row,
    selectionMode = AnalyticalTableSelectionMode.None,
    showOverlay,
    sortable,
    style,
    subComponentsBehavior = AnalyticalTableSubComponentsBehavior.Expandable,
    subRowsKey = 'subRows',
    tableHooks = [],
    tableInstance,
    visibleRowCountMode = AnalyticalTableVisibleRowCountMode.Fixed,
    visibleRows = 15,
    withNavigationHighlight,
    withRowHighlight,
    onColumnsReorder,
    onGroup,
    onLoadMore,
    onRowClick,
    onRowContextMenu,
    onRowExpandChange,
    onRowSelect,
    onSort,
    onTableScroll,
    onAutoResize,
    onFilter,
    NoDataComponent = DefaultNoDataComponent,
    additionalEmptyRowsCount = 0,
    ...rest
  } = props;

  useStylesheet(styleData, AnalyticalTable.displayName);
  const isInitialized = useRef(false);
  const fontsReady = useFontsReady();
  const { nativeScrollbar, scrollbarWidth } = useNativeScrollbar();
  const canUseVoiceOver = useCanUseVoiceOver();

  const alwaysShowSubComponent =
    subComponentsBehavior === AnalyticalTableSubComponentsBehavior.Visible ||
    subComponentsBehavior === AnalyticalTableSubComponentsBehavior.IncludeHeight;

  const uniqueId = useId();
  const i18nBundle = useI18nBundle('@ui5/webcomponents-react');
  const i18nBundleWc = useI18nBundle('@ui5/webcomponents');
  const titleBarId = `titlebar-${uniqueId}`;
  const invalidTableTextId = `invalidTableText-${uniqueId}`;

  const cellSelectDescId = `cell-select-${uniqueId}`;
  const cellUnselectDescId = `cell-unselect-${uniqueId}`;
  const cellExpandDescId = `cell-expand-${uniqueId}`;
  const cellCollapseDescId = `cell-collapse-${uniqueId}`;
  const cellEmptyDescId = `cell-empty-${uniqueId}`;
  const headerSelectAllDescId = `header-select-all-${uniqueId}`;
  const headerDeselectAllDescId = `header-deselect-all-${uniqueId}`;

  const tableRef = useRef<DivWithCustomScrollProp>(null);
  const parentRef = useRef<DivWithCustomScrollProp>(null);
  const verticalScrollBarRef = useRef<DivWithCustomScrollProp>(null);

  const getSubRows = useCallback((row) => getSubRowsByString(subRowsKey, row) || [], [subRowsKey]);

  const invalidTableA11yText = i18nBundle.getText(INVALID_TABLE);
  const tableInstanceRef = useRef<TableInstance>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const dedupedOnFilter = useMemo(
    () => (typeof onFilter === 'function' ? debounce(onFilter, 0) : undefined),
    [onFilter],
  );

  useEffect(
    () => () => {
      dedupedOnFilter?.cancel();
    },
    [dedupedOnFilter],
  );

  tableInstanceRef.current = useTable(
    {
      columns,
      data: rawData,
      defaultColumn: DefaultColumn,
      getSubRows,
      stateReducer,
      disableFilters: !filterable,
      disableSortBy: !sortable,
      disableGroupBy: isTreeTable || (!alwaysShowSubComponent && renderRowSubComponent) ? true : !groupable,
      selectSubRows: false,
      sortTypes: sortTypesFallback,
      webComponentsReactProperties: {
        a11yElementIds: {
          cellSelectDescId,
          cellUnselectDescId,
          cellExpandDescId,
          cellCollapseDescId,
          cellEmptyDescId,
          headerSelectAllDescId,
          headerDeselectAllDescId,
        },
        translatableTexts: {
          selectAllText: i18nBundle.getText(SELECT_ALL),
          deselectAllText: i18nBundle.getText(DESELECT_ALL),
          expandNodeA11yText: i18nBundle.getText(EXPAND_NODE),
          collapseNodeA11yText: i18nBundle.getText(COLLAPSE_NODE),
          filteredA11yText: i18nBundle.getText(FILTERED),
          groupedA11yText: i18nBundle.getText(GROUPED),
          selectAllA11yText: i18nBundle.getText(SELECT_ALL_PRESS_SPACE),
          deselectAllA11yText: i18nBundle.getText(UNSELECT_ALL_PRESS_SPACE),
          rowExpandedAnnouncementText: i18nBundle.getText(ROW_EXPANDED),
          rowCollapsedAnnouncementText: i18nBundle.getText(ROW_COLLAPSED),
          selectionHeaderCellText: i18nBundle.getText(SELECTION_COLUMN),
          highlightHeaderCellText: i18nBundle.getText(HIGHLIGHT_COLUMN),
          navigationHeaderCellText: i18nBundle.getText(NAVIGATION_COLUMN),
          fixedColumnText: i18nBundle.getText(FIXED_COLUMN),
          freezeColumnText: i18nBundle.getText(FREEZE_COLUMN),
          unfreezeColumnText: i18nBundle.getText(UNFREEZE_COLUMN),
        },
        alternateRowColor,
        alwaysShowSubComponent,
        canUseVoiceOver,
        classes: classNames,
        fontsReady,
        highlightField,
        nativeScrollbar,
        scrollbarWidth,
        isTreeTable,
        loading,
        markNavigatedRow,
        renderRowSubComponent,
        scaleWidthMode,
        selectionBehavior,
        selectionMode,
        showOverlay,
        subRowsKey,
        tableRef,
        tagNamesWhichShouldNotSelectARow,
        uniqueId,
        withNavigationHighlight,
        withRowHighlight,
        onAutoResize,
        onColumnsReorder,
        onGroup,
        onRowClick,
        onRowContextMenu,
        onRowExpandChange,
        onRowSelect,
        onSort,
        onFilter: dedupedOnFilter,
      },
      ...reactTableOptions,
    },
    useFilters,
    useGlobalFilter,
    useColumnOrder,
    useGroupBy,
    useSortBy,
    useExpanded,
    useRowSelect,
    useColumnResizing,
    useColumnsDeps,
    useRowSelectionColumn,
    useAutoResize,
    useSingleRowStateSelection,
    useSelectionChangeCallback,
    useRowHighlight,
    useRowNavigationIndicators,
    useDynamicColumnWidths,
    useStyling,
    useToggleRowExpand,
    useA11y,
    usePopIn,
    useVisibleColumnsWidth,
    useKeyboardNavigation,
    useColumnDragAndDrop,
    ...tableHooks,
  );

  const {
    getTableProps,
    headerGroups,
    rows,
    prepareRow,
    setColumnOrder,
    dispatch,
    totalColumnsWidth,
    visibleColumns,
    visibleColumnsWidth,
    setGroupBy,
    setGlobalFilter,
    stickyStartIndices = [],
    totalStickyStartWidth = 0,
  } = tableInstanceRef.current;

  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && headerGroups.length > 1) {
      console.error(
        '[AnalyticalTable] Nested column headers are not supported. Please flatten your column definitions.',
      );
    }
  }, [headerGroups.length]);

  const tableState: AnalyticalTableState = tableInstanceRef.current.state;
  const { popInColumns, triggerScroll } = tableState;
  const isGrouped = !!tableState.groupBy.length;

  const noDataTextI18n = i18nBundle.getText(LIST_NO_DATA);
  const noDataTextFiltered = i18nBundle.getText(NO_DATA_FILTERED);
  const noDataFiltered = tableState.filters?.length > 0 || tableState.globalFilter;
  const noDataTextLocal = noDataText ?? (noDataFiltered ? noDataTextFiltered : noDataTextI18n);

  const [componentRef, analyticalTableRef] = useSyncRef<AnalyticalTableDomRef>(ref);
  const [cbRef, scrollToRef] = useScrollToRef(componentRef, dispatch);
  // @ts-expect-error: is HTMLElement
  const isRtl = useIsRTL(analyticalTableRef);

  const stickyRangeExtractor = useCallback(
    (range) => {
      if (stickyStartIndices.length === 0) {
        return defaultRangeExtractor(range);
      }
      const defaultRange = defaultRangeExtractor(range);
      const combined = new Set([...stickyStartIndices, ...defaultRange]);
      return [...combined].sort((a, b) => a - b);
    },
    [stickyStartIndices],
  );

  const columnVirtualizer = useVirtualizer({
    count: visibleColumnsWidth.length,
    getScrollElement: () => tableRef.current,
    estimateSize: useCallback((index) => visibleColumnsWidth[index], [visibleColumnsWidth]),
    horizontal: true,
    overscan: isRtl || scaleWidthMode !== AnalyticalTableScaleWidthMode.Default ? Infinity : overscanCountHorizontal,
    indexAttribute: 'data-column-index',
    // tanstack/virtual uses rounded values per default, leading to unnecessary scrollbars
    measureElement: (el, _entry, instance) =>
      stableSize(el.getBoundingClientRect().width / (scaleXFactor || 1), el, instance),
    rangeExtractor: stickyStartIndices.length > 0 ? stickyRangeExtractor : undefined,
  });

  // force re-measure if `visibleColumns` change
  useEffect(() => {
    if (isInitialized.current && visibleColumns.length) {
      columnVirtualizer.measure();
    } else {
      isInitialized.current = true;
    }
  }, [visibleColumns.length]);
  // force re-measure if `state.groupBy`, `state.columnOrder` or `state.stickyColumns` changes (all reorder columns)
  useEffect(() => {
    if (isInitialized.current && (tableState.groupBy || tableState.columnOrder || tableState.stickyColumns)) {
      setTimeout(() => {
        columnVirtualizer.measure();
      }, 100);
    } else {
      isInitialized.current = true;
    }
  }, [tableState.groupBy, tableState.columnOrder, tableState.stickyColumns]);

  useEffect(() => {
    if (triggerScroll && triggerScroll.direction === 'horizontal') {
      if (triggerScroll.type === 'offset') {
        columnVirtualizer.scrollToOffset(...triggerScroll.args);
      } else {
        columnVirtualizer.scrollToIndex(...triggerScroll.args);
      }
    }
  }, [columnVirtualizer, triggerScroll]);

  const hasStickyColumns = stickyStartIndices.length > 0;

  const includeSubCompRowHeight =
    !!renderRowSubComponent &&
    (subComponentsBehavior === AnalyticalTableSubComponentsBehavior.IncludeHeight ||
      subComponentsBehavior === AnalyticalTableSubComponentsBehavior.IncludeHeightExpandable) &&
    !!tableState.subComponentsHeight &&
    !!Object.keys(tableState.subComponentsHeight);

  if (tableInstance && {}.hasOwnProperty.call(tableInstance, 'current')) {
    (tableInstance as { current: TableInstance }).current = tableInstanceRef.current;
  }
  if (typeof tableInstance === 'function') {
    tableInstance(tableInstanceRef.current);
  }

  const prevExtensionsHeight = useRef<number>(0);
  const titleBarRef = useRef<HTMLDivElement>(null);
  const extensionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const extensionsHeight = getCombinedElementsHeight(prevExtensionsHeight, titleBarRef, extensionRef, headerRef);

  const internalRowHeight = getRowHeight(rowHeight, tableRef);
  const internalHeaderRowHeight = headerRowHeight ?? internalRowHeight;
  const popInRowHeight = (() => {
    if (popInColumns?.length) {
      return popInColumns.reduce(
        (acc, cur) =>
          cur.popinDisplay === AnalyticalTablePopinDisplay.Block
            ? acc + internalRowHeight + 16 // 16px for Header
            : acc + internalRowHeight,
        internalRowHeight,
      );
    } else {
      return internalRowHeight;
    }
  })();

  const internalVisibleRowCount = tableState.visibleRows ?? visibleRows;

  const updateTableClientWidth = useCallback(() => {
    if (tableRef.current) {
      dispatch({
        type: 'TABLE_RESIZE',
        payload: {
          // Sticky mode uses `clientWidth` so the vertical scrollbar is excluded from the width distribution.
          tableClientWidth:
            hasStickyColumns || (scaleXFactor && scaleXFactor !== 1)
              ? tableRef.current.clientWidth
              : tableRef.current.getBoundingClientRect().width,
        },
      });
    }
  }, [dispatch, scaleXFactor, hasStickyColumns]);

  const updateRowsCount = useCallback(() => {
    if (
      (visibleRowCountMode === AnalyticalTableVisibleRowCountMode.Auto ||
        visibleRowCountMode === AnalyticalTableVisibleRowCountMode.AutoWithEmptyRows) &&
      analyticalTableRef.current?.parentElement
    ) {
      const parentElement = analyticalTableRef.current?.parentElement;
      const tableYPosition =
        parentElement &&
        getComputedStyle(parentElement).position === 'relative' &&
        analyticalTableRef.current?.offsetTop
          ? analyticalTableRef.current?.offsetTop
          : 0;
      const parentHeight = parentElement?.getBoundingClientRect().height;
      const tableHeight = parentHeight ? parentHeight - tableYPosition : 0;
      // a horizontal scrollbar in the container consumes vertical space that must not count towards the rows
      const tableContainer = tableRef.current;
      const horizontalScrollbarHeight =
        tableContainer && tableContainer.scrollWidth > tableContainer.clientWidth ? scrollbarWidth : 0;
      const bodyHeight = tableHeight - extensionsHeight - horizontalScrollbarHeight;
      let subCompsRowCount = 0;
      if (includeSubCompRowHeight) {
        let localBodyHeight = 0;
        let i = 0;
        while (localBodyHeight < bodyHeight) {
          if (tableState.subComponentsHeight[i]) {
            localBodyHeight += tableState.subComponentsHeight[i].subComponentHeight + popInRowHeight;
          } else if (rows[i]) {
            localBodyHeight += popInRowHeight;
          } else {
            break;
          }
          if (localBodyHeight >= bodyHeight) {
            break;
          }
          subCompsRowCount++;
          i++;
        }
        dispatch({
          type: 'VISIBLE_ROWS',
          payload: { visibleRows: Math.max(1, subCompsRowCount) },
        });
      } else {
        const rowCount = Math.max(1, Math.floor(bodyHeight / popInRowHeight));
        dispatch({
          type: 'VISIBLE_ROWS',
          payload: { visibleRows: rowCount },
        });
      }
    }
  }, [
    extensionsHeight,
    popInRowHeight,
    visibleRowCountMode,
    includeSubCompRowHeight,
    tableState.subComponentsHeight,
    scrollbarWidth,
  ]);

  useEffect(() => {
    setGlobalFilter(globalFilterValue);
  }, [globalFilterValue, setGlobalFilter]);

  useEffect(() => {
    const debouncedWidthObserverFn = debounce(updateTableClientWidth, 60);
    const tableWidthObserver = new ResizeObserver(debouncedWidthObserverFn);
    tableWidthObserver.observe(tableRef.current);

    const debouncedHeightObserverFn = debounce(updateRowsCount, 60);
    const parentHeightObserver = new ResizeObserver(debouncedHeightObserverFn);
    if (analyticalTableRef.current?.parentElement) {
      parentHeightObserver.observe(analyticalTableRef.current?.parentElement);
    }
    return () => {
      debouncedHeightObserverFn.cancel();
      debouncedWidthObserverFn.cancel();
      tableWidthObserver.disconnect();
      parentHeightObserver.disconnect();
    };
  }, [updateTableClientWidth, updateRowsCount, analyticalTableRef]);

  useIsomorphicLayoutEffect(() => {
    dispatch({ type: 'IS_RTL', payload: { isRtl } });
  }, [isRtl]);

  useIsomorphicLayoutEffect(() => {
    updateTableClientWidth();
  }, [updateTableClientWidth]);

  useIsomorphicLayoutEffect(() => {
    updateRowsCount();
  }, [updateRowsCount]);

  useEffect(() => {
    if (tableState.visibleRows !== undefined && visibleRowCountMode === AnalyticalTableVisibleRowCountMode.Fixed) {
      dispatch({
        type: 'VISIBLE_ROWS',
        payload: { visibleRows: undefined },
      });
    }
  }, [visibleRowCountMode, tableState.visibleRows, dispatch]);

  useEffect(() => {
    if (groupBy) {
      setGroupBy(groupBy);
    }
  }, [groupBy, setGroupBy]);

  useEffect(() => {
    if (selectedRowIds) {
      dispatch({ type: 'SET_SELECTED_ROW_IDS', payload: { selectedRowIds } });
    }
  }, [dispatch, selectedRowIds]);

  const tableBodyHeight = useMemo(() => {
    if (typeof tableState.bodyHeight === 'number') {
      return tableState.bodyHeight;
    }
    let rowNum: number;
    const noDataAuto = !rows.length && visibleRowCountMode.startsWith('Auto');
    if (visibleRowCountMode === AnalyticalTableVisibleRowCountMode.AutoWithEmptyRows || noDataAuto) {
      rowNum = internalVisibleRowCount;
    } else {
      rowNum = rows.length < internalVisibleRowCount ? Math.max(rows.length, minRows) : internalVisibleRowCount;
    }

    const rowHeight =
      visibleRowCountMode === AnalyticalTableVisibleRowCountMode.Auto ||
      visibleRowCountMode === AnalyticalTableVisibleRowCountMode.AutoWithEmptyRows ||
      tableState.interactiveRowsHavePopIn ||
      adjustTableHeightOnPopIn
        ? popInRowHeight
        : internalRowHeight;

    if (includeSubCompRowHeight) {
      let initialBodyHeightWithSubComps = 0;
      for (let i = 0; i < rowNum; i++) {
        if (tableState.subComponentsHeight[i]) {
          initialBodyHeightWithSubComps += tableState.subComponentsHeight[i].subComponentHeight + rowHeight;
        } else {
          initialBodyHeightWithSubComps += rowHeight;
        }
      }
      return initialBodyHeightWithSubComps;
    }
    return rowHeight * rowNum;
  }, [
    internalRowHeight,
    rows.length,
    internalVisibleRowCount,
    minRows,
    popInRowHeight,
    visibleRowCountMode,
    tableState.interactiveRowsHavePopIn,
    adjustTableHeightOnPopIn,
    includeSubCompRowHeight,
    tableState.subComponentsHeight,
    tableState.bodyHeight,
  ]);

  // scroll bar detection
  useEffect(() => {
    const visibleRowCount =
      rows.length < internalVisibleRowCount ? Math.max(rows.length, minRows) : internalVisibleRowCount;
    if (popInRowHeight !== internalRowHeight) {
      dispatch({
        type: 'TABLE_SCROLLING_ENABLED',
        payload: { isScrollable: visibleRowCount * popInRowHeight > tableBodyHeight || rows.length > visibleRowCount },
      });
    } else {
      dispatch({ type: 'TABLE_SCROLLING_ENABLED', payload: { isScrollable: rows.length > visibleRowCount } });
    }
  }, [rows.length, minRows, internalVisibleRowCount, popInRowHeight, tableBodyHeight]);

  const noDataStyles = {
    height: `${tableBodyHeight}px`,
    width: totalColumnsWidth ? `${totalColumnsWidth}px` : '100%',
  };

  useEffect(() => {
    if (columnOrder?.length > 0) {
      setColumnOrder(columnOrder);
    }
  }, [columnOrder]);

  const inlineStyle = useMemo(() => {
    const tableStyles = {
      maxWidth: '100%',
      overflowX: 'auto',
      display: 'flex',
      flexDirection: 'column',
    };
    if (rowHeight) {
      tableStyles['--_ui5wcr-AnalyticalTableRowHeight'] = `${rowHeight}px`;
      tableStyles['--_ui5wcr-AnalyticalTableHeaderRowHeight'] = `${rowHeight}px`;
    }
    if (headerRowHeight) {
      tableStyles['--_ui5wcr-AnalyticalTableHeaderRowHeight'] = `${headerRowHeight}px`;
    }

    tableStyles['--_ui5wcr-AnalyticalTable-ScrollbarWidth'] = `${scrollbarWidth}px`;

    if (tableState.tableClientWidth > 0) {
      return {
        ...tableStyles,
        ...style,
      } as CSSProperties;
    }
    return {
      ...tableStyles,
      ...style,
      visibility: 'hidden',
    } as CSSProperties;
  }, [tableState.tableClientWidth, style, rowHeight, headerRowHeight, scrollbarWidth]);

  useEffect(() => {
    if (retainColumnWidth && tableState.columnResizing?.isResizingColumn && tableState.tableColResized == null) {
      dispatch({ type: 'TABLE_COL_RESIZED', payload: true });
    }
    if (tableState.tableColResized && !retainColumnWidth) {
      dispatch({ type: 'TABLE_COL_RESIZED', payload: undefined });
    }
  }, [tableState.columnResizing, retainColumnWidth, tableState.tableColResized]);

  useSyncScroll(
    hasStickyColumns ? tableRef : parentRef,
    verticalScrollBarRef,
    tableState.isScrollable,
    nativeScrollbar,
  );

  // Content-based key so `measure()` re-fires when widths change (not on every render's new array ref).
  const visibleColumnsWidthKey = visibleColumnsWidth.join(',');
  useEffect(() => {
    columnVirtualizer.measure();
  }, [
    columnVirtualizer,
    tableState.columnOrder,
    tableState.columnResizing?.isResizingColumn,
    columns,
    tableState.groupBy,
    visibleColumnsWidthKey,
  ]);

  const totalSize = columnVirtualizer.getTotalSize();
  const showVerticalEndBorder = tableState.tableClientWidth > totalSize;
  const showVerticalScrollbar =
    !nativeScrollbar && !hasStickyColumns && (!!additionalEmptyRowsCount || tableState.isScrollable);
  // Sticky mode uses the native vertical scrollbar; reserve its height for the horizontal scrollbar.
  const horizontalScrollbarReserved =
    hasStickyColumns && scrollbarWidth > 0 && tableState.tableClientWidth > 0 && tableState.tableClientWidth < totalSize
      ? scrollbarWidth
      : 0;

  const tableClasses = clsx(
    classNames.table,
    withNavigationHighlight && classNames.hasNavigationIndicator,
    showVerticalEndBorder && classNames.showVerticalEndBorder,
    hasStickyColumns && classNames.stickyColumnsMode,
    // Keep sticky active with no rows, but limit the freeze line to the header (not the empty body).
    hasStickyColumns && rows?.length === 0 && classNames.stickyColumnsNoData,
  );

  const handleOnLoadMore = (e) => {
    const rootNodes = rows.filter((row) => row.depth === 0);
    onLoadMore(
      enrichEventWithDetails(e, {
        rowCount: rootNodes.length,
        totalRowCount: rows.length,
      }),
    );
  };

  const overscan = overscanCount ? overscanCount : Math.floor(visibleRows / 2);
  const rHeight = popInRowHeight !== internalRowHeight ? popInRowHeight : internalRowHeight;

  const itemCount =
    Math.max(
      minRows,
      rows.length,
      visibleRowCountMode === AnalyticalTableVisibleRowCountMode.AutoWithEmptyRows ? internalVisibleRowCount : 0,
    ) + (!tableState.isScrollable ? additionalEmptyRowsCount : 0);

  const rowVirtualizer = useVirtualizer({
    count: itemCount,
    getScrollElement: () => (hasStickyColumns ? tableRef.current : parentRef.current),
    estimateSize: useCallback(
      (index) => {
        if (
          renderRowSubComponent &&
          (rows[index]?.isExpanded || alwaysShowSubComponent) &&
          tableState.subComponentsHeight?.[index]?.rowId === rows[index]?.id
        ) {
          return rHeight + (tableState.subComponentsHeight?.[index]?.subComponentHeight ?? 0);
        }
        return rHeight;
      },
      [rHeight, rows, renderRowSubComponent, alwaysShowSubComponent, tableState.subComponentsHeight],
    ),
    overscan,
    measureElement,
    indexAttribute: 'data-virtual-row-index',
  });

  // Re-sync the virtualizer's cached `scrollOffset` with the DOM after data swaps that clamp `scrollTop` without firing a scroll event in the same React batch.
  useIsomorphicLayoutEffect(() => {
    // In sticky mode the real vertical scroller is `tableRef`, not `parentRef` (which has `overflow: visible`).
    const scrollElement = hasStickyColumns ? tableRef.current : parentRef.current;
    if (
      scrollElement &&
      rowVirtualizer.scrollOffset !== null &&
      rowVirtualizer.scrollOffset !== scrollElement.scrollTop
    ) {
      // Defer to a microtask so the scroll listener's `flushSync(rerender)` doesn't run inside this commit.
      queueMicrotask(() => scrollElement.dispatchEvent(new Event('scroll')));
    }
  }, [itemCount, rows.length]);

  // add range to instance for `useAutoResize` plugin hook
  tableInstanceRef.current.virtualRowsRange = rowVirtualizer.range;

  if (parentRef.current) {
    scrollToRef.current = {
      ...scrollToRef.current,
      horizontalScrollToOffset: columnVirtualizer.scrollToOffset,
      horizontalScrollToIndex: columnVirtualizer.scrollToIndex,
      scrollToOffset: rowVirtualizer.scrollToOffset,
      scrollToIndex: rowVirtualizer.scrollToIndex,
    };
  }

  return (
    <>
      <div
        className={className}
        style={inlineStyle}
        //@ts-expect-error: types are compatible
        ref={cbRef}
        {...rest}
      >
        {header && (
          <TitleBar ref={titleBarRef} titleBarId={titleBarId}>
            {header}
          </TitleBar>
        )}
        {extension && <div ref={extensionRef}>{extension}</div>}
        <FlexBox
          className={classNames.tableContainerWithScrollBar}
          data-component-name="AnalyticalTableContainerWithScrollbar"
        >
          {loading && (!!rows.length || alwaysShowBusyIndicator) && (
            <BusyIndicator
              className={classNames.busyIndicator}
              active={true}
              delay={loadingDelay}
              data-component-name="AnalyticalTableBusyIndicator"
            />
          )}
          {showOverlay && (
            <>
              <span id={invalidTableTextId} className={classNames.hiddenA11yText} aria-hidden="true">
                {invalidTableA11yText}
              </span>
              <div
                tabIndex={0}
                aria-labelledby={`${accessibleNameRef ?? titleBarId} ${invalidTableTextId}`}
                role="region"
                data-component-name="AnalyticalTableOverlay"
                className={classNames.overlay}
              />
            </>
          )}
          <div
            aria-label={accessibleName}
            aria-labelledby={accessibleNameRef ?? (header && !accessibleName ? titleBarId : undefined)}
            {...getTableProps()}
            tabIndex={loading || showOverlay ? -1 : 0}
            role={isTreeTable ? 'treegrid' : 'grid'}
            aria-rowcount={rows.length}
            aria-colcount={visibleColumns.length}
            data-per-page={internalVisibleRowCount}
            aria-multiselectable={selectionMode === AnalyticalTableSelectionMode.Multiple}
            data-component-name="AnalyticalTableContainer"
            ref={tableRef}
            className={tableClasses}
            style={
              {
                '--_ui5wcr_AnalyticalTable_ContentHeight': `${internalHeaderRowHeight + tableBodyHeight}px`,
                '--_ui5wcr_AnalyticalTable_ContentWidth': `${totalSize}px`,
                ...(hasStickyColumns
                  ? {
                      // The horizontal scrollbar sits inside .table and eats clientHeight; grow by its height so all `visibleRows` stay visible.
                      height: `${internalHeaderRowHeight + tableBodyHeight + horizontalScrollbarReserved}px`,
                      // Reserve the frozen-column band so arrow-key scrollIntoView lands cells beside it.
                      scrollPaddingInlineStart: `${totalStickyStartWidth}px`,
                    }
                  : {}),
              } as CSSProperties
            }
          >
            <div className={classNames.tableHeaderBackgroundElement} aria-hidden="true" />
            <div className={classNames.tableBodyBackgroundElement} aria-hidden="true" />
            {headerGroups.map((headerGroup) => {
              let headerProps: Record<string, unknown> = {};
              if (headerGroup.getHeaderGroupProps) {
                headerProps = headerGroup.getHeaderGroupProps();
              }
              return (
                tableRef.current && (
                  <ColumnHeaderContainer
                    ref={headerRef}
                    key={headerProps.key as string}
                    resizeInfo={tableState.columnResizing}
                    headerProps={headerProps}
                    headerGroup={headerGroup}
                    isRtl={isRtl}
                    columnVirtualizer={columnVirtualizer}
                    uniqueId={uniqueId}
                    showVerticalEndBorder={showVerticalEndBorder}
                    classNames={classNames}
                    stickyStartIndices={stickyStartIndices}
                  />
                )
              );
            })}
            {rows?.length === 0 && (
              <div
                style={noDataStyles}
                data-component-name="AnalyticalTableNoDataContainer"
                role="row"
                tabIndex={0}
                className={classNames.noDataContainer}
              >
                {loading && !alwaysShowBusyIndicator ? (
                  <TablePlaceholder
                    columns={visibleColumns}
                    rows={minRows}
                    style={noDataStyles}
                    pleaseWaitText={i18nBundle.getText(PLEASE_WAIT)}
                  />
                ) : (
                  <NoDataComponent
                    noDataText={noDataTextLocal}
                    className={classNames.noData}
                    noDataReason={
                      noDataFiltered ? AnalyticalTableNoDataReason.Filtered : AnalyticalTableNoDataReason.Empty
                    }
                    accessibleRole="gridcell"
                  />
                )}
              </div>
            )}
            {rows?.length > 0 && tableRef.current && (
              <VirtualTableBodyContainer
                rowCollapsedFlag={tableState.rowCollapsed}
                dispatch={dispatch}
                tableBodyHeight={tableBodyHeight}
                totalColumnsWidth={columnVirtualizer.getTotalSize()}
                parentRef={parentRef}
                classes={classNames}
                infiniteScroll={infiniteScroll}
                infiniteScrollThreshold={infiniteScrollThreshold}
                onLoadMore={handleOnLoadMore}
                internalRowHeight={internalRowHeight}
                popInRowHeight={popInRowHeight}
                rows={rows}
                handleExternalScroll={onTableScroll}
                visibleRows={internalVisibleRowCount}
                isGrouped={isGrouped}
                nativeScrollbar={nativeScrollbar}
                hasStickyColumns={hasStickyColumns}
                scrollContainerRef={hasStickyColumns ? tableRef : undefined}
              >
                <VirtualTableBody
                  scrollContainerRef={scrollContainerRef}
                  classes={classNames}
                  prepareRow={prepareRow}
                  rows={rows}
                  isTreeTable={isTreeTable}
                  internalRowHeight={internalRowHeight}
                  popInRowHeight={popInRowHeight}
                  alternateRowColor={alternateRowColor}
                  visibleColumns={visibleColumns}
                  renderRowSubComponent={renderRowSubComponent}
                  alwaysShowSubComponent={alwaysShowSubComponent}
                  markNavigatedRow={markNavigatedRow}
                  isRtl={isRtl}
                  subComponentsHeight={tableState.subComponentsHeight}
                  dispatch={dispatch}
                  columnVirtualizer={columnVirtualizer}
                  manualGroupBy={reactTableOptions?.manualGroupBy as boolean | undefined}
                  subRowsKey={subRowsKey}
                  triggerScroll={tableState.triggerScroll}
                  rowVirtualizer={rowVirtualizer}
                  stickyStartIndices={stickyStartIndices}
                />
              </VirtualTableBodyContainer>
            )}
          </div>
          {hasStickyColumns && (
            <div
              className={classNames.stickyBottomBorder}
              aria-hidden="true"
              style={{ insetBlockEnd: horizontalScrollbarReserved }}
            />
          )}
          {showVerticalScrollbar && (
            <VerticalScrollbar
              tableBodyHeight={tableBodyHeight}
              internalRowHeight={internalHeaderRowHeight}
              tableRef={tableRef}
              ref={verticalScrollBarRef}
              scrollContainerRef={scrollContainerRef}
              classNames={classNames}
            />
          )}
        </FlexBox>
        {visibleRowCountMode === AnalyticalTableVisibleRowCountMode.Interactive && (
          <VerticalResizer
            popInRowHeight={popInRowHeight}
            hasPopInColumns={tableState?.popInColumns?.length > 0}
            analyticalTableRef={analyticalTableRef}
            dispatch={dispatch}
            extensionsHeight={extensionsHeight}
            rowsLength={rows.length}
            visibleRows={internalVisibleRowCount}
            handleOnLoadMore={handleOnLoadMore}
            classNames={classNames}
          />
        )}
      </div>
      {/* selection */}
      <span id={cellSelectDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(SELECT_PRESS_SPACE)}
      </span>
      <span id={cellUnselectDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(UNSELECT_PRESS_SPACE)}
      </span>
      <span id={headerSelectAllDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(SELECT_ALL_PRESS_SPACE)}
      </span>
      <span id={headerDeselectAllDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(UNSELECT_ALL_PRESS_SPACE)}
      </span>
      {/* expand */}
      <span id={cellExpandDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(EXPAND_PRESS_SPACE)}
      </span>
      <span id={cellCollapseDescId} className={classNames.hiddenA11yText}>
        {i18nBundle.getText(COLLAPSE_PRESS_SPACE)}
      </span>
      {/* useAnnounceEmptyCells */}
      <span id={cellEmptyDescId} className={classNames.hiddenA11yText}>
        {i18nBundleWc.getText(ARIA_LABEL_EMPTY_CELL)}
      </span>
    </>
  );
});

AnalyticalTable.displayName = 'AnalyticalTable';

export { AnalyticalTable };
export type {
  AnalyticalTableColumnDefinition,
  AnalyticalTableDomRef,
  AnalyticalTablePropTypes,
  DivWithCustomScrollProp,
  TableInstance as AnalyticalTableInstance,
  CellInstance as AnalyticalTableCellInstance,
  FilterProps as AnalyticalTableColumnFilterProps,
  ReactTableHooks,
};
