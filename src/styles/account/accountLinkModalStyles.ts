export const accountLinkModalStyles = `
  .account-link-modal {
    padding: 16px;
    font-family: var(--font-text);
    color: var(--text-normal);
    min-width: 450px;
  }


  .account-link-modal .account-link-error {
    display: flex;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid var(--text-error);
    border-radius: 6px;
    background-color: var(--background-secondary);
    margin-bottom: 16px;
    align-items: flex-start;
  }

  .account-link-modal .account-link-error svg {
    color: var(--text-error);
    margin-top: 2px;
  }

  .account-link-modal .account-link-error-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-normal);
  }

  .account-link-modal .account-link-error-message {
    font-size: 0.9rem;
    color: var(--text-error);
  }

  .account-link-modal .account-info {
    background-color: var(--background-secondary);
    padding: 12px 16px;
    border-radius: 6px;
    margin-bottom: 20px;
    border: 1px solid var(--background-modifier-border);
  }

  .account-link-modal .account-info p {
    margin: 4px 0;
    font-size: 0.9rem;
  }

  .account-link-modal .account-info strong {
    font-weight: 600;
    margin-right: 8px;
    color: var(--text-muted);
  }

  .account-link-modal .modal-field {
    margin-bottom: 16px;
  }

  .account-link-modal .section-label {
    display: block;
    margin-bottom: 12px;
    font-weight: 500;
    font-size: 0.95rem;
    color: var(--text-normal);
  }

  .account-link-modal .custom-name-input {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .account-link-modal .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid var(--background-modifier-border);
  }
`;
