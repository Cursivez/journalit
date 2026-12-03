export const deviceFlowSignInModalStyles = `

.device-activation-modal-container.journalit-onboarding-view-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  overflow: auto;
  scrollbar-gutter: stable;
}

.device-activation-modal-container > div {
  width: 100%;
}


.device-activation-modal-container.journalit-onboarding-view-container .device-activation-step {
  padding: 1rem 1.5rem 1.25rem;  
  min-height: auto;  
  align-items: flex-start;  
  width: 100%;
  overflow-wrap: anywhere;
}


.device-activation-modal-container.journalit-onboarding-view-container .activation-content {
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;  
  max-width: 100%;  
  width: 100%;
  align-items: stretch;
}

.device-activation-modal-container.journalit-onboarding-view-container .activation-left {
  width: 100%;
  gap: 0.875rem;
}


.device-activation-modal-container .activation-header {
  margin-bottom: 0;
}

.device-activation-modal-container .activation-header h2 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}


.device-activation-modal-container .device-code-container {
  gap: 0.375rem;
}

.device-activation-modal-container .device-code-box {
  padding: 0.75rem 1rem;  
  gap: 0.75rem;  
}

.device-activation-modal-container .device-code {
  font-size: 1.5rem;  
  letter-spacing: 0.2em;  
}

.device-activation-modal-container .copy-button {
  width: 40px;
  height: 40px;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.device-activation-modal-container .copy-button:hover:not(:disabled) {
  color: var(--text-normal);
  transform: none;
}

.device-activation-modal-container .copy-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}


.device-activation-modal-container .activation-steps {
  gap: 0.4rem;  
}

.device-activation-modal-container .step-item {
  padding: 0.625rem 0.75rem;  
}

.device-activation-modal-container .step-number {
  width: 24px;  
  height: 24px;
  font-size: 0.8rem;
}

.device-activation-modal-container .step-text {
  font-size: 0.875rem;
}


.device-activation-modal-container .activation-primary-action {
  margin-top: 0.375rem;
}

.device-activation-modal-container.journalit-onboarding-view-container .activation-primary-action button {
  padding-block: var(--size-2-1);
}


.device-activation-modal-container .activation-waiting {
  margin-top: 0.375rem;
  padding: 0.75rem 1rem;
}

.device-activation-modal-container .waiting-text p {
  font-size: 0.9rem;
}

.device-activation-modal-container .status-hint {
  font-size: 0.8rem;
}


.device-activation-modal-container .activation-success,
.device-activation-modal-container .activation-error {
  text-align: center;
  padding: 1.5rem;
}

.device-activation-modal-container .activation-success {
  padding-block: var(--size-4-2);
}

.device-activation-modal-container .activation-error h2 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.device-activation-modal-container .error-message {
  margin-bottom: 1.5rem;
}

.device-activation-modal-container .activation-error-actions {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin: 0 0 0.75rem;
}

.device-activation-modal-container .activation-error-help {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.device-activation-modal-container .activation-error-help-content {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  text-align: left;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: var(--background-secondary);
  border: 1px solid var(--background-modifier-border);
  font-size: 0.85rem;
  color: var(--text-muted);
}

.device-activation-modal-container .activation-error-help-icon {
  color: var(--text-faint);
  margin-top: 2px;
}


.device-activation-modal-container .activation-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
}


.device-activation-modal-container .activation-left {
  max-width: 100%;
  width: 100%;
}

.device-activation-modal-container.journalit-onboarding-view-container .step-number {
  border-radius: var(--radius-s);
}

@media (max-width: 600px) {
  .device-activation-modal-container.journalit-onboarding-view-container .device-activation-step {
    padding: var(--size-4-3) 0;
  }

  .device-activation-modal-container.journalit-onboarding-view-container .activation-content {
    padding: 0;
  }

  .device-activation-modal-container.journalit-onboarding-view-container .device-code-box,
  .device-activation-modal-container.journalit-onboarding-view-container .activation-waiting {
    padding: var(--size-4-3);
    gap: var(--size-4-3);
  }

  .device-activation-modal-container.journalit-onboarding-view-container .device-code {
    font-size: 1.5rem;
    letter-spacing: 0.2em;
  }

  .device-activation-modal-container.journalit-onboarding-view-container .activation-primary-action button {
    padding: var(--size-4-4) var(--size-4-3);
  }

  .device-activation-modal-container .activation-success {
    padding-block: var(--size-4-4);
  }
}


.device-activation-modal-container .button-icon-left {
  margin-right: 8px;
}

.device-activation-modal-container .success-icon {
  color: var(--color-green);
}
`;
