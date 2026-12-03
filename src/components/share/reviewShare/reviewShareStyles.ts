
export const REVIEW_SHARE_STYLES = `
  
  .journalit-review-share-modal {
    width: min(900px, 94vw);
    max-width: 94vw;
    height: min(860px, 85vh);
  }

  .journalit-review-share-modal > .modal-content {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  
  .journalit-review-share-root {
    flex: 1 1 auto;
    min-height: 0;
    container-type: inline-size;
  }

  
  .journalit-review-share-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(220px, 300px);
    gap: var(--size-4-6);
    height: 100%;
  }

  
  .journalit-review-share-preview {
    min-width: 0;
    min-height: 0;
    overflow: auto;
    scrollbar-gutter: stable;
  }

  
  .journalit-review-share-preview-box {
    width: calc(720px * var(--journalit-share-preview-scale));
    height: var(--journalit-share-preview-height);
  }

  .journalit-review-share-preview-box > .journalit-share-card-frame {
    transform: scale(var(--journalit-share-preview-scale));
    transform-origin: top left;
  }

  .journalit-review-share-controls {
    display: flex;
    flex-direction: column;
    gap: var(--size-4-3);
    
    min-width: 0;
    min-height: 0;
  }

  
  .journalit-share-composer {
    grid-template-rows: minmax(0, 1fr) auto;
    row-gap: var(--size-4-3);
  }

  .journalit-share-composer > .journalit-review-share-preview {
    grid-row: 1 / -1;
  }

  .journalit-share-composer > .journalit-review-share-controls {
    grid-column: 2;
    grid-row: 1;
  }

  .journalit-share-composer > .journalit-review-share-export-actions {
    grid-column: 2;
    grid-row: 2;
  }

  .journalit-review-share-export-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--journalit-space-2);
  }

  .journalit-review-share-export-actions .journalit-button {
    height: auto;
    min-height: var(--input-height);
    white-space: normal;
  }

  
  @container (max-width: 720px) {
    .journalit-share-composer {
      display: flex;
      flex-direction: column;
      gap: var(--size-4-3);
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-gutter: stable;
    }

    .journalit-share-composer > .journalit-review-share-preview {
      flex: none;
      overflow: visible;
    }

    .journalit-share-composer > .journalit-review-share-controls {
      flex: none;
    }

    .journalit-share-composer .journalit-review-share-sections {
      flex: none;
      overflow: visible;
    }

    .journalit-share-composer > .journalit-review-share-export-actions {
      position: sticky;
      bottom: 0;
      margin-top: auto;
      padding-block: var(--size-4-3);
      border-top: 1px solid var(--background-modifier-border);
      background: var(--modal-background);
    }
  }

  .journalit-review-share-picker-actions {
    display: flex;
    gap: var(--size-4-2);
  }

  
  .journalit-review-share-legend {
    display: flex;
    flex-wrap: wrap;
    gap: var(--size-2-2) var(--size-4-3);
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
  }

  .journalit-review-share-legend-item {
    display: inline-flex;
    align-items: center;
    gap: var(--size-2-2);
  }

  
  .journalit-review-share-legend-label {
    text-box: trim-both cap alphabetic;
  }

  
  .journalit-review-share-sections {
    display: flex;
    flex-direction: column;
    gap: var(--size-4-2);
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    scrollbar-gutter: stable;
  }

  .journalit-review-share-section {
    display: flex;
    flex-direction: column;
    gap: var(--size-2-1);
    padding: var(--size-4-2) var(--size-4-3);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-m);
  }

  .journalit-review-share-section-row,
  .journalit-review-share-item-row {
    display: flex;
    min-width: 0;
  }

  
  .journalit-review-share-section-row .jl-checkbox-label,
  .journalit-review-share-item-row .jl-checkbox-label,
  .journalit-review-share-section-row .jl-checkbox-text,
  .journalit-review-share-item-row .jl-checkbox-text {
    min-width: 0;
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
  }

  .journalit-review-share-section-row {
    color: var(--text-normal);
    font-size: var(--font-ui-small);
    font-weight: var(--font-semibold);
  }

  .journalit-review-share-item-label {
    display: flex;
    align-items: center;
    gap: var(--size-4-2);
    min-width: 0;
  }

  .journalit-review-share-item-row {
    padding-left: var(--size-4-6);
    color: var(--text-muted);
    font-size: var(--font-ui-small);
  }

  
  .journalit-review-share-section.is-flat .journalit-review-share-item-row {
    padding-left: 0;
  }

  .journalit-review-share-item-icon {
    flex: none;
    color: var(--text-faint);
  }

  .journalit-review-share-row-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  
  .journalit-review-share-option .jl-checkbox-label {
    align-items: flex-start;
  }

  .journalit-review-share-option .jl-checkbox-box {
    flex: none;
    margin-top: 1px;
  }

  .journalit-review-share-option .jl-checkbox-description {
    color: var(--text-faint);
  }

  .journalit-review-share-option-hint {
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
  }

  .journalit-review-share-name-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--size-4-2);
  }

  .journalit-review-share-name-action {
    margin-inline-start: calc(var(--checkbox-size, 15px) + var(--size-4-2));
  }

  .journalit-review-share-alias {
    align-self: stretch;
    margin-inline-start: calc(var(--checkbox-size, 15px) + var(--size-4-2));
  }

  .journalit-review-share-alias-row {
    display: flex;
    align-items: flex-start;
    gap: var(--size-4-2);
  }

  .journalit-review-share-alias-at {
    color: var(--text-muted);
    line-height: var(--input-height);
  }

  .journalit-review-share-alias-input {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 240px;
  }

  .journalit-review-share-alias-error {
    margin-top: var(--size-4-1);
    color: var(--text-error);
    font-size: var(--font-ui-smaller);
  }

  
  .journalit-share-card-frame {
    position: relative;
    contain: content;
    width: fit-content;
    border-radius: 16px;
    box-shadow: var(--shadow-s);
  }

  .journalit-share-card {
    width: 720px;
    min-height: 900px;
    box-sizing: border-box;
    padding: 28px 32px 24px;
    display: flex;
    flex-direction: column;
    
    gap: 0;
    border-radius: 16px;
    background: var(--background-primary);
    color: var(--text-normal);
    
    font-family: var(--font-text);
    font-size: var(--font-text-size);
    line-height: var(--line-height-normal);
  }

  
  .journalit-share-card
    .journalit-widget
    [data-journalit-share-exclude][data-journalit-share-exclude] {
    display: none;
  }

  
  .journalit-share-card > .journalit-share-card-note.markdown-preview-view {
    padding: 0;
    height: auto;
    overflow: visible;
    background: transparent;
  }

  .journalit-share-card-footer {
    margin-top: auto;
    padding-top: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 14px;
  }

  
  .journalit-share-card-mark {
    --journalit-share-mark-size: 42px;
    width: var(--journalit-share-mark-size);
    height: var(--journalit-share-mark-size);
    background-color: var(--text-normal);
    mask-image: var(--journalit-share-logo);
    mask-repeat: no-repeat;
    mask-size: calc(var(--journalit-share-mark-size) * 747 / 138) auto;
    mask-position: calc(var(--journalit-share-mark-size) * -34 / 138)
      calc(var(--journalit-share-mark-size) * -17 / 138);
  }

  .journalit-share-card-url {
    font-size: 34px;
    font-weight: 600;
  }

  
  .journalit-share-card-footer.is-verified {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: 16px;
  }

  
  .journalit-share-card-footer.is-verified .journalit-share-card-mark {
    --journalit-share-mark-size: 34px;
  }

  .journalit-share-card-footer.is-verified .journalit-share-card-url {
    font-size: var(--journalit-font-size-display);
  }

  .journalit-share-card-footer.is-verified.is-review {
    display: flex;
    justify-content: space-between;
  }

  .journalit-share-card-proof {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .journalit-share-card-proof .journalit-share-card-claim-text {
    text-align: right;
  }

  .journalit-share-card-brand {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .journalit-share-card-claim {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    justify-self: start;
  }

  .journalit-share-card-seal {
    flex: none;
    width: 40px;
    height: 40px;
    fill: var(--text-normal);
  }

  .journalit-share-card-seal-check {
    fill: none;
    stroke: var(--background-primary);
    stroke-width: 9.2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .journalit-share-card-claim-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.2;
  }

  .journalit-share-card-claim-text strong {
    font-size: var(--journalit-font-size-title);
    font-weight: 700;
  }

  .journalit-share-card-claim-account {
    font-size: var(--journalit-font-size-body);
    color: var(--text-muted);
    overflow-wrap: anywhere;
    white-space: normal;
  }

  .journalit-share-card-claim-alias {
    margin-top: 2px;
    font-size: var(--journalit-font-size-caption);
    font-weight: 500;
    line-height: 1.2;
    color: var(--text-faint);
    overflow-wrap: anywhere;
    white-space: normal;
  }

  
  .journalit-share-card-qr {
    justify-self: end;
    width: 92px;
    height: 92px;
  }

  
  .journalit-share-card-qr rect {
    fill: white;
  }

  .journalit-share-card-qr path {
    fill: black;
  }

  .journalit-trade-share-card {
    min-height: 0;
  }

  .journalit-trade-share-card [data-journalit-share-exclude][data-journalit-share-exclude],
  .journalit-share-card[data-journalit-share-hide-dollars] [data-journalit-share-dollar-amount][data-journalit-share-dollar-amount] {
    display: none;
  }
`;
