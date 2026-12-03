export const DRAWER_STYLES = `
  .journalit-drawer-overlay {
    position: fixed;
    inset: 0;
    z-index: var(--layer-modal);
    display: flex;
    justify-content: flex-end;
    background-color: rgba(0, 0, 0, 0.28);
    animation: journalit-drawer-fade-in 160ms ease-out;
  }
  .journalit-drawer-overlay--clear {
    background-color: transparent;
  }
  .journalit-drawer-panel {
    box-sizing: border-box;
    width: min(640px, calc(100vw - 48px));
    height: 100%;
    min-width: 0;
  }
  .journalit-drawer-panel.journalit-drawer-panel--narrow {
    width: min(440px, calc(100vw - 48px));
  }
  .journalit-drawer-inner {
    --journalit-drawer-pad-x: 20px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: var(--background-primary);
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    border-left: 1px solid var(--background-modifier-border);
    box-shadow: var(--shadow-l);
    animation: journalit-drawer-slide-in 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  @keyframes journalit-drawer-slide-in {
    from { transform: translateX(32px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes journalit-drawer-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes journalit-drawer-slide-out {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(32px); opacity: 0; }
  }
  @keyframes journalit-drawer-fade-out {
    from { opacity: 1; }
    to { opacity: 0; }
  }
  .journalit-drawer-overlay.is-closing {
    pointer-events: none;
    animation: journalit-drawer-fade-out 160ms ease-in forwards;
  }
  .journalit-drawer-overlay.is-closing .journalit-drawer-inner {
    animation: journalit-drawer-slide-out 160ms ease-in forwards;
  }
  .journalit-drawer-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    scrollbar-gutter: stable;
    overscroll-behavior: contain;
    padding: 4px var(--journalit-drawer-pad-x) 20px;
  }
  .journalit-drawer-body.journalit-drawer-body--nested-scroll {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    scrollbar-gutter: auto;
  }
  body.styled-scrollbars .journalit-drawer-body:not(.journalit-drawer-body--nested-scroll),
  body.styled-scrollbars .journalit-drawer-scroller {
    padding-right: max(0px, calc(var(--journalit-drawer-pad-x) - var(--scrollbar-width)));
  }
  body.styled-scrollbars .journalit-drawer-body .journalit-drawer-scroller {
    margin-right: calc(-1 * var(--journalit-drawer-pad-x));
  }
  .journalit-drawer-body
    .setting-item:not(.setting-item-heading):where(:not(.setting-group *)) {
    padding: var(--size-4-4) 0;
    border-top: var(--border-width) solid var(--background-modifier-border);
    background-color: transparent;
    border-radius: 0;
    margin-bottom: 0;
  }
  .journalit-drawer-body
    .setting-item:not(.setting-item-heading):where(:not(.setting-group *)):first-child {
    border-top: none;
    padding-top: 0;
  }
  .journalit-drawer-body
    .setting-item:not(.setting-item-heading):where(:not(.setting-group *)):last-child {
    padding-bottom: 0;
  }
  .journalit-drawer-footer {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 20px;
    border-top: 1px solid var(--background-modifier-border);
    background-color: var(--background-primary);
  }
  .journalit-drawer-footer:empty {
    display: none;
  }
  .journalit-drawer-footer > .journalit-modal-actions {
    flex: 1 1 auto;
    margin: 0;
  }
  .journalit-drawer-header {
    display: flex;
    flex-shrink: 0;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 20px 12px;
  }
  .journalit-drawer-heading { min-width: 0; }
  .journalit-drawer-panel .journalit-drawer-title {
    margin: 0 0 4px;
    font-size: var(--font-ui-large);
    font-weight: 600;
    line-height: 1.3;
    color: var(--text-normal);
  }
  .journalit-drawer-panel .journalit-drawer-subtitle {
    margin: 0;
    font-size: var(--font-ui-small);
    line-height: 1.45;
    color: var(--text-muted);
  }
  .journalit-drawer-panel .journalit-drawer-close {
    flex: 0 0 auto;
    color: var(--text-muted);
  }
  @keyframes journalit-drawer-sheet-in {
    from { transform: translateY(24px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes journalit-drawer-sheet-out {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(24px); opacity: 0; }
  }
  @media (max-width: 600px) {
    .journalit-drawer-panel,
    .journalit-drawer-panel.journalit-drawer-panel--narrow { width: 100vw; }
    .journalit-drawer-inner {
      --journalit-drawer-pad-x: 16px;
      border-left: none;
      animation-name: journalit-drawer-sheet-in;
    }
    .journalit-drawer-overlay.is-closing .journalit-drawer-inner {
      animation-name: journalit-drawer-sheet-out;
    }
    .journalit-drawer-header { padding: 16px 16px 8px; }
    .journalit-drawer-body { padding-bottom: 16px; }
    .journalit-drawer-footer { padding: 12px 16px; }
  }
  body.is-phone .journalit-drawer-panel,
  body.is-phone .journalit-drawer-panel.journalit-drawer-panel--narrow {
    width: 100vw;
  }
  body.is-phone .journalit-drawer-inner {
    border-left: none;
    animation-name: journalit-drawer-sheet-in;
  }
  body.is-phone .journalit-drawer-overlay.is-closing .journalit-drawer-inner {
    animation-name: journalit-drawer-sheet-out;
  }
  @media (prefers-reduced-motion: reduce) {
    .journalit-drawer-overlay,
    .journalit-drawer-inner,
    .journalit-drawer-overlay.is-closing,
    .journalit-drawer-overlay.is-closing .journalit-drawer-inner {
      animation: none;
    }
  }
  @media (max-height: 500px) {
    .journalit-drawer-header { padding: 12px 20px 8px; }
    .journalit-drawer-panel .journalit-drawer-subtitle { display: none; }
  }
`;
