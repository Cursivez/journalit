export const MISTAKE_DETAIL_STYLES = `
.journalit-mistakes-detail {
  --journalit-mistakes-detail-bar: color-mix(in srgb, var(--text-muted) 55%, transparent);
  --journalit-mistakes-detail-bar-high: var(--journalit-status-error);
}

.journalit-mistakes-detail__tone--negative {
  color: var(--journalit-status-error);
}

.journalit-mistakes-detail__tone--positive {
  color: var(--journalit-status-success);
}

.journalit-mistakes-detail .journalit-mistakes-plan__header h2 {
  margin: 0;
  color: var(--text-normal);
  font-size: var(--journalit-font-size-heading);
  font-weight: var(--journalit-font-weight-semibold);
  letter-spacing: 0;
  text-transform: none;
}

.journalit-mistakes-detail__chart-head {
  flex-wrap: wrap;
  row-gap: 6px;
}

.journalit-mistakes-detail__chart-title {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.journalit-mistakes-detail__chart-head .journalit-mistakes-detail__chart-title {
  flex: 1 1 240px;
}

.journalit-mistakes-detail__frequency {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-body);
}

.journalit-mistakes-detail__frequency strong {
  color: var(--text-normal);
}

.journalit-mistakes-detail__legend {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: var(--journalit-font-size-caption);
}

.journalit-mistakes-detail__legend-dash {
  width: 16px;
  height: 0;
  border-top: 2px dashed var(--text-muted);
}

.journalit-mistakes-detail__empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 8px 0 4px;
}

.journalit-mistakes-detail__empty-title {
  color: var(--text-muted);
  font-size: var(--journalit-font-size-body);
  font-weight: var(--journalit-font-weight-semibold);
}


.journalit-mistakes-detail__rows {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--journalit-font-size-body);
}

.journalit-entity-view .journalit-mistakes-detail__row {
  appearance: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 72px;
  align-items: baseline;
  gap: 8px;
  box-sizing: content-box;
  justify-content: stretch;
  width: 100%;
  height: auto;
  min-height: 0;
  margin: 0 -6px;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--journalit-radius-sm);
  background: transparent;
  box-shadow: none;
  color: var(--text-normal);
  font: inherit;
  text-align: left;
  white-space: normal;
}

.journalit-entity-view button.journalit-mistakes-detail__row {
  cursor: pointer;
}

.journalit-entity-view button.journalit-mistakes-detail__row:hover:not(:disabled),
.journalit-entity-view button.journalit-mistakes-detail__row:focus-visible:not(:disabled) {
  background: color-mix(in srgb, var(--background-modifier-hover) 70%, transparent);
}

.journalit-mistakes-detail__row > :not(.journalit-mistakes-detail__row-name) {
  white-space: nowrap;
}

.journalit-mistakes-detail__row > :last-child {
  text-align: right;
}

.journalit-mistakes-detail__row-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.journalit-mistakes-skeleton .journalit-entity-page__col {
  gap: 16px;
}


.journalit-empty-state.journalit-mistakes-detail__never {
  min-height: 240px;
}


.journalit-mistakes-heat {
  --journalit-mistakes-heat-clean: color-mix(in srgb, var(--text-normal) 26%, transparent);
  --journalit-mistakes-heat-most: color-mix(in srgb, var(--journalit-status-error) 80%, white);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.theme-light .journalit-mistakes-heat {
  --journalit-mistakes-heat-most: color-mix(in srgb, var(--journalit-status-error) 75%, black);
}

.journalit-mistakes-heat__measure {
  width: 100%;
  min-width: 0;
}

.journalit-mistakes-heat .journalit-mistakes-heat__map {
  --heatmap-height: auto;
  padding: 0;
}

.journalit-mistakes-heat .journalit-mistakes-heat__map .heatmap-month-row {
  margin-bottom: 8px;
}

.journalit-mistakes-heat__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  font-size: var(--journalit-font-size-body);
}

.journalit-mistakes-heat__summary {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
}

.journalit-mistakes-heat .journalit-mistakes-heat__legend {
  --cell-gap: 3px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.journalit-mistakes-heat__legend > .heatmap-legend:not(:last-child) {
  margin-right: 6px;
}

.journalit-mistakes-heat .journalit-mistakes-heat__legend-clean {
  background-color: var(--journalit-mistakes-heat-clean);
}

.journalit-mistakes-heat .journalit-mistakes-heat__legend-hit {
  background-color: var(--heatmap-cell-bg);
}

.journalit-mistakes-detail__stack {
  display: flex;
  flex-direction: column;
}

.journalit-mistakes-detail__stack > .journalit-entity-page__section:first-child {
  padding-top: 4px;
}

.journalit-mistakes-detail__stack > .journalit-entity-page__section + .journalit-entity-page__section {
  padding-top: 20px;
  border-top: 1px solid var(--journalit-entity-rule);
}
`;
