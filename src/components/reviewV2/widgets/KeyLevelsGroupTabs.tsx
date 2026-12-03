

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Menu, TFile } from 'obsidian';
import type JournalitPlugin from '../../../main';
import type { KeyLevels } from '../../drc/types';
import { t } from '../../../lang/helpers';
import { Input } from '../../core/Input';
import {
  ChevronDown,
  MoreHorizontal,
  Plus,
} from '../../shared/icons/ObsidianIcon';
import { showConfirmationModal } from '../../shared/ConfirmationModal';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { getSourceEditor } from '../../../utils/fileMutation';
import { mergeClassNames } from '../../../utils/classNames';
import { usePdfExportRender } from '../PdfExportRenderContext';
import {
  isDefaultKeyLevelsGroups,
  keyLevelGroupDeleteUpdate,
  keyLevelGroupMatchKey,
  keyLevelGroupRenameUpdate,
  normalizeKeyLevelGroups,
  parseKeyLevelGroupName,
  readKeyLevelsForGroup,
  type KeyLevelsGroupKey,
} from '../../../services/reviews/keyLevelGroups';
import {
  findKeyLevelsBlocks,
  resolveMountedKeyLevelsBlock,
  type KeyLevelsBlock,
  type ResolvedKeyLevelsBlock,
} from '../../../services/reviews/keyLevelsWidgetBlocks';
import {
  KeyLevelsGroupNameTakenError,
  KeyLevelsWidgetChangedError,
  writeKeyLevelsWidget,
  type KeyLevelsWidgetWrite,
} from '../../../services/reviews/keyLevelsWidgetWrite';
import {
  countMergedKeyLevels,
  parseReviewMode,
  readReviewFrontmatter,
  resolveInheritedKeyLevelsSources,
} from './keyLevelsSources';
import { notify } from '../../../utils/notify';


export interface KeyLevelsCodeblockRef {
  source: string;
  lineStart?: number;
}

interface GroupTab {
  key: KeyLevelsGroupKey;
  
  id: string;
  
  listed: boolean;
  
  owned: boolean;
  
  ownCount: number;
  
  count: number;
}

interface TabsState {
  loading: boolean;
  tabs: GroupTab[];
  
  blockIndex: number | null;
  blocks: readonly KeyLevelsBlock[];
  
  storedIds: ReadonlySet<string>;
}

interface KeyLevelsGroupTabsProps {
  plugin: JournalitPlugin;
  filePath: string;
  groups: readonly KeyLevelsGroupKey[];
  showInheritedLevels: boolean;
  codeblock?: KeyLevelsCodeblockRef;
  preview: boolean;
  readOnly: boolean;
  previewData?: { keyLevels: KeyLevels };
  renderLevels: (group: KeyLevelsGroupKey) => ReactNode;
  renderSkeleton: () => ReactNode;
}

const tabId = (key: KeyLevelsGroupKey): string =>
  key === null ? '' : keyLevelGroupMatchKey(key);

const tabName = (key: KeyLevelsGroupKey): string =>
  key ?? t('widget.key-levels.no-group');

const levelCount = (levels: KeyLevels): number =>
  levels.support.length + levels.resistance.length;


const openTabs = new Map<string, string>();

function listedTabs(
  groups: readonly KeyLevelsGroupKey[],
  count: (key: KeyLevelsGroupKey) => number
): GroupTab[] {
  return groups.map((key) => {
    const n = count(key);
    return {
      key,
      id: tabId(key),
      listed: true,
      owned: false,
      ownCount: n,
      count: n,
    };
  });
}

