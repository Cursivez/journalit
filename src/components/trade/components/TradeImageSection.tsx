

import React from 'react';
import { t } from '../../../lang/helpers';
import type JournalitPlugin from '../../../main';
import { TradeEditableMedia } from './TradeEditableMedia';
import { ImageCarousel } from '../../image/ImageCarousel';
import { Button } from '../../ui/Button';
import { StackedMediaList } from '../../image/StackedMediaList';
import { getApp } from '../../../utils/obsidian';
import type { TradeImageLayout } from '../../../types/reviewV2';
import { Image } from '../../shared/icons/ObsidianIcon';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { tradeShareSectionProps } from '../../share/tradeShare/tradeShareModel';

interface TradeImageSectionProps {
  images: string[] | undefined;
  onEditClick?: () => void;
  sourcePath: string;
  editPlugin?: JournalitPlugin;
  layout: TradeImageLayout;
}

export const TradeImageSection: React.FC<TradeImageSectionProps> = React.memo(
  ({ images, onEditClick, sourcePath, layout, editPlugin }) => {
    const renderMedia = (addTile?: React.ReactNode) => {
      if (!images?.length) {
        return (
          <div className="trade-empty-images" {...shareCaptureExcludeProps}>
            <div className="trade-empty-images-icon" aria-hidden="true">
              <Image size={28} strokeWidth={1.75} />
            </div>
            <div className="trade-empty-images-copy">
              <div className="trade-empty-images-title">
                {t('trade.image.no-images')}
              </div>
              {onEditClick && (
                <Button
                  className="trade-empty-images-action"
                  onClick={onEditClick}
                >
                  <span>{t('trade.image.click-edit')}</span>
                </Button>
              )}
            </div>
          </div>
        );
      }

      if (layout === 'stacked') {
        return (
          <div
            className="trade-images-section"
            data-image-count={images.length}
            {...tradeShareSectionProps('images')}
          >
            <StackedMediaList
              app={getApp()}
              images={images}
              sourcePath={sourcePath}
              altPrefix={t('trade.image.alt-prefix')}
              annotationsEnabled={true}
            />
            {addTile && (
              <div className="journalit-carousel-thumbnails">{addTile}</div>
            )}
          </div>
        );
      }

      return (
        <div
          className="trade-images-section journalit-media-carousel-surface"
          data-image-count={images.length}
          {...tradeShareSectionProps('images')}
        >
          <ImageCarousel
            images={images}
            thumbnailActions={addTile}
            altPrefix={t('trade.image.alt-prefix')}
            displayOptions={{
              showThumbnails: images.length > 1 || Boolean(addTile),
              showCounter: images.length > 1,
              enableFullscreen: true,
            }}
            deleteOptions={{ enabled: false }}
            useResolveMediaPath={true}
            sourcePath={sourcePath}
            className={images.length === 1 ? 'single-image-carousel' : ''}
            data-single-image={images.length === 1 ? 'true' : 'false'}
          />
        </div>
      );
    };

    return editPlugin ? (
      <TradeEditableMedia
        key={sourcePath}
        plugin={editPlugin}
        tradePath={sourcePath}
        empty={!images?.length}
      >
        {renderMedia}
      </TradeEditableMedia>
    ) : (
      renderMedia()
    );
  },
  (prevProps, nextProps) =>
    JSON.stringify(prevProps.images) === JSON.stringify(nextProps.images) &&
    prevProps.onEditClick === nextProps.onEditClick &&
    prevProps.sourcePath === nextProps.sourcePath &&
    prevProps.layout === nextProps.layout &&
    prevProps.editPlugin === nextProps.editPlugin
);

TradeImageSection.displayName = 'TradeImageSection';
