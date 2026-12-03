import { useEffect } from 'react';

export function useDismissWhenHidden(
  target: Element | null,
  active: boolean,
  onHidden: () => void
): void {
  useEffect(() => {
    if (!active || !target) return undefined;
    const view = target.ownerDocument.defaultView;
    if (!view) return undefined;

    const observer = new view.IntersectionObserver((entries) => {
      if (entries.some((entry) => !entry.isIntersecting)) onHidden();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [active, target, onHidden]);
}
