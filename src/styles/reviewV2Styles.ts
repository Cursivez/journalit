


import { TRADE_ACCOUNT_CELL_STYLES } from './shared/tradeAccountCellStyles';

export const REVIEW_V2_STYLES = `
${TRADE_ACCOUNT_CELL_STYLES}

  
  .markdown-source-view.mod-cm6 .HyperMD-codeblock-begin:has(+ .HyperMD-codeblock-bg [class*="journalit"]),
  .markdown-source-view.mod-cm6 .HyperMD-codeblock-end:has(~ .HyperMD-codeblock-bg [class*="journalit"]) {
    font-size: 0;
    line-height: 0;
    height: 0;
    overflow: hidden;
  }

  
  .cm-line.HyperMD-codeblock-bg:has([class*="journalit"]) {
    background: transparent;
  }

  
  .markdown-source-view.mod-cm6 .cm-content > .cm-preview-code-block.cm-embed-block.cm-lang-journalit-session-mistakes {
    contain: none !important;
    z-index: 20002 !important;
  }

  .markdown-source-view.mod-cm6 .cm-content > .cm-preview-code-block.cm-embed-block.cm-lang-journalit-review-context-fields {
    contain: none !important;
    overflow: visible !important;
    z-index: 20002 !important;
  }

  .markdown-source-view.mod-cm6 .cm-content > .cm-preview-code-block.cm-embed-block.cm-lang-journalit-key-levels {
    contain: none !important;
    overflow: visible !important;
    z-index: 20002 !important;
  }

  
  
  [class*="cm-lang-journalit-"],
  [class*="cm-lang-journalit-"]:hover {
    --embed-block-shadow-hover: 0 !important;
    box-shadow: none !important;
  }

  
  .markdown-source-view.mod-cm6 .cm-embed-block[class*="cm-lang-journalit-"]:hover {
    overflow: visible !important;
  }

  
  
  
  .markdown-source-view.mod-cm6 .cm-content > .cm-preview-code-block.cm-embed-block[class*="cm-lang-journalit-"] > .edit-block-button,
  .markdown-source-view.mod-cm6 .cm-content > .cm-preview-code-block.cm-embed-block[class*="cm-lang-journalit-"] > .embed-actions > .edit-block-button {
    display: none;
    opacity: 0;
    pointer-events: none;
  }

  
  .journalit-widget {
    container: journalit-widget / inline-size;
    margin: 0 0 0.75rem 0;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 0;

    
    --journalit-review-grade-a: #4ade80;
    --journalit-review-grade-b: #fbbf24;
    --journalit-review-grade-c: #f87171;
    --journalit-review-grade-low: #f87171;
    --journalit-review-grade-mid: #fbbf24;
    --journalit-review-grade-high: #4ade80;
  }

  

  
  .journalit-header {
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
    width: 100%;
  }

  
  .journalit-header .journalit-header-content.layout-e {
    width: 100%;
    padding: 1.25rem 0;
    display: block;
    container-type: inline-size;
  }

  .journalit-header .layout-e .journalit-header-main {
    min-width: 0;
  }

  .journalit-header .layout-e .journalit-header-title {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    min-width: 0;
    font-size: 1.8em;
    font-weight: 600;
    color: var(--text-normal);
    line-height: 1.2;
  }

  .journalit-header .layout-e .journalit-header-title-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-header .layout-e .journalit-header-date-medium,
  .journalit-header .layout-e .journalit-header-date-short {
    display: none;
  }

  .journalit-header .layout-e .journalit-header-subtitle {
    color: var(--text-muted);
    font-size: 0.95em;
    margin-top: 0.2rem;
  }

  .journalit-header .layout-e .journalit-header-context {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.95em;
    color: var(--text-muted);
  }

  .journalit-header .layout-e .journalit-header-bottom-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 0.05rem;
    min-width: 0;
  }

  .journalit-header .layout-e .context-link {
    color: var(--text-accent);
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  .journalit-header .layout-e .context-link:hover:not(.disabled) {
    opacity: 0.8;
    text-decoration: underline;
  }

  .journalit-header .layout-e .context-link.disabled {
    opacity: 0.6;
    cursor: default;
  }

  .journalit-header .layout-e .context-separator {
    margin: 0 0.5rem;
    color: var(--text-faint);
  }

  .journalit-header .layout-e .context-text {
    color: var(--text-muted);
  }

  
  .journalit-header .layout-e .journalit-header-subtle-controls {
    display: flex;
    align-items: center;
    gap: 0;
    flex-shrink: 0;
    height: var(--journalit-control-height);
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-strip);
    white-space: nowrap;
    color: var(--text-muted);
    font-size: var(--font-ui-small);
  }

  @container (max-width: 560px) {
    .journalit-header .layout-e .journalit-header-date-full {
      display: none;
    }

    .journalit-header .layout-e .journalit-header-date-medium {
      display: inline;
    }
  }

  @container (max-width: 430px) {
    .journalit-header .layout-e .journalit-header-date-medium {
      display: none;
    }

    .journalit-header .layout-e .journalit-header-date-short {
      display: inline;
    }

    .journalit-header .layout-e .journalit-header-bottom-row {
      flex-direction: column;
      align-items: stretch;
      gap: 0.35rem;
    }

    .journalit-header .layout-e .journalit-header-subtle-controls {
      align-self: flex-start;
    }
  }

  .journalit-header-skeleton-title {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .journalit-header-skeleton-links {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.25rem;
  }

  .journalit-header-reviewed-icon {
    color: var(--color-green);
  }

  .journalit-header-unreviewed-icon {
    color: var(--text-muted);
  }

  .journalit-header .layout-e .nav-link {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    box-sizing: border-box;
    height: var(--journalit-control-height);
    margin: 0;
    padding: 0 8px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: none;
    box-shadow: none;
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    cursor: pointer;
    user-select: none;
  }

  .journalit-header .layout-e .nav-link:hover:not(.disabled) {
    background: var(--background-modifier-hover);
    color: var(--text-normal);
  }

  .journalit-header .layout-e .journalit-header-icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 32px;
    height: var(--journalit-control-height);
    padding: 0;
    background: none;
    border: 0;
    border-radius: var(--journalit-control-radius);
    box-shadow: none;
    color: var(--text-muted);
    cursor: pointer;
  }

  .journalit-header .layout-e .journalit-header-icon-button:hover:not(:disabled) {
    background: var(--background-modifier-hover);
    color: var(--text-normal);
  }

  .journalit-header .layout-e .journalit-header-icon-button:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .journalit-header .layout-e .journalit-header-filter-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    font-size: 10px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    color: var(--text-on-accent);
    background-color: var(--interactive-accent);
    border-radius: 8px;
    pointer-events: none;
    z-index: 1;
  }

  .journalit-header .layout-e .nav-link.disabled {
    opacity: 0.6;
    cursor: default;
  }

  
  .journalit-goals {
    padding: 0;
    background: transparent;
    border-radius: 0;
  }

  .journalit-goals h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-goals .goal-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .journalit-goals .goal-text {
    flex: 1;
    font-size: 0.95rem;
    color: var(--text-normal);
  }

  .journalit-goals .goal-text.completed {
    text-decoration: line-through;
    opacity: 0.7;
    color: var(--text-muted);
  }

  
  .journalit-tooltip.journalit-reviewv2-entry-tooltip {
    padding: 4px 8px;
    border-radius: 5px;
    font-size: 12px;
    line-height: 1.25;
    min-width: 0 !important;
    width: max-content;
    max-width: calc(100vw - 32px);
    white-space: nowrap;
  }

  .journalit-tooltip.journalit-reviewv2-compact-value-tooltip {
    padding: 4px 8px;
    border-radius: 5px;
    font-size: 12px;
    line-height: 1.25;
    min-width: 0 !important;
    width: max-content;
    max-width: calc(100vw - 32px);
    white-space: nowrap;
  }

  
  .journalit-trades {
    padding: 0;
    background: transparent;
    border-radius: 0;
  }

  .journalit-trades h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-trades .trade-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  .journalit-trades .trade-table thead {
    background: var(--background-secondary);
  }

  .journalit-trades .trade-table th {
    padding: 0.5rem;
    text-align: left;
    font-weight: 600;
    color: var(--text-muted);
    border-bottom: 2px solid var(--background-modifier-border);
  }

  .journalit-trades .trade-table td {
    padding: 0.5rem;
    border-bottom: 1px solid var(--background-modifier-border-subtle);
  }

  .journalit-trades .trade-table tbody tr {
    transition: background-color 0.15s ease;
  }

  .journalit-trades .trade-table tbody tr:hover {
    background-color: var(--background-modifier-hover);
  }

  .journalit-trades .trade-link {
    color: var(--text-accent);
    text-decoration: none;
    cursor: pointer;
  }

  .journalit-trades .trade-link:hover {
    text-decoration: underline;
  }

  .journalit-trades .pnl-positive {
    color: var(--text-success, #4caf50);
    font-weight: 500;
  }

  .journalit-trades .pnl-negative {
    color: var(--text-error, #f44336);
    font-weight: 500;
  }

  
  .journalit-setup-performance,
  .journalit-tag-performance {
    padding: 0;
    background: transparent;
    border: none;
    overflow: visible !important;
  }

  
  .journalit-best-worst {
    padding: 0;
    background: transparent;
    border: none;
  }

  
  .journalit-trades-chart {
    padding: 0;
    background: transparent;
    border: none;
  }

  
  .journalit-review {
    padding: 0;
    background: transparent;
    border-radius: 0;
  }

  .journalit-review h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-review .grade-label {
    font-size: 0.9rem;
    color: var(--text-normal);
  }

  .journalit-review .notes-label {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0.5rem;
  }

  
  .journalit-reviewv2-table-wrapper {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .journalit-reviewv2-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    text-align: center;
  }

  .journalit-reviewv2-table--compact {
    font-size: 0.9rem;
  }

  .journalit-reviewv2-table-header-cell {
    border-bottom: 2px solid var(--background-modifier-border);
    padding: 0.5rem;
    text-align: center;
    vertical-align: middle;
    font-weight: 600;
    color: var(--text-muted);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: var(--background-secondary);
  }

  .journalit-reviewv2-align-left {
    text-align: left;
  }

  .journalit-reviewv2-col-occurrences {
    width: 120px;
  }

  
  .journalit-reviewv2-demontracker-header-stop {
    background: var(--background-modifier-error);
    color: var(--text-on-accent);
    min-width: 96px;
    white-space: nowrap;
  }

  .journalit-reviewv2-demontracker-demon-cell {
    font-weight: 500;
    color: var(--text-normal);
  }

  .journalit-reviewv2-demontracker-threshold-table
    .journalit-reviewv2-demontracker-demon-cell {
    min-width: 140px;
    white-space: nowrap;
  }

  
  .journalit-reviewv2-demontracker .journalit-reviewv2-table-cell {
    vertical-align: middle;
  }

  .journalit-reviewv2-demontracker-x,
  .journalit-reviewv2-demontracker-empty-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  }

  .journalit-reviewv2-demontracker-x {
    color: var(--text-error);
    font-weight: 600;
    font-size: 1.1rem;
  }

  .journalit-reviewv2-demontracker-x--stop {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--background-modifier-error);
    color: var(--text-on-accent);
    font-weight: 600;
    font-size: 0.9rem;
  }

  .journalit-reviewv2-demontracker-empty-mark {
    color: var(--text-faint);
    font-size: 0.9rem;
  }

  .journalit-reviewv2-demontracker-count {
    font-weight: 600;
    font-size: 1rem;
    color: var(--text-normal);
  }

  .journalit-reviewv2-demontracker-count--high {
    color: var(--text-error);
  }

  .journalit-reviewv2-demontracker-summary {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding: 0.75rem;
    background: var(--background-secondary);
    border-radius: 0 0 6px 6px;
  }

  .journalit-reviewv2-demontracker-summary-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .journalit-reviewv2-demontracker-summary-label {
    font-size: 0.85rem;
    color: var(--text-muted);
  }

  .journalit-reviewv2-demontracker-summary-value {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
  }

  .journalit-reviewv2-demontracker-summary-value--warning {
    color: var(--text-error);
  }

  .journalit-reviewv2-table-cell {
    padding: 8px 12px;
    border-bottom: 1px solid var(--background-modifier-border);
    text-align: center;
    vertical-align: middle;
  }

  .journalit-reviewv2-table-cell--compact {
    padding: 0.75rem 0.5rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-reviewv2-account-breakdown-account-cell {
    max-width: 0;
    min-width: 0;
    white-space: nowrap;
  }

  .journalit-reviewv2-account-breakdown-account-trigger {
    display: block;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
  }

  .journalit-reviewv2-account-breakdown-account-text {
    display: block;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-reviewv2-col-account {
    width: 14%;
    min-width: 110px;
  }

  .journalit-reviewv2-account-cell.trade-account-cell {
    min-width: 0;
    padding: 0;
  }

  .journalit-trades .trade-account-text {
    box-sizing: border-box;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-trades .tooltip-trigger {
    max-width: 100%;
  }

  .journalit-trades .journalit-reviewv2-account-tooltip-trigger {
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
  }

  .journalit-trades .journalit-reviewv2-account-tooltip-trigger .trade-account-text {
    display: block;
    min-width: 0;
  }

  .journalit-trades .trade-account-icon-wrapper {
    margin: 0 auto;
  }

  .journalit-trades .trade-no-data {
    color: var(--text-faint);
    font-size: 13px;
  }

  .journalit-reviewv2-table-row {
    transition: background-color 0.15s ease;
  }

  .journalit-reviewv2-table-row--interactive {
    cursor: pointer;
  }

  .journalit-reviewv2-table-row--static {
    cursor: default;
  }

  .journalit-reviewv2-table-row:hover {
    background-color: var(--background-modifier-hover);
  }

  .journalit-reviewv2-table-row--static:hover {
    background-color: transparent;
  }

  .journalit-reviewv2-col-images {
    width: 10%;
    min-width: 70px;
  }

  .journalit-reviewv2-col-time {
    width: 16%;
  }

  .journalit-reviewv2-col-ticker {
    width: 15%;
  }

  .journalit-reviewv2-col-pnl {
    width: 15%;
  }

  .journalit-reviewv2-col-direction {
    width: 14%;
    min-width: 88px;
  }

  .journalit-reviewv2-col-setup {
    width: 15%;
    min-width: 88px;
  }

  .journalit-reviewv2-col-mistakes {
    width: 15%;
    min-width: 92px;
  }

  .journalit-trades .journalit-reviewv2-col-images {
    width: 10%;
    min-width: 70px;
  }

  .journalit-trades .journalit-reviewv2-col-time {
    width: 12%;
  }

  .journalit-trades .journalit-reviewv2-col-ticker {
    width: 12%;
  }

  .journalit-trades .journalit-reviewv2-col-pnl {
    width: 14%;
  }

  .journalit-trades .journalit-reviewv2-col-direction {
    width: 11%;
  }

  .journalit-trades .journalit-reviewv2-col-account {
    width: 16%;
    min-width: 120px;
  }

  .journalit-trades .journalit-reviewv2-col-setup,
  .journalit-trades .journalit-reviewv2-col-mistakes {
    width: 10%;
    min-width: 64px;
  }

  .journalit-trades .journalit-reviewv2-col-mistakes {
    width: 12%;
    min-width: 86px;
  }

  .journalit-trades .journalit-reviewv2-table-row {
    height: 42px;
  }

  .journalit-trades .journalit-reviewv2-table-cell {
    height: 42px;
    max-height: 42px;
    overflow: hidden;
    white-space: nowrap;
  }

  .journalit-trades .journalit-reviewv2-col-images {
    padding-top: 1px;
    padding-bottom: 1px;
    text-align: center;
  }

  .journalit-trades .journalit-reviewv2-trade-preview-cell {
    line-height: 0;
  }

  .journalit-trades .journalit-reviewv2-trade-image-wrapper {
    width: 28px;
    height: 28px;
    vertical-align: middle;
  }

  .journalit-trades .journalit-reviewv2-trade-no-image-icon {
    display: inline-block;
    vertical-align: middle;
  }

  .journalit-trades .journalit-reviewv2-col-time {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-trades .journalit-reviewv2-entry-text,
  .journalit-trades .journalit-reviewv2-ticker-text {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: middle;
  }

  .journalit-trades .journalit-reviewv2-truncated-value-trigger {
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
  }

  .journalit-trades .journalit-reviewv2-table-header-cell {
    padding-left: 0.35rem;
    padding-right: 0.35rem;
    font-size: 0.72rem;
    letter-spacing: 0.35px;
  }

  .journalit-reviewv2-col-date {
    width: 28%;
  }

  .journalit-reviewv2-col-trades {
    width: 12%;
  }

  .journalit-reviewv2-col-winrate {
    width: 16%;
  }

  .journalit-reviewv2-col-profit-factor {
    width: 16%;
  }

  .journalit-reviewv2-text-muted {
    color: var(--text-muted);
  }

  .journalit-reviewv2-text-faint {
    color: var(--text-faint);
  }

  .journalit-reviewv2-text-sm {
    font-size: 0.85rem;
  }

  .journalit-reviewv2-text-uppercase {
    text-transform: uppercase;
  }

  .journalit-reviewv2-font-semibold {
    font-weight: 600;
  }

  .journalit-reviewv2-pnl {
    font-weight: 600;
  }

  .journalit-reviewv2-pnl--positive {
    color: var(--color-green);
  }

  .journalit-reviewv2-pnl--negative {
    color: var(--color-red);
  }

  .journalit-reviewv2-pnl--muted {
    color: var(--text-muted);
  }

  .journalit-reviewv2-skeleton-time {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .journalit-reviewv2-skeleton-tags {
    display: flex;
    gap: 4px;
    justify-content: center;
  }

  .journalit-reviewv2-pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.25rem 0.5rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
    font-feature-settings: 'tnum';
  }

  .journalit-reviewv2-pagination-showing {
    min-width: 15.5em;
  }

  .journalit-reviewv2-pagination-controls {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .journalit-reviewv2-pagination-status {
    min-width: 7.5em;
    text-align: center;
  }

  
  .journalit-reviewv2-pagination--after-table {
    border-top: none;
    
    padding-top: 0.5rem;
    margin-top: 0;
  }

  
  .journalit-reviewv2-game-grade {
    font-weight: 600;
  }

  .journalit-reviewv2-game-grade--a {
    color: var(--journalit-review-grade-a, var(--text-success));
  }

  .journalit-reviewv2-game-grade--b {
    color: var(--journalit-review-grade-b, var(--text-warning, gold));
  }

  .journalit-reviewv2-game-grade--c {
    color: var(--journalit-review-grade-c, var(--text-error));
  }

  .journalit-game-performance-row--disabled {
    opacity: 0.7;
    cursor: default;
  }

  .journalit-reviewv2-card-wrapper {
    display: flex;
    justify-content: center;
    width: 100%;
    margin-block: var(--journalit-space-5);
  }

  
  .journalit-reviewv2-card {
    padding: 0;
    background: none;
    border-radius: 0;
    border: 0;
  }

  .journalit-reviewv2-card--centered {
    width: 100%;
  }

  .journalit-reviewv2-card--compact {
    padding: 0;
  }

  
  .journalit-reviewv2-stats-grid {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(
      var(--reviewv2-stats-columns, 4),
      minmax(0, 1fr)
    );
    gap: var(--journalit-space-3);
  }

  .journalit-reviewv2-stats-card {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-width: 0;
    padding: 8px 10px;
    background: var(--background-primary);
    border: 1px solid color-mix(in srgb, var(--text-normal) 8%, transparent);
    border-radius: var(--radius-m);
  }

  .journalit-reviewv2-stats-label {
    margin: 0 0 6px 0;
    font-size: 0.6875rem;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    line-height: 1.3;
    white-space: nowrap;
  }

  .journalit-reviewv2-stats-value {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-normal);
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-reviewv2-stats-value--positive {
    color: var(--color-green);
  }

  .journalit-reviewv2-stats-value--negative {
    color: var(--color-red);
  }

  
  .journalit-reviewv2-stats-delta {
    display: flex;
    align-items: center;
    gap: 3px;
    margin-top: auto;
    padding-top: 6px;
    font-size: 0.6875rem;
    font-weight: 500;
    line-height: 1.2;
    color: var(--text-muted);
    white-space: nowrap;
  }

  .journalit-reviewv2-stats-delta--positive {
    color: var(--color-green);
  }

  .journalit-reviewv2-stats-delta--negative {
    color: var(--color-red);
  }

  .journalit-reviewv2-stats-delta-arrow {
    flex: 0 0 12px;
    width: 12px;
    height: 12px;
    stroke-width: 3.5;
  }

  .journalit-reviewv2-stats-delta-suffix {
    color: var(--text-muted);
    font-weight: 400;
  }

  @container journalit-widget (max-width: 599px) {
    .journalit-reviewv2-stats-grid {
      grid-template-columns: repeat(
        min(var(--reviewv2-stats-columns, 4), 2),
        minmax(0, 1fr)
      );
    }

    .journalit-reviewv2-stats-delta {
      flex-wrap: wrap;
      white-space: normal;
    }
  }

  @container journalit-widget (max-width: 359px) {
    .journalit-reviewv2-stats-value {
      font-size: 1rem;
    }
  }

  @container journalit-widget (max-width: 239px) {
    .journalit-reviewv2-stats-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .journalit-reviewv2-card-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    gap: var(--journalit-space-3);
    margin-bottom: var(--journalit-space-2);
  }

  .journalit-reviewv2-card-header--center {
    justify-content: center;
    margin-bottom: 0.5rem;
    gap: 6px;
  }

  .journalit-reviewv2-card-title-row {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .journalit-reviewv2-card-title {
    margin: 0;
    font-size: var(--font-ui-medium);
    font-weight: 600;
    color: var(--text-normal);
  }

  .journalit-reviewv2-card-title--uppercase {
    font-size: 0.7rem;
    font-weight: 500;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    text-align: center;
  }

  .journalit-reviewv2-card-subtitle {
    margin-left: auto;
    font-size: var(--font-ui-small);
    color: var(--text-muted);
    white-space: nowrap;
  }

  .journalit-reviewv2-tooltip-icon {
    cursor: help;
    font-size: 0.85em;
    color: var(--text-muted);
    opacity: 0.7;
  }

  .journalit-reviewv2-tooltip-content {
    max-width: 250px;
    line-height: 1.4;
  }

  .journalit-reviewv2-tooltip-subtext {
    margin-top: 4px;
  }

  .journalit-reviewv2-list {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .journalit-reviewv2-list-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 34px;
    padding: var(--journalit-space-2) 0;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-reviewv2-checkbox {
    flex-shrink: 0;
  }

  .journalit-reviewv2-item-text {
    flex: 1;
    cursor: pointer;
    font-size: 0.9em;
    color: var(--text-normal);
  }

  button.journalit-native-button.journalit-reviewv2-item-text {
    justify-content: flex-start;
    color: var(--text-normal);
    font-size: 0.9em;
    text-align: left;
  }

  .journalit-reviewv2-item-text--completed {
    text-decoration: line-through;
    color: var(--text-muted);
  }

  .journalit-reviewv2-linked-text {
    display: block;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .journalit-reviewv2-linked-text > p {
    display: inline;
    margin: 0;
  }

  .journalit-reviewv2-linked-text a.internal-link {
    cursor: pointer;
  }

  .journalit-reviewv2-item-text--read-only {
    cursor: default;
  }

  .journalit-reviewv2-edit-field,
  .journalit-reviewv2-add-field {
    flex: 1;
    
    min-width: 0;
  }

  
  .journalit-reviewv2-item-actions {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 4px;
    opacity: 0;
    transition: opacity 120ms ease;
  }

  .journalit-reviewv2-list-item:is(:hover, :focus-within) .journalit-reviewv2-item-actions {
    opacity: 1;
  }

  
  @media (hover: none) {
    .journalit-reviewv2-item-actions {
      opacity: 1;
    }
  }

  .journalit-icon-button.journalit-reviewv2-settings-icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    min-width: 28px;
    margin: 0;
    padding: 5px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: none;
    color: var(--text-muted);
    box-sizing: border-box;
    cursor: pointer;
    line-height: 1;
  }

  .journalit-icon-button.journalit-reviewv2-settings-icon-button:hover {
    background: var(--journalit-control-overlay-hover);
    color: var(--text-normal);
  }

  .journalit-icon-button.journalit-reviewv2-settings-icon-button svg {
    width: 16px;
    height: 16px;
  }

  .journalit-reviewv2-empty {
    padding: 12px;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.9em;
  }

  .journalit-reviewv2-empty--large {
    padding: 2rem;
  }

  .journalit-reviewv2-add-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 2px;
  }

  .journalit-reviewv2-add-button {
    flex-shrink: 0;
  }

  
  .journalit-reviewv2-add-row[data-empty]:not(:focus-within) .journalit-reviewv2-add-button {
    visibility: hidden;
  }

  
  .journalit-session-mistakes,
  .journalit-session-mistakes .journalit-reviewv2-card,
  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes,
  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes-input {
    position: relative;
    overflow: visible;
  }

  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes-input .field {
    margin: 0;
  }

  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes-input .combobox-container[data-is-open='true'] {
    z-index: 20000 !important;
  }

  .journalit-session-mistakes .journalit-reviewv2-sessionmistakes-input .combobox-dropdown {
    z-index: 20001 !important;
  }

  .journalit-reviewv2-sessionmistakes-helper {
    margin-top: 0.4rem;
  }

  .journalit-reviewv2-grade-colors {
    --journalit-review-grade-a: #4ade80;
    --journalit-review-grade-b: #fbbf24;
    --journalit-review-grade-c: #f87171;
    --journalit-review-grade-low: #f87171;
    --journalit-review-grade-mid: #fbbf24;
    --journalit-review-grade-high: #4ade80;
  }

  .journalit-reviewv2-grade-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .journalit-reviewv2-grade-column {
    flex: 1 1 200px;
    min-width: 200px;
  }

  .journalit-reviewv2-grade-label {
    margin-bottom: 0.5rem;
    font-size: 0.9em;
    font-weight: 500;
    color: var(--text-normal);
    text-align: center;
  }

  .journalit-reviewv2-grade-buttons {
    display: flex;
    gap: 0.5rem;
  }

  .journalit-reviewv2-grade-button {
    flex: 1;
    padding: 0.75rem;
    background: var(--background-secondary);
    border: 2px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    color: var(--text-normal);
    font-size: 1.1em;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .journalit-reviewv2-grade-button--selected {
    color: var(--text-on-accent);
    font-weight: 600;
  }

  .journalit-reviewv2-grade-button--preview {
    cursor: default;
    opacity: 0.7;
  }

  .journalit-reviewv2-grade-button--a.journalit-reviewv2-grade-button--selected {
    background: var(--journalit-review-grade-a);
    border-color: var(--journalit-review-grade-a);
  }

  .journalit-reviewv2-grade-button--b.journalit-reviewv2-grade-button--selected {
    background: var(--journalit-review-grade-b);
    border-color: var(--journalit-review-grade-b);
  }

  .journalit-reviewv2-grade-button--c.journalit-reviewv2-grade-button--selected {
    background: var(--journalit-review-grade-c);
    border-color: var(--journalit-review-grade-c);
  }

  .journalit-reviewv2-grade-button--a:hover:not(.journalit-reviewv2-grade-button--selected):not(.journalit-reviewv2-grade-button--preview) {
    border-color: var(--journalit-review-grade-a);
    opacity: 0.8;
  }

  .journalit-reviewv2-grade-button--b:hover:not(.journalit-reviewv2-grade-button--selected):not(.journalit-reviewv2-grade-button--preview) {
    border-color: var(--journalit-review-grade-b);
    opacity: 0.8;
  }

  .journalit-reviewv2-grade-button--c:hover:not(.journalit-reviewv2-grade-button--selected):not(.journalit-reviewv2-grade-button--preview) {
    border-color: var(--journalit-review-grade-c);
    opacity: 0.8;
  }

  .journalit-reviewv2-star-rating {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem;
    background: var(--background-secondary);
    border-radius: var(--radius-s);
    border: 1px solid var(--background-modifier-border);
  }

  .journalit-reviewv2-missed-header {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin-bottom: 0.5rem;
  }

  .journalit-reviewv2-missed-outcome {
    font-size: 13px;
    white-space: nowrap;
  }

  .journalit-reviewv2-missed-card-shell--empty {
    min-height: 52px;
    padding: 0.7rem 0.9rem;
    display: flex;
    align-items: center;
  }

  .journalit-reviewv2-missed-card-shell--empty .journalit-reviewv2-missed-header {
    width: 100%;
    justify-content: flex-start;
    gap: 1.15rem;
    margin-bottom: 0;
  }

  .journalit-reviewv2-missed-empty-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--text-muted);
    font-size: 0.8rem;
    line-height: 14px;
    white-space: nowrap;
  }

  .journalit-reviewv2-missed-empty-inline-icon {
    display: block;
    width: 14px;
    height: 14px;
    color: var(--text-muted);
    opacity: 0.55;
    flex: 0 0 auto;
    align-self: center;
  }

  .journalit-reviewv2-missed-card-shell--empty .journalit-reviewv2-missed-add {
    margin-left: auto;
  }

  .journalit-reviewv2-missed-add {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  .journalit-reviewv2-missed-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .journalit-reviewv2-missed-card {
    padding: 6px 10px;
    border-radius: 6px;
    background: var(--background-secondary);
    border-left: 3px solid var(--background-modifier-border);
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .journalit-reviewv2-missed-card:hover {
    background-color: var(--background-modifier-hover);
  }

  .journalit-reviewv2-missed-card--long {
    border-left-color: var(--color-green);
  }

  .journalit-reviewv2-missed-card--short {
    border-left-color: var(--color-red);
  }

  .journalit-reviewv2-missed-card--neutral {
    border-left-color: var(--text-muted);
  }

  .journalit-reviewv2-missed-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }

  .journalit-reviewv2-missed-card-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    flex: 1;
  }

  .journalit-reviewv2-missed-card-meta-top-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    min-width: 0;
  }

  .journalit-reviewv2-missed-card-meta-top {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex-wrap: wrap;
    flex: 1;
  }

  .journalit-reviewv2-missed-card-meta-bottom {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    min-width: 0;
  }

  .journalit-reviewv2-missed-instrument {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    flex-shrink: 0;
  }

  .journalit-reviewv2-missed-direction {
    display: inline-flex;
    align-items: center;
    font-size: 10px;
    line-height: 1;
    padding: 2px 6px;
    background: transparent;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--journalit-radius-sm);
    color: var(--text-muted);
    font-weight: 500;
    flex-shrink: 0;
  }

  .journalit-reviewv2-missed-time {
    display: inline-flex;
    align-items: center;
    font-size: 10px;
    line-height: 1;
    padding: 2px 6px;
    background: transparent;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--journalit-radius-sm);
    color: var(--text-faint);
    font-weight: 500;
    flex-shrink: 0;
  }

  .journalit-reviewv2-missed-setup-tags {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    flex-wrap: wrap;
  }

  .journalit-reviewv2-missed-setup-tag {
    font-size: 10px;
    padding: 1px 6px;
    background: rgba(var(--color-blue-rgb), 0.12);
    color: var(--color-blue);
    border-radius: 3px;
    font-weight: 500;
    white-space: nowrap;
  }

  .journalit-reviewv2-missed-setup-overflow {
    font-size: 10px;
    padding: 1px 6px;
    background: rgba(var(--color-blue-rgb), 0.08);
    color: var(--text-muted);
    border-radius: 3px;
    font-weight: 500;
    cursor: help;
  }

  .journalit-reviewv2-missed-statuses {
    display: flex;
    align-items: center;
    gap: 6px;
    justify-content: flex-end;
    flex-wrap: wrap;
    flex-shrink: 0;
    margin-left: auto;
    padding-top: 1px;
  }

  .journalit-reviewv2-missed-reviewed-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--text-muted);
    white-space: nowrap;
  }

  .journalit-reviewv2-missed-reviewed-dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: var(--color-green, #4caf50);
    flex: 0 0 6px;
  }

  .journalit-reviewv2-missed-reviewed-text {
    display: block;
    font-size: 10px;
    line-height: 10px;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  .journalit-reviewv2-missed-details {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    margin-top: 6px;
  }

  .journalit-reviewv2-missed-detail-row {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .journalit-reviewv2-missed-detail-label {
    font-size: 10px;
    color: var(--text-faint);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    flex-shrink: 0;
  }

  .journalit-reviewv2-missed-detail-value {
    font-size: 11px;
    color: var(--text-normal);
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .journalit-reviewv2-missed-summary {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 6px;
  }

  .journalit-reviewv2-missed-summary-row {
    font-size: 11px;
    color: var(--text-muted);
    line-height: 1.35;
  }

  .journalit-reviewv2-missed-summary-label {
    font-weight: 600;
    color: var(--text-faint);
    margin-right: 4px;
  }

  .journalit-reviewv2-missed-summary-value {
    color: var(--text-muted);
  }

  .journalit-reviewv2-missed-day {
    margin-bottom: 12px;
  }

  .journalit-reviewv2-missed-day-title {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
    padding-bottom: 4px;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-reviewv2-missed-day-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .journalit-reviewv2-skeleton-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 12px 4px 12px;
  }

  .journalit-reviewv2-skeleton-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    justify-content: center;
    align-items: center;
  }

  .journalit-reviewv2-skeleton-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .journalit-reviewv2-skeleton-stars {
    display: flex;
    gap: 4px;
  }

  .journalit-review-widget-skeleton {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: 100%;
  }

  .journalit-review-widget-skeleton-accordion-header {
    align-items: center;
    background: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-m, 10px);
    display: flex;
    gap: 0.75rem;
    min-height: 48px;
    padding: 0.65rem 0.75rem;
  }

  .journalit-review-widget-skeleton-spacer {
    flex: 1 1 auto;
    min-width: 0.5rem;
  }

  .journalit-reviewv2-trade-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  
  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-image-wrapper {
    position: relative;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
  }

  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail {
    width: 100%;
    height: 100%;
    border-radius: 4px;
    overflow: hidden;
    border: 1px solid var(--background-modifier-border);
    background: var(--background-secondary);
  }

  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail .journalit-excalidraw-media,
  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail .journalit-excalidraw-media__embed {
    width: 100%;
    height: 100%;
    min-height: 100%;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail .excalidraw-svg,
  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail .excalidraw-embedded-img,
  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-preview-thumbnail svg {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
  }

  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-image-count-indicator {
    position: absolute;
    bottom: -4px;
    right: -4px;
    background: var(--background-primary);
    color: var(--text-muted);
    font-size: 10px;
    padding: 2px 4px;
    border-radius: 3px;
    border: 1px solid var(--background-modifier-border);
    font-weight: 600;
    line-height: 1;
    z-index: 1;
    pointer-events: none;
  }

  .journalit-reviewv2-table-wrapper .journalit-reviewv2-trade-no-image-icon {
    color: var(--text-faint);
  }

  
  .journalit-chart {
    padding: 0;
    background: transparent;
    border-radius: 0;
    min-height: 300px;
  }

  .journalit-chart h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-chart .chart-container {
    width: 100%;
    height: 100%;
    min-height: 250px;
    position: relative;
  }

  
  .journalit-pnl-chart,
  .journalit-drawdown-chart,
  .journalit-trades-chart {
    max-width: 900px;
  }

  
  .journalit-placeholder {
    padding: 2rem 1rem;
    text-align: center;
    color: var(--text-muted);
    font-style: italic;
    background: var(--background-primary-alt);
    border: 1px dashed var(--background-modifier-border);
    border-radius: var(--radius-m);
  }

  .journalit-placeholder .placeholder-icon {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    opacity: 0.5;
  }

  .journalit-placeholder .placeholder-text {
    font-size: 0.9rem;
    line-height: 1.6;
  }

  
  .journalit-images-widget {
    width: 100%;
  }

  .journalit-images-widget .journalit-carousel-delete {
    opacity: 0;
    pointer-events: none;
  }

  .journalit-images-widget .journalit-carousel-image-container:hover .journalit-carousel-delete,
  .journalit-images-widget .journalit-carousel-delete:focus-visible {
    opacity: 1;
    pointer-events: auto;
  }

  @media (hover: none), (any-pointer: coarse) {
    .journalit-images-widget .journalit-carousel-delete {
      opacity: 1;
      pointer-events: auto;
    }
  }

  .journalit-reviewv2-images-skeleton-main {
    width: 100%;
    height: 200px;
    background: var(--background-secondary);
    border-radius: var(--radius-m);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
  }

  .journalit-reviewv2-images-skeleton-thumbs {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
  }

  .journalit-images-empty {
    padding: 2rem;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.9em;
  }

  .journalit-images-uploader {
    margin-top: 0.75rem;
  }

  
  .journalit-images-uploader.disabled-preview {
    pointer-events: none;
    opacity: 0.7;
    cursor: default;
  }

  .journalit-images-uploader.disabled-preview .journalit-image-upload-file-area {
    cursor: default;
  }

  
  @media (max-width: 768px) {
    .journalit-header .header-stats {
      flex-direction: column;
      gap: 0.5rem;
    }

    .journalit-trades .trade-table {
      font-size: 0.8rem;
    }

    .journalit-trades .trade-table th,
    .journalit-trades .trade-table td {
      padding: 0.35rem;
    }

    .journalit-chart {
      min-height: 250px;
    }

    .journalit-chart .chart-container {
      min-height: 200px;
    }
  }

  
  .journalit-reviewv2-bestworst-grid {
    display: grid;
    gap: 1rem;
  }

  .journalit-reviewv2-bestworst-grid--both {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .journalit-reviewv2-bestworst-grid--single {
    grid-template-columns: minmax(0, 1fr);
  }

  @container journalit-widget (max-width: 679px) {
    .journalit-reviewv2-bestworst-grid--both {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @container journalit-widget (max-width: 399px) {
    .journalit-reviewv2-bestworst-card {
      flex-direction: column;
      gap: 0.5rem;
    }

    .journalit-reviewv2-bestworst-pnl-col {
      min-width: 0;
    }
  }

  .journalit-reviewv2-bestworst-label {
    font-size: 0.7rem;
    font-weight: 500;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0.25rem;
  }

  .journalit-reviewv2-bestworst-card {
    display: flex;
    align-items: stretch;
    min-height: 100px;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 1rem;
    border-radius: var(--radius-m);
    border: 1px solid var(--background-modifier-border);
    border-left-width: 3px;
    gap: 1rem;
    background: var(--background-primary);
    transition: background 0.15s ease;
  }

  .journalit-reviewv2-bestworst-card--positive {
    border-left-color: var(--text-success);
  }

  .journalit-reviewv2-bestworst-card--negative {
    border-left-color: var(--text-error);
  }

  .journalit-reviewv2-bestworst-card--interactive {
    cursor: pointer;
  }

  .journalit-reviewv2-bestworst-card--preview {
    cursor: default;
  }

  .journalit-reviewv2-bestworst-card--interactive:hover,
  .journalit-reviewv2-bestworst-card--interactive:focus-visible {
    background: var(--background-secondary);
  }

  .journalit-reviewv2-bestworst-empty-card {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100px;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 1rem;
    background: var(--background-primary);
    border-radius: var(--radius-m);
    border: 1px solid var(--background-modifier-border);
    text-align: center;
    color: var(--text-muted);
  }

  .journalit-reviewv2-bestworst-pnl-col {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 100px;
    flex-shrink: 0;
  }

  .journalit-reviewv2-bestworst-pnl {
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.2;
  }

  .journalit-reviewv2-bestworst-pnl--positive {
    color: var(--text-success);
  }

  .journalit-reviewv2-bestworst-pnl--negative {
    color: var(--text-error);
  }

  .journalit-reviewv2-bestworst-details {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    min-width: 0;
    gap: 0.25rem;
  }

  .journalit-reviewv2-bestworst-primary-row {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    flex-wrap: wrap;
    min-width: 0;
  }

  .journalit-reviewv2-bestworst-primary {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-normal);
    min-width: 0;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-reviewv2-bestworst-secondary {
    font-size: 0.8rem;
    font-weight: 400;
    color: var(--text-muted);
  }

  .journalit-reviewv2-bestworst-meta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .journalit-reviewv2-bestworst-meta-item {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    white-space: nowrap;
  }

  .journalit-reviewv2-bestworst-chips {
    display: flex;
    flex-wrap: nowrap;
    gap: 0.25rem;
    overflow: hidden;
  }

  .journalit-reviewv2-bestworst-chip {
    font-size: 0.65rem;
    padding: 0.125rem 0.375rem;
    border-radius: var(--journalit-radius-sm);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 120px;
    flex-shrink: 1;
    background: var(--background-secondary);
    color: var(--text-muted);
  }

  .journalit-reviewv2-bestworst-chip--setup {
    background: color-mix(in srgb, var(--interactive-accent) 15%, transparent);
    color: var(--text-accent);
  }

  .journalit-reviewv2-bestworst-chip--mistake {
    background: rgba(var(--color-red-rgb), 0.15);
    color: var(--text-error);
  }

  .journalit-reviewv2-bestworst-chip--overflow {
    background: var(--background-modifier-border);
    flex-shrink: 0;
  }

  .journalit-reviewv2-bestworst-wrapper {
    min-width: 0;
    width: 100%;
  }

  .journalit-reviewv2-bestworst-trade-meta {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .journalit-reviewv2-bestworst-chip-row {
    min-height: 1.125rem;
  }

  .journalit-game-performance-row:hover {
    background: var(--background-modifier-hover);
  }

  .journalit-reviewv2-mark-reviewed-button {
    box-sizing: border-box;
    height: var(--journalit-control-height);
    padding: 0 11px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    font-size: var(--font-ui-small);
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .journalit-reviewv2-mark-reviewed-button--reviewed {
    background: var(--journalit-control-secondary-fill);
    box-shadow: var(--journalit-control-secondary-shadow);
    color: var(--text-muted);
  }

  .journalit-reviewv2-mark-reviewed-button--pending {
    background: var(--journalit-control-primary-fill);
    box-shadow: var(--journalit-control-primary-shadow);
    color: var(--text-on-accent);
  }

  .journalit-reviewv2-mark-reviewed-button--reviewed:hover {
    background: var(--journalit-control-secondary-fill-hover);
    color: var(--text-normal);
  }

  .journalit-reviewv2-mark-reviewed-button--pending:hover {
    background: var(--journalit-control-primary-fill-hover);
    color: var(--text-on-accent);
  }

  .journalit-reviewv2-mark-reviewed-button--disabled {
    cursor: default;
    opacity: 0.7;
  }

  .journalit-reviewv2-mark-reviewed-button--disabled:hover {
    background: inherit;
  }

  .journalit-reviewv2-mark-reviewed-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-m);
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
  }

  .journalit-reviewv2-mark-reviewed-icon {
    flex-shrink: 0;
  }

  .journalit-reviewv2-mark-reviewed-icon--reviewed {
    color: var(--color-green);
  }

  .journalit-reviewv2-mark-reviewed-icon--pending {
    color: var(--text-muted);
  }

  .journalit-reviewv2-mark-reviewed-status-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .journalit-reviewv2-mark-reviewed-status-text {
    font-weight: 600;
    font-size: 0.9em;
    color: var(--text-normal);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .journalit-reviewv2-mark-reviewed-timestamp {
    font-size: 0.85em;
    color: var(--text-muted);
    margin-left: 0.75rem;
  }

  .reviewed-indicator {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    vertical-align: middle;
    cursor: pointer;
    opacity: 1;
    transition: opacity 0.15s ease;
  }

  .reviewed-indicator--disabled {
    cursor: default;
    opacity: 0.7;
  }

  button.journalit-native-button--unstyled.reviewed-indicator--disabled {
    cursor: default;
  }

  .reviewed-indicator:not(.reviewed-indicator--disabled):hover {
    opacity: 0.7;
  }

  .journalit-key-levels-importance {
    position: relative;
  }

  .journalit-key-levels-importance-button {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 0;
    background: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: 4px;
    cursor: pointer;
    min-width: 36px;
    width: 36px;
    height: 30px;
    min-height: 30px;
    line-height: 0;
  }

  .journalit-key-levels-importance--compact .journalit-key-levels-importance-button {
    justify-content: flex-start;
    width: calc(14px + 0.5rem);
    min-width: calc(14px + 0.5rem);
    height: 20px;
    min-height: 20px;
    border: 0;
    background: transparent;
    box-shadow: none;
  }

  .journalit-home-period-menu.journalit-key-levels-importance-dropdown--portal {
    position: fixed;
    top: var(--journalit-key-levels-menu-top);
    right: auto;
    bottom: auto;
    left: var(--journalit-key-levels-menu-left);
    transform: none;
    margin: 0;
    min-width: 150px;
    z-index: 20003;
  }

  .journalit-key-levels-importance-option {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 30px;
    padding: 6px 10px;
    cursor: pointer;
    font-size: 13px;
    text-align: left;
    color: var(--text-normal) !important;
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    border-radius: 0;
    box-shadow: none !important;
    appearance: none;
    -webkit-appearance: none;
  }

  .journalit-key-levels-importance-dropdown
    button.journalit-key-levels-importance-option {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 10px;
    color: var(--text-normal) !important;
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }

  .journalit-key-levels-importance-option-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    flex: 0 0 14px;
  }

  .journalit-key-levels-importance-option-icon svg {
    display: block;
  }

  .journalit-key-levels-importance-option-label {
    font-size: var(--font-ui-smaller);
    line-height: 1.4;
  }

  .journalit-key-levels-importance-option:hover {
    background: var(--background-modifier-hover) !important;
    background-color: var(--background-modifier-hover) !important;
  }

  .journalit-key-levels-importance-dropdown
    button.journalit-key-levels-importance-option:hover {
    background: var(--background-modifier-hover) !important;
    background-color: var(--background-modifier-hover) !important;
  }

  .journalit-key-levels-importance-option--selected {
    background: transparent !important;
    background-color: transparent !important;
    color: var(--text-normal) !important;
  }

  .journalit-key-levels-remove-button {
    min-height: 0;
    height: auto;
    margin: 0;
    padding: 0;
    background: transparent;
    border: none;
    box-shadow: none;
    color: var(--text-muted);
    cursor: pointer;
    font-size: 0.9rem;
    line-height: 1;
    opacity: 0.5;
    transition: opacity 0.15s ease;
  }

  .journalit-key-levels-remove-button:hover {
    opacity: 1;
  }

  .journalit-reviewv2-chart-container {
    overflow: visible;
  }

  .journalit-reviewv2-chart-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 8px 12px 4px 12px;
  }

  .journalit-reviewv2-chart-title {
    font-size: 0.7rem;
    font-weight: 500;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    text-align: center;
  }

  .journalit-previous-drc-reference {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--background-modifier-border);
    border-left: 3px solid var(--interactive-accent);
    border-radius: 10px;
    background: color-mix(in srgb, var(--background-secondary-alt) 35%, transparent);
  }

  .journalit-previous-drc-reference-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--background-modifier-border);
    background: color-mix(in srgb, var(--background-secondary) 45%, transparent);
  }

  .journalit-previous-drc-reference-title-group {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .journalit-previous-drc-reference-kicker {
    font-size: 0.68rem;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .journalit-previous-drc-reference-date {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-normal);
  }

  .journalit-previous-drc-reference-link {
    flex: 0 0 auto;
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--text-accent);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    cursor: pointer;
  }

  button.journalit-native-button--unstyled.journalit-previous-drc-reference-link {
    flex: 0 0 auto;
    color: var(--text-accent);
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  button.journalit-native-button--unstyled.journalit-previous-drc-reference-date {
    color: var(--text-normal);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .journalit-previous-drc-reference-link:hover,
  .journalit-previous-drc-reference-link:focus-visible {
    color: var(--text-accent-hover);
    text-decoration: underline;
    outline: none;
  }

  .journalit-previous-drc-reference-body {
    padding: 0.75rem 1rem 1rem;
  }

  .journalit-previous-drc-reference-body > section:first-child > :is(h1, h2, h3, h4, h5, h6):first-child {
    margin-top: 0;
  }

  .journalit-previous-drc-rendered-markdown {
    opacity: 0.92;
  }

  .journalit-reviewv2-chart-body {
    padding: 8px 8px 0 8px;
  }

  .journalit-reviewv2-chart-body--compact {
    padding: 0.5rem;
  }

  .journalit-reviewv2-chart-frame {
    height: var(--reviewv2-chart-height, 250px);
    overflow: visible;
  }

  .journalit-reviewv2-chart-body {
    overflow: visible;
  }

  .journalit-reviewv2-chart-empty {
    padding: 1rem;
    text-align: center;
    color: var(--text-muted);
  }

  .journalit-reviewv2-chart-empty--small {
    font-size: 0.85rem;
  }

  .journalit-reviewv2-directional-container {
    display: flex;
    gap: 1rem;
  }

  .journalit-reviewv2-directional-container--row {
    flex-direction: row;
  }

  .journalit-reviewv2-directional-container--column {
    flex-direction: column;
  }

  .journalit-reviewv2-directional-section {
    min-width: 0;
    overflow: hidden;
  }

  .journalit-reviewv2-directional-container--row .journalit-reviewv2-directional-section {
    flex: 1 1 50%;
  }

  .journalit-reviewv2-directional-container--column .journalit-reviewv2-directional-section {
    flex: 1 1 auto;
  }

  .journalit-reviewv2-chart-skeleton {
    position: relative;
    height: var(--reviewv2-chart-height, 250px);
  }

  .journalit-reviewv2-chart-skeleton-axis {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 25px;
    width: 35px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .journalit-reviewv2-chart-skeleton-bars {
    margin-left: 40px;
    height: calc(100% - 25px);
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    gap: var(--reviewv2-chart-bar-gap, 4px);
  }

  .journalit-reviewv2-chart-skeleton-xline {
    position: absolute;
    bottom: 20px;
    left: 40px;
    right: 0;
    height: 1px;
    background: var(--background-modifier-border);
  }

  .journalit-reviewv2-chart-skeleton-xlabels {
    position: absolute;
    bottom: 0;
    left: 40px;
    right: 0;
    display: flex;
    justify-content: space-around;
  }

  .journalit-reviewv2-chart-skeleton-xlabels--between {
    justify-content: space-between;
  }

  .journalit-reviewv2-chart-skeleton-xlabels--wide {
    left: 45px;
  }

  .journalit-reviewv2-chart-skeleton-wave {
    margin-left: 40px;
    height: 100%;
    padding-bottom: 20px;
  }

  .journalit-reviewv2-chart-skeleton-wave--wide {
    margin-left: 45px;
  }

  .journalit-reviewv2-chart-skeleton-wave-fill {
    opacity: 0.3;
  }

  .journalit-reviewv2-chart-skeleton-wave-line {
    opacity: 0.6;
  }

  .journalit-reviewv2-table-container {
    overflow-x: auto;
    overflow-y: hidden;
  }

  .journalit-reviewv2-table-container--chart {
    margin-top: 0.25rem;
  }

  .journalit-reviewv2-table {
    width: 100%;
    border-collapse: collapse;
  }

  .journalit-reviewv2-table-header-cell {
    padding: 0.4rem 0.5rem;
    text-align: center;
    vertical-align: middle;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 1px solid var(--background-modifier-border);
    background: var(--background-secondary);
  }

  .journalit-reviewv2-table-cell {
    padding: 0.35rem 0.5rem;
    font-size: 0.875rem;
    color: var(--text-normal);
    border-bottom: 1px solid var(--background-modifier-border-hover);
    text-align: center;
    vertical-align: middle;
  }

  .journalit-reviewv2-table-cell--positive {
    color: var(--text-success);
  }

  .journalit-reviewv2-table-cell--negative {
    color: var(--text-error);
  }

  .journalit-reviewv2-table-cell--emphasis {
    font-weight: 600;
  }

  .journalit-reviewv2-invalid-context {
    padding: 0.75rem 1rem;
    margin: 0.5rem 0;
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
    border-radius: 4px;
    color: var(--text-muted);
    font-size: 0.9em;
  }

  .journalit-reviewv2-invalid-context-title {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }

  .journalit-reviewv2-invalid-context-reason {
    font-size: 0.85em;
    opacity: 0.8;
  }

  .journalit-key-levels-widget {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: stretch;
    gap: 1rem;
    overflow: visible;
  }

  @container journalit-widget (max-width: 459px) {
    .journalit-key-levels-widget {
      grid-template-columns: 1fr;
    }
  }

  .key-levels-section {
    display: flex;
    flex-direction: column;
    border: 1px dashed var(--background-modifier-border);
    border-radius: 8px;
    padding: 0;
    background: transparent;
    overflow: visible;
  }

  .key-levels-section-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin: 0;
    padding: 0.75rem 1rem;
    border-bottom: 1px dashed var(--background-modifier-border);
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .key-levels-section--support .key-levels-section-header {
    color: var(--color-green);
  }

  .key-levels-section--resistance .key-levels-section-header {
    color: var(--color-red);
  }

  .key-levels-section-body {
    flex: 1;
    padding: 0 1rem;
  }

  .key-levels-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0;
    border-bottom: 1px dotted var(--background-modifier-border-hover);
  }

  .key-levels-item--last {
    border-bottom: none;
  }

  .key-levels-item-content {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .key-levels-price {
    font-weight: 500;
    font-family: var(--font-monospace);
    font-size: 0.9rem;
    line-height: 1.4;
    color: var(--text-normal);
  }

  .journalit-key-levels-widget button.key-levels-price {
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    text-align: inherit;
  }

  .key-levels-price--editable {
    cursor: text;
  }

  button.journalit-native-button--unstyled.key-levels-price--editable {
    color: var(--text-normal);
    font-family: var(--font-monospace);
    font-size: 0.9rem;
    font-weight: 500;
    line-height: 1.4;
    cursor: text;
  }

  .key-levels-price--editable:hover {
    color: var(--text-normal);
    text-decoration: underline;
    text-decoration-style: dotted;
    text-underline-offset: 0.2rem;
  }

  .key-levels-edit-field {
    width: 6.5rem;
  }

  .key-levels-edit-field input.input.key-levels-edit-input {
    font-family: var(--font-monospace);
  }

  .key-levels-source-tag,
  .journalit-key-levels-widget button.key-levels-source-tag {
    appearance: none !important;
    min-height: 0 !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0.05rem 0.32rem !important;
    border: 1px solid var(--background-modifier-border) !important;
    border-radius: var(--journalit-radius-sm) !important;
    box-shadow: none !important;
    color: var(--text-muted) !important;
    background: transparent !important;
    background-color: transparent !important;
    font-size: 0.65rem;
    font-weight: 600;
    line-height: 1.25;
    text-transform: none;
    letter-spacing: 0;
  }

  .key-levels-source-tag--clickable {
    cursor: pointer;
  }

  .key-levels-source-tag--clickable:hover {
    border-color: var(--interactive-accent) !important;
    color: var(--text-accent) !important;
  }

  .key-levels-empty {
    padding: 1rem;
    text-align: center;
    color: var(--text-faint);
    font-size: 0.85rem;
    font-style: italic;
  }

  .key-levels-input-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border-top: 1px dashed var(--background-modifier-border);
    background: var(--background-secondary);
    border-radius: 0 0 8px 8px;
  }

  .key-levels-input-field {
    flex: 1;
    min-width: 0;
  }

  
  .journalit-key-levels-widget .key-levels-input-field input.input {
    height: 30px;
  }

  .key-levels-add-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 36px;
    height: 30px;
    min-width: 36px;
    min-height: 30px;
    color: var(--text-accent);
    cursor: pointer;
  }

  .key-levels-add-button:disabled {
    color: var(--text-faint);
    cursor: not-allowed;
  }

  .key-levels-flag {
    margin-right: 0.5rem;
    flex-shrink: 0;
  }

  .key-levels-flag--high {
    color: var(--color-red);
  }

  .key-levels-flag--medium {
    color: var(--color-orange);
  }

  .key-levels-flag--low {
    color: var(--color-blue);
  }

  .key-levels-flag--default {
    color: var(--text-faint);
  }

  .key-levels-arrow {
    flex-shrink: 0;
  }

  
  .journalit-key-levels-groups {
    display: flex;
    flex-direction: column;
    gap: var(--journalit-space-6);
  }

  .journalit-key-levels-group > .journalit-key-levels-group-title {
    margin: 0 0 var(--journalit-space-3);
    font-size: var(--journalit-font-size-heading);
    font-weight: var(--journalit-font-weight-semibold);
    color: var(--journalit-text-normal);
  }

  .journalit-key-levels-group > .journalit-key-levels-group-title--no-group {
    color: var(--journalit-text-muted);
  }

  
  .journalit-key-levels-tabs-widget {
    display: flex;
    flex-direction: column;
    gap: var(--journalit-space-4);
  }

  .journalit-key-levels-tabbar {
    display: flex;
    align-items: center;
    gap: var(--journalit-space-1);
    height: 36px;
    min-width: 0;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-key-levels-tabs {
    position: relative;
    display: flex;
    flex: 0 1 auto;
    flex-wrap: nowrap;
    align-items: center;
    align-self: stretch;
    gap: var(--journalit-space-1);
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }

  .journalit-key-levels-tabs::-webkit-scrollbar {
    display: none;
  }

  
  .journalit-key-levels-tabs.is-overflowing {
    flex: 1 1 auto;
    padding-inline-end: 40px;
    mask-image: linear-gradient(to right, black calc(100% - 40px), transparent);
  }

  .journalit-key-levels-tab-wrap {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    align-self: stretch;
  }

  .journalit-key-levels-tabbar :is(
      button.journalit-key-levels-tab,
      button.journalit-key-levels-tabs-add,
      button.journalit-key-levels-tabs-all
    ) {
    display: inline-flex;
    align-items: center;
    gap: var(--journalit-space-2);
    width: auto;
    margin: 0;
    padding: 0 var(--journalit-space-3);
    border: 0;
    border-radius: var(--radius-s);
    background: transparent;
    box-shadow: none;
    color: var(--text-muted);
    font-size: var(--journalit-font-size-body);
    font-weight: var(--font-medium);
    line-height: var(--line-height-tight);
    white-space: nowrap;
    cursor: pointer;
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tab {
    height: 100%;
    border-radius: 0;
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tab:hover {
    color: var(--text-normal);
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tab.is-active {
    box-shadow: inset 0 -2px 0 var(--interactive-accent);
    color: var(--text-normal);
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tab:focus-visible {
    box-shadow: inset 0 0 0 2px var(--background-modifier-border-focus);
  }

  
  .journalit-key-levels-tabbar
    :is(
      .journalit-key-levels-tab-label,
      .journalit-key-levels-tab-count-number,
      .journalit-key-levels-tabs-add-label,
      .journalit-key-levels-tabs-all-label
    ) {
    display: block;
    line-height: var(--line-height-tight);
  }

  @supports (text-box: trim-both cap alphabetic) {
    .journalit-key-levels-tabbar
      :is(
        .journalit-key-levels-tab-label,
        .journalit-key-levels-tab-count-number,
        .journalit-key-levels-tabs-add-label,
        .journalit-key-levels-tabs-all-label
      ) {
      line-height: 1;
      text-box: trim-both cap alphabetic;
    }
  }

  .journalit-key-levels-tab-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 16px;
    height: 16px;
    padding: 0 5px;
    border-radius: var(--radius-l);
    background: var(--background-modifier-hover);
    color: var(--text-muted);
    font-weight: var(--font-normal);
  }

  .journalit-key-levels-tab-count-number {
    font-size: var(--font-ui-smaller);
    font-variant-numeric: tabular-nums;
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tab-more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin-left: calc(-1 * var(--journalit-space-2));
    padding: 0;
  }

  .journalit-key-levels-tabbar :is(
      button.journalit-key-levels-tabs-add,
      button.journalit-key-levels-tabs-all
    ) {
    flex-shrink: 0;
    gap: var(--journalit-space-1);
    height: 28px;
    padding: 0 var(--journalit-space-2);
    color: var(--text-faint);
  }

  .journalit-key-levels-tabbar :is(
      button.journalit-key-levels-tabs-add,
      button.journalit-key-levels-tabs-all
    ):hover {
    background: var(--background-modifier-hover);
    color: var(--text-normal);
  }

  .journalit-key-levels-tabbar button.journalit-key-levels-tabs-add--compact {
    justify-content: center;
    width: 28px;
    padding: 0;
  }

  .journalit-key-levels-tabbar .journalit-key-levels-group-field {
    flex-shrink: 0;
    width: 170px;
    margin: 0 var(--journalit-space-1);
  }

  .key-levels-skeleton-section {
    border: 1px dashed var(--background-modifier-border);
    border-radius: 8px;
    padding: 0;
    background: transparent;
  }

  .key-levels-skeleton-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin: 0;
    padding: 0.75rem 1rem;
    border-bottom: 1px dashed var(--background-modifier-border);
  }

  .key-levels-skeleton-header--support {
    color: var(--color-green);
  }

  .key-levels-skeleton-header--resistance {
    color: var(--color-red);
  }

  .key-levels-skeleton-title {
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .key-levels-skeleton-body {
    padding: 0.75rem 1rem;
  }

  .key-levels-skeleton-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0;
    border-bottom: 1px dotted var(--background-modifier-border-hover);
  }

  .key-levels-skeleton-row--last {
    border-bottom: none;
  }

  .key-levels-skeleton-row-content {
    display: flex;
    align-items: center;
  }

  .key-levels-skeleton-icon {
    margin-right: 0.5rem;
  }

  
  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table {
    display: table !important;
    margin: 0 !important;
    margin-inline: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    border-collapse: collapse !important;
    border-spacing: 0 !important;
    border: none !important;
    table-layout: fixed !important;
    text-align: center !important;
    background: transparent !important;
  }

  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > thead {
    display: table-header-group !important;
  }

  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > tbody {
    display: table-row-group !important;
  }

  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > thead > tr,
  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > tbody > tr {
    display: table-row !important;
    background: transparent !important;
  }

  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > thead > tr > th,
  .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table > tbody > tr > td {
    display: table-cell !important;
  }

  .journalit-widget .journalit-reviewv2-table-row.journalit-reviewv2-table-row {
    background: transparent !important;
  }

  .journalit-widget .journalit-reviewv2-table-header-cell.journalit-reviewv2-table-header-cell {
    padding: 0.4rem 0.5rem !important;
    text-align: center !important;
    vertical-align: middle !important;
    font-size: 0.75rem !important;
    font-weight: 600 !important;
    color: var(--text-muted) !important;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border: none !important;
    border-bottom: 1px solid var(--background-modifier-border) !important;
    background: var(--background-secondary) !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell.journalit-reviewv2-table-cell {
    padding: 0.35rem 0.5rem !important;
    font-size: 0.875rem !important;
    color: var(--text-normal) !important;
    border: none !important;
    border-bottom: 1px solid var(--background-modifier-border-hover) !important;
    text-align: center !important;
    vertical-align: middle !important;
    background: transparent !important;
  }

  .journalit-widget .journalit-reviewv2-table-header-cell.journalit-reviewv2-align-left,
  .journalit-widget .journalit-reviewv2-table-cell.journalit-reviewv2-align-left {
    text-align: left !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell--positive.journalit-reviewv2-table-cell--positive {
    color: var(--text-success) !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell--negative.journalit-reviewv2-table-cell--negative {
    color: var(--text-error) !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell--emphasis.journalit-reviewv2-table-cell--emphasis {
    font-weight: 600;
  }

  .journalit-widget .journalit-reviewv2-table-cell--muted.journalit-reviewv2-table-cell--muted {
    color: var(--text-muted) !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-table-header-cell.journalit-reviewv2-table-header-cell {
    padding-left: 0.2rem !important;
    padding-right: 0.2rem !important;
    font-size: 0.68rem !important;
    letter-spacing: 0.1px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-images {
    width: 11% !important;
    min-width: 70px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-ticker {
    width: 12% !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-pnl {
    width: 14% !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-account {
    width: 16% !important;
    min-width: 120px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-setup {
    width: 10% !important;
    min-width: 64px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-mistakes {
    width: 12% !important;
    min-width: 86px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-table-row {
    height: 42px !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-table-cell.journalit-reviewv2-table-cell {
    height: 42px !important;
    max-height: 42px !important;
    overflow: hidden !important;
    white-space: nowrap !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-col-images.journalit-reviewv2-col-images {
    padding-top: 1px !important;
    padding-bottom: 1px !important;
    text-align: center !important;
  }

  .journalit-widget.journalit-trades .journalit-reviewv2-trade-image-wrapper {
    width: 28px !important;
    height: 28px !important;
  }

  
  .journalit-widget .journalit-reviewv2-table-cell.journalit-reviewv2-game-grade--a {
    color: var(--journalit-review-grade-a, var(--text-success)) !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell.journalit-reviewv2-game-grade--b {
    color: var(--journalit-review-grade-b, var(--text-warning, gold)) !important;
  }

  .journalit-widget .journalit-reviewv2-table-cell.journalit-reviewv2-game-grade--c {
    color: var(--journalit-review-grade-c, var(--text-error)) !important;
  }

  @container journalit-widget (max-width: 639px) {
    .journalit-widget .journalit-reviewv2-table:not(.journalit-reviewv2-table--fit) {
      table-layout: auto;
      width: max-content;
      min-width: 100%;
      max-width: none;
    }

    .journalit-widget .journalit-reviewv2-table:not(.journalit-reviewv2-table--fit) .journalit-reviewv2-table-header-cell,
    .journalit-widget .journalit-reviewv2-table:not(.journalit-reviewv2-table--fit) .journalit-reviewv2-table-cell {
      width: auto;
      max-width: none;
      white-space: nowrap;
    }

    .journalit-widget .journalit-reviewv2-table-header-cell.journalit-reviewv2-table-header-cell {
      letter-spacing: 0.2px;
    }

    .journalit-widget .journalit-reviewv2-table-wrapper:not(.journalit-reviewv2-table-container--fit),
    .journalit-widget .journalit-reviewv2-table-container:not(.journalit-reviewv2-table-container--fit) {
      overflow-x: auto;
      overflow-y: hidden;
      overscroll-behavior-x: contain;
    }

    .journalit-reviewv2-pagination {
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.25rem 0.75rem;
    }

    .journalit-reviewv2-pagination-showing {
      min-width: 0;
    }
  }

  @supports (animation-timeline: scroll()) {
    @container journalit-widget (max-width: 639px) {
      .journalit-widget .journalit-reviewv2-table-wrapper:not(.journalit-reviewv2-table-container--fit),
      .journalit-widget .journalit-reviewv2-table-container:not(.journalit-reviewv2-table-container--fit) {
        mask-image: linear-gradient(
          to right,
          transparent,
          black var(--journalit-reviewv2-table-fade-start),
          black calc(100% - var(--journalit-reviewv2-table-fade-end)),
          transparent
        );
        animation: journalit-reviewv2-table-scroll-fade linear both;
        animation-timeline: scroll(self inline);
      }
    }
  }

  @container journalit-widget (max-width: 639px) {
    .journalit-widget .journalit-reviewv2-table-container--fit {
      overflow: visible;
    }

    .journalit-widget .weekly-review-trades-table .journalit-reviewv2-table--fit .journalit-reviewv2-col-images,
    .journalit-widget .weekly-review-trades-table .journalit-reviewv2-table--fit .journalit-reviewv2-col-account,
    .journalit-widget .weekly-review-trades-table .journalit-reviewv2-table--fit .journalit-reviewv2-col-setup,
    .journalit-widget .weekly-review-trades-table .journalit-reviewv2-table--fit .journalit-reviewv2-col-mistakes {
      display: none;
    }

    .journalit-widget .journalit-reviewv2-table.journalit-reviewv2-table--fit {
      table-layout: auto;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-header-cell,
    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-cell {
      min-width: 0;
      white-space: nowrap;
      padding-left: 0.25rem;
      padding-right: 0.25rem;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-header-cell {
      white-space: normal;
      overflow-wrap: normal;
      hyphens: none;
      font-size: 0.68rem;
      letter-spacing: 0;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-cell {
      font-size: 0.8125rem;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-cell--label {
      width: 100%;
      min-width: 2.5rem;
      white-space: normal;
      overflow-wrap: normal;
      hyphens: none;
    }

    .journalit-widget
      .journalit-reviewv2-table--fit
      .journalit-reviewv2-table-cell--label
      .tooltip-trigger {
      display: block;
      min-width: 0;
      max-width: 100%;
    }

    .journalit-widget .journalit-reviewv2-truncated-text--two-lines {
      display: -webkit-box;
      overflow: hidden;
      width: 0;
      min-width: 100%;
      white-space: normal;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      max-width: 100%;
      overflow-wrap: normal;
      hyphens: none;
      text-overflow: ellipsis;
    }
  }

  @container journalit-widget (max-width: 309px) {
    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-header-cell,
    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-cell {
      padding-left: 0.1rem;
      padding-right: 0.1rem;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-header-cell {
      font-size: 0.625rem;
    }

    .journalit-widget .journalit-reviewv2-table--fit .journalit-reviewv2-table-cell {
      font-size: 0.75rem;
    }
  }

  @property --journalit-reviewv2-table-fade-start {
    syntax: '<length>';
    inherits: false;
    initial-value: 0px;
  }

  @property --journalit-reviewv2-table-fade-end {
    syntax: '<length>';
    inherits: false;
    initial-value: 0px;
  }

  @keyframes journalit-reviewv2-table-scroll-fade {
    0% {
      --journalit-reviewv2-table-fade-start: 0px;
      --journalit-reviewv2-table-fade-end: 40px;
    }

    8% {
      --journalit-reviewv2-table-fade-start: 40px;
    }

    92% {
      --journalit-reviewv2-table-fade-end: 40px;
    }

    100% {
      --journalit-reviewv2-table-fade-start: 40px;
      --journalit-reviewv2-table-fade-end: 0px;
    }
  }

  .review-context-fields {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .review-context-fields-inherited {
    display: flex;
    flex-direction: column;
    padding: 0;
    border: none;
    border-radius: 0;
    background: transparent;
  }

  
  .review-context-fields-inherited-header {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    gap: var(--journalit-space-3);
    height: 0;
  }

  .review-context-fields button.journalit-reviewv2-context-action {
    appearance: none;
    display: inline-flex;
    align-items: center;
    width: auto;
    height: auto;
    min-height: var(--journalit-control-height);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: none;
    color: var(--text-faint);
    font: inherit;
    font-size: var(--font-ui-smaller);
    font-weight: 500;
    cursor: pointer;
  }

  .review-context-fields button.journalit-reviewv2-context-action:hover,
  .review-context-fields button.journalit-reviewv2-context-action:focus-visible {
    background: none;
    box-shadow: none;
    color: var(--text-accent);
  }

  
  .review-context-fields-read {
    display: flex;
    flex-direction: column;
  }

  .review-context-fields-facts {
    display: flex;
    flex-wrap: wrap;
    gap: var(--journalit-space-2) var(--journalit-space-6);
    margin: var(--journalit-space-1) 0 var(--journalit-space-1);
    padding: var(--journalit-space-3) 0;
    border-top: 1px solid var(--background-modifier-border);
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .review-context-fields-fact {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--journalit-space-2);
    min-width: 0;
  }

  .review-context-fields-fact-label {
    color: var(--text-muted);
    font-size: var(--font-ui-small);
  }

  .review-context-fields-fact-value {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    padding: 1px 8px;
    border-radius: var(--radius-s);
    background: var(--background-modifier-hover);
    color: var(--text-normal);
    font-size: var(--font-ui-small);
    font-weight: 600;
  }

  .review-context-fields-fact-source {
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
    font-weight: 500;
  }

  .review-context-fields-fact-trail {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 var(--journalit-space-2);
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
  }

  .review-context-fields-fact-past + .review-context-fields-fact-past::before {
    content: '·';
    margin-right: var(--journalit-space-2);
  }

  .review-context-fields-fact-past .review-context-fields-source-link {
    display: inline;
    color: inherit;
    font-size: inherit;
  }

  .review-context-fields-read .review-context-fields-field-group {
    padding: var(--journalit-space-3) 0 var(--journalit-space-2);
  }

  .review-context-fields-field-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--journalit-space-3);
    margin-bottom: var(--journalit-space-1);
  }

  .review-context-fields-field-heading button.journalit-reviewv2-context-action {
    min-height: 0;
  }

  .review-context-fields-read .review-context-fields-inherited-label {
    margin: 0;
    color: var(--text-normal);
    font-size: var(--h4-size, 1.1em);
    font-weight: 600;
    line-height: 1.3;
  }

  .review-context-fields-rail {
    margin: 0 0 var(--journalit-space-3);
    padding: 2px 0 2px var(--journalit-space-4);
    border-left: 2px solid var(--background-modifier-border-hover);
    color: var(--text-muted);
    font-size: 0.94em;
    line-height: 1.5;
  }

  .review-context-fields-peek + .review-context-fields-peek {
    margin-top: 3px;
  }

  .review-context-fields-peek-row {
    display: flex;
    align-items: baseline;
    gap: var(--journalit-space-2);
    min-width: 0;
  }

  .review-context-fields-rail button.journalit-reviewv2-context-chevron,
  .review-context-fields-rail button.journalit-reviewv2-context-preview {
    appearance: none;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: none;
    font: inherit;
    line-height: inherit;
    text-align: left;
    cursor: pointer;
  }

  .review-context-fields-rail button.journalit-reviewv2-context-chevron {
    display: inline-block;
    flex: none;
    width: 0.6em;
    color: var(--text-faint);
    transition: transform 120ms ease;
  }

  .review-context-fields-peek.is-open button.journalit-reviewv2-context-chevron {
    transform: rotate(90deg);
  }

  .review-context-fields-rail button.journalit-reviewv2-context-chevron:hover,
  .review-context-fields-rail button.journalit-reviewv2-context-chevron:focus-visible {
    background: none;
    color: var(--text-normal);
  }

  .review-context-fields-rail .review-context-fields-peek-source {
    flex: none;
    min-width: 6.4em;
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
    font-weight: 600;
    letter-spacing: 0.05em;
    line-height: inherit;
    text-transform: uppercase;
    white-space: nowrap;
  }

  
  .review-context-fields-rail button.journalit-reviewv2-context-preview {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    color: var(--text-faint);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .review-context-fields-rail button.journalit-reviewv2-context-preview:hover {
    background: none;
    color: var(--text-muted);
  }

  .review-context-fields-peek-body {
    margin: 0 0 var(--journalit-space-2);
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .review-context-fields-peek:last-child .review-context-fields-peek-body {
    margin-bottom: 0;
  }

  .review-context-fields-peek-body.is-indented {
    padding-left: calc(0.6em + var(--journalit-space-2));
  }

  .review-context-fields-peek-body.is-empty,
  .review-context-fields-own.is-empty .review-context-fields-own-value {
    color: var(--text-faint);
  }

  .review-context-fields-own {
    color: var(--text-normal);
    line-height: 1.6;
  }

  .review-context-fields-own-value {
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .review-context-fields-own-source {
    display: block;
    margin-bottom: 1px;
    color: var(--text-faint);
    font-size: var(--font-ui-smaller);
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .review-context-fields-by-field {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .review-context-fields-field-group {
    padding: var(--journalit-space-2) 0;
  }

  .review-context-fields-field-chain {
    display: flex;
    flex-direction: column;
    gap: 0;
    min-width: 0;
  }

  .review-context-fields-field-entry,
  .review-context-fields-source-status-row {
    display: grid;
    grid-template-columns: 3.25rem minmax(0, 1fr);
    gap: 0.55rem;
    align-items: baseline;
    min-width: 0;
    padding: 3px 0;
  }

  
  .review-context-fields-field-entry--editing {
    align-items: start;
  }

  .review-context-fields-field-entry--editing .review-context-fields-source-label {
    line-height: var(--journalit-control-height);
  }

  .review-context-fields-source-link {
    appearance: none;
    margin: 0;
    box-shadow: none;
    cursor: pointer;
  }

  .review-context-fields-source-label,
  .review-context-fields-source-link {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    width: fit-content;
    height: auto;
    min-height: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-muted);
    font: inherit;
    font-size: var(--font-ui-smaller);
    font-weight: 500;
    line-height: 1.35;
  }

  .review-context-fields-source-link:hover,
  .review-context-fields-source-link:focus-visible {
    background: none;
    color: var(--text-normal);
    text-decoration: underline;
    text-underline-offset: 0.18rem;
  }

  .review-context-fields-source-status {
    color: var(--text-muted);
    font-size: 0.85rem;
    padding: 0;
    text-align: left;
    font-style: italic;
  }

  .review-context-fields-inherited-label {
    margin-bottom: 2px;
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    font-weight: 500;
    letter-spacing: 0;
    line-height: 1.25;
    text-transform: none;
    white-space: normal;
  }

  .review-context-fields-inherited-label::after {
    content: '';
  }

  .review-context-fields-inherited-value {
    color: var(--text-normal);
    font-size: 0.9rem;
    line-height: 1.4;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .review-context-fields-inherited-value--local::after {
    content: '';
  }

  .review-context-fields-source-statuses {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding-top: 0;
    border-top: none;
  }

  .review-context-fields-inline-control {
    width: 100%;
    min-width: 0;
  }

  .review-context-fields-inline-control :is(label, .label) {
    display: none;
  }

  .review-context-fields-inline-control :is(.inputContainer, .selectContainer, .combobox-container) {
    width: 100%;
  }

  .review-context-fields-inline-control :is(input.input, textarea.input, .select) {
    width: 100%;
    min-width: min(18rem, 100%);
  }

  
  .review-context-fields-inline-control textarea.input {
    field-sizing: content;
    max-height: 20rem;
    resize: none;
  }

  @container journalit-widget (max-width: 559px) {
    .review-context-fields-field-group,
    .review-context-fields-field-entry,
    .review-context-fields-source-status-row {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }
  }

  .review-context-fields-local-groups {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .review-context-fields-local-group {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .review-context-fields-local-group-title {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    min-height: var(--journalit-control-height);
    color: var(--text-normal);
    font-size: var(--font-ui-medium);
    font-weight: 600;
    letter-spacing: 0;
    line-height: 1.3;
    text-transform: none;
  }

  .review-context-fields-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    column-gap: 1rem;
    row-gap: 0;
    padding: 0;
    background: transparent;
    border-radius: 0;
  }

  .review-context-fields-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-muted);
    padding: 2rem;
    text-align: center;
    font-size: 0.9em;
  }

  .review-context-fields-empty p {
    margin: 0;
  }

  .review-context-fields-error {
    color: var(--text-error);
  }

  .journalit-weekly-drc-context {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    cursor: default;
  }

  .journalit-weekly-drc-days {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .journalit-review-scroll-anchor-disabled {
    overflow-anchor: none;
  }

  .journalit-weekly-drc-summary {
    cursor: pointer;
    user-select: none;
    transition: background-color 150ms ease-out;
    background: var(--background-primary);
  }

  .journalit-weekly-drc-summary--sticky-clone {
    background: var(--background-primary);
    border-top: 1px solid var(--background-modifier-border);
    border-right: 1px solid var(--background-modifier-border);
    border-bottom: 1px solid var(--background-modifier-border);
    border-left: 3px solid var(--interactive-accent);
    border-radius: 10px 10px 0 0;
    box-shadow: 0 0 0 4px var(--background-primary), var(--shadow-s);
  }

  .journalit-sticky-header-clone.journalit-weekly-drc-summary--sticky-clone {
    background: transparent;
    border: 0;
    box-shadow: none;
  }

  .journalit-weekly-drc-summary--sticky-clone:hover {
    background: var(--background-primary);
  }

  .journalit-weekly-drc-summary--sticky-clone.journalit-previous-drc-reference-header {
    padding-top: 0.65rem;
    padding-bottom: 0.65rem;
  }

  .journalit-weekly-drc-summary:hover {
    background: var(--background-primary);
  }

  .journalit-weekly-drc-day--accordion .journalit-weekly-drc-summary[data-expanded="true"] {
    box-shadow: 0 1px 0 var(--background-modifier-border);
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-summary,
  .journalit-weekly-drc-summary--sticky-clone,
  .journalit-weekly-drc-context .journalit-weekly-drc-accordion-indicator,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-accordion-indicator,
  .journalit-weekly-drc-context .journalit-weekly-drc-header-spacer {
    cursor: pointer !important;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-reference-date-link,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-reference-date-link {
    display: inline-flex;
    width: max-content;
    max-width: max-content;
    flex: 0 0 auto;
    cursor: pointer !important;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 3px;
    transition: color 150ms ease-out, text-decoration-color 150ms ease-out;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-reference-date-link:hover,
  .journalit-weekly-drc-context .journalit-weekly-drc-reference-date-link:focus-visible,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-reference-date-link:hover,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-reference-date-link:focus-visible {
    color: var(--text-accent);
    text-decoration-color: currentColor;
  }

  .journalit-weekly-drc-header-actions {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    flex: 0 0 auto;
  }

  .journalit-weekly-drc-header-spacer {
    flex: 1 1 auto;
    align-self: stretch;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    box-sizing: border-box;
    min-height: var(--journalit-control-height);
    padding: 0 10px;
    border: 0;
    border-radius: var(--journalit-control-radius);
    background: var(--journalit-control-secondary-fill) !important;
    color: var(--text-normal);
    box-shadow: var(--journalit-control-secondary-shadow) !important;
    font-size: var(--font-ui-small);
    font-weight: 500;
    line-height: 1;
    cursor: pointer !important;
    transition: border-color 150ms ease-out, color 150ms ease-out, background-color 150ms ease-out;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button:hover:not(:disabled),
  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button:focus-visible:not(:disabled),
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button:hover:not(:disabled),
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button:focus-visible:not(:disabled),
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button:hover:not(:disabled),
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button:focus-visible:not(:disabled) {
    border-color: var(--interactive-accent);
    background: var(--background-secondary) !important;
    color: var(--text-normal);
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button--reviewed,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button--reviewed,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button--reviewed {
    border-color: var(--color-green);
    color: var(--color-green);
    background: transparent !important;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button--reviewed:hover:not(:disabled),
  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button--reviewed:focus-visible:not(:disabled),
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button--reviewed:hover:not(:disabled),
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button--reviewed:focus-visible:not(:disabled),
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button--reviewed:hover:not(:disabled),
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button--reviewed:focus-visible:not(:disabled) {
    border-color: var(--color-green);
    color: var(--color-green);
    background: transparent !important;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-button:disabled,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-button:disabled,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-button:disabled {
    opacity: 0.8;
    cursor: default !important;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-icon,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-icon,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border: 1.5px solid currentColor;
    border-radius: 999px;
    flex: 0 0 auto;
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-icon--reviewed,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-icon--reviewed,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-icon--reviewed {
    background: var(--color-green);
    border-color: var(--color-green);
    color: var(--background-primary);
  }

  .journalit-weekly-drc-context .journalit-weekly-drc-mark-reviewed-icon > svg,
  .journalit-weekly-drc-summary--sticky-clone .journalit-weekly-drc-mark-reviewed-icon > svg,
  .journalit-sticky-header-clone .journalit-weekly-drc-mark-reviewed-icon > svg {
    width: 10px;
    height: 10px;
    fill: none;
    stroke: currentColor;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .journalit-weekly-drc-accordion-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
    color: var(--text-muted);
  }

  button.journalit-native-button--unstyled.journalit-weekly-drc-accordion-indicator {
    width: 16px;
    height: 16px;
    color: var(--text-muted);
  }

  .journalit-weekly-drc-accordion-indicator > svg {
    transition: transform 250ms ease-in-out;
  }

  .journalit-weekly-drc-day--accordion .journalit-weekly-drc-summary[data-expanded="false"] .journalit-weekly-drc-accordion-indicator > svg {
    transform: rotate(-90deg);
  }

  .journalit-weekly-drc-summary .journalit-previous-drc-reference-title-group,
  .journalit-weekly-drc-summary--sticky-clone .journalit-previous-drc-reference-title-group {
    margin-left: 8px;
    flex: 0 0 auto;
    width: max-content;
    max-width: max-content;
  }

  .journalit-weekly-drc-day .journalit-previous-drc-reference-date,
  .journalit-weekly-drc-summary--sticky-clone .journalit-previous-drc-reference-date {
    font-size: 0.74rem;
    font-weight: 700;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .journalit-weekly-drc-day .journalit-previous-drc-reference-header {
    padding-top: 0.65rem;
    padding-bottom: 0.65rem;
  }

  .journalit-weekly-drc-day .journalit-previous-drc-reference-body {
    padding-top: 1rem;
  }

  .journalit-weekly-drc-day .journalit-previous-drc-reference-body > section:first-child > :is(h1, h2, h3, h4, h5, h6):first-child {
    margin-top: 0;
  }

  .journalit-trade-review-widget {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .journalit-trade-review-card-list {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .journalit-trade-review-card {
    overflow: clip;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-m);
    background: var(--background-primary);
  }

  .journalit-trade-review-card-header {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.7rem;
    width: 100%;
    min-height: 48px;
    padding: 0.65rem 0.8rem;
    border: 0;
    border-bottom: 1px solid transparent;
    background: transparent !important;
    background-color: transparent !important;
    color: var(--text-normal);
    box-shadow: none !important;
    font: inherit;
    text-align: left;
    cursor: default;
    appearance: none;
  }

  .journalit-trade-review-card-header-toggle {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  .journalit-trade-review-card-header .journalit-weekly-drc-mark-reviewed-button {
    position: relative;
    z-index: 1;
  }

  @container journalit-widget (max-width: 559px) {
    .journalit-trade-review-card-header {
      gap: 0.4rem 0.5rem;
      padding-inline: 0.6rem;
    }

    .journalit-trade-review-card-header .journalit-trade-review-card-chevron {
      order: 1;
      align-self: flex-start;
      margin-top: calc((0.95rem * 1.45 - 16px) / 2);
    }

    .journalit-trade-review-card-header .journalit-trade-review-card-title {
      order: 2;
      flex: 0 1 auto;
      min-width: 0;
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    .journalit-trade-review-card-header .journalit-trade-review-card-time {
      order: 3;
      flex: 1 1 auto;
      min-width: min-content;
      font-size: 0.85rem;
      line-height: calc(0.95rem * 1.45);
      white-space: normal;
    }

    .journalit-trade-review-card-time-part {
      white-space: nowrap;
    }

    .journalit-trade-review-card-header .journalit-trade-review-card-header-spacer {
      order: 4;
      flex: 0 0 100%;
      height: 0;
    }

    .journalit-trade-review-card-header .journalit-trade-review-card-outcome {
      order: 5;
      line-height: 1.45;
    }

    .journalit-trade-review-card-header button.journalit-icon-button.journalit-trade-review-open-note {
      order: 6;
    }

    .journalit-trade-review-card-header .journalit-weekly-drc-mark-reviewed-button {
      order: 7;
    }
  }


  .journalit-trade-review-card > .journalit-trade-review-card-header {
    background: transparent !important;
    background-color: transparent !important;
  }

  .journalit-trade-review-card-header:hover,
  .journalit-trade-review-card-header:focus-visible {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
  }

  .journalit-sticky-header-clone.journalit-trade-review-card-header--sticky-clone {
    container: journalit-widget / inline-size;
    background: var(--background-primary);
    border-top: 1px solid var(--background-modifier-border);
    border-right: 1px solid var(--background-modifier-border);
    border-bottom: 1px solid var(--background-modifier-border);
    border-left: 1px solid var(--background-modifier-border);
    border-radius: 10px 10px 0 0;
    box-shadow: 0 0 0 4px var(--background-primary), var(--shadow-s);
  }

  .journalit-sticky-header-clone.journalit-trade-review-card-header--sticky-clone
    .journalit-trade-review-card-header {
    border-bottom-color: transparent;
  }

  .journalit-trade-review-card-header[data-expanded="true"] {
    border-bottom-color: var(--background-modifier-border);
  }

  .journalit-trade-review-card-chevron {
    display: inline-flex;
    transition: transform 0.16s ease;
  }

  .journalit-trade-review-card-header[data-expanded="false"] .journalit-trade-review-card-chevron {
    transform: rotate(-90deg);
  }

  .journalit-trade-review-card-title {
    min-width: max-content;
    color: var(--text-normal);
    font-size: 0.95rem;
    font-weight: 650;
  }

  .journalit-trade-review-card-time {
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 0.9rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-trade-review-card-outcome {
    min-width: max-content;
    color: var(--text-muted);
    font-size: 0.95rem;
    font-weight: 700;
    white-space: nowrap;
  }

  .journalit-trade-review-card-outcome--positive {
    color: var(--color-green);
  }

  .journalit-trade-review-card-outcome--negative {
    color: var(--color-red);
  }

  .journalit-trade-review-card-outcome--muted {
    color: var(--text-muted);
  }

  .journalit-trade-review-card-header-spacer {
    flex: 1 1 auto;
  }

  .journalit-trade-review-card-body {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding: 0.85rem;
  }

  .journalit-trade-review-empty-media {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 160px;
    border: 1px dashed var(--background-modifier-border);
    border-radius: var(--radius-m);
    color: var(--text-muted);
    font-size: 0.9rem;
  }

  
  .journalit-trade-review-metrics {
    --journalit-trade-review-metric-columns: 6;
    --journalit-trade-review-metric-gap: 0.45rem;
    container-name: journalit-trade-review-metrics;
    container-type: inline-size;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--journalit-trade-review-metric-gap);
  }

  .journalit-trade-review-metrics--count-8 {
    --journalit-trade-review-metric-columns: 4;
  }

  .journalit-trade-review-metrics--count-10 {
    --journalit-trade-review-metric-columns: 5;
  }

  .journalit-trade-review-metric-card {
    align-items: center;
    background-color: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    display: flex;
    flex: 0 0
      calc(
        (
            100% - (var(--journalit-trade-review-metric-columns) - 1) *
              var(--journalit-trade-review-metric-gap)
          ) / var(--journalit-trade-review-metric-columns)
      );
    flex-direction: column;
    justify-content: center;
    min-height: 54px;
    min-width: 0;
    position: relative;
    padding: 0.45rem 0.5rem;
    text-align: center;
  }

  @container journalit-trade-review-metrics (max-width: 634px) {
    .journalit-trade-review-metric-card {
      --journalit-trade-review-metric-columns: 4;
    }
  }

  @container journalit-trade-review-metrics (max-width: 420px) {
    .journalit-trade-review-metric-card {
      --journalit-trade-review-metric-columns: 3;
    }
  }

  @container journalit-trade-review-metrics (max-width: 313px) {
    .journalit-trade-review-metric-card {
      --journalit-trade-review-metric-columns: 2;
    }
  }

  
  .journalit-trade-review-card
    .journalit-trade-review-metric-card
    button.journalit-trade-inline-trigger {
    justify-content: center;
    text-align: center;
  }

  .journalit-trade-review-metric-card .journalit-trade-inline-display {
    flex-wrap: nowrap;
    justify-content: center;
  }

  .journalit-trade-review-metric-card .journalit-trade-inline-hint {
    height: 18px;
    position: absolute;
    right: 2px;
    top: 2px;
  }

  .journalit-trade-review-metric-card.journalit-trade-review-metric-card--editing {
    align-items: stretch;
    flex-basis: 100%;
    padding: 0.5rem;
  }

  .journalit-trade-review-metric-label {
    color: var(--text-muted);
    font-size: 0.67rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1.15;
    margin-bottom: 0.16rem;
    text-transform: uppercase;
  }

  .journalit-trade-review-metric-value {
    color: var(--text-normal);
    font-size: 0.96rem;
    font-weight: 650;
    line-height: 1.2;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .journalit-trade-review-context {
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    overflow: hidden;
  }

  .journalit-trade-review-context-row {
    align-items: start;
    column-gap: 0.7rem;
    display: grid;
    grid-template-columns: minmax(5.75rem, 0.32fr) minmax(0, 1fr);
    min-height: 34px;
    padding: 0.45rem 0.6rem;
  }

  @container journalit-widget (max-width: 359px) {
    .journalit-trade-review-context-row {
      grid-template-columns: minmax(0, 1fr);
      row-gap: 0.2rem;
    }
  }

  .journalit-trade-review-context-row + .journalit-trade-review-context-row {
    border-top: 1px solid var(--background-modifier-border);
  }

  .journalit-trade-review-context-label {
    color: var(--text-muted);
    font-size: 0.76rem;
    font-weight: 650;
    line-height: 1.7;
  }

  .journalit-trade-review-context-values {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    min-width: 0;
  }

  
  .journalit-trade-review-context-text {
    color: var(--text-normal);
    font-size: 0.78rem;
    line-height: 1.7;
    min-width: 0;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  
  .journalit-trade-review-context-markdown {
    color: var(--text-normal);
    font-size: 0.78rem;
    line-height: 1.6;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-context-markdown > :first-child {
    margin-top: 0;
  }

  .journalit-trade-review-context-markdown > :last-child {
    margin-bottom: 0;
  }

  .journalit-trade-review-context-markdown :is(p, ul, ol, blockquote) {
    margin-block: 0.35em;
  }

  .journalit-trade-review-context-markdown :is(ul, ol) {
    padding-inline-start: 1.3em;
  }

  
  .journalit-trade-review-context-markdown.markdown-rendered
    :is(h1, h2, h3, h4, h5, h6) {
    font-size: 0.82rem;
    font-weight: 700;
    line-height: 1.4;
    margin-block: 0.75em 0.25em;
  }

  .journalit-trade-review-context-chip {
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--journalit-radius-sm);
    color: var(--text-normal);
    font-size: 0.72rem;
    font-weight: 550;
    line-height: 1.2;
    min-height: 22px;
    padding: 0.22rem 0.5rem;
    box-sizing: border-box;
    max-width: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }

  .journalit-trade-review-context-chip--account {
    background: var(--background-secondary);
  }

  .journalit-trade-review-context-chip--setup {
    background: rgba(var(--color-blue-rgb, 59, 130, 246), 0.12);
    border-color: rgba(var(--color-blue-rgb, 59, 130, 246), 0.45);
    color: var(--color-blue);
  }

  .journalit-trade-review-context-chip--mistakes {
    background: rgba(var(--color-red-rgb, 239, 68, 68), 0.1);
    border-color: rgba(var(--color-red-rgb, 239, 68, 68), 0.45);
    color: var(--color-red);
  }

  .journalit-trade-review-context-chip--tags {
    background: rgba(var(--color-purple-rgb, 139, 92, 246), 0.12);
    border-color: rgba(var(--color-purple-rgb, 139, 92, 246), 0.45);
    color: var(--color-purple);
  }

  .journalit-trade-review-context-empty {
    color: var(--text-faint);
    font-size: 0.78rem;
    line-height: 1.7;
  }

  .journalit-trade-review-more-context {
    border-radius: var(--radius-s);
  }

  .journalit-trade-review-more-context button.journalit-trade-review-more-context-toggle {
    align-items: center;
    background: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    box-shadow: none;
    color: var(--text-muted);
    cursor: pointer;
    display: flex;
    font-size: 0.76rem;
    font-weight: 650;
    gap: 0.4rem;
    min-height: 34px;
    padding: 0.45rem 0.6rem;
    text-align: left;
    width: 100%;
  }

  .journalit-trade-review-more-context--expanded button.journalit-trade-review-more-context-toggle {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .journalit-trade-review-more-context button.journalit-trade-review-more-context-toggle:hover,
  .journalit-trade-review-more-context button.journalit-trade-review-more-context-toggle:focus-visible {
    background: var(--background-secondary);
    box-shadow: none;
    color: var(--text-normal);
  }

  .journalit-trade-review-more-context-chevron {
    transition: transform 0.16s ease;
  }

  .journalit-trade-review-more-context-chevron.is-expanded {
    transform: rotate(180deg);
  }

  .journalit-trade-review-more-context-count {
    align-items: center;
    background: var(--background-secondary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--journalit-radius-sm);
    color: var(--text-faint);
    display: inline-flex;
    font-size: 0.68rem;
    font-weight: 700;
    justify-content: center;
    line-height: 1;
    margin-left: auto;
    min-width: 1.35rem;
    padding: 0.18rem 0.4rem;
  }

  .journalit-trade-review-more-context-body {
    border: 1px solid var(--background-modifier-border);
    border-top: none;
    border-bottom-left-radius: var(--radius-s);
    border-bottom-right-radius: var(--radius-s);
    overflow: hidden;
  }

  .journalit-trade-review-fact-label {
    color: var(--text-muted);
    font-size: 0.78rem;
  }

  .journalit-trade-review-step {
    display: flex;
    flex-direction: column;
    gap: 16px;
    --journalit-trade-review-step-tint: color-mix(
      in srgb,
      var(--interactive-accent) 10%,
      transparent
    );
    --journalit-trade-review-step-ring: color-mix(
      in srgb,
      var(--interactive-accent) 70%,
      transparent
    );
  }

  .journalit-trade-review-step-progress {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 8px;
    row-gap: 6px;
  }

  .journalit-trade-review-step-count {
    grid-column: 2;
    grid-row: 1;
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .journalit-trade-review-step .journalit-trade-review-step-bar {
    grid-column: 2;
    grid-row: 2;
    --journalit-segmented-progress-height: 4px;
  }

  .journalit-trade-review-step-bar .journalit-segmented-progress__segment {
    border-radius: 0;
  }

  .journalit-trade-review-step button.journalit-icon-button.journalit-trade-review-step-nav {
    grid-row: 2;
    margin-block: -12px;
    color: var(--text-muted);
  }

  .journalit-trade-review-step button.journalit-icon-button.journalit-trade-review-step-nav.is-back {
    grid-column: 1;
    margin-left: -6px;
  }

  .journalit-trade-review-step button.journalit-icon-button.journalit-trade-review-step-nav.is-forward {
    grid-column: 3;
    margin-right: -6px;
  }

  .journalit-trade-review-step .journalit-trade-review-step-label {
    margin: 0;
    color: var(--text-normal);
    font-size: 1.2em;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-step-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .journalit-trade-review-step button.journalit-button.journalit-trade-review-step-option {
    flex: none;
    justify-content: flex-start;
    gap: 8px;
    width: auto;
    max-width: 100%;
    height: auto;
    min-height: 36px;
    padding: 6px 12px 6px 7px;
    font-size: var(--font-ui-medium);
    text-align: left;
    white-space: normal;
  }

  .journalit-trade-review-step button.journalit-button.journalit-trade-review-step-option.is-selected {
    background: var(--journalit-trade-review-step-tint);
    box-shadow: inset 0 0 0 1.5px var(--journalit-trade-review-step-ring);
  }

  .journalit-trade-review-step-key {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    background: var(--background-primary);
    color: var(--text-muted);
    font-family: var(--font-interface);
    font-size: var(--font-ui-smaller);
    font-weight: 600;
  }

  .journalit-trade-review-step-option.is-selected .journalit-trade-review-step-key {
    border-color: var(--journalit-trade-review-step-ring);
    color: var(--text-accent);
  }

  .journalit-trade-review-step-option-text {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-step .journalit-input-field textarea.input.journalit-trade-review-textarea {
    width: 100%;
    min-height: 5lh;
    padding: 10px 12px;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    background: var(--background-primary);
    color: var(--text-normal);
    font: inherit;
    line-height: 1.5;
    resize: vertical;
    field-sizing: content;
  }

  .journalit-trade-review-step .journalit-input-field textarea.input.journalit-trade-review-textarea:focus {
    border-color: var(--journalit-trade-review-step-ring);
    outline: none;
    box-shadow: 0 0 0 2px var(--journalit-trade-review-step-tint);
  }

  .journalit-trade-review-summary-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .journalit-trade-review-summary-thread {
    display: grid;
    grid-template-columns: 18px minmax(0, 1fr);
    column-gap: 6px;
    margin: 0;
  }


  .journalit-trade-review-summary-number {
    padding-top: 8px;
    color: var(--text-faint);
    font-size: var(--font-ui-small);
    font-variant-numeric: tabular-nums;
    text-align: right;
  }

  .journalit-trade-review-summary-items {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .journalit-trade-review-summary button.journalit-button.journalit-trade-review-summary-entry {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 8px;
    row-gap: 3px;
    align-items: start;
    width: 100%;
    height: auto;
    min-height: 0;
    padding: 7px 8px;
    border: 0;
    border-radius: var(--radius-s);
    background: transparent;
    box-shadow: none;
    color: var(--text-normal);
    font-size: var(--font-text-size);
    font-weight: normal;
    text-align: left;
    white-space: normal;
  }

  .journalit-trade-review-summary button.journalit-button.journalit-trade-review-summary-entry:hover:not(:disabled) {
    background: var(--background-modifier-hover);
    color: var(--text-normal);
  }

  .journalit-trade-review-summary button.journalit-button.journalit-trade-review-summary-entry.is-follow-up {
    margin-left: 6px;
    padding-left: 14px;
    border-left: 1.5px solid var(--text-faint);
    border-radius: 0 var(--radius-s) var(--radius-s) 0;
  }

  .journalit-trade-review-summary-question {
    grid-column: 1;
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-summary-answer {
    grid-column: 1;
    display: flex;
    flex-direction: column;
    gap: 0.6em;
    line-height: 1.55;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-summary-entry.is-empty .journalit-trade-review-summary-answer {
    color: var(--text-faint);
    font-style: italic;
  }

  .journalit-trade-review-summary .journalit-trade-review-summary-edit {
    grid-column: 2;
    grid-row: 1 / span 2;
    margin-top: 2px;
    color: var(--text-faint);
  }

  .journalit-trade-review-summary-entry:hover .journalit-trade-review-summary-edit {
    color: var(--text-accent);
  }

  .journalit-trade-review-summary-footer {
    --journalit-trade-review-summary-footer-inset: var(--safe-area-inset-bottom, 0px);
    position: sticky;
    bottom: calc(
      var(--journalit-trade-review-summary-footer-inset) +
        var(--journalit-trade-review-summary-footer-edge-offset, 0px)
    );
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 12px;
    padding-bottom: max(
      12px,
      calc(var(--journalit-trade-review-summary-footer-status-bar, 0px) + var(--size-4-2))
    );
    border-top: 1px solid var(--background-modifier-border);
    background: var(--background-primary);
    transition: bottom 0.2s ease-out;
  }

  .journalit-trade-review-summary-footer::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    top: 100%;
    height: var(--journalit-trade-review-summary-footer-inset);
    background: var(--background-primary);
    pointer-events: none;
  }

  .is-mobile.is-floating-nav:not(.is-hidden-nav) .journalit-trade-review-summary-footer {
    --journalit-trade-review-summary-footer-inset: calc(
      var(--navbar-height, 0px) + var(--safe-area-inset-bottom, 0px)
    );
  }

  .journalit-trade-review-summary-open {
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    font-variant-numeric: tabular-nums;
  }

  .journalit-trade-review-digest {
    display: flex;
    flex-direction: column;
    gap: 20px;
    line-height: 1.5;
  }

  .journalit-trade-review-digest p {
    margin: 0;
  }

  .journalit-trade-review-digest-thread {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .journalit-trade-review-digest-thread:not(:last-child) {
    padding-bottom: 20px;
    border-bottom: 1px solid var(--background-modifier-border);
  }

  .journalit-trade-review-digest-entry {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .journalit-trade-review-digest-question {
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-digest-branch {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding-left: 6px;
  }

  .journalit-trade-review-digest-elbow {
    flex: none;
    align-self: flex-start;
    width: 12px;
    height: 0.85em;
    border-left: 1.5px solid var(--text-faint);
    border-bottom: 1.5px solid var(--text-faint);
  }

  .journalit-trade-review-digest-pick {
    min-width: 0;
    color: var(--text-normal);
    font-weight: 600;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-digest-head {
    display: flex;
    align-items: flex-start;
    gap: 4px;
  }

  .journalit-trade-review-digest-head .journalit-trade-review-digest-question {
    flex: 0 1 auto;
    min-width: 0;
  }

  .journalit-trade-review-digest-answer {
    display: flex;
    flex-direction: column;
    gap: 0.75em;
    max-width: 62ch;
    margin-left: 6px;
    padding-left: 14px;
    border-left: 1.5px solid var(--text-faint);
    color: var(--text-normal);
    line-height: 1.65;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .journalit-trade-review-digest-empty {
    color: var(--text-faint);
    font-style: italic;
  }

  .journalit-trade-review-digest button.journalit-icon-button.journalit-trade-review-digest-edit {
    flex: none;
    margin-block: -4px;
    color: var(--text-faint);
    opacity: 0;
  }

  .journalit-trade-review-digest-entry:hover button.journalit-icon-button.journalit-trade-review-digest-edit,
  .journalit-trade-review-digest button.journalit-icon-button.journalit-trade-review-digest-edit:focus-visible {
    opacity: 1;
  }

  @media (hover: none) {
    .journalit-trade-review-digest button.journalit-icon-button.journalit-trade-review-digest-edit {
      opacity: 1;
    }
  }

  .journalit-trade-review-card-header button.journalit-icon-button.journalit-trade-review-open-note {
    position: relative;
    z-index: 1;
    box-sizing: border-box;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 24px;
    min-width: 0;
    min-height: 24px;
    margin-left: -0.35rem;
    color: var(--text-muted);
  }

  .journalit-trade-review-card-header button.journalit-icon-button.journalit-trade-review-open-note:hover,
  .journalit-trade-review-card-header button.journalit-icon-button.journalit-trade-review-open-note:focus-visible {
    color: var(--text-normal);
  }

  .journalit-trade-review-card-header .journalit-weekly-drc-mark-reviewed-button {
    margin-left: auto;
  }

`;
