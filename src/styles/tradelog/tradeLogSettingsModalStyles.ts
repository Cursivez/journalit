export const TRADELOG_SETTINGS_MODAL_STYLES = `
  .tradelog-settings-drawer .journalit-drawer-body {
    padding-top: 0;
  }

  .tradelog-settings-modal-body {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }

  .tradelog-settings-drawer .journalit-visibility-editor {
    flex: 1 1 auto;
    min-height: 0;
  }

  
  .tradelog-settings-display-mode {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
    border-radius: 6px;
    margin-top: 16px;
    flex: 0 0 auto;
  }

  .display-mode-label {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .display-mode-title {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-normal);
  }

  .display-mode-description {
    font-size: 12px;
    color: var(--text-muted);
  }

  
  .tradelog-settings-drawer .journalit-tab-nav {
    display: flex;
    flex: 0 0 auto;
    border-bottom: 1px solid var(--background-modifier-border);
    margin-bottom: 16px;
    justify-content: center;
    width: 100%;
    padding-top: 10px;
    padding-bottom: 0;
  }

  .tradelog-settings-drawer .journalit-tab-wrapper {
    display: flex;
    justify-content: center;
    flex: 1;
  }

  .tradelog-settings-drawer .journalit-tab-button {
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 10px 20px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    color: var(--text-muted);
    transition: all 0.2s ease;
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .tradelog-settings-drawer .journalit-tab-button:hover {
    color: var(--text-normal);
    background-color: var(--background-modifier-hover);
  }

  .tradelog-settings-drawer .journalit-tab-button.journalit-tab-active {
    color: var(--text-normal);
    font-weight: 600;
    border-bottom-color: var(--text-accent);
  }

  .tradelog-settings-drawer .journalit-tab-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: var(--background-modifier-border);
    color: var(--text-muted);
    border-radius: var(--journalit-radius-sm);
    font-size: 11px;
    font-weight: 600;
    padding: 2px 6px;
    min-width: 20px;
  }

  .tradelog-settings-drawer .journalit-tab-button.journalit-tab-active .journalit-tab-count {
    background-color: var(--interactive-accent);
    color: var(--text-on-accent);
  }

  

  .panel-description {
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 8px;
    text-align: center;
  }

  

  .category-header {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 8px 12px;
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
    border-radius: 6px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-normal);
    transition: background-color 0.15s ease;
  }

  .category-header:hover {
    background: var(--background-modifier-hover);
  }

  .category-header svg {
    color: var(--text-muted);
    flex-shrink: 0;
  }

  .category-label {
    flex: 1;
    text-align: left;
  }

  
  .tradelog-settings-modal-buttons {
    display: flex;
    flex: 1 1 auto;
    gap: 8px;
    justify-content: flex-end;
  }

  .tradelog-settings-modal-buttons .reset-button {
    margin-right: auto;
  }
`;