async function loadTabs(
  plugin: JournalitPlugin,
  filePath: string,
  groups: readonly KeyLevelsGroupKey[],
  showInheritedLevels: boolean,
  codeblock: KeyLevelsCodeblockRef | undefined,
  previous: ResolvedKeyLevelsBlock | null
): Promise<{
  state: TabsState;
  resolved: ResolvedKeyLevelsBlock;
  dependencyPaths: string[];
} | null> {
  const file = plugin.app.vault.getAbstractFileByPath(filePath);
  if (!(file instanceof TFile)) return null;
  const frontmatter = plugin.app.metadataCache.getFileCache(file)?.frontmatter;
  const mode = parseReviewMode(frontmatter?.type);
  if (!frontmatter || !mode) return null;

  const lines =
    getSourceEditor(plugin.app, filePath)?.lines ??
    (await plugin.app.vault.cachedRead(file)).split(/\r?\n/);
  const blocks = findKeyLevelsBlocks(lines);
  const blockIndex = codeblock
    ? resolveMountedKeyLevelsBlock(blocks, codeblock, previous)
    : null;
  const listed = blockIndex === null ? groups : blocks[blockIndex].groups;
  const isFirstWidget =
    blockIndex === 0 || (blockIndex === null && blocks.length === 0);
  const listedAnywhere = new Set(
    (blocks.length > 0 ? blocks.flatMap((block) => block.groups) : listed).map(
      tabId
    )
  );

  const stored = normalizeKeyLevelGroups(frontmatter.keyLevelGroups);
  const sources = showInheritedLevels
    ? await resolveInheritedKeyLevelsSources(
        plugin,
        filePath,
        mode,
        frontmatter
      )
    : [];
  const sourceFrontmatters = sources.map((source) =>
    readReviewFrontmatter(plugin, source.path)
  );

  const keys: KeyLevelsGroupKey[] = [...listed];
  if (isFirstWidget) {
    
    const candidates: KeyLevelsGroupKey[] = [];
    for (const levelsFrontmatter of [frontmatter, ...sourceFrontmatters]) {
      if (!levelsFrontmatter) continue;
      if (levelCount(readKeyLevelsForGroup(levelsFrontmatter, null)) > 0) {
        candidates.push(null);
      }
      for (const entry of normalizeKeyLevelGroups(
        levelsFrontmatter.keyLevelGroups
      )) {
        if (levelCount(entry) > 0) candidates.push(entry.name);
      }
    }
    for (const key of candidates) {
      const id = tabId(key);
      if (listedAnywhere.has(id) || keys.some((k) => tabId(k) === id)) {
        continue;
      }
      keys.push(key);
    }
  }

  const storedIds = new Set(stored.map((entry) => tabId(entry.name)));
  let tabs = keys.map((key): GroupTab => {
    const id = tabId(key);
    const own = readKeyLevelsForGroup(frontmatter, key);
    const ownCount = levelCount(own);
    const isListed = listed.some((k) => tabId(k) === id);
    return {
      key,
      id,
      listed: isListed,
      owned: isListed || ownCount > 0,
      ownCount,
      count: countMergedKeyLevels([
        own,
        ...sourceFrontmatters.map((sourceFrontmatter) =>
          readKeyLevelsForGroup(sourceFrontmatter, key)
        ),
      ]),
    };
  });
  
  
  if (isDefaultKeyLevelsGroups(listed) && tabs.length > 1) {
    const noGroup = tabs[0];
    if (noGroup.count === 0) tabs = tabs.slice(1);
  }

  return {
    state: { loading: false, tabs, blockIndex, blocks, storedIds },
    resolved: { index: blockIndex, blockCount: blocks.length },
    dependencyPaths: [filePath, ...sources.map((source) => source.path)],
  };
}

