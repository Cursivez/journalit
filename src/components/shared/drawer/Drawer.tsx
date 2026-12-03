import React, {
  createContext,
  useContext,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Scope } from 'obsidian';
import { getPluginInstance } from '../../../utils/pluginContext';
import { ESCAPE_DELEGATE_ATTRIBUTE } from '../../../views/escapeKeySuppression';
import { hasOpenFullscreenPortal } from '../../image/fullscreenPortalPresence';
import { ModalEscapeProvider } from '../disclosureEscape';
import { X } from '../icons/ObsidianIcon';
import { t } from '../../../lang/helpers';
import { SUSPEND_VIEW_GUIDES_PROPS } from '../../../guides/suspendViewGuides';

const DrawerFooterSlotContext = createContext<HTMLElement | null | undefined>(
  undefined
);

interface DrawerProps {
  title: string;
  subtitle?: string;
  headerStart?: React.ReactNode;
  children: React.ReactNode;
  onClose: () => void;
  onEscape?: () => void;
  ownerDocument?: Document;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  panelRef?: React.Ref<HTMLDivElement>;
  overlayClassName?: string;
  panelClassName?: string;
  size?: 'default' | 'narrow';
  backdrop?: 'dim' | 'clear';
  closing?: boolean;
  suspendViewGuides?: boolean;
  allowWorkspaceShortcuts?: boolean;
}

const FOCUSABLE =
  'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

export function Drawer({
  title,
  subtitle,
  headerStart,
  children,
  onClose,
  onEscape = onClose,
  ownerDocument,
  initialFocusRef,
  panelRef,
  overlayClassName = '',
  panelClassName = '',
  size = 'default',
  backdrop = 'dim',
  closing = false,
  suspendViewGuides = false,
  allowWorkspaceShortcuts = false,
}: DrawerProps) {
  const [footerSlot, setFooterSlot] = useState<HTMLDivElement | null>(null);
  const [doc] = useState(() => ownerDocument ?? window.activeDocument);
  const app = getPluginInstance()?.app;
  const [scope] = useState(
    () => new Scope(allowWorkspaceShortcuts ? app?.scope : undefined)
  );
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const escape = useEffectEvent(onEscape);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const opener = doc.activeElement;
    const focusable = () =>
      Array.from(overlay.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) =>
          element.tabIndex >= 0 && element.getClientRects().length > 0
      );
    const foregroundSurface = () =>
      doc.querySelector(
        '.modal-container, .prompt, .menu, .suggestion-container'
      ) ||
      hasOpenFullscreenPortal(doc) ||
      Array.from(doc.querySelectorAll('.journalit-drawer-overlay')).slice(
        -1
      )[0] !== overlay;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.isComposing || foregroundSurface()) return;
      if (
        event
          .composedPath()
          .some(
            (target) =>
              target instanceof (doc.defaultView?.Element ?? Element) &&
              target !== overlay &&
              target.hasAttribute(ESCAPE_DELEGATE_ATTRIBUTE)
          )
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      escape();
      return false;
    };
    const binding = scope.register(null, 'Escape', handleEscape);
    app?.keymap.pushScope(scope);
    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || foregroundSurface()) return;
      const elements = focusable();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (
        !first ||
        !overlay.contains(doc.activeElement) ||
        (event.shiftKey
          ? doc.activeElement === first
          : doc.activeElement === last)
      ) {
        event.preventDefault();
        (event.shiftKey ? (last ?? overlay) : (first ?? overlay)).focus();
      }
    };
    const containFocus = (event: FocusEvent) => {
      if (foregroundSurface()) return;
      if (!event.composedPath().includes(overlay))
        (focusable()[0] ?? overlay).focus();
    };
    doc.addEventListener('keydown', handleTab, true);
    doc.addEventListener('focusin', containFocus);
    (initialFocusRef?.current ?? focusable()[0] ?? overlay).focus();
    return () => {
      app?.keymap.popScope(scope);
      scope.unregister(binding);
      doc.removeEventListener('keydown', handleTab, true);
      doc.removeEventListener('focusin', containFocus);
      const current = doc.activeElement;
      if (
        (!current || current === doc.body || overlay.contains(current)) &&
        opener instanceof (doc.defaultView?.HTMLElement ?? HTMLElement) &&
        opener.isConnected
      )
        opener.focus();
    };
  }, [app, doc, scope, initialFocusRef]);

  const content = (
    <div className="journalit-drawer-inner">
      <div className="journalit-drawer-header">
        <div className="journalit-drawer-heading">
          {headerStart}
          <h2 id={titleId} className="journalit-drawer-title">
            {title}
          </h2>
          {subtitle && <p className="journalit-drawer-subtitle">{subtitle}</p>}
        </div>
        <button
          type="button"
          className="journalit-drawer-close clickable-icon"
          aria-label={t('button.close')}
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <DrawerFooterSlotContext.Provider value={footerSlot}>
        {children}
      </DrawerFooterSlotContext.Provider>
      <div ref={setFooterSlot} className="journalit-drawer-footer" />
    </div>
  );

  return createPortal(
    <div
      ref={overlayRef}
      className={[
        'journalit-drawer-overlay',
        backdrop === 'clear' && 'journalit-drawer-overlay--clear',
        closing && 'is-closing',
        overlayClassName,
      ]
        .filter(Boolean)
        .join(' ')}
      tabIndex={-1}
      role="presentation"
      {...{ [ESCAPE_DELEGATE_ATTRIBUTE]: 'true' }}
      {...(suspendViewGuides ? SUSPEND_VIEW_GUIDES_PROPS : {})}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={[
          'journalit-drawer-panel',
          size === 'narrow' && 'journalit-drawer-panel--narrow',
          panelClassName,
        ]
          .filter(Boolean)
          .join(' ')}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {app ? (
          <ModalEscapeProvider app={app} scope={scope}>
            {content}
          </ModalEscapeProvider>
        ) : (
          content
        )}
      </div>
    </div>,
    doc.body
  );
}

export function DrawerBody({
  children,
  className = '',
  scroll = 'body',
}: {
  children: React.ReactNode;
  className?: string;
  scroll?: 'body' | 'nested';
}) {
  const scrollClass =
    scroll === 'nested' ? 'journalit-drawer-body--nested-scroll' : '';
  return (
    <div
      className={['journalit-drawer-body', scrollClass, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

export function DrawerFooter({ children }: { children: React.ReactNode }) {
  const slot = useContext(DrawerFooterSlotContext);
  if (slot === undefined) return children;
  return slot ? createPortal(children, slot) : null;
}
