export const MISTAKES_VIEW_STYLES = `
.journalit-mistakes-view-container .view-content {
  padding: 0;
  scrollbar-gutter: stable;
}


.journalit-mistakes-view .journalit-entity-view__header > .journalit-entity-view__actions {
  grid-column: 3;
}

@media (max-width: 560px) {
  .journalit-mistakes-view .journalit-entity-view__header > .journalit-entity-view__actions {
    grid-column: auto;
  }
}

@container (max-width: 560px) {
  .journalit-mistakes-view .journalit-entity-view__header > .journalit-entity-view__actions {
    grid-column: auto;
  }
}


.journalit-mistakes-plan {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.journalit-mistakes-plan__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.journalit-mistakes-plan__header h2 {
  margin: 0;
  color: var(--text-faint);
  font-size: var(--font-ui-smaller);
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.journalit-mistakes-plan__count {
  flex: 1 1 auto;
  color: var(--text-faint);
  font-size: var(--font-ui-smaller);
}

.journalit-mistakes-plan__list,
.journalit-mistakes-plan__editor {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journalit-mistakes-plan__item {
  font-size: var(--font-ui-small);
}

.journalit-mistakes-plan__label--done {
  color: var(--text-muted);
  text-decoration: line-through;
}


.journalit-mistakes-plan__empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.journalit-mistakes-plan__empty h3 {
  margin: 0 0 4px;
  color: var(--text-muted);
  font-size: var(--font-ui-small);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.journalit-mistakes-plan__examples {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 8px;
}

.journalit-mistakes-plan__examples > span {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  padding: 7px 10px;
  border: 1px solid var(--background-modifier-border);
  border-radius: var(--journalit-radius-md);
  background: rgba(var(--mono-rgb-100), 0.04);
  box-shadow: inset 0 1px 0 rgba(var(--mono-rgb-100), 0.025);
  color: var(--text-normal);
  font-size: var(--font-ui-small);
  font-weight: 600;
}

.journalit-mistakes-plan__examples > span > .journalit-obsidian-icon {
  display: inline-flex;
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--text-muted) 22%, transparent);
  border-radius: 50%;
  background: rgba(var(--mono-rgb-100), 0.035);
  color: color-mix(in srgb, var(--text-normal) 76%, transparent);
}

.journalit-mistakes-plan__editor-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.journalit-mistakes-plan__editor-input {
  flex: 1 1 auto;
  min-width: 0;
}

.journalit-mistakes-plan__editor-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.journalit-mistakes-plan__add {
  margin-right: auto;
}

.journalit-mistakes-error {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 24px 0;
}


.journalit-mistake-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.journalit-mistake-form__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 140px auto;
  gap: 12px;
  align-items: end;
}

.journalit-mistake-form__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.journalit-mistake-form__field > span,
.journalit-mistake-form__field .journalit-combobox > label {
  margin: 0;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
  font-weight: 600;
}

.journalit-mistake-form__field .journalit-combobox {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.journalit-mistake-form__field > p {
  margin: 0;
}

.journalit-mistake-form__field .journalit-modal-field {
  width: 100%;
}

.journalit-mistake-form__error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--journalit-radius-md);
  background: color-mix(in srgb, var(--background-modifier-error) 40%, transparent);
  color: var(--journalit-status-error);
  font-size: var(--font-ui-small);
}

.journalit-mistake-form__notes {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journalit-mistake-form__notes li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: var(--font-ui-small);
}

.journalit-mistake-form__actions {
  align-items: center;
  padding-top: 6px;
}

.journalit-mistake-form__delete {
  margin-right: auto;
}

.journalit-mistake-form__link-note {
  align-self: flex-start;
}

@media (max-width: 640px) {
  .journalit-mistake-form__row {
    grid-template-columns: 1fr;
  }
}
`;
