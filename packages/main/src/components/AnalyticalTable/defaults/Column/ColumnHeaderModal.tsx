import IconMode from '@ui5/webcomponents/dist/types/IconMode.js';
import ListAccessibleRole from '@ui5/webcomponents/dist/types/ListAccessibleRole.js';
import ListItemType from '@ui5/webcomponents/dist/types/ListItemType.js';
import PopoverHorizontalAlign from '@ui5/webcomponents/dist/types/PopoverHorizontalAlign.js';
import PopoverPlacement from '@ui5/webcomponents/dist/types/PopoverPlacement.js';
import PopupAccessibleRole from '@ui5/webcomponents/dist/types/PopupAccessibleRole.js';
import iconDecline from '@ui5/webcomponents-icons/dist/decline.js';
import iconFilter from '@ui5/webcomponents-icons/dist/filter.js';
import iconGroup from '@ui5/webcomponents-icons/dist/group-2.js';
import iconSortAscending from '@ui5/webcomponents-icons/dist/sort-ascending.js';
import iconSortDescending from '@ui5/webcomponents-icons/dist/sort-descending.js';
import { useI18nBundle } from '@ui5/webcomponents-react-base/hooks';
import type { Ui5DomRef } from '@ui5/webcomponents-react-base/internal/types';
import { enrichEventWithDetails } from '@ui5/webcomponents-react-base/internal/utils';
import { useEffect, useId, useRef } from 'react';
import { FlexBoxAlignItems } from '../../../../enums/FlexBoxAlignItems.js';
import { TextAlign } from '../../../../enums/TextAlign.js';
import {
  CLEAR_SORTING,
  FILTER,
  GROUP,
  SORT_ASCENDING,
  SORT_DESCENDING,
  UNGROUP,
} from '../../../../i18n/i18n-defaults.js';
import { stopPropagation } from '../../../../internal/stopPropagation.js';
import { getUi5TagWithSuffix } from '../../../../internal/utils.js';
import { Icon } from '../../../../webComponents/Icon/index.js';
import type { ListDomRef } from '../../../../webComponents/List/index.js';
import { List } from '../../../../webComponents/List/index.js';
import { ListItemCustom } from '../../../../webComponents/ListItemCustom/index.js';
import { ListItemStandard } from '../../../../webComponents/ListItemStandard/index.js';
import type { PopoverDomRef, PopoverPropTypes } from '../../../../webComponents/Popover/index.js';
import { Popover } from '../../../../webComponents/Popover/index.js';
import { Text } from '../../../../webComponents/Text/index.js';
import { FlexBox } from '../../../FlexBox/index.js';
import type { TableInstanceWithPopoverProps } from '../../types/index.js';
import { RenderColumnTypes } from '../../types/index.js';

