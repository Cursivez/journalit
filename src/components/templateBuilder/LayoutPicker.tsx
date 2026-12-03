import React from 'react';
import { Menu } from 'obsidian';
import type {
  ReviewTemplate,
  ReviewTemplateType,
  TradeTemplate,
} from '../../types/reviewV2';
import { t } from '../../lang/helpers';
import { DropdownSelect } from '../shared/DropdownSelect';
import { Copy, MoreHorizontal, Star } from '../shared/icons/ObsidianIcon';
import { IconButton } from '../ui/IconButton';
import {
  type BuilderSidebarModel,
  type Selection,
  isDefaultTemplate,
} from './BuilderSidebar';

type LayoutKind = ReviewTemplateType | 'trade';

const REVIEW_KINDS: readonly ReviewTemplateType[] = [
  'drc',
  'weekly',
  'monthly',
  'quarterly',
  'yearly',
];

const LAYOUT_KINDS: readonly LayoutKind[] = ['trade', ...REVIEW_KINDS];

function kindTitle(kind: LayoutKind): string {
  switch (kind) {
    case 'trade':
      return t('builder.sidebar.section.trade');
    case 'drc':
      return t('builder.sidebar.section.drc');
    case 'weekly':
      return t('builder.sidebar.section.weekly');
    case 'monthly':
      return t('builder.sidebar.section.monthly');
    case 'quarterly':
      return t('builder.sidebar.section.quarterly');
    case 'yearly':
      return t('builder.sidebar.section.yearly');
  }
}

function selectionValue(selection: Selection | null): string {
  if (!selection) return '';
  if (selection.type === 'template' && selection.templateType) {
    return `${selection.templateType}:${selection.id}`;
  }
  return '';
}

function optionDescription(isDefault: boolean, isBuiltIn: boolean) {
  const parts = [
    isDefault ? t('builder.sidebar.default-template') : null,
    isBuiltIn ? t('builder.sidebar.built-in') : null,
  ].filter((part): part is string => part !== null);
  return parts.length > 0 ? parts.join(' · ') : undefined;
}

interface LayoutPickerProps {
  model: BuilderSidebarModel;
  ownsGuideTargets: boolean;
  className?: string;
}

interface LayoutOption {
  value: string;
  label: string;
  group: string;
  description?: string;
  selection: Selection;
}

interface SelectedLayout {
  kind: LayoutKind;
  template: ReviewTemplate | TradeTemplate;
  isDefault: boolean;
}

function templatesFor(model: BuilderSidebarModel, kind: LayoutKind) {
  return kind === 'trade'
    ? model.tradeTemplates
    : model.reviewTemplatesByType[kind];
}

function buildLayoutOptions(model: BuilderSidebarModel): LayoutOption[] {
  return LAYOUT_KINDS.flatMap((kind) => {
    const templates = templatesFor(model, kind);
    return templates.map((template): LayoutOption => ({
      value: `${kind}:${template.id}`,
      label: template.name,
      group: kindTitle(kind),
      description: optionDescription(
        isDefaultTemplate(model.defaultIds, kind, templates, template.id),
        template.isBuiltIn
      ),
      selection: { type: 'template', id: template.id, templateType: kind },
    }));
  });
}

function resolveSelectedLayout(
  model: BuilderSidebarModel
): SelectedLayout | null {
  const { selection } = model;
  if (selection?.type !== 'template' || !selection.templateType) return null;
  const kind = selection.templateType;
  const templates = templatesFor(model, kind);
  const template = templates.find((item) => item.id === selection.id);
  if (!template) return null;
  return {
    kind,
    template,
    isDefault: isDefaultTemplate(
      model.defaultIds,
      kind,
      templates,
      template.id
    ),
  };
}

function duplicateLayout(model: BuilderSidebarModel, layout: SelectedLayout) {
  const { id } = layout.template;
  return layout.kind === 'trade'
    ? model.handleTradeDuplicate(id)
    : model.handleDuplicate(id, layout.kind);
}

function setLayoutAsDefault(
  model: BuilderSidebarModel,
  layout: SelectedLayout
) {
  const { id } = layout.template;
  return layout.kind === 'trade'
    ? model.handleSetTradeDefault(id)
    : model.handleSetDefault(id, layout.kind);
}

function deleteLayout(model: BuilderSidebarModel, layout: SelectedLayout) {
  const { id } = layout.template;
  return layout.kind === 'trade'
    ? model.handleTradeDelete(id)
    : model.handleDelete(id, layout.kind);
}

