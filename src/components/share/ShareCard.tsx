import React from 'react';
import { LOGO_DATA_URI } from '../../assets/logoData';
import { cssVars } from '../../styles/inlineStylePolicy';
import {
  shareEagerMediaProps,
  shareHideDollarAmountsProps,
} from '../../services/share/brandedCapture';
import {
  VerifiedReviewShareFooter,
  VerifiedShareFooter,
  type VerifiedReviewFooterClaim,
  type VerifiedShareFooterClaim,
} from './VerifiedShareFooter';

export const ShareCard = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    hideDollarAmounts: boolean;
    className?: string;
    verified?: VerifiedShareFooterClaim | null;
    verifiedReview?: VerifiedReviewFooterClaim | null;
  }
>(function ShareCard(
  {
    children,
    hideDollarAmounts,
    className = '',
    verified = null,
    verifiedReview = null,
  },
  ref
) {
  return (
    <div
      ref={ref}
      className={`journalit-share-card ${className}`}
      {...shareEagerMediaProps}
      {...(hideDollarAmounts ? shareHideDollarAmountsProps : {})}
      style={cssVars({ '--journalit-share-logo': `url("${LOGO_DATA_URI}")` })}
    >
      {children}
      {verifiedReview ? (
        <VerifiedReviewShareFooter claim={verifiedReview} />
      ) : verified ? (
        <VerifiedShareFooter claim={verified} />
      ) : (
        <div className="journalit-share-card-footer">
          <span className="journalit-share-card-mark" aria-hidden="true" />
          <span className="journalit-share-card-url">journalit.co</span>
        </div>
      )}
    </div>
  );
});
