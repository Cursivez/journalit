export const TRADE_NOTE_PROBLEMS_STYLES = `
.journalit-trade-note-problems {
  width: 360px;
  max-width: 100%;
  padding: 10px 6px 6px 14px;
  background: var(--background-primary);
  border: 1px solid var(--background-modifier-border);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-l);
  font-family: var(--font-interface);
}

.journalit-trade-note-problems__header {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 24px;
}

.journalit-trade-note-problems__icon {
  display: inline-flex;
  color: var(--text-warning);
}

.journalit-trade-note-problems__icon svg {
  width: 14px;
  height: 14px;
}

.journalit-trade-note-problems__title {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--text-normal);
  font-size: var(--font-ui-small);
  font-weight: var(--font-semibold);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.journalit-trade-note-problems__list {
  margin: 4px 0 0;
  padding: 0 8px 0 0;
  list-style: none;
  max-height: 168px;
  overflow-y: auto;
  scrollbar-gutter: stable;
}

.journalit-trade-note-problems__row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  border-top: 1px solid var(--background-modifier-border);
}

.journalit-trade-note-problems__text {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
}

.journalit-trade-note-problems__name,
.journalit-trade-note-problems__problem {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.journalit-trade-note-problems__name {
  color: var(--text-normal);
  font-size: var(--font-ui-small);
}

.journalit-trade-note-problems__problem {
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
}

.journalit-trade-note-problems button.journalit-trade-note-problems__action {
  flex: 0 0 auto;
  color: var(--text-accent);
  font-weight: var(--font-medium);
}

.journalit-trade-note-problems button.journalit-trade-note-problems__action:hover:not(:disabled) {
  color: var(--text-accent-hover);
}

@media (max-width: 768px) {
  .journalit-trade-note-problems {
    width: auto;
  }
}
`;
