export const MISTAKES_OVERVIEW_STYLES = `

.journalit-mistakes-filter-target {
  display: inline-flex;
}

.journalit-mistakes-overview {
  --journalit-entity-rule: var(--background-modifier-border);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.journalit-mistakes-overview__title {
  margin: 0;
  color: var(--text-normal);
  font-size: var(--font-ui-medium);
  font-weight: 600;
}

.journalit-mistakes-cost-faint {
  color: var(--text-faint);
  font-size: var(--font-ui-smaller);
}

.journalit-mistakes-cost-tone--positive {
  color: var(--journalit-status-success);
}

.journalit-mistakes-cost-tone--negative {
  color: var(--journalit-status-error);
}


.journalit-entity-stats.journalit-mistakes-stats {
  padding: 14px 0 12px;
  border: 1px solid color-mix(in srgb, var(--text-normal) 8%, transparent);
  border-radius: var(--journalit-radius-lg);
  background: var(--journalit-dashboard-widget-background, var(--background-primary));
}

.journalit-mistakes-stats .journalit-entity-stats__item,
.journalit-mistakes-stats .journalit-entity-stats__item:first-child {
  gap: 6px;
  padding: 0 20px;
}

.journalit-mistakes-stats .journalit-entity-stats__value {
  font-size: var(--journalit-font-size-display);
  line-height: 1.1;
}


.journalit-mistakes-chart {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.journalit-mistakes-chart-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.journalit-mistakes-chart-head__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.journalit-mistakes-chart-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px 14px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
}

.journalit-mistakes-chart-legend li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.journalit-mistakes-chart-legend__line {
  width: 16px;
  height: 2px;
  border-radius: var(--journalit-radius-sm);
  background: var(--text-normal);
}

.journalit-mistakes-chart-legend__line--clean {
  background: repeating-linear-gradient(
    90deg,
    var(--journalit-status-success) 0 5px,
    transparent 5px 8px
  );
}

.journalit-mistakes-chart-legend__gap {
  width: 12px;
  height: 10px;
  border-radius: var(--journalit-radius-sm);
  background: color-mix(in srgb, var(--journalit-status-error) 22%, transparent);
}

.journalit-mistakes-chart-legend__gap--made {
  background: color-mix(in srgb, var(--journalit-status-success) 22%, transparent);
}

.journalit-chart-tooltip-info.journalit-mistakes-chart-tooltip__series {
  color: var(--text-normal);
}

.journalit-chart-tooltip-info.journalit-mistakes-chart-tooltip__series--clean {
  color: var(--journalit-status-success);
}


.journalit-mistakes-cost-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  --journalit-mistakes-cost-pnl: 128px;
  --journalit-mistakes-cost-cell: 24px;
  --journalit-mistakes-cost-strip-width: calc(10 * var(--journalit-mistakes-cost-cell) + 27px);
}

.journalit-mistakes-cost-grid {
  display: grid;
  grid-template-columns:
    22px minmax(180px, 1fr) var(--journalit-mistakes-cost-strip-width) 60px
    var(--journalit-mistakes-cost-pnl) 92px 16px;
  grid-template-areas: 'rank name strip times pnl seen chev';
  align-items: center;
  gap: 8px 14px;
}

.journalit-mistakes-cost-cell--rank {
  grid-area: rank;
}

.journalit-mistakes-cost-cell--name {
  grid-area: name;
}

.journalit-mistakes-cost-cell--strip {
  grid-area: strip;
  min-width: 0;
}

.journalit-mistakes-cost-cell--times {
  grid-area: times;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.journalit-mistakes-cost-cell--pnl {
  grid-area: pnl;
  min-width: 0;
}

.journalit-mistakes-cost-cell--seen {
  grid-area: seen;
}

.journalit-mistakes-cost-cell--chev {
  display: flex;
  grid-area: chev;
}

.journalit-mistakes-cost-colhead {
  padding: 8px 0 2px;
  color: var(--text-faint);
  font-size: var(--journalit-font-size-caption);
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.journalit-mistakes-cost-colhead__repeats {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.journalit-mistakes-cost-colhead__span {
  overflow: hidden;
  font-weight: 400;
  letter-spacing: 0;
  text-overflow: ellipsis;
  text-transform: none;
}

.journalit-mistakes-cost-num {
  justify-self: end;
  text-align: right;
  white-space: nowrap;
}

.journalit-mistakes-cost-rows {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journalit-entity-view button.journalit-mistakes-cost-row {
  appearance: none;
  display: grid;
  justify-content: stretch;
  align-items: center;
  gap: 8px 14px;
  width: calc(100% + 20px);
  height: auto;
  min-height: 0;
  margin: 0 -10px;
  padding: 10px;
  border: 0;
  border-radius: var(--journalit-radius-md);
  background: transparent;
  box-shadow: none;
  color: var(--text-normal);
  font: inherit;
  font-size: var(--font-ui-small);
  text-align: left;
  white-space: normal;
  user-select: auto;
  cursor: pointer;
  transition: background-color 120ms ease;
}

.journalit-mistakes-cost-item {
  position: relative;
  margin: 0;
  padding: 0;
}

.journalit-mistakes-cost-item + .journalit-mistakes-cost-item::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 1px;
  background: color-mix(in srgb, var(--background-modifier-border) 62%, transparent);
  content: '';
}

.journalit-mistakes-cost-item:hover::before,
.journalit-mistakes-cost-item:hover + .journalit-mistakes-cost-item::before {
  opacity: 0;
}

.journalit-entity-view button.journalit-mistakes-cost-row:hover:not(:disabled),
.journalit-entity-view button.journalit-mistakes-cost-row:focus-visible:not(:disabled) {
  background: color-mix(in srgb, var(--background-modifier-hover) 70%, transparent);
  color: var(--text-normal);
}

.journalit-entity-view button.journalit-mistakes-cost-row.is-quiet,
.journalit-entity-view button.journalit-mistakes-cost-row.is-quiet:hover:not(:disabled),
.journalit-entity-view button.journalit-mistakes-cost-row.is-quiet:focus-visible:not(:disabled) {
  color: var(--text-muted);
}

.journalit-mistakes-cost-rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: var(--journalit-radius-sm);
  background: var(--background-modifier-hover);
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
  font-weight: 700;
  font-variant-numeric: var(--journalit-font-numeric);
}

.journalit-mistakes-cost-name {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.journalit-mistakes-cost-name__title {
  font-weight: 600;
  overflow-wrap: anywhere;
  white-space: normal;
}

.journalit-mistakes-cost-chevron {
  color: var(--text-faint);
}


.journalit-mistakes-cost-strip {
  display: grid;
  grid-auto-columns: var(--journalit-mistakes-cost-cell);
  grid-auto-flow: column;
  gap: 3px;
  height: 18px;
}

.journalit-mistakes-cost-strip .journalit-mistakes-cost-strip__slot {
  display: flex;
  height: 100%;
  min-width: 0;
}

.journalit-mistakes-cost-strip__cell {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: var(--journalit-radius-sm);
  background: color-mix(in srgb, var(--journalit-status-error) var(--journalit-mistakes-heat), transparent);
  transition: filter 120ms ease;
}

.journalit-mistakes-cost-strip__cell.is-zero {
  background: color-mix(in srgb, var(--background-modifier-border) 55%, transparent);
}

.journalit-mistakes-cost-strip__slot:hover .journalit-mistakes-cost-strip__cell {
  filter: brightness(1.35);
}

.journalit-mistakes-cost-tip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: var(--font-ui-smaller);
}

.journalit-mistakes-cost-tip__meta {
  color: var(--text-muted);
}

.journalit-mistakes-cost-num .journalit-mistakes-cost-times {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-variant-numeric: var(--journalit-font-numeric);
}

.journalit-mistakes-cost-times__arrow {
  flex: none;
  width: 12px;
}


.journalit-mistakes-cost-pnl {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  min-width: 0;
  font-weight: 600;
  font-variant-numeric: var(--journalit-font-numeric);
  text-align: right;
}

.journalit-mistakes-cost-bar {
  display: block;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: var(--journalit-radius-sm);
  background: color-mix(in srgb, var(--background-modifier-border) 55%, transparent);
}

.journalit-mistakes-cost-bar__fill {
  display: block;
  width: var(--journalit-mistakes-width);
  height: 100%;
  margin-left: auto;
  border-radius: inherit;
  background: color-mix(in srgb, var(--journalit-status-error) 80%, transparent);
}

.journalit-mistakes-cost-bar__fill.is-positive {
  background: color-mix(in srgb, var(--journalit-status-success) 70%, transparent);
}


.journalit-mistakes-cost-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.journalit-entity-view button.journalit-mistakes-cost-more {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: auto;
  min-height: 0;
  margin: 0 -8px;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--journalit-radius-sm);
  background: transparent;
  box-shadow: none;
  color: var(--text-muted);
  font: inherit;
  font-size: var(--font-ui-small);
  cursor: pointer;
}

.journalit-entity-view button.journalit-mistakes-cost-more:hover:not(:disabled),
.journalit-entity-view button.journalit-mistakes-cost-more:focus-visible:not(:disabled) {
  background: color-mix(in srgb, var(--background-modifier-hover) 70%, transparent);
  color: var(--text-normal);
}

.journalit-mistakes-cost-archived {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}


@container (min-width: 1400px) {
  .journalit-mistakes-cost-list {
    --journalit-mistakes-cost-cell: 32px;
  }

  .journalit-mistakes-cost-strip {
    height: 22px;
  }
}

@container (max-width: 1099px) {
  .journalit-mistakes-cost-grid {
    grid-template-columns:
      22px minmax(150px, 1fr) var(--journalit-mistakes-cost-strip-width) 56px
      var(--journalit-mistakes-cost-pnl) 16px;
    grid-template-areas: 'rank name strip times pnl chev';
  }

  .journalit-mistakes-cost-list {
    --journalit-mistakes-cost-cell: 18px;
  }

  .journalit-mistakes-cost-cell--seen,
  .journalit-mistakes-cost-colhead__span {
    display: none;
  }
}

@container (max-width: 719px) {
  .journalit-entity-stats.journalit-mistakes-stats {
    padding: 0;
  }

  .journalit-mistakes-stats .journalit-entity-stats__item,
  .journalit-mistakes-stats .journalit-entity-stats__item:nth-child(odd) {
    padding: 14px 16px;
  }
}

@container (max-width: 699px) {
  .journalit-mistakes-cost-grid {
    grid-template-columns: 22px minmax(0, 1fr) minmax(96px, auto) 16px;
    grid-template-areas:
      'rank name pnl chev'
      'rank strip times chev';
    align-items: start;
  }

  .journalit-entity-view button.journalit-mistakes-cost-row {
    align-items: start;
  }

  .journalit-mistakes-cost-colhead {
    display: none;
  }

  .journalit-mistakes-cost-cell--times {
    align-self: end;
  }

  .journalit-mistakes-cost-cell--chev {
    align-self: center;
  }

  .journalit-mistakes-chart-head {
    flex-direction: column;
    gap: 10px;
  }

  .journalit-mistakes-chart-legend {
    justify-content: flex-start;
  }
}

@container (max-width: 459px) {
  .journalit-mistakes-cost-list {
    --journalit-mistakes-cost-cell: 14px;
  }
}
`;
