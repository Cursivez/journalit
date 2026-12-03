
export const BADGE_TEXT_STYLES = `
@supports (text-box: trim-both cap alphabetic) {
  .trade-status-cell .trade-status,
  .trade-account-cell .trade-account-text,
  .journalit-trade-log-view-container .journalit-trade-bias {
    padding-block: calc(2px + (1lh - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  .trade-status-cell .trade-status.journalit-tradelog-plan-status {
    padding-block: calc(1px + (1lh - 1cap) / 2);
  }

  .account-card-badges .account-type-badge {
    padding-block: calc(4px + (1lh - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  .journalit-trade-view .trade-context-row .trade-context-values .trade-context-chip {
    display: inline-block;
    padding-block: calc(0.32rem + (1lh - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  
  .journalit-filter-button-container .journalit-filter-badge {
    display: block;
    padding-block: calc((16px - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  .journalit-econ-row .journalit-econ-row__time,
  .journalit-econ-row .journalit-econ-row__title,
  .journalit-econ-row .journalit-econ-reading__label,
  .journalit-econ-row .journalit-econ-reading__value,
  .journalit-econ-chip .journalit-econ-chip__label,
  .journalit-home-key-events__item .journalit-home-key-events__item-title,
  .journalit-home-key-events__item .journalit-home-key-events__item-time,
  .journalit-key-events .key-events-item-title .key-events-item-time,
  .journalit-key-events .key-events-item-title h4,
  .journalit-settings-econ .journalit-settings-econ__override-name,
  .journalit-settings-econ .journalit-settings-econ__override-label {
    padding-block: calc((1lh - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  .journalit-key-events .key-events-item-title .key-events-currency-badge {
    padding-block: calc(1px + (1lh - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }

  .journalit-econ-row .journalit-econ-row__currency,
  .journalit-settings-econ .journalit-settings-econ__override-currency,
  .journalit-home-key-events__header .journalit-home-key-events__count {
    display: block;
    box-sizing: border-box;
    padding-block: calc((18px - 1cap) / 2);
    text-align: center;
    text-box: trim-both cap alphabetic;
  }

  .journalit-econ-row .journalit-econ-badge {
    display: block;
    box-sizing: border-box;
    padding-block: calc((16px - 1cap) / 2);
    text-box: trim-both cap alphabetic;
  }
}
`;
