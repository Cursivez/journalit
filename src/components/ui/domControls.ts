import { setIcon } from 'obsidian';

type DomButtonVariant = 'primary' | 'secondary' | 'danger' | 'plain';
type DomButtonSize = 'small' | 'medium' | 'large';

const joinClasses = (...classes: Array<string | false | undefined>): string =>
  classes.filter(Boolean).join(' ');

export interface DomButtonOptions {
  text: string;
  variant?: DomButtonVariant;
  size?: DomButtonSize;
  cls?: string;
  ariaLabel?: string;
  disabled?: boolean;
  icon?: string;
  onClick?: (event: MouseEvent) => void;
}

export function createDomButton(
  parent: HTMLElement,
  {
    text,
    variant = 'secondary',
    size = 'medium',
    cls,
    ariaLabel,
    disabled = false,
    icon,
    onClick,
  }: DomButtonOptions
): HTMLButtonElement {
  const button = parent.createEl('button', {
    cls: joinClasses(
      'journalit-button',
      `journalit-button--${variant}`,
      `journalit-button--${size}`,
      cls
    ),
    attr: { type: 'button' },
  });
  if (icon) {
    setIcon(
      button.createSpan({
        cls: 'journalit-obsidian-icon journalit-button__icon',
        attr: { 'aria-hidden': 'true' },
      }),
      icon
    );
  }
  button.createSpan({ cls: 'journalit-button__label', text });
  if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
  button.disabled = disabled;
  if (onClick) button.addEventListener('click', onClick);
  return button;
}

export interface DomIconButtonOptions {
  icon: string;
  ariaLabel: string;
  cls?: string;
  onClick?: (event: MouseEvent) => void;
}

export function createDomIconButton(
  parent: HTMLElement,
  { icon, ariaLabel, cls, onClick }: DomIconButtonOptions
): HTMLButtonElement {
  const button = parent.createEl('button', {
    cls: joinClasses('journalit-icon-button', cls),
    attr: { type: 'button', 'aria-label': ariaLabel },
  });
  setIcon(button, icon);
  if (onClick) button.addEventListener('click', onClick);
  return button;
}

export interface DomTextInputOptions {
  type?: 'text' | 'number';
  value?: string;
  placeholder?: string;
  id?: string;
  ariaLabel?: string;
  cls?: string;
  containerCls?: string;
  attr?: Record<string, string>;
  onInput?: (value: string) => void;
}

export function createDomTextInput(
  parent: HTMLElement,
  {
    type = 'text',
    value = '',
    placeholder,
    id,
    ariaLabel,
    cls,
    containerCls,
    attr,
    onInput,
  }: DomTextInputOptions
): HTMLInputElement {
  const field = parent.createDiv({
    cls: joinClasses('inputContainer', 'journalit-input-field', containerCls),
  });
  const wrapper = field.createDiv({ cls: 'inputWrapper' });
  const input = wrapper.createEl('input', {
    type,
    cls: joinClasses('input', 'md', 'default', cls),
    value,
  });
  if (placeholder) input.placeholder = placeholder;
  if (id) input.id = id;
  if (ariaLabel) input.setAttribute('aria-label', ariaLabel);
  for (const [name, attrValue] of Object.entries(attr ?? {})) {
    input.setAttribute(name, attrValue);
  }
  if (onInput) {
    input.addEventListener('input', () => onInput(input.value));
  }
  return input;
}

export interface DomCheckboxOptions {
  label: string;
  checked?: boolean;
  id: string;
  cls?: string;
  onChange?: (checked: boolean) => void;
}

export function createDomCheckbox(
  parent: HTMLElement,
  { label, checked = false, id, cls, onChange }: DomCheckboxOptions
): HTMLInputElement {
  const wrapper = parent.createDiv({
    cls: joinClasses('jl-checkbox-wrapper', cls),
    attr: { 'data-disabled': 'false' },
  });
  const input = wrapper.createEl('input', {
    type: 'checkbox',
    cls: 'jl-checkbox-input',
    attr: { id },
  });
  input.checked = checked;
  const labelEl = wrapper.createEl('label', {
    cls: 'jl-checkbox-label',
    attr: { for: id },
  });
  const box = labelEl.createDiv({ cls: 'jl-checkbox-box' });
  labelEl.createSpan({ cls: 'jl-checkbox-text', text: label });

  const render = () => {
    box.dataset.checked = input.checked ? 'true' : 'false';
    box.empty();
    if (input.checked) {
      const check = box.createSpan({
        cls: 'journalit-obsidian-icon jl-checkbox-check',
        attr: { 'aria-hidden': 'true' },
      });
      setIcon(check, 'check');
      check.querySelector('svg')?.setAttribute('width', '10');
      check.querySelector('svg')?.setAttribute('height', '10');
    }
  };
  render();
  input.addEventListener('change', () => {
    render();
    onChange?.(input.checked);
  });
  return input;
}
