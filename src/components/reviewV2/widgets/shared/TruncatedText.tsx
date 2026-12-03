import React, { useLayoutEffect, useRef, useState } from 'react';
import { Tooltip } from '../../../shared/Tooltip';

interface TruncatedTextProps {
  value: string;
  className?: string;
  triggerClassName?: string;
  tooltipClassName?: string;
  twoLines?: boolean;
}

export const TruncatedText = React.memo<TruncatedTextProps>(
  ({
    value,
    className = '',
    triggerClassName = 'journalit-reviewv2-truncated-value-trigger',
    tooltipClassName = '',
    twoLines = false,
  }) => {
    const textRef = useRef<HTMLSpanElement>(null);
    const [isTruncated, setIsTruncated] = useState(false);

    useLayoutEffect(() => {
      const node = textRef.current;
      if (!node) return undefined;

      const updateTruncation = () => {
        setIsTruncated(
          node.scrollWidth > node.clientWidth + 1 ||
            node.scrollHeight > node.clientHeight + 1
        );
      };

      updateTruncation();

      const ResizeObserverCtor = node.ownerDocument.defaultView?.ResizeObserver;
      if (!ResizeObserverCtor) return undefined;

      const observer = new ResizeObserverCtor(updateTruncation);
      observer.observe(node);
      const cell = node.closest('td');
      if (cell) observer.observe(cell);
      return () => observer.disconnect();
    }, [value]);

    return (
      <Tooltip
        content={value}
        delay={0}
        disabled={!isTruncated}
        instantHide={true}
        preferredPosition="top"
        className={tooltipClassName}
        triggerClassName={triggerClassName}
      >
        <span
          ref={textRef}
          className={[
            className,
            twoLines ? 'journalit-reviewv2-truncated-text--two-lines' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {value}
        </span>
      </Tooltip>
    );
  }
);

TruncatedText.displayName = 'TruncatedText';
