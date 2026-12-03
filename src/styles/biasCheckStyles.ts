export const BIAS_CHECK_STYLES = `
.journalit-reviewv2-mark-reviewed-banner.journalit-reviewv2-mark-reviewed-banner--bias-check {
  flex-wrap: wrap;
  row-gap: var(--journalit-space-3);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check {
  display: flex;
  flex-direction: column;
  gap: var(--journalit-space-2);
  flex-basis: 100%;
  container: journalit-bias-check / inline-size;
  padding-bottom: var(--journalit-space-3);
  border-bottom: 1px solid var(--background-modifier-border);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-question {
  font-size: var(--font-ui-smaller);
  color: var(--text-muted);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-rows {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: var(--journalit-space-1) var(--journalit-space-3);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-row-label {
  display: inline-flex;
  align-items: center;
  gap: var(--journalit-space-2);
  min-width: 0;
  font-size: var(--font-ui-small);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-ticker {
  min-width: 24px;
  overflow-wrap: anywhere;
  font-weight: var(--font-semibold);
  color: var(--text-normal);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-called {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-muted);
  white-space: nowrap;
}

.journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-choice {
  display: inline-flex;
  flex-wrap: wrap;
  justify-self: start;
  gap: 1px;
  padding: 2px;
  border-radius: var(--journalit-control-radius);
  background: var(--background-primary);
  border: 1px solid var(--background-modifier-border);
}

@container journalit-bias-check (max-width: 319px) {
  .journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-rows {
    grid-template-columns: minmax(0, 1fr);
  }

  .journalit-reviewv2-mark-reviewed-banner--bias-check .journalit-bias-check-row-label:not(:first-child) {
    margin-top: var(--journalit-space-2);
  }
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: auto;
  min-height: 0;
  padding: 2px 8px;
  border: 0;
  border-radius: var(--journalit-control-inner-radius);
  background: transparent;
  box-shadow: none;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-label);
  cursor: pointer;
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option:hover:not(:disabled):not(.is-selected) {
  color: var(--text-normal);
  background: var(--background-modifier-hover);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option:focus-visible {
  box-shadow: 0 0 0 2px var(--background-modifier-border-focus);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option:disabled {
  cursor: default;
  opacity: 1;
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option.is-selected.is-played-out {
  background: color-mix(in srgb, var(--journalit-pnl-positive) 20%, transparent);
  color: var(--journalit-pnl-positive);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option.is-selected.is-mixed {
  background: var(--background-modifier-hover);
  color: var(--text-normal);
}

.journalit-reviewv2-mark-reviewed-banner--bias-check button.journalit-bias-check-option.is-selected.is-not-played-out {
  background: color-mix(in srgb, var(--journalit-pnl-negative) 20%, transparent);
  color: var(--journalit-pnl-negative);
}


`;

export const BIAS_PNL_CHART_STYLES = `
.journalit-bias-pnl-chart .journalit-bias-pnl-bar-label__value {
  font-size: var(--journalit-font-size-body);
  font-weight: 600;
  fill: var(--text-normal);
}

.journalit-bias-pnl-chart .journalit-bias-pnl-bar-label__value.is-positive {
  fill: var(--chart-positive);
}

.journalit-bias-pnl-chart .journalit-bias-pnl-bar-label__value.is-negative {
  fill: var(--chart-negative);
}

.journalit-bias-pnl-chart .journalit-bias-pnl-bar-label__count {
  font-size: var(--journalit-font-size-caption);
  fill: var(--text-muted);
}
`;
