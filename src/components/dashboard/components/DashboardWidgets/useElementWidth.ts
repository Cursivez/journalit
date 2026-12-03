import React from 'react';

export function useElementWidth(): [
  (element: HTMLDivElement | null) => void,
  number | null,
] {
  const [element, setElement] = React.useState<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!element) return undefined;
    const ResizeObserverCtor =
      element.ownerDocument.defaultView?.ResizeObserver;
    if (!ResizeObserverCtor) return undefined;
    const observer = new ResizeObserverCtor((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next !== undefined && next > 0) setWidth(Math.round(next));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return [setElement, width];
}