function useKeyLevelsGroupTabs({
  plugin,
  filePath,
  groups,
  showInheritedLevels,
  codeblock,
  preview,
  readOnly,
  previewData,
}: KeyLevelsGroupTabsProps) {
  const previewCount = previewData ? levelCount(previewData.keyLevels) : 0;
  const fallbackTabs = (): TabsState => ({
    loading: false,
    tabs: listedTabs(groups, () => previewCount),
    blockIndex: null,
    blocks: [],
    storedIds: new Set(),
  });
  const [state, setState] = useState<TabsState>(() =>
    preview ? fallbackTabs() : { ...fallbackTabs(), loading: true }
  );
  const [selected, setSelected] = useState<string | null>(null);
  const groupsKey = JSON.stringify(groups);
  const source = codeblock?.source;
  const lineStart = codeblock?.lineStart;

  useEffect(() => {
    if (preview) return;
    let disposed = false;
    let generation = 0;
    const dependencyPaths = new Set([filePath]);
    let resolved: ResolvedKeyLevelsBlock | null = null;
    const load = async () => {
      const current = ++generation;
      const result = await loadTabs(
        plugin,
        filePath,
        groups,
        showInheritedLevels,
        source === undefined ? undefined : { source, lineStart },
        resolved
      );
      if (disposed || current !== generation) return;
      if (!result) {
        
        setState(fallbackTabs());
        return;
      }
      dependencyPaths.clear();
      for (const path of result.dependencyPaths) dependencyPaths.add(path);
      resolved = result.resolved;
      setState(result.state);
    };
    void load();
    const handleMetadataChange = (file: TFile) => {
      if (dependencyPaths.has(file.path)) void load();
    };
    plugin.app.metadataCache.on('changed', handleMetadataChange);
    return () => {
      disposed = true;
      plugin.app.metadataCache.off('changed', handleMetadataChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `groups` is compared by value through groupsKey, and fallbackTabs only reads it
  }, [
    plugin,
    filePath,
    groupsKey,
    showInheritedLevels,
    source,
    lineStart,
    preview,
  ]);

  const { tabs, blockIndex } = state;
  const memoryKey = `${filePath}::${blockIndex ?? source ?? ''}`;
  const wanted = selected ?? openTabs.get(memoryKey);
  const active = tabs.find((tab) => tab.id === wanted) ?? tabs[0];
  const select = (id: string) => {
    setSelected(id);
    openTabs.set(memoryKey, id);
  };
  const canEditGroups =
    !readOnly && blockIndex !== null && source !== undefined;

  const write = async (
    change: Pick<KeyLevelsWidgetWrite, 'lists' | 'frontmatter'>
  ) => {
    const file = plugin.app.vault.getAbstractFileByPath(filePath);
    if (!(file instanceof TFile) || blockIndex === null || source === undefined)
      return;
    try {
      await writeKeyLevelsWidget(plugin.app, file, {
        ...change,
        blockIndex,
        source,
      });
    } catch (error) {
      if (error instanceof KeyLevelsWidgetChangedError) {
        notify(t('widget.key-levels.groups.changed'));
        return;
      }
      if (error instanceof KeyLevelsGroupNameTakenError) {
        notify(
          t('widget.key-levels.groups.name-taken', { name: error.groupName })
        );
        return;
      }
      console.error('[KeyLevelsWidget] Failed to update groups:', error);
    }
  };

  
  const appended = (
    list: readonly KeyLevelsGroupKey[],
    key: KeyLevelsGroupKey
  ): KeyLevelsGroupKey[] => {
    const noGroupCount = tabs.find((tab) => tab.id === '')?.count ?? 0;
    const base =
      isDefaultKeyLevelsGroups(list) && noGroupCount === 0 ? [] : [...list];
    return base.some((k) => tabId(k) === tabId(key)) ? base : [...base, key];
  };

  const isNameTaken = (id: string): boolean =>
    tabs.some((tab) => tab.id === id) ||
    state.storedIds.has(id) ||
    state.blocks.some((block) => block.groups.some((k) => tabId(k) === id));

  const create = async (raw: string) => {
    const name = parseKeyLevelGroupName(raw);
    if (!name || blockIndex === null) return;
    const existing = tabs.find((tab) => tab.id === tabId(name));
    select(tabId(name));
    if (existing?.listed) return;
    const key = existing ? existing.key : name;
    await write({
      lists: (blocks) =>
        new Map([[blockIndex, appended(blocks[blockIndex].groups, key)]]),
    });
  };

  const rename = async (tab: GroupTab, raw: string) => {
    const from = tab.key;
    const name = parseKeyLevelGroupName(raw);
    if (from === null || !name || name === from || blockIndex === null) return;
    const id = tabId(name);
    if (id !== tab.id && isNameTaken(id)) {
      notify(t('widget.key-levels.groups.name-taken', { name }));
      return;
    }
    if (active?.id === tab.id) select(id);
    await write({
      lists: (blocks) => {
        const lists = new Map<number, KeyLevelsGroupKey[]>();
        blocks.forEach((block, index) => {
          if (!block.groups.some((k) => tabId(k) === tab.id)) return;
          lists.set(
            index,
            block.groups.map((k) => (tabId(k) === tab.id ? name : k))
          );
        });
        if (!lists.has(blockIndex)) {
          lists.set(blockIndex, appended(blocks[blockIndex].groups, name));
        }
        return lists;
      },
      
      
      frontmatter: (frontmatter, blocks) => {
        const taken =
          id !== tab.id &&
          (normalizeKeyLevelGroups(frontmatter.keyLevelGroups).some(
            (entry) => tabId(entry.name) === id
          ) ||
            blocks.some((block) => block.groups.some((k) => tabId(k) === id)));
        if (taken) throw new KeyLevelsGroupNameTakenError(name);
        return keyLevelGroupRenameUpdate(frontmatter, from, name);
      },
    });
  };

  const reorder = async (
    id: string,
    target: (list: KeyLevelsGroupKey[], from: number) => number
  ) => {
    if (blockIndex === null) return;
    await write({
      lists: (blocks) => {
        const list = [...blocks[blockIndex].groups];
        const from = list.findIndex((k) => tabId(k) === id);
        const to = from === -1 ? -1 : target(list, from);
        if (to < 0 || to >= list.length || to === from) return new Map();
        const [moved] = list.splice(from, 1);
        list.splice(to, 0, moved);
        return new Map([[blockIndex, list]]);
      },
    });
  };

  const move = (tab: GroupTab, by: -1 | 1) =>
    reorder(tab.id, (_, from) => from + by);

  const moveTo = (id: string, targetId: string) =>
    reorder(id, (list) => list.findIndex((k) => tabId(k) === targetId));

  const remove = async (tab: GroupTab) => {
    if (blockIndex === null) return;
    if (tab.ownCount > 0) {
      const confirmed = await showConfirmationModal(plugin.app, {
        title: t('widget.key-levels.groups.delete-title', {
          name: tabName(tab.key),
        }),
        message: t('widget.key-levels.groups.delete-message', {
          count: String(tab.ownCount),
        }),
        confirmLabel: t('widget.key-levels.groups.delete'),
        cancelLabel: t('button.cancel'),
        destructive: true,
      });
      if (!confirmed) return;
    }
    if (active?.id === tab.id) {
      const index = tabs.indexOf(tab);
      const next = tabs[index - 1] ?? tabs[index + 1];
      if (next) select(next.id);
    }
    await write({
      lists: (blocks) =>
        tab.listed
          ? new Map([
              [
                blockIndex,
                blocks[blockIndex].groups.filter((k) => tabId(k) !== tab.id),
              ],
            ])
          : new Map(),
      
      frontmatter: (frontmatter, blocks) => {
        const listedElsewhere = blocks.some(
          (block, index) =>
            index !== blockIndex &&
            block.groups.some((k) => tabId(k) === tab.id)
        );
        if (listedElsewhere) return {};
        
        const current = levelCount(readKeyLevelsForGroup(frontmatter, tab.key));
        if (current !== tab.ownCount) throw new KeyLevelsWidgetChangedError();
        return keyLevelGroupDeleteUpdate(frontmatter, tab.key);
      },
    });
  };

  return {
    loading: state.loading,
    tabs,
    active,
    select,
    canEditGroups,
    create,
    rename,
    move,
    moveTo,
    remove,
  };
}

type TabsModel = ReturnType<typeof useKeyLevelsGroupTabs>;

function GroupNameInput({
  initial,
  placeholder,
  onDone,
}: {
  initial: string;
  placeholder?: string;
  onDone: (value: string | null) => void;
}) {
  const [value, setValue] = useState(initial);
  const doneRef = useRef(false);
  
  const focusOnMount = useCallback((input: HTMLInputElement | null) => {
    input?.focus();
  }, []);
  const finish = (result: string | null) => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone(result);
  };
  return (
    <Input
      type="text"
      size="sm"
      containerClassName="journalit-key-levels-group-field"
      aria-label={t('widget.key-levels.groups.name')}
      placeholder={placeholder}
      value={value}
      ref={focusOnMount}
      onFocus={(event) => event.currentTarget.select()}
      onChange={setValue}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          finish(value);
        } else if (event.key === 'Escape') {
          event.preventDefault();
          finish(null);
        }
      }}
      onBlur={() => finish(value)}
    />
  );
}

