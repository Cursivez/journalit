

import React, {
  useState,
  useCallback,
  useMemo,
  memo,
  useRef,
  useEffect,
} from 'react';
import {
  TrendingUp,
  AlertTriangle,
  FlaskConical,
  ClipboardCheck,
} from '../../../shared/icons/ObsidianIcon';
import { getTradingDayString } from '../../../../utils/tradingDayUtils';
import { getPluginInstance } from '../../../../utils/pluginContext';
import { TradeFormData, TradeFormValue } from '../types';
import {
  RadioOption,
  RadioOptionGroup,
} from '../../../onboarding/shared/RadioOptionGroup';
import { t } from '../../../../lang/helpers';
import { cssVars } from '../../../../styles/inlineStylePolicy';
import { TextArea } from '../../../core/TextArea';

type TradeType = 'regular' | 'missed' | 'backtest' | 'planned';

interface TradeTypeSelectorProps {
  
  data: Partial<TradeFormData>;
  
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  allowPlanned?: boolean;
}


const iconProps = {
  size: 16,
  className: 'journalit-trade-type-selector__icon',
};

const TradeTypeIcon: React.FC<{ type: TradeType }> = ({ type }) => {
  switch (type) {
    case 'regular':
      return <TrendingUp {...iconProps} />;
    case 'missed':
      return <AlertTriangle {...iconProps} />;
    case 'backtest':
      return <FlaskConical {...iconProps} />;
    case 'planned':
      return <ClipboardCheck {...iconProps} />;
    default:
      return <TrendingUp {...iconProps} />;
  }
};


const getTradeTypeOptions = (): RadioOption<TradeType>[] => [
  {
    value: 'regular',
    label: t('form.trade-type.regular'),
    description: t('form.trade-type.regular-desc'),
  },
  {
    value: 'missed',
    label: t('form.trade-type.missed'),
    description: t('form.trade-type.missed-desc'),
  },
  {
    value: 'backtest',
    label: t('form.trade-type.backtest'),
    description: t('form.trade-type.backtest-desc'),
  },
  {
    value: 'planned',
    label: t('form.trade-type.planned'),
    description: t('form.trade-type.planned-desc'),
  },
];


