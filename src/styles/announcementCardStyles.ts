export const ANNOUNCEMENT_CARD_STYLES = `
  .journalit-announcement {
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.25s ease-out, transform 0.25s ease-out;
  }

  .journalit-announcement.journalit-announcement--visible {
    opacity: 1;
    transform: translateY(0);
  }

  .journalit-announcement-card {
    position: relative;
    box-sizing: border-box;
    width: 380px;
    max-width: 100%;
    padding: 16px 18px 10px;
    background: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-m);
    box-shadow: var(--shadow-l);
    font-family: var(--font-interface);
    text-align: left;
  }

  .journalit-announcement-card__close {
    position: absolute;
    top: 10px;
    right: 10px;
  }

  .journalit-announcement-card .journalit-announcement-card__close-button {
    width: 24px;
    height: 24px;
    padding: 0;
    color: var(--text-faint);
  }

  .journalit-announcement-card .journalit-announcement-card__close-button:hover {
    color: var(--text-normal);
  }

  .journalit-announcement-card__kicker {
    margin-right: 32px;
    font-size: var(--font-ui-smaller);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-accent);
  }

  .journalit-announcement-card .journalit-announcement-card__title {
    margin: 4px 32px 0 0;
    padding: 0;
    font-size: var(--font-ui-medium);
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.01em;
    color: var(--text-normal);
  }

  .journalit-announcement-card .journalit-announcement-card__body {
    margin: 4px 0 0;
    font-size: var(--font-ui-small);
    line-height: 1.45;
    color: var(--text-muted);
  }

  .journalit-announcement-card__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }

  .journalit-announcement-card__button-icon {
    display: inline-flex;
    align-items: center;
  }

  .journalit-announcement-card__button-icon svg {
    width: 14px;
    height: 14px;
  }

  @media (max-width: 768px) {
    .journalit-announcement-card {
      width: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .journalit-announcement {
      transition: none;
    }
  }
`;
