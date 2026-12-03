export const ENTITY_VIEW_STYLES = `
.journalit-entity-view {
  height: 100%;
  overflow: auto;
  scrollbar-gutter: stable;
  padding: 0 16px calc(16px + var(--view-bottom-spacing, 0px));
  background: var(--background-primary);
  color: var(--text-normal);
  container-type: inline-size;
}

.journalit-entity-view__header {
  display: grid;
  grid-template-columns: minmax(32px, 1fr) auto minmax(32px, 1fr);
  gap: 16px;
  align-items: center;
  min-height: 36px;
  margin-bottom: 10px;
  padding: 4px 0 8px;
}

.journalit-entity-view__title {
  margin: 0;
  font-size: var(--journalit-font-size-title);
  line-height: 1.2;
  font-weight: 700;
}

.journalit-entity-view__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}


.journalit-entity-view button.journalit-entity-switcher {
  appearance: none;
  display: inline-flex;
  justify-self: start;
  width: max-content;
  max-width: 100%;
  height: auto;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 2px 8px 2px 4px;
  border: 1px solid transparent;
  border-radius: var(--journalit-radius-md);
  background: transparent;
  background-color: transparent;
  box-shadow: none;
  color: var(--text-normal);
  cursor: pointer;
}

.journalit-entity-view button.journalit-entity-switcher:hover,
.journalit-entity-view button.journalit-entity-switcher:focus-visible {
  background: var(--background-modifier-hover);
  background-color: var(--background-modifier-hover);
  box-shadow: none;
  outline: none;
}

.journalit-entity-switcher__icon {
  color: var(--text-muted);
}

.journalit-entity-switcher__title {
  margin: 0;
  font-size: var(--journalit-font-size-title);
  line-height: 1.2;
  font-weight: 700;
}

.journalit-entity-view__actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
}


.journalit-entity-view__tabs {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  max-width: 100%;
}

.journalit-entity-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--text-muted);
  cursor: pointer;
  line-height: 1;
  opacity: 0.75;
}

.journalit-entity-icon-button:hover:not(:disabled),
.journalit-entity-icon-button:focus-visible:not(:disabled) {
  opacity: 1;
  color: var(--text-normal);
}

.journalit-entity-icon-button:disabled {
  cursor: not-allowed;
  opacity: 0.38;
}

.journalit-entity-create-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--journalit-control-height);
  min-height: var(--journalit-control-height);
  padding: 0 11px 0 8px;
  border: 0;
  border-radius: var(--journalit-control-radius);
  background: var(--journalit-control-primary-fill);
  box-shadow: var(--journalit-control-primary-shadow);
  color: var(--text-on-accent);
  cursor: pointer;
  font-size: var(--font-ui-small);
  font-weight: 500;
  line-height: 1;
}

.journalit-entity-create-button:hover:not(:disabled),
.journalit-entity-create-button:focus-visible:not(:disabled) {
  background: var(--journalit-control-primary-fill-hover);
  box-shadow: var(--journalit-control-primary-shadow);
  color: var(--text-on-accent);
}

.journalit-entity-create-button:disabled {
  cursor: not-allowed;
  opacity: 0.72;
}

.journalit-entity-button:disabled {
  opacity: 0.55;
}

@media (max-width: 560px) {
  .journalit-entity-view__header {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 8px;
      padding-bottom: 10px;
    }

  .journalit-entity-view__actions {
      justify-content: center;
    }
}

@container (max-width: 560px) {
  .journalit-entity-view__header {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 8px;
      padding-bottom: 10px;
    }

  .journalit-entity-view__actions {
      justify-content: center;
    }
}

.journalit-entity-detail-header {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) minmax(0, auto) minmax(120px, 1fr);
  align-items: start;
  gap: 16px;
  min-height: 42px;
  margin-bottom: 12px;
  padding: 4px 0 6px;
}

.journalit-entity-detail-header__back {
  display: flex;
  justify-content: flex-start;
}

.journalit-entity-detail-header__identity {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}

.journalit-entity-detail-header__identity .journalit-entity-view__title {
  min-width: 0;
  max-width: min(620px, 52vw);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--journalit-font-size-title);
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.journalit-entity-detail-header__title-tip {
  min-width: 0;
  max-width: 100%;
}

.journalit-entity-detail-header__identity .journalit-entity-badges {
  justify-content: center;
}

.journalit-entity-detail-header__actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-top: 1px;
}

.journalit-entity-detail-header__action-buttons {
  display: inline-flex;
  gap: 5px;
  align-items: center;
}

.journalit-entity-detail-action-icon {
  width: 30px;
  height: 30px;
  color: var(--text-muted);
  opacity: 1;
}

.journalit-entity-detail-action-icon:hover:not(:disabled),
.journalit-entity-detail-action-icon:focus-visible:not(:disabled) {
  color: var(--text-normal);
}

.journalit-entity-detail-back-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  opacity: 0.92;
}

.journalit-entity-detail-back-button .journalit-obsidian-icon {
  flex: 0 0 auto;
  color: currentColor;
}

.journalit-entity-detail-back-button:hover,
.journalit-entity-detail-back-button:focus-visible {
  opacity: 1;
  text-decoration: none;
}

.journalit-entity-detail-header h2 {
  margin: 0;
  font-size: var(--journalit-font-size-heading);
}

.journalit-entity-muted {
  color: var(--text-muted);
  font-size: var(--font-ui-small);
}

.journalit-entity-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.journalit-entity-badge {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--background-modifier-border);
  border-radius: var(--tag-radius);
  padding: 2px 8px;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
  background: var(--background-primary);
}

.journalit-entity-badge--positive {
  color: var(--text-success);
  border-color: rgba(var(--color-green-rgb, 67, 160, 71), 0.35);
}

.journalit-entity-badge--accent {
  color: var(--text-accent);
  border-color: var(--interactive-accent);
}

.journalit-entity-badge--warning {
  color: var(--text-warning);
}

.journalit-entity-badge--negative {
  color: var(--text-error);
  border-color: rgba(var(--color-red-rgb, 229, 57, 53), 0.35);
}

.journalit-entity-needs-attention {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 10px 16px;
  border-top: 1px solid color-mix(in srgb, var(--background-modifier-border) 72%, transparent);
}

.journalit-entity-needs-attention__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.journalit-entity-needs-attention__header h2 {
  margin: 0;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
  font-weight: 650;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;
}

.journalit-entity-needs-attention__count {
  color: var(--text-faint);
  font-size: var(--journalit-font-size-caption);
  font-weight: 650;
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;
}

.journalit-entity-needs-attention__list {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journalit-entity-needs-attention__item,
.journalit-entity-needs-attention__empty {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  padding: 5px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
}

.journalit-entity-needs-attention__item +
  .journalit-entity-needs-attention__item {
  border-top: 1px solid rgba(var(--mono-rgb-100), 0.06);
}

.journalit-entity-needs-attention__empty {
  align-items: center;
  color: var(--text-muted);
  font-size: var(--font-ui-small);
}

.journalit-entity-needs-attention__empty .journalit-obsidian-icon {
  color: var(--text-success);
}

.journalit-entity-needs-attention__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 16px;
  height: 20px;
  color: var(--text-muted);
}

.journalit-entity-needs-attention__item--warning
  .journalit-entity-needs-attention__icon {
  color: var(--text-warning);
}

.journalit-entity-needs-attention__item--critical
  .journalit-entity-needs-attention__icon {
  color: var(--text-error);
}

.journalit-entity-needs-attention__item--success
  .journalit-entity-needs-attention__icon {
  color: var(--text-success);
}

.journalit-entity-view button.journalit-entity-needs-attention__action {
  appearance: none;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: inherit;
  cursor: pointer;
  text-align: left;
}

.journalit-entity-view button.journalit-entity-needs-attention__action:hover strong,
.journalit-entity-view button.journalit-entity-needs-attention__action:focus-visible strong {
  color: var(--text-accent);
}

.journalit-entity-view button.journalit-entity-needs-attention__action:focus-visible {
  outline: none;
}

.journalit-entity-needs-attention__chevron {
  flex: 0 0 auto;
  align-self: center;
  margin-left: auto;
  color: var(--text-faint);
}

.journalit-entity-needs-attention__content {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.journalit-entity-needs-attention__content strong {
  overflow: hidden;
  color: var(--text-normal);
  font-size: var(--font-ui-smaller);
  font-weight: 650;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.journalit-entity-needs-attention__content span {
  display: -webkit-box;
  overflow: hidden;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-caption);
  line-height: 1.25;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.journalit-entity-needs-attention__more-row {
  display: flex;
  padding: 6px 0 0 24px;
}

.journalit-entity-view button.journalit-entity-needs-attention__more-button {
  appearance: none;
  display: inline;
  height: auto;
  min-height: 0;
  padding: 0;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  color: var(--text-muted) !important;
  cursor: pointer;
  font-size: var(--font-ui-smaller);
  font-weight: 400;
  line-height: 1.2;
  text-align: left;
  text-shadow: none !important;
  text-decoration: none;
  text-underline-offset: 2px;
}

.journalit-entity-view button.journalit-entity-needs-attention__more-button:hover,
.journalit-entity-view button.journalit-entity-needs-attention__more-button:focus-visible {
  border: 0 !important;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  color: var(--text-accent) !important;
  text-decoration: underline;
  text-underline-offset: 2px;
  outline: none;
}

.journalit-entity-brief {
  gap: 0;
  min-width: 0;
}

.journalit-entity-brief__section {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  padding: 14px 0;
  border-top: 1px solid var(--journalit-entity-rule, var(--background-modifier-border));
}

.journalit-entity-brief__section:first-child {
  padding-top: 0;
}

.journalit-entity-brief__section:last-child {
  padding-bottom: 0;
}

.journalit-entity-brief__section > p.journalit-entity-muted {
  margin: 0;
}

.journalit-entity-brief__screenshots-section {
  margin-top: auto;
}

.journalit-entity-brief__section:first-child {
  border-top: 0;
}

.journalit-entity-brief__section h2 {
  margin: 0;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.journalit-entity-brief__section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
}

.journalit-entity-view button.journalit-entity-brief__view-all {
  appearance: none;
  width: auto;
  height: auto;
  min-height: 0;
  padding: 2px 0;
  border: 0;
  background: transparent;
  box-shadow: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: var(--font-ui-smaller);
  font-weight: 600;
  line-height: 1.2;
}

.journalit-entity-view button.journalit-entity-brief__view-all:hover,
.journalit-entity-view button.journalit-entity-brief__view-all:focus-visible {
  background: transparent;
  box-shadow: none;
  color: var(--text-accent);
  outline: none;
}

.journalit-entity-brief__section-action {
  width: 24px;
  height: 24px;
  min-width: 0;
  min-height: 0;
}

.journalit-entity-brief__health-value {
  color: var(--text-success);
  font-size: var(--journalit-font-size-heading);
  font-weight: 700;
  line-height: 1;
}

.journalit-entity-brief__health-bar {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
  height: 7px;
  overflow: hidden;
  border-radius: var(--journalit-radius-sm);
  background: var(--background-modifier-border);
}

.journalit-entity-brief__health-segment {
  background: var(--background-modifier-hover);
}

.journalit-entity-brief__health-segment--complete {
  background: var(--color-green);
}

.journalit-entity-brief__health-segment + .journalit-entity-brief__health-segment {
  border-left: 2px solid var(--background-secondary);
}

.journalit-entity-brief__count-rail {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-body);
  line-height: 1.2;
  white-space: nowrap;
}

.journalit-entity-brief__count-rail > span {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.journalit-entity-brief__count-rail > span:not(:last-child)::after {
  content: '·';
  margin-left: 5px;
  color: var(--text-faint);
}

.journalit-entity-brief__count-rail strong {
  color: var(--text-normal);
  font-size: var(--journalit-font-size-body);
  font-weight: 600;
}

.journalit-entity-brief__profile-list {
  display: grid;
  gap: 5px;
  margin: 0;
}

.journalit-entity-brief__profile-list div {
  display: flex;
  align-items: baseline;
  gap: 12px;
  min-width: 0;
}

.journalit-entity-brief__profile-list dt {
  flex: 0 0 96px;
  min-width: 96px;
  overflow: hidden;
  color: var(--text-faint);
  font-size: var(--journalit-font-size-caption);
  font-weight: 650;
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}

.journalit-entity-brief__profile-list dd {
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  color: var(--text-normal);
  font-size: var(--font-ui-smaller);
  font-weight: 500;
  overflow-wrap: anywhere;
  text-align: left;
  white-space: normal;
}

.journalit-entity-brief__notes-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journalit-entity-brief__notes-list li {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.journalit-entity-brief__note-link {
  display: inline;
  max-width: 100%;
  overflow: hidden;
  color: var(--text-normal);
  cursor: pointer;
  font-size: var(--font-ui-smaller);
  font-weight: 400;
  text-overflow: ellipsis;
  text-decoration: none;
  white-space: nowrap;
}

.journalit-entity-brief__note-link:hover,
.journalit-entity-brief__note-link:focus-visible {
  color: var(--text-accent);
  outline: none;
  text-decoration: underline;
  text-underline-offset: 2px;
}

button.journalit-native-button.journalit-entity-brief__more-note {
  all: unset;
  display: inline;
  width: fit-content;
  max-width: 100%;
  color: var(--text-muted);
  cursor: pointer;
  font-family: var(--font-interface);
  font-size: var(--font-ui-smaller);
  font-weight: 400;
  line-height: 1.2;
  margin: 0;
  text-align: left;
  text-decoration: none;
  white-space: nowrap;
}

button.journalit-native-button.journalit-entity-brief__more-note:hover,
button.journalit-native-button.journalit-entity-brief__more-note:focus-visible {
  color: var(--text-accent);
  background: transparent !important;
  box-shadow: none !important;
  outline: none;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.journalit-entity-brief__screenshot-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
}

.journalit-entity-brief__screenshot-button {
  appearance: none;
  display: block;
  min-height: 0;
  height: auto;
  padding: 0 !important;
  overflow: hidden;
  border: 0 !important;
  border-radius: var(--journalit-radius-md);
  background: transparent !important;
  box-shadow: none !important;
  cursor: pointer;
}

.journalit-entity-brief__screenshot-button:hover .journalit-entity-brief__screenshot,
.journalit-entity-brief__screenshot-button:focus-visible .journalit-entity-brief__screenshot {
  border-color: var(--text-muted);
}

.journalit-entity-brief__screenshot-button:focus-visible {
  outline: 2px solid var(--background-modifier-border-focus);
  outline-offset: 2px;
}

.journalit-entity-brief__screenshot {
  aspect-ratio: 1.55;
  overflow: hidden;
  border: 1px solid var(--background-modifier-border);
  border-radius: var(--journalit-radius-md);
  background: var(--background-primary);
}

.journalit-entity-brief__screenshot .lazy-image-error {
  min-height: 100%;
  font-size: var(--font-ui-smaller);
}

.journalit-entity-view button.journalit-entity-detail-back-button:hover,
.journalit-entity-view button.journalit-entity-detail-back-button:focus-visible {
  opacity: 1;
}

@container (max-width: 700px) {
  .journalit-entity-detail-header {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 8px;
    }

  .journalit-entity-detail-header__back,
  .journalit-entity-detail-header__actions {
      justify-content: center;
    }

  .journalit-entity-detail-header__identity .journalit-entity-view__title {
      max-width: 100%;
      white-space: normal;
    }
}

@media (max-width: 860px) {
  .journalit-entity-view__header {
      flex-direction: column;
    }

  .journalit-entity-detail-header {
      grid-template-columns: 1fr;
      justify-items: center;
    }

  .journalit-entity-detail-header__back,
  .journalit-entity-detail-header__actions {
      justify-content: center;
    }

  .journalit-entity-detail-header__identity .journalit-entity-view__title {
      max-width: 100%;
      white-space: normal;
    }

  .journalit-entity-view__actions {
      justify-content: flex-start;
    }
}

@media (max-width: 560px) {
  .journalit-entity-view__actions {
      position: relative;
      width: 100%;
    }
}

@container (max-width: 560px) {
  .journalit-entity-view__actions {
      position: relative;
      width: 100%;
    }
}


.journalit-entity-page {
  --journalit-entity-rule: var(--background-modifier-border);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.journalit-entity-page .journalit-entity-detail-header {
  margin-bottom: 0;
  padding-bottom: 0;
}

.journalit-entity-page__faint {
  color: var(--text-faint);
  font-size: var(--journalit-font-size-caption);
}

.journalit-entity-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  padding: 16px 0;
  border-top: 1px solid var(--journalit-entity-rule);
  border-bottom: 1px solid var(--journalit-entity-rule);
}

.journalit-entity-stats__item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 0 24px;
}

.journalit-entity-stats__item:first-child {
  padding-left: 0;
}

.journalit-entity-stats__item + .journalit-entity-stats__item {
  border-left: 1px solid var(--journalit-entity-rule);
}

.journalit-entity-stats__label {
  overflow: hidden;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-caption);
  font-weight: var(--journalit-font-weight-semibold);
  letter-spacing: 0.04em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}

.journalit-entity-stats__value {
  font-size: var(--journalit-font-size-title);
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: var(--journalit-font-numeric);
}

.journalit-entity-page__cols {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 0 32px;
  align-items: start;
}

.journalit-entity-page__cols--ruled {
  padding-top: 4px;
  border-top: 1px solid var(--journalit-entity-rule);
}

.journalit-entity-page__col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.journalit-entity-page__col + .journalit-entity-page__col {
  
  align-self: stretch;
  padding-left: 32px;
  border-left: 1px solid var(--journalit-entity-rule);
}

.journalit-entity-page__section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 20px 0;
}

.journalit-entity-page__col > .journalit-entity-page__section:first-child {
  padding-top: 4px;
}

.journalit-entity-page__col > .journalit-entity-page__section + .journalit-entity-page__section {
  border-top: 1px solid var(--journalit-entity-rule);
}

.journalit-entity-page__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.journalit-entity-page__title {
  margin: 0;
  color: var(--text-normal);
  font-size: var(--journalit-font-size-heading);
  font-weight: var(--journalit-font-weight-semibold);
  letter-spacing: 0;
  text-transform: none;
}

@container (max-width: 1100px) {
  .journalit-entity-page__cols {
    grid-template-columns: minmax(0, 1fr) 300px;
  }
}

@container (max-width: 899px) {
  .journalit-entity-page__cols {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .journalit-entity-page__col + .journalit-entity-page__col {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--journalit-entity-rule);
  }
}

@container (max-width: 719px) {
  .journalit-entity-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 4px 0;
  }

  .journalit-entity-stats__item {
    padding: 12px 16px;
  }

  .journalit-entity-stats__item:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }

  .journalit-entity-stats__item:nth-child(n + 3) {
    border-top: 1px solid var(--journalit-entity-rule);
  }

  .journalit-entity-stats__item:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .journalit-entity-stats__label {
    white-space: normal;
  }
}
`;
