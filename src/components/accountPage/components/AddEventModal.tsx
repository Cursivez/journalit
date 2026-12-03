import { App } from 'obsidian';
import React, { useCallback, useState, type Ref } from 'react';
import JournalitPlugin from '../../../main';
import { TransactionType } from '../../../services/account/types';
import { Button } from '../../ui/Button';
import {
  formatDateDisplay,
  formatLocalDateString,
  getUserDateFormat,
  isValidDate,
} from '../../../utils/dateUtils';
import {
  CurrencyProvider,
  useCurrency,
} from '../../../contexts/CurrencyContext';
import { t } from '../../../lang/helpers';
import {
  AccountEventDescriptionField,
  PRIOR_PAYOUT_EVENT,
  type AccountEventType,
} from './AccountEventDescriptionField';
import { FastDateTimeInput } from '../../core/FastDateTimeInput';
import {
  DateDraftGateContext,
  useDateDraftGate,
} from '../../core/DateDraftGate';
import { showActionConfirmationModal } from '../../shared/ConfirmationModal';
import {
  formatTimeOfDay,
  getUse24HourTimeSetting,
} from '../../../utils/timeFormat';
import {
  accountEventDateForSave,
  isFutureAccountEvent,
} from './accountEventDate';
import { DropdownSelect } from '../../shared/DropdownSelect';
import { Input } from '../../core/Input';
import {
  FormDrawer,
  useFormDrawerCloseState,
  type FormDrawerCloseHandle,
} from '../../shared/drawer/FormDrawer';
import { DrawerBody, DrawerFooter } from '../../shared/drawer/Drawer';
import { notify, notifyError } from '../../../utils/notify';

const EVENT_TYPES: readonly AccountEventType[] = [
  TransactionType.DEPOSIT,
  TransactionType.WITHDRAWAL,
  PRIOR_PAYOUT_EVENT,
];

function eventTypeFromSelect(value: string): AccountEventType {
  return (
    EVENT_TYPES.find((type) => String(type) === value) ??
    TransactionType.DEPOSIT
  );
}

function eventTypeLabel(type: AccountEventType): string {
  if (type === PRIOR_PAYOUT_EVENT)
    return t('account.add-event.type.prior-payout');
  return type === TransactionType.DEPOSIT
    ? t('account.add-event.type.deposit')
    : t('account.add-event.type.withdrawal');
}

interface EventData {
  type: AccountEventType;
  amount: string;
  date: Date | null;
  description: string;
}

interface AddEventInitialValues {
  type: TransactionType;
  amount?: number;
  description?: string;
}

interface AddEventModalProps {
  app: App;
  plugin: JournalitPlugin;
  accountName: string;
  onSave: () => void;
  initial?: AddEventInitialValues;
}

interface AddEventDrawerContentProps extends AddEventModalProps {
  requestClose: () => void;
  closeDrawer: () => void;
  closeHandle: Ref<FormDrawerCloseHandle>;
}

interface AddEventConfirmationOptions {
  app: App;
  eventData: EventData;
  amount: number;
  accountName: string;
  currency: string;
  eventDate: Date;
  includeTime: boolean;
  use24HourTime: boolean;
}

