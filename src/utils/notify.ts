import { Notice } from 'obsidian';

const LONG_NOTICE_MS = 8_000;

export type NoticeLength = 'standard' | 'long' | 'until-hidden';

const NOTICE_DURATION_MS: Record<NoticeLength, number | undefined> = {
  standard: undefined,
  long: LONG_NOTICE_MS,
  'until-hidden': 0,
};

export function notify(
  message: string | DocumentFragment,
  length: NoticeLength = 'standard'
): Notice {
  const duration = NOTICE_DURATION_MS[length];
  return duration === undefined
    ? new Notice(message)
    : new Notice(message, duration);
}

export function notifyError(message: string, cause?: unknown): Notice {
  const notice = new Notice(message, LONG_NOTICE_MS);
  const reason = noticeReason(cause);
  if (reason && reason !== message) {
    notice.messageEl.addClass('journalit-notice');
    notice.messageEl.createDiv({
      cls: 'journalit-notice__reason',
      text: reason,
    });
  }
  return notice;
}

function noticeReason(cause: unknown): string {
  if (cause instanceof Error) return cause.message.trim();
  if (typeof cause === 'string') return cause.trim();
  return '';
}
