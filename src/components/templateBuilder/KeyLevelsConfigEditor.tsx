import React from 'react';
import { t } from '../../lang/helpers';
import { KEY_LEVELS_SHOW_INHERITED_CONFIG_KEY } from '../../services/reviews/keyLevelGroups';
import type { WidgetPlacement } from '../../types/reviewV2';
import { SegmentedControl } from '../shared/SegmentedControl';

interface KeyLevelsConfigEditorProps {
  index: number;
  widget: WidgetPlacement;
  onConfigChange: (index: number, config: Record<string, unknown>) => void;
}

export const KeyLevelsConfigEditor: React.FC<KeyLevelsConfigEditorProps> = ({
  index,
  widget,
  onConfigChange,
}) => {
  const showInherited =
    widget.config?.[KEY_LEVELS_SHOW_INHERITED_CONFIG_KEY] !== false;

  const writeShowInherited = (nextShowInherited: boolean) => {
    const { [KEY_LEVELS_SHOW_INHERITED_CONFIG_KEY]: _showInherited, ...rest } =
      widget.config ?? {};
    onConfigChange(index, {
      ...rest,
      ...(nextShowInherited
        ? {}
        : { [KEY_LEVELS_SHOW_INHERITED_CONFIG_KEY]: false }),
    });
  };

  return (
    <div className="template-review-context-config template-key-levels-config">
      <div className="template-review-context-config-row">
        <div className="template-review-context-config-label">
          {t('templateEditor.widget.key-levels.inherited')}
        </div>
        <div className="template-review-context-config-control">
          <SegmentedControl
            size="small"
            ariaLabel={t('templateEditor.widget.key-levels.inherited')}
            options={[
              {
                value: 'show',
                label: t('templateEditor.widget.key-levels.inherited-show'),
              },
              {
                value: 'hide',
                label: t('templateEditor.widget.key-levels.inherited-hide'),
              },
            ]}
            value={showInherited ? 'show' : 'hide'}
            onChange={(value) => writeShowInherited(value === 'show')}
          />
        </div>
      </div>
    </div>
  );
};