export const ColumnHeaderModal = (instance: TableInstanceWithPopoverProps) => {
  const { id, setOpen, openerRef, openerId } = instance.popoverProps;
  const { column, state, webComponentsReactProperties, columnHeaderModalItems } = instance;
  const { isRtl, groupBy } = state;
  const { onGroup, onSort, classes: classNames } = webComponentsReactProperties;
  const uniqueId = useId();

  const showFilter = column.canFilter;
  const showGroup = column.canGroupBy;
  const showSort = column.canSort;

  const ref = useRef<PopoverDomRef>(null);
  const listRef = useRef<ListDomRef>(null);

  const i18nBundle = useI18nBundle('@ui5/webcomponents-react');

  const clearSortingText = i18nBundle.getText(CLEAR_SORTING);
  const sortAscendingText = i18nBundle.getText(SORT_ASCENDING);
  const sortDescendingText = i18nBundle.getText(SORT_DESCENDING);
  const groupText = i18nBundle.getText(GROUP);
  const ungroupText = i18nBundle.getText(UNGROUP);
  const filterText = i18nBundle.getText(FILTER);

  const handleModalItemClick = (e) => {
    // Items contributed via the `columnHeaderModalItems` hook (e.g. freeze/unfreeze) run their own action.
    const modalItemId = e.detail.item.dataset.modalItem;
    if (modalItemId) {
      columnHeaderModalItems?.find((item) => item.id === modalItemId)?.run({ instance, column, setOpen });
      setOpen(false);
      return;
    }

    const sortType = e.detail.item.dataset.sort;

    // Only sort/group items carry `data-sort`. Everything else is the filter row or a list item nested
    // inside the filter (e.g. MultiComboBox options, whose press bubbles to this list); keep the popover open.
    if (!sortType) {
      return;
    }

    switch (sortType) {
      case 'asc':
        column.toggleSortBy(false, !!column.enableMultiSort);
        if (typeof onSort === 'function') {
          onSort(
            enrichEventWithDetails(e, {
              column,
              sortDirection: sortType,
            }),
          );
        }
        break;
      case 'desc':
        column.toggleSortBy(true, !!column.enableMultiSort);
        if (typeof onSort === 'function') {
          onSort(
            enrichEventWithDetails(e, {
              column,
              sortDirection: sortType,
            }),
          );
        }
        break;
      case 'clear':
        column.clearSortBy();
        if (typeof onSort === 'function') {
          onSort(
            enrichEventWithDetails(e, {
              column,
              sortDirection: sortType,
            }),
          );
        }
        break;
      case 'group': {
        const willGroup = !column.isGrouped;
        column.toggleGroupBy(willGroup);
        let groupedColumns;
        if (willGroup) {
          groupedColumns = [...groupBy, column.id];
        } else {
          groupedColumns = groupBy.filter((group) => group !== column.id);
        }
        if (typeof onGroup === 'function') {
          onGroup(
            enrichEventWithDetails(e, {
              column,
              groupedColumns,
              isGrouped: willGroup,
            }),
          );
        }
        break;
      }
    }
    setOpen(false);
  };

  const isSortedAscending = column.isSorted && column.isSortedDesc === false;
  const isSortedDescending = column.isSorted && column.isSortedDesc === true;

  const onAfterClose: PopoverPropTypes['onClose'] = (e) => {
    stopPropagation(e);
    setOpen(false);
  };

  const onAfterOpen: PopoverPropTypes['onOpen'] = (e) => {
    // Filter controls can emit bubbling open events when their own picker opens.
    if (e.target !== e.currentTarget) {
      return;
    }
    void (listRef.current?.children?.[0] as Ui5DomRef)?.focus();
  };

  const horizontalAlign = (() => {
    switch (column.hAlign) {
      case TextAlign.Begin:
        return PopoverHorizontalAlign.Start;
      case TextAlign.End:
        return PopoverHorizontalAlign.End;
      case TextAlign.Left:
        return isRtl ? PopoverHorizontalAlign.End : PopoverHorizontalAlign.Start;
      case TextAlign.Right:
        return isRtl ? PopoverHorizontalAlign.Start : PopoverHorizontalAlign.End;
      case TextAlign.Center:
        return PopoverHorizontalAlign.Center;
      default:
        return PopoverHorizontalAlign.Start;
    }
  })();

  const handleListKeyDown = (e) => {
    if (e.key !== 'Escape') {
      stopPropagation(e);
    }
  };

  useEffect(() => {
    if (ref.current && openerRef.current) {
      void customElements.whenDefined(getUi5TagWithSuffix('ui5-popover')).then(() => {
        ref.current.opener = openerRef.current;
        ref.current.open = true;
      });
    }
  }, [openerRef]);

  return (
    <Popover
      id={id}
      // todo: remove openerRef in v3.0.0
      // eslint-disable-next-line react-hooks/refs
      opener={openerId ?? openerRef.current}
      open={openerId ? true : undefined}
      hideArrow
      horizontalAlign={horizontalAlign}
      placement={PopoverPlacement.Bottom}
      ref={ref}
      className={classNames.popover}
      onClick={stopPropagation}
      onClose={onAfterClose}
      onOpen={onAfterOpen}
      accessibleRole={PopupAccessibleRole.None}
      data-component-name="ATHeaderPopover"
    >
      <List
        onItemClick={handleModalItemClick}
        ref={listRef}
        onKeyDown={handleListKeyDown}
        accessibleRole={ListAccessibleRole.Menu}
        data-component-name="ATHeaderPopoverList"
      >
        {isSortedAscending && (
          <ListItemStandard
            type={ListItemType.Active}
            icon={iconDecline}
            data-sort="clear"
            text={clearSortingText}
            accessible-role="MenuItem"
          />
        )}
        {showSort && !isSortedAscending && (
          <ListItemStandard
            type={ListItemType.Active}
            icon={iconSortAscending}
            data-sort="asc"
            text={sortAscendingText}
            accessible-role="MenuItem"
          />
        )}
        {showSort && !isSortedDescending && (
          <ListItemStandard
            type={ListItemType.Active}
            icon={iconSortDescending}
            data-sort="desc"
            text={sortDescendingText}
            accessible-role="MenuItem"
          />
        )}
        {isSortedDescending && (
          <ListItemStandard
            type={ListItemType.Active}
            icon={iconDecline}
            data-sort="clear"
            text={clearSortingText}
            accessible-role="MenuItem"
          />
        )}
        {showFilter && (
          <ListItemCustom type={ListItemType.Active} accessibleName={filterText} accessible-role="MenuItem">
            <FlexBox alignItems={FlexBoxAlignItems.Center}>
              <Icon name={iconFilter} className={classNames.filterIcon} mode={IconMode.Decorative} />
              <Text maxLines={1} className={classNames.filterText} id={`${uniqueId}-filter-text`}>
                {filterText}
              </Text>
              {column.render(RenderColumnTypes.Filter, {
                accessibleNameRef: `${uniqueId}-filter-text`,
                popoverRef: ref,
              })}
            </FlexBox>
          </ListItemCustom>
        )}
        {showGroup && (
          <ListItemStandard
            type={ListItemType.Active}
            icon={iconGroup}
            data-sort={'group'}
            text={column.isGrouped ? ungroupText : groupText}
            accessible-role="MenuItem"
          />
        )}
        {columnHeaderModalItems?.map((item) => (
          <ListItemStandard
            key={item.id}
            type={ListItemType.Active}
            icon={item.icon}
            data-modal-item={item.id}
            text={item.text}
            accessible-role="MenuItem"
          />
        ))}
      </List>
    </Popover>
  );
};
ColumnHeaderModal.displayName = 'ColumnHeaderModal';
