export const PUBLIC_ALIAS_STYLES = `
  .journalit-public-alias {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--size-4-1);
    width: 100%;
    max-width: 420px;
  }

  .journalit-public-alias__row {
    display: flex;
    align-items: center;
    gap: var(--size-4-2);
    width: 100%;
  }

  .journalit-public-alias__entry {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--size-4-2);
    min-width: 0;
  }

  .journalit-public-alias__at {
    color: var(--text-muted);
    font-size: var(--font-ui-medium);
  }

  .journalit-public-alias__field {
    flex: 1 1 auto;
    min-width: 0;
  }

  .journalit-public-alias__status,
  .journalit-public-alias__hint {
    font-size: var(--font-ui-smaller);
    color: var(--text-muted);
  }

  .journalit-public-alias__hint {
    color: var(--text-faint);
  }

  .journalit-public-alias__error {
    font-size: var(--font-ui-smaller);
    color: var(--text-error);
  }

  @media (max-width: 720px) {
    .journalit-public-alias__row {
      flex-wrap: wrap;
    }

    .journalit-public-alias__entry {
      flex-basis: 100%;
    }
  }
`;
