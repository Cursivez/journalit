import { useEffect, useState } from 'react';
import { eventBus } from '../../services/events/EventBus';
import { VerifiedShareClient } from '../../services/share/VerifiedShareClient';
import { logger } from '../../utils/logger';

export type PublicNameState =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'ready'; name: string | null };

export function usePublicName(enabled: boolean): PublicNameState {
  const [state, setState] = useState<PublicNameState>({ status: 'loading' });

  useEffect(() => {
    if (!enabled) return;
    let current = true;
    const load = () => {
      new VerifiedShareClient()
        .getPublicName()
        .then((name) => {
          if (current) setState({ status: 'ready', name });
        })
        .catch((error: unknown) => {
          logger.debug('Public name unavailable', error);
          if (current) setState({ status: 'unavailable' });
        });
    };
    load();
    const unsubscribe = eventBus.subscribe(
      'public-name:changed',
      ({ publicName }) => {
        if (current) setState({ status: 'ready', name: publicName });
      }
    );
    const ownerWindow = window.activeDocument.defaultView ?? window;
    ownerWindow.addEventListener('focus', load);
    return () => {
      current = false;
      unsubscribe();
      ownerWindow.removeEventListener('focus', load);
    };
  }, [enabled]);

  return state;
}

export function showsPublicName(
  state: PublicNameState,
  showUsername: boolean
): boolean {
  return showUsername && state.status === 'ready' && state.name !== null;
}

export function shownPublicName(
  state: PublicNameState,
  showUsername: boolean
): string | null {
  return showsPublicName(state, showUsername) && state.status === 'ready'
    ? state.name
    : null;
}
