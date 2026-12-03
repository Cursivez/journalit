export const PLANNED_TRADE_STYLES = `
.journalit-trade-view .trade-type-badge--planned {
  color: var(--journalit-status-info);
}

.journalit-plan-note .journalit-plan-header-value {
  color: var(--journalit-text-muted);
}

.journalit-plan-note .journalit-plan-trigger {
  white-space: pre-wrap;
}

.journalit-plan-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--journalit-space-3);
  margin: var(--journalit-space-3) 0;
  padding: var(--journalit-space-2) var(--journalit-space-3);
  border: 1px solid var(--journalit-surface-border);
  border-radius: var(--journalit-radius-md);
  background: var(--journalit-surface-raised);
  font-size: var(--journalit-font-size-label);
}

.journalit-plan-bar .journalit-plan-spacer {
  flex: 1;
}

.journalit-plan-bar .journalit-plan-outcomes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--journalit-space-2);
}

.journalit-plan-bar .journalit-plan-outcomes .journalit-button,
.journalit-plan-status {
  display: inline-flex;
  align-items: center;
  gap: var(--journalit-space-2);
}

.journalit-plan-status {
  font-weight: var(--journalit-font-weight-semibold);
  white-space: nowrap;
}

.journalit-plan-status--taken {
  color: var(--journalit-status-success);
}

.journalit-plan-status--missed {
  color: var(--color-orange);
}

.journalit-plan-status--open,
.journalit-plan-status--not-triggered,
.journalit-plan-status--cancelled {
  color: var(--journalit-text-muted);
}

.journalit-plan-links {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--journalit-space-3);
}

.journalit-plan-muted {
  color: var(--journalit-text-muted);
}

.journalit-plan-link {
  display: inline-flex;
  align-items: center;
  gap: var(--journalit-space-2);
  min-width: 0;
}

.journalit-plan-link button.journalit-icon-button.journalit-plan-link__unlink {
  min-width: 24px;
  min-height: 24px;
  padding: 4px;
}

.journalit-plan-link .journalit-plan-link__name {
  display: inline-flex;
  align-items: center;
  gap: var(--journalit-space-1);
  color: var(--journalit-accent-text);
  cursor: pointer;
}


.journalit-plan-date .journalit-fast-datetime__label {
  display: none;
}

.journalit-plan-entry {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--journalit-space-3);
}


.journalit-plan-vs .journalit-plan-vs__link {
  font-size: var(--journalit-font-size-label);
}

.journalit-plan-vs .journalit-plan-vs__table {
  width: 100%;
  margin: 0;
  border: none;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: var(--journalit-font-size-label);
}

.journalit-plan-vs .journalit-plan-vs__col-key {
  width: 25%;
}

.journalit-plan-vs .journalit-plan-vs__col-diff {
  width: 30%;
}

.journalit-plan-vs .journalit-plan-vs__row {
  background: transparent;
}


.journalit-plan-vs .journalit-plan-vs__row > th,
.journalit-plan-vs .journalit-plan-vs__row > td {
  padding: var(--journalit-space-2) var(--journalit-space-3) var(--journalit-space-2) 0;
  border: none;
  border-top: 1px solid var(--journalit-surface-border);
  background: transparent;
  color: inherit;
  font-weight: inherit;
  text-align: start;
  vertical-align: top;
  overflow-wrap: anywhere;
}

.journalit-plan-vs .journalit-plan-vs__row > :last-child {
  padding-right: 0;
}

.journalit-plan-vs .journalit-plan-vs__row--head > th,
.journalit-plan-vs .journalit-plan-vs__row--head > td {
  border-top: none;
  padding-top: 0;
  color: var(--journalit-text-faint);
  font-size: var(--journalit-font-size-caption);
  font-weight: var(--journalit-font-weight-medium);
}

.journalit-plan-vs .journalit-plan-vs__row > .journalit-plan-vs__key {
  color: var(--journalit-text-muted);
}

.journalit-plan-vs .journalit-plan-vs__span {
  white-space: pre-wrap;
}

.journalit-plan-vs .journalit-plan-vs__row > .journalit-plan-vs__diff--better {
  color: var(--journalit-pnl-positive);
}

.journalit-plan-vs .journalit-plan-vs__row > .journalit-plan-vs__diff--worse {
  color: var(--journalit-status-warning);
}

.journalit-plan-vs .journalit-plan-vs__row > .journalit-plan-vs__diff--same {
  color: var(--journalit-text-faint);
}

.journalit-plan-vs .journalit-plan-vs__row--charts > th {
  vertical-align: middle;
}

.journalit-plan-vs {
  container-type: inline-size;
}

@container (max-width: 440px) {
  .journalit-plan-vs .journalit-plan-vs__table,
  .journalit-plan-vs .journalit-plan-vs__table > thead,
  .journalit-plan-vs .journalit-plan-vs__table > tbody {
    display: block;
  }

  .journalit-plan-vs .journalit-plan-vs__table > colgroup,
  .journalit-plan-vs .journalit-plan-vs__row--head > td:first-child {
    display: none;
  }

  .journalit-plan-vs .journalit-plan-vs__row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--journalit-space-3);
    row-gap: var(--journalit-space-1);
    padding: var(--journalit-space-2) 0;
    border-top: 1px solid var(--journalit-surface-border);
  }

  .journalit-plan-vs .journalit-plan-vs__row--head {
    padding-top: 0;
    border-top: none;
  }

  .journalit-plan-vs .journalit-plan-vs__row > th,
  .journalit-plan-vs .journalit-plan-vs__row > td {
    padding: 0;
    border-top: none;
    overflow-wrap: break-word;
  }

  .journalit-plan-vs .journalit-plan-vs__row > .journalit-plan-vs__key,
  .journalit-plan-vs .journalit-plan-vs__row > td[colspan] {
    grid-column: 1 / -1;
  }
}

.journalit-plan-vs .journalit-plan-vs__thumbs {
  display: flex;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
}

.journalit-plan-vs .journalit-plan-vs__thumb--more {
  position: relative;
}

.journalit-plan-vs .journalit-plan-vs__thumb--more .journalit-plan-vs__thumb-media {
  filter: brightness(0.35);
}

.journalit-plan-vs .journalit-plan-vs__thumb-count {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--journalit-font-size-body);
  font-weight: var(--journalit-font-weight-semibold);
  font-variant-numeric: tabular-nums;
}

.journalit-plan-vs .journalit-plan-vs__thumb {
  appearance: none;
  display: block;
  flex: 0 1 96px;
  min-width: 0;
  height: auto;
  min-height: 0;
  aspect-ratio: 16 / 9;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--journalit-surface-border);
  border-radius: var(--journalit-radius-sm);
  background: var(--background-primary);
  box-shadow: none;
  cursor: zoom-in;
}

.journalit-plan-vs button.journalit-plan-vs__thumb:hover:not(:disabled) {
  border-color: var(--journalit-text-muted);
  background: var(--background-primary);
}

.journalit-plan-vs .journalit-plan-vs__thumb:focus-visible {
  outline: 2px solid var(--background-modifier-border-focus);
  outline-offset: 2px;
}

.journalit-plan-vs .journalit-plan-vs__thumb-media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.journalit-plan-vs-missing {
  display: flex;
  padding: 0 var(--journalit-space-5);
  flex-wrap: wrap;
  align-items: center;
  gap: var(--journalit-space-2);
  color: var(--journalit-text-muted);
  font-size: var(--journalit-font-size-label);
}

.journalit-plan-vs-missing .journalit-plan-vs-missing__text {
  flex: 1 1 220px;
}

.journalit-plan-vs-missing > :first-child {
  flex: none;
  align-self: flex-start;
  margin-top: 3px;
}
`;
