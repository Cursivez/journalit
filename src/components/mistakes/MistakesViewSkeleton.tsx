import React from 'react';

import { t } from '../../lang/helpers';
import { SkeletonBox } from '../shared/SkeletonBox';
import { SkeletonText } from '../shared/SkeletonText';
import type { MistakesViewPage } from './mistakesViewTypes';

export const MistakesViewSkeleton: React.FC<{ page: MistakesViewPage }> = ({
  page,
}) => (
  <div
    className="journalit-entity-view journalit-mistakes-view journalit-mistakes-skeleton"
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
    <span className="journalit-skeleton-screenreader-status">
      {t('mistakes.view.loading')}
    </span>
    <header className="journalit-entity-view__header">
      <SkeletonBox width={160} height={28} />
      <div />
      <div className="journalit-entity-view__actions">
        <SkeletonBox width={120} height={32} />
      </div>
    </header>
    {page === 'detail' ? (
      <div className="journalit-entity-page journalit-mistakes-detail">
        <SkeletonBox height={72} borderRadius={4} />
        <div className="journalit-entity-page__cols">
          <div className="journalit-entity-page__col">
            <SkeletonBox height={240} borderRadius={4} />
            <SkeletonBox height={160} borderRadius={4} />
          </div>
          <div className="journalit-entity-page__col">
            <SkeletonText lines={6} />
          </div>
        </div>
      </div>
    ) : (
      <div className="journalit-mistakes-overview">
        <SkeletonBox height={170} borderRadius={8} />
        <div className="journalit-mistakes-overview__main">
          <div>
            <SkeletonText lines={8} />
          </div>
          <SkeletonBox height={380} borderRadius={8} />
        </div>
      </div>
    )}
  </div>
);

MistakesViewSkeleton.displayName = 'MistakesViewSkeleton';
