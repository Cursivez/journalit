import type JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import { JournalitModal } from '../modals/JournalitModal';
import { createDomButton, createDomTextInput } from '../ui/domControls';
import { notify } from '../../utils/notify';

export class UnplannedSessionModal extends JournalitModal {
  private readonly onSubmit: (reason: string) => void;

  constructor(plugin: JournalitPlugin, onSubmit: (reason: string) => void) {
    super(plugin.app);
    this.onSubmit = onSubmit;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass('journalit-unplanned-session-modal');
    this.titleEl.setText(t('session-mode.unplanned.modal.title'));

    contentEl.createEl('p', {
      cls: 'journalit-unplanned-session-modal__description',
      text: t('session-mode.unplanned.modal.description'),
    });

    const inputId = 'journalit-unplanned-session-reason';
    contentEl.createEl('label', {
      cls: 'journalit-unplanned-session-modal__label',
      text: t('session-mode.unplanned.modal.reason-label'),
      attr: { for: inputId },
    });
    const input = createDomTextInput(contentEl, {
      id: inputId,
      containerCls: 'journalit-unplanned-session-modal__field',
      placeholder: t('session-mode.unplanned.modal.reason-placeholder'),
      attr: { maxlength: '200' },
    });

    const buttonRow = contentEl.createDiv({ cls: 'journalit-modal-actions' });
    createDomButton(buttonRow, {
      text: t('button.cancel'),
      onClick: () => this.close(),
    });
    createDomButton(buttonRow, {
      text: t('session-mode.unplanned.start'),
      variant: 'primary',
      onClick: () => submit(),
    });

    const submit = () => {
      const reason = input.value.trim();
      if (reason.length === 0) {
        notify(t('session-mode.unplanned.modal.reason-required'));
        input.focus();
        return;
      }
      this.onSubmit(reason);
      this.close();
    };

    input.addEventListener('keydown', (event) => {
      if (event.isComposing) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        submit();
      }
    });
    input.focus();
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
