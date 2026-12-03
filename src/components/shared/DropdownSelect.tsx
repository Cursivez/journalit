import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { cssVars } from '../../styles/inlineStylePolicy';
import { ChevronDown } from './icons/ObsidianIcon';
import { usePopupDismiss } from './menus/usePopupDismiss';
import {
  anchoredMenuPortalRoot,
  useAnchoredMenuPosition,
} from './menus/useAnchoredMenuPosition';

interface DropdownSelectOption {
  value: string;
  label: string;
  group?: string;
  description?: string;
  leading?: React.ReactNode;
}

interface DropdownSelectProps {
  id?: string;
  value: string;
  options: DropdownSelectOption[];
  onChange: (value: string) => void;
  onBeforeChange?: (value: string) => boolean;
  onOpen?: () => void;
  ariaLabel: string;
  
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  leadingContent?: React.ReactNode;
  triggerRef?: React.Ref<HTMLButtonElement>;
  menuWidth?: 'trigger' | 'content';
  showOptionTooltips?: boolean;
  showSelectionIndicator?: boolean;
  variant?: 'field' | 'button';
  width?: 'fill' | 'content';
  trigger?: { className: string; content: React.ReactNode };
}

function DropdownSelectSummary({
  text,
  sizerLabels,
}: {
  text: string;
  sizerLabels: ReadonlyArray<string | undefined> | null;
}) {
  if (!sizerLabels) {
    return <span className="journalit-dropdown-select__summary">{text}</span>;
  }
  return (
    <span className="journalit-dropdown-select__summary">
      <span className="journalit-dropdown-select__summary-text">{text}</span>
      {sizerLabels.map((label, index) =>
        label === undefined ? null : (
          <span
            key={index}
            className="journalit-dropdown-select__summary-sizer"
            aria-hidden="true"
          >
            {label}
          </span>
        )
      )}
    </span>
  );
}

