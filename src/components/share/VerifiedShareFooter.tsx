import React from 'react';
import { verifiedShareQrSvg } from '../../services/share/verifiedShareQr';
import { t } from '../../lang/helpers';

export interface VerifiedShareFooterClaim {
  label: string;
  account: string;
  alias: string | null;
  qr: boolean[][];
}

export interface VerifiedReviewFooterClaim {
  title: string;
  lines: string[];
  alias: string | null;
  qr: boolean[][];
}

const ALIAS_SEPARATOR = /([._])/;

interface AliasSegment {
  key: string;
  text: string;
  breakAfter: boolean;
}

function aliasSegments(alias: string): AliasSegment[] {
  const segments: AliasSegment[] = [];
  let offset = 0;
  for (const part of `@${alias}`.split(ALIAS_SEPARATOR)) {
    segments.push({
      key: `${offset}:${part}`,
      text: part,
      breakAfter: ALIAS_SEPARATOR.test(part),
    });
    offset += part.length;
  }
  return segments;
}

const Alias: React.FC<{ alias: string }> = ({ alias }) => (
  <span className="journalit-share-card-claim-alias">
    {aliasSegments(alias).map((segment) =>
      segment.breakAfter ? (
        <React.Fragment key={segment.key}>
          {segment.text}
          <wbr />
        </React.Fragment>
      ) : (
        <React.Fragment key={segment.key}>{segment.text}</React.Fragment>
      )
    )}
  </span>
);

const SEAL_PATH = (() => {
  const points: string[] = [];
  for (let step = 0; step <= 120; step++) {
    const angle = (step / 120) * Math.PI * 2;
    const reach = 46 * (0.98 + 0.08 * Math.cos(12 * angle));
    points.push(
      `${(50 + Math.cos(angle) * reach).toFixed(1)} ${(50 + Math.sin(angle) * reach).toFixed(1)}`
    );
  }
  return `M${points.join('L')}Z`;
})();

const Seal: React.FC = () => (
  <svg
    className="journalit-share-card-seal"
    viewBox="0 0 100 100"
    aria-hidden="true"
  >
    <path d={SEAL_PATH} />
    <path
      className="journalit-share-card-seal-check"
      d="M31.6 51 L45.4 64.7 L70.2 36.2"
    />
  </svg>
);

const Brand: React.FC = () => (
  <div className="journalit-share-card-brand">
    <span className="journalit-share-card-mark" aria-hidden="true" />
    <span className="journalit-share-card-url">journalit.co</span>
  </div>
);

const Qr: React.FC<{ modules: boolean[][] }> = ({ modules }) => {
  const qr = verifiedShareQrSvg(modules);
  return (
    <svg
      className="journalit-share-card-qr"
      viewBox={`0 0 ${qr.viewBox} ${qr.viewBox}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={t('share.verified.qr')}
    >
      <rect width={qr.viewBox} height={qr.viewBox} rx={qr.viewBox * 0.08} />
      <path d={qr.path} />
    </svg>
  );
};

export const VerifiedShareFooter: React.FC<{
  claim: VerifiedShareFooterClaim;
}> = ({ claim }) => (
  <div className="journalit-share-card-footer is-verified">
    <div className="journalit-share-card-claim">
      <Seal />
      <span className="journalit-share-card-claim-text">
        <strong>{claim.label}</strong>
        <span className="journalit-share-card-claim-account">
          {claim.account}
        </span>
        {claim.alias !== null && <Alias alias={claim.alias} />}
      </span>
    </div>
    <Brand />
    <Qr modules={claim.qr} />
  </div>
);

export const VerifiedReviewShareFooter: React.FC<{
  claim: VerifiedReviewFooterClaim;
}> = ({ claim }) => (
  <div className="journalit-share-card-footer is-verified is-review">
    <Brand />
    <div className="journalit-share-card-proof">
      <span className="journalit-share-card-claim-text">
        <strong>{claim.title}</strong>
        {claim.lines.map((line) => (
          <span className="journalit-share-card-claim-account" key={line}>
            {line}
          </span>
        ))}
        {claim.alias !== null && <Alias alias={claim.alias} />}
      </span>
      <Seal />
      <Qr modules={claim.qr} />
    </div>
  </div>
);
