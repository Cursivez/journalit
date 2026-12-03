export const INSTALLED_UPDATE_POPUP_STYLES = `
.journalit-update-popup-host {
  position: fixed;
  inset: 0;
  z-index: var(--layer-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  pointer-events: none;
}


body.is-frameless > .journalit-update-popup-host {
  -webkit-app-region: initial;
}

body.is-frameless .journalit-update-popup {
  -webkit-app-region: no-drag;
}

.journalit-update-popup {
  position: relative;
  box-sizing: border-box;
  width: 420px;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--background-primary);
  color: var(--text-normal);
  border: 1px solid var(--background-modifier-border-hover);
  border-radius: 12px;
  box-shadow: var(--shadow-l);
  font-family: var(--font-interface);
  overflow: hidden;
  pointer-events: auto;
}


.journalit-update-popup button.journalit-icon-button.journalit-update-popup__close {
  position: absolute;
  top: 12px;
  inset-inline-end: 12px;
  z-index: 1;
  width: 26px;
  height: 26px;
  padding: 0;
  background: var(--background-secondary);
  color: var(--text-muted);
}

.journalit-update-popup button.journalit-icon-button.journalit-update-popup__close:hover {
  color: var(--text-normal);
  background: var(--background-modifier-hover);
}

.journalit-update-popup__scroll {
  min-height: 0;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.journalit-update-popup .journalit-update-popup__media {
  display: block;
  width: 100%;
  height: auto;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  overflow: hidden;
  cursor: zoom-in;
}

.journalit-update-popup .journalit-update-popup__media[hidden] {
  display: none;
}

.journalit-update-popup__media img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: min(260px, 35vh);
  margin: 0 auto;
}

.journalit-update-popup__content {
  padding: 20px;
}

.journalit-update-popup__eyebrow {
  padding-inline-end: 22px;
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.5;
}

.journalit-update-popup__title {
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.journalit-update-popup__description {
  margin: 14px 0 0;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.journalit-update-popup__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 16px;
  border-top: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
}

.journalit-update-popup button:focus-visible {
  outline: 2px solid var(--interactive-accent);
  outline-offset: 2px;
}
`;