function DropdownSelectDefaultTrigger({
  leadingContent,
  text,
  sizerLabels,
  isOpen,
}: {
  leadingContent: React.ReactNode;
  text: string;
  sizerLabels: ReadonlyArray<string | undefined> | null;
  isOpen: boolean;
}) {
  return (
    <>
      {leadingContent}
      <DropdownSelectSummary text={text} sizerLabels={sizerLabels} />
      <ChevronDown
        size={14}
        className={`journalit-dropdown-select__chevron${isOpen ? ' is-open' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}

function dropdownSelectRootClassName({
  hasCustomTrigger,
  variant,
  width,
  className,
}: {
  hasCustomTrigger: boolean;
  variant: DropdownSelectProps['variant'];
  width: DropdownSelectProps['width'];
  className: string | undefined;
}): string {
  return [
    'journalit-dropdown-select',
    hasCustomTrigger && 'journalit-dropdown-select--custom',
    variant === 'button' && 'journalit-dropdown-select--button',
    width === 'content' && 'journalit-dropdown-select--content',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function DropdownSelect({
  id,
  value,
  options,
  onChange,
  onBeforeChange,
  onOpen,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  placeholder,
  disabled = false,
  invalid = false,
  className,
  leadingContent,
  triggerRef,
  width = 'fill',
  menuWidth = width === 'content' ? 'content' : 'trigger',
  showOptionTooltips = true,
  showSelectionIndicator = true,
  variant = 'field',
  trigger,
}: DropdownSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const internalTriggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const typeaheadBufferRef = useRef('');
  const lastTypeaheadAtRef = useRef(0);
  const selectedLabel = useMemo(
    () => options.find((option) => option.value === value)?.label,
    [options, value]
  );
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );

  const setTriggerRef = useCallback(
    (element: HTMLButtonElement | null) => {
      internalTriggerRef.current = element;
      if (typeof triggerRef === 'function') triggerRef(element);
      else if (triggerRef) triggerRef.current = element;
    },
    [triggerRef]
  );

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => internalTriggerRef.current?.focus());
    }
  }, []);

  const openMenu = useCallback(
    (index = selectedIndex) => {
      if (!options.length) return;
      typeaheadBufferRef.current = '';
      lastTypeaheadAtRef.current = 0;
      setActiveIndex(index);
      setIsOpen(true);
      onOpen?.();
    },
    [onOpen, options.length, selectedIndex]
  );
  const menuPosition = useAnchoredMenuPosition({
    isOpen,
    triggerRef: internalTriggerRef,
    menuRef,
    width: menuWidth,
    minWidth: menuWidth === 'trigger' ? 220 : undefined,
    maxHeight: 220,
  });

  const selectOption = useCallback(
    (index: number) => {
      const option = options[index];
      if (!option) return;
      if (
        option.value !== value &&
        onBeforeChange &&
        !onBeforeChange(option.value)
      ) {
        closeMenu(false);
        return;
      }
      if (option.value !== value) onChange(option.value);
      closeMenu(true);
    },
    [closeMenu, onBeforeChange, onChange, options, value]
  );
  usePopupDismiss({
    isOpen,
    rootRef,
    popupRef: menuRef,
    onDismiss: closeMenu,
    onEscape: () => closeMenu(true),
  });

  useEffect(() => {
    if (!isOpen) return;
    window.requestAnimationFrame(() =>
      optionRefs.current[activeIndex]?.focus()
    );
  }, [activeIndex, isOpen]);

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (!options.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex(
        (current) => (current + direction + options.length) % options.length
      );
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setActiveIndex(event.key === 'Home' ? 0 : options.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectOption(activeIndex);
    } else if (event.key === 'Tab') {
      internalTriggerRef.current?.focus();
      setIsOpen(false);
    } else if (event.key.length === 1) {
      const now = Date.now();
      const character = event.key.toLocaleLowerCase();
      typeaheadBufferRef.current =
        now - lastTypeaheadAtRef.current > 500
          ? character
          : `${typeaheadBufferRef.current}${character}`;
      lastTypeaheadAtRef.current = now;
      const repeatedCharacter = [...typeaheadBufferRef.current].every(
        (value) => value === character
      );
      const search = repeatedCharacter ? character : typeaheadBufferRef.current;
      const startIndex = repeatedCharacter ? activeIndex + 1 : 0;
      const matchOffset = [...options, ...options]
        .slice(startIndex, startIndex + options.length)
        .findIndex((option) =>
          option.label.toLocaleLowerCase().startsWith(search)
        );
      const match =
        matchOffset < 0 ? -1 : (startIndex + matchOffset) % options.length;
      if (match >= 0) {
        event.preventDefault();
        setActiveIndex(match);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={dropdownSelectRootClassName({
        hasCustomTrigger: trigger !== undefined,
        variant,
        width,
        className,
      })}
    >
      <button
        id={id}
        ref={setTriggerRef}
        type="button"
        aria-describedby={ariaDescribedBy}
        className={trigger?.className ?? 'journalit-dropdown-select__trigger'}
        {...(ariaLabelledBy
          ? { 'aria-labelledby': ariaLabelledBy }
          : { 'aria-label': ariaLabel })}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            openMenu(
              event.key === 'ArrowDown'
                ? selectedIndex
                : Math.max(0, selectedIndex - 1)
            );
          }
        }}
      >
        {trigger ? (
          trigger.content
        ) : (
          <DropdownSelectDefaultTrigger
            leadingContent={leadingContent}
            text={selectedLabel ?? placeholder ?? ariaLabel}
            sizerLabels={
              width === 'content'
                ? [placeholder, ...options.map((option) => option.label)]
                : null
            }
            isOpen={isOpen}
          />
        )}
      </button>
      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="journalit-anchored-menu journalit-dropdown-select__menu"
            role="listbox"
            {...(ariaLabelledBy
              ? { 'aria-labelledby': ariaLabelledBy }
              : { 'aria-label': ariaLabel })}
            onKeyDown={handleMenuKeyDown}
            style={cssVars({
              '--journalit-anchored-menu-top': `${menuPosition.top}px`,
              '--journalit-anchored-menu-left': `${menuPosition.left}px`,
              '--journalit-anchored-menu-width':
                menuWidth === 'content' && menuPosition.width === 0
                  ? 'max-content'
                  : `${menuPosition.width}px`,
              '--journalit-anchored-menu-max-height': `${menuPosition.maxHeight}px`,
            })}
          >
            {options.map((option, index) => {
              const selected = option.value === value;
              const groupHeading =
                option.group && option.group !== options[index - 1]?.group
                  ? option.group
                  : null;
              return (
                <React.Fragment key={option.value}>
                  {groupHeading && (
                    <div
                      className="journalit-dropdown-select__group"
                      role="presentation"
                    >
                      {groupHeading}
                    </div>
                  )}
                  <button
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    type="button"
                    className={`journalit-dropdown-select__option${option.description ? ' journalit-dropdown-select__option--described' : ''}${selected ? ' is-selected' : ''}`}
                    role="option"
                    
                    aria-label={showOptionTooltips ? option.label : undefined}
                    aria-selected={selected}
                    tabIndex={index === activeIndex ? 0 : -1}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectOption(index)}
                  >
                    {option.leading}
                    {option.description ? (
                      <span className="journalit-dropdown-select__option-text">
                        <span className="journalit-dropdown-select__option-label">
                          {option.label}
                        </span>
                        <span className="journalit-dropdown-select__option-description">
                          {option.description}
                        </span>
                      </span>
                    ) : (
                      <span className="journalit-dropdown-select__option-label">
                        {option.label}
                      </span>
                    )}
                    {showSelectionIndicator && (
                      <span
                        className={`journalit-dropdown-select__check${selected ? ' is-checked' : ''}`}
                        aria-hidden="true"
                      >
                        {selected ? '✓' : ''}
                      </span>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>,
          anchoredMenuPortalRoot(internalTriggerRef.current)
        )}
    </div>
  );
}
