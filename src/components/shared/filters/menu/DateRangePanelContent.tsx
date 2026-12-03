import React, { useEffect, useState } from 'react';
import { DateRangeEditor } from '../DateRangeEditor';
import { CustomPeriodEditor } from '../CustomPeriodEditor';
import type { DatePickerSurface } from '../../../core/useDateTimePicker';
import type { FilterMenuDateRangeNode } from './menuModel';

export interface DateRangePickerLifecycle {
  onPickerOpen: (surface: DatePickerSurface) => void;
  onPickerClose: () => void;
}

export function DateRangePanelContent({
  node,
  onPickerOpen,
  onPickerClose,
}: {
  node: FilterMenuDateRangeNode;
} & DateRangePickerLifecycle) {
  const [initialRange] = useState(node.getInitialRange);
  useEffect(() => () => onPickerClose(), [onPickerClose]);
  return (
    <div className="journalit-filter-menu-date-range">
      {node.recent ? (
        <CustomPeriodEditor
          initialRange={initialRange}
          policy="bounded"
          onRangeChange={node.onApply}
          recentPeriod={node.recent.current}
          onRecentPeriodChange={node.recent.onApply}
          onPickerOpen={onPickerOpen}
          onPickerClose={onPickerClose}
        />
      ) : (
        <DateRangeEditor
          initialRange={initialRange}
          policy="bounded"
          onChange={node.onApply}
          onPickerOpen={onPickerOpen}
          onPickerClose={onPickerClose}
        />
      )}
    </div>
  );
}
