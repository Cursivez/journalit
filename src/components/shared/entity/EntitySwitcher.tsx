import React, { useState } from 'react';
import { Menu } from 'obsidian';

import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import {
  AlertTriangle,
  ChevronDown,
  FlaskConical,
  type ObsidianIconComponent,
} from '../icons/ObsidianIcon';

type EntityViewKind = 'setups' | 'mistakes';

const ENTITY_VIEWS: Array<{
  kind: EntityViewKind;
  icon: string;
  Icon: ObsidianIconComponent;
  labelKey: 'setups.view.title' | 'mistakes.view.title';
}> = [
  {
    kind: 'setups',
    icon: 'flask-conical',
    Icon: FlaskConical,
    labelKey: 'setups.view.title',
  },
  {
    kind: 'mistakes',
    icon: 'alert-triangle',
    Icon: AlertTriangle,
    labelKey: 'mistakes.view.title',
  },
];

export const EntitySwitcher: React.FC<{
  plugin: JournalitPlugin;
  current: EntityViewKind;
  guideTargetRef?: (element: HTMLElement | null) => void;
}> = ({ plugin, current, guideTargetRef }) => {
  const active = ENTITY_VIEWS.find((view) => view.kind === current)!;
  const [isOpen, setIsOpen] = useState(false);
  const open = (event: React.MouseEvent<HTMLButtonElement>) => {
    const menu = new Menu();
    for (const view of ENTITY_VIEWS) {
      menu.addItem((item) => {
        item
          .setTitle(t(view.labelKey))
          .setIcon(view.icon)
          .setChecked(view.kind === current)
          .onClick(() => {
            if (view.kind === current) return;
            const options = { newTab: false };
            void (view.kind === 'setups'
              ? plugin.viewManager.openSetupsView({ page: 'overview' }, options)
              : plugin.viewManager.openMistakesView(
                  { page: 'overview' },
                  options
                ));
          });
      });
    }
    menu.onHide(() => setIsOpen(false));
    setIsOpen(true);
    const rect = event.currentTarget.getBoundingClientRect();
    menu.showAtPosition({ x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <>
      <h1 className="journalit-entity-view__title journalit-entity-view__sr-only">
        {t(active.labelKey)}
      </h1>
      <button
        ref={guideTargetRef}
        type="button"
        className="journalit-entity-switcher"
        aria-label={t('entity.switcher.aria')}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={open}
      >
        <active.Icon size={18} className="journalit-entity-switcher__icon" />
        <span className="journalit-entity-switcher__title">
          {t(active.labelKey)}
        </span>
        <ChevronDown
          size={16}
          className={`journalit-dropdown-select__chevron${isOpen ? ' is-open' : ''}`}
        />
      </button>
    </>
  );
};

EntitySwitcher.displayName = 'EntitySwitcher';
