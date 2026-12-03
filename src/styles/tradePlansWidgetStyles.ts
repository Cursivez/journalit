export const TRADE_PLANS_WIDGET_STYLES = `
.journalit-trade-plans .journalit-trade-plans__widget {
  display: flex;
  flex-direction: column;
  gap: var(--journalit-space-2);
  width: 100%;
  max-width: 720px;
  margin: 0 auto 14px;
  container-type: inline-size;
}

.journalit-trade-plans .journalit-trade-plans__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 24px;
}

.journalit-trade-plans .journalit-trade-plans__heading {
  grid-column: 2;
  font-size: 0.7rem;
  font-weight: var(--journalit-font-weight-medium);
  color: var(--journalit-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.journalit-trade-plans .journalit-trade-plans__actions {
  grid-column: 3;
  justify-self: end;
}

.journalit-trade-plans .journalit-trade-plans__actions .journalit-button,
.journalit-trade-plans .journalit-trade-plans__empty .journalit-button {
  display: inline-flex;
  align-items: center;
  gap: var(--journalit-space-1);
}


.journalit-trade-plans .journalit-trade-plans__empty {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--journalit-space-2);
  padding: var(--journalit-space-2) var(--journalit-space-3);
  color: var(--journalit-text-muted);
  font-size: var(--journalit-font-size-label);
}

.journalit-trade-plans .journalit-trade-plans__row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding: var(--journalit-space-2) var(--journalit-space-1);
}

.journalit-trade-plans .journalit-trade-plans__row + .journalit-trade-plans__row {
  border-top: 1px solid var(--journalit-surface-border);
}

.journalit-trade-plans .journalit-trade-plans__head {
  display: flex;
  align-items: center;
  gap: var(--journalit-space-3);
  min-width: 0;
}

.journalit-trade-plans .journalit-trade-plans__title {
  display: flex;
  flex: 1;
  align-items: center;
  gap: var(--journalit-space-2);
  min-width: 0;
  font-size: var(--journalit-font-size-label);
}

.journalit-trade-plans .journalit-trade-plans__id {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: var(--journalit-trade-plans-id-width, 100%);
}

.journalit-trade-plans .journalit-trade-plans__arrow {
  display: inline-flex;
  flex: none;
}

.journalit-trade-plans .journalit-trade-plans__arrow--long {
  color: var(--journalit-status-success);
}

.journalit-trade-plans .journalit-trade-plans__arrow--short {
  color: var(--journalit-status-error);
}

.journalit-trade-plans .journalit-trade-plans__ticker {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: inherit;
  font-weight: var(--journalit-font-weight-semibold);
  color: var(--journalit-text-normal);
}

.journalit-trade-plans button.journalit-trade-plans__ticker {
  cursor: pointer;
}

.journalit-trade-plans button.journalit-trade-plans__ticker .journalit-button__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.journalit-trade-plans button.journalit-trade-plans__ticker:hover {
  color: var(--journalit-accent-text);
  text-decoration: underline;
}

.journalit-trade-plans .is-resolved .journalit-trade-plans__ticker {
  color: var(--journalit-text-muted);
}

.journalit-trade-plans .journalit-trade-plans__setups {
  position: relative;
  display: flex;
  flex: none;
  gap: var(--journalit-space-1);
  min-width: 0;
  overflow: clip;
}

.journalit-trade-plans .journalit-trade-plans__setups.is-single {
  flex: 0 1 auto;
}

.journalit-trade-plans .journalit-trade-plans__setups-measure {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  gap: inherit;
  width: max-content;
  visibility: hidden;
  pointer-events: none;
}

.journalit-trade-plans
  .journalit-trade-plans__setups-measure
  > .journalit-trade-plans__setup {
  flex: none;
}


.journalit-trade-plans .journalit-trade-plans__setup {
  --journalit-trade-plans-setup-color: var(--color-blue);
  flex: 0 1 auto;
  min-width: 2.5em;
  background: color-mix(
    in srgb,
    var(--journalit-trade-plans-setup-color) 15%,
    transparent
  );
  color: var(--journalit-trade-plans-setup-color);
}


.journalit-trade-plans
  .journalit-trade-plans__setups.is-several
  .journalit-trade-plans__setup {
  max-width: 14em;
}

.journalit-trade-plans .journalit-trade-plans__setup-more {
  flex: none;
  font-variant-numeric: tabular-nums;
}

.journalit-trade-plans .journalit-trade-plans__value {
  flex: none;
  font-size: var(--journalit-font-size-label);
  font-weight: var(--journalit-font-weight-semibold);
  white-space: nowrap;
}

.journalit-trade-plans .journalit-trade-plans__value--planned {
  color: var(--journalit-text-muted);
}

.journalit-trade-plans .journalit-trade-plans__value.is-positive {
  color: var(--journalit-pnl-positive);
}

.journalit-trade-plans .journalit-trade-plans__value.is-negative {
  color: var(--journalit-pnl-negative);
}

.journalit-trade-plans .journalit-trade-plans__status-cell {
  flex: none;
}

.journalit-trade-plans button.journalit-trade-plans__link.journalit-button {
  flex: none;
  gap: var(--journalit-space-1);
  color: var(--journalit-text-muted);
}

.journalit-trade-plans button.journalit-trade-plans__link.journalit-button:hover {
  color: var(--journalit-text-normal);
}

.journalit-trade-plans .journalit-trade-plans__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.journalit-trade-plans span.journalit-trade-plans__status {
  font-size: var(--journalit-font-size-caption);
  font-weight: var(--journalit-font-weight-medium);
}


.journalit-trade-plans span.journalit-trade-plans__status--share-only {
  display: none;
}

.journalit-share-card
  .journalit-trade-plans
  span.journalit-trade-plans__status--share-only {
  display: inline-flex;
}

.journalit-trade-plans .journalit-trade-plans__status--taken {
  color: var(--journalit-status-success);
}

.journalit-trade-plans .journalit-trade-plans__status--missed {
  color: var(--color-orange);
}

.journalit-trade-plans .journalit-trade-plans__status--open,
.journalit-trade-plans .journalit-trade-plans__status--not-triggered,
.journalit-trade-plans .journalit-trade-plans__status--cancelled {
  color: var(--journalit-text-muted);
}

.journalit-trade-plans .journalit-trade-plans__chevron {
  opacity: 0.7;
}


.journalit-trade-plans .journalit-trade-plans__idea {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  font-size: var(--journalit-font-size-label);
  line-height: 1.45;
  color: var(--journalit-text-muted);
}

.journalit-trade-plans .journalit-trade-plans__idea.is-foldable {
  cursor: pointer;
}

.journalit-trade-plans .journalit-trade-plans__idea.is-open {
  display: block;
}

.journalit-trade-plans .journalit-trade-plans__levels {
  min-width: 0;
  font-size: var(--journalit-font-size-caption);
  color: var(--journalit-text-muted);
}

.journalit-trade-plans .journalit-trade-plans__nowrap {
  white-space: nowrap;
}

.journalit-trade-plans .journalit-trade-plans__faint {
  color: var(--journalit-text-faint);
}


@container (max-width: 440px) {
  .journalit-trade-plans .journalit-trade-plans__header {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: var(--journalit-space-2);
  }

  .journalit-trade-plans .journalit-trade-plans__heading {
    grid-column: 1;
  }

  .journalit-trade-plans .journalit-trade-plans__actions {
    grid-column: 2;
  }

  .journalit-trade-plans .journalit-trade-plans__head {
    flex-wrap: wrap;
    row-gap: var(--journalit-space-1);
    column-gap: var(--journalit-space-2);
  }

  .journalit-trade-plans .journalit-trade-plans__title {
    flex: 1 0 100%;
  }

  .journalit-trade-plans .journalit-trade-plans__status-cell {
    order: 1;
    margin-left: auto;
  }

  .journalit-trade-plans button.journalit-trade-plans__link.journalit-button {
    order: 1;
    margin-left: auto;
  }

  .journalit-trade-plans
    .journalit-trade-plans__link
    ~ .journalit-trade-plans__status-cell {
    margin-left: 0;
  }
}
`;
