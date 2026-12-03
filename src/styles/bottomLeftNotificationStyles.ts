export const BOTTOM_LEFT_NOTIFICATION_STYLES = `
  .journalit-bottom-left-notifications {
    position: fixed;
    bottom: 24px;
    left: 24px;
    z-index: var(--layer-notice);
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 12px;
    max-width: calc(100vw - 48px);
    pointer-events: none;
  }

  
  .journalit-bottom-left-notifications.journalit-bottom-left-notifications--chrome {
    z-index: calc(var(--layer-popover) - 1);
  }

  .journalit-bottom-left-notifications > * {
    pointer-events: auto;
  }

  @media (max-width: 768px) {
    .journalit-bottom-left-notifications {
      bottom: 80px;
      left: 12px;
      right: 12px;
      max-width: none;
      align-items: stretch;
    }
  }

  
  body.is-phone .journalit-bottom-left-notifications {
    --journalit-notice-floor: calc(var(--navbar-bottom-offset) + var(--navbar-height));
    bottom: max(
      calc(var(--journalit-notice-floor) + var(--size-4-2)),
      calc(
        var(--keyboard-height) +
          min(var(--keyboard-height) * 1000, var(--mobile-toolbar-height)) +
          var(--size-4-2)
      )
    );
    transition: bottom 0.2s ease-out;
  }

  body.is-phone.is-hidden-nav .journalit-bottom-left-notifications,
  body.is-phone .journalit-bottom-left-notifications.is-above-modal {
    --journalit-notice-floor: var(--safe-area-inset-bottom);
  }
`;
