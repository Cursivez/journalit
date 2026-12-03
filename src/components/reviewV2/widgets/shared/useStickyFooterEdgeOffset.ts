import { useCallback, useEffect, useState } from 'react';

const SCROLLER_SELECTOR = '.markdown-preview-view, .cm-scroller';

function statusBarClearance(
  footer: HTMLElement,
  scrollerBottom: number
): number {
  const statusBar =
    footer.ownerDocument.body.querySelector<HTMLElement>('.status-bar');
  if (!statusBar) return 0;
  const bar = statusBar.getBoundingClientRect();
  const box = footer.getBoundingClientRect();
  const overlapsFooter =
    bar.width > 0 &&
    bar.height > 0 &&
    bar.left < box.right &&
    bar.right > box.left &&
    bar.top < scrollerBottom;
  return overlapsFooter ? scrollerBottom - bar.top : 0;
}

interface StickyFooterEdge {
  edgeOffset: number;
  statusBarClearance: number;
}

function measureEdge(
  footer: HTMLElement,
  scroller: HTMLElement
): StickyFooterEdge {
  const view = scroller.ownerDocument.defaultView;
  if (!view) return { edgeOffset: 0, statusBarClearance: 0 };
  const padding = Number.parseFloat(
    view.getComputedStyle(scroller).paddingBottom
  );
  const scrollerBottom = scroller.getBoundingClientRect().bottom;
  return {
    edgeOffset: -Math.round(padding),
    statusBarClearance: Math.round(statusBarClearance(footer, scrollerBottom)),
  };
}

export function useStickyFooterEdgeOffset(): StickyFooterEdge & {
  footerRef: (node: HTMLElement | null) => void;
} {
  const [footer, setFooter] = useState<HTMLElement | null>(null);
  const [edge, setEdge] = useState<StickyFooterEdge>({
    edgeOffset: 0,
    statusBarClearance: 0,
  });
  const footerRef = useCallback((node: HTMLElement | null) => {
    setFooter(node);
  }, []);

  useEffect(() => {
    const scroller = footer?.closest<HTMLElement>(SCROLLER_SELECTOR);
    const view = scroller?.ownerDocument.defaultView;
    if (!footer || !scroller || !view) return undefined;
    const update = () => {
      const next = measureEdge(footer, scroller);
      setEdge((current) =>
        current.edgeOffset === next.edgeOffset &&
        current.statusBarClearance === next.statusBarClearance
          ? current
          : next
      );
    };
    update();
    const observer = new view.ResizeObserver(update);
    observer.observe(scroller);
    const statusBar = footer.ownerDocument.body.querySelector('.status-bar');
    if (statusBar) observer.observe(statusBar);
    view.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      view.removeEventListener('resize', update);
    };
  }, [footer]);

  return { footerRef, ...edge };
}
