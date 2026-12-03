

export const BUTTON_STYLES = `
  button.journalit-button,
  button.journalit-icon-button {
    -webkit-appearance: none;
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--journalit-control-gap);
    width: auto;
    height: auto;
    min-height: 0;
    border: 0;
    border-radius: var(--journalit-control-radius);
    box-shadow: none;
    font-family: inherit;
    font-weight: var(--journalit-control-font-weight);
    line-height: var(--journalit-control-line-height);
    text-decoration: none;
    user-select: none;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background var(--journalit-motion-fast) var(--journalit-easing-standard),
      box-shadow var(--journalit-motion-fast) var(--journalit-easing-standard),
      color var(--journalit-motion-fast) var(--journalit-easing-standard),
      opacity var(--journalit-motion-fast) var(--journalit-easing-standard);
  }

  button.journalit-button {
    box-sizing: border-box;
    height: var(--journalit-control-height);
    min-height: var(--journalit-control-height);
    padding: 0 var(--journalit-control-padding-inline);
    background: var(--journalit-control-secondary-fill);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-normal);
    font-size: var(--font-ui-small);
  }

  
  button.journalit-button .journalit-button__icon {
    --icon-size: var(--journalit-control-icon-size);
    display: inline-flex;
    flex: none;
  }

  
  button.journalit-button:focus-visible,
  button.journalit-icon-button:focus-visible {
    outline: var(--journalit-control-focus-width) solid var(--journalit-control-focus);
    outline-offset: var(--journalit-control-focus-offset);
  }

  
  button .journalit-button__label:not(#journalit-button-label) {
    color: inherit;
  }

  
  @supports (text-box: trim-both cap alphabetic) {
    button .journalit-button__label {
      display: block;
      padding-block: calc((1lh - 1cap) / 2);
      text-box: trim-both cap alphabetic;
    }
  }

  button.journalit-button:hover:not(:disabled) {
    background: var(--journalit-control-secondary-fill-hover);
    color: var(--text-normal);
  }

  button.journalit-button--primary {
    background: var(--journalit-control-primary-fill);
    box-shadow: var(--journalit-control-primary-shadow);
    color: var(--text-on-accent);
  }

  button.journalit-button--primary:hover:not(:disabled) {
    background: var(--journalit-control-primary-fill-hover);
    color: var(--text-on-accent);
  }

  
  button.journalit-button--danger {
    color: var(--journalit-control-danger-text);
  }

  button.journalit-button--danger:hover:not(:disabled) {
    color: var(--journalit-control-danger-text);
  }

  button.journalit-button--plain {
    background: transparent;
    box-shadow: none;
    color: var(--text-muted);
  }

  button.journalit-button--plain:hover:not(:disabled) {
    background: var(--journalit-control-overlay-hover);
    color: var(--text-normal);
  }

  button.journalit-button--small {
    padding: 0 var(--journalit-control-padding-inline-small);
  }

  button.journalit-button--large {
    height: var(--journalit-control-height-large);
    min-height: var(--journalit-control-height-large);
    padding: 0 var(--journalit-control-padding-inline-large);
  }

  button.journalit-button--wrap-label {
    justify-content: flex-start;
    height: auto;
    min-width: 0;
    max-width: 100%;
    padding-block: var(--size-2-1);
    text-align: start;
    white-space: normal;
  }

  button.journalit-button--wrap-label .journalit-button__label {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  button.journalit-button--icon-only {
    width: var(--journalit-control-height);
    min-width: var(--journalit-control-height);
    padding: 0;
  }

  button.journalit-button--icon-only.journalit-button--large {
    width: var(--journalit-control-height-large);
    min-width: var(--journalit-control-height-large);
  }

  button.journalit-button--full-width {
    width: 100%;
  }

  button.journalit-button--loading,
  button.journalit-button:disabled,
  button.journalit-icon-button:disabled {
    opacity: var(--journalit-control-disabled-opacity);
    cursor: not-allowed;
  }

  button.journalit-icon-button {
    min-width: var(--journalit-control-height);
    min-height: var(--journalit-control-height);
    padding: var(--journalit-control-icon-padding);
    background-color: transparent;
    color: var(--text-muted);
  }

  button.journalit-icon-button:hover:not(:disabled) {
    background-color: var(--journalit-control-overlay-hover);
    color: var(--text-normal);
  }

  button.journalit-toolbar-icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    gap: var(--journalit-control-gap-compact);
    box-sizing: border-box;
    width: auto;
    height: var(--journalit-control-height);
    min-width: var(--journalit-control-height-compact);
    min-height: var(--journalit-control-height-compact);
    padding: 0 var(--journalit-control-padding-inline-toolbar);
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-secondary-fill);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-normal);
    font-size: var(--font-ui-smaller);
    font-weight: var(--journalit-control-font-weight);
    line-height: 1;
    white-space: nowrap;
  }

  button.journalit-toolbar-icon-button:hover:not(:disabled) {
    background: var(--journalit-control-secondary-fill-hover);
    color: var(--text-normal);
  }

  button.journalit-button.journalit-button--link {
    display: inline;
    height: auto;
    min-height: 0;
    padding: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: var(--text-accent);
    font-size: inherit;
    line-height: inherit;
    vertical-align: baseline;
  }

  button.journalit-button.journalit-button--link:hover:not(:disabled) {
    background: transparent;
    color: var(--text-accent-hover);
    text-decoration: underline;
  }

  button.journalit-button.journalit-button--link .journalit-button__label {
    display: inline;
    padding-block: 0;
    text-box: normal;
  }

  button.journalit-chip,
  span.journalit-chip {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--size-4-1);
    --journalit-chip-height: 22px;
    width: auto;
    height: var(--journalit-chip-height);
    min-height: 0;
    margin: 0;
    padding: 0 var(--size-4-2);
    border: 0;
    border-radius: var(--journalit-radius-sm);
    background: transparent;
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-muted);
    font-family: inherit;
    font-size: var(--font-ui-smaller);
    font-weight: var(--journalit-control-font-weight);
    line-height: 1;
    white-space: nowrap;
  }

  button.journalit-chip {
    cursor: pointer;
    transition:
      background var(--journalit-motion-fast) var(--journalit-easing-standard),
      color var(--journalit-motion-fast) var(--journalit-easing-standard);
  }

  button.journalit-chip:hover:not(:disabled) {
    background: var(--journalit-control-overlay-hover);
    color: var(--text-normal);
  }

  button.journalit-chip[aria-pressed='true'] {
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--interactive-accent);
    color: var(--text-normal);
  }

  button.journalit-chip:focus-visible {
    outline: var(--journalit-control-focus-width) solid
      var(--journalit-control-focus);
    outline-offset: var(--journalit-control-focus-offset);
  }

  span.journalit-chip--static {
    background: var(--journalit-control-secondary-fill);
    color: var(--text-normal);
  }

  .journalit-chip__lead {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --journalit-chip-lead-size: 14px;
    min-width: var(--journalit-chip-lead-size);
    height: var(--journalit-chip-lead-size);
    border-radius: calc(var(--journalit-chip-lead-size) / 2);
    background: var(--background-modifier-hover);
    color: var(--text-muted);
    font-size: calc(var(--journalit-font-size-caption) * 0.85);
  }
`;