function GroupTabStrip({ model }: { model: TabsModel }) {
  const { tabs, active, canEditGroups } = model;
  const [creating, setCreating] = useState(false);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [overflowing, setOverflowing] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<string | null>(null);
  const showsTabs = !(tabs.length === 1 && tabs[0].key === null);

  
  useEffect(() => {
    const scroller = scrollerRef.current;
    const ownerWindow = scroller?.ownerDocument.defaultView;
    if (!scroller || !ownerWindow) return;
    const measure = () =>
      setOverflowing(scroller.scrollWidth > scroller.clientWidth + 1);
    measure();
    
    
    let frame: number | null = null;
    const observer = new ownerWindow.ResizeObserver(() => {
      if (frame !== null) return;
      frame = ownerWindow.requestAnimationFrame(() => {
        frame = null;
        measure();
      });
    });
    observer.observe(scroller);
    return () => {
      observer.disconnect();
      if (frame !== null) ownerWindow.cancelAnimationFrame(frame);
    };
  }, [tabs.length, creating, renaming]);

  const revealTab = (id: string) => {
    const ownerWindow = scrollerRef.current?.ownerDocument.defaultView;
    ownerWindow?.requestAnimationFrame(() => {
      const scroller = scrollerRef.current;
      const tab = scroller?.querySelector<HTMLElement>(
        `[data-group-tab="${CSS.escape(id)}"]`
      );
      if (!scroller || !tab) return;
      scroller.scrollLeft =
        tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2;
    });
  };

  const openGroupMenu = (
    tab: GroupTab,
    position: { x: number; y: number },
    doc: Document
  ) => {
    const listedTabsInOrder = tabs.filter((candidate) => candidate.listed);
    const listedIndex = listedTabsInOrder.indexOf(tab);
    const menu = new Menu();
    if (tab.key !== null) {
      menu.addItem((item) =>
        item
          .setTitle(t('widget.key-levels.groups.rename'))
          .setIcon('pencil')
          .onClick(() => setRenaming(tab.id))
      );
    }
    if (tab.listed && listedTabsInOrder.length > 1) {
      menu.addItem((item) =>
        item
          .setTitle(t('widget.key-levels.groups.move-left'))
          .setIcon('arrow-left')
          .setDisabled(listedIndex === 0)
          .onClick(() => void model.move(tab, -1))
      );
      menu.addItem((item) =>
        item
          .setTitle(t('widget.key-levels.groups.move-right'))
          .setIcon('arrow-right')
          .setDisabled(listedIndex === listedTabsInOrder.length - 1)
          .onClick(() => void model.move(tab, 1))
      );
    }
    
    const isOnlyNoGroup = tab.key === null && listedTabsInOrder.length === 1;
    if (!isOnlyNoGroup) {
      menu.addSeparator();
      menu.addItem((item) =>
        item
          .setTitle(t('widget.key-levels.groups.delete'))
          .setIcon('trash-2')
          .setWarning(true)
          .onClick(() => void model.remove(tab))
      );
    }
    menu.showAtPosition(position, doc);
  };

  const openAllGroupsMenu = (button: HTMLElement) => {
    const menu = new Menu();
    for (const tab of tabs) {
      menu.addItem((item) =>
        item
          .setTitle(`${tabName(tab.key)}  ${tab.count}`)
          .setChecked(tab.id === active?.id)
          .onClick(() => {
            model.select(tab.id);
            revealTab(tab.id);
          })
      );
    }
    const rect = button.getBoundingClientRect();
    menu.showAtPosition(
      { x: rect.left, y: rect.bottom + 4 },
      button.ownerDocument
    );
  };

  const focusSiblingTab = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    by: -1 | 1
  ) => {
    const index = tabs.findIndex((tab) => tab.id === active?.id);
    const next = tabs[index + by];
    if (!next) return;
    event.preventDefault();
    model.select(next.id);
    const list = event.currentTarget.closest('[role="tablist"]');
    list
      ?.querySelector<HTMLButtonElement>(
        `[data-group-tab="${CSS.escape(next.id)}"] [role="tab"]`
      )
      ?.focus();
  };

  return (
    <div className="journalit-key-levels-tabbar">
      <div
        ref={scrollerRef}
        className={mergeClassNames(
          'journalit-key-levels-tabs',
          overflowing && 'is-overflowing'
        )}
        role="tablist"
      >
        {showsTabs &&
          tabs.map((tab) => {
            const isActive = tab.id === active?.id;
            const hasMenu = canEditGroups && tab.owned;
            if (renaming === tab.id) {
              return (
                <GroupNameInput
                  key={tab.id}
                  initial={tabName(tab.key)}
                  onDone={(value) => {
                    setRenaming(null);
                    if (value !== null) void model.rename(tab, value);
                  }}
                />
              );
            }
            return (
              <div
                key={tab.id}
                data-group-tab={tab.id}
                className="journalit-key-levels-tab-wrap"
                draggable={canEditGroups && tab.listed}
                onDragStart={() => {
                  dragRef.current = tab.id;
                }}
                onDragOver={(event) => {
                  if (dragRef.current !== null && tab.listed) {
                    event.preventDefault();
                  }
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const dragged = dragRef.current;
                  dragRef.current = null;
                  if (dragged !== null && dragged !== tab.id) {
                    void model.moveTo(dragged, tab.id);
                  }
                }}
                onDragEnd={() => {
                  dragRef.current = null;
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={mergeClassNames(
                    'journalit-key-levels-tab',
                    isActive && 'is-active'
                  )}
                  onClick={() => model.select(tab.id)}
                  onDoubleClick={() => {
                    if (hasMenu && tab.key !== null) setRenaming(tab.id);
                  }}
                  onContextMenu={(event) => {
                    if (!hasMenu) return;
                    event.preventDefault();
                    openGroupMenu(
                      tab,
                      { x: event.clientX, y: event.clientY },
                      event.currentTarget.ownerDocument
                    );
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowLeft') focusSiblingTab(event, -1);
                    if (event.key === 'ArrowRight') focusSiblingTab(event, 1);
                  }}
                >
                  <span className="journalit-key-levels-tab-label">
                    {tabName(tab.key)}
                  </span>
                  <span className="journalit-key-levels-tab-count">
                    <span className="journalit-key-levels-tab-count-number">
                      {tab.count}
                    </span>
                  </span>
                </button>
                {isActive && hasMenu && (
                  <button
                    type="button"
                    className="clickable-icon journalit-key-levels-tab-more"
                    aria-label={t('widget.key-levels.groups.options', {
                      name: tabName(tab.key),
                    })}
                    onClick={(event) => {
                      const rect = event.currentTarget.getBoundingClientRect();
                      openGroupMenu(
                        tab,
                        { x: rect.left, y: rect.bottom + 4 },
                        event.currentTarget.ownerDocument
                      );
                    }}
                    {...shareCaptureExcludeProps}
                  >
                    <MoreHorizontal size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        {creating && (
          <GroupNameInput
            initial=""
            placeholder={t('widget.key-levels.groups.name')}
            onDone={(value) => {
              setCreating(false);
              if (value !== null) void model.create(value);
            }}
          />
        )}
      </div>
      {overflowing && showsTabs && (
        <button
          type="button"
          className="journalit-key-levels-tabs-all"
          onClick={(event) => openAllGroupsMenu(event.currentTarget)}
          {...shareCaptureExcludeProps}
        >
          <span className="journalit-key-levels-tabs-all-label">
            {t('widget.key-levels.groups.all', { count: String(tabs.length) })}
          </span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      )}
      {canEditGroups && !creating && (
        <button
          type="button"
          className={mergeClassNames(
            'journalit-key-levels-tabs-add',
            overflowing && 'journalit-key-levels-tabs-add--compact'
          )}
          aria-label={t('widget.key-levels.groups.new')}
          onClick={() => setCreating(true)}
          {...shareCaptureExcludeProps}
        >
          <Plus size={14} aria-hidden="true" />
          {!overflowing && (
            <span className="journalit-key-levels-tabs-add-label">
              {t('widget.key-levels.groups.add')}
            </span>
          )}
        </button>
      )}
    </div>
  );
}

export function KeyLevelsGroupTabs(props: KeyLevelsGroupTabsProps) {
  const model = useKeyLevelsGroupTabs(props);
  const exporting = usePdfExportRender();
  if (model.loading) return <>{props.renderSkeleton()}</>;
  const { tabs, active, canEditGroups } = model;
  const activeKey = active?.key ?? null;
  
  if (!canEditGroups && tabs.length === 1 && tabs[0].key === null) {
    return <>{props.renderLevels(null)}</>;
  }
  
  if (exporting) {
    return (
      <div className="journalit-key-levels-groups">
        {tabs.map((tab) => (
          <section key={tab.id} className="journalit-key-levels-group">
            <h4
              className={mergeClassNames(
                'journalit-key-levels-group-title',
                tab.key === null && 'journalit-key-levels-group-title--no-group'
              )}
            >
              {tabName(tab.key)}
            </h4>
            {props.renderLevels(tab.key)}
          </section>
        ))}
      </div>
    );
  }
  return (
    <div className="journalit-key-levels-tabs-widget">
      <GroupTabStrip model={model} />
      <div role="tabpanel" className="journalit-key-levels-tab-panel">
        <React.Fragment key={active?.id ?? ''}>
          {props.renderLevels(activeKey)}
        </React.Fragment>
      </div>
    </div>
  );
}
