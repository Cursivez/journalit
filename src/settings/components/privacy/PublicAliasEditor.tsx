import React, { useState } from 'react';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { Input } from '../../../components/core/Input';
import { Button } from '../../../components/ui/Button';
import { usePublicName } from '../../../components/share/usePublicName';
import { BackendSecretStorage } from '../../../services/backend/BackendSecretStorage';
import { VerifiedShareClient } from '../../../services/share/VerifiedShareClient';
import {
  ALIAS_MAX_LENGTH,
  aliasFormatProblem,
  normalizeAlias,
  type AliasProblem,
} from '../../../services/share/alias';
import { logger } from '../../../utils/logger';

type AliasError = AliasProblem | 'failed';

const ALIAS_ERROR_KEYS = {
  length: 'share.verified.alias-error-length',
  characters: 'share.verified.alias-error-characters',
  reserved: 'share.verified.alias-error-reserved',
  taken: 'share.verified.alias-error-taken',
  failed: 'share.verified.alias-error-failed',
} as const satisfies Record<AliasError, string>;

const AliasForm: React.FC<{ current: string | null }> = ({ current }) => {
  const [draft, setDraft] = useState(current ?? '');
  const [error, setError] = useState<AliasError | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    const alias = normalizeAlias(draft);
    const problem = alias === '' ? null : aliasFormatProblem(alias);
    if (problem) {
      setError(problem);
      return;
    }
    if (alias === '' && current === null) return;
    setSaving(true);
    try {
      const result = await new VerifiedShareClient().setPublicName(
        alias === '' ? null : alias
      );
      if (result.kind === 'refused') {
        setError(result.reason);
        return;
      }
      setDraft(result.publicName ?? '');
    } catch (failure) {
      logger.debug('Alias save failed', failure);
      setError('failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="journalit-public-alias">
      <div className="journalit-public-alias__row">
        <div className="journalit-public-alias__entry">
          <span className="journalit-public-alias__at" aria-hidden="true">
            @
          </span>
          <Input
            containerClassName="journalit-public-alias__field"
            size="sm"
            value={draft}
            aria-label={t('settings.general.public-alias')}
            maxLength={ALIAS_MAX_LENGTH + 1}
            autoComplete="off"
            spellCheck={false}
            disabled={saving}
            className={error ? 'error' : undefined}
            aria-invalid={error !== null}
            onChange={(value) => {
              setDraft(value);
              setError(null);
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              void save();
            }}
          />
        </div>
        <Button
          variant="primary"
          size="small"
          loading={saving}
          disabled={current === null && draft.trim() === ''}
          onClick={save}
        >
          {t('share.verified.alias-save')}
        </Button>
      </div>
      <div className="journalit-public-alias__hint">
        {t('settings.general.public-alias-hint')}
      </div>
      {error && (
        <div className="journalit-public-alias__error" role="alert">
          {t(ALIAS_ERROR_KEYS[error])}
        </div>
      )}
    </div>
  );
};

export function PublicAliasEditor({ plugin }: { plugin: JournalitPlugin }) {
  const signedIn = BackendSecretStorage.getAuthToken(plugin) !== null;
  const publicName = usePublicName(signedIn);

  if (!signedIn) {
    return (
      <div className="journalit-public-alias__status">
        {t('settings.general.public-alias-signed-out')}
      </div>
    );
  }
  if (publicName.status === 'loading') {
    return (
      <div className="journalit-public-alias__status">
        {t('share.verified.alias-loading')}
      </div>
    );
  }
  if (publicName.status === 'unavailable') {
    return (
      <div className="journalit-public-alias__status">
        {t('share.verified.alias-unavailable')}
      </div>
    );
  }
  return <AliasForm key={publicName.name ?? ''} current={publicName.name} />;
}
