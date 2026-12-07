import { useCallback } from 'react';
import { stopPropagation } from '../../../../internal/stopPropagation.js';
import type { InputPropTypes } from '../../../../webComponents/Input/index.js';
import { Input } from '../../../../webComponents/Input/index.js';
import type { FilterProps } from '../../types/index.js';

export const DefaultFilterComponent = ({ column, accessibleNameRef, popoverRef }: FilterProps) => {
  const { setFilter } = column;
  const handleInput: InputPropTypes['onInput'] = useCallback(
    (e) => {
      // Setting the filter to `undefined` removes it
      setFilter(e.target.value || undefined);
    },
    [setFilter],
  );

  const handleKeyDown: InputPropTypes['onKeyDown'] = (e) => {
    stopPropagation(e);
    // Enter confirms the filter and closes the popover.
    if (e.key === 'Enter' && popoverRef.current) {
      popoverRef.current.open = false;
    }
  };

  return (
    <Input
      onInput={handleInput}
      value={column.filterValue ?? ''}
      showClearIcon
      onKeyDown={handleKeyDown}
      accessibleNameRef={accessibleNameRef}
    />
  );
};

DefaultFilterComponent.displayName = 'DefaultFilterComponent';
