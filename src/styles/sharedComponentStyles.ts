



export const SHARED_COMPONENT_STYLES = `
  
  .journalit-fit-text {
    display: block;
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    
    text-overflow: ellipsis;
  }

  .journalit-fit-text__value {
    display: inline;
    font-size: calc(1em * var(--journalit-fit-text-scale, 1));
  }

  @supports (text-box: trim-both cap alphabetic) {
    :where(.journalit-cap-label) {
      padding-block: calc((1lh - 1cap) / 2);
      text-box: trim-both cap alphabetic;
    }
  }

  :where(.journalit-cap-slot) {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    height: 1lh;
  }


.journalit-modal-field { display: flex; flex-direction: column; gap: 8px; }
.journalit-modal-field .label { font-size: var(--font-ui-small); font-weight: 600; }
.journalit-modal-field .helperText,
.journalit-modal-field .errorMessage { font-size: var(--font-ui-smaller); line-height: 1.5; }
.journalit-modal-field .helperText { color: var(--text-muted); }
.journalit-modal-field .errorMessage { color: var(--text-error); }

.journalit-modal-input,
.journalit-create-setup-drawer .create-setup-form .setting-item-control input,
.journalit-create-setup-drawer .create-setup-form .setting-item-control textarea {
  width: 100%;
  box-sizing: border-box;
}
.journalit-modal-input:disabled,
.journalit-create-setup-drawer .create-setup-form .setting-item-control input:disabled,
.journalit-create-setup-drawer .create-setup-form .setting-item-control textarea:disabled {
  color: var(--text-muted);
  cursor: not-allowed;
}
.journalit-modal-input--multiline { height: auto; min-height: 74px; resize: vertical; }
.journalit-modal-field .journalit-modal-input[aria-invalid="true"]:focus { box-shadow: 0 0 0 1px var(--text-error); }

  .journalit-account-dashboard-container,
  .journalit-account-page-view,
  .journalit-setups-view {
    --journalit-detail-card-surface: color-mix(
      in srgb,
      var(--background-primary) 88%,
      black 12%
    );
  }

  .theme-light .journalit-account-page-view,
  .theme-light .journalit-setups-view {
    --journalit-detail-card-surface: var(--background-primary);
  }

  .theme-light .journalit-account-dashboard-container {
    --journalit-detail-card-surface: var(--background-secondary);
  }


  button:where(.journalit-native-button) {
    appearance: none;
  }

  button.journalit-native-button--unstyled {
    -webkit-appearance: none;
    appearance: none;
    height: auto;
    min-height: 0;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    color: inherit;
    font: inherit;
    text-align: inherit;
    white-space: normal;
    cursor: pointer;
  }

  button.journalit-native-button--unstyled:hover,
  button.journalit-native-button--unstyled:active {
    background: none;
    box-shadow: none;
  }

  button.journalit-native-button--unstyled:focus-visible {
    outline: 2px solid var(--interactive-accent);
    outline-offset: 2px;
  }

  
  .journalit-input-field input.input,
  .journalit-input-field textarea.input {
    box-sizing: border-box;
    width: 100%;
    min-height: var(--journalit-control-height);
    border: 0;
    border-radius: var(--journalit-control-radius);
    outline: 1px solid transparent;
    outline-offset: -1px;
    background: var(--journalit-control-field-fill);
    box-shadow: var(--journalit-control-field-ring);
    font-size: var(--font-ui-small);
    transition: outline-color 85ms ease-out, box-shadow 85ms ease-out;
  }

  .journalit-input-field input.input {
    height: var(--journalit-control-height);
    padding: 0 8px;
  }

  .journalit-input-field textarea.input {
    padding: 5px 8px;
  }

  .journalit-input-field input.input:hover:not(:disabled, :focus),
  .journalit-input-field textarea.input:hover:not(:disabled, :focus) {
    background: var(--journalit-control-field-fill-hover);
    box-shadow: var(--journalit-control-field-ring);
  }

  .journalit-input-field input.input:focus,
  .journalit-input-field textarea.input:focus {
    outline-color: var(--journalit-control-focus);
    box-shadow: none;
  }

  .journalit-input-field input.input.error,
  .journalit-input-field textarea.input.error {
    outline-color: var(--text-error);
    box-shadow: none;
  }

  .journalit-input-field input.input.error:focus,
  .journalit-input-field textarea.input.error:focus {
    outline-color: var(--text-error);
    box-shadow: none;
  }

  .journalit-input-field :is(input.input, textarea.input)[aria-invalid="true"] {
    outline-color: var(--journalit-status-error);
    box-shadow: none;
  }

  .journalit-input-field :is(input.input, textarea.input)::placeholder {
    color: var(--text-faint);
  }

  .journalit-custom-field-dropdown[data-empty='true'] .journalit-dropdown-select__summary {
    color: var(--text-faint);
  }

  .journalit-tooltip__sr-only,
  .journalit-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    white-space: nowrap;
    border: 0;
  }

  .journalit-sticky-header-clone {
    position: fixed;
    z-index: 1000;
    top: var(--journalit-sticky-top);
    left: var(--journalit-sticky-left);
    width: var(--journalit-sticky-width);
    box-sizing: border-box;
  }

  .journalit-sticky-header-clone > * {
    box-sizing: border-box;
    width: 100%;
  }

  .journalit-label-color-picker {
    display: inline-flex;
    align-items: center;
    gap: var(--journalit-space-3);
  }

  .journalit-label-color-picker__label {
    display: inline-flex;
    align-items: center;
    gap: var(--journalit-space-3);
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
  }

  
  .journalit-label-color-picker__input {
    --swatch-width: var(--journalit-control-height);
    --swatch-height: var(--journalit-control-height);
    --swatch-radius: 50%;
    --swatch-shadow: var(--journalit-control-field-ring);
    flex: 0 0 var(--journalit-control-height);
    box-sizing: border-box;
    width: var(--journalit-control-height);
    min-width: var(--journalit-control-height);
    height: var(--journalit-control-height);
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  input[type='color'].journalit-label-color-picker__input::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  .journalit-label-color-picker .journalit-label-color-picker__reset {
    flex: 0 0 var(--journalit-control-height);
    width: var(--journalit-control-height);
    min-width: var(--journalit-control-height);
    height: var(--journalit-control-height);
    min-height: var(--journalit-control-height);
    padding: 0;
  }

  .journalit-trade-view .tag.journalit-label-color {
    background: var(--journalit-label-color);
    color: var(--journalit-label-foreground);
    border: 1px solid var(--journalit-label-color);
  }

  .journalit-toolbar-select {
    box-sizing: border-box;
    height: var(--journalit-control-height);
    min-height: var(--journalit-control-height);
    padding: 0 28px 0 10px;
    background-color: var(--journalit-control-secondary-solid);
    border: 0;
    border-radius: var(--journalit-control-radius);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-normal);
    font-size: var(--font-ui-small);
    line-height: var(--journalit-control-height);
    transition: background-color 90ms ease-out;
  }

  .journalit-toolbar-select:hover,
  .journalit-toolbar-select:focus-visible {
    background-color: var(--journalit-control-secondary-solid);
    background-image: linear-gradient(var(--journalit-control-overlay-hover), var(--journalit-control-overlay-hover));
    box-shadow: var(--journalit-control-secondary-shadow);
  }

  
  :where(.journalit-home-period-menu) {
    position: absolute;
    top: 100%;
    right: 0;
    box-sizing: border-box;
    width: max-content;
    min-width: 160px;
    max-width: min(220px, calc(100vw - 24px));
    margin-top: 4px;
    padding: 2px;
    background-color: var(--journalit-control-menu-fill) !important;
    border: 1px solid var(--background-modifier-border) !important;
    border-radius: var(--journalit-control-radius);
    box-shadow: var(--shadow-s) !important;
    z-index: 100;
    overflow: hidden;
  }

  .journalit-home-period-option {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    width: 100%;
    min-height: var(--journalit-control-height);
    padding: 0 8px;
    cursor: pointer;
    font-size: var(--font-ui-small);
    text-align: left;
    color: var(--text-normal) !important;
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    border-radius: 4px;
    box-shadow: none !important;
    appearance: none;
    -webkit-appearance: none;
  }

  .journalit-home-period-option:hover,
  .journalit-home-period-option:focus-visible {
    background: var(--journalit-control-overlay-hover) !important;
    background-color: var(--journalit-control-overlay-hover) !important;
  }

  .journalit-home-period-option__label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-home-period-option__check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border: 0;
    background: transparent;
    font-size: 11px;
    color: var(--text-accent);
    flex-shrink: 0;
  }

  .journalit-home-period-option--active {
    background: transparent !important;
    background-color: transparent !important;
  }

  .journalit-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
  }

  .journalit-modal-actions__cancel {
    min-width: 70px;
  }

  .journalit-account-remap-dialog .journalit-confirmation-modal__action:first-child {
    margin-inline-end: auto;
  }

  .journalit-modal-actions__primary {
    min-width: 100px;
  }

  .journalit-modal-actions__cancel:not(:disabled),
  .journalit-modal-actions__primary:not(:disabled) {
    cursor: pointer;
  }

  .journalit-confirmation-modal .journalit-modal-title-danger {
    color: var(--text-error);
  }

  .journalit-confirmation-modal__message--destructive {
    color: var(--text-error);
  }

  .journalit-confirmation-action {
    min-width: 100px;
    cursor: pointer;
  }

  .journalit-confirmation-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .journalit-confirmation-content__info,
  .journalit-confirmation-content__alert {
    padding: 12px;
    border-radius: var(--radius-s);
  }

  .journalit-confirmation-content__info {
    background: var(--background-secondary);
  }

  .journalit-confirmation-content__alert {
    border: 1px solid var(--background-modifier-error);
    background: var(--background-secondary-alt);
  }

  .journalit-confirmation-content__alert--destructive {
    color: var(--text-error);
  }

  .journalit-confirmation-content__list {
    margin: 0;
    padding-left: 20px;
    color: var(--text-muted);
  }

  .journalit-confirmation-content__checkbox {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  .journalit-confirmation-panel {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .journalit-confirmation-panel__title {
    margin: 0;
    color: var(--text-normal);
    font-size: var(--font-ui-medium);
    font-weight: 600;
  }

  .journalit-confirmation-panel__content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    color: var(--text-muted);
    font-size: var(--font-ui-small);
  }

  .journalit-confirmation-panel__actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .journalit-obsidian-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--icon-size, auto);
    height: var(--icon-size, auto);
    line-height: 0;
    flex: 0 0 auto;
    vertical-align: middle;
  }

  .journalit-obsidian-icon svg {
    display: block;
  }

  
  .journalit-note-file-picker {
    display: flex;
    height: 100%;
    min-height: 0;
    flex-direction: column;
    gap: 8px;
  }

  .journalit-note-file-picker__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .journalit-note-file-picker__header-label {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
    font-weight: 650;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .journalit-note-file-picker__search {
    padding: 8px 12px;
    font-size: 13px;
    border: 1px solid var(--background-modifier-border);
    border-radius: 4px;
    background-color: var(--background-primary);
    color: var(--text-normal);
    outline: none;
  }

  .journalit-note-file-picker__file-list {
    flex: 1;
    overflow: auto;
    scrollbar-gutter: stable;
    border: 1px solid var(--background-modifier-border);
    border-radius: 4px;
  }

  .journalit-note-file-picker__file-empty {
    padding: 16px;
    text-align: center;
    color: var(--text-muted);
  }

  .journalit-note-file-picker__file-item {
    padding: 8px 12px;
    cursor: pointer;
    border-bottom: 1px solid var(--background-modifier-border);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .journalit-note-file-picker__file-icon {
    color: var(--text-muted);
    flex-shrink: 0;
  }

  .journalit-note-file-picker__file-text {
    min-width: 0;
  }

  .journalit-note-file-picker__file-name {
    font-size: 13px;
    color: var(--text-normal);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-note-file-picker__file-path {
    font-size: 11px;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-embedded-markdown-note__media-button {
    display: block;
    width: 100%;
    min-height: 0;
    cursor: zoom-in;
    text-align: left;
  }

  button.journalit-native-button--unstyled.journalit-embedded-markdown-note__media-button {
    cursor: zoom-in;
    text-align: left;
  }

  .journalit-embedded-markdown-note__media-button:focus-visible {
    outline: 2px solid var(--interactive-accent);
    outline-offset: 2px;
  }

  
  .journalit-shared-selector-overlay {
    position: fixed !important;
    inset: 0 !important;
    box-sizing: border-box !important;
    background-color: rgba(0, 0, 0, 0.4) !important;
    z-index: 100010 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    padding-bottom: 10vh !important;
    overflow: hidden !important;
  }

  .journalit-shared-selector-modal {
    box-sizing: border-box !important;
    width: min(380px, 100%) !important;
    min-width: 0 !important;
    max-width: 380px !important;
    max-height: 75vh !important;
    overflow: hidden !important;
    background-color: var(--background-primary) !important;
    border-radius: 8px !important;
    border: 1px solid var(--background-modifier-border) !important;
    box-shadow: var(--shadow-l) !important;
    display: flex !important;
    flex-direction: column !important;
  }

  .journalit-shared-selector-header {
    box-sizing: border-box !important;
    width: 100% !important;
    min-width: 0 !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    padding: 12px 16px !important;
    border-bottom: 1px solid var(--background-modifier-border) !important;
    flex-shrink: 0 !important;
  }

  .journalit-shared-selector-title {
    min-width: 0 !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: var(--text-normal) !important;
  }

  .journalit-shared-selector-close {
    flex: 0 0 auto !important;
    cursor: pointer !important;
    color: var(--text-muted) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .journalit-shared-selector-content {
    box-sizing: border-box !important;
    width: 100% !important;
    min-width: 0 !important;
    flex: 1 1 auto !important;
    overflow-y: auto !important;
    scrollbar-gutter: stable;
    overflow-x: hidden !important;
    padding: 8px 0 !important;
    min-height: 0 !important;
  }

  .journalit-shared-selector-modal.journalit-entity-shortcut-picker {
    width: min(440px, 100%) !important;
    max-width: 440px !important;
    max-height: calc(100% - 8px) !important;
  }

  .journalit-shared-selector-modal.journalit-entity-shortcut-picker--virtualized {
    height: min(600px, calc(100% - 8px)) !important;
  }

  .journalit-shared-selector-overlay.journalit-entity-shortcut-overlay {
    padding: 8px !important;
  }

  .journalit-entity-shortcut-picker .journalit-shared-selector-content {
    padding: 4px 10px 10px !important;
  }

  .journalit-entity-shortcut-virtual-host {
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    scrollbar-gutter: auto;
  }

  .journalit-entity-shortcut-virtual-list {
    flex: 1 1 auto;
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-x: hidden !important;
    overflow-y: auto;
    scrollbar-gutter: stable;
    overscroll-behavior: contain;
    scroll-behavior: auto;
    will-change: scroll-position;
    contain: layout;
  }

  .journalit-entity-shortcut-section {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 10px 6px 5px !important;
  }

  .journalit-entity-shortcut-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 9px;
    background-color: var(--background-secondary);
    color: var(--text-muted);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
  }

  button.journalit-native-button--unstyled.journalit-entity-shortcut-option {
    align-items: center !important;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 42px;
    margin: 1px 0;
    padding: 7px 8px !important;
    border-radius: 6px;
    color: var(--text-normal);
    transition: background-color 0.12s ease;
  }

  button.journalit-native-button--unstyled.journalit-entity-shortcut-option:hover,
  button.journalit-native-button--unstyled.journalit-entity-shortcut-option:focus-visible {
    background-color: var(--background-secondary) !important;
  }

  .journalit-entity-shortcut-option .journalit-shared-selector-icon {
    width: 26px !important;
    height: 26px !important;
    flex: 0 0 26px !important;
    margin-top: 0 !important;
    border-radius: 6px;
    background-color: var(--background-secondary);
    color: var(--text-muted) !important;
  }

  .journalit-entity-shortcut-option:hover .journalit-shared-selector-icon,
  .journalit-entity-shortcut-option:focus-visible .journalit-shared-selector-icon {
    color: var(--text-normal) !important;
  }

  .journalit-entity-shortcut-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex: 0 0 20px;
    border-radius: 5px;
    color: var(--text-faint);
  }

  .journalit-entity-shortcut-option:hover .journalit-entity-shortcut-action,
  .journalit-entity-shortcut-option:focus-visible .journalit-entity-shortcut-action {
    color: var(--text-accent);
    background-color: color-mix(in srgb, var(--interactive-accent) 12%, transparent);
  }

  button.journalit-native-button--unstyled.journalit-entity-shortcut-option--selected {
    cursor: default;
    opacity: 0.62;
  }

  button.journalit-native-button--unstyled.journalit-entity-shortcut-option--selected:hover {
    background-color: transparent !important;
  }

  .journalit-entity-shortcut-option--selected .journalit-entity-shortcut-action {
    color: var(--text-success);
    background-color: transparent;
  }

  .journalit-entity-shortcut-option .journalit-shared-selector-body,
  .journalit-entity-shortcut-option .journalit-shared-selector-item-title {
    min-width: 0 !important;
  }

  .journalit-entity-shortcut-option .journalit-shared-selector-item-title {
    display: block;
    margin-bottom: 0 !important;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-shared-selector-section {
    padding: 4px 16px 8px !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: var(--text-faint) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
  }

  .journalit-shared-selector-section--spaced {
    padding: 16px 16px 8px !important;
  }

  .journalit-shared-selector-item {
    display: flex !important;
    align-items: flex-start !important;
    gap: 12px !important;
    padding: 10px 16px !important;
    cursor: pointer !important;
    background-color: transparent !important;
  }

  .journalit-shared-selector-icon {
    width: 20px !important;
    height: 20px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    margin-top: 1px !important;
    color: var(--text-muted) !important;
  }

  .journalit-shared-selector-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .journalit-shared-selector-item-title {
    font-size: 13px !important;
    font-weight: 500 !important;
    color: var(--text-normal) !important;
    margin-bottom: 2px !important;
  }

  .journalit-shared-selector-empty {
    padding: 24px 16px !important;
    text-align: center !important;
    color: var(--text-muted) !important;
    font-size: 13px !important;
  }

  .journalit-privacy-mask,
  .journalit-display-value.journalit-privacy-mask {
    color: var(--text-muted) !important;
    font-family: var(--font-interface);
    font-size: 0.8125rem !important;
    font-weight: 600;
    letter-spacing: 0.08em;
    line-height: inherit;
    white-space: nowrap;
  }

  .journalit-display-value {
    font-variant-numeric: tabular-nums;
  }

  .journalit-display-value--positive {
    color: var(--text-success, var(--color-green));
  }

  .journalit-display-value--negative {
    color: var(--text-error, var(--color-red));
  }

  .journalit-display-value--neutral {
    color: var(--text-muted);
  }

  
  .review-base-container {
    padding: 0 !important;
    margin: 0 !important;
  }

  
  
  .journalit-nav-icon {
    font-size: 14px;
    line-height: 1;
  }

  .journalit-support-actions__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .journalit-support-actions__button-content {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .journalit-support-actions__help {
    margin-top: 8px;
    font-size: 12px;
    color: var(--text-muted);
  }

  .journalit-support-actions__help-content {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .journalit-support-actions__help-icon {
    color: var(--text-faint);
  }
  
  
.journalit-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  padding: 24px;
  text-align: center;
  background-color: var(--background-secondary);
  border-radius: 8px;
  min-height: 160px;
  width: 100%;
  height: 100%; 
  color: var(--text-muted);
  animation: journalit-shared-fade-in-up 0.3s ease-out;
  margin: 0 auto; 
}

.journalit-empty-state-icon {
  margin-bottom: 16px;
  opacity: 0.6;
  color: var(--text-muted);
  display: flex; 
  justify-content: center; 
}

.journalit-empty-state-content {
  width: 100%;
  display: flex; 
  flex-direction: column; 
  align-items: center; 
  justify-content: center; 
}

  .journalit-empty-state-message {
    max-width: 280px;
    font-size: 16px;
    font-weight: 500;
    margin: 0 0 8px 0;
    color: var(--text-normal);
  }

  .journalit-empty-state-submessage {
    max-width: 280px;
    font-size: 13px;
    opacity: 0.8;
    margin: 0 0 16px 0;
    color: var(--text-muted);
  }
  
  .journalit-empty-state .journalit-empty-state-actions button.journalit-empty-state-action-button {
    background: var(--journalit-control-primary-fill);
    color: var(--text-on-accent);
    border: none;
    border-radius: var(--journalit-control-radius);
    padding: 0 11px;
    font-size: var(--font-ui-small);
    font-weight: 500;
    cursor: pointer;
    box-shadow: var(--journalit-control-primary-shadow);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: var(--journalit-control-height);
    line-height: 1;
  }
  
  .journalit-empty-state .journalit-empty-state-actions button.journalit-empty-state-action-button:hover,
  .journalit-empty-state .journalit-empty-state-actions button.journalit-empty-state-action-button:focus-visible {
    background: var(--journalit-control-primary-fill-hover);
    color: var(--text-on-accent);
  }

  .journalit-empty-state-action-icon {
    margin-right: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .journalit-empty-state-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
  }

  .journalit-empty-state-actions--stacked {
    width: min(100%, 280px);
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .journalit-empty-state .journalit-empty-state-actions--stacked button {
    width: 100%;
  }

  .journalit-empty-state button.journalit-empty-state-secondary-action-button {
    min-width: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  
  @keyframes journalit-shared-fade-in-up {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  
  .journalit-chart-container .journalit-empty-state {
    background-color: transparent;
    border: 1px dashed var(--background-modifier-border);
  }

  
  .journalit-table-container .journalit-empty-state {
    min-height: 120px;
    padding: 16px;
  }

  
  @media (max-width: 768px) {
    .journalit-empty-state {
      padding: 16px;
      min-height: 140px;
    }
    
    .journalit-empty-state-icon {
      margin-bottom: 12px;
    }
    
    .journalit-empty-state-message {
      font-size: 14px;
    }
  }

  
  .review-button-container {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
  }

  .review-button {
    min-width: 140px;
  }

  
  .trade-note-review-section {
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid var(--background-modifier-border);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  
  .trade-note-review-section .review-button-container {
    margin-top: 0;
  }

  
  .journalit-loading-spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 16px;
  }
  
  
  .journalit-loading-spinner .journalit-spinner-icon::before,
  .journalit-loading-spinner .journalit-spinner-icon::after {
    display: none !important;
  }

  .journalit-loading-spinner.small {
    padding: 8px;
    gap: 8px;
  }

  .journalit-loading-spinner.large {
    padding: 24px;
    gap: 16px;
  }

  .journalit-loading-spinner .journalit-spinner-icon {
    border: 2px solid var(--background-modifier-border);
    border-top-color: var(--interactive-accent);
    border-radius: 50%;
    animation: journalit-spin 0.6s linear infinite;
    flex-shrink: 0;
    
    min-width: var(--spinner-size, 24px);
    min-height: var(--spinner-size, 24px);
    max-width: var(--spinner-size, 24px);
    max-height: var(--spinner-size, 24px);
  }

  .journalit-loading-spinner .loading-message {
    color: var(--text-muted);
    font-size: 14px;
  }

  .journalit-loading-spinner.small .loading-message {
    font-size: 12px;
  }

  .journalit-loading-spinner.large .loading-message {
    font-size: 16px;
  }

  
  .journalit-loading-fullscreen {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    min-height: 200px;
  }

  
  .journalit-loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.02);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 10;
  }

  .journalit-loading-overlay-content {
    padding: 8px 16px;
    background-color: var(--background-primary);
    border-radius: 6px;
    box-shadow: var(--shadow-s);
  }

  
  @keyframes journalit-spin {
    to { transform: rotate(360deg); }
  }

  
  .journalit-u-flex {
    display: flex;
  }

  .journalit-u-flex-row {
    display: flex;
    flex-direction: row;
  }

  .journalit-u-flex-col {
    display: flex;
    flex-direction: column;
  }

  .journalit-u-flex-1 {
    flex: 1;
  }

  .journalit-u-items-center {
    align-items: center;
  }

  .journalit-u-items-stretch {
    align-items: stretch;
  }

  .journalit-u-gap-8 {
    gap: 8px;
  }

  .journalit-u-w-full {
    width: 100%;
  }

  .journalit-u-h-full {
    height: 100%;
  }

  .journalit-u-max-h-full {
    max-height: 100%;
  }

  .journalit-u-overflow-visible {
    overflow: visible;
  }

  .journalit-u-text-center {
    text-align: center;
  }

  .journalit-u-text-muted {
    color: var(--text-muted);
  }

  .journalit-u-text-faint {
    color: var(--text-faint);
  }

  .journalit-u-text-normal {
    color: var(--text-normal);
  }

  .journalit-u-text-success {
    color: var(--text-success);
  }

  .journalit-u-text-error {
    color: var(--text-error);
  }

  .journalit-u-text-warning {
    color: var(--text-warning);
  }

  .journalit-u-text-accent {
    color: var(--text-accent);
  }

  .journalit-u-border {
    border: 1px solid var(--background-modifier-border);
  }

  .journalit-u-mt-4 {
    margin-top: 4px;
  }

  .journalit-u-mt-8 {
    margin-top: 8px;
  }

  .journalit-u-mt-12 {
    margin-top: 12px;
  }

  .journalit-u-mt-16 {
    margin-top: 16px;
  }

  .journalit-u-mb-4 {
    margin-bottom: 4px;
  }

  .journalit-u-mb-8 {
    margin-bottom: 8px;
  }

  .journalit-u-mb-12 {
    margin-bottom: 12px;
  }

  .journalit-u-p-2 {
    padding: 2px;
  }

  .journalit-u-p-4 {
    padding: 4px;
  }

  .journalit-u-p-6 {
    padding: 6px;
  }

  .journalit-u-p-8 {
    padding: 8px;
  }

  .journalit-u-p-10 {
    padding: 10px;
  }

  .journalit-u-p-12 {
    padding: 12px;
  }

  .journalit-u-p-14 {
    padding: 14px;
  }

  .journalit-u-p-15 {
    padding: 15px;
  }

  .journalit-u-p-16 {
    padding: 16px;
  }

  .journalit-u-p-20 {
    padding: 20px;
  }

  
  .journalit-fast-datetime {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
  }

  .journalit-fast-datetime__label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-normal);
    margin-bottom: 2px;
  }

  .journalit-fast-datetime__required {
    color: var(--text-error);
    margin-left: 2px;
  }

  .journalit-fast-datetime__container {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: nowrap;
    gap: 4px;
    padding: 6px 10px;
    border: 1px solid var(--background-modifier-border);
    border-radius: 6px;
    background: var(--background-primary);
    width: 100%;
    box-sizing: border-box;
    position: static;
  }

  .journalit-fast-datetime__container[data-date-only="true"] {
    justify-content: flex-start;
    position: relative;
  }

  .journalit-fast-datetime__container[data-has-error="true"] {
    border-color: var(--text-error);
  }

  .journalit-fast-datetime__date-group,
  .journalit-fast-datetime__time-group {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 0 0 auto;
  }

  .journalit-fast-datetime__segment {
    width: 42px;
    min-width: 42px;
    max-width: 42px;
    height: var(--journalit-control-height);
    padding: 0 4px;
    text-align: center;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-field-fill);
    box-shadow: var(--journalit-control-field-ring);
    color: var(--text-normal);
    font-size: var(--font-ui-small);
    box-sizing: border-box;
    flex-shrink: 0;
    flex-grow: 0;
  }

  input.journalit-fast-datetime__segment:focus {
    outline: 1px solid var(--journalit-control-focus);
    outline-offset: -1px;
    box-shadow: none;
  }

  .journalit-fast-datetime .journalit-fast-datetime__container .journalit-fast-datetime__date-group .journalit-fast-datetime__segment[data-year-extended="true"] {
    width: var(--journalit-year-segment-width, 56px);
    min-width: var(--journalit-year-segment-width, 56px);
    max-width: var(--journalit-year-segment-width, 56px);
  }

  @media (max-width: 640px) {
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      gap: 4px;
      padding: 4px;
      --journalit-year-segment-width: 44px;
    }
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] .journalit-fast-datetime__segment:not([data-year-extended="true"]) {
      width: 28px;
      min-width: 28px;
      max-width: 28px;
    }
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] .journalit-fast-datetime__segment {
      padding-right: 2px;
      padding-left: 2px;
      font-size: 12px;
    }
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] .journalit-fast-datetime__date-group,
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] .journalit-fast-datetime__time-group {
      gap: 2px;
    }
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"]  .journalit-fast-datetime__ampm-button {
    margin-left: 4px;
    box-sizing: border-box;
    height: var(--journalit-control-height);
    padding: 0 8px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-secondary-fill);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-normal);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    min-width: 36px;
    flex-shrink: 0;
  }
    .journalit-fast-datetime .journalit-fast-datetime__container[data-timestamp="true"] .journalit-fast-datetime__calendar-button {
      width: 24px;
      min-width: 24px;
      margin-left: 0;
      padding: 2px;
    }
  }

  .journalit-fast-datetime__separator {
    color: var(--text-muted);
    padding: 0 1px;
    user-select: none;
    flex: 0 0 auto;
  }

  .journalit-fast-datetime__separator--spacer {
    padding: 0 8px;
  }

  .journalit-fast-datetime__ampm-button {
    margin-left: 4px;
    height: var(--journalit-control-height);
    padding: 0 8px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-secondary-fill);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-normal);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    min-width: 36px;
    flex-shrink: 0;
  }

  .journalit-fast-datetime__ampm-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .journalit-fast-datetime__calendar-button {
    padding: 4px;
    background: none;
    border: none;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    flex: 0 0 auto;
  }

  .journalit-fast-datetime__calendar-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .journalit-fast-datetime__container[data-date-only="true"] .journalit-fast-datetime__calendar-button {
    position: static;
    margin-left: 8px;
  }

  .journalit-fast-datetime__container[data-date-only="false"] .journalit-fast-datetime__calendar-button {
    margin-left: auto;
  }

  .journalit-account-date-input .journalit-fast-datetime__container[data-date-only="true"] {
    justify-content: center;
  }

  .journalit-fast-datetime__error {
    color: var(--text-error);
    font-size: 12px;
  }

  
  .lazy-image-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 100%;
  }

  .lazy-image-error {
    width: 100%;
    height: 100%;
  }

  
  
  .jl-checkbox-wrapper {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    user-select: none;
  }

  .jl-checkbox-wrapper[data-disabled="false"] {
    cursor: pointer;
    opacity: 1;
  }

  .jl-checkbox-wrapper[data-disabled="true"] {
    cursor: not-allowed;
    opacity: 0.6;
  }

  
  
  .jl-checkbox-wrapper .jl-checkbox-input.jl-checkbox-input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
    margin: 0;
    padding: 0;
  }

  .jl-checkbox-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-normal);
  }

  .jl-checkbox-wrapper[data-disabled="true"] .jl-checkbox-label {
    color: var(--text-muted);
  }

  .jl-checkbox-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: 0;
    border-radius: var(--journalit-radius-sm);
    background: var(--journalit-control-field-fill);
    box-shadow: var(--journalit-control-field-ring);
    transition: background-color 0.2s ease;
    flex-shrink: 0;
  }

  .jl-checkbox-box[data-checked="true"] {
    background: var(--interactive-accent);
    box-shadow: none;
    color: var(--text-on-accent);
  }

  .jl-checkbox-input:focus-visible + .jl-checkbox-label .jl-checkbox-box {
    outline: 2px solid var(--journalit-control-focus);
    outline-offset: 1px;
  }

  .jl-checkbox-check {
    --icon-size: 10px;
    color: var(--text-on-accent);
    display: block;
    pointer-events: none;
  }

  .jl-checkbox-text {
    display: inline-flex;
    flex-direction: column;
    gap: 2px;
    font-size: 13px;
    font-weight: 500;
    color: inherit;
  }

  .journalit-toolbar-icon-button {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    gap: 4px !important;
    height: 28px !important;
    padding: 5px 10px !important;
    border: 1px solid var(--background-modifier-border) !important;
    border-radius: 4px !important;
    background-color: var(--background-primary) !important;
    color: var(--text-normal) !important;
    font-size: 12px !important;
    font-weight: 500 !important;
    line-height: 1 !important;
    white-space: nowrap !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .journalit-toolbar-icon-button:hover:not(:disabled) {
    background-color: var(--background-modifier-hover) !important;
    border-color: var(--interactive-accent) !important;
  }

  .journalit-toolbar-icon-button:disabled {
    opacity: 0.6 !important;
    cursor: not-allowed !important;
  }

  
  button.journalit-native-button.tooltip-trigger {
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    color: inherit;
    font: inherit;
    text-align: inherit;
  }

  .tooltip-trigger--block {
    display: block;
    width: 100%;
  }

  .tooltip-trigger--inline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  
  .journalit-tooltip {
    position: fixed;
    top: var(--journalit-tooltip-top, -9999px);
    left: var(--journalit-tooltip-left, -9999px);
    z-index: 9999;
    opacity: 0;
    transition: opacity 150ms ease-in-out;
    pointer-events: none;

    background: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--journalit-control-radius);
    padding: 5px 8px;
    box-shadow: var(--shadow-s);
    max-width: 250px;
    font-size: var(--font-ui-smaller);
    font-weight: 500;
    line-height: 1.35;
    color: var(--text-normal);
  }


  .journalit-explanation {
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 230px;
  }

  .journalit-explanation > strong {
    color: var(--text-normal);
    font-size: 12px;
    font-weight: 650;
  }

  .journalit-explanation > p {
    margin: 0;
    color: var(--text-muted);
    font-size: 12px;
    line-height: 1.45;
  }

  .journalit-explanation-formula {
    padding: 7px 8px;
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
    border-radius: 5px;
    color: var(--text-normal);
    font-size: 11px;
    line-height: 1.4;
  }

  .journalit-explanation-calculations {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: var(--text-muted);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    line-height: 1.4;
  }


  .journalit-help-tooltip {
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 230px;
  }

  .journalit-help-tooltip > strong {
    color: var(--text-normal);
    font-size: 12px;
    font-weight: 650;
  }

  .journalit-help-tooltip > p {
    margin: 0;
    color: var(--text-muted);
    font-size: 12px;
    line-height: 1.45;
  }

  .journalit-help-tooltip > .journalit-help-tooltip__example {
    color: var(--text-muted);
    font-size: 11px;
    margin-top: 4px;
  }

  
  .journalit-r-unavailable-note {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid var(--background-modifier-border);
  }

  
  .journalit-segmented-progress {
    display: flex;
    gap: 4px;
    width: 100%;
    height: var(--journalit-segmented-progress-height, 6px);
  }

  .journalit-segmented-progress__segment {
    flex: 1 1 0;
    height: 100%;
    border-radius: 2px;
    background: var(--background-modifier-border);
  }

  .journalit-segmented-progress.is-neutral
    .journalit-segmented-progress__segment.is-met,
  .journalit-segmented-progress.is-attention
    .journalit-segmented-progress__segment.is-met {
    background: var(--interactive-accent);
    color: var(--text-on-accent);
  }

  .journalit-segmented-progress.is-positive
    .journalit-segmented-progress__segment.is-met {
    background: var(--text-success);
  }

  .journalit-segmented-progress.is-warning
    .journalit-segmented-progress__segment.is-met {
    background: var(--text-warning);
  }

  .journalit-segmented-progress.is-negative
    .journalit-segmented-progress__segment.is-met {
    background: var(--text-error);
  }

  .journalit-segmented-progress .journalit-segmented-progress__segment.is-current,
  .journalit-segmented-progress
    .journalit-segmented-progress__segment.is-current.is-met {
    background: var(--text-normal);
  }

  .journalit-tooltip--visible {
    opacity: 1;
  }

  
  .journalit-skeleton-text-multi {
    display: flex;
    flex-direction: column;
    gap: var(--journalit-skeleton-text-gap, 8px);
    width: var(--journalit-skeleton-text-width, 100%);
  }

  
  .metric-card-skeleton {
    flex: 1 1 180px;
    min-width: 180px;
    max-width: 300px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .metric-card-skeleton-label {
    margin-bottom: 6px;
  }

  
  .journalit-segmented-control {
    display: inline-flex;
    align-items: center;
    gap: var(--journalit-seg-gap, 0);
    box-sizing: border-box;
    min-height: var(--journalit-control-height);
    padding: var(--journalit-seg-container-padding, 2px);
    background: var(--journalit-control-strip);
    border-radius: var(--journalit-seg-radius, var(--journalit-control-radius));
    width: auto;
    max-width: 100%;
    position: relative;
  }

  
  .journalit-segmented-control .journalit-segmented-control-thumb {
    position: absolute;
    top: var(--journalit-seg-container-padding, 2px);
    bottom: var(--journalit-seg-container-padding, 2px);
    left: 0;
    width: var(--journalit-seg-thumb-width, 0);
    transform: translateX(var(--journalit-seg-thumb-left, 0));
    border-radius: var(--journalit-control-inner-radius);
    background: var(--journalit-control-selected-fill);
    box-shadow: var(--journalit-control-selected-shadow);
    pointer-events: none;
    transition:
      transform 180ms var(--journalit-control-curve),
      width 180ms var(--journalit-control-curve);
  }

  @media (prefers-reduced-motion: reduce) {
    .journalit-segmented-control .journalit-segmented-control-thumb {
      transition: none;
    }
  }

  .journalit-segmented-control[data-full-width="true"] {
    width: 100%;
  }

  
  .journalit-segmented-control .segmented-control-option {
    flex: none;
    box-sizing: border-box;
    height: 24px;
    min-height: 24px;
    padding: var(--journalit-seg-option-padding, 0 10px);
    font-size: var(--journalit-seg-option-font-size, var(--font-ui-small));
    font-weight: 500;
    border: none;
    border-radius: var(--journalit-control-inner-radius);
    cursor: pointer;
    
    transition: color 180ms var(--journalit-control-curve);
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    background-color: transparent;
    color: var(--text-muted);
    box-shadow: none;
  }

  .journalit-segmented-control[data-full-width="true"] .segmented-control-option {
    flex: 1;
  }

  .journalit-segmented-control .segmented-control-option.has-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--journalit-space-1);
  }

  .journalit-segmented-control .segmented-control-option:not(.is-active):hover {
    background: transparent;
    background-color: transparent;
    color: var(--text-normal);
    box-shadow: none;
  }

  
  .journalit-segmented-control .segmented-control-option {
    position: relative;
    z-index: 1;
  }

  .journalit-segmented-control .segmented-control-option.is-active {
    background: transparent;
    background-color: transparent;
    color: var(--journalit-control-selected-text);
    box-shadow: none;
  }

  .journalit-segmented-control .segmented-control-option:focus-visible {
    outline: 2px solid var(--journalit-control-focus);
    outline-offset: 1px;
  }

  .journalit-segmented-control .segmented-control-option:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  
  .journalit-segmented-control .segmented-control-option.is-active:disabled {
    opacity: 1;
  }

  
  .journalit-select[data-has-value="false"] {
    color: var(--text-muted);
    opacity: 0.7;
  }

  .journalit-select[data-has-value="true"] {
    color: var(--text-normal);
    opacity: 1;
  }

  .jl-checkbox-description {
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
    font-weight: 400;
  }

  
  input.journalit-slider {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    min-width: 80px;
    height: 16px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  input.journalit-slider::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: var(--radius-s);
    background: linear-gradient(
      to right,
      var(--interactive-accent) 0 var(--journalit-slider-fill, 0%),
      var(--journalit-control-field-fill-hover) var(--journalit-slider-fill, 0%) 100%
    );
  }

  input.journalit-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 14px;
    height: 14px;
    margin-top: -5px;
    border: 0;
    border-radius: 50%;
    background: var(--interactive-accent);
    color: var(--text-on-accent);
    box-shadow: 0 0 0 2px var(--background-primary);
    transition: transform 85ms ease-out;
  }

  input.journalit-slider:not(:disabled)::-webkit-slider-thumb:hover {
    transform: scale(1.15);
    background: var(--interactive-accent);
    color: var(--text-on-accent);
    box-shadow: 0 0 0 2px var(--background-primary);
  }

  input.journalit-slider:focus {
    outline: none;
    box-shadow: none;
  }

  input.journalit-slider:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 2px var(--background-primary), 0 0 0 4px var(--journalit-control-focus);
  }

  input.journalit-slider:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  
  .journalit-radio-group {
    display: flex;
    flex-direction: column;
    gap: var(--journalit-space-2);
  }

  .journalit-radio-group__option {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--journalit-space-2);
  }

  .journalit-radio-group .journalit-radio-group__input.journalit-radio-group__input {
    position: absolute;
    top: 0;
    left: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    padding: 0;
    opacity: 0;
  }

  .journalit-radio-group__choice {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    cursor: pointer;
    color: var(--text-normal);
    font-size: var(--font-ui-small);
  }

  .journalit-radio-group__option[data-disabled='true'] .journalit-radio-group__choice {
    cursor: not-allowed;
    color: var(--text-faint);
  }

  .journalit-radio-group__radio {
    position: relative;
    flex: 0 0 16px;
    box-sizing: border-box;
    width: 16px;
    height: 16px;
    margin-top: 1px;
    border-radius: 50%;
    background: var(--journalit-control-field-fill);
    box-shadow: var(--journalit-control-field-ring);
  }

  .journalit-radio-group__option[data-selected='true'] .journalit-radio-group__radio {
    background: var(--interactive-accent);
    color: var(--text-on-accent);
    box-shadow: none;
  }

  .journalit-radio-group__option[data-selected='true'] .journalit-radio-group__radio::after {
    content: '';
    position: absolute;
    inset: 5px;
    border-radius: 50%;
    background: var(--text-on-accent);
  }

  .journalit-radio-group__input:focus-visible + .journalit-radio-group__choice .journalit-radio-group__radio {
    outline: 2px solid var(--journalit-control-focus);
    outline-offset: 1px;
  }

  .journalit-radio-group__option[data-disabled='false'] .journalit-radio-group__choice:hover .journalit-radio-group__radio {
    background: var(--journalit-control-field-fill-hover);
  }

  .journalit-radio-group__option[data-selected='true'][data-disabled='false'] .journalit-radio-group__choice:hover .journalit-radio-group__radio {
    background: var(--interactive-accent-hover);
    color: var(--text-on-accent);
  }

  .journalit-radio-group__option[data-disabled='true'] .journalit-radio-group__radio {
    opacity: 0.5;
  }

  .journalit-radio-group__text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .journalit-radio-group__label {
    font-weight: 500;
  }

  .journalit-radio-group__description {
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
  }

  .journalit-radio-group__content {
    padding-left: 24px;
  }
`;
