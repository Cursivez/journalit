import { useRef, useState } from 'react';
import type JournalitPlugin from '../../../../main';
import { t } from '../../../../lang/helpers';
import { eventBus } from '../../../../services/events/EventBus';
import {
  resolveTradeFormLayoutSettings,
  type TradeFormLayoutSettings,
} from '../../../../settings/types';
import {
  readTradeFormEntryPreferences,
  type TradeFormEntryPreferences,
} from '../tradeFormEntryPreferences';
import { notify, notifyError } from '../../../../utils/notify';

interface TradeFormLayoutSaveOptions {
  plugin: JournalitPlugin;
  applySavedLayout: (layout: TradeFormLayoutSettings) => void;
  onSave?: (layout: TradeFormLayoutSettings) => void;
  savingStateRef?: { current: boolean };
}

export function useTradeFormLayoutSave({
  plugin,
  applySavedLayout,
  onSave,
  savingStateRef,
}: TradeFormLayoutSaveOptions) {
  const [isSaving, setIsSaving] = useState(false);
  const saveInFlightRef = useRef(false);

  const saveLayout = async (
    layout: TradeFormLayoutSettings,
    entry: TradeFormEntryPreferences
  ) => {
    if (saveInFlightRef.current) return;
    const trade = plugin.settings.trade;
    const resolvedLayout = resolveTradeFormLayoutSettings(layout);
    const previousLayout = trade.tradeFormLayout;
    const previousEntry = readTradeFormEntryPreferences(trade);
    saveInFlightRef.current = true;
    if (savingStateRef) savingStateRef.current = true;
    try {
      setIsSaving(true);
      trade.tradeFormLayout = resolvedLayout;
      Object.assign(trade, entry);
      try {
        await plugin.saveSettings();
      } catch (error) {
        if (trade.tradeFormLayout === resolvedLayout) {
          trade.tradeFormLayout = previousLayout;
        }
        if (trade.useDollarValueInput === entry.useDollarValueInput) {
          trade.useDollarValueInput = previousEntry.useDollarValueInput;
        }
        if (trade.maeMfeInputMode === entry.maeMfeInputMode) {
          trade.maeMfeInputMode = previousEntry.maeMfeInputMode;
        }
        if (trade.showSeconds === entry.showSeconds) {
          trade.showSeconds = previousEntry.showSeconds;
        }
        throw error;
      }
      applySavedLayout(resolvedLayout);
      eventBus.publish('settings:changed', {
        section: 'trade',
        source: 'trade-form-layout',
      });
      notify(t('form.layout.saved'));
      onSave?.(resolvedLayout);
    } catch (error) {
      console.error('Failed to save trade form layout settings:', error);
      const message = error instanceof Error ? error.message : String(error);
      notifyError(t('notice.error.save-settings'), message);
    } finally {
      saveInFlightRef.current = false;
      if (savingStateRef) savingStateRef.current = false;
      setIsSaving(false);
    }
  };

  return { isSaving, saveLayout };
}