function showAddEventConfirmation({
  app,
  eventData,
  amount,
  accountName,
  currency,
  eventDate: date,
  includeTime,
  use24HourTime,
}: AddEventConfirmationOptions): Promise<boolean> {
  const formatCurrency = (value: number) =>
    value.toLocaleString('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    });
  const typeText =
    eventData.type === PRIOR_PAYOUT_EVENT
      ? t('account.add-event.confirm.type.prior-payout')
      : eventTypeLabel(eventData.type).toLowerCase();
  const eventDate = `${formatDateDisplay(date, getUserDateFormat())}${includeTime ? ` ${formatTimeOfDay(date, use24HourTime, true)}` : ''}`;

  return showActionConfirmationModal(app, {
    title: t('account.add-event.confirm.title'),
    cancelValue: false,
    renderContent: (contentEl) => {
      const container = contentEl.createDiv({
        cls: 'journalit-confirmation-content',
      });
      const infoBox = container.createDiv({
        cls: 'journalit-confirmation-content__info',
      });
      infoBox.createEl('p', {
        text: t('account.add-event.confirm.message', {
          type: typeText,
          amount: formatCurrency(amount),
          account: accountName,
          date: eventDate,
        }),
        cls: 'journalit-confirmation-modal__message',
      });

      if (eventData.description) {
        infoBox.createEl('p', {
          text: t('account.add-event.confirm.description', {
            description: eventData.description,
          }),
          cls: 'journalit-confirmation-modal__message',
        });
      }
    },
    actions: [
      {
        value: false,
        label: t('button.cancel'),
        variant: 'secondary',
        initialFocus: true,
      },
      {
        value: true,
        label: t('account.add-event.button.add'),
        variant: 'primary',
      },
    ],
  });
}

const AddEventModalContent: React.FC<AddEventDrawerContentProps> = ({
  app,
  plugin,
  accountName,
  onSave,
  initial,
  requestClose,
  closeDrawer,
  closeHandle,
}) => {
  const dateDraftGate = useDateDraftGate();
  const [isSaving, setIsSaving] = useState(false);
  const [dateEdited, setDateEdited] = useState(false);
  const { currency: globalCurrency } = useCurrency();

  const accountCurrency =
    plugin.settings?.account?.accountMetadata?.[accountName]?.currency;
  const currency = accountCurrency || globalCurrency;
  const isProp = Boolean(
    plugin.settings.account?.accountMetadata?.[accountName]?.propChallenge
  );

  const formatCurrency = (amount: number): string => {
    return amount.toLocaleString('en-US', {
      style: 'currency',
      currency: currency,
    });
  };

  const [eventData, setEventData] = useState<EventData>({
    type: initial?.type ?? TransactionType.DEPOSIT,
    amount: initial?.amount !== undefined ? initial.amount.toFixed(2) : '',
    date: new Date(),
    description: initial?.description ?? '',
  });
  const [initialValues] = useState(() => ({
    type: initial?.type ?? TransactionType.DEPOSIT,
    amount: initial?.amount !== undefined ? initial.amount.toFixed(2) : '',
    description: initial?.description ?? '',
  }));
  const hasUnsavedInput = useCallback(
    () =>
      dateEdited ||
      eventData.type !== initialValues.type ||
      eventData.amount.trim() !== initialValues.amount ||
      eventData.description.trim() !== initialValues.description,
    [dateEdited, eventData, initialValues]
  );
  useFormDrawerCloseState(closeHandle, isSaving, hasUnsavedInput);
  const isPriorPayout = eventData.type === PRIOR_PAYOUT_EVENT;
  const includeTime = isProp && !isPriorPayout;
  const typeOptions = EVENT_TYPES.filter(
    (type) => isProp || type !== PRIOR_PAYOUT_EVENT
  ).map((value) => ({
    value,
    label: eventTypeLabel(value),
  }));

  const handleSave = async () => {
    if (!dateDraftGate.confirm()) return;
    try {
      setIsSaving(true);

      if (!eventData.amount || parseFloat(eventData.amount) <= 0) {
        notifyError(t('account.add-event.error.amount-required'));
        return;
      }

      if (!eventData.date) {
        notifyError(t('account.add-event.error.date-required'));
        return;
      }

      const amount = parseFloat(eventData.amount);

      if (!isValidDate(eventData.date)) {
        notifyError(t('account.add-event.error.invalid-date'));
        return;
      }

      const eventDate = accountEventDateForSave({
        date: eventData.date,
        includeTime,
      });
      if (
        isFutureAccountEvent({
          date: eventData.date,
          includeTime,
          now: new Date(),
        })
      ) {
        notifyError(t('account.add-event.error.future-date'));
        return;
      }

      const shouldProceed = await showAddEventConfirmation({
        app,
        eventData,
        amount,
        accountName,
        currency,
        eventDate: eventData.date,
        includeTime,
        use24HourTime: getUse24HourTimeSetting(plugin),
      });
      if (!shouldProceed) {
        return;
      }

      if (eventData.type === PRIOR_PAYOUT_EVENT) {
        await plugin.accountPageService?.addPriorPayout(accountName, {
          date: formatLocalDateString(eventData.date),
          amount,
          ...(eventData.description ? { note: eventData.description } : {}),
        });
      } else if (eventData.type === TransactionType.DEPOSIT) {
        await plugin.accountPageService?.addManualDeposit(
          accountName,
          amount,
          eventDate,
          eventData.description || undefined,
          includeTime ? 'instant' : 'day'
        );
      } else {
        await plugin.accountPageService?.addManualWithdrawal(
          accountName,
          amount,
          eventDate,
          eventData.description || undefined,
          includeTime ? 'instant' : 'day'
        );
      }

      notify(
        t('account.add-event.success', {
          type: eventTypeLabel(eventData.type),
          amount: formatCurrency(amount),
        })
      );

      onSave();

      closeDrawer();
    } catch (error: unknown) {
      console.error('Error adding transaction:', error);
      notifyError(t('account.add-event.error.failed'), error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DateDraftGateContext.Provider value={dateDraftGate}>
      <DrawerBody>
        <div className="add-event-form">
          <div className="setting-item two-column">
            <div className="column">
              <div className="setting-item-info">
                <div className="setting-item-name">
                  {t('account.add-event.field.type')}
                </div>
                <div className="setting-item-description">
                  {isPriorPayout
                    ? t('account.add-event.field.type-desc.prior-payout')
                    : t('account.add-event.field.type-desc')}
                </div>
              </div>
              <div className="setting-item-control">
                <DropdownSelect
                  ariaLabel={t('account.add-event.field.type')}
                  value={eventData.type}
                  options={typeOptions}
                  disabled={isSaving}
                  onBeforeChange={() => dateDraftGate.confirm()}
                  onChange={(nextValue) =>
                    setEventData((currentData) => ({
                      ...currentData,
                      type: eventTypeFromSelect(nextValue),
                      description: '',
                    }))
                  }
                />
              </div>
            </div>
            <div className="column">
              <div className="setting-item-info">
                <div className="setting-item-name">
                  {t('account.add-event.field.amount')}
                </div>
                <div className="setting-item-description">
                  {t('account.add-event.field.amount-desc', { currency })}
                </div>
              </div>
              <div className="setting-item-control">
                <Input
                  variant="modal"
                  aria-label={t('account.add-event.field.amount')}
                  type="number"
                  value={eventData.amount}
                  onChange={(nextValue: string) =>
                    setEventData((currentData) => ({
                      ...currentData,
                      amount: nextValue,
                    }))
                  }
                  onFocus={(e: React.FocusEvent<HTMLInputElement>) => {
                    if (eventData.amount === '0' || eventData.amount === '') {
                      e.target.value = '';
                    }
                  }}
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  disabled={isSaving}
                />
              </div>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-item-info">
              <div className="setting-item-name">
                {t('account.add-event.field.date')}
              </div>
              <div className="setting-item-description">
                {t('account.add-event.field.date-desc')}
              </div>
            </div>
            <div className="setting-item-control">
              <FastDateTimeInput
                value={eventData.date ?? undefined}
                includeTime={includeTime}
                showSeconds={includeTime}
                use24HourTime={getUse24HourTimeSetting(plugin)}
                onChange={(value) => {
                  setDateEdited(true);
                  setEventData((currentData) => ({
                    ...currentData,
                    date: value instanceof Date ? value : null,
                  }));
                }}
                disabled={isSaving}
              />
            </div>
          </div>
          <AccountEventDescriptionField
            label={t('account.add-event.field.description')}
            hint={t('account.add-event.field.description-desc')}
            value={eventData.description}
            eventType={eventData.type}
            disabled={isSaving}
            onChange={(description) =>
              setEventData((currentData) => ({ ...currentData, description }))
            }
          />

          <DrawerFooter>
            <div className="journalit-modal-actions">
              <Button
                variant="secondary"
                onClick={requestClose}
                disabled={isSaving}
                className="journalit-modal-actions__cancel cancel-button"
              >
                {t('button.cancel')}
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={isSaving}
                className="journalit-modal-actions__primary add-event-button accent-button"
              >
                {isSaving
                  ? t('account.add-event.button.adding')
                  : t('account.add-event.button.add')}
              </Button>
            </div>
          </DrawerFooter>
        </div>
      </DrawerBody>
    </DateDraftGateContext.Provider>
  );
};

export function openAddEventModal(
  app: App,
  plugin: JournalitPlugin,
  accountName: string,
  onSave: () => void,
  initial?: AddEventInitialValues
): void {
  new FormDrawer({
    plugin,
    key: `account-event:${accountName}`,
    title: t('account.add-event.title'),
    panelClassName: 'journalit-account-event-drawer',
    unsavedChangesMessage: [{ text: t('form.modal.unsaved-changes.body2') }],
    render: (controls) => (
      <CurrencyProvider>
        <AddEventModalContent
          app={app}
          plugin={plugin}
          accountName={accountName}
          onSave={onSave}
          requestClose={controls.requestClose}
          closeDrawer={controls.closeWithoutConfirm}
          closeHandle={controls.closeHandle}
          {...(initial ? { initial } : {})}
        />
      </CurrencyProvider>
    ),
  }).open();
}