function openLayoutActionsMenu(
  button: HTMLElement,
  model: BuilderSidebarModel,
  selected: SelectedLayout | null
) {
  const menu = new Menu();
  menu.addItem((item) =>
    item
      .setTitle(t('builder.sidebar.new-item', { title: kindTitle('trade') }))
      .setIcon('plus')
      .onClick(() => void model.handleCreateTradeTemplate())
  );
  for (const kind of REVIEW_KINDS) {
    menu.addItem((item) =>
      item
        .setTitle(t('builder.sidebar.new-item', { title: kindTitle(kind) }))
        .setIcon('plus')
        .onClick(() => void model.handleCreateTemplate(kind))
    );
  }
  menu.addSeparator();
  menu.addItem((item) =>
    item
      .setTitle(t('builder.sidebar.share-template'))
      .setIcon('share-2')
      .setChecked(model.selection?.type === 'library')
      .onClick(
        () => void model.onSelectionChange({ type: 'library', id: 'share' })
      )
  );
  if (selected) {
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle(t('builder.sidebar.duplicate'))
        .setIcon('copy')
        .onClick(() => void duplicateLayout(model, selected))
    );
    menu.addItem((item) =>
      item
        .setTitle(t('builder.sidebar.set-as-default'))
        .setIcon('star')
        .setChecked(selected.isDefault)
        .setDisabled(selected.isDefault)
        .onClick(() => void setLayoutAsDefault(model, selected))
    );
    if (!selected.template.isBuiltIn) {
      menu.addSeparator();
      menu.addItem((item) =>
        item
          .setTitle(t('builder.sidebar.delete'))
          .setIcon('trash-2')
          .setWarning(true)
          .onClick(() => void deleteLayout(model, selected))
      );
    }
  }
  const rect = button.getBoundingClientRect();
  menu.showAtPosition(
    { x: rect.left, y: rect.bottom + 4 },
    button.ownerDocument
  );
}

const LayoutPickerGuideActions: React.FC<{
  model: BuilderSidebarModel;
  selected: SelectedLayout | null;
}> = ({ model, selected }) => {
  if (model.currentGuideStepId === 'create-own-layout') {
    const builtInDrc = model.reviewTemplatesByType.drc.find(
      (item) => item.isBuiltIn
    );
    if (!builtInDrc) return null;
    return (
      <IconButton
        ariaLabel={t('builder.sidebar.duplicate')}
        data-guide-primary-action
        className="template-builder-layout-picker-actions"
        onClick={() => void model.handleDuplicate(builtInDrc.id, 'drc')}
      >
        <Copy size={16} />
      </IconButton>
    );
  }
  if (
    model.currentGuideStepId === 'set-default-template' &&
    selected &&
    selected.kind !== 'trade' &&
    !selected.template.isBuiltIn &&
    !selected.isDefault
  ) {
    return (
      <IconButton
        ref={model.registerDefaultTemplateStarTarget}
        ariaLabel={t('builder.sidebar.set-as-default')}
        className="template-builder-layout-picker-actions"
        onClick={() => void setLayoutAsDefault(model, selected)}
      >
        <Star size={16} />
      </IconButton>
    );
  }
  return null;
};

export const LayoutPicker: React.FC<LayoutPickerProps> = ({
  model,
  ownsGuideTargets,
  className,
}) => {
  const options = buildLayoutOptions(model);
  const selected = resolveSelectedLayout(model);

  return (
    <div
      className={`template-builder-layout-picker ${className ?? ''}`}
      ref={ownsGuideTargets ? model.registerDrcSectionTarget : undefined}
    >
      <DropdownSelect
        className="template-builder-layout-picker-select"
        value={selectionValue(model.selection)}
        options={options}
        onChange={(value) => {
          const next = options.find((option) => option.value === value);
          if (next) void model.onSelectionChange(next.selection);
        }}
        ariaLabel={t('template.builder.select-template')}
        placeholder={
          model.selection?.type === 'library'
            ? t('builder.sidebar.share-template')
            : t('builder.picker.placeholder')
        }
        showSelectionIndicator
      />
      {ownsGuideTargets && (
        <LayoutPickerGuideActions model={model} selected={selected} />
      )}
      <IconButton
        ariaLabel={t('builder.picker.actions')}
        className="template-builder-layout-picker-actions"
        onClick={(event) =>
          openLayoutActionsMenu(event.currentTarget, model, selected)
        }
      >
        <MoreHorizontal size={16} />
      </IconButton>
    </div>
  );
};
