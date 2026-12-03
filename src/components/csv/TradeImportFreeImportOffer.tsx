import React from 'react';
import { CircleDollarSign, Import } from '../shared/icons/ObsidianIcon';
import { t } from '../../lang/helpers';

const OfferPoint: React.FC<{ icon: React.ReactNode; title: string }> = ({
  icon,
  title,
}) => (
  <div className="journalit-trade-import-free-offer__point">
    <span className="journalit-trade-import-free-offer__glyph">{icon}</span>
    <strong>{title}</strong>
  </div>
);

export const TradeImportFreeImportOffer: React.FC<{
  action?: React.ReactNode;
}> = ({ action }) => (
  <div
    className="journalit-trade-import-sync-suggestion journalit-trade-import-free-offer"
    role="note"
  >
    <div className="journalit-trade-import-free-offer__points">
      <OfferPoint
        icon={<Import size={16} />}
        title={t('trade-import.free-offer.first-import')}
      />
      <OfferPoint
        icon={<CircleDollarSign size={16} />}
        title={t('trade-import.free-offer.no-card')}
      />
    </div>
    {action}
  </div>
);
