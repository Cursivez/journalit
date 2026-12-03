import React, { useState } from 'react';
import type JournalitPlugin from '../../../main';
import {
  Minus,
  TrendingDown,
  TrendingUp,
  type ObsidianIconComponent,
} from '../../shared/icons/ObsidianIcon';
import { t } from '../../../lang/helpers';
import { notifyError } from '../../../utils/notify';
import { mergeClassNames } from '../../../utils/classNames';
import { Button } from '../../ui/Button';
import { useNoteFrontmatter } from '../hooks/useNoteFrontmatter';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import {
  MARKET_BIAS_OUTCOMES,
  marketBiasOutcomeUpdate,
  readMarketBias,
  withMarketBiasOutcome,
  type MarketBiasDirection,
  type MarketBiasEntry,
  type MarketBiasOutcome,
} from '../../../services/reviews/marketBias';

const DIRECTION_ICONS: Record<MarketBiasDirection, ObsidianIconComponent> = {
  long: TrendingUp,
  neutral: Minus,
  short: TrendingDown,
};

function directionLabel(bias: MarketBiasDirection): string {
  switch (bias) {
    case 'long':
      return t('widget.market-bias.long');
    case 'neutral':
      return t('widget.market-bias.neutral');
    case 'short':
      return t('widget.market-bias.short');
  }
}

function outcomeLabel(outcome: MarketBiasOutcome): string {
  switch (outcome) {
    case 'played-out':
      return t('widget.bias-check.outcome.played-out');
    case 'mixed':
      return t('widget.bias-check.outcome.mixed');
    case 'not-played-out':
      return t('widget.bias-check.outcome.not-played-out');
  }
}

interface PendingOutcome {
  ticker: string | undefined;
  outcome: MarketBiasOutcome | null;
}

interface BiasCheckPromptProps {
  filePath: string;
  plugin: JournalitPlugin;
  readOnly: boolean;
  previewEntries?: MarketBiasEntry[];
}

export const BiasCheckPrompt: React.FC<BiasCheckPromptProps> = ({
  filePath,
  plugin,
  readOnly,
  previewEntries,
}) => {
  const frontmatter = useNoteFrontmatter(plugin, filePath);
  const [pending, setPending] = useState<PendingOutcome[]>([]);

  const entries = pending.reduce<MarketBiasEntry[]>(
    (current, answer) =>
      withMarketBiasOutcome(current, answer.ticker, answer.outcome),
    previewEntries ?? readMarketBias(frontmatter)
  );
  if (entries.length === 0) return null;

  const setOutcome = async (
    ticker: string | undefined,
    outcome: MarketBiasOutcome | null
  ) => {
    const answer: PendingOutcome = { ticker, outcome };
    setPending((current) => [...current, answer]);
    try {
      await plugin.drcService.updateDRCFrontmatterWith(
        filePath,
        (current) => marketBiasOutcomeUpdate(current, ticker, outcome),
        'bias-check'
      );
    } catch (error) {
      console.error('[BiasCheckPrompt] Failed to save bias outcome:', error);
      notifyError(t('widget.bias-check.save-failed'), error);
    } finally {
      setPending((current) => current.filter((item) => item !== answer));
    }
  };

  return (
    <div {...shareCaptureExcludeProps} className="journalit-bias-check">
      <div className="journalit-bias-check-question">
        {t('widget.bias-check.question')}
      </div>
      <div className="journalit-bias-check-rows">
        {entries.map((entry) => {
          const DirectionIcon = DIRECTION_ICONS[entry.bias];
          const rowName = entry.ticker ?? directionLabel(entry.bias);
          return (
            <React.Fragment key={entry.ticker ?? ''}>
              <span className="journalit-bias-check-row-label">
                {entry.ticker !== undefined && (
                  <span className="journalit-bias-check-ticker">
                    {entry.ticker}
                  </span>
                )}
                <span className="journalit-bias-check-called">
                  <DirectionIcon size={12} aria-hidden="true" />
                  {directionLabel(entry.bias)}
                </span>
              </span>
              <div
                className="journalit-bias-check-choice"
                role="group"
                aria-label={t('widget.bias-check.row-aria', { row: rowName })}
              >
                {MARKET_BIAS_OUTCOMES.map((outcome) => {
                  const selected = entry.outcome === outcome;
                  return (
                    <Button
                      key={outcome}
                      variant="plain"
                      size="small"
                      className={mergeClassNames(
                        'journalit-bias-check-option',
                        selected && `is-selected is-${outcome}`
                      )}
                      aria-pressed={selected}
                      disabled={readOnly}
                      onClick={() =>
                        void setOutcome(entry.ticker, selected ? null : outcome)
                      }
                    >
                      {outcomeLabel(outcome)}
                    </Button>
                  );
                })}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
