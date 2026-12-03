import React from 'react';
import { t } from '../../lang/helpers';
import { Button } from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import { formatAlias } from '../../services/share/alias';
import { openPublicAliasSettings } from '../../settings/publicAliasSettings';
import { usePlugin } from '../../hooks/usePlugin';
import type { PublicNameState } from './usePublicName';

function aliasHint(publicName: PublicNameState): string {
  if (publicName.status === 'loading') {
    return t('share.verified.alias-loading');
  }
  if (publicName.status === 'unavailable') {
    return t('share.verified.alias-unavailable');
  }
  if (publicName.name === null) {
    return t('share.verified.alias-missing');
  }
  return t('share.verified.alias-shown', {
    alias: formatAlias(publicName.name),
  });
}

const AliasOption: React.FC<{
  showUsername: boolean;
  publicName: PublicNameState;
  disabled: boolean;
  onShowChange: (show: boolean) => void;
}> = ({ showUsername, publicName, disabled, onShowChange }) => {
  const plugin = usePlugin();
  const alias = publicName.status === 'ready' ? publicName.name : null;
  return (
    <div className="journalit-review-share-name-option">
      <Checkbox
        className="journalit-review-share-option"
        checked={showUsername && alias !== null}
        disabled={disabled || alias === null}
        onChange={onShowChange}
        label={t('share.verified.show-alias')}
        description={aliasHint(publicName)}
      />
      {publicName.status === 'ready' && (
        <Button
          variant="secondary"
          size="small"
          className="journalit-review-share-name-action"
          disabled={disabled || plugin === null}
          onClick={() => {
            if (plugin) openPublicAliasSettings(plugin);
          }}
        >
          {alias === null
            ? t('share.verified.alias-set')
            : t('share.verified.alias-change')}
        </Button>
      )}
    </div>
  );
};

export const VerifiedShareOptions: React.FC<{
  verifyQr: boolean;
  showUsername: boolean;
  publicName: PublicNameState;
  refused: boolean;
  disabled: boolean;
  hint?: string;
  refusedHint?: string;
  onChange: (changes: { verifyQr?: boolean; showUsername?: boolean }) => void;
}> = ({
  verifyQr,
  showUsername,
  publicName,
  refused,
  disabled,
  hint,
  refusedHint,
  onChange,
}) => (
  <>
    <Checkbox
      className="journalit-review-share-option"
      checked={verifyQr}
      disabled={disabled}
      onChange={(next) => onChange({ verifyQr: next })}
      label={t('share.verified.qr')}
      description={
        verifyQr && refused
          ? (refusedHint ?? t('share.verified.qr-unavailable'))
          : (hint ?? t('share.verified.qr-hint'))
      }
    />
    {verifyQr && (
      <AliasOption
        showUsername={showUsername}
        publicName={publicName}
        disabled={disabled}
        onShowChange={(show) => onChange({ showUsername: show })}
      />
    )}
  </>
);
