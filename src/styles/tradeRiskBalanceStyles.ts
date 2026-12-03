export const TRADE_RISK_BALANCE_STYLES = `
  .journalit-risk-amount-control {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: var(--journalit-space-2);
    min-width: 0;
  }

  .journalit-risk-unit-switch .segmented-control-option {
    min-width: 28px;
  }

  .journalit-risk-amount-control .inputContainer {
    min-width: 0;
  }

  .journalit-risk-amount-control input,
  .journalit-risk-conversion {
    font-weight: var(--font-normal);
    font-variant-numeric: var(--journalit-font-numeric);
  }

  .journalit-trade-risk-field,
  .journalit-risk-settings-preview {
    display: grid;
    gap: var(--journalit-space-2);
    min-width: 0;
  }

  .journalit-trade-risk-field > .label {
    margin: 0;
  }

  .journalit-risk-hint {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--journalit-space-2);
    color: var(--text-muted);
    font-size: var(--font-ui-small);
  }

  .journalit-risk-conversion {
    color: var(--text-normal);
    white-space: nowrap;
  }

  :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) .setting-item-info {
    min-width: 0;
  }

  :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) .setting-item-control {
    flex: 0 0 184px;
    min-width: 0;
  }

  :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) .setting-item-control > :is(.journalit-risk-settings-preview, .journalit-dropdown-select) {
    width: 100%;
  }

  @media (max-width: 600px) {
    .journalit-settings-group :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) {
      flex-direction: column;
      align-items: stretch;
      gap: var(--journalit-space-2);
    }

    :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) .setting-item-info {
      margin-inline-end: 0;
    }

    :is(.journalit-risk-settings-row, .journalit-calculation-rule-row) .setting-item-control {
      flex: 0 0 auto;
      width: 100%;
    }
  }
`;
