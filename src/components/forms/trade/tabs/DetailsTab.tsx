

import React from 'react';
import {
  TradeFormData,
  TradeFormErrors,
  TradeFormValue,
  type TradeImageUrlResult,
} from '../types';
import { CommonFields } from '../fields/CommonFields';
import { MetadataFields } from '../fields/MetadataFields';
import { PlanLinkField } from '../fields/PlanLinkField';
import { TradeFormLayoutSettings } from '../../../../settings/types';
import { getEditAwareVisibleOrderedTradeFormLayoutItems } from '../tradeFormLayoutConfig';

interface DetailsTabProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  accounts: Array<{ id: string; name: string }>;
  setups: Array<{ id: string; name: string }>;
  mistakes: Array<{ id: string; name: string }>;
  availableTags: string[];
  onAddImage: (file: File) => Promise<string>;
  onDeleteImage: (imagePath: string) => Promise<void>;
  onAddImageUrl: (url: string) => Promise<TradeImageUrlResult>;
  onAppendImages: (paths: string[]) => void;
  layout: TradeFormLayoutSettings;
  isEditMode: boolean;
  active: boolean;
  showPlanField: boolean;
}

export const DetailsTab: React.FC<DetailsTabProps> = ({
  data,
  errors,
  onChange,
  accounts,
  setups,
  mistakes,
  availableTags,
  onAddImage,
  onDeleteImage,
  onAddImageUrl,
  onAppendImages,
  layout,
  isEditMode,
  active,
  showPlanField,
}) => {
  const commonFieldOrder = getEditAwareVisibleOrderedTradeFormLayoutItems(
    layout,
    ['setup', 'mistake', 'tags', 'thesis', 'rating'],
    data,
    isEditMode
  );
  const detailFieldOrder = getEditAwareVisibleOrderedTradeFormLayoutItems(
    layout,
    data.isPlannedTrade
      ? ['setup', 'tags', 'attachments']
      : ['setup', 'mistake', 'tags', 'thesis', 'rating', 'attachments'],
    data,
    isEditMode
  );

  const renderDetailFieldGroup = (fieldId: string) => {
    if (fieldId === 'attachments') {
      return detailFieldOrder.includes('attachments') ? (
        <div
          key="attachments"
          className="trade-form-details-block trade-form-details-block--attachments"
        >
          <MetadataFields
            data={data}
            onChange={onChange}
            availableTags={availableTags}
            onAddImage={onAddImage}
            onDeleteImage={onDeleteImage}
            onAddImageUrl={onAddImageUrl}
            onAppendImages={onAppendImages}
            sourcePath={data.filePath || ''}
            active={active}
          />
        </div>
      ) : null;
    }

    const commonField = commonFieldOrder.find(
      (commonFieldId) => commonFieldId === fieldId
    );
    if (!commonField) return null;

    return (
      <div
        key={commonField}
        className={`trade-form-details-block trade-form-details-block--${commonField}`}
      >
        <CommonFields
          data={data}
          errors={errors}
          onChange={onChange}
          accounts={accounts}
          setups={setups}
          mistakes={mistakes}
          fieldOrder={[commonField]}
        />
      </div>
    );
  };

  return (
    <div className="trade-form-details-tab">
      {showPlanField && (
        <div className="trade-form-details-block trade-form-details-block--plan">
          <PlanLinkField data={data} onChange={onChange} />
        </div>
      )}
      {detailFieldOrder.map(renderDetailFieldGroup)}
    </div>
  );
};
