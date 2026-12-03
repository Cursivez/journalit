import { type RefObject, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export function useScrollbarWidth(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean
): number {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    const ownerWindow = element?.ownerDocument.defaultView;
    if (!enabled || !element || !ownerWindow) return;
    const observer = new ownerWindow.ResizeObserver(() =>
      flushSync(() => setWidth(element.offsetWidth - element.clientWidth))
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, ref]);
  return width;
}
