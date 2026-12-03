export const SETUP_DETAIL_PAGE_STYLES = `
.journalit-setups-detail-stat .journalit-display-value {
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}

.journalit-setups-detail-stat--positive .journalit-entity-stats__value {
  color: var(--journalit-pnl-positive);
}

.journalit-setups-detail-stat--negative .journalit-entity-stats__value {
  color: var(--journalit-pnl-negative);
}

.journalit-setups-detail-stat--warning .journalit-entity-stats__value {
  color: var(--journalit-status-warning);
}

.journalit-setups-detail-stat__cents {
  font-size: 0.7em;
}

.journalit-setups-detail-performance__head {
  flex-wrap: wrap;
  align-items: center;
  row-gap: 8px;
  min-height: 32px;
}

.journalit-entity-brief .journalit-entity-brief__attention {
  padding: 14px 0 0;
  border-top: 1px solid var(--journalit-entity-rule, var(--background-modifier-border));
}
`;