const TradeTypeSelectorComponent: React.FC<TradeTypeSelectorProps> = ({
  data,
  onChange,
  allowPlanned = true,
}) => {
  
  const [isExpanded, setIsExpanded] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number>(0);

  
  const currentTradeType: TradeType = data.isPlannedTrade
    ? 'planned'
    : data.isMissedTrade
      ? 'missed'
      : data.isBacktestTrade
        ? 'backtest'
        : 'regular';

  useEffect(() => {
    if (contentRef.current) {
      const height = contentRef.current.scrollHeight;
      setContentHeight(height);
    }
  }, [isExpanded]);

  
  const handleTradeTypeChange = useCallback(
    (type: TradeType) => {
      
      
      const isMissedTrade = type === 'missed';
      const isBacktestTrade = type === 'backtest';
      const isPlannedTrade = type === 'planned';
      if ((data.isPlannedTrade === true) !== isPlannedTrade) {
        onChange('isPlannedTrade', isPlannedTrade);
      }
      if (isPlannedTrade && !data.planDate) {
        onChange(
          'planDate',
          getTradingDayString(new Date(), getPluginInstance() ?? undefined)
        );
      }
      if ((data.isMissedTrade === true) !== isMissedTrade) {
        onChange('isMissedTrade', isMissedTrade);
      }
      if ((data.isBacktestTrade === true) !== isBacktestTrade) {
        onChange('isBacktestTrade', isBacktestTrade);
      }
      headerRef.current?.focus({ preventScroll: true });
      setIsExpanded(false);
    },
    [
      data.isBacktestTrade,
      data.isMissedTrade,
      data.isPlannedTrade,
      data.planDate,
      onChange,
    ]
  );

  
  const tradeTypeOptions = useMemo(
    () =>
      getTradeTypeOptions().filter(
        (option) => allowPlanned || option.value !== 'planned'
      ),
    [allowPlanned]
  );

  
  const currentLabel = useMemo(() => {
    const currentOption = tradeTypeOptions.find(
      (opt) => opt.value === currentTradeType
    );
    return currentOption ? currentOption.label : t('form.trade-type.regular');
  }, [currentTradeType, tradeTypeOptions]);

  const toggleAccordion = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsExpanded((prev) => !prev);
    }
  }, []);

  const handleMissedReasonChange = useCallback(
    (value: string) => {
      onChange('missedReason', value);
    },
    [onChange]
  );

  const handleExitReasonChange = useCallback(
    (value: string) => {
      onChange('exitReason', value);
    },
    [onChange]
  );

  return (
    <div className="field">
      <div
        className={[
          'journalit-trade-type-selector',
          isExpanded ? 'is-expanded' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        
        <div
          ref={headerRef}
          onClick={toggleAccordion}
          role="button"
          aria-expanded={isExpanded}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="journalit-trade-type-selector__header"
        >
          <div className="journalit-trade-type-selector__header-main">
            <span className="journalit-trade-type-selector__title">
              {t('form.trade-type.title')}
            </span>
            <span className="journalit-trade-type-selector__current">
              <TradeTypeIcon type={currentTradeType} />
              {currentLabel}
            </span>
          </div>

          
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={[
              'journalit-trade-type-selector__chevron',
              isExpanded ? 'is-expanded' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>

        
        <div
          inert={!isExpanded}
          className="journalit-trade-type-selector__content"
          style={cssVars({
            '--trade-type-accordion-height': `${contentHeight}px`,
          })}
        >
          <div
            ref={contentRef}
            className="journalit-trade-type-selector__content-inner"
          >
            <p className="journalit-trade-type-selector__description">
              {t('form.trade-type.subtitle')}
            </p>

            <RadioOptionGroup<TradeType>
              options={tradeTypeOptions}
              selectedValue={currentTradeType}
              onSelect={handleTradeTypeChange}
              variant="default"
            />
          </div>
        </div>
      </div>
      {currentTradeType === 'missed' && (
        <>
          <div className="field journalit-trade-type-selector__missed-field">
            <label htmlFor="journalit-tradetypeselector-234" className="label">
              {t('form.trade-type.missed-reason')}
            </label>
            <TextArea
              id="journalit-tradetypeselector-234"
              value={data.missedReason || ''}
              onChange={handleMissedReasonChange}
              placeholder={t('form.trade-type.missed-reason-placeholder')}
              rows={3}
              className="textarea journalit-trade-type-selector__textarea"
            />
          </div>
          <div className="field journalit-trade-type-selector__missed-field">
            <label
              htmlFor="journalit-tradetypeselector-exit-reason"
              className="label"
            >
              {t('form.trade-type.exit-reason')}
            </label>
            <TextArea
              id="journalit-tradetypeselector-exit-reason"
              value={data.exitReason || ''}
              onChange={handleExitReasonChange}
              placeholder={t('form.trade-type.exit-reason-placeholder')}
              rows={3}
              className="textarea journalit-trade-type-selector__textarea"
            />
          </div>
        </>
      )}
    </div>
  );
};


export const TradeTypeSelector = memo(
  TradeTypeSelectorComponent,
  (prevProps, nextProps) => {
    return (
      prevProps.data.isMissedTrade === nextProps.data.isMissedTrade &&
      prevProps.data.isBacktestTrade === nextProps.data.isBacktestTrade &&
      prevProps.data.isPlannedTrade === nextProps.data.isPlannedTrade &&
      prevProps.data.planDate === nextProps.data.planDate &&
      prevProps.allowPlanned === nextProps.allowPlanned &&
      prevProps.data.missedReason === nextProps.data.missedReason &&
      prevProps.data.exitReason === nextProps.data.exitReason &&
      prevProps.onChange === nextProps.onChange
    );
  }
);
