export const VERIFIED_LINKS_STYLES = `
  .journalit-verified-links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--size-4-2);
  }

  .journalit-verified-links__list {
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-m);
  }

  .journalit-verified-links__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--size-4-3);
    padding: var(--size-4-2) var(--size-4-3);
  }

  .journalit-verified-links__row + .journalit-verified-links__row {
    border-top: 1px solid var(--background-modifier-border);
  }

  .journalit-verified-links__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .journalit-verified-links__instrument {
    font-weight: var(--font-semibold);
    color: var(--text-normal);
  }

  .journalit-verified-links__details,
  .journalit-verified-links__status,
  .journalit-verified-links__message {
    font-size: var(--font-ui-small);
    color: var(--text-muted);
  }

  .journalit-verified-links__row.is-revoked .journalit-verified-links__instrument {
    color: var(--text-muted);
  }

  .journalit-verified-links__actions {
    display: flex;
    flex-shrink: 0;
    gap: var(--size-4-2);
  }

  .journalit-verified-links__message {
    display: flex;
    align-items: center;
    gap: var(--size-4-3);
  }
`;
