export const SETTINGS_ECONOMIC_CALENDAR_STYLES = `
.journalit-settings-econ .journalit-settings-econ__intro {
  margin: 0 0 12px;
  color: var(--text-muted);
}

.journalit-settings-econ .journalit-settings-econ__gate {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border: 1px solid var(--background-modifier-border);
  border-radius: 6px;
  background: var(--background-secondary);
}

.journalit-settings-econ .journalit-settings-econ__pro-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: 0 0 auto;
  padding: 1px 5px;
  border-radius: 3px;
  background: var(--interactive-accent);
  color: var(--text-on-accent, #ffffff);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.journalit-settings-econ .journalit-settings-econ__gate-text {
  flex: 1;
  min-width: 160px;
  color: var(--text-muted);
  font-size: 12px;
}

.journalit-settings-econ .journalit-settings-econ__gate-cta {
  flex: 0 0 auto;
}

.journalit-settings-econ .journalit-settings-econ__chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
  max-width: 240px;
}

.journalit-settings-econ .journalit-settings-econ__chip {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--journalit-control-inner-radius);
  background: var(--journalit-control-strip);
  box-shadow: none;
  color: var(--text-muted);
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
}

.journalit-settings-econ .journalit-settings-econ__chip:hover:not(:disabled) {
  color: var(--text-normal);
}

.journalit-settings-econ .journalit-settings-econ__chip[aria-pressed='true'] {
  background: var(--journalit-control-primary-fill);
  box-shadow: var(--journalit-control-primary-shadow);
  color: var(--text-on-accent);
}

.journalit-settings-econ .journalit-settings-econ__chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.journalit-settings-econ .journalit-settings-econ__overrides {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}

.journalit-settings-econ .journalit-settings-econ__override {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 10px;
  min-height: 30px;
  padding: 2px 6px;
  border-radius: var(--radius-s);
}

.journalit-settings-econ .journalit-settings-econ__override:hover {
  background-color: var(--background-modifier-hover);
}

.journalit-settings-econ .journalit-settings-econ__override-name {
  overflow: hidden;
  color: var(--text-normal);
  font-size: var(--font-ui-small);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.journalit-settings-econ .journalit-settings-econ__override-impact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: var(--font-ui-smaller);
}
`;
