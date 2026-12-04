

const en = {
  'tradelog.export.button': 'Export',
  'tradelog.export.title': 'Export trades',
  'tradelog.export.format': 'Format',
  'tradelog.export.scope':
    '{count} matching trades · {columns} visible columns',
  'tradelog.export.raw':
    'Unmasked values, even in Privacy Mode. P&L is money, not R; images are paths only.',
  'tradelog.export.mobile': 'On mobile, the file is saved to the vault root.',
  'tradelog.export.saved': 'Export saved to vault: {filename}',
  'tradelog.export.failed': "Couldn't export the trades.",
  'tradelog.export.empty':
    'No matching trades or visible data columns to export.',
  'tradelog.export.guide':
    'Use Export to save all matching trades as CSV, JSON, or Markdown using your visible columns and their order. Files contain unmasked data, even in Privacy Mode.',
  'trade-import.recovery.bybit-header.columns':
    'Missing required columns: {columns}.',
  'trade-import.recovery.bybit-header.title':
    'Check the Bybit header or export',
  'trade-import.recovery.bybit-header.message':
    'The selected header does not match Bybit Trade History. Check the header row or export trades with filled prices and quantities, not just order prices. To map another format, explicitly choose {manualSource}.',
  'update.installed.title': "What's New",
  'settings.general.announcements': 'Show announcements',
  'settings.general.announcements-desc':
    'Occasional news from Journalit, such as sales and new features, in a small card. When off, Journalit does not download announcements.',
  'announcements.card.aria-label': 'Journalit announcement',
  'announcements.card.hide': 'Hide this announcement',
  'settings.general.available-update-notifications':
    'When an update is available',
  'settings.general.available-update-notifications-desc':
    'Check for new versions daily and show an update reminder. Turn off to see only post-update release highlights.',
  'account.edit.field.unscoped-live-balance-desc':
    'An earlier balance correction could not be assigned to a phase. It is preserved; enter the current broker balance to reconcile the active phase.',
  'account.prop-challenge.rule.help.target-amount':
    'Absolute targets use account currency; percentages use this phase’s starting balance. Progress uses phase balance gain after any daily profit-credit cap, excluding unrealized P&L.',
  'account.prop-challenge.rule.target-needs-balance':
    'A percentage target needs a starting balance above 0.',
  'account.prop-challenge.rule.help.credit-withdrawals':
    'Adds recorded gross withdrawal amounts back to absolute target progress. Does not change the balance or payout eligibility.',
  'account.prop-challenge.rule.help.drawdown-amount':
    'Currency distance below the starting balance (static) or realized balance high-water mark (trailing). Touching the floor breaches the rule.',
  'account.prop-challenge.rule.help.drawdown-mode':
    'Static keeps a fixed floor. EOD trailing follows trading-day closing highs; intraday trailing follows recorded realized-balance transactions, not unrealized equity.',
  'account.prop-challenge.rule.help.lock-balance':
    'Ceiling for the trailing drawdown floor, not an activation balance. The floor stops rising at this balance. Blank means no ceiling.',
  'account.prop-challenge.rule.help.daily-loss-amount':
    'Currency limit on the worst cumulative net realized trade loss within a trading day, not a decline from the day’s peak. Touching the limit breaches.',
  'account.prop-challenge.rule.help.breach-action':
    'Fail account keeps a historical breach active. Pause until next session applies only to the current trading day; past breaches remain in history.',
  'account.prop-challenge.rule.help.daily-loss-model':
    'Choose a fixed limit, permanent profit-threshold change, peak-EOD-profit scaling, or prior-EOD profit tiers. The conditional fields configure the selected model.',
  'account.prop-challenge.rule.help.profit-basis':
    'Cumulative trade profit excludes cashflows. Current account profit includes them, so payouts reduce it. Both use prior trading-day closes.',
  'account.prop-challenge.rule.help.position-model':
    'Choose a fixed per-trade limit, one additional contract per profit step, or explicit profit tiers. Scaling uses prior trading-day closes.',
  'account.prop-challenge.rule.help.max-contracts':
    'Maximum size per trade after optional micro conversion, not combined exposure across trades. Exceeding the limit breaches the rule.',
  'account.prop-challenge.rule.help.initial-contracts':
    'Initial per-trade contract limit before completed end-of-day profit earns larger limits.',
  'account.prop-challenge.rule.help.maximum-contracts':
    'Optional ceiling on profit-based contract increases. Blank means no additional ceiling.',
  'account.prop-challenge.rule.help.daily-profit':
    'Currency threshold for a qualifying day’s net realized trade P&L, including wins, losses and costs. Unrealized profit and cashflows do not qualify.',
  'account.prop-challenge.rule.help.consistency-cushion':
    'Added to the maximum best-day share in percentage points: 30% + 5 points permits 35%. Blank adds no cushion.',
  'account.prop-challenge.rule.help.daily-profit-cap':
    'Currency cap on each trading day’s profit credited toward the phase target. Excess stays in the balance; losses still count in full.',
  'account.prop-challenge.rule.help.live-review':
    'Net realized profit one trading day must reach for review eligibility. Does not automatically advance the phase or grant a live account.',
  'account.profiles.no-matching-phase':
    'No matching phase in these firm rules.',
  'account.profiles.history-unchanged': 'Earlier history stays unchanged.',
  'account.profiles.notice-title': 'Updated firm rules available',
  'account.profiles.notice-description':
    "The firm's published rules differ from the ones saved on this account. Your account rules have not changed.",
  'account.profiles.review-changes': 'Review changes',
  'account.profiles.check-failed': 'Rule updates could not be checked.',
  'account.profiles.retry': 'Retry',
  'account.profiles.source-changed':
    "The firm's rules changed while this review was open. Reopen the review before applying.",
  'account.profiles.retain': 'Keep current rules',
  'account.profiles.not-configured': 'Not configured',
  'account.profiles.no-rule-changes':
    'No rule or payout-policy differences for this phase.',
  'account.profiles.accept': 'Apply update',
  'account.profiles.cached':
    'Using cached firm rules; the latest rules could not be checked.',
  'account.profiles.account-phase': 'Account phase',
  'account.profiles.choose': 'Choose saved rules',
  'account.profiles.completed': 'Completed phases keep their original rules.',
  'account.profiles.confirm': 'These rules apply to my account.',
  'account.profiles.currency':
    'Choose an account currency matching these rules before applying them.',
  'account.profiles.current': 'Current account rules',
  'account.profiles.custom-transition': 'Custom transition terms',
  'account.profiles.cycle-start': 'Payout cycle start (local time)',
  'account.profiles.delete-help':
    'Delete these saved rules? Accounts already using them will not change.',
  'account.profiles.effective': 'Effective from (local time)',
  'account.profiles.correction-title': 'Catalog correction',
  'account.profiles.correction-source': 'Rule source',
  'account.profiles.correction-period': 'Affected history',
  'account.profiles.correction-history': 'Rule corrections',
  'account.profiles.correction-before': 'Before',
  'account.profiles.correction-after': 'After',
  'account.profiles.correction-stale':
    'Account history changed. Reopen this review before applying the correction.',
  'account.profiles.correction-effect': 'Effect on this account',
  'account.profiles.not-failed': 'Not failed',
  'account.profiles.correction-consent': 'Recalculate history',
  'account.profiles.correction-consent-help':
    'Replaces this phase’s rules for the affected history and re-checks its result. Trades and payments are not changed.',
  'account.profiles.correction-period-open': 'From {date}',
  'account.profiles.correction-details': 'Details',
  'account.profiles.correction-apply': 'Apply correction',
  'account.profiles.purchase-date': 'Original purchase date',
  'account.profiles.save-purchase': 'Save purchase date',
  'account.profiles.purchase-needed':
    'Enter the original purchase date to check these terms.',
  'account.profiles.purchase-excluded':
    'This purchase keeps its existing terms.',
  'account.profiles.purchase-uncertain':
    'Applicability needs confirmation from the firm. Rules stay unchanged.',
  'account.profiles.initial-terms':
    'These terms apply from purchase or before this phase. Review the initial setup separately; history stays unchanged.',
  'account.profiles.announcement': 'Firm announcement',
  'account.profiles.firm-effective': 'Firm-confirmed effective date',
  'account.profiles.published-date': 'Published effective date',
  'account.profiles.applicability-checking': 'Checking applicability…',
  'account.profiles.error':
    'Could not save the rules. Check the values and try again.',
  'account.profiles.floor': 'Drawdown floor at transition',
  'account.profiles.history': 'Rule history',
  'account.profiles.history-help':
    'Earlier rules are retained. Use Review rule update to change a versioned phase; direct editing is locked to protect history.',
  'account.profiles.incoming': 'Incoming firm rules',
  'account.profiles.independent':
    'Saved rules are local to this vault. Applying them creates an independent copy on the account; saving a new revision never changes existing accounts.',
  'account.profiles.keep-local': 'Keep mine:',
  'account.profiles.keep-payout': 'Keep current payout policy',
  'account.profiles.library': 'My saved rules',
  'account.profiles.locked': 'Drawdown floor is already locked',
  'account.profiles.missing': 'These saved rules no longer exist.',
  'account.profiles.peak': 'Carried peak balance',
  'account.profiles.review': 'Review rule update',
  'account.profiles.save-new': 'Save these rules',
  'account.profiles.saved': 'Saved to My saved rules.',
  'account.profiles.update-saved': 'Update saved rules',
  'account.profiles.delete-saved': 'Delete saved rules',
  'account.profiles.save-revision':
    'Save as a new revision of the selected rules',
  'account.profiles.source-phase': 'Firm rules phase',
  'account.profiles.transition-help':
    'No verified transition defaults are supplied. Enter firm-confirmed terms: floor, peak and payout cycle start. These are marked custom. Phase profit and lifetime payout count are retained; older trades keep their original rules.',
  'account.profiles.transition-source': 'Firm confirmation or reference',
  'account.profiles.link-intro':
    "Link this challenge to its firm's rules and Journalit will tell you when the firm changes them. First you review how they differ from this account's rules; nothing changes until you apply.",
  'account.profiles.link-title': 'Link to firm rules',
  'account.profiles.choose-source': 'Choose firm rules',
  'trade-sync.tradovate.status.setup-required': 'Account setup required',
  'trade-sync.tradovate.status.connecting': 'Connecting',
  'trade-sync.tradovate.status.paused': 'Paused',
  'trade-sync.tradovate.status.reauthorization-required':
    'Reauthorization required',
  'trade-sync.tradovate.status.deleting': 'Deleting cloud data',
  'trade-sync.tradovate.status.error': 'Connection error',

  'trade-sync.tradovate.sync-complete-connection':
    '{connection} synchronization completed.',
  'trade-sync.tradovate.sync-partial-connection':
    '{connection} synchronization completed with issues.',
  'trade-sync.tradovate.sync-all': 'Sync all',
  'trade-sync.tradovate.sync-all-complete':
    'Synchronized {succeeded} of {total} Tradovate connections.',
  'trade-sync.tradovate.sync-all-partial':
    'Synchronized {succeeded} of {total} Tradovate connections. Review the connections with issues.',
  'trade-sync.tradovate.sync-all-provider-partial':
    'Synchronized {succeeded} of {total} Tradovate connections · sync partly finished',
  'trade-sync.tradovate.connect-another': 'Connect another Tradovate account',
  'trade-sync.tradovate.no-connections':
    'Connect a Tradovate account on Journalit.co to configure and synchronize it here.',
  'trade-sync.tradovate.claimed-by-connection':
    'Synchronization is enabled through {connection}. Disable it there before switching this account.',
  'trade-sync.tradovate.claim-conflict':
    'Another Tradovate connection claimed this account. Review the refreshed connection cards before trying again.',
  'trade-sync.tradovate.reconciliation-issues':
    '{count} reconciliation issue(s)',
  'trade-sync.tradovate.website-connection-description':
    'Connect or reauthorize Tradovate securely on Journalit.co, then return here to choose accounts and synchronize your vault.',
  'trade-sync.tradovate.paused-website-description':
    'This Tradovate connection is paused. Manage it on Journalit.co to review or resume it.',
  'trade-sync.tradovate.plugin-sync-description':
    'One sync fetches your latest Tradovate activity and writes the resulting trades into this vault.',
  'trade-sync.tradovate.connect': 'Connect',
  'trade-sync.tradovate.manage-connection': 'Manage connection',
  'trade-sync.tradovate.setup-guide': 'Setup guide',
  'trade-sync.tradovate.setup-and-sync': 'Finish setup and sync',
  'trade-sync.tradovate.sync-to-vault': 'Sync',
  'trade-sync.tradovate.discovery-description':
    'Journalit needs to discover the Demo and Live accounts available through your Tradovate connection.',
  'trade-sync.tradovate.discover-accounts': 'Discover Tradovate accounts',
  'trade-sync.tradovate.discovering': 'Discovering accounts…',
  'trade-sync.tradovate.discovery-failed':
    "Couldn't find your Tradovate accounts. Try again or manage the connection on Journalit.co.",
  'trade-sync.tradovate.sync-account': 'Include in sync',
  'trade-sync.tradovate.history-label': 'Initial history',
  'trade-sync.tradovate.history-all': 'All available history',
  'trade-sync.tradovate.history-recent': 'Recent 90 days',
  'trade-sync.tradovate.history-custom': 'From a specific date',
  'trade-sync.tradovate.history-new': 'New trades only',
  'trade-sync.tradovate.start-date': 'Start date',

  'trade-sync.tradovate.mapping-required':
    'Choose a local vault account for every enabled Tradovate account.',
  'trade-sync.tradovate.custom-date-required':
    'Choose a start date for each custom history selection.',
  'trade-sync.tradovate.recovery-title': 'Restore missing trade notes',
  'trade-sync.tradovate.recovery-count': '{count} trade note(s) to restore',
  'trade-sync.tradovate.recovery-select-account':
    'Select a local account before restoring trade notes.',
  'trade-sync.tradovate.recovery-confirm':
    'Restore {count} trade note(s) to {account}?',

  'trade-sync.ctrader.status.setup-required': 'Account setup required',
  'trade-sync.ctrader.status.connecting': 'Connecting',
  'trade-sync.ctrader.status.paused': 'Paused',
  'trade-sync.ctrader.status.reauthorization-required':
    'Reauthorization required',
  'trade-sync.ctrader.status.deleting': 'Deleting cloud data',
  'trade-sync.ctrader.status.error': 'Connection error',
  'trade-sync.ctrader.sync-complete-connection':
    '{connection} synchronization completed.',
  'trade-sync.ctrader.sync-partial-connection':
    '{connection} synchronization completed with issues.',
  'trade-sync.ctrader.sync-all': 'Sync all',
  'trade-sync.ctrader.sync-all-complete':
    'Synchronized {succeeded} of {total} cTrader connections.',
  'trade-sync.ctrader.sync-all-partial':
    'Synchronized {succeeded} of {total} cTrader connections. Review the connections with issues.',
  'trade-sync.ctrader.sync-all-provider-partial':
    'Synchronized {succeeded} of {total} cTrader connections · sync partly finished',
  'trade-sync.ctrader.connect-another': 'Connect another cTrader account',
  'trade-sync.ctrader.no-connections':
    'Connect a cTrader account on Journalit.co to configure and synchronize it here.',
  'trade-sync.ctrader.claimed-by-connection':
    'Synchronization is enabled through {connection}. Disable it there before switching this account.',
  'trade-sync.ctrader.claim-conflict':
    'Another cTrader connection claimed this account. Review the refreshed connection cards before trying again.',
  'trade-sync.ctrader.reconciliation-issues': '{count} reconciliation issue(s)',
  'trade-sync.ctrader.website-connection-description':
    'Connect or reauthorize cTrader securely on Journalit.co, then return here to choose accounts and synchronize your vault.',
  'trade-sync.ctrader.plugin-sync-description':
    'One sync fetches your latest cTrader activity and writes the resulting trades into this vault.',
  'trade-sync.ctrader.connect': 'Connect',
  'trade-sync.ctrader.manage-connection': 'Manage connection',
  'trade-sync.ctrader.setup-guide': 'Setup guide',
  'trade-sync.ctrader.setup-and-sync': 'Finish setup and sync',
  'trade-sync.ctrader.sync-to-vault': 'Sync',
  'trade-sync.ctrader.discovery-description':
    'Journalit needs to discover the Demo and Live accounts available through your cTrader connection.',
  'trade-sync.ctrader.discover-accounts': 'Discover cTrader accounts',
  'trade-sync.ctrader.discovering': 'Discovering accounts…',
  'trade-sync.ctrader.discovery-failed':
    "Couldn't find your cTrader accounts. Try again or manage the connection on Journalit.co.",
  'trade-sync.ctrader.sync-account': 'Include in sync',
  'trade-sync.ctrader.history-label': 'Initial history',
  'trade-sync.ctrader.history-all': 'All available history',
  'trade-sync.ctrader.history-recent': 'Recent 90 days',
  'trade-sync.ctrader.history-custom': 'From a specific date',
  'trade-sync.ctrader.history-new': 'New trades only',
  'trade-sync.ctrader.start-date': 'Start date',
  'trade-sync.ctrader.mapping-required':
    'Choose a local vault account for every enabled cTrader account.',
  'trade-sync.ctrader.custom-date-required':
    'Choose a start date for each custom history selection.',
  'trade-sync.ctrader.recovery-title': 'Restore missing trade notes',
  'trade-sync.ctrader.recovery-count': '{count} trade note(s) to restore',
  'trade-sync.ctrader.recovery-select-account':
    'Select a local account before restoring trade notes.',
  'trade-sync.ctrader.recovery-confirm':
    'Restore {count} trade note(s) to {account}?',
  'trade-sync.oauth.remap.title': 'Change account',
  'trade-sync.oauth.remap.message':
    'Use {newAccount} for existing notes too? Otherwise, only future broker updates will use it.',
  'trade-sync.oauth.remap.update-notes': 'Update notes',
  'trade-sync.oauth.remap.future-only': 'Future updates only',
  'trade-sync.oauth.remap.unavailable':
    'Account remapping is unavailable. Update the Journalit server and try again.',
  'trade-sync.oauth.remap.restore-in-progress':
    'Wait for Restore to finish, then try again.',
  'trade-sync.oauth.remap.operation-conflict':
    'That remap request conflicted with an earlier attempt. Try again.',
  'trade-sync.oauth.remap.account-busy':
    'This account is busy synchronizing. Retry shortly.',
  'trade-sync.oauth.remap.account-unavailable':
    'This account is no longer available. Refresh and try again.',
  'trade-sync.oauth.remap.preserved-conflicts':
    '{count} existing conflict(s) were left unchanged.',
  'trade-sync.oauth.remap.notes-pending':
    '{count} existing note update(s) are still pending. Synchronize again to retry.',
  'trade-sync.source.ctrader': 'cTrader',
  'trade-sync.source.hyperliquid': 'Hyperliquid',
  'trade-sync.source.hyperliquid.description':
    'Watch-only Hyperliquid USDC perpetuals sync, set up on Journalit.co and written into this vault.',
  'onboarding.broker.option.hyperliquid-sync.label': 'Hyperliquid (USDC perps)',
  'trade-sync.hyperliquid.recovery-title': 'Restore missing trade notes',
  'trade-sync.hyperliquid.recovery-count': '{count} trade note(s) to restore',
  'trade-sync.hyperliquid.recovery-select-account':
    'Select a local account before restoring trade notes.',
  'trade-sync.hyperliquid.recovery-confirm':
    'Restore {count} trade note(s) to {account}?',
  'trade-sync.hyperliquid.scope-description':
    'Sync covers USDC-settled perpetuals only, and the history Hyperliquid makes available through its API may be incomplete. CSV import stays available, but overlapping CSV and synced trades are not deduplicated automatically.',
  'trade-sync.hyperliquid.description':
    'Watch-only: connect a wallet address and choose accounts and history on Journalit.co. Here you map each account to a Journalit account and sync trades into this vault.',
  'trade-sync.hyperliquid.manage-on-website': 'Manage on Journalit.co',
  'trade-sync.hyperliquid.connect-on-website': 'Connect on Journalit.co',
  'trade-sync.hyperliquid.manage-connection': 'Manage on website',
  'trade-sync.hyperliquid.pending-acks':
    '{count} vault update(s) waiting to be confirmed.',
  'trade-sync.hyperliquid.disabled': 'Hyperliquid sync is not available yet.',
  'trade-sync.hyperliquid.status-failed':
    "Couldn't load the Hyperliquid status.",
  'trade-sync.hyperliquid.no-connections':
    'No Hyperliquid connections yet. Connect a wallet address on Journalit.co, then return here.',
  'trade-sync.hyperliquid.never': 'Never',
  'trade-sync.hyperliquid.last-sync': 'Last sync',
  'trade-sync.hyperliquid.reconciliation-issues':
    '{count} reconciliation issue(s)',
  'trade-sync.hyperliquid.status.pending': 'Discovering accounts',
  'trade-sync.hyperliquid.status.setup-required': 'Setup required',
  'trade-sync.hyperliquid.status.paused': 'Paused',
  'trade-sync.hyperliquid.status.attention': 'Needs attention',
  'trade-sync.hyperliquid.status.error': 'Connection error',
  'trade-sync.hyperliquid.status.deleting': 'Deleting cloud data',
  'trade-sync.hyperliquid.notice.setup-required':
    'Choose which accounts and history to sync on Journalit.co.',
  'trade-sync.hyperliquid.notice.paused':
    'Syncing is paused. Existing notes are kept. Resume it on Journalit.co.',
  'trade-sync.hyperliquid.notice.attention':
    'This connection needs attention. Review it on Journalit.co or contact support.',
  'trade-sync.hyperliquid.account.selected': 'Selected for sync',
  'trade-sync.hyperliquid.account.not-selected': 'Not selected',
  'trade-sync.hyperliquid.claimed-by-connection':
    'Synced through {connection}.',
  'trade-sync.hyperliquid.mapping-required':
    'Choose a Journalit account for every selected account first.',
  'trade-sync.hyperliquid.sync-to-vault': 'Sync',
  'trade-sync.hyperliquid.sync-all': 'Sync all',
  'trade-sync.hyperliquid.sync-complete':
    '{connection} synchronization completed.',
  'trade-sync.hyperliquid.sync-partial':
    '{connection} synchronization completed with issues.',
  'trade-sync.hyperliquid.sync-all-complete':
    'Synchronized {succeeded} of {total} Hyperliquid connections.',
  'trade-sync.hyperliquid.sync-all-partial':
    'Synchronized {succeeded} of {total} Hyperliquid connections. Review the connections with issues.',
  'trade-sync.hyperliquid.sync-all-provider-partial':
    'Synchronized {succeeded} of {total} Hyperliquid connections · sync partly finished',
  'trade-sync.source.ctrader.description':
    'Synchronize cTrader trades in the cloud and project them into this vault.',
  'trade-sync.ctrader.status-failed': "Couldn't load the cTrader status.",
  'trade-sync.ctrader.last-sync': 'Last sync',
  'trade-sync.ctrader.pending-acks': '{count} pending local ACK(s)',
  'trade-sync.ctrader.never': 'Never',

  
  
  

  
  'command.add-trade': 'Add new trade',
  'command.import-trades-csv': 'Open Trade Import',

  
  'command.create-drc': 'Open DRC (daily report card)',
  'command.create-weekly-review': 'Open weekly review',
  'command.create-monthly-review': 'Open monthly review',
  'command.create-quarterly-review': 'Open quarterly review',
  'command.create-yearly-review': 'Open yearly review',

  
  'command.open-dashboard': 'Open dashboard',
  'command.open-account-dashboard': 'Open accounts',
  'command.open-trade-log': 'Open trade log',
  'command.open-home': 'Open home view',
  'command.open-settings': 'Open settings',
  'command.open-position-size-calculator': 'Open position size calculator',

  

  
  'command.replay-onboarding': 'Replay onboarding flow',
  'command.replay-current-view-guide': 'Replay guide for current view',
  'command.open-release-notes': 'View release notes',

  
  'command.open-layout-builder': 'Open layout builder',

  
  'notice.guide.replay-unavailable':
    "The guide isn't ready yet. Try again in a moment.",
  'notice.guide.no-active-view':
    'Open a supported Journalit view first, then run this command.',
  'notice.guide.no-guide-for-view':
    'No guide is registered for this view yet ({viewType}).',
  'notice.guide.unavailable-in-current-state':
    "This view's guide isn't available in its current state.",
  'notice.guide.replay-failed': "Couldn't start the guide.",
  'notice.guide.replay-started': 'Guide restarted for this view.',

  
  
  
  'template.switch-title': 'Switch layout',
  'template.switch-review-title': 'Switch {type} layout',

  'template.review-type.drc': 'DRC',
  'template.review-type.weekly': 'weekly',
  'template.review-type.monthly': 'monthly',
  'template.review-type.quarterly': 'quarterly',
  'template.review-type.yearly': 'yearly',
  'template.review-type.review': 'review',

  
  'template.builder.select-template': 'Select a layout to edit',
  'template.builder.loading': 'Loading layout builder...',
  'template.builder.empty-subtitle':
    'Pick a layout below, or create a new one from the menu next to it.',
  'builder.picker.placeholder': 'Choose a layout',
  'builder.picker.actions': 'Layout actions',
  'template.builder.snippet-coming-soon': 'Snippet editor coming soon',

  'template.preview.empty': 'No widgets in this layout',
  'template.preview.summary': '{type} Layout - {count} widgets',
  'template.preview.mode': 'Preview Mode',
  'template.preview.markdown-zone-placeholder':
    'Markdown zone - users write here',
  'template.preview.markdown-zone-placeholder-with-id':
    'Markdown zone ({id}) - users write here',
  'template.preview.widget.game-performance-desc':
    'Mental/Technical grade distributions',
  'template.preview.widget.unknown-desc': 'Unknown widget type',
  'template.preview.widget.unpicked-desc': 'Choose a widget to see it here',

  
  'template.section.forecast': 'Forecast',
  'template.section.performance': 'Performance',
  'template.section.review': 'Review',
  'template.question.drc.q1': 'What did I do well today?',
  'template.question.drc.q2': 'What could I improve on?',
  'template.question.drc.q3': 'What will I focus on for the next session?',
  'template.question.weekly.q1': 'What worked well this week?',
  'template.question.weekly.q2': "What didn't work this week?",
  'template.question.weekly.q3': 'Which setups were most profitable?',
  'template.question.weekly.q4': 'What mistakes cost me the most money?',
  'template.question.weekly.q5': 'What could I improve for next week?',
  'template.question.monthly.q1': 'What were the key lessons from this month?',
  'template.question.monthly.q2': 'Which strategies performed best?',
  'template.question.monthly.q3': 'What patterns do I notice in my trading?',
  'template.question.monthly.q4': 'What are my goals for next month?',
  'template.question.monthly.q5': 'How can I improve my risk management?',

  'template-picker.empty': 'No layouts available.',
  'template-picker.close': 'Close',
  'template-picker.built-in': '(built-in)',
  'template-picker.badge.default': 'Default',
  'template-picker.badge.current': 'Current',
  'template-picker.cancel': 'Cancel',

  
  
  

  
  
  
  'form.modal.unsaved-changes.title': 'Unsaved Changes',
  'form.modal.unsaved-changes.body1':
    'You have unsaved changes in the trade form.',
  'form.modal.unsaved-changes.body2':
    'Are you sure you want to close without saving?',
  'form.modal.unsaved-changes.continue': 'Continue Editing',
  'form.modal.unsaved-changes.discard': 'Discard Changes',

  
  
  
  'template-builder.modal.unsaved-changes.title': 'Unsaved Changes',
  'template-builder.modal.unsaved-changes.body1':
    'You have unsaved changes in this layout.',
  'template-builder.modal.unsaved-changes.body2':
    'Are you sure you want to switch without saving?',
  'template-builder.modal.unsaved-changes.continue': 'Continue Editing',
  'template-builder.modal.unsaved-changes.discard': 'Discard Changes',
  'template-builder.modal.delete.title': 'Delete Layout',
  'template-builder.modal.delete.body':
    'Are you sure you want to delete "{name}"?',
  'template-builder.modal.delete.warning': 'This action cannot be undone.',
  'template-builder.modal.delete.cancel': 'Cancel',
  'template-builder.modal.delete.confirm': 'Delete',

  
  
  
  'tradelog.settings.modal.unsaved-changes.body1': 'You have unsaved changes.',
  'tradelog.settings.modal.unsaved-changes.body2':
    'Are you sure you want to close without saving?',

  'notice.trade-updated': '{type} updated: {path}',
  'notice.trade-created': '{type} created: {path}',
  'notice.new-trade-created': 'New trade created: {instrument} {direction}',
  'notice.error.trade-update-failed': "Couldn't update the {type}.",
  'notice.error.trade-create-failed': "Couldn't create the {type}.",

  
  
  
  'form.section.trade-details': 'Trade Details',
  'form.section.trading-costs': 'Trading Costs',
  'form.section.risk-management': 'Risk Management',
  'form.section.take-profits': 'Take Profits',
  'form.section.analysis-thesis': 'Analysis & Thesis',
  'form.section.custom-fields': 'Custom Fields',

  'form.section.custom-fields-empty-title': 'No advanced fields yet.',
  'form.section.custom-fields-empty-desc':
    'Track anything the built-in fields miss, like session, timeframe or setup grade. Custom fields save with every trade and can become sortable Trade Log columns.',
  'form.section.attachments': 'Attachments',

  
  
  
  'form.tab.basic': 'Basic',
  'form.tab.details': 'Details',
  'form.tab.advanced': 'Advanced',

  
  
  
  'form.import-shortcut.open': 'Import trades',
  'form.manual-import-nudge.title.one': "You've typed {count} trade by hand",
  'form.manual-import-nudge.title.few': "You've typed {count} trades by hand",
  'form.manual-import-nudge.title.many': "You've typed {count} trades by hand",
  'form.manual-import-nudge.title.other': "You've typed {count} trades by hand",
  'form.manual-import-nudge.body':
    'Import them from your broker or a spreadsheet instead. Preview your trades free before you decide.',
  'form.manual-import-nudge.cta': 'Preview my trades',
  'form.manual-import-nudge.dismiss': 'Not now',
  'form.layout.customize': 'Customise form',
  'form.layout.modal-title': 'Customise Trade Form',
  'form.layout.back-to-trade': 'Back to trade',
  'form.layout.save-layout': 'Save layout',
  'form.layout.discard-changes.body':
    'Discard your unsaved customisation? Your trade draft will be kept.',

  'form.layout.input-mode': 'Input mode',
  'form.layout.input-mode-prices': 'Prices',
  'form.layout.input-mode-pnl-risk': 'P&L + Risk',
  'form.layout.input-mode-prices-desc':
    'Entry/exit prices. Journalit calculates P&L.',
  'form.layout.input-mode-pnl-risk-desc':
    'Direct P&L + risk. Journalit shows R.',
  'form.layout.asset-type-mode': 'Asset type',
  'form.layout.asset-type-mode-show': 'Ask',
  'form.layout.asset-type-mode-fixed': 'Fixed',
  'form.layout.default-asset-type': 'Default asset type',
  'form.layout.active-fields': 'Visible blocks',
  'form.layout.available-fields': 'Hidden blocks',
  'form.layout.active-fields-desc': 'Drag to reorder.',
  'form.layout.available-fields-desc': 'Add hidden blocks back.',
  'form.layout.empty-active': 'No optional blocks are visible.',
  'form.layout.all-active': 'All optional blocks are visible.',
  'form.layout.add-field-aria': 'Show {field} in trade form',
  'form.layout.remove-field-aria': 'Hide {field} in trade form',
  'form.layout.saved': 'Trade form layout saved',
  'form.layout.item.trading-costs.commission': 'Commission',
  'form.layout.item.import-shortcut': 'Import button',
  'form.layout.item.import-shortcut-desc':
    'Show a footer button that opens Trade Import.',
  'form.layout.item.core-details': 'Core trade details',
  'form.layout.item.core-details-desc':
    'Account, instrument, direction, and entry/exit inputs stay first.',
  'form.layout.item.asset-specific': 'Asset-specific fields',
  'form.layout.item.pnl-preview': 'P&L preview',

  'form.layout.item.trade-currency': 'Trade currency / FX rate',
  'form.layout.item.trade-currency-desc':
    'Enter a trade in another currency with an optional manual FX rate.',
  'form.layout.item.exchange-desc': 'Venue field for stock and crypto trades.',
  'form.layout.item.direct-pnl-toggle-desc':
    'Switch a single trade to entering a total P&L instead of exit prices.',
  'form.layout.item.trade-status': 'Open/Closed status',
  'form.layout.item.trade-status-desc':
    'Mark a result-entered trade as still open. When hidden, trades save as closed.',
  'form.layout.manual-fx-rate': 'FX rate override',
  'form.layout.take-profit-unit': 'Take profit close amount as',
  'form.layout.take-profit-unit-percent': 'Close %',
  'form.layout.take-profit-unit-size': 'Size',
  'form.layout.stop-loss-unit': 'Stop loss amount as',
  'form.layout.stop-loss-unit-percent': '% of position',
  'form.layout.stop-loss-unit-size': 'Size',
  'form.layout.result-r': 'Result in R',
  'form.layout.mae-mfe-entry': 'MAE / MFE entered as',
  'form.layout.position-size-quantity': 'Quantity',
  'form.layout.position-size-home-widget':
    'Also used by the Position Size widget on Home.',
  'form.layout.trade-times': 'Trade times',
  'form.layout.trade-times-minutes': 'HH:MM',
  'form.layout.trade-times-seconds': 'HH:MM:SS',
  'form.layout.entry-time': 'Trade time',

  
  
  
  'form.field.account': 'Account',
  'form.field.prop-challenge-phase': 'Phase: {name}',
  'form.field.prop-challenge-phase.none': 'No phase at this time',
  'form.field.asset-type': 'Asset Type',
  'form.field.asset-type.stock': 'Stock',
  'form.field.asset-type.options': 'Options',
  'form.field.asset-type.futures': 'Futures',
  'form.field.asset-type.forex': 'Forex',
  'form.field.asset-type.crypto': 'Crypto',
  'form.field.asset-type.cfd': 'CFD',
  'form.field.direction': 'Direction',
  'form.field.direction.long': 'Long',
  'form.field.direction.short': 'Short',
  'form.field.commission': 'Commission',
  'form.field.commission-type': 'Type',
  'form.field.rebate': 'Rebate',
  'form.field.swap': 'Swap',

  'form.field.other-fees': 'Other Fees',
  'form.field.stop-loss': 'Stop Loss',
  'form.field.take-profit': 'Take Profit',
  'form.field.take-profit-short': 'TP',
  'form.field.target-price': 'Target Price',
  'form.field.close-percent': 'Close %',
  'form.field.close-size': 'Close Size',
  'form.field.stop-loss-short': 'SL',
  'form.field.stop-price': 'Stop Price',
  'form.field.stop-loss-percent': '% of Position',
  'form.field.stop-loss-size': 'Size',
  'form.risk.unit': 'Risk amount unit',
  'form.risk.amount-percent': 'Risk amount (percent)',
  'form.risk.based-on': 'Risk based on',
  'form.risk.choose-account-balance': 'Choose account balance',
  'form.risk.choose-balance': 'Choose one balance to calculate risk.',
  'form.risk.select-account': 'Select an account to calculate risk.',
  'form.risk.loading-balances': 'Loading account balances…',
  'form.risk.balance-unavailable':
    'This account has no positive balance to use for risk.',
  'form.risk.currency-mismatch':
    'Use an account balance in the trade’s currency.',
  'form.risk.invalid-amount':
    'Enter a percentage that gives a valid risk amount.',
  'form.risk.one-risk-amount': 'One risk amount for the trade.',
  'form.risk.account-balance': 'Account balance: {balance}',
  'form.field.risk-amount': 'Risk Amount',
  'form.field.profit-loss': 'Profit/Loss',
  'form.field.total-pnl': 'Trade P&L',
  'form.field.total-pnl-r': 'Trade P&L (R)',
  'form.field.direct-pnl-r-placeholder': 'e.g. 2 or -1',
  'form.field.trade-status': 'Status',
  'form.field.trade-status.closed': 'Closed',
  'form.field.trade-status.open': 'Open',
  'form.field.mae-placeholder-r': 'Max drawdown in R',
  'form.field.mfe-placeholder-r': 'Max profit in R',
  'form.r-entry.one-r': '1R is {amount}',
  'form.r-entry.saved-without-risk':
    'Saved as {amount}. Add a risk amount or stop loss to show it in R.',
  'form.r-entry.stop-unpriced':
    'Add the contract size or tick value so the stop loss can price 1R.',
  'form.r-entry.set-risk-amount': 'Set risk amount',
  'form.r-entry.set-default-risk': 'Set default risk',
  'form.r-entry.needs-risk':
    'Add a risk amount or stop loss to enter values in R.',
  'trade.validation.r-entry-needs-risk':
    'Add a risk amount or stop loss so this R value can be saved.',
  'form.field.realized-pnl': 'Realized P&L',
  'form.field.floating-pnl': 'Floating P&L',
  'form.field.total-costs': 'Total Costs:',
  'form.field.setup': 'Setup',
  'form.field.mistake': 'Mistake',
  'form.field.tags': 'Tags',
  'form.field.trade-thesis': 'Trade Thesis',
  'form.field.time': 'Time',
  'form.field.price': 'Price',

  'form.field.entries': 'Entries',
  'form.field.exits': 'Exits',
  'form.field.dividends': 'Dividends',
  'form.field.dividend-amount': 'Dividend Amount',
  'form.field.optional': '(optional)',
  'form.field.closed': 'closed',
  'form.field.incl-costs': '(incl. costs)',
  'form.field.commission-type.fixed': 'Fixed',
  'form.field.commission-type.percentage': 'Percentage (%)',
  'form.calculated': 'Calculated',
  'form.account-empty-state.title': 'Set up your first account',
  'form.account-empty-state.description':
    'Accounts track your balance so Journalit can work out returns, risk and drawdown. Creating one only needs a name.',
  'form.account-empty-state.create-account': 'Create Account',
  'form.account-empty-state.submit-disabled':
    'Create an account first to save this trade.',
  'form.empty.take-profits': 'No take profit targets yet',
  'form.action.remove-take-profit': 'Remove take profit',

  
  'form.action.remove-stop-loss': 'Remove stop loss',
  'form.stop-loss.coverage': 'Stops cover {percent} of the position.',
  'form.stop-loss.coverage-partial':
    'Risk uses the Risk Amount until every unit has a stop.',
  'form.field.position-size': 'Position Size',
  'form.field.position-size.shares': 'Shares',
  'form.field.position-size.contracts': 'Contracts',
  'form.field.position-size.lots': 'Lots',
  'form.field.position-size.amount': 'Amount',
  'form.field.position-size.cfd-units': 'CFD Units',

  
  'form.field.instrument': 'Instrument',
  'form.field.instrument.ticker': 'Ticker',
  'form.field.instrument.option-symbol': 'Option Symbol',
  'form.field.instrument.future-symbol': 'Future Symbol',
  'form.field.instrument.forex-pair': 'Forex Pair',
  'form.field.instrument.crypto-symbol': 'Crypto Symbol',
  'form.field.instrument.cfd-symbol': 'CFD Symbol',

  
  'form.field.exchange': 'Exchange',
  'form.field.expiration-date': 'Expiration Date',
  'form.field.strike-price': 'Strike Price',
  'form.field.contract-size': 'Contract Size',
  'form.field.option-type': 'Option Type',
  'form.field.option-type.call': 'Call',
  'form.field.option-type.put': 'Put',
  'form.field.dollars-per-point': 'Dollars per point',
  'form.field.tick-size': 'Tick Size',
  'form.field.tick-value': 'Tick Value',
  'form.field.lot-size': 'Lot Size',
  'form.field.custom-lot-size': 'Custom Lot Size',
  'form.field.pip-value': 'Pip Value',
  'form.field.leverage-ratio': 'Leverage Ratio',
  'form.field.trade-currency': 'Trade Currency',
  'form.field.fx-rate': 'FX Rate to {base}',
  'form.field.fx-rate-override': 'FX Rate Override ({quote} → {base})',

  
  'form.forex.using-manual-rate': 'Using manual FX rate',
  'form.field.lot-size.standard': 'Standard (100,000)',
  'form.field.lot-size.mini': 'Mini (10,000)',
  'form.field.lot-size.micro': 'Micro (1,000)',
  'form.field.lot-size.custom': 'Custom',

  
  'form.field.image-url-placeholder': 'Paste media URL or file path...',
  'form.field.image-duplicate-error': 'This image is already added.',
  'form.field.trade-image-alt': 'Trade Image',

  'form.field.value-dollar': 'Value ($)',
  'form.field.dollar-amount-placeholder': 'Dollar amount',
  'form.field.direct-pnl-placeholder': 'Enter profit or loss amount',

  'form.field.mae-placeholder-currency': 'Max drawdown in {currency}',
  'form.field.mfe-placeholder-currency': 'Max profit in {currency}',

  
  
  
  'form.placeholder.select-accounts': 'Select accounts',
  'form.placeholder.commission': '0.15',
  'form.placeholder.commission-alt': '5.50',
  'form.placeholder.rebate': 'Commission rebate/credit',
  'form.placeholder.swap': 'Overnight financing',
  'form.placeholder.other-fees': 'Platform/regulatory fees',
  'form.placeholder.dividend-amount': 'Cash amount, positive or negative',
  'form.placeholder.stop-loss': 'Stop price',
  'form.placeholder.target-price': 'Target price',
  'form.placeholder.close-percent': '50%',
  'form.placeholder.close-size': '0.5',
  'form.placeholder.stop-loss-rest': 'Rest',
  'form.empty.stop-losses': 'No stop losses yet',
  'tradelog.tooltip.stop-losses': 'Stop losses',
  'form.placeholder.stop-loss-size-amount': '{size} units',
  'form.placeholder.risk-amount': 'Planned risk in currency',
  'form.placeholder.fx-rate': '1 {currency} = ? {base} (empty: daily rate)',
  'form.placeholder.custom-tag': 'Type a custom tag and press Enter',
  'form.placeholder.thesis': 'Enter your thesis for this trade...',

  'form.placeholder.exchange-stock': 'e.g., NYSE, NASDAQ',
  'form.placeholder.exchange-crypto': 'e.g., Binance, Coinbase',
  'form.placeholder.futures-point-value': 'ex: 50 for ES1',
  'form.placeholder.leverage': 'e.g., 100 for 1:100',

  
  
  
  'form.entry-exit.add-entry': '+ Add Entry',
  'form.entry-exit.backtest-day':
    'Dated {date}, the day of your last backtest trade.',
  'form.entry-exit.use-today': 'Use today',
  'form.entry-exit.add-exit': '+ Add Exit',
  'form.entry-exit.remove-entry': 'Remove Entry',
  'form.entry-exit.remove-exit': 'Remove Exit',
  'form.dividends.add-dividend': '+ Add Dividend',
  'form.dividends.remove-dividend': 'Remove Dividend',
  'form.dividends.total-dividends': 'Total Dividends:',
  'form.entry-exit.total-entry-size': 'Total Entry Size:',
  'form.entry-exit.remaining-position': 'Remaining Position:',
  'form.entry-exit.open': '(Open)',
  'form.entry-exit.closed': '(Closed)',
  'form.entry-exit.direct-pnl': 'Enter trade PNL directly instead of prices',
  'form.ideal-exit.title': 'Ideal exits',

  'form.ideal-exit.price': 'Ideal Price',
  'form.ideal-exit.size': 'Size',
  'form.ideal-exit.remove': 'Remove ideal exit',

  'form.ideal-exit.copy-actual': 'Copy actual exits',

  'form.ideal-exit.tooltip':
    'Record the hindsight exit plan you wish you had executed. Supports scaled exits for capture review.',
  'form.ideal-exit.empty': 'No ideal exits yet',
  'form.unrealized.title': 'Open position snapshot',
  'form.unrealized.tooltip':
    'Record the current market price of your open position to track unrealized P&L. The snapshot is cleared automatically when the trade is closed.',
  'form.unrealized.price': 'Snapshot price',
  'form.unrealized.time': 'Snapshot time',
  'form.unrealized.preview': 'Unrealized P&L',
  'form.unrealized.captured': 'Captured {time}',
  'form.layout.item.unrealized-snapshot-desc':
    'Track unrealized P&L for open positions.',
  'trade.validation.unrealized-snapshot-price-non-negative':
    'Snapshot price must be zero or greater',
  'trade.validation.unrealized-snapshot-open-position-required':
    'Snapshot time must be during an open position.',
  
  
  
  'form.trade-type.title': 'Trade Type',
  'form.trade-type.subtitle': "Choose the type of trade you're creating",
  'form.trade-type.regular': 'Regular Trade',
  'form.trade-type.regular-desc': 'Normal trade with full entry and exit data',
  'form.trade-type.missed': 'Missed Trade',
  'form.trade-type.missed-desc':
    'Trade opportunity that you missed - PnL and Account fields optional',
  'form.trade-type.backtest': 'Backtest Trade',
  'form.trade-type.backtest-desc': 'Backtesting scenario for analysis purposes',
  'form.trade-type.missed-reason': 'Why did you miss this trade?',
  'form.trade-type.missed-reason-placeholder':
    'Describe why you missed this trade opportunity...',
  'form.trade-type.exit-reason': 'How would it have exited?',
  'form.trade-type.exit-reason-placeholder':
    'Describe how this trade would have played out...',

  
  
  
  'button.save': 'Save',
  'button.cancel': 'Cancel',
  'button.close': 'Close',
  'button.done': 'Done',
  'button.edit': 'Edit',
  'button.delete': 'Delete',
  'button.update': 'Update',
  'button.open': 'Open',
  'button.add': 'Add',
  'button.create': 'Create',
  'button.reset': 'Reset',
  'button.reset-to-defaults': 'Reset to Defaults',

  'button.confirm': 'Confirm',

  'button.back': 'Back',

  'button.add-trade': 'Add Trade',
  'button.update-trade': 'Update Trade',
  'button.save-changes': 'Save Changes',
  'button.delete-all': 'Delete All',
  'button.clear-all': 'Clear All',

  'button.cancel-reset': 'Cancel Reset',
  'button.proceed-anyway': 'Proceed Anyway',
  'button.mark-reviewed': 'Mark Reviewed',
  'button.maybe-later': 'Maybe later',
  'button.upgrade-now': 'Upgrade now',

  'button.learn-more': 'Learn more',
  'button.upload-image': 'Upload Media',
  'button.discord': 'Discord',

  
  
  
  'form.error.image-upload-unavailable': 'Image upload not available',
  'trade.header.unknown-instrument': 'Unknown Instrument',
  'validation.edit': 'EDIT',
  'validation.fix-errors': 'Please fix the following errors:',
  'validation.setup-resolution-failed':
    'Could not prepare the selected setups. Check them and try again.',
  'validation.basic-tab-errors.one': 'Basic tab has {count} error',
  'validation.basic-tab-errors.few': 'Basic tab has {count} errors',
  'validation.basic-tab-errors.many': 'Basic tab has {count} errors',
  'validation.basic-tab-errors.other': 'Basic tab has {count} errors',
  'validation.details-tab-errors.one': 'Details tab has {count} error',
  'validation.details-tab-errors.few': 'Details tab has {count} errors',
  'validation.details-tab-errors.many': 'Details tab has {count} errors',
  'validation.details-tab-errors.other': 'Details tab has {count} errors',
  'validation.advanced-tab-errors.one': 'Advanced tab has {count} error',
  'validation.advanced-tab-errors.few': 'Advanced tab has {count} errors',
  'validation.advanced-tab-errors.many': 'Advanced tab has {count} errors',
  'validation.advanced-tab-errors.other': 'Advanced tab has {count} errors',
  'validation.complete-required': 'Complete all required fields.',

  'validation.missed-trade-requires-exit':
    'Missed trades must have exit data with non-zero prices. They represent opportunities that have already passed, so you must specify what the exit price would have been.',
  'trade.validation.entry-required': 'At least one entry is required.',
  'trade.validation.entry-time-required': 'Entry time is required.',
  'trade.validation.entry-price-required': 'Entry price is required.',
  'trade.validation.entry-size-positive':
    'Entry size must be greater than zero.',
  'trade.validation.exit-required-closed':
    'At least one exit is required for closed trades.',
  'trade.validation.exit-time-required': 'Exit time is required.',
  'trade.validation.exit-price-required': 'Exit price is required.',
  'trade.validation.exit-size-positive': 'Exit size must be greater than zero.',
  'trade.validation.exit-size-exceeds-entry':
    'Total exit size cannot exceed total entry size.',
  'trade.validation.exit-before-entry':
    'Exits cannot occur before the first entry.',
  'trade.validation.dividend-time-required': 'Dividend time is required.',
  'trade.validation.dividend-amount-nonzero':
    'Dividend amount must be a non-zero number.',
  'trade.validation.direct-pnl-required': 'Please enter a profit/loss value.',
  'trade.validation.entry-time-select': 'Please select an entry time.',
  'trade.validation.direction-required': 'Please select a direction.',
  'trade.validation.asset-type-required': 'Please select an asset type.',
  'trade.validation.ticker-required': 'Please select a Ticker.',
  'trade.validation.ticker-invalid':
    'Enter a valid ticker symbol (letters, numbers & periods only).',
  'trade.validation.account-required': 'Please select at least one account.',
  'trade.validation.exit-time-select': 'Please select an exit time.',
  'trade.validation.entry-price-invalid': 'Please enter a valid entry price.',
  'trade.validation.exit-price-invalid': 'Please enter a valid exit price.',
  'trade.validation.position-size-invalid':
    'Please enter a valid position size.',
  'trade.validation.exit-time-after-entry':
    'Exit time must be after entry time.',
  'trade.validation.expiration-date-required':
    'Please select an expiration date.',
  'trade.validation.strike-price-required': 'Please enter a strike price.',
  'trade.validation.option-type-required':
    'Please select an option type (call or put).',
  'trade.validation.contract-size-positive':
    'Contract size must be greater than zero.',
  'trade.validation.dollars-per-point-min':
    'Please enter Dollars per point (min 0.01).',
  'trade.validation.lot-size-nonnegative':
    'Lot size must be greater than zero.',
  'trade.validation.leverage-positive':
    'Leverage ratio must be greater than zero.',
  'trade.validation.commission-type-invalid':
    'Commission type must be either "fixed" or "percentage".',
  'trade.validation.commission-number': 'Commission must be a number.',
  'trade.validation.commission-percentage-range':
    'Percentage commission must be between 0 and 100.',
  'trade.validation.rebate-options-only':
    'Rebate is only allowed for options trades.',
  'trade.validation.rebate-number': 'Rebate must be a number.',
  'trade.validation.rebate-positive': 'Rebate must be a positive value.',
  'trade.validation.swap-invalid': 'Invalid swap amount.',
  'trade.validation.fees-number': 'Fees must be a number.',
  'trade.validation.risk-number': 'Risk amount must be a number.',
  'trade.validation.risk-valid-number': 'Risk amount must be a valid number.',
  'trade.validation.risk-positive': 'Risk amount must be greater than zero.',
  'trade.validation.fx-rate-number': 'FX rate must be a valid number.',
  'trade.validation.fx-rate-positive': 'FX rate must be greater than zero.',
  'trade.validation.stop-loss-number': 'Stop loss must be a number.',
  'trade.validation.stop-loss-valid-number':
    'Stop loss must be a valid number.',
  'trade.validation.stop-loss-price-required': 'Stop loss price is required.',
  'trade.validation.stop-loss-close-percent-number':
    'Stop loss percent must be a valid number.',
  'trade.validation.stop-loss-close-percent-range':
    'Stop loss percent must be between 1 and 100.',
  'trade.validation.stop-loss-size-number':
    'Stop loss size must be a valid number.',
  'trade.validation.stop-loss-size-positive':
    'Stop loss size must be greater than 0.',
  'trade.validation.stop-loss-single-blank-amount':
    'Only one stop loss can leave its amount blank.',
  'trade.validation.stop-loss-total-over-position':
    'Stop losses cover more than the position.',
  'trade.validation.take-profit-price-required':
    'Take profit price is required.',
  'trade.validation.take-profit-price-number':
    'Take profit price must be a number.',
  'trade.validation.take-profit-price-valid-number':
    'Take profit price must be a valid number.',
  'trade.validation.take-profit-close-percent-number':
    'Take profit close percent must be a number.',
  'trade.validation.take-profit-close-percent-valid-number':
    'Take profit close percent must be a valid number.',
  'trade.validation.take-profit-close-percent-range':
    'Take profit close percent must be between 1 and 100.',
  'trade.validation.take-profit-total-close-percent-range':
    'Take profit close percentages cannot exceed 100.',
  'trade.validation.take-profit-size-number':
    'Take profit size must be a valid number.',
  'trade.validation.take-profit-size-positive':
    'Take profit size must be greater than 0.',
  'trade.validation.take-profit-total-size-range':
    'Take profit sizes cannot exceed the position size.',
  'validation.custom-field.key-empty': 'Field key cannot be empty',
  'validation.custom-field.key-conflict':
    'This field name conflicts with built-in trade fields',
  'validation.custom-field.key-format':
    'Field key must start with a letter and contain only letters, numbers, and underscores',
  'validation.custom-field.required': '{label} is required',
  'validation.custom-field.text': '{label} must be text',
  'validation.custom-field.min-length':
    '{label} must be at least {minLength} characters',
  'validation.custom-field.max-length':
    '{label} must be no more than {maxLength} characters',
  'validation.custom-field.pattern-invalid': '{label} format is invalid',
  'validation.custom-field.pattern-invalid-pattern':
    '{label} has an invalid validation pattern',
  'validation.custom-field.number': '{label} must be a number',
  'validation.custom-field.min': '{label} must be at least {min}',
  'validation.custom-field.max': '{label} must be no more than {max}',
  'validation.custom-field.selection': '{label} must be a valid selection',
  'validation.custom-field.option': '{label} must be a valid option',
  'validation.custom-field.array': '{label} must be an array of selections',
  'validation.custom-field.invalid-option':
    '{label} contains invalid option: {item}',
  'validation.custom-field.date': '{label} must be a valid date',
  'validation.custom-field.time': '{label} must be a valid time',
  'validation.custom-field.time-format':
    '{label} must be a valid time format (HH:MM, HH:MM:SS, or 12-hour with AM/PM)',
  'validation.custom-field.time-values': '{label} contains invalid time values',

  
  
  

  'notice.login-success': 'Successfully logged in!',
  'notice.pro-access-ready': 'PRO access is ready.',

  'notice.logout-success': 'Successfully signed out',
  'notice.ftp-created': 'FTP credentials created successfully',
  'notice.ftp-reset': 'FTP password reset successfully! Save the new password.',
  'notice.ftp-password-rotated':
    'New FTP credentials were generated for this device. FTP sync configured on other devices (e.g. your MetaTrader EA) must be updated with the new password.',
  'notice.ftp-reused':
    'Existing FTP credentials loaded from this device. If they no longer work, use Reset password.',
  'notice.template-saved': 'Layout saved',
  'notice.template-created': 'Layout created',
  'notice.template-duplicated': 'Layout duplicated',
  'notice.template-applied': 'Applied layout: {name}',
  'notice.template-deleted': 'Layout deleted',
  'notice.default-template-updated': 'Default layout updated',
  'notice.tradelog-saved': 'TradeLog settings saved successfully',
  'notice.settings-exported': 'Settings exported to {filename}',
  'notice.settings-imported':
    'Settings imported successfully from v{version}. Restart Obsidian to apply all changes.',

  'notice.template-switched': 'Switched to: {name}',
  'notice.auto-sync-toggled': 'Auto-sync {status}',
  'notice.auto-sync-enabled': 'enabled',
  'notice.auto-sync-disabled': 'disabled',
  'notice.reset-items': 'Reset items to defaults',

  'notice.custom-fields-imported':
    'Successfully imported {count} custom fields',

  'notice.csv-template-deleted': 'Template "{name}" deleted',
  'notice.csv-template-delete-failed': "Couldn't delete the template.",
  'notice.csv-template-imported': 'Template "{name}" imported successfully',
  'notice.csv-missing-fields':
    'Map all required fields before generating a preview.',
  'notice.setups-added': 'Added setups to {count} trades',
  'notice.tags-added': 'Added tags to {count} trades',
  'notice.mistakes-added': 'Added mistakes to {count} trades',
  'notice.trades-duplicated.one': 'Duplicated {count} trade',
  'notice.trades-duplicated.few': 'Duplicated {count} trades',
  'notice.trades-duplicated.many': 'Duplicated {count} trades',
  'notice.trades-duplicated.other': 'Duplicated {count} trades',
  'notice.trades-deleted.one': 'Deleted {count} trade',
  'notice.trades-deleted.few': 'Deleted {count} trades',
  'notice.trades-deleted.many': 'Deleted {count} trades',
  'notice.trades-deleted.other': 'Deleted {count} trades',
  'notice.mark-reviewed.one': 'Marked {count} trade as reviewed',
  'notice.mark-reviewed.few': 'Marked {count} trades as reviewed',
  'notice.mark-reviewed.many': 'Marked {count} trades as reviewed',
  'notice.mark-reviewed.other': 'Marked {count} trades as reviewed',

  
  
  

  'notice.error.open-journalit':
    "Couldn't open Journalit. Reload Obsidian and try again.",
  'notice.error.open-drc': "Couldn't open the DRC.",
  'notice.error.open-trade-log': "Couldn't open the Trade Log.",
  'notice.error.open-csv-import': "Couldn't open Trade Import.",
  'notice.error.open-account-dashboard': "Couldn't open Accounts.",
  'notice.error.open-trade-form-edit': "Couldn't open the trade for editing.",
  'notice.error.open-weekly-review': "Couldn't open the Weekly Review.",
  'notice.error.open-monthly-review': "Couldn't open the Monthly Review.",
  'notice.error.open-quarterly-review': "Couldn't open the Quarterly Review.",
  'notice.error.open-yearly-review': "Couldn't open the Yearly Review.",
  'notice.error.open-onboarding': "Couldn't open onboarding.",

  'notice.error.open-layout-builder': "Couldn't open Layout Builder.",
  'notice.error.switch-template': "Couldn't switch the layout.",

  'notice.error.no-template-support':
    'This note type does not support layouts.',
  'notice.error.no-templates': 'No layouts available for this note type.',
  'notice.error.asset-type-required':
    'Asset type is required when adding an instrument',
  'notice.error.column-required': 'At least one column must remain visible',
  'notice.error.save-settings': "Couldn't save your settings.",
  'notice.error.sign-in-vault': 'Sign in to register your vault.',
  'notice.error.sign-in-sync': 'Sign in to use automated sync.',
  'notice.error.restore-auth':
    "Couldn't restore your sign-in. Sign in again in Settings → Auth.",
  'notice.error.export-settings': "Couldn't export your settings.",
  'notice.error.import-settings': "Couldn't import your settings.",
  'notice.error.reset-settings': "Couldn't reset your settings.",

  'notice.error.cannot-change-folder-during-sync':
    "Can't change the folder path while sync is running. Wait for it to finish.",
  'notice.error.file-not-found': 'File not found: {path}',

  'notice.error.mark-reviewed': "Couldn't mark the trades as reviewed.",
  'notice.error.add-setups': "Couldn't add the setups.",
  'notice.error.add-tags': "Couldn't add the tags.",
  'notice.error.add-mistakes': "Couldn't add the mistakes.",
  'notice.error.delete-trades': "Couldn't delete the trades.",
  'notice.error.duplicate-trades': "Couldn't duplicate the trades.",
  'notice.error.cannot-delete-builtin': 'Cannot delete built-in layouts',
  'notice.error.duplicate-to-customize':
    'Duplicate this layout to customise it',
  'notice.error.sign-out': "Couldn't sign out.",
  'notice.error.open-upgrade-modal': "Couldn't open the upgrade dialog.",

  
  
  

  'notice.plugin-updated': 'Journalit updated to v{version}!',

  'notice.info.settings-recovered':
    'Settings were recovered from backup. Some recent changes may be lost.',
  'notice.info.cannot-remove-locked': 'Cannot remove locked widgets',

  
  'notice.sync-mapping.updating':
    'Updating trade sync mappings for new folder path...',
  'notice.sync-mapping.updated': 'Trade sync mappings updated successfully',
  'notice.error.sync-mapping-update-failed':
    "Couldn't update the Trade Sync mappings. Restart the plugin to retry.",

  
  
  
  'tradelog.title': 'Trade Log',
  'tradelog.root.all-trades': 'All Trades',
  'tradelog.view.selector.label': 'View',

  'trade-form.guide.customization-page.title':
    'Tailor the form to your workflow',
  'trade-form.guide.customization-page.description':
    'Here you can show, hide, and reorder optional blocks. Keep the form focused on the fields you actually use.',
  'trade-form.guide.finish.title': 'That is the customisation feature',
  'trade-form.guide.finish.description':
    'You can revisit this button any time the Trade Form needs to match a different journaling workflow.',
  'tradelog.guide.empty.intro.title': 'Welcome to Trade Log',
  'tradelog.guide.empty.intro.description':
    'This page becomes your main place for browsing, sorting, and reviewing trades. Once you add trades, you will also get the full Trade Log tour.',
  'tradelog.guide.empty.state.title': 'No trading data available',
  'tradelog.guide.empty.state.description':
    'Import previous trades to explore your performance now, or record a new trade manually.',
  'tradelog.guide.intro.title': 'This is your Trade Log',
  'tradelog.guide.intro.description':
    'Use this page to review trades one by one, sort them, filter them, and make changes to many trades at once.',
  'tradelog.guide.view-selector.title':
    'Choose how you want to review your history',
  'tradelog.guide.view-selector.description':
    'Use this menu to switch between the full trade table and grouped time views like months, weeks, or days. Trades is the default, but grouped views are useful when you want to review by period.',
  'tradelog.guide.filters.title': 'Use filters to narrow the Trade Log',
  'tradelog.guide.filters.description':
    'Open filters when you want to review only certain accounts, setups, tags, trade types, statuses, or dates. You can also exclude any value to leave those trades out.',
  'tradelog.guide.sorting.title': 'Click column headers to sort the table',
  'tradelog.guide.sorting.description':
    'In Trades view, click a sortable column header to reorder the table. For example, click Net P&L to sort by your biggest win and biggest loss.',
  'tradelog.guide.gallery-mode.title': "There's also an image gallery",
  'tradelog.guide.gallery-mode.description':
    'Switch modes here to browse your trade screenshots as a gallery. A short guide will show you around the first time you open it.',
  'tradelog.guide.open-trades.title':
    'Click a trade when you want to open its note',
  'tradelog.guide.open-trades.description':
    'In normal mode, clicking a trade opens it. In multi-select mode, clicking selects it instead. Switch between those two behaviours depending on what you want to do.',
  'dashboard.guide.empty.intro.title': 'Welcome to your Dashboard',
  'dashboard.guide.empty.intro.description':
    'Your Dashboard becomes useful as soon as Journalit has trading history to analyse.',
  'dashboard.guide.empty.state.title': 'Bring your trading history with you',
  'dashboard.guide.empty.state.description':
    'Import previous trades to start with meaningful performance data, or add a trade manually if you are recording your first trades.',
  'dashboard.guide.main.intro.title': 'This is your dashboard',
  'dashboard.guide.main.intro.description':
    'Use this page to track your performance, review your stats, and keep your most useful charts in one place.',
  'dashboard.guide.main.filters.title': 'Filters change the whole Dashboard',
  'dashboard.guide.main.filters.description':
    'Use filters when you want every stat and chart on this page to update for a different date range, account, setup, tag, or trade type. You can also exclude any value to leave those trades out.',
  'dashboard.guide.main.edit-layout.title':
    'Turn on edit mode to customise this page',
  'dashboard.guide.main.edit-layout.description':
    'Click Edit Layout to unlock moving, resizing, removing, and adding Dashboard widgets.',
  'dashboard.guide.main.open-widget-selector.title': 'Open Add Widget',
  'dashboard.guide.main.open-widget-selector.description':
    'Click Add Widget to add more charts and bring back widgets you removed earlier.',
  'dashboard.guide.main.widget-picker.title': 'Pick what you want to show',
  'dashboard.guide.main.widget-picker.description':
    'This drawer previews every chart and metric. Click one to add it; anything already on your Dashboard is listed under In use.',
  'dashboard.guide.main.metrics.title':
    'These top cards are your quick summary',
  'dashboard.guide.main.metrics.description':
    'The top row gives you fast answers like profit, win rate, and total trades. In edit mode, you can change which cards appear and reorder them.',
  'dashboard.guide.main.bottom.title':
    'This is where moving and resizing happens',
  'dashboard.guide.main.bottom.description':
    'While Edit Layout is on, drag a widget to move it. To resize a widget, drag its bottom-right corner. This is the step many users miss.',
  'dashboard.guide.main.save-layout.title':
    'Save your layout when you are done',
  'dashboard.guide.main.save-layout.description':
    'When you finish customising, click Save Layout to keep your changes. You can come back and edit this page again anytime.',
  'home.guide.intro.title': 'Welcome home',
  'home.guide.intro.description':
    'This is your main page. It shows your trading stats, quick actions, and shortcuts to the rest of Journalit.',
  'home.guide.filters.title': 'These buttons change what your widgets show',
  'home.guide.filters.description':
    'Filter by period, trade type, or account. Choose Week or set inclusive From/To dates with Custom range. Period-aware widgets follow your selection; live widgets stay live.',
  'home.guide.customize.title': 'Turn on edit mode to customise Home',
  'home.guide.customize.description':
    'Click this button to start customising. Edit mode unlocks moving, resizing, removing, and adding widgets.',
  'home.guide.quick-links-position.title':
    'Move Quick Links above or below the widgets',
  'home.guide.quick-links-position.description':
    'Use this button to choose whether the Quick Links row sits above the main widget area or below it.',
  'home.guide.quick-links.title': 'These Quick Links are your fast shortcuts',
  'home.guide.quick-links.description':
    'Quick Links give you one-click shortcuts to common actions and pages. In edit mode, you can also hide links you do not want showing here.',
  'home.guide.move-and-resize.title': 'Move and resize your widgets',
  'home.guide.widget-picker.title': 'Add widgets here',
  'home.guide.widget-picker.description':
    'Preview and add widgets, restore hidden Quick Links, or add account and setup shortcuts. Anything already on Home is listed under In use, where you can remove it.',
  'home.guide.move-and-resize.description':
    'This is the main area you can rearrange in edit mode. Drag widgets to move them, or drag a widget from its bottom-right corner to resize it.',
  'home.guide.add-widget.title': 'Add items to Home',
  'home.guide.add-widget.description':
    'Open Add Widget to add widgets, Quick Links, or account and setup shortcuts.',
  'home.guide.save-layout.title': 'Save your layout when you are done',
  'home.guide.save-layout.description':
    'When you are happy with the layout, click this button to save your changes and leave edit mode.',
  'layoutBuilder.guide.intro.title': 'This is your Layout Builder',
  'layoutBuilder.guide.intro.description':
    'This page controls how your review layouts are structured. The easiest way to start is to duplicate a built-in layout, then customise your copy.',
  'layoutBuilder.guide.create-own-layout.title': 'Make your own layout',
  'layoutBuilder.guide.create-own-layout.description':
    'Built-in layouts are read-only. Click the copy icon on a built-in DRC layout to duplicate it, or press + to start a new one. Press Next to duplicate Standard DRC.',
  'layoutBuilder.guide.editor-overview.title':
    'This is where you edit the layout',
  'layoutBuilder.guide.editor-overview.description':
    'Rename the layout here, review the widget list, drag the left handle to rearrange widgets, click a widget to change it, and remove anything you do not need.',
  'layoutBuilder.guide.add-widget.title': 'Add a widget',
  'layoutBuilder.guide.add-widget.description':
    'Use Add Widget to add a block at the end of your layout, or hover between two widgets and click + to insert one exactly where you want it.',
  'layoutBuilder.guide.choose-widget.title': 'Choose a widget',
  'layoutBuilder.guide.choose-widget.description':
    'Type in the search box to find a widget by name, description, or category, then choose it. You can also press Next and Journalit will choose the first result for you.',
  'layoutBuilder.guide.save-template.title': 'Save your layout',
  'layoutBuilder.guide.save-template.description':
    'Once your copy looks right, save it. You can keep refining it later as your review process improves.',
  'layoutBuilder.guide.set-default-template.title':
    'Make it your default layout',
  'layoutBuilder.guide.set-default-template.description':
    'Click the star on your new layout if you want new review notes to use this layout automatically.',
  'layoutBuilder.guide.whats-new.insert-slot.title': 'Add a widget anywhere',
  'layoutBuilder.guide.whats-new.insert-slot.description':
    'Hover between two widgets and press + to add a widget right there, instead of at the bottom.',
  'layoutBuilder.guide.whats-new.add-widget-button.title':
    'Or add it at the end',
  'layoutBuilder.guide.whats-new.add-widget-button.description':
    'Add Widget still adds to the bottom of the layout, and now scrolls to the new widget and opens its search.',
  'tradelog.empty': 'No trades found',
  'tradelog.processing': 'Processing trade data...',
  'tradelog.node.file-not-found': 'Trade file not found: {path}',
  'tradelog.node.expand': 'Expand',
  'tradelog.node.collapse': 'Collapse',
  'tradelog.node.navigate-to-review': 'Navigate to {type} review',
  'tradelog.node.performance.year': '{indicator} performing year',
  'tradelog.node.performance.quarter':
    '{indicator} performing quarter of {year}',
  'tradelog.node.performance.month':
    '{indicator} performing month of {quarter} {year}',
  'tradelog.node.performance.week':
    '{indicator} performing week of {month} {year}',
  'tradelog.node.performance.day':
    '{indicator} performing day of {week} {year}',
  'tradelog.node.performance.period': '{indicator} performing period',
  'tradelog.filter.winners': 'Winners',
  'tradelog.filter.losers': 'Losers',
  'tradelog.filter.breakeven': 'Breakeven',
  'tradelog.filter.open': 'Open',
  'tradelog.filter.closed': 'Closed',
  'tradelog.type.regular': 'Regular',
  'tradelog.type.missed': 'Missed',
  'tradelog.type.backtest': 'Backtest',

  
  'tradelog.status.win': 'WIN',
  'tradelog.status.loss': 'LOSS',
  'tradelog.status.open': 'OPEN',
  'tradelog.status.cancelled': 'CANCELLED',
  'tradelog.status.breakeven': 'BREAKEVEN',
  'tradelog.status.missed': 'MISSED',
  'tradelog.status.backtest': 'BACKTEST',
  'tradelog.status.expired': 'EXPIRED',

  
  'tradelog.no-columns': 'No columns configured',
  'tradelog.duration.ongoing': '(ongoing)',
  'tradelog.tooltip.mistakes': 'Mistakes:',
  'tradelog.tooltip.setups': 'Setups:',
  'tradelog.tooltip.tags': 'Tags:',
  'tradelog.tooltip.thesis': 'Thesis:',
  'tradelog.tooltip.mtComment': 'MT Comment:',
  'tradelog.tooltip.accounts': 'Accounts:',
  'tradelog.copy-trade.tooltip': 'Copied from {account} at {multiplier}x',
  'tradelog.tooltip.partial-exits': 'Partial Exits:',
  'tradelog.copy-trade.base-tooltip-title': 'Copied account results',
  'tradelog.copy-trade.adjustment-action': 'Adjust copied PnL',
  'tradelog.copy-trade.adjustment-title': 'Adjust copied PnL',
  'tradelog.copy-trade.adjustment-description-primary':
    'Enter the manual PnL adjustment for this copied trade.',
  'tradelog.copy-trade.adjustment-description-secondary':
    'Use a negative number for worse fills/costs.',
  'tradelog.copy-trade.adjustment-preview': 'Preview net P&L:',

  'tradelog.copy-trade.adjustment-invalid': 'Enter a valid PnL adjustment.',
  'tradelog.copy-trade.adjustment-saved': 'Copied trade PnL adjustment saved.',
  'tradelog.tooltip.still-open': 'still open',

  'tradelog.alt.trade-image': '{instrument} Image',
  'tradelog.alt.trade-image-n': '{instrument} Image {n}',

  
  'tradelog.batch.delete-confirm.title': 'Confirm Deletion',
  'tradelog.batch.delete-confirm.message.one':
    'Are you sure you want to delete {count} selected trade?',
  'tradelog.batch.delete-confirm.message.few':
    'Are you sure you want to delete {count} selected trades?',
  'tradelog.batch.delete-confirm.message.many':
    'Are you sure you want to delete {count} selected trades?',
  'tradelog.batch.delete-confirm.message.other':
    'Are you sure you want to delete {count} selected trades?',
  'tradelog.batch.delete-confirm.warning': 'This action cannot be undone.',
  'tradelog.batch.setups.title': 'Add Setups to Trades',
  'tradelog.batch.setups.placeholder': 'Select or create setups...',
  'tradelog.batch.tags.title': 'Add Tags to Trades',
  'tradelog.batch.tags.placeholder': 'Select or create tags...',
  'tradelog.batch.mistakes.title': 'Add Mistakes to Trades',
  'tradelog.batch.mistakes.placeholder': 'Select or create mistakes...',
  'tradelog.batch.none-selected': 'NONE SELECTED',
  'tradelog.batch.selected-count': '{count} SELECTED',
  'tradelog.batch.select-all.title': 'Select all visible trades',
  'tradelog.batch.select-all.label': 'Select All',

  'tradelog.batch.already-reviewed':
    'All {total} selected trades are already reviewed',
  'tradelog.batch.already-reviewed-single':
    'The selected trade is already reviewed',
  'tradelog.batch.already-reviewed-plain': 'already reviewed',
  'tradelog.batch.no-updates-needed':
    'No trades needed updates - all {total} already had these {type}',
  'tradelog.batch.already-had-all': '{count} already had all {type}',
  'tradelog.batch.errors-count.one': '{count} error occurred',
  'tradelog.batch.errors-count.few': '{count} errors occurred',
  'tradelog.batch.errors-count.many': '{count} errors occurred',
  'tradelog.batch.errors-count.other': '{count} errors occurred',
  'tradelog.batch.enable-multi-select': 'Enable multi-select',
  'tradelog.batch.disable-multi-select': 'Disable multi-select',
  'tradelog.batch.column-settings': 'Column settings',
  'tradelog.batch.marking-reviewed': 'Marking...',
  'tradelog.batch.add-setups.aria': 'Add setups',

  'tradelog.batch.add-setups.label': 'Add Setups',
  'tradelog.batch.add-tags.aria': 'Add tags',

  'tradelog.batch.add-tags.label': 'Add Tags',
  'tradelog.batch.add-mistakes.aria': 'Add mistakes',

  'tradelog.batch.add-mistakes.label': 'Add Mistakes',
  'tradelog.batch.adding': 'Adding...',
  'tradelog.batch.add-count': 'Add ({count})',
  'tradelog.batch.duplicate.aria': 'Duplicate trades',
  'tradelog.batch.duplicate.label': 'Duplicate',
  'tradelog.batch.duplicating': 'Duplicating...',
  'tradelog.batch.duplicate-skipped.one':
    '{count} selected note cannot be duplicated',
  'tradelog.batch.duplicate-skipped.few':
    '{count} selected notes cannot be duplicated',
  'tradelog.batch.duplicate-skipped.many':
    '{count} selected notes cannot be duplicated',
  'tradelog.batch.duplicate-skipped.other':
    '{count} selected notes cannot be duplicated',
  'tradelog.batch.delete.aria': 'Delete trades',

  'tradelog.batch.deleting': 'Deleting...',
  'tradelog.batch.clear.aria': 'Clear selection',

  'tradelog.batch.clear.label': 'Clear',

  
  
  
  'tradelog.settings.tab-active': 'Active',
  'tradelog.settings.tab-hidden': 'Hidden',
  'tradelog.settings.active-desc': 'Drag to reorder. Click the eye to hide.',
  'tradelog.settings.available-desc': 'Click one to show it in your table.',
  'tradelog.settings.no-active':
    'Nothing is active. Show some from the Hidden tab.',
  'tradelog.settings.all-active': 'Nothing is hidden.',
  'tradelog.settings.expanded-view': 'Expanded View',
  'tradelog.settings.expanded-view-desc':
    'Show tags, setups, and mistakes as pill badges',
  'tradelog.settings.expanded-view-aria': 'Toggle expanded view mode',
  'tradelog.settings.saving': 'Saving...',
  'tradelog.settings.reset': 'Reset to Defaults',

  'tradelog.category.basic': 'Basic Info',
  'tradelog.category.timing': 'Timing',
  'tradelog.category.prices': 'Prices',
  'tradelog.category.risk': 'Risk Management',
  'tradelog.category.position': 'Position & P/L',
  'tradelog.category.review': 'Review',

  'tradelog.column.image': 'Image',
  'tradelog.column.account': 'Account',
  'tradelog.column.ticker': 'Ticker',
  'tradelog.column.exchange': 'Exchange',
  'tradelog.column.status': 'Status',
  'tradelog.column.direction': 'Direction',
  'tradelog.column.date': 'Open Date',
  'tradelog.column.entryTime': 'Entry Time',
  'tradelog.column.exitDate': 'Close Date',
  'tradelog.column.exitTime': 'Exit Time',
  'tradelog.column.duration': 'Duration',
  'tradelog.column.expirationDate': 'Expiry',
  'tradelog.column.daysToExpiry': 'DTE',
  'tradelog.column.entryPrice': 'Entry',
  'tradelog.column.exitPrice': 'Exit',
  'tradelog.column.priceMove': 'Price Move',
  'tradelog.column.stopLoss': 'Stop Loss',
  'tradelog.column.slDistanceDollar': 'SL Dist $',
  'tradelog.column.slDistancePercent': 'SL Dist %',
  'tradelog.column.riskAmount': 'Risk $',
  'tradelog.column.rMultiple': 'R:R',
  'tradelog.column.maxR': 'Max R',
  'tradelog.column.maePrice': 'MAE Price',
  'tradelog.column.mfePrice': 'MFE Price',
  'tradelog.column.mae': 'MAE',
  'tradelog.column.mfe': 'MFE',
  'tradelog.column.mae-with-currency': 'MAE ({currency})',
  'tradelog.column.mfe-with-currency': 'MFE ({currency})',
  'tradelog.column.maePercent': 'MAE %',
  'tradelog.column.mfePercent': 'MFE %',
  'tradelog.column.positionSize': 'Size #',
  'tradelog.column.positionValue': 'Size $',
  'tradelog.column.fees': 'Fees',
  'tradelog.column.dividends': 'Dividends',
  'tradelog.column.pnl': 'Net P&L',
  'tradelog.column.returnPercent': 'Return %',
  'tradelog.column.setups': 'Setups',
  'tradelog.column.mistakes': 'Mistakes',
  'tradelog.column.tags': 'Tags',
  'tradelog.column.reviewed': 'Reviewed',
  'tradelog.column.tradeRating': 'Rating',
  'tradelog.column.thesis': 'Thesis',
  'tradelog.column.mtComment': 'MT Comment',

  
  
  
  'dashboard.title': 'Dashboard',
  'dashboard.empty.message': 'No trading data available',
  'dashboard.empty.submessage':
    'Import previous trades to explore your performance now, or record a new trade manually.',
  'dashboard.empty.import-action': 'Import existing trades',
  'dashboard.empty.manual-action': 'Add a trade manually',
  'dashboard.empty.filter-hint': 'Try adjusting your filter settings',
  'dashboard.error.load-failed': 'Failed to load data',
  'dashboard.no-data': 'No trading data available',
  'dashboard.button.add-widget': 'Add Widget',
  'dashboard.button.save-layout': 'Save Layout',
  'dashboard.button.edit-layout': 'Edit Layout',

  
  'dashboard.metrics.netPnL': 'Net P&L',
  'dashboard.metrics.incl-unrealized': 'incl. {value} unrealized',
  'dashboard.metrics.winRate': 'Win Rate',
  'dashboard.metrics.profitFactor': 'Profit Factor',
  'dashboard.metrics.sharpeRatio': 'Sharpe Ratio',
  'dashboard.metrics.expectancy': 'Expectancy',
  'dashboard.metrics.numTrades': 'Total Trades',

  'dashboard.metrics.numWinTrades': 'Winning Trades',
  'dashboard.metrics.numLossTrades': 'Losing Trades',
  'dashboard.metrics.avgWin': 'Avg Win',
  'dashboard.metrics.avgLoss': 'Avg Loss',
  'dashboard.metrics.totalCommission': 'Total Commission',
  'dashboard.metrics.totalFees': 'Total Fees',
  'dashboard.metrics.maxDrawdown': 'Max Drawdown',
  'dashboard.metrics.bestDay': 'Best Day',
  'dashboard.metrics.largestWin': 'Largest Win',
  'dashboard.metrics.largestLoss': 'Largest Loss',
  'dashboard.metrics.commissionAndFees': 'Commission & Fees',
  'dashboard.metrics.avgTradesPerDay': 'Avg Trades / Day',
  'dashboard.metrics.longestWinStreak': 'Best Streak',
  'dashboard.metrics.longestLossStreak': 'Worst Streak',
  'dashboard.metrics.avgHoldTime': 'Avg Hold Time',
  'dashboard.metrics.avgWinHoldTime': 'Avg Win Hold Time',
  'dashboard.metrics.avgLossHoldTime': 'Avg Loss Hold Time',
  'dashboard.metrics.avgWinnerHeat': 'Avg Winner Heat',
  'dashboard.metrics.winnerMaeP90': 'Winner MAE P90',
  'dashboard.metrics.winnerMaeMedian': 'Winner MAE Median',
  'dashboard.metrics.avgLossHeat': 'Avg Loss Heat',
  'dashboard.metrics.winnerAvgMfe': 'Winner Avg MFE',
  'dashboard.metrics.loserAvgMfe': 'Loser Avg MFE',
  'dashboard.metrics.winnerMfeP90': 'Winner MFE P90',
  'dashboard.metrics.loserMfeP90': 'Loser MFE P90',
  'dashboard.metrics.avgRR': 'Avg RR (Payoff)',
  'dashboard.metrics.avgRRRiskBased': 'Avg RR (R-Based)',
  'dashboard.avgRR.tooltip.formula': 'Formula: average win / average loss',
  'dashboard.avgRR.tooltip.no-conversion':
    'This payoff ratio is based on mixed currencies without FX conversion and may be misleading.',
  'dashboard.sharpeRatio.tooltip.title': 'Sharpe Ratio',
  'dashboard.sharpeRatio.tooltip.formula':
    'Formula: average closed-trade net P&L / sample standard deviation of closed-trade net P&L. Risk-free rate is 0 and the value is not annualized.',
  'dashboard.sharpeRatio.tooltip.coverage':
    'Computed from {valid} of {total} closed trades',
  'dashboard.sharpeRatio.tooltip.partial-coverage':
    'Partial coverage: {valid} of {total} closed trades have finite net P&L.',
  'dashboard.sharpeRatio.tooltip.no-data':
    'Requires at least two closed trades with non-zero P&L variability.',
  'dashboard.sharpeRatio.tooltip.no-conversion':
    'This Sharpe Ratio is based on mixed currencies without FX conversion and may be misleading.',
  'dashboard.avgRRRiskBased.tooltip.title': 'Avg RR (R-Based)',
  'dashboard.avgRRRiskBased.tooltip.formula':
    'Formula: average winning R / average losing R',
  'dashboard.avgRRRiskBased.tooltip.coverage':
    'Computed from {valid} of {total} closed trades with risk data',
  'dashboard.avgRRRiskBased.tooltip.breakdown':
    'Risk-valid wins: {wins}, losses: {losses}',
  'dashboard.avgRRRiskBased.tooltip.partial-coverage':
    'Partial risk coverage: {valid} of {total} closed trades have valid risk data.',
  'dashboard.avgRRRiskBased.tooltip.no-data':
    'Insufficient data for R-based RR. Add stop-loss/risk data and ensure there are valid winning and losing trades.',

  
  'dashboard.conversion.title': 'Converted to {currency}',
  'dashboard.conversion.converted-total': 'Converted Total',
  'dashboard.conversion.base': 'Base: {currency}',

  'dashboard.conversion.using-ecb': 'Using ECB rates ({date})',
  'dashboard.conversion.using-broker-pnl':
    'Using broker-provided base-currency P&L for {count} {tradeLabel}',
  'dashboard.conversion.using-manual-rate':
    'Using a manual FX rate for {count} {tradeLabel}',
  'dashboard.conversion.partial-warning':
    '⚠ Costs/risk in {currencies} could not be converted and are excluded',
  'dashboard.conversion.trade-singular': 'trade',
  'dashboard.conversion.trade-plural': 'trades',
  'dashboard.conversion.excluded-warning':
    '⚠ {converted} of {total} trades ({excluded} excluded: {currencies})',
  'dashboard.conversion.original-pnl': 'Original P&L',
  'dashboard.conversion.converted-pnl': 'Converted P&L',
  'dashboard.conversion.details-label': 'Currency conversion details',

  'dashboard.top-section.remove-metric': 'Remove metric',
  'dashboard.top-section.failed-load': 'Failed to load metrics',

  
  'dashboard.filter.date.today': 'Today',
  'dashboard.filter.date.yesterday': 'Yesterday',
  'dashboard.filter.date.this-week': 'This Week',
  'dashboard.filter.date.this-month': 'This Month',
  'dashboard.filter.date.this-quarter': 'This Quarter',
  'dashboard.filter.date.this-year': 'This Year',
  'dashboard.filter.date.all-time': 'All Time',
  'dashboard.filter.date.custom': 'Custom',
  'dashboard.filter.date.tab.label': 'Custom period type',
  'dashboard.filter.date.tab.dates': 'Dates',
  'dashboard.filter.date.tab.recent': 'Recent',
  'dashboard.filter.date.recent.last.sessions': 'Last',
  'dashboard.filter.date.recent.last.trades': 'Last',
  'dashboard.filter.date.recent.last.days': 'Last',
  'dashboard.filter.date.recent.label.sessions.one': 'Last {count} Session',
  'dashboard.filter.date.recent.label.sessions.few': 'Last {count} Sessions',
  'dashboard.filter.date.recent.label.sessions.many': 'Last {count} Sessions',
  'dashboard.filter.date.recent.label.sessions.other': 'Last {count} Sessions',
  'dashboard.filter.date.recent.label.trades.one': 'Last {count} Trade',
  'dashboard.filter.date.recent.label.trades.few': 'Last {count} Trades',
  'dashboard.filter.date.recent.label.trades.many': 'Last {count} Trades',
  'dashboard.filter.date.recent.label.trades.other': 'Last {count} Trades',
  'dashboard.filter.date.recent.label.days.one': 'Last {count} Day',
  'dashboard.filter.date.recent.label.days.few': 'Last {count} Days',
  'dashboard.filter.date.recent.label.days.many': 'Last {count} Days',
  'dashboard.filter.date.recent.label.days.other': 'Last {count} Days',
  'dashboard.filter.date.recent.count': 'Count',
  'dashboard.filter.date.recent.unit': 'Unit',
  'dashboard.filter.date.recent.unit.sessions': 'Sessions',
  'dashboard.filter.date.recent.unit.trades': 'Trades',
  'dashboard.filter.date.recent.unit.days': 'Days',
  'dashboard.filter.date.recent.hint.sessions':
    'Days you traded; skips days off',
  'dashboard.filter.date.recent.hint.trades': 'Your most recent closed trades',
  'dashboard.filter.date.recent.hint.days': 'Calendar days, traded or not',
  'dashboard.filter.date.from': 'From',
  'dashboard.filter.date.to': 'To',

  

  'dashboard.filter.accounts.none-found': 'No accounts found',
  'dashboard.filter.accounts.phase-now': 'now',

  

  

  
  'dashboard.filter.tickers.none-found': 'No tickers found',

  

  
  'dashboard.widgets.daily-performance.title': 'Daily Performance',
  'dashboard.widgets.daily-performance.period-aria': 'Period',
  'dashboard.widgets.daily-performance.period-days': '{count} Days',
  'dashboard.widgets.weekday-performance.title': 'Weekday Performance',
  'dashboard.widgets.weekday-performance.metric-aria': 'Metric',
  'dashboard.widgets.weekday-performance.metric.net': 'Net',
  'dashboard.widgets.weekday-performance.metric.win-rate': 'Win Rate',
  'dashboard.widgets.weekday-performance.metric.trades': 'Trades',
  'dashboard.widgets.weekday-performance.tooltip.win-rate':
    'Win Rate: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.weekday-performance.tooltip.trades': 'Trades: {count}',
  'dashboard.widgets.weekday-performance.tooltip.no-trades': 'No trades',
  'dashboard.widgets.hourly-performance.title': 'Hourly Performance',
  'dashboard.widgets.hourly-performance.tooltip.trades': 'Trades: {count}',
  'dashboard.widgets.hourly-performance.tooltip.win-rate-label': 'Win Rate',
  'dashboard.widgets.hourly-performance.tooltip.win-rate':
    'Win Rate: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.hourly-performance.bucket-aria': 'Bucket size',
  'dashboard.widgets.hourly-performance.bucket-option': '{minutes}m',
  'dashboard.widgets.hourly-performance.metric-aria': 'Metric',
  'dashboard.widgets.hourly-performance.metric.total': 'Total',
  'dashboard.widgets.hourly-performance.metric.average': 'Average',

  'dashboard.widgets.hourly-performance.metric.total-r': 'Total R',

  'dashboard.widgets.setup-performance.title': 'Setup Performance',
  'dashboard.widgets.setup-performance.description':
    'Ranked bars comparing performance by setup',
  'dashboard.widgets.setup-performance.empty': 'No setup performance data',
  'dashboard.widgets.setup-performance.masked-label': 'Setup',
  'dashboard.widgets.tag-performance.title': 'Tag Performance',
  'dashboard.widgets.tag-performance.description':
    'Ranked bars comparing performance by tag',
  'dashboard.widgets.tag-performance.empty': 'No tag performance data',
  'dashboard.widgets.tag-performance.masked-label': 'Tag',
  'dashboard.widgets.rating-performance.title': 'Rating Performance',
  'dashboard.widgets.rating-performance.description':
    'Net P&L or win rate for each star rating you gave your trades',
  'dashboard.widgets.rating-performance.empty':
    'No rated trades yet. Rate trades from the trade note to compare them here.',
  'dashboard.widgets.rating-performance.masked-label': 'Rating',
  'dashboard.widgets.ticker-performance.title': 'Ticker Performance',
  'dashboard.widgets.ticker-performance.metric-aria': 'Metric',
  'dashboard.widgets.ticker-performance.view-aria': 'View',
  'dashboard.widgets.ticker-performance.view.best-and-worst': 'Best & worst',
  'dashboard.widgets.ticker-performance.view.best': 'Best 10',
  'dashboard.widgets.ticker-performance.view.worst': 'Worst 10',
  'dashboard.widgets.ticker-performance.metric.total-pnl': 'Total P&L',
  'dashboard.widgets.ticker-performance.metric.total-r': 'Total R',
  'dashboard.widgets.ticker-performance.metric.win-rate': 'Win Rate',
  'dashboard.widgets.ticker-performance.tooltip.trades': 'Trades: {count}',
  'dashboard.widgets.ticker-performance.tooltip.win-rate':
    'Win Rate: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.ticker-performance.empty': 'No ticker performance data',
  'dashboard.widgets.ticker-performance.masked-ticker': 'Ticker',
  'dashboard.widgets.ticker-performance.omitted-count': '{count} omitted',

  'dashboard.widgets.rollingStats.title': 'Rolling Avg Win/Loss',
  'dashboard.widgets.rollingStats.period': 'Period',
  'dashboard.widgets.rollingStats.trades': '{count} Trades',
  'dashboard.widgets.rollingStats.avgWin': 'Avg Win',
  'dashboard.widgets.rollingStats.avgLoss': 'Avg Loss',
  'dashboard.widgets.rollingStats.tooltip.trade': 'Trade {label}',
  'dashboard.widgets.rollingStats.avgSessionPnL': 'Avg Session P&L',
  'dashboard.widgets.rollingStats.sessions': '{count} Sessions',
  'dashboard.widgets.rollingStats.group.trades': 'Trades',
  'dashboard.widgets.rollingStats.group.sessions': 'Sessions',

  
  'dashboard.compare.all-trades': 'All trades',
  'dashboard.compare.a-vs-b': 'vs B',
  'dashboard.compare.calendar-switch': 'Calendar filter',
  'dashboard.compare.control-label': 'Compare filters',
  'dashboard.compare.delete-saved': 'Delete {name}',
  'dashboard.compare.filtered': 'Filtered trades',
  'dashboard.compare.filter-side': 'Filter {side}',
  'dashboard.compare.in-filters': 'In filters',
  'dashboard.compare.latest-trade': 'Latest',
  'dashboard.compare.menu': 'Compare',
  'dashboard.compare.name-suggestion': '{a} vs {b}',
  'dashboard.compare.new': 'New comparison',
  'dashboard.compare.no-trades': 'No trades',
  'dashboard.compare.not-value': 'not {value}',
  'dashboard.compare.save': 'Save comparison',
  'dashboard.compare.saved': 'Saved',
  'dashboard.compare.saved-notice': 'Saved comparison "{name}"',
  'dashboard.compare.save-name-label': 'Comparison name',
  'dashboard.compare.side-label': 'Filter {side}: {description}',
  'dashboard.compare.stop': 'Stop comparing',
  'dashboard.compare.low-sample.one': 'Low sample: {count} trade',
  'dashboard.compare.low-sample.few': 'Low sample: {count} trades',
  'dashboard.compare.low-sample.many': 'Low sample: {count} trades',
  'dashboard.compare.low-sample.other': 'Low sample: {count} trades',
  'dashboard.compare.trade-count.one': '{count} trade',
  'dashboard.compare.trade-count.few': '{count} trades',
  'dashboard.compare.trade-count.many': '{count} trades',
  'dashboard.compare.trade-count.other': '{count} trades',
  'dashboard.compare.sessions-back.one': '{count} session back',
  'dashboard.compare.sessions-back.few': '{count} sessions back',
  'dashboard.compare.sessions-back.many': '{count} sessions back',
  'dashboard.compare.sessions-back.other': '{count} sessions back',
  'dashboard.compare.trades-back.one': '{count} trade back',
  'dashboard.compare.trades-back.few': '{count} trades back',
  'dashboard.compare.trades-back.many': '{count} trades back',
  'dashboard.compare.trades-back.other': '{count} trades back',
  'dashboard.rolling_win_loss.title': 'Rolling Win/Loss Ratio',
  'dashboard.rolling_win_loss.period_aria': 'Period',
  'dashboard.rolling_win_loss.trades_count': '{count} Trades',
  'dashboard.rolling_win_loss.trade_label': 'Trade {label}',
  'dashboard.rolling_win_loss.ratio_label': 'Ratio: {ratio}',
  'dashboard.rolling_win_loss.ratio_undefined': 'Ratio: no losses in window',
  'dashboard.rolling_win_loss.avg_win_label': 'Avg Win: {value}',
  'dashboard.rolling_win_loss.no_losses_band': 'No losses',
  'dashboard.rolling_win_loss.window_not_filled':
    'Needs at least {count} closed trades',
  'dashboard.rolling_win_loss.avg_loss_label': 'Avg Loss: {value}',

  
  
  
  'home.widget.recent-items.name': 'Recent Items',
  'home.widget.recent-items.description':
    'Shows recently opened files and views',
  'home.widget.year-heatmap.name': 'Trading Heatmap',
  'home.widget.year-heatmap.description':
    'Calendar showing your trading activity for the year',
  'home.widget.getting-started.name': 'Getting Started',
  'home.widget.getting-started.description':
    'Checklist to set up Journalit and your trades',
  'home.widget.getting-started.progress': '{completed}/{total} completed',
  'home.widget.getting-started.progress.loading': 'Checking progress...',
  'home.widget.getting-started.item.account.title':
    'Set up your trading account',
  'home.widget.getting-started.item.account.description':
    'Trades are logged against an account that tracks your balance. Without one, returns and drawdown cannot be calculated.',
  'home.widget.getting-started.item.account.time': '15s',
  'home.widget.getting-started.item.account.cta': 'Set up account',
  'home.widget.getting-started.item.create.title':
    'Bring in your trading history',
  'home.widget.getting-started.item.create.description':
    'Import existing trades, connect Trade Sync, or add your first trade manually.',
  'home.widget.getting-started.item.create.time': '30s',
  'home.widget.getting-started.item.create.cta': 'Open Trade Import',
  'home.widget.getting-started.item.tradelog.title': 'Open Trade Log',
  'home.widget.getting-started.item.tradelog.description':
    'Your trade database for analysing all your trades in one place.',
  'home.widget.getting-started.item.tradelog.time': '10s',
  'home.widget.getting-started.item.tradelog.cta': 'Open Trade Log',
  'home.widget.getting-started.item.layouts.title': 'Open Layout Builder',
  'home.widget.getting-started.item.layouts.description':
    'Design your review layouts your way.',
  'home.widget.getting-started.item.layouts.time': '1 min',
  'home.widget.getting-started.item.layouts.cta': 'Open Layout Builder',
  'home.widget.getting-started.item.sidebar.title':
    'Open the navigation sidebar',
  'home.widget.getting-started.item.sidebar.description':
    "Keep Journalit's pages, reviews, tools, and search within reach.",
  'home.widget.getting-started.item.sidebar.time': '10s',
  'home.widget.getting-started.item.sidebar.cta': 'Open Sidebar',
  'home.widget.getting-started.item.pro.title': 'Activate PRO',
  'home.widget.getting-started.item.pro.description':
    'Enable Trade Import, Trade Sync, and the Economic Calendar, plus more AI tool calls a month.',
  'home.widget.getting-started.item.pro.time': '1 min',
  'home.widget.getting-started.item.pro.cta': 'Activate',
  'home.widget.weekly-summary.name': 'Weekly Summary',
  'home.widget.weekly-summary.description':
    'Current week metrics with daily P&L sparkline chart',
  'home.widget.key-events.name': 'Key Events',
  'home.widget.key-events.description':
    "News and market events from this week's review",
  'home.widget.key-events.empty-title': 'No key events yet',
  'home.widget.key-events.open-aria': "Open this week's Weekly Review",
  'home.widget.position-size.name': 'Position Size Calculator',
  'home.widget.position-size.description':
    'Size positions from your account risk %',
  'home.widget.embedded-note.name': 'Embedded Note',
  'home.widget.embedded-note.description':
    'Display any markdown note from your vault',
  'home.widget.current-streak.name': 'Current Streak',
  'home.widget.current-streak.description': 'Track trade and review streaks',
  'home.widget.best-hours.name': 'Best Hours',
  'home.widget.best-hours.description':
    'See when you trade best by time of day',
  'home.widget.setup-leaderboard.name': 'Top Breakdown',
  'home.widget.setup-leaderboard.description':
    'Compare your top setups, tags, asset types, or tickers',
  'home.widget.unreviewed-trades.name': 'Unreviewed Trades',
  'home.widget.unreviewed-trades.description': 'Trades that need your review',
  'home.widget.goals-progress.name': 'Goal Progress',
  'home.widget.goals-progress.description':
    'Track progress toward your trading goal',
  'home.widget.trading-score.name': 'Trading Score',
  'home.widget.trading-score.description':
    'One score for your overall trading performance',
  'home.widget.aum.name': 'AUM',
  'home.widget.aum.description': 'Current account balances with a 30-day trend',
  'home.widget.drawdown-monitor.name': 'Drawdown Monitor',
  'home.widget.drawdown-monitor.description':
    'Drawdown limit usage for each account',
  'home.widget.profit-target-widget.name': 'Profit Target',
  'home.widget.profit-target-widget.description':
    'Track profit target progress across accounts',
  'home.widget.eval-roi.name': 'Eval ROI',
  'home.widget.mistakes-clean.name': 'Clean Trades',
  'home.widget.mistakes-clean.description':
    'Share of your last 25 trades with no mistake, and your most frequent mistake',
  'home.widget.mistakes-clean.title': 'Clean trades',
  'home.widget.mistakes-clean.window': 'Last {count} trades',
  'home.widget.mistakes-clean.clean': 'clean',
  'home.widget.mistakes-clean.change': '{change}%',
  'home.widget.mistakes-clean.most-frequent': 'Most frequent mistake:',
  'home.widget.mistakes-clean.strip-label':
    '{clean} of the last {total} trades had no mistake, oldest first',
  'home.widget.mistakes-clean.empty-trades': 'No trades yet',
  'home.widget.mistakes-clean.empty-mistakes':
    'Tag mistakes on your trades to track clean trades',
  'home.widget.mistakes-clean.unable-to-load': "Couldn't load mistakes",
  'home.widget.challenge-alerts.name': 'Challenge Alerts',
  'home.widget.challenge-alerts.description':
    'Prop accounts that failed, passed or can pay out',
  'home.widget.eval-roi.description': 'Prop challenge fees vs payouts received',

  
  
  
  'account.header.back-to-dashboard': 'Back to dashboard',
  'account.header.add-event.aria': 'Add Deposit/Withdrawal',
  'account.header.edit-account.aria': 'Edit Account',
  'account.header.view-trades.aria': 'View trades in Trade Log',
  'account.header.type': 'Type:',
  'account.header.initial-balance': 'Initial Balance:',
  'account.header.account-id': 'Account ID:',
  'account.header.warning.trades-before-creation.one':
    '{count} trade found before account creation date',
  'account.header.warning.trades-before-creation.few':
    '{count} trades found before account creation date',
  'account.header.warning.trades-before-creation.many':
    '{count} trades found before account creation date',
  'account.header.warning.trades-before-creation.other':
    '{count} trades found before account creation date',
  'account.header.warning.trades-before-phase.one':
    '{count} trade found before the Phase 1 start',
  'account.header.warning.trades-before-phase.few':
    '{count} trades found before the Phase 1 start',
  'account.header.warning.trades-before-phase.many':
    '{count} trades found before the Phase 1 start',
  'account.header.warning.trades-before-phase.other':
    '{count} trades found before the Phase 1 start',
  'account.header.warning.earliest-trade-phase':
    'Earliest trade: {date}. Trades before the phase start do not count toward the challenge.',
  'account.header.notice.phase-start-updated': 'Phase 1 start moved to {date}',
  'account.header.warning.earliest-trade':
    'Earliest trade: {date}. This may cause incorrect balance calculations.',
  'account.header.warning.fix-phase-start.aria': 'Fix Phase 1 start',
  'account.header.warning.fix-date.aria': 'Fix account created date',
  'account.header.warning.fixing': 'Fixing...',
  'account.header.warning.fix-date': 'Fix Date',
  'account.header.notice.date-updated':
    'Account created date updated to {date}',
  'account.header.notice.update-failed-log':
    'Failed to update account created date:',
  'account.header.notice.update-failed': "Couldn't update the date.",

  
  
  
  'ribbon.open-journalit': 'Open Journalit',

  
  
  

  'view.dashboard': 'Dashboard',
  'view.trade-log': 'Trade Log',
  'view.account-dashboard': 'Accounts',
  'view.account-page.title': 'Account: {name}',
  'view.account-page.title-default': 'Account Page',
  'view.account-page.no-account-selected': 'No Account Selected',
  'view.account-page.no-account-instructions':
    'Please navigate to this page from Accounts.',
  'view.account-page.service-loading': 'Loading account page service...',
  'view.account-page.balance-chart-title': 'Account Balance Chart',
  'view.account-page.balance-chart-loading': 'Loading balance chart...',
  'view.layout-builder': 'Layout Builder',
  'view.csv-import': 'Trade Import',
  'view.economic-calendar.title': 'Economic Calendar',
  'view.economic-calendar.this-week': 'This Week',
  'view.economic-calendar.sync.aria': 'Open Economic Calendar settings',
  'view.economic-calendar.import-count.one': 'Import {count} event',
  'view.economic-calendar.import-count.few': 'Import {count} events',
  'view.economic-calendar.import-count.many': 'Import {count} events',
  'view.economic-calendar.import-count.other': 'Import {count} events',
  'view.economic-calendar.imported': 'Imported',
  'view.economic-calendar.update-available': 'Update available',
  'view.economic-calendar.filter.currency': 'Currency',
  'view.economic-calendar.filter.impact': 'Impact',
  'view.economic-calendar.impact.high': 'High',
  'view.economic-calendar.impact.medium': 'Medium',
  'view.economic-calendar.impact.low': 'Low',
  'view.economic-calendar.impact.none': 'None',
  'view.economic-calendar.pro-required':
    'Economic calendar requires Journalit Pro',
  'view.economic-calendar.error.offline':
    'Unable to load the economic calendar while offline.',
  'view.economic-calendar.error.generic':
    'Unable to load the economic calendar.',
  'view.economic-calendar.empty': 'No economic events for this week.',
  'view.economic-calendar.refresh': 'Refresh events',
  'view.economic-calendar.retry': 'Retry',
  'view.economic-calendar.select-all': 'Select all',
  'view.economic-calendar.select-aria': 'Select {event}',
  'view.economic-calendar.impact-change-aria':
    '{impact} impact. Click to change.',
  'view.economic-calendar.impact-changed-aria':
    '{impact} impact, set by you (calendar: {calendarImpact}). Click to change.',
  'view.economic-calendar.impact-calendar-default': 'Calendar default',
  'view.economic-calendar.impact-save-failed': "Couldn't save the impact.",
  'view.economic-calendar.all-day': 'All day',
  'view.economic-calendar.holiday-aria': 'Holiday',
  'view.economic-calendar.forecast': 'Forecast',
  'view.economic-calendar.previous': 'Previous',
  'view.economic-calendar.actual': 'Actual',
  'view.economic-calendar.import-success':
    '{imported} imported, {updated} updated',
  'view.economic-calendar.import-failed': "Couldn't import the events.",
  'view.economic-calendar.restore-missing-events':
    'Restore missing events ({count})',
  'economicCalendar.guide.main.intro.description':
    'Browse the full week here. Journalit can also keep your Weekly Review updated automatically, so manual importing is optional.',
  'economicCalendar.guide.main.filters.title':
    'These filters only change this calendar',
  'economicCalendar.guide.main.filters.description':
    'Currency and impact filters narrow what you see and select here. They do not change your automatic import rules.',
  'economicCalendar.guide.impact.title': 'Set your own impact',
  'economicCalendar.guide.impact.description':
    "Click an event's impact dot to change it. Journalit remembers it for every future release of that event.",
  'economicCalendar.guide.main.settings.title':
    'Configure automatic import in Settings',
  'economicCalendar.guide.main.settings.description':
    'Use this button to choose currencies, impact levels, and holidays, then enable automatic import. Journalit syncs the current week into your Weekly Review and refreshes imported readings without re-adding events you deliberately removed.',
  'economicCalendar.guide.main.manual-import.title':
    'Manual imports are optional',
  'economicCalendar.guide.main.manual-import.description':
    'Select visible rows and use Import events for a one-off import. You do not need to do this every week when automatic import is enabled.',
  'economicCalendar.guide.main.restore.title':
    'Restore missing configured events',
  'economicCalendar.guide.main.restore.description':
    'This button becomes available when events from your saved automatic-import scope are missing. It stays visible but disabled once the week is complete again.',
  'economicCalendar.guide.main.summary.title': 'Set it once, then review',
  'economicCalendar.guide.main.summary.description':
    'After automatic import is configured, your Weekly Review stays populated. Return here to browse, make one-off imports, or restore missing events.',
  'view.economic-calendar.pro-benefit':
    'High-impact events in your weekly note.',
  'view.economic-calendar.pro-benefit-trial': 'Start with a 14-day free trial.',
  'view.economic-calendar.sign-in': 'Already on Pro? Sign in',

  'settings.economic-calendar.title': 'Economic Calendar',
  'settings.economic-calendar.description':
    "Auto-imports this week's economic events into your weekly note's Key Events.",
  'settings.economic-calendar.auto-import': 'Auto-import weekly events',
  'settings.economic-calendar.auto-import-desc':
    'Keep the current weekly note in sync with the calendar feed.',
  'settings.economic-calendar.currencies': 'Currencies',
  'settings.economic-calendar.currencies-desc':
    'Import events for these currencies. Select none to include all.',
  'settings.economic-calendar.impacts': 'Impact levels',
  'settings.economic-calendar.impacts-desc':
    'Import events with these impact levels.',
  'settings.economic-calendar.impacts-empty':
    'No releases selected. Holidays can still be imported when enabled.',
  'settings.economic-calendar.include-holidays': 'Include holidays',
  'settings.economic-calendar.include-holidays-desc':
    'Import bank holidays and central-bank minutes as all-day entries.',
  'settings.economic-calendar.impact-overrides': 'Your impact levels',
  'settings.economic-calendar.impact-overrides-desc':
    "Events whose impact you changed in the calendar. Reset one to use the calendar's impact again.",
  'settings.economic-calendar.impact-overrides-reset-all': 'Reset all',
  'settings.economic-calendar.impact-overrides-reset': 'Reset',
  'settings.economic-calendar.impact-overrides-reset-aria':
    'Reset the impact of {event}',
  'settings.economic-calendar.open-view': 'Open Economic Calendar',
  'settings.economic-calendar.open-view-desc':
    'Review this week and import events by hand.',
  'settings.economic-calendar.pro-required':
    'Economic Calendar needs a PRO subscription.',

  
  
  

  
  
  

  
  
  
  'status-bar.update-available-branded': 'Update Journalit',
  'status-bar.update-aria-label': 'Journalit {version} - Click to view',
  'update.available.ready': 'A new version is ready',

  
  
  
  'template.transformation.orphaned-content.header':
    'Content from Previous Layout',
  'template.transformation.orphaned-content.desc1':
    'The following content did not fit the new layout.',
  'template.transformation.orphaned-content.desc2':
    'Review and integrate it above, or delete if no longer needed.',

  
  
  
  'template.editor.built-in': 'Built-in',
  'template.editor.unsaved-changes': 'Unsaved changes',

  'template.editor.built-in-notice':
    'Built-in layouts cannot be edited. Duplicate this layout or create a new one to customise.',

  'template.editor.section-visibility': 'Section Visibility',
  'template.editor.trade-note-layout': 'Trade Note Layout',

  'template.editor.other-asset-types': 'Others',

  'template.editor.asset-type-add': 'Asset type',

  'template.editor.remove-asset-layout': 'Remove asset layout',

  'template.editor.nav-bar': 'Navigation Bar',
  'template.editor.nav-bar-desc': 'Show trade timeline and review links',
  'template.editor.images': 'Images',
  'template.editor.images-desc': 'Show trade chart images',
  'template.editor.image-layout': 'Image layout',
  'template.editor.image-layout-desc':
    'Show images one at a time or all at once',
  'template.editor.image-layout-carousel': 'Carousel',
  'template.editor.image-layout-stacked': 'Stacked',
  'template.editor.metrics': 'Metrics',
  'template.editor.metrics-desc':
    'Show entry, exit, duration, and plan metric cards',
  'template.editor.thesis': 'Thesis',
  'template.editor.thesis-desc': 'Show the trade thesis block',
  'template.editor.missed-reason': 'Missed Trade Reason',
  'template.editor.missed-reason-desc':
    'Show why the missed trade was not taken',
  'template.editor.metadata': 'Metadata',
  'template.editor.metadata-desc': 'Show accounts, setups, and mistakes',
  'template.editor.metric-cards': 'Metric Cards',
  'template.editor.metadata-rows': 'Metadata Rows',
  'template.editor.note-sections': 'Note Sections',
  'template.editor.note-sections-desc':
    'Headers and text written below the trade in new trade notes, for every asset type. Edit them in the note afterwards.',
  'template.editor.note-sections-zone-placeholder':
    'Text written into new trade notes...',
  'template.editor.accounts': 'Accounts',
  'template.editor.setups': 'Setups',
  'template.editor.mistakes': 'Mistakes',
  'template.editor.tags': 'Tags',
  'template.editor.custom-fields': 'Custom fields',
  'template.editor.custom-fields-desc': '{count} configured custom fields',

  'template.editor.metric.position-size': 'Position size',
  'template.editor.metric.execution-breakdown': 'Execution breakdown',
  'template.editor.metric.pnl': 'P&L',
  'template.editor.metric.r-multiple': 'R multiple',
  'template.editor.metric.costs': 'Costs',

  'template.editor.review-button': 'Mark Reviewed Button',
  'template.editor.review-button-desc': 'Show button to mark trade as reviewed',
  'template.editor.rating': 'Rating',
  'template.editor.rating-desc': 'Show the star rating you give the trade',

  
  
  

  'csv.mapper.title': 'Map Columns to Trade Fields',
  'csv.mapper.subtitle':
    'Match your columns to the trade fields they represent.',
  'csv.mapper.do-not-import': 'Do not import',
  'csv.mapper.required-badge': 'Required',
  'csv.mapper.required-label': 'REQUIRED',
  'csv.mapper.example': 'Example:',
  'csv.mapper.mode.title': 'What is each row?',
  'csv.mapper.mode.help':
    'Journal spreadsheets usually have one closed trade per row with a P/L column. Broker order histories list each buy and sell as its own row.',

  'csv.mapper.tip.title': 'Tip: Map Additional Fields',
  'csv.mapper.tip.desc':
    'Mapping optional fields like commission and Profit/Loss improves import quality. You can also map multiple columns to list fields such as tags, images, setups, and mistakes.',
  'csv.mapper.missing-fields': 'Missing required fields for {assetType}:',
  'csv.mapper.summary.title': 'Summary:',
  'csv.mapper.summary.of': 'of',
  'csv.mapper.summary.columns-mapped': 'columns mapped',
  'csv.mapper.summary.all-mapped': 'All required fields mapped',
  'csv.mapper.available-fields.title': 'Available Trade Fields',
  'csv.mapper.available-fields.desc':
    'Organized by category with descriptions for asset-specific fields',

  'csv.template-import.label.share-code': 'Share Code',
  'csv.template-import.placeholder.share-code': 'JTT-v2-...',

  'csv.template-import.button.import': 'Import Template',

  'csv.template-import.error.import-failed': "Couldn't import the template.",

  'csv.export-template.label.share-code': 'Share Code',

  'csv.export-template.button.copied': 'Copied!',
  'csv.export-template.button.copy': 'Copy to Clipboard',

  'csv.mapper.field.symbol': 'Symbol',
  'csv.mapper.field.direction': 'Direction (Long/Short, Call/Put)',
  'csv.mapper.field.entry-time': 'Entry Time',
  'csv.mapper.field.exit-time': 'Exit Time',
  'csv.mapper.field.entry-date': 'Entry Date',
  'csv.mapper.field.exit-date': 'Exit Date',
  'csv.mapper.field.entry-price': 'Entry Price',
  'csv.mapper.field.exit-price': 'Exit Price',
  'csv.mapper.field.quantity': 'Quantity',
  'csv.mapper.field.notes': 'Notes',
  'csv.mapper.field.order-id': 'Order ID',
  'csv.mapper.field.account-id': 'Account ID',

  'csv.mapper.help.options-required': 'Required for options trades',
  'csv.mapper.help.option-type-required': 'Required for options (call or put)',
  'csv.mapper.help.contract-size':
    'Multiplier for options (usually 100), futures, or forex (units per lot, usually 100,000)',
  'csv.mapper.help.order-id': 'Used to aggregate partial fills',
  'csv.mapper.help.asset-types': 'stock, options, futures, forex, crypto',
  'csv.mapper.help.status': 'Trade status: OPEN or CLOSED',
  'csv.mapper.help.entry-date':
    'Date column when the time of day is in a separate column; map that column as Entry Time',
  'csv.mapper.help.exit-date':
    'Exit date when it is separate from Exit Time; leave it unmapped to use Entry Date',

  'csv.mapper.category.required': 'Required Fields',
  'csv.mapper.category.optional-core': 'Optional Core Fields',
  'csv.mapper.category.identifiers': 'Identifiers',
  'csv.mapper.category.other': 'Other',
  'csv.mapper.category.options': 'Options Fields',
  'csv.mapper.category.futures': 'Futures Fields',

  
  
  

  'csv.broker.remove-favorite-aria': 'Remove from favorites',
  'csv.broker.set-favorite-aria': 'Set as favorite',

  

  'csv.account-selector.favorite.remove': 'Remove from favorites',
  'csv.account-selector.favorite.set': 'Set as favorite',

  
  
  

  'csv.results.failed-to-import-prefix': 'Failed to import ',
  'csv.results.failed-to-import-suffix': ' rows (see details below)',
  'csv.results.pending-local-writes':
    '{count} trade note write(s) are still pending. Journalit will reconcile completed writes and leave unfinished projections available for restore.',
  'csv.results.pending-title': 'Import still syncing',

  
  
  

  
  
  

  
  
  
  'image.uploader.paste-title': 'Paste media from clipboard (Ctrl+V)',
  'image.uploader.pasting': 'Pasting...',
  'image.uploader.paste': 'Paste',
  'image.uploader.drop-or': 'Drop an image or',
  'image.uploader.drop-release': 'Drop image here',
  'image.uploader.upload': 'Upload',
  'image.uploader.paste-link': 'Paste an image or chart link',
  'image.uploader.url-placeholder': 'Paste media URL or file path...',
  'image.uploader.url-input-aria': 'Media URL input',
  'image.uploader.file-upload-aria': 'Upload from file',
  'image.uploader.paste-clipboard-aria': 'Paste from clipboard',
  'image.uploader.error-invalid-url':
    'Invalid media URL or file path. Please enter a supported image/video URL, vault media path, or Excalidraw link.',
  'image.uploader.error-save-failed':
    'Could not save {name}. Please try again.',
  'image.uploader.error-unsupported-file':
    '{name} is not a supported image or video file.',
  'image.uploader.error-add-failed':
    'Could not add the media to this note. Please try again.',

  
  
  
  'image.viewer.alt-default': 'Image',
  'image.viewer.description-default': 'Media Preview',

  'image.viewer.title-fullscreen': 'Click to view fullscreen',

  'image.viewer.delete-button': 'Delete Media',
  'image.viewer.nav-prev': 'Previous image',
  'image.viewer.nav-next': 'Next image',
  'image.viewer.zoom-in-hint': 'Pinch or click to zoom in',
  'image.viewer.zoom-out-hint': '{scale}x (pinch or click to zoom out)',

  'image.youtube.unavailable-title': 'YouTube video',
  'image.youtube.unavailable-description': 'Private or unavailable',
  'image.youtube.open': 'Open on YouTube',

  'image.viewer.close-aria': 'Close fullscreen',
  'image.viewer.copy-image': 'Copy image',

  'image.viewer.copied': 'Copied',
  'image.viewer.copy-failed': "Couldn't copy the image.",
  'image.viewer.copy-unsupported':
    'Image clipboard copy is not supported in this environment',

  
  
  
  'media.viewer.video-controls': 'Video controls',
  'media.viewer.play-video': 'Play video',
  'media.viewer.pause-video': 'Pause video',
  'media.viewer.mute-video': 'Mute video',
  'media.viewer.unmute-video': 'Unmute video',
  'media.viewer.volume': 'Volume',
  'media.viewer.back-5': 'Back 5 seconds',
  'media.viewer.forward-5': 'Forward 5 seconds',
  'media.viewer.timeline': 'Video timeline',

  
  
  
  'image.carousel.no-images': 'No images to display',
  'image.carousel.prev': 'Previous image',
  'image.carousel.next': 'Next image',
  'image.carousel.image-alt': '{prefix} {index}',
  'image.carousel.thumbnail-alt': 'Thumbnail {index}',

  
  
  
  'paste.notice.image-pasted': 'Image pasted successfully',
  'paste.notice.images-pasted': '{count} images pasted successfully',
  'paste.error.clipboard-not-supported': 'Clipboard API not supported',
  'paste.error.clipboard-empty': 'Nothing found in clipboard to paste',
  'paste.error.file-size-exceeds': 'File size {size}MB exceeds limit',
  'paste.error.no-images-found':
    'No images found in clipboard. Try copying an image first.',
  'paste.error.permission-denied': 'Permission denied',

  
  
  

  'datepicker.button.clear': 'Clear',
  'datepicker.button.today': 'Today',
  'datepicker.button.now': 'Now',
  'datepicker.aria.hour': 'Hour',
  'datepicker.aria.minute': 'Minute',
  'datepicker.aria.second': 'Second',
  'datepicker.aria.previous-month': 'Previous month',
  'datepicker.aria.next-month': 'Next month',
  'datepicker.placeholder.day': 'DD',
  'datepicker.placeholder.month': 'MM',
  'datepicker.placeholder.year': 'YY',
  'datepicker.placeholder.hour': 'HH',
  'datepicker.placeholder.minute': 'MM',
  'datepicker.placeholder.second': 'SS',

  
  
  
  'common.loading': 'Loading...',
  'common.error': 'Error',
  'common.section-error': 'This section ran into an error.',
  'common.retry': 'Retry',

  'common.warning': 'Warning',
  'common.info': 'Info',
  'common.yes': 'Yes',
  'common.no': 'No',

  'common.select-option': 'Select an option',

  'common.none': 'None',
  'common.other': 'Other',
  'common.breakdown': 'Breakdown',
  'common.na': 'N/A',
  'common.unknown': 'Unknown',
  'common.unknown-error': 'Unknown error',
  'common.all': 'All',
  'common.select-all': 'Select All',
  'common.n-types': '{count} Types',
  'common.select-item': 'Select {item}',
  'common.header': 'Header',

  'common.days': 'Days',
  'common.week': 'Week',
  'common.weeks': 'Weeks',
  'common.month': 'Month',
  'common.months': 'Months',
  'common.year': 'Year',
  'common.years': 'Years',
  'common.quarter': 'Quarter',
  'common.quarters': 'Quarters',

  'common.best': 'Best',
  'common.worst': 'Worst',

  'common.trade': 'Trade',
  'common.trades': 'Trades',

  'common.enabled': 'enabled',
  'common.disabled': 'disabled',

  
  'common.color.gray': 'Gray',
  'common.color.red': 'Red',
  'common.color.orange': 'Orange',
  'common.color.yellow': 'Yellow',
  'common.color.label': 'Color',
  'common.color.default': 'Default',

  
  'common.day.monday': 'Monday',
  'common.day.tuesday': 'Tuesday',
  'common.day.wednesday': 'Wednesday',
  'common.day.thursday': 'Thursday',
  'common.day.friday': 'Friday',
  'common.day.saturday': 'Saturday',
  'common.day.sunday': 'Sunday',
  'common.day.all-week': 'All Week',

  
  'common.month.january': 'January',
  'common.month.february': 'February',
  'common.month.march': 'March',
  'common.month.april': 'April',
  'common.month.may': 'May',
  'common.month.june': 'June',
  'common.month.july': 'July',
  'common.month.august': 'August',
  'common.month.september': 'September',
  'common.month.october': 'October',
  'common.month.november': 'November',
  'common.month.december': 'December',

  
  'common.score.poor': 'Poor',
  'common.score.below-average': 'Below Average',
  'common.score.average': 'Average',
  'common.score.strong': 'Strong',
  'common.score.excellent': 'Excellent',

  
  
  
  'chart.tooltip.pnl': 'P&L',
  'chart.tooltip.peak-equity': 'Peak realized P&L',
  'chart.tooltip.episode-start': 'Episode Start',
  'chart.tooltip.underwater-days': 'Time Underwater',
  'chart.tooltip.underwater-trades': 'Trades Underwater',

  'chart.tooltip.drawdown-amount': 'Amount',
  'chart.tooltip.drawdown-percent': 'Drawdown % of {basis}',
  'chart.tooltip.percent-basis': 'Percent Basis',
  'chart.tooltip.trade-pnl': 'Trade P&L',

  'chart.tooltip.accounts-list': '{accounts}',
  'chart.tooltip.more-accounts': '+{count} more',
  'chart.loading': 'Loading chart...',

  
  'chart.label.pnl': 'P&L',
  'chart.legend.entry': 'Entry',
  'chart.legend.exit': 'Exit',
  'chart.legend.trade': 'Trade',

  
  
  
  
  'calendar.day.mon': 'Mon',
  'calendar.day.tue': 'Tue',
  'calendar.day.wed': 'Wed',
  'calendar.day.thu': 'Thu',
  'calendar.day.fri': 'Fri',
  'calendar.day.sat': 'Sat',
  'calendar.day.sun': 'Sun',

  
  'calendar.month.jan': 'Jan',
  'calendar.month.feb': 'Feb',
  'calendar.month.mar': 'Mar',
  'calendar.month.apr': 'Apr',
  'calendar.month.may': 'May',
  'calendar.month.jun': 'Jun',
  'calendar.month.jul': 'Jul',
  'calendar.month.aug': 'Aug',
  'calendar.month.sep': 'Sep',
  'calendar.month.oct': 'Oct',
  'calendar.month.nov': 'Nov',
  'calendar.month.dec': 'Dec',

  
  'calendar.legend.less': 'Less',
  'calendar.legend.more': 'More',

  
  
  

  
  
  
  'settings.ftp.title': 'FTP credentials',
  'settings.ftp.title-metatrader': 'FTP credentials for MetaTrader',
  'settings.ftp.loading': 'Loading FTP credentials...',
  'settings.ftp.info-message':
    "Use these credentials to configure MetaTrader's FTP publishing settings:",
  'settings.ftp.label.server': 'FTP server:',
  'settings.ftp.label.login': 'FTP login:',
  'settings.ftp.label.password': 'FTP password:',
  'settings.ftp.aria.copy-server': 'Copy FTP server',
  'settings.ftp.aria.copy-login': 'Copy FTP login',
  'settings.ftp.aria.copy-password': 'Copy password',
  'settings.ftp.aria.password-unavailable':
    'Password not available for copying',
  'settings.ftp.aria.password-hidden': 'Password hidden',
  'settings.ftp.aria.hide-password': 'Hide password',
  'settings.ftp.aria.show-password': 'Show password',
  'settings.ftp.notice.password-masked':
    'Password is stored but not available for viewing/copying. Reset password to get a new one.',
  'settings.ftp.notice.password-save':
    'Save this password securely. It cannot be retrieved later.',
  'settings.ftp.button.reset': 'Reset FTP password',
  'settings.ftp.button.resetting': 'Resetting password...',
  'settings.ftp.reset-hint':
    'Click this button to generate a new FTP password.',
  'settings.ftp.instructions.title': 'MetaTrader 4 setup instructions:',
  'settings.ftp.instructions.step1': 'Open MetaTrader\u00A04 (MT4)',
  'settings.ftp.instructions.step2': 'Click on the "Tools" menu at the top',
  'settings.ftp.instructions.step3': 'Select "Options"',
  'settings.ftp.instructions.step4':
    'Navigate to the "FTP" tab and enter the FTP Server, Login, and Password shown above',
  'settings.ftp.instructions.step5': 'Enable "Passive mode"',
  'settings.ftp.instructions.step6':
    'Enable automatic publishing of reports via FTP and set the refresh interval to 60\u00A0minutes',
  'settings.ftp.no-credentials':
    'No FTP credentials found. Click "Create FTP Credentials" in the section above to generate them.',
  'settings.ftp.error.reset-failed': 'Failed to reset password',

  
  
  

  'settings.auth.sign-in-up': 'Sign in / Sign up',
  'settings.auth.sign-out': 'Sign out',

  

  'settings.auth.your-plan': 'Your plan',
  'settings.auth.status-signed-in': 'Signed in',
  'settings.auth.not-signed-in': 'Not signed in',
  'settings.auth.signed-out-desc':
    'Sign in to use Trade Sync, Trade Import, the Economic Calendar, and MCP.',
  'settings.auth.plan-includes-pro': 'Included in Pro',
  'settings.auth.plan-includes-free': 'Included in Free',
  'settings.auth.first-trade-import':
    '{tradeImport} · First import free, then Pro',
  'settings.auth.plan-includes-enterprise': 'Included in Enterprise',

  'settings.auth.manage-subscription': 'Manage subscription',
  'payment-recovery.grace':
    'Payment failed. Pro stays active until {date}. Update your payment method to keep Pro.',
  'payment-recovery.no-access':
    'Payment failed. Update your card to get Pro back.',
  'payment-recovery.paused':
    'Your subscription is paused because the payment did not go through. Update your payment method to resume Pro.',
  'payment-recovery.action': 'Update payment method',
  'payment-recovery.home-notice': 'Payment failed. Pro ends {date}.',
  'payment-recovery.home-notice-action': 'Fix payment',

  
  
  

  'settings.tab.journal-setup': 'Journal setup',
  'settings.page.reviews.title': 'Reviews',
  'settings.page.reviews.desc':
    'Layouts, recurring goals, checklists, and when reviews are created.',
  'settings.page.trade-sync.desc':
    'Open broker sync providers, FTP credentials, account management, diagnostics, and sync notification preferences.',
  'settings.page.advanced.desc':
    'Journal folder, image path maintenance, settings backup, import, export, and reset.',
  'settings.page.mcp-access.desc':
    'Connect AI apps such as Claude, ChatGPT and Claude Code to this vault through MCP, choose what needs your approval, and review AI agent activity.',

  
  
  
  
  
  
  

  
  'settings.reviews.template-builder': 'Review layouts',
  'settings.reviews.template-builder-desc':
    'Create, edit, and manage your layouts visually. The Builder View allows you to drag-and-drop sections, configure options, and preview your layouts in real-time.',
  'settings.reviews.open-builder': 'Open layout builder',
  'settings.reviews.open-location': 'Open review notes in',
  'settings.reviews.open-location-desc':
    'A pane on the right keeps your current view visible next to the review.',
  'settings.reviews.open-location.tab': 'New tab',
  'settings.reviews.open-location.right-pane': 'Pane on the right',
  'settings.general.review-links-new-tab': 'Review links open in a new tab',
  'settings.general.review-links-new-tab-desc':
    'When off, links replace the current tab.',

  
  'settings.reviews.recurring-goals': 'Recurring goals',
  'settings.reviews.recurring-goals-desc':
    'Define goals that automatically appear on every new review. These are copied when the review is created, and can be edited per-review.',
  'settings.reviews.daily-goals': 'Daily goals',
  'settings.reviews.daily-goal-placeholder': 'Add a recurring daily goal...',
  'settings.reviews.weekly-goals': 'Weekly goals',
  'settings.reviews.weekly-goal-placeholder': 'Add a recurring weekly goal...',

  
  'settings.reviews.checklist': 'DRC checklist',
  'settings.reviews.checklist-desc':
    'Define checklist items that automatically appear on every new Daily Report Card. These are copied to each DRC when created, and can be edited per-day.',
  'settings.reviews.checklist-placeholder': 'Add a checklist item...',
  'settings.reviews.weekly-checklist': 'Weekly checklist',
  'settings.reviews.weekly-checklist-desc':
    'Define checklist items that automatically appear on every new Weekly Review. These are copied to each weekly review when created, and can be edited per-week.',
  'settings.reviews.weekly-checklist-placeholder':
    'Add a weekly checklist item...',

  
  'settings.reviews.auto-create': 'Create reviews automatically',
  'settings.reviews.global-auto-create': 'After the first trade of a period',
  'settings.reviews.global-auto-create-desc':
    'Automatically create reviews when the first trade of the corresponding period is recorded. This setting applies to daily, weekly, monthly, quarterly, and yearly reviews.',
  'settings.reviews.auto-create-drc-nav-desc':
    "Automatically create a new Daily Report Card when navigating to a day that doesn't have one",
  'settings.reviews.auto-create-weekly-nav-desc':
    "Automatically create a new Weekly Review when navigating to a week that doesn't have one",
  'settings.reviews.auto-create-monthly-nav-desc':
    "Automatically create a new Monthly Review when navigating to a month that doesn't have one",
  'settings.reviews.auto-create-quarterly-nav-desc':
    "Automatically create a new Quarterly Review when navigating to a quarter that doesn't have one",
  'settings.reviews.auto-create-yearly-nav-desc':
    "Automatically create a new Yearly Review when navigating to a year that doesn't have one",

  

  'settings.reviews.notice.builder-not-found':
    'Layout Builder command not found',

  
  
  
  'library.type.drc': 'DRC',
  'library.type.weekly': 'Weekly',
  'library.type.monthly': 'Monthly',
  'library.type.quarterly': 'Quarterly',
  'library.type.yearly': 'Yearly',
  'library.type.trade': 'Trade',
  'library.error.invalid-share-code': 'Invalid share code',
  'library.notice.import-success': 'Layout "{name}" imported successfully!',
  'library.error.import-failed': 'Failed to import layout',
  'library.notice.select-template': 'Select a layout to export.',
  'library.notice.template-not-found': 'Layout not found',
  'library.notice.code-generated': 'Share code generated!',
  'library.error.export-failed': 'Failed to export layout',
  'library.error.export-too-large':
    'This layout is too large to export as a share code.',
  'library.notice.copied': 'Share code copied to clipboard!',
  'library.error.copy-failed': "Couldn't copy to the clipboard.",
  'library.title.import': 'Import layout',
  'library.desc.import':
    'Paste a JRT share code to import a layout from another user.',
  'library.label.share-code': 'Share code',
  'library.placeholder.import-code': 'Paste JRT-... share code here',
  'library.button.validating': 'Validating...',
  'library.button.validate': 'Validate',
  'library.button.import': 'Import layout',
  'library.preview.valid': 'Valid layout',
  'library.preview.invalid': 'Invalid share code',
  'library.title.export': 'Export layout',
  'library.desc.export':
    'Select a layout to generate a share code that others can import.',
  'library.empty.title': 'No custom layouts to export.',
  'library.empty.hint':
    'Create a custom layout in the review or trade layouts tabs first, then come back here to share it.',
  'library.label.select-template': 'Select layout',
  'library.option.select-template': '-- Select a layout --',
  'library.button.generate-code': 'Generate share code',
  'library.button.copy-code': 'Copy to clipboard',

  
  
  

  
  
  

  
  
  
  'shared.empty-state.message': 'No data available',

  
  
  

  
  
  

  
  
  
  'account.settings.modal.title': 'Account dashboard settings',
  'account.settings.notice.name-empty': 'Account type name cannot be empty',
  'account.settings.notice.type-exists': 'Account type "{name}" already exists',
  'account.settings.notice.reserved-name':
    '"{name}" is a reserved account type name',
  'account.settings.notice.type-added':
    'Account type "{name}" added successfully',
  'account.settings.notice.add-error': "Couldn't add the account type.",
  'account.settings.notice.cannot-delete-archived':
    'Cannot delete the "Archived" account type - it is reserved for archiving accounts',
  'account.settings.notice.analyze-error':
    "Couldn't check which accounts use this account type.",
  'account.settings.notice.cannot-delete-has-accounts':
    'Cannot delete "{name}" - it has {count} associated accounts. Migration feature coming soon.',
  'account.settings.notice.saved':
    'Account dashboard settings saved successfully',
  'account.settings.notice.save-error': "Couldn't save the settings.",
  'account.settings.notice.migration-target-required':
    'Select a target account type for the reassignment.',
  'account.settings.notice.migration-failed': "Couldn't move the accounts.",
  'account.settings.notice.type-deleted':
    'Account type "{name}" deleted successfully',
  'account.settings.notice.type-deleted-with-cleanup':
    'Account type "{name}" deleted successfully (cleaned up: {actions})',
  'account.settings.notice.migration-error': "Couldn't move the accounts.",
  'account.settings.notice.delete-error': "Couldn't delete the account type.",
  'account.settings.notice.migration-no-targets':
    'Cannot migrate accounts - no other account types available. Create a new account type first.',
  'account.settings.notice.type-deleted-migrated':
    'Account type "{name}" deleted successfully. {count} accounts {action}',
  'account.settings.operation.type-deletion': 'Account type deletion',
  'account.settings.migration.error.target-required':
    'Target type required for reassignment',
  'account.settings.migration.error.invalid-option': 'Invalid migration option',
  'account.settings.unnamed-account': 'Unnamed Account',

  'account.settings.migration.title': 'Migrate accounts before deletion',
  'account.settings.migration.warning':
    'You\'re about to delete "{name}" which has {count} associated accounts.',
  'account.settings.migration.instruction':
    'These accounts must be handled before the account type can be deleted:',
  'account.settings.migration.more-accounts': '... and {count} more',
  'account.settings.migration.choose-option':
    'Choose how to handle these accounts:',
  'account.settings.migration.option.reassign.title':
    'Reassign to different type',
  'account.settings.migration.option.reassign.desc':
    'Move all accounts to another account type',
  'account.settings.migration.target-type.label': 'Target account type:',
  'account.settings.migration.option.archive.title': 'Archive accounts',
  'account.settings.migration.option.archive.desc':
    'Move all accounts to "archived" status',
  'account.settings.migration.option.delete.title': 'Mark for deletion',
  'account.settings.migration.option.delete.desc':
    'Mark all accounts as deleted',
  'account.settings.migration.button.migrate': 'Migrate & delete type',
  'account.settings.migration.button.migrating': 'Migrating...',
  'account.settings.migration.action.reassigned': 'reassigned to "{target}"',
  'account.settings.migration.action.archived': 'moved to archived status',
  'account.settings.migration.action.deleted': 'marked for deletion',

  'account.settings.delete.title': 'Delete account type',
  'account.settings.delete.confirm-question':
    'Are you sure you want to delete the account type "{name}"?',
  'account.settings.delete.impact-analysis': 'Impact analysis:',
  'account.settings.delete.affected-accounts':
    '⚠️ {count} account(s) affected:',
  'account.settings.delete.migration-notice':
    'Note: These accounts will need to be reassigned to a different account type before deletion can proceed.',
  'account.settings.delete.no-affected':
    '✅ No accounts are using this account type',
  'account.settings.delete.cleanup-title': 'Settings that will be cleaned up:',
  'account.settings.delete.cleanup.excluded':
    '✓ Removed from excluded account types',
  'account.settings.delete.cleanup.order': '✓ Removed from display order',
  'account.settings.delete.cleanup.withdrawals':
    '✓ Removed from withdrawal settings',
  'account.settings.delete.cleanup.none': 'No settings cleanup needed',
  'account.settings.delete.button.setup-migration': 'Set up migration',
  'account.settings.delete.button.delete': 'Delete account type',
  'account.settings.delete.button.deleting': 'Deleting...',

  'account.settings.section.available-types.title': 'Available account types',
  'account.settings.section.available-types.desc':
    'Current account types in your system.',
  'account.settings.section.available-types.placeholder':
    'Enter account type name...',
  'account.settings.section.available-types.add-aria': 'Add new account type',
  'account.settings.section.available-types.delete-aria': 'Delete {name}',
  'account.settings.section.available-types.empty':
    'No custom account types defined.',
  'account.settings.section.challenge-stages.title': 'Challenge stages',
  'account.settings.section.challenge-stages.desc':
    'Account type applied when a challenge reaches this stage.',
  'account.settings.section.challenge-stages.no-change': 'No change',
  'account.settings.section.challenge-stages.aria': 'Account type for {stage}',
  'account.settings.section.inclusion.title': 'Dashboard account types',
  'account.settings.section.inclusion.desc':
    'Choose which account types appear in dashboard stats, whether withdrawals count, and their display order.',
  'account.settings.section.inclusion.include-dashboard': 'In dashboard stats',
  'account.settings.section.inclusion.include-withdrawals': 'Withdrawals',
  'account.settings.section.inclusion.empty':
    'No account types available to configure.',

  'account.settings.section.order.move-up': 'Move up',
  'account.settings.section.order.move-down': 'Move down',
  'account.settings.button.save': 'Save settings',
  'account.settings.button.saving': 'Saving...',

  
  
  

  
  
  

  
  
  

  
  
  

  

  
  
  
  'backend.title': 'Trade Sync',
  'backend.description':
    'Set up Trade Sync for supported brokers to keep your vault up to date automatically.',

  

  'trade-sync.gate.pro.description':
    'Trade Sync is a Pro feature. Upgrade to continue.',
  'trade-sync.quick.started': 'Synchronizing enabled trade sources…',
  'trade-sync.quick.running': 'Syncing…',
  'trade-sync.quick.offline':
    'Trade sync requires an internet connection. Try again when you are online.',
  'trade-sync.quick.no-sources':
    'No enabled trade sync sources were found. Configure Trade Sync in Settings.',
  'trade-sync.quick.not-ready':
    'No enabled trade sync sources are ready right now. Wait for active syncs or check Trade Sync settings.',
  'trade-sync.quick.mapping-required':
    'Imported or updated {imported} trades. Finish account mapping for {providers} in Settings → Trade Sync, then try again.',
  'trade-sync.quick.complete':
    'Trade sync complete: {sources} sources synchronized and {imported} trades imported or updated.',
  'trade-sync.quick.partial':
    'Trade sync finished with issues: {completed} of {total} sources completed and {imported} trades imported or updated.',
  'trade-sync.quick.failed':
    'Trade sync could not complete for {sources} sources. Check your Trade Sync settings and try again.',

  'trade-sync.gate.feature-unavailable.title': 'Feature unavailable',
  'trade-sync.gate.feature-unavailable.description':
    'This sync feature is not enabled for your Pro account. Refresh your status or contact support if this persists.',
  'trade-sync.trial.title': 'Automate your trading journal',
  'trade-sync.trial.description':
    'Save up to 7 hours a week with Journalit Pro.',
  'trade-sync.trial.cta': 'Start your 14-day free trial',
  'trade-sync.trial.existing-subscriber': 'Already subscribed? Sign in',
  'trade-sync.trial.eligibility':
    'Free trial available to new subscribers only.',

  

  'premium.gate.cta.continue-pro': 'Continue to PRO',

  'premium.gate.cta.refresh': 'Refresh status',

  'premium.gate.offline':
    'You appear to be offline. Activation requires internet.',
  'premium.gate.not-pro-yet':
    'You are signed in, but your account is not PRO yet. Upgrade and then refresh.',

  

  'backend.status.connected': 'Connected',
  'backend.status.disconnected': 'Disconnected',
  'backend.status.checking': 'Checking...',

  
  'backend.register.title': 'Register Vault',
  'backend.register.description':
    'Register this vault with the backend server for sync',
  'backend.register.button': 'Register Vault',
  'backend.register.registering': 'Registering...',

  
  'backend.ftp.title': 'FTP Credentials',
  'backend.ftp.description':
    'Create FTP credentials to upload MetaTrader reports. A unique username will be generated automatically.',
  'backend.ftp.create-button': 'Create FTP Credentials',
  'backend.ftp.creating': 'Creating...',

  

  'backend.sync.auto-sync': 'Enable Auto-Sync',
  'backend.sync.auto-sync-desc':
    'Automatically sync trades from the backend server',
  'backend.sync.auto-sync-info': 'Auto-sync checks for new trades every hour',
  'backend.sync.auto-sync-aria': 'Enable auto-sync',

  'backend.sync.syncing': 'Syncing...',

  'backend.sync.last-result': 'Last Sync Result',
  'backend.sync.synced-trades': 'Synced {trades} trades ({files} new files)',
  'backend.sync.no-new-trades': 'No new trades to sync',
  'backend.sync.status': 'Sync Status',
  'backend.sync.last-sync': 'Last sync',
  'backend.sync.total-syncs': 'Total syncs',
  'backend.sync.never': 'Never',
  'backend.sync.invalid-date': 'Invalid date',

  
  'backend.notice.vault-registered': 'Vault registered with trading server',
  'backend.notice.sync-cancelled': '⏹️ Sync cancelled',
  'backend.notice.sync-in-progress': 'Sync already in progress',
  'backend.notice.account-info-failed':
    "Couldn't load your account information.",
  'backend.notice.sync-batch-progress':
    '⏳ Syncing batch: {count} trades ({progress}% complete, {remaining} remaining)',
  'backend.notice.all-trades-synced': 'All {count} trades are already synced',
  'backend.notice.account-created': 'Created account: {name}',
  'backend.notice.batch-complete':
    '⏳ Batch complete: {processed}/{total} trades ({progress}%). Continuing...',
  'backend.notice.sync-complete':
    'Sync complete: {total} trades processed ({newFiles} new, {updated} updated) across {accounts} account(s)',
  'backend.notice.sync-complete-no-trades':
    'Sync complete - no new trades found',
  'backend.notice.sync-failed': "Couldn't sync.",

  

  'backend.accounts.linked': 'Linked MT Accounts',
  'backend.accounts.linked-desc':
    'MetaTrader accounts detected from synced reports',
  'backend.accounts.server-disconnected':
    'Server is disconnected. Please check connection status.',
  'backend.accounts.loading': 'Loading accounts...',
  'backend.accounts.no-accounts': 'No accounts found.',
  'backend.accounts.sync-to-detect': 'Sync some trades to detect accounts.',
  'backend.accounts.connect-to-see':
    'Connect to the server and sync trades to see accounts.',
  'backend.accounts.account-id': 'Account ID',
  'backend.accounts.broker': 'Broker',
  'backend.accounts.first-seen': 'First seen',
  'backend.accounts.last-seen': 'Last seen',
  'backend.accounts.refresh': 'Refresh Accounts',
  'backend.accounts.unlink-title': 'Unlink MetaTrader account',
  'backend.accounts.unlink': 'Unlink',
  'backend.accounts.unlink-confirm':
    'Unlink MetaTrader account {accountId}? It will be hidden from Trade Sync and future imports will be skipped until you relink it.',
  'backend.accounts.unlink-success': 'MetaTrader account unlinked',
  'backend.accounts.relink': 'Relink',
  'backend.accounts.relink-success': 'MetaTrader account relinked',
  'backend.accounts.ignored.title': 'Unlinked accounts',
  'backend.accounts.ignored.empty': 'No unlinked accounts.',
  'backend.accounts.ignored-at': 'Unlinked',

  

  
  'backend.cards.connection.title': 'Connection',
  'backend.cards.connection.refresh': 'Refresh',
  'backend.cards.sync.title': 'Sync Status',
  'backend.cards.sync.last-sync': 'Last sync',
  'backend.cards.sync.total': 'Total syncs',
  'backend.cards.sync.button': 'Sync Now',
  'backend.cards.sync.cancel': 'Cancel sync',
  'backend.cards.accounts.title': 'Accounts',
  'backend.cards.accounts.linked': 'Linked accounts',
  'backend.cards.accounts.manage': 'Manage',

  
  'backend.section.setup.title': 'Setup & Configuration',
  'backend.section.sync.title': 'Sync Settings',
  'backend.section.accounts.title': 'Account Management',

  

  
  'backend.sync.just-now': 'Just now',
  'backend.sync.minutes-ago': '{count} min ago',
  'backend.sync.hours-ago': '{count} hr ago',
  'backend.sync.days-ago': '{count} days ago',

  
  
  

  'csv.button.export-template': 'Export Template',
  'csv.button.delete-template': 'Delete Template',

  'csv.button.import-another': 'Import Another File',
  'csv.results.history-ready': 'Your trading history is ready',
  'csv.results.completed-with-issues': 'Import completed with issues',
  'csv.results.failed': 'Import Failed',
  'csv.results.success.one':
    'Successfully imported {count} trade to Account: {account}',
  'csv.results.success.few':
    'Successfully imported {count} trades to Account: {account}',
  'csv.results.success.many':
    'Successfully imported {count} trades to Account: {account}',
  'csv.results.success.other':
    'Successfully imported {count} trades to Account: {account}',
  'csv.results.skipped.one':
    'Skipped {count} duplicate trade (already in vault)',
  'csv.results.skipped.few':
    'Skipped {count} duplicate trades (already in vault)',
  'csv.results.skipped.many':
    'Skipped {count} duplicate trades (already in vault)',
  'csv.results.skipped.other':
    'Skipped {count} duplicate trades (already in vault)',

  'csv.results.broker': 'Broker: {broker}',

  'csv.results.errors-title': 'Errors',
  'csv.results.discord-note':
    'Optional: If you need help, click Copy report and paste it in Discord.',

  

  'csv.errors.copy-report': 'Copy report',

  'csv.errors.copied': 'Copied',
  'csv.errors.rows': 'Rows: {rows}',

  'csv.errors.raw-errors-limit': 'Showing first {shown} of {total} errors',

  

  'csv.report.top-issues': 'Top issues:',

  

  

  

  

  

  
  'csv.date-format.auto-detect':
    'Auto-detect (recommended for ISO/standard formats)',
  'csv.date-format.us-date': 'US Date: 12/25/2024 (Schwab, Fidelity, E*TRADE)',
  'csv.date-format.us-datetime': 'US DateTime: 12/25/2024 14:30:00 (Webull)',
  'csv.date-format.us-short': 'US Short: 1/5/2024 (TradeZero)',
  'csv.date-format.us-short-datetime': 'US Short DateTime: 1/5/2024 14:30:00',
  'csv.date-format.iso-datetime':
    'ISO DateTime: 2024-12-25 14:30:00 (Tradovate)',
  'csv.date-format.iso-date': 'ISO Date: 2024-12-25 (Interactive Brokers)',
  'csv.date-format.eu-date': 'EU Date: 25/12/2024 (day/month/year)',
  'csv.date-format.eu-datetime': 'EU DateTime: 25/12/2024 14:30:00',
  'csv.date-format.eu-dash': 'EU Dash: 25-12-2024',
  'csv.date-format.eu-dash-datetime': 'EU Dash DateTime: 25-12-2024 14:30:00',

  
  
  
  'upgrade.title': 'Upgrade to Pro',
  'upgrade.plan-message': 'Unlock every Pro feature in Journalit.',
  'upgrade.feature-message':
    '{featureName} is a Pro feature. Upgrade to unlock advanced automation and features.',
  'upgrade.benefits-title': 'Pro Features Include:',
  'upgrade.prop-profiles.message-firms':
    'Journalit keeps the rules for {count} prop firms ready to prefill into your challenge.',
  'upgrade.prop-profiles.message-firm':
    'Journalit has the rules for every {firm} challenge ready to prefill.',
  'upgrade.prop-profiles.message':
    'Journalit keeps prop-firm rules ready to prefill into your challenge.',
  'upgrade.prop-profiles.message-updates':
    "Link your challenge to its firm's published rules and Journalit tells you when the firm changes them.",
  'upgrade.prop-profiles.message-updates-firm':
    "Link your challenge to {firm}'s published rules and Journalit tells you when {firm} changes them.",
  'upgrade.prop-profiles.benefits-title': 'What Pro fills in for you:',
  'upgrade.benefit.prop.rules':
    "Drawdown and daily loss limits, straight from your firm's rules",
  'upgrade.benefit.prop.payout': 'Payout thresholds and eligibility conditions',
  'upgrade.benefit.prop.phases':
    'Phase targets and progression for the challenge you pick',
  'upgrade.benefit.prop.updates': 'Rule updates when your firm changes them',
  'upgrade.trial-notice':
    'Get a 2-week free trial to import all your historical trades and try all Pro features risk-free.',

  
  
  

  
  
  
  'settings.account-linking.title': 'Change Account Linking',
  'settings.account-linking.description':
    'Move all trades from one MT account to a different Obsidian account',
  'settings.account-linking.source.title': 'Source MT Account',
  'settings.account-linking.source.description':
    'Select the MT account whose trades you want to move',
  'settings.account-linking.source.placeholder': 'Select source account...',
  'settings.account-linking.target.title': 'Target Obsidian Account',
  'settings.account-linking.target.description':
    'Select the Obsidian account to link the trades to',
  'settings.account-linking.target.placeholder': 'Select target account...',
  'settings.account-linking.button.processing': 'Processing...',
  'settings.account-linking.button.relink': 'Relink Account',
  'settings.account-linking.warning':
    'This will update all synced trades from the source account to be linked to the target account. This operation cannot be undone.',
  'settings.account-linking.success.relinked':
    'Successfully relinked {count} trades from {source} to {target}',
  'settings.account-linking.error.select-both':
    'Select both a source and a target account.',
  'settings.account-linking.error.source-not-found': 'Source account not found',
  'settings.account-linking.error.target-not-found': 'Target account not found',
  'settings.account-linking.error.already-linked':
    'This MT account is already linked to the selected Obsidian account',
  'settings.account-linking.error.service-manager':
    'Service manager not available',
  'settings.account-linking.error.backend-service':
    'Backend service not available',
  'settings.account-linking.error.relink-failed':
    "Couldn't relink the account.",

  
  
  
  'account.type.demo': 'Demo',
  'account.type.evaluation': 'Evaluation',
  'account.type.funded': 'Funded',
  'account.type.archived': 'Archived',

  
  
  
  'account-page.error.title': 'Error Loading Account',
  'account-page.error.not-found':
    'Could not find account data for "{accountName}"',
  'account-page.error.not-found-sub':
    'Please check if the account exists or try refreshing the page.',
  'account-page.guide.empty.intro.title': 'This page is one account in detail',
  'account-page.guide.empty.intro.description':
    'Use the Account Page to manage one account, record account events, and open its filtered Trade Log when you want to review trades.',
  'account-page.guide.empty.edit-account.title':
    'Edit Account opens the full account settings',
  'account-page.guide.empty.edit-account.description':
    'Use this button to change the account name, type, currency, drawdown rules, profit target, monthly cost, and more.',
  'account-page.guide.empty.add-event.title':
    'Add Event records deposits and withdrawals',
  'account-page.guide.empty.add-event.description':
    'Use this button whenever money moves in or out of the account outside of normal trades.',
  'account-page.guide.empty.transactions.title':
    'Cash movements are tracked here',
  'account-page.guide.empty.transactions.description':
    'This section keeps a row-by-row record of manual deposits and withdrawals, shown as Payouts on a prop-challenge account. When it is empty, use Add Event to create the first one.',
  'account-page.guide.empty.trade-log.title':
    'Open this account in the Trade Log',
  'account-page.guide.empty.trade-log.description':
    'This header button opens the Trade Log with this account already selected, so trade review stays in the dedicated Trade Log view.',
  'account-page.guide.main.intro.title': 'This page is your account breakdown',
  'account-page.guide.main.intro.description':
    'Use the Account Page to understand one account clearly: balance history, performance, risk limits, and cash movements.',
  'account-page.guide.main.balance-chart.title':
    'The balance chart shows more than just balance',
  'account-page.guide.main.balance-chart.description':
    'This chart shows the account over time, including deposits and withdrawals, plus the drawdown and profit-target levels you set for the account.',
  'account-page.guide.main.metrics.title': 'Performance for this account only',
  'account-page.guide.main.metrics.description':
    'Balance, P&L, win rate and every cost for this account alone. Prop accounts show payouts in place of net cash flow.',
  'account-page.guide.main.risk.title':
    'Risk progress is tracked separately here',
  'account-page.guide.main.risk.description':
    'How much of your drawdown limit is used, and how close you are to your profit target.',
  'account-page.guide.main.transactions.title':
    'Cash movements stay in their own section',
  'account-page.guide.main.transactions.description':
    'Deposits and withdrawals with the balance after each, kept apart from trading results. Prop accounts list payouts here.',
  'account.monthly-returns.title': 'Monthly returns',
  'account.monthly-returns.total': 'Total',
  'account.monthly-returns.view-trades': 'View trades for {period}',
  'account.monthly-returns.unconverted':
    'Not included: {currencies} accounts (no exchange rate available).',
  'account.monthly-returns.empty': 'No monthly returns yet.',
  'account.monthly-returns.empty-sub':
    'They appear once an account is funded and a trade closes.',
  'account.monthly-returns.error': 'Monthly returns couldn’t be loaded.',
  'account-page.guide.main.monthly-returns.title': 'Monthly returns',
  'account-page.guide.main.monthly-returns.description':
    'Each month’s return on this account’s capital. Deposits and withdrawals are taken out, so they never count as profit, and the Total column compounds the months. Select a month or year to open its trades.',
  'account-dashboard.guide.main.monthly-returns.title': 'Monthly returns',
  'account-dashboard.guide.main.monthly-returns.description':
    'The combined monthly return of the accounts counted above, weighted by each account’s capital. Accounts in other currencies are converted at today’s rate. Select a month or year to open its trades.',
  'account-page.guide.main.actions.title': 'Trades, cash and settings',
  'account-page.guide.main.actions.description':
    'Open this account’s trades in the Trade Log, record a deposit or withdrawal with +, or edit the account and its rules.',

  
  
  
  'account-dashboard.title': 'Accounts',
  'account-dashboard.copy-badge.base': 'BASE',
  'account-dashboard.copy-badge.copy': 'COPIER',
  'account-dashboard.copy-badge.copied-by': 'Copied by',
  'account-dashboard.copy-badge.copies-tooltip-masked': 'Copies {account}',
  'account-dashboard.copy-badge.copies-tooltip':
    'Copies {account} at {multiplier}x',
  'account-dashboard.error.init':
    'AccountPageService not initialized after multiple attempts',
  'account-dashboard.error.loading': 'Error loading accounts: {error}',
  'account-dashboard.error.retry':
    'AccountPageService not ready, retrying in {delay}ms (attempt {attempt}/{max})',
  'account-dashboard.challenges.empty.title': 'No challenges yet',
  'account-dashboard.challenges.empty.message':
    'Track a prop-firm challenge as one account with phases, rules and payouts.',
  'account-dashboard.challenges.empty.create': 'New challenge',
  'account-dashboard.challenges.empty.setup': 'Set up existing accounts',
  'account-dashboard.empty.title': 'No Accounts Found',
  'account-dashboard.empty.message':
    'Create an account to start tracking your trading performance',
  'account-dashboard.section.empty': 'No {type} accounts',
  'account-dashboard.section.empty-sub': 'Create an account to see it here',
  'account-dashboard.button.create-first': 'Create Your First Account',
  'account-dashboard.action.create': 'Create new account',
  'account-dashboard.action.settings': 'Accounts settings',
  'account-dashboard.weight-bar.aria': 'Account type AUM distribution',
  'account-dashboard.weight-bar.segment-aria':
    '{name}: {percent}% of total AUM',
  'account-dashboard.guide.empty.intro.title':
    'This page keeps all of your accounts in one place',
  'account-dashboard.guide.empty.intro.description':
    'Use Accounts to see all of your accounts together. Once accounts exist, this page becomes the fastest way to compare them.',
  'account-dashboard.guide.empty.state.title':
    'There is nothing here yet because no accounts exist',
  'account-dashboard.guide.empty.state.description':
    'The dashboard stays empty until you create your first account. After that, it will show account totals, sections, and shortcuts into each account page.',
  'account-dashboard.guide.empty.create.title':
    'Create your first account here',
  'account-dashboard.guide.empty.create.description':
    'Click this button to create the first account you want Journalit to track.',
  'account-dashboard.guide.main.intro.title': 'These are your accounts',
  'account-dashboard.guide.main.intro.description':
    'Use this page to compare every account in one place. Prop challenges stay in the same account groups, with their phase and rule progress shown directly on each card.',
  'account-dashboard.guide.main.aum-chart.title':
    'AUM means assets under management',
  'account-dashboard.guide.main.aum-chart.description':
    'This chart tracks your combined account value over time. When prop accounts exist, a challenge ledger beside it adds pass rate, costs, payouts, and net results.',
  'account-dashboard.guide.main.metrics.title':
    'These metrics summarise all visible accounts',
  'account-dashboard.guide.main.metrics.description':
    'Use these stats for a quick account-level snapshot before drilling into specific account types or specific accounts.',
  'account-dashboard.guide.main.mode-switch.title':
    'Overview and Challenges are two views of the same accounts',
  'account-dashboard.guide.main.mode-switch.description':
    'Overview keeps the AUM chart and portfolio totals. Switch to Challenges for prop-challenge economics: pass rate, costs, payouts, and phase bottlenecks across every challenge account.',
  'account-dashboard.guide.main.create-account.title':
    'You can create another account from here at any time',
  'account-dashboard.guide.main.create-account.description':
    'Use this button whenever you want to add a new account to the dashboard.',
  'account-dashboard.guide.main.settings-types.title':
    'Settings can manage available account types',
  'account-dashboard.guide.main.settings-types.description':
    'Inside settings, you can add custom account types and remove old ones if your workflow changes.',
  'account-dashboard.guide.main.settings-stages.title':
    'Challenge stages can set the account type',
  'account-dashboard.guide.main.settings-stages.description':
    'Pick the account type applied when a challenge reaches evaluation, sim funded, or live funded. Leave a stage on no change to keep the account type as it is.',
  'account-dashboard.guide.main.settings-inclusion.title':
    'Settings can change what counts in totals',
  'account-dashboard.guide.main.settings-inclusion.description':
    'You can hide account types from dashboard totals without deleting them, and you can separately decide whether their withdrawals still count.',
  'account-dashboard.guide.main.settings-order.title':
    'This section controls the order of account groups',
  'account-dashboard.guide.main.settings-order.description':
    'Use these controls to decide which account types appear first on the dashboard.',

  'account-dashboard.guide.main.open-account.title':
    'Open any account card to go deeper',
  'account-dashboard.guide.main.open-account.description':
    'Accounts are grouped by type so you can compare similar ones. Open any card for the full breakdown; the Account Page guide takes over there.',

  
  'account-dashboard.guide.whats-new.prop-challenges.intro.title':
    'What’s new: prop firm challenges',
  'account-dashboard.guide.whats-new.prop-challenges.intro.description':
    'An account can now track a prop firm challenge: its phases, the firm’s rules and your payouts.',
  'account-dashboard.guide.whats-new.prop-challenges.enable.title':
    'Start a new challenge',
  'account-dashboard.guide.whats-new.prop-challenges.enable.description':
    'When you create an account, turn on Prop firm challenge and pick your firm. Its rules are filled in for you.',
  'account-dashboard.guide.whats-new.prop-challenges.mode.title':
    'See all your challenges',
  'account-dashboard.guide.whats-new.prop-challenges.mode.description':
    'Switch to Challenges to see progress, pass rate, costs and payouts across every challenge.',
  'account-dashboard.metrics.total-accounts': 'Total Accounts',
  'account-dashboard.metrics.total-aum': 'Total AUM',
  'account-dashboard.metrics.total-growth': 'Total Growth',
  'account-dashboard.metrics.growth-percent': 'Growth %',
  'account-dashboard.metrics.total-withdrawals': 'Total Withdrawals',
  'account-dashboard.metrics.no-withdrawals': 'No withdrawals',
  'account-dashboard.metrics.total-trades': 'Total Trades',
  'account-dashboard.prop.metrics.pass-rate': 'Pass rate',
  'account-dashboard.prop.metrics.costs': 'Challenge costs',
  'account-dashboard.prop.metrics.net': 'Net',
  'account-dashboard.mode.selector': 'Account dashboard mode',
  'account-dashboard.mode.account-overview': 'Overview',
  'account-dashboard.mode.challenges': 'Challenges',
  'account-dashboard.prop.metrics.active': 'Active challenges',
  'account-dashboard.prop.economics.title': 'Economics',
  'account-dashboard.prop.economics.roi': 'ROI',
  'account-dashboard.prop.economics.roi-no-cost': 'No cost',
  'account-dashboard.prop.economics.average-cost-per-attempt':
    'Average cost per attempt',
  'account-dashboard.prop.economics.cost-per-funded-account':
    'Cost per funded account',
  'account-dashboard.prop.economics.payout-conversion': 'Payout conversion',
  'account-dashboard.prop.insights.title': 'Challenge insights',
  'account-dashboard.prop.phases.title': 'Phase insights',
  'account-dashboard.prop.phases.phase': 'Phase',
  'account-dashboard.prop.phases.average-duration': 'Avg duration',
  'account-dashboard.prop.phases.show-more': 'Show {count} more',
  'account-dashboard.prop.phases.show-fewer': 'Show fewer',
  'account-dashboard.prop.tooltip.open-explanation': 'Explain {metric}',
  'account-dashboard.prop.tooltip.calculation-unavailable':
    'Not enough completed data yet',
  'account-dashboard.prop.tooltip.pass-rate.description':
    'The share of completed challenges that were passed. Active challenges and archived challenges without an outcome are excluded.',
  'account-dashboard.prop.tooltip.pass-rate.formula':
    'Passed challenges ÷ completed challenges × 100',
  'account-dashboard.prop.tooltip.roi.description':
    'Net payout return (payouts minus challenge costs) relative to challenge costs. ROI is calculated only when all included challenges use one currency.',
  'account-dashboard.prop.tooltip.roi.formula':
    '(Payouts − challenge costs) ÷ challenge costs × 100',
  'account-dashboard.prop.tooltip.roi.no-cost':
    'These challenges cost nothing, so there is no cost basis to divide by. The net return is the {payouts} of payouts.',
  'account-dashboard.prop.tooltip.average-cost.description':
    'The average challenge cost for each attempt, calculated separately for each currency.',
  'account-dashboard.prop.tooltip.average-cost.formula':
    'Challenge costs ÷ total challenge attempts',
  'account-dashboard.prop.tooltip.funded-cost.description':
    'The average challenge cost required for each passed challenge, calculated separately for each currency.',
  'account-dashboard.prop.tooltip.funded-cost.formula':
    'Challenge costs ÷ passed challenges',
  'account-dashboard.prop.tooltip.payout-conversion.description':
    'The share of passed challenges that have produced at least one payout.',
  'account-dashboard.prop.tooltip.payout-conversion.formula':
    'Passed challenges with a payout ÷ passed challenges × 100',
  'account-dashboard.prop.tabs.phases': 'Phases',
  'account-dashboard.prop.tabs.firms': 'Firms',
  'account-dashboard.prop.firms.firm': 'Firm',
  'account-dashboard.prop.firms.attempts': 'Attempts',
  'account-dashboard.prop.phases.most-failed': 'Most failed',
  'account-dashboard.prop.phases.days': '{count} days',
  'account-dashboard.prop.phases.empty': 'No completed phases yet',
  'account-dashboard.type-header.excluded': 'Excluded',
  'account-dashboard.type-header.from-stats': 'From Stats',
  'account-dashboard.type-header.of-total-aum': 'of Total AUM',
  'account-dashboard.type-header.aum': 'AUM',
  'account-dashboard.type-header.withdrawals': 'Withdrawals',
  'account-dashboard.type-header.account': 'Account',
  'account-dashboard.type-header.accounts': 'Accounts',
  'account-dashboard.type-header.trade': 'Trade',
  'account-dashboard.type-header.trades': 'Trades',
  'account-dashboard.type-header.growth': 'Growth ({percent})',
  'account-card.metric.trades': 'Trades',
  'account-card.metric.withdrawals': 'Withdrawals',
  'account-card.metric.age': 'Age',
  'account-card.progress.not-set': 'Not set',
  'account-card.footer.monthly': 'Monthly:',
  'account-card.footer.total-costs': 'Total Costs:',
  'account.metrics.total-account-costs': 'Estimated total costs',
  'account.metrics.total-costs': 'Total costs',
  'account.metrics.one-time-costs': 'One-time costs',
  'account.metrics.recurring-costs-to-date': 'Recurring costs to date',
  'account.metrics.monthly-cost': 'Monthly cost',

  
  'account.chart.event.added': 'Account Added',
  'account.chart.event.archived': 'Account Archived',
  'account.balance-chart.drawdown-floor-off-scale':
    'Drawdown floor {value} ({distance} below)',
  'account.balance-chart.profit-target-off-scale':
    'Profit target {value} ({distance} above)',
  'account.balance-chart.empty': 'No trades found',
  'account.balance-chart.empty-sub':
    'No trading activity available for this account',
  'account.aum-chart.empty': 'No account data',
  'account.aum-chart.empty-sub': 'Add accounts to view AUM history',
  'chart.shared.empty': 'No trades available',
  'chart.shared.empty-sub': 'Try selecting a different time period',

  
  
  
  'account.link-modal.title': 'New Trading Account Detected',
  'account.link-modal.account-id': 'Account ID:',
  'account.link-modal.broker': 'Broker:',
  'account.link-modal.first-seen': 'First Seen:',
  'account.link-modal.question': 'How would you like to handle this account?',
  'account.link-modal.option.new': 'Create new account with custom name',
  'account.link-modal.placeholder.custom-name': 'e.g., FTMO Challenge',
  'account.link-modal.account-type': 'Account Type:',
  'account.link-modal.option.existing': 'Link to existing account',
  'account.link-modal.no-accounts-available': '(no accounts available)',
  'account.link-modal.select-account': 'Select an account...',

  'account.link-modal.option.default': 'Use default name: Account-{id}',
  'account.link-modal.default-name': 'Account-{id}',
  'account.link-modal.button.linking': 'Linking...',
  'account.link-modal.notice.select-existing':
    'Please select an existing account',
  'account.link-modal.notice.failed': 'Failed to link account: {error}',

  
  
  

  

  'trade.details.entry': 'Entry',
  'trade.details.exit': 'Exit',

  'trade.details.duration': 'Duration',

  'trade.details.thesis': 'Thesis',

  'trade.details.entries-summary': '{count} entries',
  'trade.details.exits-summary': '{count} exits',
  'trade.details.take-profit-count': '{count} targets',

  
  'trade.details.stop-loss-count': '{count} stops',
  'trade.metadata.account': 'Account:',

  'trade.metadata.setups': 'Setups',
  'trade.metadata.mistakes': 'Mistakes',
  'trade.metadata.exit-reason': 'Exit reason',

  
  'trade.image.no-images': 'No images for this trade',
  'trade.image.click-edit': 'Add image',
  'trade.image.alt-prefix': 'Trade image',
  'command.share-note-as-image': 'Share current note as image',
  'trade.share.copied': 'Trade screenshot copied to clipboard',
  'trade.share.failed': "Couldn't copy the trade screenshot.",
  'trade.share.not-ready':
    'The trade note is still loading. Try again in a moment.',
  'share.review.action': 'Share review card',
  'share.trade.modal-title': 'Share trade',
  'share.trade.mode-label': 'Share format',
  'share.trade.mode-note': 'Trade note',
  'share.trade.mode-video-card': 'Video card',
  'share.motion.preview-label': 'Trade video card preview',
  'share.motion.background': 'Background',
  'share.motion.choose-file': 'Choose image, GIF or video',
  'share.motion.remove-background': 'Remove',
  'share.motion.error-unsupported':
    "This file can't be read. Try an MP4, WebM, GIF, PNG or JPEG.",
  'share.motion.return': 'Return',
  'share.motion.format': 'Card format',
  'share.motion.format-landscape': 'Landscape',
  'share.motion.format-square': 'Square',
  'share.motion.format-portrait': 'Portrait',
  'share.motion.verified': 'Verified',
  'share.motion.self-reported': 'Self-reported',
  'share.motion.imported': 'Imported from file',
  'share.motion.sim': 'Sim',
  'share.motion.prop-firm': 'Prop firm',
  'share.motion.live': 'Live',
  'share.motion.length': 'Length',
  'share.motion.length-auto': 'Match background',
  'share.motion.length-seconds': '{seconds} seconds',
  'share.motion.dim': 'Background dim',
  'share.motion.sound': 'Include sound',
  'share.motion.sound-opus-hint':
    "This computer saves sound as Opus, which some apps and iPhones can't play. Turn sound off if a post fails.",
  'share.motion.video-unavailable':
    "This device can't create videos. You can still copy the card as an image.",
  'share.motion.copy-image': 'Copy image',
  'share.motion.copied': 'Card image copied to clipboard',
  'share.motion.copy-failed': "Couldn't copy the card image.",
  'share.motion.save-video': 'Save video',
  'share.motion.save-gif': 'Save GIF',
  'share.motion.gif-saved': 'GIF saved as {filename}',
  'share.motion.gif-failed': "Couldn't create the GIF.",
  'share.motion.exporting': 'Rendering {percent}%. Click to cancel',
  'share.motion.saved': 'Video saved as {filename}',
  'share.motion.export-failed': "Couldn't create the video.",
  'share.trade.position-return': 'Position return % (before costs)',
  'share.trade.account-return': 'Account return % (current balance)',
  'share.trade.hide-dollar-hint':
    'Choose R or % to hide currency amounts. Unavailable values show a dash.',
  'share.review.modal-title': 'Share review',
  'share.review.section.top': 'Top of note',
  'share.review.select-all': 'Select all',
  'share.review.clear': 'Clear',
  'share.review.legend.widget': 'Widget',
  'share.review.legend.heading': 'Heading and its text',
  'share.review.legend.media': 'Media',
  'share.review.legend.text': 'Text',
  'share.review.copy': 'Copy image',
  'share.download': 'Download image',
  'share.download-failed': "Couldn't download the image.",
  'share.saved-to-vault': 'Image saved in the vault: {filename}',
  'settings.general.hide-dollar-amounts-in-shares':
    'Hide dollar amounts in shared images',
  'settings.general.hide-dollar-amounts-in-shares-desc':
    'With R multiples on, trade screenshots and review cards leave out risk, fees, commissions and MAE/MFE in dollars.',
  'settings.general.verified-share-marks': 'Verify shared trades',
  'settings.general.verified-share-marks-desc':
    'Put a QR code on images of broker-synced trades. It opens a page on journalit.co where anyone can check the trade against the broker record. Needs Journalit Pro.',
  'settings.general.public-alias': 'Public alias',
  'settings.general.public-alias-desc':
    'The @name on trades and templates you share.',
  'settings.general.public-alias-hint':
    '3–30 characters: letters, numbers, _ and .',
  'settings.general.public-alias-signed-out': 'Sign in to set an alias.',
  'settings.general.verified-links': 'Verified links',
  'settings.general.verified-links-desc':
    'Links from your shared images. Revoke one to withdraw it.',
  'settings.general.verified-links-empty': 'No verified links yet.',
  'settings.general.verified-links-error':
    'Could not load your verified links.',
  'settings.general.verified-links-signed-out':
    'Sign in to see your verified links.',
  'settings.general.verified-links-retry': 'Try again',
  'settings.general.verified-links-open': 'Open',
  'settings.general.verified-links-revoke': 'Revoke',
  'settings.general.verified-links-confirm': 'Confirm',
  'settings.general.verified-links-revoked': 'Revoked',
  'settings.general.verified-links-more': 'Show older',
  'settings.general.verified-links-amount-hidden': 'Amount hidden',
  'settings.general.verified-links-revoke-failed':
    'Could not revoke the link. Try again.',
  'share.verified.qr': 'QR code to verify',
  'share.verified.qr-hint':
    'Opens a page on journalit.co that shows this trade from the broker record.',
  'share.verified.qr-hint-note':
    "Opens a page on journalit.co that shows this trade from the broker record. Values the broker record can't confirm, such as R, risk, costs and the account, are left out.",
  'share.verified.qr-unavailable':
    'Journalit could not confirm these values right now, so the image has no QR code.',
  'share.verified.show-alias': 'Show my alias',
  'share.verified.alias-loading': 'Checking your alias',
  'share.verified.alias-unavailable':
    'Could not check your alias. Try again when you are online.',
  'share.verified.alias-missing':
    'Add an alias to show who shared this. Your email is never shown.',
  'share.verified.alias-shown': 'Shown as {alias}',
  'share.verified.alias-set': 'Set alias',
  'share.verified.alias-change': 'Change alias',
  'share.verified.alias-save': 'Save alias',
  'share.verified.alias-error-length': 'Use 3 to 30 characters.',
  'share.verified.alias-error-characters':
    "Use letters, numbers, underscores and dots. A dot can't start or end the alias or sit next to another dot.",
  'share.verified.alias-error-reserved':
    "That alias is reserved. Choose one that doesn't mention Journalit, verification or staff.",
  'share.verified.alias-error-taken':
    'Someone already uses that alias or one too like it.',
  'share.verified.alias-error-failed': 'Could not save your alias. Try again.',
  'share.verified.review.partial': '{verified} of {total} verified',
  'share.verified.review.firms.one': '{count} prop firm',
  'share.verified.review.firms.few': '{count} prop firms',
  'share.verified.review.firms.many': '{count} prop firms',
  'share.verified.review.firms.other': '{count} prop firms',
  'share.verified.review.accounts.one': '{count} account',
  'share.verified.review.accounts.few': '{count} accounts',
  'share.verified.review.accounts.many': '{count} accounts',
  'share.verified.review.accounts.other': '{count} accounts',
  'share.verified.review.trades.one': '{count} trade',
  'share.verified.review.trades.few': '{count} trades',
  'share.verified.review.trades.many': '{count} trades',
  'share.verified.review.trades.other': '{count} trades',
  'share.verified.review.account-unnamed': 'Broker account',
  'share.verified.review.qr-hint':
    "Opens a page on journalit.co that counts this period's broker-synced trades from the broker record. The review's notes and widgets are not verified.",
  'share.verified.review.qr-none':
    'No broker-synced trades in this period, so the image has no QR code.',
  'share.verified.review.qr-not-started':
    'This period has not started yet, so there are no trades to verify and the image has no QR code.',
  'share.verified.review.qr-invalid-period':
    "Journalit could not check this review's dates, so the image has no QR code.",
  'share.verified.review.qr-differs':
    "This period's broker record doesn't match the trades in this vault, so the image has no QR code.",
  'share.verified.review.qr-missing-trades':
    "This review leaves out {trades} from this period's broker record, so the image has no QR code.",
  'share.verified.review.qr-extra-trades':
    "This period's broker record doesn't include {trades} counted in this review, so the image has no QR code.",
  'settings.general.verified-links-review-day': 'Daily review',
  'settings.general.verified-links-review-week': 'Weekly review',
  'settings.general.verified-links-review-month': 'Monthly review',
  'settings.general.verified-links-review-quarter': 'Quarterly review',
  'settings.general.verified-links-review-year': 'Yearly review',
  'settings.general.verified-links-review-trades':
    '{verified} of {total} trades verified',
  'share.review.hide-dollar-amounts': 'Hide dollar amounts',
  'share.review.hide-dollar-amounts-hint':
    'Leaves out risk, fees and other dollar values.',
  'share.review.hide-dollar-amounts-needs-r':
    'Turn on R multiples in settings to share without dollar amounts.',
  'share.review.copied': 'Share card copied to clipboard',
  'share.review.failed': 'Could not copy the share card',

  

  'trade.review.reviewed': 'Reviewed',
  'trade.review.reviewed-on': 'Reviewed on {date}',
  'trade.rating.label': 'Rating',
  'trade.rating.hint':
    'Click a star to rate, click it again for a half star and once more to clear',

  
  
  

  'timeline.aria.session-navigation': 'Same-day trade navigation',
  'timeline.aria.previous-trade': 'Previous trade: {trade}',
  'timeline.aria.next-trade': 'Next trade: {trade}',
  'timeline.aria.no-previous-trade': 'No previous trade in this trading day',
  'timeline.aria.no-next-trade': 'No next trade in this trading day',

  
  
  

  
  
  

  
  
  

  
  
  

  'drc.missed-trades.label.reason': 'Reason:',

  
  
  
  'missed-trade.reason-title': 'Why I missed this trade',

  
  
  

  
  
  
  'settings.general.docs': 'Docs',
  'settings.general.discord': 'Discord',
  'settings.general.github': 'GitHub',

  
  'settings.general.currency': 'Currency',
  'settings.general.currency-desc':
    'Choose the currency to display for all monetary values throughout the plugin',

  
  'settings.general.path-change.title': 'Journal Folder Location Changed',
  'settings.general.path-change.new-trades-title':
    'New trades will be created in your new folder location',
  'settings.general.path-change.new-trades-desc':
    'All future trading journals will use:',
  'settings.general.path-change.manual-title': 'Manual Action Required:',
  'settings.general.path-change.manual-desc':
    'You have existing trades in your current folder. To move them:',
  'settings.general.path-change.step.open-explorer':
    "Open your vault's file explorer",
  'settings.general.path-change.step.find-folder-prefix': 'Find your',
  'settings.general.path-change.step.find-folder-suffix': 'folder',
  'settings.general.path-change.step.drag-drop':
    'Drag and drop it to your new location when convenient',
  'settings.general.path-change.manual-note':
    'This gives you full control over when and how your files are moved.',
  'settings.general.path-change.sync-title': 'Sync Mapping Update:',
  'settings.general.path-change.sync-desc':
    'The plugin will automatically update your trade sync mappings to reflect the new folder path. This ensures your synced trades remain connected to their backend records.',
  'settings.general.path-change.button.cancel': 'Cancel',
  'settings.general.path-change.button.confirm': 'I Understand',

  
  'settings.general.display-name': 'Your name',
  'settings.general.display-name-desc':
    'Optional name to display in the Journalit view welcome message (e.g., "Good morning, Alex")',
  'settings.general.display-name-placeholder': 'Add new display name...',
  'settings.general.display-name-aria': 'Display name for welcome message',
  'settings.general.display-name-save-failed':
    "Couldn't save your display name.",

  
  'settings.general.privacy-mode': 'Privacy Mode',
  'settings.general.privacy-mode-desc':
    'Mask sensitive trading, account, price, and performance values in the UI without changing saved data.',

  'settings.general.appearance': 'Appearance',
  'settings.general.accent-color': 'Accent colour',
  'settings.general.accent-color-desc':
    "Color for Journalit buttons, toggles, and highlights. The Journalit accent is used only while Obsidian is on its default accent; an accent you pick in Obsidian's Appearance settings or a theme always takes over.",
  'settings.general.accent-color-journalit': 'Journalit accent (default)',
  'settings.general.accent-color-obsidian': "Follow Obsidian's accent",

  'settings.general.home-auto-open': 'Open Home on startup',
  'settings.general.home-auto-open-desc':
    'Choose when to automatically open the Home view',
  'settings.general.home-auto-open-always': 'Always open + focus (default)',
  'settings.general.home-auto-open-ifnone': 'Only if no active file',
  'settings.general.home-auto-open-never': 'Never (manual only)',

  'settings.general.filter-recent': 'Recent items: Journalit files only',
  'settings.general.filter-recent-desc':
    'Only show Journalit-related files in the Recent Items widget (files within the .journalit folder). Hides all other vault files from the recent items list.',

  'settings.general.home-background': 'Home background',
  'settings.general.home-widget-opacity': 'Widget opacity',
  'settings.general.home-widget-opacity-desc':
    'Widget backgrounds with an image: 0% is transparent, 100% is solid. Applies to the current theme; light and dark values are saved separately.',
  'settings.general.home-widget-opacity-save-failed':
    "Couldn't save the widget opacity.",
  'settings.general.home-background-desc': 'Shown behind your Home widgets.',
  'settings.general.home-background-dashboard': 'Use background on Dashboard',
  'settings.general.home-background-dashboard-desc':
    'Use the same background image in Dashboard mode.',

  'settings.general.home-background-choose': 'Choose image',
  'settings.general.home-background-clear': 'Clear',

  'settings.general.home-background-invalid-file':
    'Choose a supported image file.',
  'settings.general.home-background-saved': 'Home background image saved.',
  'settings.general.home-background-cleared': 'Home background image cleared.',
  'settings.general.home-background-save-failed':
    "Couldn't save the Home background image.",

  
  'settings.general.folder-section': 'Folder Location & Image Paths',
  'settings.general.journal-folder': 'Journal Folder Location',
  'settings.general.journal-folder-desc':
    'Choose where your trading journals are stored in your vault.',
  'settings.general.journal-folder-desc-2':
    'Leave empty to use the default root folder location.',
  'settings.general.journal-folder-placeholder': 'Select custom folder...',
  'settings.general.journal-folder-default':
    'Default: Root folder (!Journalit)',

  'settings.general.update-image-paths': 'Update Image Paths',
  'settings.general.update-image-paths-desc':
    'Updates image paths in all trades to match current folder location. Use this after manually moving your !Journalit folder.',
  'settings.general.update-image-paths-updating': 'Updating...',
  'settings.general.update-image-paths-match':
    'All image paths already match current folder location',
  'settings.general.folder-updated':
    'Journal folder path updated. New trades will be created in: {path}',
  'settings.general.folder-update-failed': "Couldn't update the folder path.",
  'settings.general.update-image-paths-success':
    'Successfully updated image paths in {count} trades',
  'settings.general.update-image-paths-no-update':
    'No image paths needed updating',
  'settings.general.update-image-paths-errors':
    "Updated {updated} trades. {failed} couldn't be updated.",
  'settings.general.update-image-paths-failed':
    "Couldn't update the image paths.",

  
  'settings.general.auto-open-trades': 'Open trade after creating',
  'settings.general.auto-open-trades-desc':
    'Automatically open trade notes in a new tab after they are created',

  'settings.general.trade-form': 'Trade form',
  'settings.general.trade-form-desc':
    'Which fields appear in the trade form, and how you enter trades: position size, MAE/MFE, and trade times.',
  'settings.hub.value.on': 'On',
  'settings.hub.value.off': 'Off',
  'settings.hub.connections': 'Connections',
  'settings.hub.connections.desc':
    'Journalit account, Trade Sync, Trade Import, Economic Calendar, MCP',
  'settings.hub.journal.desc':
    'Trade form, reviews, Session Mode, symbols and tags, custom fields',
  'settings.hub.calculations': 'Calculations',
  'settings.hub.calculations.desc':
    'Trading day, analytics, risk, and break-even rules.',
  'settings.hub.calculations.value': 'Day ends {time}',
  'settings.hub.preferences': 'Preferences',
  'settings.hub.preferences.desc':
    'Currency and dates, appearance, privacy, notifications',
  'settings.hub.files': 'Files and backups',
  'settings.hub.custom-fields': 'Custom fields',
  'settings.hub.custom-fields.desc':
    'Add your own fields to trades and reviews.',
  'settings.hub.symbols-and-tags': 'Symbols and tags',
  'settings.hub.symbols.desc': 'Tickers you trade, with their asset type.',
  'settings.hub.tags.desc': 'Labels you can add to trades.',
  'settings.hub.mistakes.desc': 'Mistakes you can record on trades.',
  'settings.hub.events.desc': 'Events you can record on trades.',
  'settings.hub.checklists': 'Checklists',
  'settings.hub.create-on-open': 'Create when opening an empty period',
  'settings.hub.period.day': 'Day',
  'settings.hub.trading-day': 'Trading day',
  'settings.hub.analytics': 'Analytics',
  'settings.hub.risk': 'Risk',
  'settings.hub.break-even': 'Break-even',
  'settings.hub.currency-and-dates': 'Currency and dates',
  'settings.hub.currency-and-dates.desc':
    'Currency, R-multiples, MAE/MFE units, and date and time formats.',
  'settings.hub.numbers': 'Numbers',
  'settings.hub.dates-and-times': 'Dates and times',
  'settings.hub.appearance': 'Appearance and navigation',
  'settings.hub.appearance.desc':
    'Accent colour, Home, sidebars, and how links and new trades open.',
  'settings.hub.privacy': 'Privacy',
  'settings.hub.privacy.desc':
    'Hide sensitive values on screen and in shared images.',
  'settings.hub.notifications': 'Notifications',
  'settings.hub.notifications.desc': 'Which update notices you see.',
  'settings.hub.home': 'Home',
  'settings.hub.sidebars': 'Sidebars',
  'settings.hub.opening-links': 'Opening links',
  'settings.hub.updates': 'Updates',
  'settings.general.date-format': 'Date format',
  'settings.general.date-format-desc':
    'Format for displaying dates throughout the plugin',

  'settings.general.use-24-hour-time': '24-hour time',
  'settings.general.use-24-hour-time-desc':
    'Display times in 24-hour format (14:30) instead of 12-hour AM/PM format (2:30 PM)',

  'settings.general.show-seconds-desc':
    'Display seconds when entering trade entry and exit times.',
  'settings.general.skip-weekends': 'Exclude weekends',
  'settings.general.skip-weekends-desc':
    'When enabled, Journalit treats weekends as non-trading days across the plugin. Disable this if you trade or review activity on Saturdays and Sundays.',
  'settings.general.week-start': 'First day of the week',
  'settings.general.week-start-desc':
    'Choose which day your trading week starts on. Affects weekly reviews and reports.',

  'settings.general.analytics-date-basis': 'Date trades count on',
  'settings.general.analytics-date-basis-desc':
    'Best for swing traders. Uses entry date or final exit date for analytics. Exit date mode only counts closed trades and requires an exit date for direct PnL trades.',
  'settings.general.analytics-date-basis-entry': 'Entry date',
  'settings.general.analytics-date-basis-exit': 'Exit date',

  'settings.general.dollar-value-input-desc':
    "When enabled, enter position size as a dollar amount (e.g., $10,000) instead of quantity (shares/lots/contracts). The quantity will be calculated automatically from the price. Works best for stocks; futures/forex have contract multipliers that aren't accounted for.",
  'settings.general.dollar-value': 'Dollar value',

  'settings.general.mae-mfe-input-mode-price': 'Price levels',
  'settings.general.mae-mfe-input-mode-dollar': 'Dollar values',
  'settings.general.mae-mfe-display-unit': 'MAE/MFE shown in',
  'settings.general.mae-mfe-display-unit-desc':
    'Display MAE/MFE in currency or futures ticks across analytics and the Trade Log. Tick mode automatically recalculates eligible existing futures trades without changing saved trade data.',
  'settings.general.mae-mfe-display-dollar': 'Currency',
  'settings.general.mae-mfe-display-ticks': 'Ticks',
  'common.ticks': 'ticks',
  'dashboard.mae-mfe-ticks.partial-coverage':
    'Only {eligible} of {total} trades have futures tick data. This metric excludes ineligible trades.',

  'settings.general.cutoff-time': 'Day ends at',
  'settings.general.cutoff-time-desc':
    'Time that defines the end of a trading day. Trades after this time will be grouped with the next day. (24-hour format, e.g., 23:30 for 11:30 PM)',

  'settings.general.break-even-threshold-mode': 'Break-even rule',
  'settings.general.break-even-threshold-mode-desc':
    'Newly closed trades keep this range. Trades already closed without a saved range still use these settings.',
  'settings.general.break-even-mode-fixed': 'Fixed amount range',
  'settings.general.break-even-mode-percent':
    'Percentage of current account balance',
  'settings.general.break-even-percent': 'Percent of balance',
  'settings.general.break-even-percent-desc':
    'Symmetric threshold around zero (±X% of current account balance). Trades without a resolvable account balance are excluded from win/loss stats.',
  'settings.general.break-even-range': 'Break Even Range',
  'settings.general.break-even-range-desc':
    'Define a P&L range to consider trades as break even. For example, setting Min: -20 and Max: 20 will treat trades between -$20 and +$20 as break even. Set both to 0 to only consider exact $0.00 as break even. Minimum must be less than or equal to maximum.',
  'settings.general.break-even-min-aria': 'Range minimum',
  'settings.general.break-even-max-aria': 'Range maximum',

  'settings.general.default-risk': 'Default risk per trade',
  'settings.general.default-risk-desc':
    'Fixed amount in the account’s currency.',
  'settings.general.default-risk-percent-desc':
    'Percent of account balance. For multiple accounts, choose a balance on the trade.',
  'settings.general.default-risk-percent': 'Default risk (percent)',
  'settings.general.default-risk-rule': 'Default risk rule',
  'settings.general.default-risk-rule-desc':
    'Applies to new trades. The risk amount is locked when you save.',
  'settings.general.default-risk-fixed': 'Fixed amount',
  'settings.general.default-risk-percent-option': 'Percent of balance',
  'settings.general.default-risk-account-preview': 'Account preview',
  'settings.general.default-risk-account-preview-desc':
    'The account you preview isn’t saved.',
  'settings.general.default-risk-choose-account': 'Choose account',

  'settings.general.display-r-multiples': 'Show results as R-multiples',
  'settings.general.display-r-multiples-desc':
    'Show R-multiple values (risk-to-reward ratios) instead of currency amounts throughout the plugin',
  'settings.general.hide-dollar-amounts-in-r-mode':
    'Hide dollar amounts in R mode',
  'settings.general.hide-dollar-amounts-in-r-mode-desc':
    'While results show as R-multiples, the trade form shows the result, MAE and MFE in R only. Trades are still saved in your currency; Risk Amount and fees still show it.',

  'settings.general.include-copy-accounts-analytics': 'Include copy accounts',
  'settings.general.include-copy-accounts-analytics-desc':
    'When enabled, all-account trading analytics include derived copy-account results and count them as account-level trades.',

  'settings.general.include-unrealized-pnl': 'Include unrealized P&L',
  'settings.general.include-unrealized-pnl-desc':
    'When enabled, net P&L totals include unrealized P&L from open positions with a price snapshot, shown separately from realized results. Trade outcome statistics such as win rate and streaks stay realized-only.',

  
  'settings.general.notification-settings': 'Notification Settings',
  'settings.general.sync-notifications': 'Sync Notifications',
  'settings.general.sync-notifications-desc':
    'Show notifications when sync operations complete',
  'settings.general.sync-notifications-aria': 'Enable sync notifications',
  'settings.general.sync-notifications-toggled': 'Sync notifications {status}',

  'settings.general.new-trade-notifications': 'New Trade Notifications',
  'settings.general.new-trade-notifications-desc':
    'Show notifications when new trade files are detected',
  'settings.general.new-trade-notifications-aria':
    'Enable new trade notifications',
  'settings.general.new-trade-notifications-toggled':
    'New trade notifications {status}',

  'settings.general.update-notifications': 'After updating',
  'settings.general.update-notifications-desc':
    'Show update reminders and release highlights after updating.',

  
  'settings.general.backup-restore-section': 'Backup, Restore & Reset',
  'settings.general.export-settings': 'Export Settings',
  'settings.general.export-settings-desc':
    'Download all plugin settings as a JSON file for backup or transfer to another vault',
  'settings.general.export-settings-exporting': 'Exporting...',

  'settings.general.import-settings': 'Import Settings',
  'settings.general.import-settings-desc':
    'Restore settings from a previously exported JSON file. Settings will be merged with current values.',
  'settings.general.import-settings-importing': 'Importing...',

  'settings.general.reset-to-defaults': 'Reset to Defaults',
  'settings.general.reset-to-defaults-desc':
    'Reset all plugin settings to their default values. A backup will be created automatically.',
  'settings.general.reset-to-defaults-warning':
    'Warning: This will remove all custom options, account settings, and layouts.',
  'settings.general.reset-to-defaults-resetting': 'Resetting...',

  
  'settings.general.enabled': 'enabled',
  'settings.general.disabled': 'disabled',

  
  
  
  'settings.customization.trade-form-layout.button': 'Customise layout',
  'settings.customization.tickers-symbols': 'Symbols',
  'settings.customization.symbol-mappings': 'Symbol mappings',

  'settings.customization.setups': 'Setups',
  'settings.customization.mistakes': 'Mistakes',
  'settings.customization.tags': 'Tags',
  'settings.customization.events': 'Events',

  
  
  
  'settings.customization.options.confirm.update-notes': 'OK (Update Notes)',
  'settings.customization.options.confirm.save-name': 'Save Name Only',
  'settings.customization.options.confirm.cancel': 'Cancel Action',
  'settings.customization.options.type.tickers': 'Tickers',
  'settings.customization.options.type.accounts': 'Accounts',
  'settings.customization.options.type.account-types': 'Account Types',
  'settings.customization.options.type.mistakes': 'Mistakes',
  'settings.customization.options.type.tags': 'Tags',
  'settings.customization.options.type.events': 'Events',
  'settings.customization.options.asset-type.cfd': 'CFD',
  'settings.customization.options.notice.empty-name':
    'Option name cannot be empty',
  'settings.customization.options.notice.invalid-ticker':
    'Invalid ticker format. Only letters, numbers, and periods are allowed.',
  'settings.customization.options.notice.added':
    'Added option "{newValue}" to {type}',
  'settings.customization.options.notice.duplicate':
    'Duplicate option: {newValue} already exists',
  'settings.customization.options.notice.asset-type-required':
    'Asset type is required for instruments',
  'settings.customization.options.notice.updated-with-notes':
    'Updated option from "{oldValue}" to "{newValue}" and updated {count} notes',
  'settings.customization.options.notice.updated':
    'Updated option from "{oldValue}" to "{newValue}"',
  'settings.customization.options.confirm.rename-message':
    'Do you want to update all existing notes that use "{oldValue}" to use "{newValue}" instead?\n\nThis will search through all notes and update the option value wherever it\'s found.',
  'settings.customization.options.notice.cannot-delete-archived':
    'Cannot delete the "Archived" account type - it is reserved for archiving accounts',
  'settings.customization.options.confirm.remove-message':
    'Are you sure you want to remove "{option}"? This cannot be undone.',
  'settings.customization.options.confirm.remove-tag-message':
    'Delete the global tag "{option}"? This removes it from every Journalit trade and setup note.',
  'settings.customization.options.notice.removed': 'Removed option "{option}"',
  'settings.customization.options.notice.remove-failed':
    'Option removal failed',
  'settings.customization.options.confirm.reset-message':
    'Are you sure you want to reset all {type} to the default options? This cannot be undone.',
  'settings.customization.options.confirm.reset-tag-message':
    'Reset the global tag list and colors to their defaults? Tags already assigned to trade and setup notes will stay in those notes.',
  'settings.customization.options.notice.reset-success':
    'Reset {type} to the default options',
  'settings.customization.options.notice.no-options-to-reset':
    'Default {type} options are already in use',
  'settings.customization.options.notice.mapping-symbols-required':
    'Both symbols are required',
  'settings.customization.options.notice.mapping-added':
    'Mapping added: {imported} → {base}',
  'settings.customization.options.notice.mapping-add-failed':
    "Couldn't add the mapping.",
  'settings.customization.options.notice.mapping-deleted':
    'Mapping deleted: {symbol}',
  'settings.customization.options.notice.mapping-delete-failed':
    "Couldn't delete the mapping.",
  'settings.customization.options.empty-state':
    'No custom {type} have been added yet.',
  'settings.customization.options.label.save-changes': 'Save changes',
  'settings.customization.options.label.cancel-editing': 'Cancel editing',
  'settings.customization.options.label.edit-option': 'Edit {option}',
  'settings.customization.options.label.remove-option': 'Remove {option}',
  'settings.customization.options.field.pip-size': 'Pip Size',
  'settings.customization.options.field.priority': 'Priority:',
  'settings.customization.options.field.default-event-notes':
    'Default event notes:',
  'settings.customization.options.placeholder.default-event-notes':
    'Notes to auto-fill when this event is selected',
  'settings.customization.options.aria.confirm-add': 'Confirm add {type}',
  'settings.customization.options.label.locked': 'Locked',
  'settings.customization.options.reset.name': 'Reset to defaults',
  'settings.customization.options.reset.desc':
    'Replace this list with the default one. Trades keep the values already on them.',
  'settings.customization.options.placeholder.new-name': 'New {type} Name',
  'settings.customization.options.placeholder.dollar-per-point': '$/point',
  'settings.customization.options.placeholder.tick-size': 'Tick size',
  'settings.customization.options.placeholder.tick-value': 'Tick value',
  'settings.customization.options.placeholder.lot-size': 'Lot size',
  'settings.customization.options.placeholder.pip-value': 'Pip value',
  'settings.customization.options.placeholder.pip-size': 'Pip size',
  'settings.customization.options.field.optional': '(optional)',
  'settings.customization.options.mapping.description':
    'Maps contract-specific symbols (e.g., NQZ5) to base symbols (e.g., NQ) for automatic spec lookup',
  'settings.customization.options.mapping.auto-detected': 'Auto-detected',
  'settings.customization.options.mapping.manual': 'Manual',
  'settings.customization.options.mapping.created-at': 'Created {date}',
  'settings.customization.options.mapping.no-mappings':
    'No symbol mappings yet. Mappings are created automatically during CSV imports when contract symbols are detected.',
  'settings.customization.options.mapping.placeholder-imported':
    'Imported symbol (e.g., NQZ5)',
  'settings.customization.options.mapping.placeholder-base':
    'Base symbol (e.g., NQ)',
  'settings.customization.options.mapping.button-add': 'Add Mapping',
  'settings.customization.options.placeholder.add-new': 'Add new {type}',
  'settings.customization.options.aria.delete-mapping': 'Delete mapping',
  'settings.customization.options.instrument.specs-futures':
    '${dollar}/pt, {tick} tick, ${value} tick val',
  'settings.customization.options.instrument.specs-forex':
    '{lot} lot, ${pip} pip val, {size} pip size',
  'settings.customization.options.instrument.built-in': '(built-in)',
  'settings.customization.options.instrument.mapped-to':
    "Mapped to {base} (uses {base}'s specs)",
  'settings.customization.options.instrument.no-specs': '(No specs set)',
  'settings.customization.options.commission.costs': 'Costs',
  'settings.customization.options.commission.add-rule': '+ Add cost rule',
  'settings.customization.options.commission.applies-to': 'Applies to',
  'settings.customization.options.commission.method': 'Method',
  'settings.customization.options.commission.entry': 'Entry',
  'settings.customization.options.commission.exit': 'Exit',
  'settings.customization.options.commission.round-trip': 'Round trip',
  'settings.customization.options.commission.all-accounts': 'All accounts',
  'settings.customization.options.commission.per-side': 'Per side',
  'settings.customization.options.commission.remove-rule': 'Remove cost rule',

  
  
  

  
  
  
  'button.remove': 'Remove',

  'button.move-up': 'Move up',
  'button.move-down': 'Move down',

  
  
  
  'settings.customization.trade-fields': 'Trade fields',
  'settings.customization.custom-fields.description':
    "Add your own fields to every trade, like session, timeframe or setup grade. They appear in the Advanced tab of the trade form, save to the trade note's frontmatter, and can become sortable, filterable columns in the Trade Log.",
  'settings.customization.custom-fields.title': 'Custom Fields ({count})',
  'settings.customization.custom-fields.manage-desc':
    'Manage your custom trade form fields',
  'settings.customization.custom-fields.type-dropdown': 'Dropdown',
  'settings.customization.custom-fields.type-multiselect': 'Multi-select',
  'settings.customization.custom-fields.type-suffix': 'field',
  'settings.customization.custom-fields.option-count.one': '{count} option',
  'settings.customization.custom-fields.option-count.few': '{count} options',
  'settings.customization.custom-fields.option-count.many': '{count} options',
  'settings.customization.custom-fields.option-count.other': '{count} options',
  'settings.customization.custom-fields.no-fields':
    'No custom fields defined yet',
  'settings.customization.custom-fields.no-fields-desc':
    'Start with one field you will actually review later, such as the session you traded or how closely the setup matched your plan.',
  'settings.customization.custom-fields.add-new': 'Add New Field',

  'settings.customization.custom-fields.edit-field-with-name':
    'Edit “{fieldLabel}”',
  'settings.customization.custom-fields.configure-desc':
    'Configure your custom field settings below',
  'settings.customization.custom-fields.actions': 'Actions',
  'settings.customization.custom-fields.actions-desc':
    'Manage your custom fields',
  'settings.customization.custom-fields.add-button': 'Add Custom Field',
  'settings.customization.custom-fields.delete-all-button': 'Delete All Fields',

  
  'settings.customization.custom-fields.editor.title': 'Field Configuration',
  'settings.customization.custom-fields.editor.label': 'Field Label',
  'settings.customization.custom-fields.editor.label-desc':
    'Display name for this field',
  'settings.customization.custom-fields.editor.label-placeholder':
    'Enter field label',
  'settings.customization.custom-fields.editor.key': 'Frontmatter Key',
  'settings.customization.custom-fields.editor.key-desc':
    'This key will appear in your trade files: ',
  'settings.customization.custom-fields.editor.key-placeholder': 'field_name',
  'settings.customization.custom-fields.editor.key-reserved':
    '⚠️ Reserved field name',
  'settings.customization.custom-fields.editor.type': 'Field Type',
  'settings.customization.custom-fields.editor.type-desc':
    'Type of input field',
  'settings.customization.custom-fields.editor.placeholder': 'Placeholder Text',
  'settings.customization.custom-fields.editor.placeholder-desc':
    'Optional placeholder text shown in empty field',
  'settings.customization.custom-fields.editor.placeholder-input':
    'Enter placeholder text',
  'settings.customization.custom-fields.editor.trade-log': 'Trade Log',
  'settings.customization.custom-fields.editor.trade-log-desc':
    'Control how this field appears when added as a Trade Log column',
  'settings.customization.custom-fields.editor.column-label':
    'Trade Log Column Label',
  'settings.customization.custom-fields.editor.column-label-desc':
    'Optional shorter label used only in the Trade Log header',
  'settings.customization.custom-fields.editor.column-label-placeholder':
    'Use field label by default',
  'settings.customization.custom-fields.editor.display-as-currency':
    'Display as Currency',
  'settings.customization.custom-fields.editor.display-as-currency-desc':
    'Format this number field as a currency value only in the Trade Log',
  'settings.customization.custom-fields.editor.dropdown-sort':
    'Dropdown Sort Mode',
  'settings.customization.custom-fields.editor.dropdown-sort-desc':
    'Disabled by default. Enable sorting only when this dropdown has a meaningful order.',
  'settings.customization.custom-fields.editor.dropdown-sort.disabled':
    'Disabled',
  'settings.customization.custom-fields.editor.dropdown-sort.alphabetical':
    'Alphabetical',
  'settings.customization.custom-fields.editor.dropdown-sort.numeric':
    'Numeric',
  'settings.customization.custom-fields.editor.dropdown-sort.option-order':
    'Configured option order',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display':
    'Collapsed Display',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display-desc':
    'Choose how multiselect values render when Trade Log expanded mode is off',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.count':
    'Count badge',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.values':
    'Value list',
  'settings.customization.custom-fields.editor.validation': 'Validation',
  'settings.customization.custom-fields.editor.validation-desc':
    'Field validation rules',
  'settings.customization.custom-fields.editor.validation.required':
    'Required Field',
  'settings.customization.custom-fields.editor.validation.required-desc':
    'Make this field mandatory',
  'settings.customization.custom-fields.editor.validation.min-length':
    'Minimum Length',
  'settings.customization.custom-fields.editor.validation.min-length-desc':
    'Minimum number of characters',
  'settings.customization.custom-fields.editor.validation.no-min': 'No minimum',
  'settings.customization.custom-fields.editor.validation.max-length':
    'Maximum Length',
  'settings.customization.custom-fields.editor.validation.max-length-desc':
    'Maximum number of characters',
  'settings.customization.custom-fields.editor.validation.no-max': 'No maximum',
  'settings.customization.custom-fields.editor.validation.min-value':
    'Minimum Value',
  'settings.customization.custom-fields.editor.validation.min-value-desc':
    'Minimum allowed number',
  'settings.customization.custom-fields.editor.validation.max-value':
    'Maximum Value',
  'settings.customization.custom-fields.editor.validation.max-value-desc':
    'Maximum allowed number',
  'settings.customization.custom-fields.editor.options': 'Options',
  'settings.customization.custom-fields.editor.options-desc':
    'Available choices for this field',
  'settings.customization.custom-fields.editor.add-option': 'Add New Option',
  'settings.customization.custom-fields.editor.add-option-desc':
    'Enter a new choice',
  'settings.customization.custom-fields.editor.add-option-placeholder':
    'Enter new option',
  'settings.customization.custom-fields.editor.allow-create':
    'Allow Creating New Options',
  'settings.customization.custom-fields.editor.allow-create-desc':
    'Users can create new options when using this field in trade forms',
  'settings.customization.custom-fields.editor.save': 'Save Field',
  'settings.customization.custom-fields.editor.delete': 'Delete Field',

  
  'settings.customization.custom-fields.type.text': 'Text',
  'settings.customization.custom-fields.type.number': 'Number',
  'settings.customization.custom-fields.type.date': 'Date',
  'settings.customization.custom-fields.type.datetime': 'Date & Time',
  'settings.customization.custom-fields.type.time': 'Time',

  
  'settings.customization.custom-fields.error.cannot-save':
    'Cannot save field: {error}',
  'settings.customization.custom-fields.error.duplicate-key':
    'A field with this frontmatter key already exists',
  'settings.customization.custom-fields.error.save-failed':
    "Couldn't save the field.",
  'settings.customization.custom-fields.notice.import-summary':
    'Imported {validCount} valid fields out of {totalCount} total',

  
  'settings.customization.custom-fields.delete.confirm-message':
    'Are you sure you want to delete the custom field "{fieldLabel}"?',
  'settings.customization.custom-fields.delete.cannot-undo':
    'This action cannot be undone.',

  
  'settings.customization.custom-fields.convert.action':
    'Convert {fieldLabel} to Rating',
  'settings.customization.custom-fields.convert.title':
    'Convert {fieldLabel} to Rating',
  'settings.customization.custom-fields.convert.editor-name': 'Built-in Rating',
  'settings.customization.custom-fields.convert.editor-desc':
    "Journalit has a star rating for every trade. Move each trade's {fieldLabel} value into it.",
  'settings.customization.custom-fields.convert.intro':
    "Each trade's {fieldLabel} value becomes its star rating. Your {fieldLabel} values stay until you remove the field.",
  'settings.customization.custom-fields.convert.empty':
    'No trades have a {fieldLabel} value.',
  'settings.customization.custom-fields.convert.scale-label':
    '{fieldLabel} scale',
  'settings.customization.custom-fields.convert.scale-out-of': 'Out of {max}',
  'settings.customization.custom-fields.convert.scale-custom': 'Custom',
  'settings.customization.custom-fields.convert.scale-custom-max':
    'Highest value',
  'settings.customization.custom-fields.convert.table':
    '{fieldLabel} values and their ratings',
  'settings.customization.custom-fields.convert.col-trades': 'Trades',
  'settings.customization.custom-fields.convert.value-rating':
    'Rating for {value}',
  'settings.customization.custom-fields.convert.skip': 'Not converted',
  'settings.customization.custom-fields.convert.unreadable.one':
    "{count} trade has a value that can't be read as a rating and won't be converted.",
  'settings.customization.custom-fields.convert.unreadable.other':
    "{count} trades have a value that can't be read as a rating and won't be converted.",
  'settings.customization.custom-fields.convert.conflict.one':
    '{count} trade already has a different rating',
  'settings.customization.custom-fields.convert.conflict.other':
    '{count} trades already have a different rating',
  'settings.customization.custom-fields.convert.conflict-keep':
    'Keep their rating',
  'settings.customization.custom-fields.convert.conflict-overwrite':
    'Use {fieldLabel}',
  'settings.customization.custom-fields.convert.summary-rate.one':
    'Rates {count} trade',
  'settings.customization.custom-fields.convert.summary-rate.other':
    'Rates {count} trades',
  'settings.customization.custom-fields.convert.summary-done.one':
    '{count} already converted',
  'settings.customization.custom-fields.convert.summary-done.other':
    '{count} already converted',
  'settings.customization.custom-fields.convert.summary-skip.one':
    '{count} not converted',
  'settings.customization.custom-fields.convert.summary-skip.other':
    '{count} not converted',
  'settings.customization.custom-fields.convert.submit.one':
    'Rate {count} trade',
  'settings.customization.custom-fields.convert.submit.other':
    'Rate {count} trades',
  'settings.customization.custom-fields.convert.continue': 'Continue',
  'settings.customization.custom-fields.convert.progress':
    'Rating trades: {done} of {total}',
  'settings.customization.custom-fields.convert.done.one':
    'Rated {count} trade.',
  'settings.customization.custom-fields.convert.done.other':
    'Rated {count} trades.',
  'settings.customization.custom-fields.convert.changed.one':
    "{count} trade changed after you opened this dialog and wasn't touched. Open it again to include it.",
  'settings.customization.custom-fields.convert.changed.other':
    "{count} trades changed after you opened this dialog and weren't touched. Open it again to include them.",
  'settings.customization.custom-fields.convert.failed.one':
    "{count} trade couldn't be updated:",
  'settings.customization.custom-fields.convert.failed.other':
    "{count} trades couldn't be updated:",
  'settings.customization.custom-fields.convert.remove-title':
    'Remove {fieldLabel}?',
  'settings.customization.custom-fields.convert.remove-desc.one':
    'Deletes {fieldLabel} from the {count} trade whose rating now holds it, then deletes the field.',
  'settings.customization.custom-fields.convert.remove-desc.other':
    'Deletes {fieldLabel} from the {count} trades whose rating now holds it, then deletes the field.',
  'settings.customization.custom-fields.convert.remove-keeps.one':
    "{count} trade keeps its {fieldLabel} value because it wasn't converted.",
  'settings.customization.custom-fields.convert.remove-keeps.other':
    "{count} trades keep their {fieldLabel} value because it wasn't converted.",
  'settings.customization.custom-fields.convert.remove-confirm.one':
    'Delete {fieldLabel} from {count} trade and delete the field?',
  'settings.customization.custom-fields.convert.remove-confirm.other':
    'Delete {fieldLabel} from {count} trades and delete the field?',
  'settings.customization.custom-fields.convert.remove-views':
    'Trade Log columns, filters and layout blocks that use {fieldLabel} stop showing it.',
  'settings.customization.custom-fields.convert.remove': 'Remove {fieldLabel}',
  'settings.customization.custom-fields.convert.remove-progress':
    'Removing {fieldLabel}: {done} of {total}',
  'settings.customization.custom-fields.convert.removed':
    '{fieldLabel} was removed. Your ratings are kept.',
  'settings.customization.custom-fields.convert.remove-incomplete':
    "Some trades weren't updated, so {fieldLabel} was kept. Open this again to finish removing it.",
  'settings.customization.custom-fields.convert.remove-field-failed':
    "{fieldLabel} was removed from every trade, but the field couldn't be deleted. Delete it from Custom Trade Fields.",
  'settings.customization.custom-fields.convert.field-changed':
    '{fieldLabel} was changed or deleted elsewhere, so the remaining trades were not updated. Open this again to continue.',

  
  'settings.customization.custom-fields.reset.confirm-message':
    'Are you sure you want to delete ALL custom fields?',

  
  'settings.customization.custom-fields.saved-options.title':
    'Saved Custom Options',
  'settings.customization.custom-fields.saved-options.description':
    'Manage options that users have created for custom fields',
  'settings.customization.custom-fields.saved-options.delete-error':
    "Couldn't delete the option.",
  'settings.customization.custom-fields.saved-options.clear-error':
    "Couldn't clear the options.",

  
  'settings.customization.custom-fields.option.delete-confirm':
    'Are you sure you want to delete the option "{optionName}"?',
  'settings.customization.custom-fields.option.clear-confirm':
    'Are you sure you want to delete ALL saved options for "{fieldLabel}"?',

  
  
  
  'settings.customization.review-fields': 'Review fields',
  'settings.customization.review-fields.description':
    'Create custom fields for review notes. These fields are stored under reviewCustomFields and can later be inherited across monthly, weekly, and daily reviews.',
  'settings.customization.review-fields.title': 'Review Fields ({count})',
  'settings.customization.review-fields.manage-desc':
    'Manage custom fields for review notes',
  'settings.customization.review-fields.no-fields':
    'No custom review fields defined yet',
  'settings.customization.review-fields.no-fields-desc':
    'Review fields will be used by review-note widgets and will not appear in the trade form or Trade Log.',
  'settings.customization.review-fields.add-button': 'Add Review Field',
  'settings.customization.review-fields.delete-all-button':
    'Delete All Review Fields',
  'settings.customization.review-fields.add-new': 'Add New Review Field',
  'settings.customization.review-fields.edit-field-with-name':
    'Edit “{fieldLabel}”',
  'settings.customization.review-fields.configure-desc':
    'Configure your review field settings below',
  'settings.customization.review-fields.actions-desc':
    'Manage your custom review fields',
  'settings.customization.review-fields.default-label': 'New Review Field',
  'settings.customization.review-fields.unknown-field': 'Unknown Review Field',
  'settings.customization.review-fields.field-summary':
    'Type: {type} • Reviews: {reviews}',
  'settings.customization.review-fields.error.save-failed':
    "Couldn't save the review field.",
  'settings.customization.review-fields.delete.confirm-message':
    'Are you sure you want to delete the custom review field "{fieldLabel}"?',
  'settings.customization.review-fields.reset.confirm-message':
    'Are you sure you want to delete ALL custom review fields?',
  'settings.customization.review-fields.editor.title':
    'Review Field Configuration',
  'settings.customization.review-fields.editor.label-desc':
    'Display name for this review field',
  'settings.customization.review-fields.editor.label-placeholder':
    'Enter review field label',
  'settings.customization.review-fields.editor.key': 'Review Field Key',
  'settings.customization.review-fields.editor.key-desc':
    'This key will be stored inside review note frontmatter at',
  'settings.customization.review-fields.editor.type-desc':
    'Type of review field input',
  'settings.customization.review-fields.editor.description': 'Description',
  'settings.customization.review-fields.editor.description-desc':
    'Optional help text for this review field',
  'settings.customization.review-fields.editor.description-placeholder':
    'Explain how this field should be used',
  'settings.customization.review-fields.editor.placeholder-desc':
    'Optional placeholder text shown when entering a local review value',
  'settings.customization.review-fields.editor.placeholder-input':
    'Enter review field placeholder',

  'settings.customization.review-fields.editor.group': 'Field Group',
  'settings.customization.review-fields.editor.group-desc':
    'Choose the review field group this field belongs to.',
  'settings.customization.review-fields.groups.add-button': 'Add Group',
  'settings.customization.review-fields.groups.default-name': 'New Group',
  'settings.customization.review-fields.groups.untitled': 'Untitled Group',
  'settings.customization.review-fields.groups.ungrouped': 'Ungrouped',
  'settings.customization.review-fields.groups.field-count': '{count} fields',
  'settings.customization.review-fields.groups.empty':
    'No fields in this group yet.',
  'settings.customization.review-fields.groups.rename-prompt': 'Group name',
  'settings.customization.review-fields.groups.delete-message':
    'Delete the review field group "{groupName}"?',
  'settings.customization.review-fields.groups.delete-note':
    'Fields in this group will become ungrouped. Their saved review values are not deleted.',
  'settings.customization.review-fields.groups.error.duplicate':
    'A review field group with this name already exists.',
  'settings.customization.review-fields.groups.error.save-failed':
    "Couldn't save the review field group.",
  'settings.customization.review-fields.editor.compact': 'Compact Display',
  'settings.customization.review-fields.editor.compact-desc':
    'Prefer compact rendering when this field appears in review widgets',
  'settings.customization.review-fields.editor.appears-on': 'Appears On',
  'settings.customization.review-fields.editor.appears-on-desc':
    'Review note types that can show this field',
  'settings.customization.review-fields.editor.editable-on': 'Editable On',
  'settings.customization.review-fields.editor.editable-on-desc':
    'Review note types where users can enter a local value',
  'settings.customization.review-fields.editor.inherit-to': 'Inherited Into',
  'settings.customization.review-fields.editor.inherit-to-desc':
    'Lower review note types that can display inherited values from this field',
  'settings.customization.review-fields.editor.inheritance':
    'Enable Inheritance',
  'settings.customization.review-fields.editor.inheritance-desc':
    'Allow this field to be read from higher-timeframe review notes',
  'settings.customization.review-fields.editor.inheritance-mode':
    'Inheritance Mode',
  'settings.customization.review-fields.editor.inheritance-mode-desc':
    'Controls whether child reviews show inherited values, local values, or both',
  'settings.customization.review-fields.editor.sources': 'Inheritance Sources',
  'settings.customization.review-fields.editor.sources-desc':
    'Higher-timeframe review types this field can inherit from',

  'settings.customization.review-fields.editor.options-desc':
    'Available choices for this review field',
  'settings.customization.review-fields.editor.allow-create-desc':
    'Users can create new options when using this field in review notes',
  'settings.customization.review-fields.editor.save': 'Save Review Field',
  'settings.customization.review-fields.editor.delete': 'Delete Review Field',
  'settings.customization.review-fields.inheritance-mode.inherit-only':
    'Inherited only',
  'settings.customization.review-fields.inheritance-mode.local-only':
    'Local only',
  'settings.customization.review-fields.inheritance-mode.inherit-and-local':
    'Inherited and local',

  
  
  
  'onboarding.welcome.title': 'Welcome to Journalit',
  'onboarding.welcome.subtitle': 'A trading journal that lives on your device.',
  'onboarding.welcome.cta': 'Set up my journal',
  'onboarding.welcome.chart.week': 'Week {count}',
  'onboarding.view.title': 'Journalit Onboarding',

  

  

  
  
  
  'onboarding.common.continue': 'Continue',
  'onboarding.common.close': 'Close',

  'onboarding.features.badge.pro': 'PRO',

  
  
  

  
  
  

  
  'onboarding.features.graphic.syncing': 'Syncing trades...',
  'onboarding.features.graphic.complete': 'Sync complete',
  'onboarding.features.graphic.direction.long': 'LONG',
  'onboarding.features.graphic.direction.short': 'SHORT',
  'onboarding.features.graphic.status.win': 'WIN',
  'onboarding.features.graphic.status.loss': 'LOSS',

  
  
  
  'onboarding.activation.title': 'Sign In to Journalit',

  'onboarding.activation.status.initializing':
    'Generating your authentication code...',

  'onboarding.activation.status.error': 'Sign-In Failed',
  'onboarding.activation.error.init':
    'Unable to start sign-in. Please check your internet connection and try again.',
  'onboarding.activation.error.denied':
    'Sign-in was denied. You can sign in later from settings.',
  'onboarding.activation.error.expired':
    'Authentication code expired. Please restart the sign-in process.',
  'onboarding.activation.error.generic': 'Something went wrong. Try again.',
  'onboarding.activation.error.save':
    "Couldn't save your sign-in. Restart the plugin and sign in again.",
  'onboarding.activation.error.connection':
    'Connection lost. Please check your internet and try again.',
  'onboarding.activation.notice.invalid-url':
    "This activation link isn't valid. Contact support.",

  'onboarding.activation.notice.popup-blocked-manual':
    'Please open this URL in your browser: {url}',
  'onboarding.activation.notice.copy-code-failed':
    "Couldn't copy the code. Copy it manually.",
  'onboarding.activation.label.code': 'Your authentication code',
  'onboarding.activation.button.copy': 'Copy code',
  'onboarding.activation.button.copy-link': 'Copy link',
  'onboarding.activation.button.copied': 'Copied!',
  'onboarding.activation.step.open-browser': 'Click below to open your browser',
  'onboarding.activation.step.enter-code': 'Enter your authentication code',
  'onboarding.activation.step.complete-signin': 'Complete sign-in',
  'onboarding.activation.step.return-here':
    'Return here for automatic completion',
  'onboarding.activation.button.open-browser': 'Open Browser to Sign In',
  'onboarding.activation.waiting.title': 'Waiting for sign-in...',
  'onboarding.activation.waiting.hint': 'This usually takes less than a minute',
  'onboarding.activation.success.title': 'Sign In Complete!',

  'onboarding.notice.complete-failed':
    "Couldn't save that onboarding is finished.",
  'onboarding.notice.completed': 'Your journal is set up. Onboarding complete.',
  'onboarding.familiarity.title': 'Have you used Obsidian before?',
  'onboarding.familiarity.subtitle':
    "Journalit runs inside Obsidian. If it's new to you, we'll show only what you need.",
  'onboarding.familiarity.option.yes.label': 'Yes, I know my way around',
  'onboarding.familiarity.option.yes.description': 'Skip the orientation.',
  'onboarding.familiarity.option.no.label': "No, I'm new to Obsidian",
  'onboarding.familiarity.option.no.description': 'One short screen, no tour.',
  'onboarding.orientation.title': 'Four things to know',
  'onboarding.orientation.subtitle': "That's all you need to use Journalit.",
  'onboarding.orientation.inside.title': 'Journalit runs inside Obsidian',
  'onboarding.orientation.inside.body':
    'No need to learn Obsidian first. This screen is a Journalit view.',
  'onboarding.orientation.sidebar.title': 'The sidebar is how you move around',
  'onboarding.orientation.sidebar.body':
    'Home, Dashboard, Trade Log and your reviews all live there.',
  'onboarding.orientation.sidebar.action': 'Show me the sidebar',
  'onboarding.orientation.sidebar.action-mobile': 'Open the sidebar',
  'onboarding.orientation.sidebar.hint':
    "That's it on the left. This screen stays open.",
  'onboarding.orientation.sidebar.hint-mobile':
    'It opens over this screen. Swipe or tap outside it to come back.',
  'onboarding.orientation.tabs.title': 'Views open as tabs',
  'onboarding.orientation.tabs.body':
    'Like this one. Switch between them at the top.',
  'onboarding.orientation.privacy.title': 'Your journal stays on your device',
  'onboarding.orientation.privacy.body':
    "Notes, screenshots and reviews are your own files. Only trades you import or sync pass through Journalit's servers.",
  'onboarding.orientation.continue': 'Got it',
  'onboarding.data-source.title': 'Where are your trades right now?',
  'onboarding.data-source.subtitle':
    'Bring your history so your stats mean something from day one.',
  'onboarding.data-source.option.broker.label': 'On my broker or platform',
  'onboarding.data-source.option.broker.description':
    'Import what it exports, or connect it for auto-sync.',
  'onboarding.data-source.option.file.label': 'In my own spreadsheet',
  'onboarding.data-source.option.file.description':
    'A journal you keep in Excel, Google Sheets or CSV.',
  'onboarding.data-source.option.fresh.label':
    "Nowhere yet, I'm starting fresh",
  'onboarding.data-source.option.fresh.description':
    'Add trades as you take them.',
  'onboarding.data-source.option.sample.label':
    'Nowhere yet, let me explore a sample',
  'onboarding.data-source.option.sample.description':
    'Look around a ready-made journal before adding your own trades.',
  'onboarding.broker.title': 'Which broker or platform?',
  'onboarding.awaiting.sign-in.action': 'Sign in to continue',
  'onboarding.awaiting.sign-in.body':
    'Sign in or create a free Journalit account first. Your trades then land in your journal.',
  'onboarding.broker.badge.sync': 'Auto-sync',
  'onboarding.broker.search': 'Search brokers and platforms',
  'onboarding.broker.subtitle':
    "We'll pick the best way to bring your trades in.",
  'onboarding.broker.option.unlisted.label': "It's not listed",
  'onboarding.broker.option.metatrader4.label': 'MetaTrader 4',
  'onboarding.broker.option.metatrader5.label': 'MetaTrader 5',
  'onboarding.broker.request.title': 'Not listed yet? Tell us which broker',
  'onboarding.broker.request.body':
    'New brokers are added on request. Tell us which one (an export sample helps); until then a file export can be mapped by hand.',
  'onboarding.broker.request.discord': 'Request it on Discord',
  'onboarding.broker.request.continue': 'Continue with manual import',
  'onboarding.broker.loading': 'Checking supported brokers...',
  'onboarding.broker.offline':
    "Couldn't load the full list. You can still connect a supported broker or import a file.",
  'onboarding.personalise.title': 'A few quick choices',
  'onboarding.personalise.subtitle':
    'We personalise Journalit based on your answers.',
  'onboarding.personalise.style.question': 'How do you trade?',
  'onboarding.personalise.style.scalping': 'Many trades a day',
  'onboarding.personalise.style.intraday':
    'A few trades a day, nothing overnight',
  'onboarding.personalise.style.swing': 'Held for days or weeks',
  'onboarding.personalise.style.position': 'Held for weeks or months',
  'onboarding.personalise.account.question': 'What kind of account?',
  'onboarding.personalise.account.personal': 'Personal',
  'onboarding.personalise.account.practice': 'Demo or practice',
  'onboarding.personalise.account.prop': 'Prop-firm challenge or funded',
  'onboarding.personalise.asset.question': 'What do you mainly trade?',
  'onboarding.personalise.asset.stock': 'Stocks',
  'onboarding.personalise.asset.futures': 'Futures',
  'onboarding.personalise.asset.forex': 'Forex',
  'onboarding.personalise.asset.crypto': 'Crypto',
  'onboarding.personalise.asset.options': 'Options',
  'onboarding.personalise.asset.mixed': 'A mix',
  'onboarding.first-trade.title': 'Add your first trade',
  'onboarding.first-trade.subtitle':
    'Your journal is ready. Log a trade and Journalit starts working from it.',
  'onboarding.first-trade.cta': 'Add my first trade',
  'onboarding.first-trade.sample': 'Explore with sample data',
  'onboarding.preparing-sample.title': 'Getting your sample journal ready',
  'onboarding.preparing-sample.body':
    'This only takes a few seconds. Obsidian may feel a little slow while the notes are being written.',
  'onboarding.preparing-sample.starting': 'Starting…',
  'onboarding.preparing-sample.hint':
    'You can remove the sample journal at any time from its badge in the corner.',
  'onboarding.preparing-sample.failed.title':
    'The sample journal could not be built',
  'onboarding.preparing-sample.failed.body':
    'You can try again, or pick another way to start.',
  'onboarding.preparing-sample.retry': 'Try again',
  'onboarding.sample-exploring.title': "You're exploring the sample journal",
  'onboarding.sample-exploring.body':
    "Take your time. When you exit the sample, we'll pick up here: personalise your own journal and add your first trade.",
  'onboarding.sample-exploring.exit': 'Exit the sample and continue',
  'onboarding.sample-exploring.failed.title':
    'The sample journal could not be restored',
  'onboarding.sample-exploring.failed.body':
    'Exit the sample to remove what is left of it, then continue setting up your own journal.',
  'onboarding.awaiting.first-sync.title': 'Finish connecting your broker',
  'onboarding.awaiting.first-sync.body':
    'Complete the connection in Settings > Trade Sync. Once your first trades sync, this setup closes on its own.',
  'onboarding.awaiting.first-sync.action': 'Open Trade Sync',
  'onboarding.awaiting.first-import.title': 'Import your file',
  'onboarding.awaiting.first-import.body':
    'Finish the import in the Trade Import tab. Once your first trades are in, this setup closes on its own.',
  'onboarding.awaiting.first-import.action': 'Open Trade Import',
  'onboarding.awaiting.first-import.signed-out-body':
    'Preview your trades without an account. Your first import is free, and you only sign in when you save it.',
  'onboarding.awaiting.first-trade.title': 'Save your first trade',
  'onboarding.awaiting.first-trade.body':
    'Once your first trade is saved, this setup closes on its own.',
  'onboarding.awaiting.first-trade.action': 'Add a trade',
  'onboarding.awaiting.change-route': 'Choose a different way',
  'onboarding.notice.personalise-failed':
    "Couldn't apply your setup choices. You can adjust them later in Settings.",
  'onboarding.notice.trade-sync-open-failed': "Couldn't open Trade Sync.",
  'onboarding.notice.skip-failed': "Couldn't save that onboarding was skipped.",

  
  
  

  
  
  
  
  'widget.goals.title.daily': 'Daily Goals',
  'widget.goals.title.weekly': 'Weekly Goals',
  'widget.goals.title.monthly': 'Monthly Goals',
  'widget.goals.title.quarterly': 'Quarterly Goals',
  'widget.goals.title.yearly': 'Yearly Goals',
  'widget.goals.title.default': 'Goals',
  'widget.goals.tooltip.daily':
    'Items added here only apply to this day. For recurring items on all new DRCs, go to Settings > Reviews.',
  'widget.goals.tooltip.weekly':
    'Items added here only apply to this week. For recurring items on all new weekly reviews, go to Settings > Reviews.',
  'widget.goals.tooltip.monthly':
    'Items added here only apply to this month. For recurring items on all new monthly reviews, go to Settings > Reviews.',
  'widget.goals.tooltip.quarterly':
    'Items added here only apply to this quarter. For recurring items on all new quarterly reviews, go to Settings > Reviews.',
  'widget.goals.tooltip.yearly':
    'Items added here only apply to this year. For recurring items on all new yearly reviews, go to Settings > Reviews.',
  'widget.goals.completed': '{completed}/{total} completed',
  'widget.goals.placeholder': 'Add a new goal...',
  'widget.goals.empty.preview': 'No goals configured',
  'widget.goals.empty.default': 'No goals set. Add one below.',
  'widget.goals.invalid-context':
    'Goals widget requires a review note (DRC, Weekly, Monthly, Quarterly, or Yearly)',
  'widget.goals.aria.edit': 'Edit goal',
  'widget.goals.aria.delete': 'Delete goal',

  
  'review.header.guide.intro.title': 'Your review starts here',
  'review.header.guide.intro.description':
    'Everything you need to navigate and manage this review is in the header.',
  'review.header.guide.reviewed.title': 'Mark as reviewed',
  'review.header.guide.reviewed.description':
    'Click the circle to mark this note as reviewed. Click again to undo.',
  'review.header.guide.dates.title': 'Jump between reviews',
  'review.header.guide.dates.description':
    'Click a date label, like June or 2026, to open its review note.',
  'review.header.guide.controls.title': 'Filter, layout & navigation',
  'review.header.guide.controls.description':
    'Use the funnel to filter trades, Switch Layout to change the note layout, and Previous / Next to move between review periods.',
  'widget.header.name': 'Header',

  'widget.header.invalid-context':
    "Invalid frontmatter: requires 'type' (drc/weekly-review/monthly-review/quarterly-review/trade) and date field ('date' for reviews, 'entryTime' for trades)",
  'widget.header.aria.mark-reviewed': 'Click to mark as reviewed',
  'widget.header.aria.mark-not-reviewed': 'Click to mark as not reviewed',
  'widget.header.unknown-instrument': 'Unknown',
  'widget.header.week': 'Week {number}',
  'widget.header.quarter': 'Q{number}',
  'widget.header.drc': 'DRC',
  'widget.header.nav.prev': 'Prev',
  'widget.header.nav.next': 'Next',
  
  
  'widget.header.month.0': 'January',
  'widget.header.month.1': 'February',
  'widget.header.month.2': 'March',
  'widget.header.month.3': 'April',
  'widget.header.month.4': 'May',
  'widget.header.month.5': 'June',
  'widget.header.month.6': 'July',
  'widget.header.month.7': 'August',
  'widget.header.month.8': 'September',
  'widget.header.month.9': 'October',
  'widget.header.month.10': 'November',
  'widget.header.month.11': 'December',
  
  'widget.header.month-short.0': 'Jan',
  'widget.header.month-short.1': 'Feb',
  'widget.header.month-short.2': 'Mar',
  'widget.header.month-short.3': 'Apr',
  'widget.header.month-short.4': 'May',
  'widget.header.month-short.5': 'Jun',
  'widget.header.month-short.6': 'Jul',
  'widget.header.month-short.7': 'Aug',
  'widget.header.month-short.8': 'Sep',
  'widget.header.month-short.9': 'Oct',
  'widget.header.month-short.10': 'Nov',
  'widget.header.month-short.11': 'Dec',

  
  'widget.picker.placeholder': 'Select a widget...',
  'widget.picker.search-placeholder': 'Search widgets...',
  'widget.picker.search-label': 'Search widgets',
  'widget.picker.clear-search': 'Clear widget search',
  'widget.picker.results-label': 'Available widgets',
  'widget.picker.no-results': 'No widgets match your search',

  
  'widget.category.charts': 'Charts',
  'widget.category.statistics': 'Statistics',
  'widget.category.content': 'Content',
  'widget.category.tables': 'Tables',
  'widget.category.layout': 'Layout',

  
  'widget.goals.name': 'Goals',
  'widget.goals.description': 'Daily goals with completion checkboxes',
  'widget.review.name': 'Review',
  'widget.review.description': 'Mental and technical performance grades',
  'widget.review-context-fields.name': 'Review Context Fields',
  'widget.review-context-fields.description':
    'Editable custom context fields for review notes',
  'widget.review-context-fields.group.default': 'Review Context',

  'widget.review-context-fields.empty-title':
    'No review context fields configured for this review type.',
  'widget.review-context-fields.empty-desc':
    'Create review custom fields in settings to capture bias, focus, intent, and other planning context.',
  'widget.review-context-fields.configure': 'Configure Review Fields',
  'widget.review-context-fields.service-unavailable':
    'Review custom fields are not available yet.',
  'widget.review-context-fields.unsupported-type':
    'Unsupported review field type.',
  'widget.review-context-fields.source-missing':
    'This parent review does not exist yet.',
  'widget.review-context-fields.source-invalid':
    'This parent review exists but is not a valid review note.',
  'widget.review-context-fields.source-empty':
    'No inherited values are filled in this parent review yet.',
  'widget.review-context-fields.input-placeholder': 'Add {field}',
  'widget.review-context-fields.expand-all': 'Expand all timeframes',
  'widget.review-context-fields.collapse-all': 'Collapse timeframes',
  'widget.review-context-fields.show-all': 'Show all {count}',
  'widget.review-context-fields.show-less': 'Show less',
  'widget.review-context-fields.show-source': 'Show {source}',
  'widget.review-context-fields.hide-source': 'Hide {source}',

  'widget.review.title': 'Performance Review',
  'widget.review.mental-game': 'Mental Game',
  'widget.review.technical-game': 'Technical Game',
  'widget.review.star-hint':
    'Click for a full star, click again for a half star',
  'widget.review.invalid-context':
    "Review widget requires a DRC or Weekly Review note (frontmatter type: 'drc' or 'weekly-review')",
  'widget.checklist.name': 'Checklist',
  'widget.checklist.description': 'Pre-session preparation checklist',
  'widget.session-mistakes.name': 'Session Mistakes',
  'widget.session-mistakes.description':
    'Track end-of-session behavioral mistakes for the day',
  'widget.key-levels.name': 'Key Levels',
  'widget.key-levels.description': 'Important price levels to watch',
  'widget.market-bias.name': 'Market Bias',
  'widget.market-bias.description':
    'Set a long, neutral, or short bias for the day or week',
  'widget.market-bias.title.day': 'Daily Bias',
  'widget.market-bias.title.week': 'Weekly Bias',
  'widget.market-bias.tooltip':
    "Switch between one overall bias and one per ticker in this widget's settings in the Layout Builder.",
  'widget.market-bias.overall.day': 'Your bias today',
  'widget.market-bias.overall.week': 'Your bias this week',
  'widget.market-bias.long': 'Long',
  'widget.market-bias.neutral': 'Neutral',
  'widget.market-bias.short': 'Short',
  'widget.market-bias.row-aria': 'Bias for {row}',
  'widget.market-bias.save-failed': "Couldn't save your bias.",
  'widget.market-bias.invalid-context':
    'This widget is only available in DRCs and Weekly reviews',
  'widget.trade-plans.name': 'Trade Plans',
  'widget.trade-plans.description':
    'Plan the trades you want to take that day or week, and resolve each one',
  'widget.trade-plans.title.day': 'Trade plans',
  'widget.trade-plans.title.week': 'Trade plans for the week',
  'widget.trade-plans.add': 'Add plan',
  'widget.trade-plans.link-trade': 'Link trade',
  'widget.trade-plans.empty.day': 'No plans for this day',
  'widget.trade-plans.empty.week': 'No plans for this week',
  'widget.trade-plans.more-setups': '{count} more: {setups}',
  'widget.trade-plans.planned-on': 'Planned {day}',
  'widget.trade-plans.level.entry': 'Entry {price}',
  'widget.trade-plans.level.stop': 'Stop {price}',
  'widget.trade-plans.level.target': 'Target {price}',
  'widget.trade-plans.open-plan': 'Open plan {name}',
  'widget.trade-plans.invalid-context':
    'This widget is only available in DRCs and Weekly reviews',
  'templateEditor.widget.market-bias.bias-for': 'Bias for',
  'templateEditor.widget.market-bias.bias-for.overall': 'One overall bias',
  'templateEditor.widget.market-bias.bias-for.tickers': 'Each ticker',
  'templateEditor.widget.market-bias.tickers': 'Tickers',
  'templateEditor.widget.market-bias.tickers-placeholder':
    'Type a ticker and press Enter',
  'templateEditor.widget.market-bias.tickers-empty':
    'Add a ticker. Until then the widget shows one overall bias.',
  'actions.review.market-bias': 'Market bias: {value}',
  'actions.review.market-bias.clear': 'Clear the market bias',
  'widget.key-events.name': 'Key Events',
  'widget.key-events.description': 'Important events during the period',
  'widget.key-events.title': 'Key Events',
  'widget.key-events.tooltip':
    'Key events are saved to your Weekly Review and can be added or edited here in the DRC.',
  'widget.key-events.placeholder': 'Select or create event',
  'widget.key-events.color-label': 'Color:',
  'widget.key-events.color-aria': 'Select {color} color',
  'widget.key-events.day-label': 'Day:',
  'widget.key-events.currency-label': 'Currency:',
  'widget.key-events.time-label': 'Time:',
  'widget.key-events.field-unset': 'Not set',
  'widget.key-events.notes-placeholder': 'Notes about this event (optional)',
  'widget.key-events.notes-label': 'Notes',
  'widget.key-events.default-notes-tooltip':
    'Default notes are managed in Settings → Customisation → Events. Selecting an event here will auto-fill its saved default notes.',
  'widget.key-events.add-button': 'Add Event',
  'widget.key-events.today': 'Today',
  'widget.key-events.day-picker-label': 'Day',
  'widget.key-events.show-all-days': 'Show all week',
  'widget.key-events.show-one-day': 'Show one day',
  'widget.key-events.event-count.one': '{count} event',
  'widget.key-events.event-count.few': '{count} events',
  'widget.key-events.event-count.many': '{count} events',
  'widget.key-events.event-count.other': '{count} events',
  'widget.key-events.mark-no-news': 'No news',
  'widget.key-events.news-question': 'Any market-moving news today?',
  'widget.key-events.no-news': 'No relevant news today',
  'widget.key-events.clear-no-news': 'Clear no-news mark',
  'widget.key-events.empty-state': 'No key events for today',
  'widget.key-events.empty-state-sub': 'Add events in your Weekly Review',
  'widget.key-events.open-calendar-aria': 'Open Economic Calendar',
  'widget.key-events.restore-auto-import': 'Restore auto-imported events',
  'widget.key-events.restore-missing-events':
    'Restore missing events ({count})',
  'widget.missed-trades.name': 'Missed Trades',
  'widget.missed-trades.description': 'Trades you identified but did not take',
  'widget.images.name': 'Charts & Media',
  'widget.images.description': 'Media carousel with upload support',
  'widget.images.invalid-context':
    "Media widget requires a review note (type: 'drc', 'weekly-review', 'monthly-review', 'quarterly-review', or 'yearly-review')",
  'widget.images.alt-prefix': 'Review media',
  'widget.images.open-fullscreen': 'Open media {index} fullscreen',
  'widget.images.delete': 'Delete media',
  'widget.images.empty': 'No media',
  'widget.images.placeholder': 'Paste media URL or file path...',
  'widget.images.placeholder-add-more': 'Add more media...',
  'widget.images.notice-remove-failed':
    "Couldn't remove the media from this note.",
  'widget.mark-reviewed.name': 'Mark as Reviewed',
  'widget.mark-reviewed.description':
    'Banner to mark review as complete with timestamp',
  'widget.mark-reviewed.status.reviewed': 'REVIEWED',
  'widget.mark-reviewed.status.pending': 'PENDING REVIEW',
  'widget.mark-reviewed.button.undo': 'Undo',
  'widget.mark-reviewed.button.mark': 'Mark as Reviewed',

  
  'widget.pnl-chart.name': 'Equity Curve',
  'widget.pnl-chart.description': 'Cumulative profit/loss over time',
  'widget.drawdown-chart.name': 'Drawdown',
  'widget.drawdown-chart.description':
    'Closed-trade drawdown amount from the prior realized P&L high',
  'widget.directional-pnl.name': 'Directional P&L',
  'widget.directional-pnl.description': 'Long vs short performance comparison',
  'widget.directional-drawdown.name': 'Directional Realized Drawdown',
  'widget.directional-drawdown.description':
    'Separate long and short closed-trade drawdown amount curves',
  'widget.long-drawdown.name': 'Long Drawdown',
  'widget.long-drawdown.description':
    'Closed-trade drawdown amount curve for long trades only',
  'widget.short-drawdown.name': 'Short Drawdown',
  'widget.short-drawdown.description':
    'Closed-trade drawdown amount curve for short trades only',
  'widget.trades-chart.name': 'Trade P&L',
  'widget.trades-chart.description': 'P&L bar for each individual trade',
  'widget.trades-chart-daily.name': 'Daily P&L',
  'widget.trades-chart-daily.description': 'P&L aggregated by day',
  'widget.trades-chart-weekly.name': 'Weekly P&L',
  'widget.trades-chart-weekly.description': 'P&L aggregated by week',
  'widget.trades-chart-monthly.name': 'Monthly P&L',
  'widget.trades-chart-monthly.description': 'P&L aggregated by month',
  'widget.trades-chart-quarterly.name': 'Quarterly P&L',
  'widget.trades-chart-quarterly.description': 'P&L aggregated by quarter',

  
  'widget.stats.name': 'Stats Grid',
  'widget.stats.description': 'Key performance metrics in grid format',
  'widget.stats.no-trades': 'No closed trades for this period',
  'widget.stats.vs-prev': 'vs prev',
  'common.r-missing.title': 'No R for this trade',
  'common.r-missing.trade':
    "This trade has no risk amount, so its result can't be shown in R.",
  'common.r-missing.fix':
    'Add a risk amount, or set a default risk amount in Settings.',
  'common.r-coverage.partial':
    "Based on {valid} of {total} trades. Trades without a risk amount aren't counted in R.",
  'common.r-coverage.none':
    "No trades here have a risk amount, so there's no R to show.",
  'dashboard.r-coverage.no-comparison':
    'No change shown: the comparison period has no R value for this stat.',
  'dashboard.metrics.past-30d': 'past 30d',

  'widget.stats.net-pnl': 'Net P&L',
  'widget.stats.win-rate': 'Win Rate',
  'widget.stats.profit-factor': 'Profit Factor',
  'widget.stats.expectancy': 'Expectancy',
  'widget.stats.total-trades': 'Total Trades',
  'widget.stats.avg-win': 'Avg Win',
  'widget.stats.avg-loss': 'Avg Loss',
  'widget.stats.pl-ratio': 'P/L Ratio',
  'widget.account-breakdown.name': 'Account Breakdown',
  'widget.account-breakdown.description':
    'Compare performance across accounts in this review period',
  'widget.account-breakdown.empty': 'No closed trades for this period',
  'widget.account-breakdown.column.account': 'Account',
  'widget.account-breakdown.column.trades': 'Trades',
  'widget.account-breakdown.column.pnl': 'Net P&L',
  'widget.account-breakdown.column.win-rate': 'Win Rate',
  'widget.account-breakdown.column.profit-factor': 'Profit Factor',
  'widget.tag-performance.name': 'Tag Performance',
  'widget.tag-performance.description': 'Performance breakdown by trade tag',
  'widget.setup-performance.name': 'Setup Performance',
  'widget.setup-performance.description':
    'Performance breakdown by trading setup',
  'widget.best-worst-trades.name': 'Best/Worst Trades',
  'widget.best-worst-trades.description': 'Top winning and losing trades',
  'widget.best-worst.best-trade': 'Best Trade',
  'widget.best-worst.worst-trade': 'Worst Trade',
  'widget.best-worst.no-win-trades': 'No winning trades',
  'widget.best-worst.no-loss-trades': 'No losing trades',
  'widget.best-worst.best-month': 'Best Month',
  'widget.best-worst.worst-month': 'Worst Month',
  'widget.best-worst.no-profitable-months': 'No profitable months',
  'widget.best-worst.no-losing-months': 'No losing months',
  'widget.best-worst.n-trades': '{count} trades',
  'widget.best-worst.win-rate': '{rate}% win rate',
  'widget.best-worst-days.name': 'Best/Worst Days',
  'widget.best-worst-days.description': 'Highest and lowest P&L days',
  'widget.best-worst-days.best-day': 'Best Day',
  'widget.best-worst-days.worst-day': 'Worst Day',
  'widget.best-worst-days.no-profitable-days': 'No profitable days',
  'widget.best-worst-days.no-losing-days': 'No losing days',
  'widget.best-worst-days.trade-count.one': '{count} trade',
  'widget.best-worst-days.trade-count.few': '{count} trades',
  'widget.best-worst-days.trade-count.many': '{count} trades',
  'widget.best-worst-days.trade-count.other': '{count} trades',
  'widget.best-worst-days.win-rate': '{rate}% win rate',
  'widget.best-worst-days.invalid-context':
    'This widget is only available in Weekly and Monthly reviews',

  
  'widget.position-size.title': 'Position Size',
  'widget.position-size.save-defaults': 'Save as default',
  'widget.position-size.reset-defaults': 'Reset to defaults',
  'widget.position-size.stock-crypto': 'Stock/Crypto',
  'widget.position-size.futures': 'Futures',
  'widget.position-size.forex': 'Forex',
  'widget.position-size.account-balance': 'Account Balance',
  'widget.position-size.risk-percent': 'Risk %',
  'widget.position-size.entry-price': 'Entry Price',
  'widget.position-size.profit-target-optional': 'Profit Target (optional)',
  'widget.position-size.currency-pair': 'Currency Pair',
  'widget.position-size.stop-loss-pips': 'Stop Loss (pips)',
  'widget.position-size.target-pips-optional': 'Target (pips, optional)',
  'widget.position-size.placeholder.example': 'e.g., {value}',
  'widget.position-size.enter-values': 'enter values',
  'widget.position-size.risk': 'Risk',
  'widget.position-size.reward': 'Reward',
  'widget.position-size.stop': 'stop',
  'widget.position-size.pts': 'pts',
  'widget.position-size.mini': 'mini',
  'widget.position-size.pip-value-info':
    'Pip value: ${value} (standard lot) | Pip size: {size}',
  'widget.position-size.futures-info': '${dollar}/pt | Tick: {size} = ${value}',
  'widget.position-size.investment-dollar': 'Investment ($)',
  'widget.position-size.investment': 'Investment',
  'widget.best-worst-weeks.name': 'Best/Worst Weeks',
  'widget.best-worst-weeks.description': 'Highest and lowest P&L weeks',
  'widget.best-worst-weeks.best-week': 'Best Week',
  'widget.best-worst-weeks.worst-week': 'Worst Week',
  'widget.best-worst-weeks.no-profitable': 'No profitable weeks',
  'widget.best-worst-weeks.no-losing': 'No losing weeks',
  'widget.best-worst-weeks.week-name': 'Week {number} ({start} - {end})',
  'widget.best-worst-weeks.trade-count': '{count} trades',
  'widget.best-worst-weeks.win-rate': '{percent}% win rate',
  'widget.best-worst-weeks.invalid-context':
    'This widget is only available in Weekly, Monthly, Quarterly, and Yearly reviews',
  'widget.best-worst-months.name': 'Best/Worst Months',
  'widget.best-worst-months.description': 'Highest and lowest P&L months',
  'widget.best-worst-months.invalid-context':
    'This widget is only available in Quarterly and Yearly reviews',
  'widget.best-worst-quarters.name': 'Best/Worst Quarters',
  'widget.best-worst-quarters.description': 'Highest and lowest P&L quarters',
  'widget.best-worst-quarters.best-quarter': 'Best Quarter',
  'widget.best-worst-quarters.worst-quarter': 'Worst Quarter',
  'widget.best-worst-quarters.no-profitable': 'No profitable quarters',
  'widget.best-worst-quarters.no-losing': 'No losing quarters',
  'widget.best-worst-quarters.trade-count': '{count} trades',
  'widget.best-worst-quarters.win-rate': '{percent}% win rate',
  'widget.best-worst-quarters.invalid-context':
    'This widget is only available in Yearly reviews',
  'widget.technical-game.name': 'Technical Game',
  'widget.technical-game.description':
    'Weekly technical grade distribution from DRCs',
  'widget.mental-game.name': 'Mental Game',
  'widget.mental-game.description':
    'Weekly mental grade distribution from DRCs',
  'widget.demon-tracker.name': 'Demon Tracker',
  'widget.demon-tracker.description': 'Track recurring trading mistakes',

  
  'widget.trading-score.title': 'Trading Score',
  'widget.trading-score.no-data': 'No trade data',
  'widget.trading-score.breakdown-title': 'Score Breakdown',
  'widget.trading-score.close-breakdown': 'Close breakdown',
  'widget.trading-score.of-weeks': 'of {count}',
  'widget.trading-score.start-trading': 'Start trading to unlock your score',
  'widget.trading-score.one-week-down': '1 week down, keep going!',
  'widget.trading-score.weeks-to-unlock.one': '{count} more week to unlock',
  'widget.trading-score.weeks-to-unlock.few': '{count} more weeks to unlock',
  'widget.trading-score.weeks-to-unlock.many': '{count} more weeks to unlock',
  'widget.trading-score.weeks-to-unlock.other': '{count} more weeks to unlock',
  'widget.trading-score.trades-to-unlock.one': '{count} more trade to unlock',
  'widget.trading-score.trades-to-unlock.few': '{count} more trades to unlock',
  'widget.trading-score.trades-to-unlock.many': '{count} more trades to unlock',
  'widget.trading-score.trades-to-unlock.other':
    '{count} more trades to unlock',
  'widget.trading-score.collect-more-data':
    'Collect a bit more data to unlock your score',
  'widget.trading-score.trades-logged.one': '{count} trade logged',
  'widget.trading-score.trades-logged.few': '{count} trades logged',
  'widget.trading-score.trades-logged.many': '{count} trades logged',
  'widget.trading-score.trades-logged.other': '{count} trades logged',
  'widget.trading-score.trades-count': '{count} trades',
  'widget.trading-score.weight': 'Weight: {weight}%',
  'widget.trading-score.weeks-suffix': '· {weeks}w',
  'widget.trading-score.axis-aria': '{axis}: {score} points, {weight}% weight',
  
  'widget.trading-score.phase.insufficient': 'Insufficient Data',
  'widget.trading-score.phase.developing': 'Developing',
  'widget.trading-score.phase.established': 'Established',
  
  'widget.trading-score.axis.profitability': 'Profitability',
  'widget.trading-score.axis.riskManagement': 'Risk Management',
  'widget.trading-score.axis.execution': 'Execution',
  'widget.trading-score.axis.consistency': 'Consistency',
  'widget.trading-score.axis.returnConsistency': 'Return Consistency',
  'widget.trading-score.axis.experience': 'Experience',
  
  'widget.trading-score.axis.profitability.desc':
    'Measures profit factor and expectancy per trade',
  'widget.trading-score.axis.riskManagement.desc':
    'Measures max drawdown control and recovery ability',
  'widget.trading-score.axis.execution.desc':
    'Measures win rate and average win/loss ratio',
  'widget.trading-score.axis.consistency.desc':
    'Measures return stability and streak control',
  'widget.trading-score.axis.returnConsistency.desc':
    'Measures uniformity of take-profits and stop-losses',
  'widget.trading-score.axis.experience.desc':
    'Measures active trading weeks and consistency',

  
  'widget.trades.name': 'Trades',
  'widget.trades.description': 'List of trades with key details',
  'widget.trade-review.name': 'Trade Review',
  'widget.trade-review.description':
    'Review each trade with images, key facts, and configurable questions',
  'widget.trade-review.question.win-what-worked': 'What worked?',
  'widget.trade-review.placeholder.win-what-worked':
    'What did you execute well in this trade?',
  'widget.trade-review.question.win-repeatable': 'Was this repeatable?',
  'widget.trade-review.placeholder.win-repeatable':
    'What made this trade repeatable?',
  'widget.trade-review.question.key-lesson': 'Key lesson',
  'widget.trade-review.placeholder.key-lesson':
    'What should you remember from this trade?',
  'widget.trade-review.question.loss-what-went-wrong': 'What went wrong?',
  'widget.trade-review.placeholder.loss-what-went-wrong':
    'What caused this loss?',
  'widget.trade-review.question.loss-valid-or-mistake':
    'Was this a valid loss or an execution mistake?',
  'widget.trade-review.placeholder.loss-valid-or-mistake':
    'Describe whether this was process-valid or avoidable.',
  'widget.trade-review.question.loss-avoid-next-time':
    'What will I avoid next time?',
  'widget.trade-review.placeholder.loss-avoid-next-time':
    'What specific behavior should change?',
  'widget.trade-review.question.be-managed-correctly':
    'Was this managed correctly?',
  'widget.trade-review.placeholder.be-managed-correctly':
    'Did the management match your plan?',
  'widget.trade-review.status.reviewed': 'Reviewed',
  'widget.trade-review.status.pending': 'Pending review',
  'widget.trade-review.image-alt-prefix': 'Trade review image',
  'widget.trade-review.no-image': 'No trade image',
  'widget.trade-review.placeholder.default': 'Write your thoughts...',
  'widget.trade-review.step-count': 'Question {current} of {total}',
  'widget.trade-review.step-follow-up': 'follow-up',
  'widget.trade-review.previous-question': 'Previous question',
  'widget.trade-review.next-question': 'Next question',
  'widget.trade-review.done-answering': 'Finish questions',
  'widget.trade-review.edit-answer': 'Edit answer: {question}',
  'widget.trade-review.no-answer': 'No answer',
  'widget.trade-review.summary': 'Summary',
  'widget.trade-review.finish': 'Finish',
  'widget.trade-review.back-to-summary': 'Back to summary',
  'widget.trade-review.not-answered-count': '{count} not answered',
  'widget.trade-review.all-answered': 'All answered',

  'widget.trade-review.open-trade-note': 'Open trade note',

  'widget.trade-review.field.entry': 'Entry',
  'widget.trade-review.field.exit': 'Exit',
  'widget.trade-review.field.duration': 'Duration',
  'widget.trade-review.field.risk': 'Risk',
  'widget.trade-review.field.account': 'Account',
  'widget.trade-review.field.setup': 'Setup',
  'widget.trade-review.field.mistakes': 'Mistakes',
  'widget.trade-review.field.tags': 'Tags',
  'widget.trade-review.more-context': 'More context',
  'widget.trade-review.field.position-size': 'Size',
  'widget.trade-review.field.stop-loss': 'Stop loss',
  'widget.trade-review.field.take-profit': 'Take profit',
  'widget.trade-review.field.fees': 'Fees',
  'widget.trade-review.field.commission': 'Commission',
  'widget.trade-review.field.mae': 'MAE',
  'widget.trade-review.field.mfe': 'MFE',
  'widget.trade-review.field.thesis': 'Thesis',
  'widget.trade-review.field.notes': 'Notes',
  'widget.trade-review.field.custom-fields': 'Custom fields',
  'widget.trade-review.loading': 'Loading trade reviews...',
  'widget.trade-review.no-trades': 'No trades to review.',
  'widget.trade-review.time.open': 'Open',
  'widget.trade-review.fallback-title': 'Trade {index}',
  'widget.backtest-trades.name': 'Backtest Trades',
  'widget.backtest-trades.description':
    'List of backtest trades for this review period',
  'widget.breakdown-daily.name': 'Daily Summary',
  'widget.breakdown-daily.description': 'Performance table grouped by day',
  'widget.breakdown-weekly.name': 'Weekly Summary',
  'widget.breakdown-weekly.description': 'Performance table grouped by week',
  'widget.breakdown-monthly.name': 'Monthly Summary',
  'widget.breakdown-monthly.description': 'Performance table grouped by month',
  'widget.breakdown-quarterly.name': 'Quarterly Summary',
  'widget.breakdown-quarterly.description':
    'Performance table grouped by quarter',
  'widget.breakdown.empty.days-week': 'No trading days this week',
  'widget.breakdown.empty.weeks-month': 'No trading weeks this month',
  'widget.breakdown.empty.months-quarter': 'No trading months this quarter',
  'widget.breakdown.empty.quarters-year': 'No trading quarters this year',

  
  'widget.table.header.date': 'Date',
  'widget.table.header.week': 'Week',
  'widget.table.header.month': 'Month',
  'widget.table.header.quarter': 'Quarter',

  'widget.table.header.trades': 'Trades',
  'widget.table.header.pnl': 'P&L',
  'widget.table.header.win-rate': 'Win%',
  'widget.table.header.profit-factor': 'PF',
  'widget.table.header.tag': 'Tag',
  'widget.table.header.setup': 'Setup',
  'widget.table.header.a-games': 'A Games',
  'widget.table.header.b-games': 'B Games',
  'widget.table.header.c-games': 'C Games',
  'widget.table.header.rating': 'Rating',
  'widget.table.header.avg-rating': 'Avg Rating',

  
  'widget.demon-tracker.column.demon': 'DEMON',
  'widget.demon-tracker.column.occurrences': 'OCCURRENCES',
  'widget.demon-tracker.column.stop-trading': 'STOP TRADING',
  'widget.demon-tracker.period.this-week': 'this week',
  'widget.demon-tracker.period.this-month': 'this month',
  'widget.demon-tracker.period.this-quarter': 'this quarter',
  'widget.demon-tracker.period.this-year': 'this year',
  'widget.demon-tracker.empty.title': 'No mistakes tracked {period}',
  'widget.demon-tracker.empty.description':
    'Mistakes logged in your trades will appear here to help identify patterns',
  'widget.demon-tracker.summary.unique': 'Unique Mistakes:',
  'widget.demon-tracker.summary.total': 'Total Occurrences:',
  'widget.demon-tracker.summary.critical': 'Critical ({threshold}+):',

  
  'widget.markdown-zone.name': 'Markdown Zone',
  'widget.markdown-zone.description': 'Free-form markdown content area',
  'widget.markdown-header.name': 'Section Header',
  'widget.markdown-header.description':
    'Markdown heading (H1-H6) with custom text',

  
  
  
  'metric.netPnL.name': 'Net P&L',
  'metric.netPnL.description': 'Total profit and loss across all trades',
  'metric.winRate.name': 'Win Rate',
  'metric.winRate.description': 'Percentage of winning trades',
  'metric.profitFactor.name': 'Profit Factor',
  'metric.profitFactor.description': 'Ratio of gross profit to gross loss',
  'metric.sharpeRatio.name': 'Sharpe Ratio',
  'metric.calmarRatio.name': 'Calmar Ratio',
  'metric.calmarRatio.description':
    'Annualized return relative to max drawdown',
  'dashboard.calmarRatio.tooltip.formula':
    'Annualized return divided by maximum drawdown.',
  'dashboard.calmarRatio.unavailable.no-history':
    'No realized trade history yet.',
  'dashboard.calmarRatio.unavailable.capital':
    'Starting equity in the display currency is unavailable.',
  'dashboard.calmarRatio.unavailable.incomplete-history':
    'Some realized P&L is missing.',
  'dashboard.calmarRatio.unavailable.dates': 'Some trade dates are missing.',
  'dashboard.calmarRatio.unavailable.short-history':
    'Requires at least one day of history.',
  'dashboard.calmarRatio.unavailable.no-drawdown': 'No drawdown recorded yet.',
  'dashboard.calmarRatio.unavailable.non-positive-equity':
    'Equity reached zero or below.',
  'dashboard.calmarRatio.unavailable.non-finite':
    'The result is too large to calculate.',
  'dashboard.calmarRatio.unavailable.scope':
    'Select All Time and whole accounts only.',
  'dashboard.calmarRatio.unavailable.conversion':
    'Some currency conversions are unavailable.',
  'metric.sharpeRatio.description':
    'Average trade P&L relative to its volatility',
  'metric.expectancy.name': 'Expectancy',
  'metric.expectancy.description': 'Average amount won or lost per trade',
  'metric.maxDrawdown.name': 'Max Drawdown',
  'metric.maxDrawdown.description': 'Largest drop from a previous P&L high',
  'metric.bestDay.name': 'Best Day',
  'metric.bestDay.description': 'Highest single day P&L',
  'metric.largestWin.name': 'Largest Win',
  'metric.largestWin.description': 'Largest winning trade',
  'metric.largestLoss.name': 'Largest Loss',
  'metric.largestLoss.description': 'Largest losing trade',
  'metric.avgTradesPerDay.name': 'Avg Trades / Day',
  'metric.avgTradesPerDay.description':
    'Average closed trades per trading day with a trade (per session)',
  'metric.commissionAndFees.name': 'Commission & Fees',
  'metric.commissionAndFees.description': 'Total commission and fees paid',
  'metric.longestWinStreak.name': 'Best Streak',
  'metric.longestWinStreak.description':
    'Longest consecutive winning streak by exit date',
  'metric.longestLossStreak.name': 'Worst Streak',
  'metric.longestLossStreak.description':
    'Longest consecutive losing streak by exit date',
  'metric.numTrades.name': 'Total Trades',
  'metric.numTrades.description': 'Total number of closed trades',
  'metric.numWinTrades.name': 'Winning Trades',
  'metric.numWinTrades.description': 'Number of winning trades',
  'metric.numLossTrades.name': 'Losing Trades',
  'metric.numLossTrades.description': 'Number of losing trades',
  'metric.avgWin.name': 'Avg Win',
  'metric.avgWin.description': 'Average profit of winning trades',
  'metric.avgLoss.name': 'Avg Loss',
  'metric.avgLoss.description': 'Average loss of losing trades',
  'metric.avgRR.name': 'Avg RR (Payoff)',
  'metric.avgRR.description': 'Average win divided by average loss',
  'metric.avgRRRiskBased.name': 'Avg RR (R-Based)',
  'metric.avgRRRiskBased.description':
    'Average winning R vs losing R (needs stop data)',
  'metric.avgHoldTime.name': 'Avg Hold Time',
  'metric.avgHoldTime.description': 'Average time in all closed trades',
  'metric.avgWinHoldTime.name': 'Avg Win Hold Time',
  'metric.avgWinHoldTime.description': 'Average time in winning closed trades',
  'metric.avgLossHoldTime.name': 'Avg Loss Hold Time',
  'metric.avgLossHoldTime.description': 'Average time in losing closed trades',
  'metric.avgWinnerHeat.name': 'Avg Winner Heat',
  'metric.avgWinnerHeat.description': 'Average MAE on winning trades',
  'metric.winnerMaeP90.name': 'Winner MAE P90',
  'metric.winnerMaeP90.description': '90th percentile MAE on winning trades',
  'metric.winnerMaeMedian.name': 'Winner MAE Median',
  'metric.winnerMaeMedian.description': 'Median MAE on winning trades',
  'metric.avgLossHeat.name': 'Avg Loss Heat',
  'metric.avgLossHeat.description': 'Average MAE on losing trades',
  'metric.winnerAvgMfe.name': 'Winner Avg MFE',
  'metric.winnerAvgMfe.description': 'Average MFE on winning trades',
  'metric.loserAvgMfe.name': 'Loser Avg MFE',
  'metric.loserAvgMfe.description': 'Average MFE on losing trades',
  'metric.winnerMfeP90.name': 'Winner MFE P90',
  'metric.winnerMfeP90.description': '90th percentile MFE on winning trades',
  'metric.loserMfeP90.name': 'Loser MFE P90',
  'metric.loserMfeP90.description': '90th percentile MFE on losing trades',
  'metric.timeInDrawdown.name': 'Time in Drawdown',
  'metric.timeInDrawdown.description':
    'Share of time spent below your P&L high',
  'metric.avgRecoveryTime.name': 'Avg Recovery Time',
  'metric.avgRecoveryTime.description':
    'Average time to recover from a drawdown',
  'metric.longestDrawdown.name': 'Longest Drawdown',
  'metric.longestDrawdown.description':
    'Longest time spent in a single drawdown',
  'metric.drawdownEpisodes.name': 'Drawdown Episodes',
  'metric.drawdownEpisodes.description': 'Number of separate drawdown periods',

  
  
  

  'onboarding.wizard.skip-aria': 'Skip this step',
  'onboarding.wizard.skip-onboarding': 'Skip Onboarding',

  'guide.skip-guide': 'Skip Guide',
  'guide.step-count': '{count} steps',
  'guide.step-position': 'Step {current} of {total}',

  
  
  

  
  
  
  'account.create.title': 'Create account',
  'account.form.field.name': 'Account name',
  'account.form.placeholder.name': 'My Trading Account',
  'account.form.field.type': 'Account type',
  'account.form.type.demo': 'Demo',
  'account.form.type.evaluation': 'Evaluation',
  'account.form.type.funded': 'Funded',
  'account.form.field.initial-balance': 'Initial balance',
  'account.form.field.initial-balance-desc':
    'Starting account balance (defaults to 0)',
  'account.form.field.live-balance': 'Live balance',
  'account.form.field.live-balance-desc': 'Current broker account balance',
  'account.form.field.creation-date': 'Creation date',
  'account.form.field.creation-date-desc': 'When the account was created',
  'account.form.field.currency': 'Currency',
  'account.form.field.currency-desc': "Account's native currency for display",
  'account.form.field.drawdown-type': 'Drawdown type',
  'account.form.field.drawdown-amount': 'Drawdown amount',
  'account.form.field.drawdown-amount-desc': 'Maximum drawdown limit',
  'account.form.field.monthly-cost': 'Monthly cost',
  'account.form.field.monthly-cost-desc': 'Subscription fees, platform costs',
  'account.form.field.target-type': 'Target type',
  'account.form.field.target-type-desc': 'Absolute or percentage',
  'account.form.field.target-percent': 'Target (%)',
  'account.form.field.target-dollar': 'Target ($)',
  'account.form.field.target-percent-desc': 'Percentage gain target',
  'account.form.field.target-dollar-desc': 'Dollar amount target',
  'account.form.field.target-date': 'Target date',
  'account.form.field.target-date-desc': 'Date to achieve the profit target',
  'account.form.unsaved-changes.body':
    'You have unsaved changes to this account.',
  'account.create.success': 'Account "{name}" created successfully',
  'account.create.error.name-required': 'Account name is required',
  'account.create.error.name-exists':
    'An account with the name "{name}" already exists',
  'account.create.error.rule-incomplete':
    'Every enabled rule needs a value above zero',
  'account.create.error.balance-negative': 'Initial balance cannot be negative',
  'account.create.error.invalid-live-balance': 'Live balance is invalid',
  'account.create.error.drawdown-required':
    'Drawdown amount is required when drawdown type is enabled',
  'account.create.error.profit-target-required':
    'Profit target amount is required when profit target is enabled',
  'account.create.error.profit-target-needs-balance':
    'A percentage profit target needs an initial balance. Set one, or use a dollar target.',
  'account.create.error.phase-profit-target-needs-balance':
    'A percentage profit target needs a phase starting balance. Set one, or use a dollar target.',
  'account.create.error.invalid-date': 'Invalid creation date',
  'account.create.error.future-date': 'Creation date cannot be in the future',
  'account.create.error.cost-negative': 'Monthly cost cannot be negative',
  'account.create.error.service-unavailable':
    'Account service is not available. Please try again.',
  'account.create.error.fix-target-date':
    'Please fix the profit target date error before creating the account',
  'account.create.error.invalid-target-date': 'Invalid profit target date',
  'account.create.error.failed': 'Failed to create account: {error}',

  
  
  
  'account.add-event.title': 'Add Deposit/Withdrawal',
  'account.add-event.field.type': 'Transaction Type',
  'account.add-event.field.type-desc': 'Deposit or withdrawal',
  'account.add-event.field.amount': 'Amount',
  'account.add-event.field.amount-desc': 'Amount in {currency}',
  'account.add-event.field.date': 'Date',
  'account.add-event.field.date-desc': 'Transaction date',
  'account.add-event.field.description': 'Description (Optional)',
  'account.add-event.field.description-desc': 'Additional notes',
  'account.add-event.type.deposit': 'Deposit',
  'account.add-event.type.withdrawal': 'Withdrawal',
  'account.add-event.type.prior-payout': 'Payout before Journalit',
  'account.add-event.field.type-desc.prior-payout':
    "Doesn't change the balance",
  'account.add-event.placeholder.prior-payout': 'Earlier payout',
  'account.add-event.confirm.type.prior-payout': 'payout before Journalit',
  'account.add-event.placeholder.deposit': 'Manual deposit',
  'account.add-event.placeholder.withdrawal': 'Manual withdrawal',
  'account.add-event.button.add': 'Add Transaction',
  'account.add-event.button.adding': 'Adding...',
  'account.add-event.success': '{type} of {amount} added successfully',
  'account.add-event.error.amount-required': 'Amount must be greater than 0',
  'account.add-event.error.date-required': 'Date is required',
  'account.add-event.error.invalid-date': 'Invalid date format',
  'account.add-event.error.future-date':
    'Transaction date cannot be in the future',
  'account.add-event.error.failed': "Couldn't add the transaction.",
  'account.add-event.confirm.title': 'Confirm Transaction',
  'account.add-event.confirm.message':
    'Add {type} of {amount} to account "{account}" on {date}?',
  'account.add-event.confirm.description': 'Description: {description}',

  
  
  
  'account.risk-metrics.title': 'Risk Management',
  'account.risk-metrics.drawdown-used': 'Drawdown Limit Used',
  'account.risk-metrics.profit-target': 'Profit Target',
  'account.risk-metrics.profit-target-needs-balance':
    'A percentage target needs an initial balance to measure against. Set one in Edit account, or use a dollar target.',
  'account.risk-metrics.status.breached': 'BREACHED',
  'account.risk-metrics.status.achieved': 'ACHIEVED',
  'account.risk-metrics.status.in-progress': 'IN PROGRESS',
  'account.risk-metrics.label.used': 'Used:',
  'account.risk-metrics.label.limit': 'Limit:',
  'account.risk-metrics.label.remaining': 'Remaining:',
  'account.risk-metrics.label.progress': 'Progress:',
  'account.risk-metrics.label.target': 'Target:',
  'account.risk-metrics.label.target-date': 'Target Date:',

  
  
  
  'account.edit-event.title': 'Edit {type}',
  'account.edit-event.type.prior-payout': 'Payout',
  'account.edit-event.field.type': 'Transaction Type',
  'account.edit-event.field.type-desc': 'Cannot be changed when editing',
  'account.edit-event.field.amount': 'Amount',
  'account.edit-event.field.amount-desc': 'Amount in {currency}',
  'account.edit-event.field.date': 'Date',
  'account.edit-event.field.date-desc': 'Transaction date',
  'account.edit-event.field.description': 'Description (Optional)',
  'account.edit-event.field.description-desc': 'Additional notes',
  'account.edit-event.button.save': 'Save Changes',
  'account.edit-event.button.saving': 'Saving...',
  'account.edit-event.button.delete': 'Delete {type}',
  'account.edit-event.button.deleting': 'Deleting...',
  'account.edit-event.success.update': '{type} updated successfully',
  'account.edit-event.success.delete': '{type} deleted successfully',
  'account.edit-event.error.update': "Couldn't update the transaction.",
  'account.edit-event.error.delete': "Couldn't delete the transaction.",
  'account.edit-event.delete-confirm.title': 'Delete {type}',
  'account.edit-event.delete-confirm.message':
    'Are you sure you want to delete this {type} of {amount} from {date}?',
  'account.edit-event.delete-confirm.warning': 'This action cannot be undone.',

  
  
  
  'account.edit.title': 'Edit account',
  'account.edit.convert.discard-title': 'Discard unsaved changes?',
  'account.edit.convert.discard-message':
    'Challenge setup opens in its own window and closes this form. Changes made here will not be saved.',
  'account.edit.convert.discard-confirm': 'Discard and continue',

  'account.edit.field.manual-snapshots': 'Manual drawdown snapshots',
  'account.edit.field.manual-snapshots-desc':
    'Record the drawdown limits your broker issues over time',
  'account.copy-trading.title': 'Copy trading',
  'account.copy-trading.description':
    'Derive this account’s performance from another account using historical copy periods.',
  'account.copy-trading.enable': 'This account copies another account',
  'account.copy-trading.existing-trades-warning':
    'This account already has direct trades. They will remain, and copied trades will be added from the selected start date.',
  'account.copy-trading.base-account': 'Base account',
  'account.copy-trading.base-account-desc': 'Same currency, not a copy account',
  'account.copy-trading.base-account-placeholder': 'Select base account',
  'account.copy-trading.multiplier': 'Multiplier',
  'account.copy-trading.multiplier-desc': 'Allowed range: 0.1x to 100x',
  'account.copy-trading.all-history': 'Copy all historical trades',
  'account.copy-trading.start-date': 'Copy from date',
  'account.copy-trading.history': 'Copy history',
  'account.copy-trading.error.base-required':
    'Select a base account for copy trading.',
  'account.copy-trading.error.multiplier-range':
    'Copy trading multiplier must be between 0.1x and 100x.',
  'account.copy-trading.error.start-date-required':
    'Select a copy trading start date.',
  'account.copy-trading.error.base-account-is-copied':
    'This account is already used as a base account and cannot copy another account.',
  'account.copy-trading.base-account-is-copied-desc-primary':
    'This account is currently the base for another copy account.',
  'account.copy-trading.base-account-is-copied-desc-secondary':
    'Base accounts cannot also be copy accounts.',

  'account.challenge.toggle.label': 'Prop firm challenge',
  'account.challenge.toggle.help':
    'Track evaluation phases, firm rules and payouts for this account.',
  'account.prop-challenge.title': 'Prop challenge',
  'account.prop-challenge.identity': 'Challenge identity',
  'account.prop-challenge.prefill.heading-link': 'Prefill from your firm',
  'account.prop-challenge.prefill.updates-link': 'Keep firm rules up to date',
  'account.prop-challenge.prefill.updates-link-firm':
    "Keep {firm}'s rules up to date",
  'account.prop-challenge.prefill.phase-link': 'Prefill rules with PRO',
  'account.prop-challenge.prefill.phase-link-firm':
    "Prefill {firm}'s rules with PRO",
  'account.prop-challenge.prefill.heading-link-firms':
    '{firms} +{count} more, rules prefilled with PRO',
  'account.prop-challenge.prefill.heading-link-firms-all':
    '{firms}, rules prefilled with PRO',
  'account.prop-challenge.prefill.match':
    'We have {firm}: {count} challenges with rules ready',
  'account.prop-challenge.rules.empty':
    'No rules added yet. Use Add rule to define this phase.',
  'account.prop-challenge.rules': 'Rules',
  'account.prop-challenge.costs.empty': 'No costs added yet.',
  'account.prop-challenge.challenge-name': 'Challenge name',
  'account.prop-challenge.challenge-name-placeholder': 'e.g. 25K Evaluation',
  'account.prop-challenge.firm-name': 'Firm name',
  'account.prop-challenge.firm-name-placeholder': 'e.g. Apex Trader Funding',
  'account.prop-challenge.profile.title': 'Apply firm rules',
  'account.prop-challenge.profile.firm': 'Firm',
  'account.prop-challenge.profile.challenge': 'Challenge',
  'account.prop-challenge.profile.choose-firm': 'Choose a firm',
  'account.prop-challenge.profile.choose-challenge': 'Choose a challenge',
  'account.prop-challenge.profile.custom-firm': 'Other / custom firm',
  'account.prop-challenge.profile.help':
    'Pick your firm and plan to fill in its rules: drawdown, targets, payouts. You can edit them afterwards.',
  'account.prop-challenge.profile.current': 'Current: {identity}',
  'account.prop-challenge.profile.apply': 'Apply',
  'account.prop-challenge.profile.loading': 'Loading firm rules…',
  'account.prop-challenge.profile.refreshing': 'Checking for rule updates…',
  'account.prop-challenge.profile.unavailable':
    'Firm rules are unavailable while offline.',

  'account.prop-challenge.profile.confirm-title': 'Replace challenge setup?',
  'account.prop-challenge.profile.confirm-message':
    'Applying these firm rules replaces the phases and rules currently configured.',
  'account.prop-challenge.phase-rules': 'Rules for {phase}',
  'account.prop-challenge.next-phase': 'Next: {phase}',
  'account.prop-challenge.view-phase': 'View phase',
  'account.prop-challenge.unnamed-phase': 'Unnamed phase',
  'account.prop-challenge.phase-name': 'Phase name',
  'account.prop-challenge.starting-balance': 'Starting balance',
  'account.prop-challenge.broker-account-id': 'Broker accounts',
  'account.prop-challenge.broker-accounts.assigned': 'Assigned to {phase}',
  'account.prop-challenge.broker-accounts.trades': '{count} trades',
  'account.prop-challenge.broker-accounts.trade-one': '1 trade',
  'account.prop-challenge.phase-started': 'Started',
  'account.prop-challenge.phase-completed': 'Completed',
  'account.prop-challenge.timeline.completed-before-started':
    'Completed must be at or after started for {phase}.',
  'account.prop-challenge.timeline.out-of-order':
    '{phase} must complete at or before {next} starts.',
  'account.prop-challenge.timeline.policy-history-conflict':
    '{phase} starts after a later rule change. Move the start back.',
  'account.prop-challenge.default-phase-name': 'Phase {number}',
  'account.prop-challenge.add-phase': 'Add phase',
  'account.prop-challenge.remove-phase': 'Remove phase',
  'account.prop-challenge.add-rule': 'Add rule',
  'account.prop-challenge.rule.enabled': 'Rule enabled',
  'account.prop-challenge.rule.amount': 'Amount',
  'account.prop-challenge.rule.target-type': 'Target type',
  'account.prop-challenge.rule.credit-withdrawals':
    'Count withdrawals toward target',
  'account.prop-challenge.rule.drawdown-mode': 'Drawdown mode',
  'account.prop-challenge.rule.lock-at-balance': 'Lock at balance',
  'account.prop-challenge.rule.daily-loss-model': 'Daily loss amount',
  'account.prop-challenge.rule.daily-loss-model.fixed': 'Fixed amount',
  'account.prop-challenge.rule.daily-loss-model.threshold':
    'Increases at account profit threshold',
  'account.prop-challenge.rule.daily-loss-model.peak-eod-profit':
    'Scales with peak EOD profit',
  'account.prop-challenge.rule.daily-loss-peak-eod-help':
    'Uses the fixed limit until the account closes at the activation balance. Starting the next trading day, the limit becomes the configured percentage of the highest end-of-day account profit and never decreases.',
  'account.prop-challenge.rule.scale-at-balance': 'Activation balance',
  'account.prop-challenge.rule.scaled-percent-of-peak-eod-profit':
    'Peak EOD profit used as limit (%)',
  'account.prop-challenge.rule.peak-eod-profit-percent-summary':
    '{value} of peak EOD profit',
  'account.prop-challenge.rule.daily-loss-tiered-summary':
    'Profit tiers from prior EOD balance',
  'account.prop-challenge.rule.daily-loss-model.profit-tiers':
    'Prior-EOD profit tiers',
  'account.prop-challenge.rule.daily-loss-tiers-help':
    'Enter comma-separated profit:loss-limit pairs. The selected profit basis at the prior trading-day close sets the next day’s limit, which can rise or fall.',
  'account.prop-challenge.rule.loss-tiers': 'Profit tiers and loss limits',
  'account.prop-challenge.rule.daily-loss-threshold-help':
    'The adjusted currency limit activates permanently when this phase’s cumulative realized trade profit first reaches the configured percentage of phase starting balance.',
  'account.prop-challenge.rule.profit-threshold-percent':
    'Account profit threshold (%)',
  'account.prop-challenge.rule.amount-after-threshold':
    'Daily loss amount after threshold',
  'account.prop-challenge.rule.breach-action': 'Breach behavior',
  'account.prop-challenge.rule.breach-action.hard': 'Fail account',
  'account.prop-challenge.rule.breach-action.soft': 'Pause until next session',
  'account.prop-challenge.rule.days': 'Trading days',
  'account.prop-challenge.rule.minimum-daily-profit': 'Minimum profit per day',
  'account.prop-challenge.rule.minimum-daily-profit-summary':
    '{value}+ per day',
  'account.prop-challenge.rule.best-day-percent': 'Maximum best day (%)',
  'account.prop-challenge.rule.strict-help':
    'Best-day net profit must be strictly below the limit. Equality does not qualify.',
  'account.prop-challenge.position-limits-not-monitored':
    "Journalit does not monitor position limits or contract-scaling rules. Check your firm's rules and trading platform.",
  'account.prop-challenge.rule.profit-basis': 'Scaling profit basis',
  'account.prop-challenge.rule.profit-basis.cumulative':
    'Cumulative trade profit (payouts do not reduce)',
  'account.prop-challenge.rule.profit-basis.current-account':
    'Current account profit (payouts reduce)',
  'account.prop-challenge.rule.profit_target': 'Profit target',
  'account.prop-challenge.rule.drawdown': 'Drawdown',
  'account.prop-challenge.rule.daily_loss_limit': 'Daily loss limit',
  'account.prop-challenge.rule.live_review_daily_profit':
    'Live-review daily profit',
  'account.prop-challenge.rule.best-profitable-day': 'Profitable day trigger',
  'account.prop-challenge.rule.daily_profit_cap': 'Daily profit credit cap',
  'account.prop-challenge.rule.per-trading-day': 'Per trading day',
  'account.prop-challenge.rule.minimum_trading_days': 'Minimum trading days',
  'account.prop-challenge.rule.minimum_profitable_days':
    'Minimum profitable days',
  'account.prop-challenge.rule.consistency-cushion-percent':
    'Consistency cushion (percentage points)',
  'account.prop-challenge.rule.consistency-cushion-short': 'cushion',
  'account.prop-challenge.rule.consistency': 'Consistency',
  'account.prop-challenge.rule.max_position_size': 'Maximum position size',
  'account.prop-challenge.drawdown.static': 'Static',
  'account.prop-challenge.drawdown.eod-trailing': 'EOD trailing',
  'account.prop-challenge.drawdown.intraday-trailing': 'Intraday trailing',
  'account.prop-challenge.summary.status.active': 'Active',
  'account.prop-challenge.summary.status.passed': 'Passed',
  'account.prop-challenge.summary.status.failed': 'Failed',
  'account.prop-challenge.summary.status.pending': 'Pending',
  'account.prop-challenge.summary.status.warning': 'Near limit',
  'account.prop-challenge.summary.status.payout_ready': 'Payout ready',
  'account.prop-challenge.ribbon.passed': '{phase} passed',
  'account.prop-challenge.ribbon.failed': '{phase} failed',
  'account.prop-challenge.ribbon.action.advance': 'Advance to {phase}',
  'account.prop-challenge.ribbon.action.advance-short': 'Advance',
  'account.prop-challenge.ribbon.action.mark-passed': 'Mark passed',
  'account.prop-challenge.ribbon.action.archive': 'Archive',
  'account.prop-challenge.ribbon.action.record-payout': 'Record payout',
  'account.prop-challenge.ribbon.action.record-payout-short': 'Payout',
  'account.prop-challenge.summary.phase-status.pending': 'Pending',
  'account.prop-challenge.summary.phase-status.active': 'Active',
  'account.prop-challenge.summary.phase-status.passed': 'Passed',
  'account.prop-challenge.summary.phase-status.failed': 'Failed',
  'account.prop-challenge.summary.rule.profit_target': 'Profit target',
  'account.prop-challenge.summary.rule.drawdown': 'Drawdown',
  'account.prop-challenge.summary.rule.drawdown-static': 'Static drawdown',
  'account.prop-challenge.summary.rule.drawdown-eod_trailing': 'EOD drawdown',
  'account.prop-challenge.summary.rule.drawdown-intraday_trailing':
    'Intraday drawdown',
  'account.prop-challenge.summary.rule.daily_loss_limit': 'Daily loss',
  'account.prop-challenge.summary.rule.live_review_daily_profit': 'Live review',
  'account.prop-challenge.rule.manual_review':
    'Firm review / unsupported terms',
  'account.prop-challenge.summary.rule.manual_review': 'Firm review',
  'account.prop-challenge.ledger.state.needs-review': 'Needs firm review',
  'account.prop-challenge.rule.comparison': 'Comparison',
  'account.prop-challenge.summary.rule.daily_profit_cap': 'Daily profit credit',
  'account.prop-challenge.summary.rule.minimum_trading_days': 'Trading days',
  'account.prop-challenge.summary.rule.minimum_profitable_days':
    'Profitable days',
  'account.prop-challenge.summary.rule.consistency': 'Best-day consistency',
  'account.prop-challenge.summary.rule.max_position_size': 'Position size',
  'account.prop-challenge.summary.status.archived': 'Archived',
  'account.prop-challenge.summary.status.hidden': 'Hidden',
  'account.prop-challenge.payout.title': 'Payout readiness',
  'account.prop-challenge.payout.estimated-net': 'Estimated trader net',
  'account.prop-challenge.payout.gross-withdrawals':
    'Gross account withdrawals',
  'account.prop-challenge.payout.lifetime-gross':
    'Current phase profit + all prior gross phase withdrawals (not the payout cycle).',
  'account.prop-challenge.payout.unresolved-cap': 'Confirm cap with firm',
  'account.prop-challenge.payout.marginal-split': 'Split by profit portion',
  'account.prop-challenge.payout-rules.profit-split.above':
    'Trader share above threshold (%)',
  'account.prop-challenge.payout.not-calculated': 'Not calculated',
  'account.prop-challenge.payout.manual-only':
    'Payout calculations are unavailable for these terms. You can still record actual payouts.',
  'account.prop-challenge.payout.raise-floor':
    'Raise unreached floor to starting balance',
  'account.prop-challenge.payout.available': 'Available now',
  'account.prop-challenge.payout.lifetime-qualifying-days':
    'Lifetime qualifying days',
  'account.prop-challenge.payout.requirement.days': 'Trading days',
  'account.prop-challenge.payout.requirement.qualifying-days':
    'Qualifying days',
  'account.prop-challenge.payout.requirement.minimum-balance':
    'Minimum account balance',
  'account.prop-challenge.payout.requirement.positive-cycle-profit':
    'Positive cycle profit',
  'account.prop-challenge.payout.requirement.cycle-profit': 'Cycle profit',
  'account.prop-challenge.payout.requirement.consistency': 'Consistency',
  'account.prop-challenge.payout.requirement.minimum': 'Minimum available',
  'account.prop-challenge.payout.requirement.payouts': 'Payout allowance',
  'account.prop-challenge.payout.requirement.request-window': 'Request window',
  'account.prop-challenge.payout.timezone-invalid': 'Not a known time zone.',
  'account.prop-challenge.payout.preview-amount': 'Preview payout',
  'account.prop-challenge.payout.you-receive': 'Trader share',
  'account.prop-challenge.payout.balance-after': 'Balance after',
  'account.prop-challenge.payout.drawdown-floor': 'Drawdown floor',
  'account.prop-challenge.payout.buffer-after': 'Room before breach',
  'account.prop-challenge.payout.request-not-allowed':
    'Not eligible at this amount',
  'account.prop-challenge.payout.immediate-breach':
    'This payout would leave the account at or below its drawdown floor.',
  'account.prop-challenge.payout.account-concludes':
    'This payout completes the configured simulated-funded payout cycle.',
  'account.prop-challenge.payout.next-stage-after-payout':
    'This payout advances the account to its next configured stage.',
  'account.prop-challenge.payout.live-review-after-payout':
    'This payout makes the account eligible for live-account review.',
  'account.prop-challenge.ledger.value.of': '{current} of {target}',
  'account.prop-challenge.ledger.section.payout': 'Payout requirements',
  'account.prop-challenge.ledger.requirement.minimum': 'min {value}',
  'account.prop-challenge.ledger.requirement.maximum': 'max {value}',
  'account.prop-challenge.ledger.value.ratio': '{current} / {target}',
  'account.prop-challenge.payout.met-of-total': '{met} of {total} requirements',
  'account.prop-challenge.ledger.value.of-today': '{current} of {target} today',
  'account.prop-challenge.ledger.value.credited-profit':
    '{credited} credited of {actual} actual profit',
  'account.prop-challenge.ledger.value.used': '{used} used',
  'account.prop-challenge.ledger.value.consistency-goal':
    '{current} of {target} consistency goal',
  'account.prop-challenge.ledger.value.best-day-share':
    'Best day {value} of profit',
  'account.prop-challenge.ledger.value.no-profit': 'No profit yet',
  'account.prop-challenge.ledger.requirement.best-day':
    'Best day ≤ {value} of total profit',
  'account.prop-challenge.ledger.state.needs-profit': 'Needs profit',
  'account.prop-challenge.ledger.tooltip.open': 'Explain {rule}',
  'account.prop-challenge.ledger.tooltip.consistency.description':
    'Limits how much of total phase profit can come from the single most profitable trading day.',
  'account.prop-challenge.ledger.tooltip.consistency.formula':
    'Best-day profit ÷ total phase profit × 100',
  'account.prop-challenge.ledger.tooltip.consistency.best-day':
    'Best day: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.total-profit':
    'Total profit: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.share':
    '{best} ÷ {total} × 100 = {share}',
  'account.prop-challenge.ledger.tooltip.consistency.goal':
    'Consistency goal: {best} ÷ {maximum} = {goal}',
  'account.prop-challenge.ledger.tooltip.consistency.goal-hint':
    'The share falls as you add profit on other days, and a new larger best day raises the goal.',
  'account.prop-challenge.ledger.tooltip.consistency.within':
    '{share} ≤ {maximum} — within rule',
  'account.prop-challenge.ledger.tooltip.consistency.pending':
    'The calculation starts once total phase profit is positive.',
  'account.prop-challenge.ledger.tooltip.consistency.no-maximum':
    'A consistency goal requires a maximum above 0%.',
  'account.prop-challenge.ledger.help.open': 'About {rule}',
  'account.prop-challenge.ledger.help.profit_target':
    'Reach the configured phase balance gain to pass. Daily profit-credit caps and optional withdrawal credits affect progress; unrealized profit does not count.',
  'account.prop-challenge.ledger.help.profit_target.example':
    'This account needs {target} in profit: {current} so far, {remaining} to go.',
  'account.prop-challenge.ledger.help.profit_target.example-done':
    'Target reached: {current} of {target}.',
  'account.prop-challenge.ledger.help.drawdown.static':
    'The most the balance may fall below the starting balance. The floor never moves.',
  'account.prop-challenge.ledger.help.drawdown.static.example':
    "This account's floor is {floor}; the balance must stay above it. {buffer} left.",
  'account.prop-challenge.ledger.help.drawdown.eod_trailing':
    "The floor follows your highest end-of-day balance and only moves up, until it locks at the firm's lock level.",
  'account.prop-challenge.ledger.help.drawdown.eod_trailing.example':
    'Right now the floor is {floor} (highest close minus {limit}) and it moves up with each higher close. {buffer} left.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing':
    'The floor follows your highest balance at any moment, open profit included. Journalit only sees closed trades, so this floor trails your best balance after each close; a peak reached inside an open trade is not counted. If your firm shows a higher floor, enter it with Set drawdown floor.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing.example':
    "Right now the floor is {floor} (best closed-trade balance minus {limit}). {buffer} left; the firm's live figure may be tighter.",
  'account.prop-challenge.ledger.help.drawdown.firm-floor.example':
    'Right now the floor is {floor}, based on the floor your firm showed on {date}. {buffer} left.',
  'account.prop-challenge.ledger.help.daily_loss_limit':
    'The most you may lose in one trading day. Reaching it fails the phase or pauses trading until the next session, depending on the firm.',
  'account.prop-challenge.ledger.help.daily_loss_limit.example':
    'Today: {used} lost of the {limit} daily limit, {left} left.',
  'account.prop-challenge.ledger.help.daily_profit_cap':
    "Only part of each day's profit is credited toward the target. Profit above the cap is kept but not counted.",
  'account.prop-challenge.ledger.help.daily_profit_cap.example':
    "Only {cap} of a day's profit is credited; {excluded} earned above the cap so far does not count.",
  'account.prop-challenge.ledger.help.live_review_daily_profit':
    'One trading day at or above this profit makes the account eligible for a live-account review.',
  'account.prop-challenge.ledger.help.live_review_daily_profit.example':
    'One day at {trigger} or more qualifies; best day so far {bestDay}.',
  'account.prop-challenge.ledger.help.minimum_trading_days':
    'Required distinct trade-entry days in this phase, including entries still open. Uses the configured trading-day cutoff, not calendar midnight.',
  'account.prop-challenge.ledger.help.minimum_trading_days.example':
    '{current} of {target} trading days done, {remaining} to go.',
  'account.prop-challenge.ledger.help.minimum_profitable_days':
    'Required days meeting minimum daily net realized profit in this phase. Recorded payouts do not reset this phase-wide rule.',
  'account.prop-challenge.ledger.help.minimum_profitable_days.example':
    '{current} of {target} days closed at {minimum} or more, {remaining} to go.',
  'account.prop-challenge.ledger.help.consistency':
    'Your best single day may not exceed this share of total phase profit. Fix it by earning more on other days, not by losing.',
  'account.prop-challenge.ledger.help.consistency.example':
    'Best day {bestDay} is {share} of {total} total profit; total profit must reach {goal} for it to sit at {maximum}.',
  'account.prop-challenge.ledger.help.consistency.example-done':
    'Best day {bestDay} is {share} of total profit, within the {maximum} limit.',
  'account.prop-challenge.ledger.help.consistency.example-none':
    'No profit yet, so there is no best day to compare.',
  'account.prop-challenge.ledger.help.payout.cycle_days':
    'Trading days in the current payout cycle. The count restarts after an approved payout.',
  'account.prop-challenge.ledger.help.payout.cycle_days.example':
    '{current} of {target} trading days this cycle, {remaining} to go.',
  'account.prop-challenge.ledger.help.payout.qualifying_days':
    "Trading days in this cycle that close at or above the firm's minimum daily profit.",
  'account.prop-challenge.ledger.help.payout.qualifying_days.example':
    '{current} of {target} days at {minimum} or more this cycle, {remaining} to go.',
  'account.prop-challenge.ledger.help.payout.cycle_profit':
    'Profit earned since the cycle started must reach this amount before you can request.',
  'account.prop-challenge.ledger.help.payout.cycle_profit.example':
    '{current} earned this cycle of the {target} needed.',
  'account.prop-challenge.ledger.help.payout.minimum_balance':
    'The balance must be at or above this level when you request.',
  'account.prop-challenge.ledger.help.payout.minimum_balance.example':
    'Balance {current}; it must be at least {target}.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit':
    'After the first payout, each new cycle must be in profit before another request.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit.example':
    'Cycle profit is {current}; it must be above zero.',
  'account.prop-challenge.ledger.help.payout.consistency':
    'Your best day may not exceed this share of cycle profit.',
  'account.prop-challenge.ledger.help.payout.consistency.example':
    'Best day {bestDay} is {share} of {total} cycle profit; cycle profit must reach {goal} for it to sit at {maximum}.',
  'account.prop-challenge.ledger.help.payout.consistency.example-done':
    'Best day {bestDay} is {share} of cycle profit, within the {maximum} limit.',
  'account.prop-challenge.ledger.help.payout.consistency.example-none':
    'No cycle profit yet, so there is no best day to compare.',
  'account.prop-challenge.ledger.help.payout.minimum_request':
    'The smallest payout the firm accepts. The amount available must reach it first.',
  'account.prop-challenge.ledger.help.payout.minimum_request.example':
    "{current} available; the firm's minimum request is {target}.",
  'account.prop-challenge.ledger.help.payout.payout_count':
    'How many payouts this stage allows. Using the allowance completes the stage.',
  'account.prop-challenge.ledger.help.payout.payout_count.example':
    '{current} of {target} payouts used this stage.',
  'account.prop-challenge.ledger.help.payout.request_window':
    "Requests are only accepted on these weekdays, in the firm's time zone.",
  'account.prop-challenge.ledger.help.payout.request_window.example':
    'Today is {today}; requests open on {days} ({timeZone}).',
  'account.prop-challenge.ledger.help.payout.elapsed_hours':
    'Time since the first trade of the cycle must reach this before you can request.',
  'account.prop-challenge.ledger.help.payout.elapsed_hours.example':
    "{current} of {target} hours since the cycle's first trade.",
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days':
    'Qualifying days across the whole funded phase, not just this cycle. Payouts unlock once reached.',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days.example':
    '{current} of {target} qualifying days across the whole phase.',
  'account.prop-challenge.ledger.requirement.target': '{value} target',
  'account.prop-challenge.ledger.requirement.buffer': '{value} buffer',
  'account.prop-challenge.ledger.requirement.max': '{value} max',
  'account.prop-challenge.ledger.requirement.daily-cap':
    '{value} credited per trading day',
  'account.prop-challenge.ledger.requirement.profitable-days':
    '{days} days at {profit}+',
  'account.prop-challenge.ledger.requirement.days': '{value} days',
  'account.prop-challenge.ledger.requirement.at-most': '≤ {value}',
  'account.prop-challenge.ledger.state.not-started': 'Not started',
  'account.prop-challenge.ledger.state.in-progress': 'In progress',
  'account.prop-challenge.ledger.state.reached': 'Reached',
  'account.prop-challenge.ledger.state.met': 'Met',
  'account.prop-challenge.ledger.state.eligible': 'Eligible',
  'account.prop-challenge.ledger.state.safe': 'Safe',
  'account.prop-challenge.ledger.state.clear': 'Clear',
  'account.prop-challenge.ledger.state.within-rule': 'Within rule',
  'account.prop-challenge.ledger.state.near-limit': 'Near limit',
  'account.prop-challenge.ledger.state.limit-reached': 'Limit reached',
  'account.prop-challenge.ledger.state.cap-applied': 'Cap applied',
  'account.prop-challenge.ledger.state.within-cap': 'Within cap',
  'account.prop-challenge.ledger.state.breached': 'Breached',
  'account.prop-challenge.actions.progress-to': 'Progress to {phase}',
  'account.prop-challenge.actions.progress': 'Progress to next phase',
  'account.prop-challenge.actions.mark-passed': 'Mark challenge passed',
  'account.prop-challenge.actions.mark-failed': 'Mark as failed',
  'account.prop-challenge.actions.archive': 'Archive challenge',
  'account.prop-challenge.actions.stale':
    'This challenge was updated elsewhere. Check it and try again.',
  'account.prop-challenge.actions.reopen': 'Reopen',
  'account.prop-challenge.actions.link-rules': 'Link to firm rules…',
  'account.prop-challenge.actions.set-drawdown-floor': 'Set drawdown floor…',
  'account.prop-challenge.floor.title': 'Set drawdown floor',
  'account.prop-challenge.floor.field': 'Floor shown by your firm',
  'account.prop-challenge.floor.room': 'Room before breach',
  'account.prop-challenge.floor.error-at-balance':
    'The floor must be below your balance of {balance}.',
  'account.prop-challenge.floor.error-above-lock':
    "Can't be above the lock at {lock}.",
  'account.prop-challenge.floor.error-too-low':
    "Can't be more than {amount} below your balance.",
  'account.prop-challenge.floor.error-below-start':
    "Can't be below the starting floor of {floor}.",
  'account.prop-challenge.floor.existing': 'Set to {floor} on {date}.',
  'account.prop-challenge.floor.remove-breach':
    'Without this floor, the drawdown was breached on {date}. Removing it fails this phase.',
  'account.prop-challenge.floor.save': 'Save floor',
  'account.prop-challenge.view-trades': 'View trades for {phase}',
  'account.prop-challenge.actions.manual': 'Manual actions',
  'account.prop-challenge.notice.failed-title': '{phase} failed',
  'account.prop-challenge.notice.failed-description':
    '{rule} breached on {date}',
  'account.prop-challenge.notice.failed-manual': 'Marked as failed',
  'account.prop-challenge.notice.keep-open': 'Keep open',
  'account.prop-challenge.notice.target-title': '{phase} target reached',
  'account.prop-challenge.notice.target-description':
    'All pass requirements are met. Ready to move to {next}?',
  'account.prop-challenge.notice.breach-after-reached':
    'Rules were broken after the target was reached at {time}. Set the transition time to keep those trades out of this phase.',
  'account.prop-challenge.notice.not-yet': 'Not yet',
  'account.prop-challenge.notice.passed-title': 'Evaluation passed',
  'account.prop-challenge.notice.passed-description':
    'All requirements are met. Mark the challenge passed?',
  'account.prop-challenge.notice.payout-title': 'Payout available: {amount}',
  'account.prop-challenge.notice.payout-plan': 'Your plan: withdraw {amount}',
  'account.prop-challenge.notice.record-payout': 'Record payout',
  'account.prop-challenge.notice.skip-cycle': 'Skip this cycle',
  'account.prop-challenge.notice.payout-description': 'Payout',
  'account.prop-challenge.notice.lost-title': 'Payout no longer available',
  'account.prop-challenge.notice.lost-description': 'Unmet: {requirements}',
  'account.prop-challenge.notice.dismiss': 'Dismiss',
  'account.prop-challenge.notice.unknown-title': 'New account {label}',
  'account.prop-challenge.notice.unknown-description':
    '{count} trades since {date} are not assigned to a phase.',
  'account.prop-challenge.notice.unknown-description-one':
    '1 trade since {date} is not assigned to a phase.',
  'account.prop-challenge.notice.same-phase': 'Same phase',
  'account.prop-challenge.notice.not-now': 'Not now',
  'account.prop-challenge.notice.error': "Couldn't update the notice.",
  'account.prop-challenge.notice.type-changed':
    'Account type set to {accountType}',
  'account.prop-challenge.payout.plan.title': 'Payout plan',
  'account.prop-challenge.payout.plan.notify-minimum':
    'Notify when at least ({currency})',
  'account.prop-challenge.payout.plan.withdrawal': 'Suggested withdrawal',
  'account.prop-challenge.payout.plan.full': 'Full amount',
  'account.prop-challenge.payout.plan.percent': 'Percent of available',
  'account.prop-challenge.payout.plan.amount': 'Fixed amount',
  'account.prop-challenge.payout.plan.percent-invalid':
    'Enter a percentage between 1 and 100.',
  'account.prop-challenge.payout.plan.amount-invalid':
    'Enter an amount greater than zero.',
  'account.prop-challenge.payout.plan.percent-value': 'Percent',
  'account.prop-challenge.payout.plan.amount-value': 'Amount ({currency})',
  'account.prop-challenge.payout.plan.save': 'Save plan',
  'account.prop-challenge.payout.plan.saved': 'Payout plan saved.',
  'account.prop-challenge.payout.plan.summary-notify': 'notify ≥ {amount}',
  'account.prop-challenge.payout.plan.summary-percent': 'suggest {percent}%',
  'account.prop-challenge.payout.plan.summary-amount': 'suggest {amount}',
  'account.prop-challenge.payout.plan.summary-full': 'full amount',
  'account.prop-challenge.actions.error': "Couldn't update the prop challenge.",
  'account.prop-challenge.confirm.advance':
    'Confirm this phase result and continue the challenge?',
  'account.prop-challenge.confirm.advance-with-promotion':
    'This will advance the challenge and change the account type to {accountType}.',
  'account.prop-challenge.confirm.fail':
    'Mark {account} as failed? The challenge “{challenge}” ends at {phase}.',
  'account.prop-challenge.confirm.archive-failed':
    'Archive {account}? The challenge “{challenge}” failed. The account moves to Archived.',
  'account.prop-challenge.confirm.archive-passed':
    'Archive {account}? The challenge “{challenge}” passed. The account moves to Archived.',
  'account.prop-challenge.transition.route': '{account} · {from} → {to}',
  'account.prop-challenge.transition.route-passed':
    '{account} · {from} → challenge passed',
  'account.prop-challenge.confirm.reopen':
    'Reopen {account}? The challenge “{challenge}” returns to {phase}.',
  'account.prop-challenge.transition.time': 'Transition time',
  'account.prop-challenge.transition.now': 'Now',
  'account.prop-challenge.transition.when-target-reached':
    'When target was reached',
  'account.prop-challenge.transition.too-early':
    'Transition time cannot be before this phase started.',
  'account.prop-challenge.costs.section-title': 'Costs',
  'account.prop-challenge.costs.title': 'One-time costs',
  'account.prop-challenge.costs.description':
    'Track purchase, reset, and activation fees separately.',
  'account.prop-challenge.costs.kind': 'Type',
  'account.prop-challenge.costs.kind.purchase': 'Purchase',
  'account.prop-challenge.costs.kind.reset': 'Reset',
  'account.prop-challenge.costs.kind.activation': 'Activation',
  'account.prop-challenge.costs.kind.other': 'Other',
  'account.prop-challenge.costs.date': 'Date',
  'account.prop-challenge.costs.amount': 'Amount',
  'account.prop-challenge.costs.note': 'Note (optional)',
  'account.prop-challenge.costs.add': 'Add cost',
  'account.prop-challenge.prior-payouts.title': 'Payouts before Journalit',
  'account.prop-challenge.prior-payouts.description':
    'Paid to you before you tracked this account here.',
  'account.prop-challenge.prior-payouts.add': 'Add payout',
  'account.prop-challenge.prior-payouts.empty': 'No earlier payouts.',
  'account.prop-challenge.prior-payouts.amount': 'You received',
  'account.header.copies': 'Copies',
  'account.header.copied-by-more': '+{count} more',
  'account.header.created': 'Created:',
  'account.summary.current-balance': 'Current Balance',
  'account.summary.net-cash-flow': 'Net Cash Flow',
  'account.performance.title': 'Performance',
  'account-page.guide.whats-new.cockpit.intro.title': 'Your challenge rules',
  'account-page.guide.whats-new.cockpit.intro.description':
    'On a prop account, every firm rule and how close you are to it sits below the metrics.',
  'account-page.guide.whats-new.cockpit.cockpit.title':
    'Check a phase and act on it',
  'account-page.guide.whats-new.cockpit.cockpit.description':
    'Pick a phase in the rule header to see its rules. Mark it passed or failed, or reopen it, from the ⋮ menu beside it.',
  'account-page.guide.main.challenge.title': 'Your challenge at a glance',
  'account-page.guide.main.challenge.description':
    'Pick a phase to see every rule with its progress. Funded phases with verified payout rules also track payout eligibility here.',
  'account.edit.button.show-snapshots':
    'Show snapshot manager ({count} recorded)',
  'account.edit.button.hide-snapshots':
    'Hide snapshot manager ({count} recorded)',
  'account.edit.delete-warning':
    'This is a permanent action that cannot be undone!',

  
  'account.drawdown.none': 'None',
  'account.drawdown.fixed': 'Static',
  'account.drawdown.eod-trailing': 'EOD trailing',
  'account.drawdown.manual': 'Manual',

  
  'account.profit-target.title': 'Profit target',
  'account.profit-target.type.absolute': 'Absolute amount',
  'account.profit-target.type.percentage': 'Percentage',

  
  'account.create.button.creating': 'Creating...',
  'account.create.button.create': 'Create account',
  'account.edit.button.saving': 'Saving...',
  'account.edit.button.save': 'Save changes',
  'account.edit.button.delete': 'Delete account',
  'account.edit.button.delete-name': 'Delete "{name}"',
  'account.edit.error.inactive-phase':
    'Live Balance can only be changed on an active phase.',
  'account.edit.error.phase-changed':
    'Account details changed while editing. Reopen the account editor before saving.',
  'account.profiles.profitable-days-conflict':
    'Keep your current payout policy or edit your profitable-day requirement before applying these terms.',

  
  'account.edit.modal.update-notes.title': 'Update Linked Notes?',
  'account.edit.modal.update-notes.message':
    'Renaming will update all notes that reference "{oldName}" to "{newName}". This is required to keep data consistent.',
  'account.edit.modal.update-notes.yes': 'OK (Update Notes)',
  'account.edit.modal.update-notes.no': 'Keep Old Name',
  'account.edit.modal.update-notes.cancel': 'Cancel Action',

  'account.edit.modal.change-date.title': 'Change Creation Date',
  'account.edit.modal.change-date.message':
    'You are about to change the creation date for account "{account}" from {oldDate} to {newDate}.',
  'account.edit.modal.change-date.warning':
    'This will update the initial deposit transaction date and may affect account age calculations, monthly billing cycles, and other date-based metrics.',

  'account.edit.modal.change-date.confirm': 'Update Creation Date',

  'account.edit.modal.change-balance.title': 'Change Initial Balance',
  'account.edit.modal.change-balance.message':
    'You are about to change the initial balance from {oldBalance} to {newBalance}.',

  'account.edit.modal.change-balance.info':
    'This will affect all balance calculations, P&L percentages, drawdown calculations, and transaction history.',
  'account.edit.modal.change-balance.info2':
    'The current balance will be recalculated based on the new initial balance plus all trade P&L.',
  'account.edit.modal.change-balance.info3':
    'This change may significantly impact account metrics and historical data accuracy.',
  'account.edit.modal.change-balance.confirm': 'Update Initial Balance',

  'account.edit.modal.delete.title': 'Delete Account',
  'account.edit.modal.delete.question':
    'Are you sure you want to permanently delete the account "{name}"?',

  'account.edit.modal.delete.will': 'This action will:',
  'account.edit.modal.delete.item1': 'Remove all account metadata and settings',
  'account.edit.modal.delete.item2':
    'Remove account references from all linked trades',
  'account.edit.modal.delete.item3':
    'Remove auto-generated account tags from notes',
  'account.edit.modal.delete.delete-associated-trades':
    'Also delete all trades linked to this account from my vault',

  
  'common.note-label': 'Note:',

  'account.edit.error.name-required': 'Account name is required',
  'account.edit.error.name-exists': 'Account "{name}" already exists',
  'account.edit.error.creation-date-required': 'Creation date is required',
  'account.edit.error.balance-required': 'Initial balance cannot be negative',
  'account.edit.error.invalid-live-balance': 'Live balance is invalid',
  'account.edit.error.drawdown-required':
    'Drawdown amount must be greater than 0',
  'account.edit.error.future-date': 'Creation date cannot be in the future',
  'account.edit.error.update-failed': "Couldn't update the account.",
  'account.edit.error.service-unavailable': 'Account service is not available',
  'account.edit.error.delete-failed': "Couldn't delete the account.",
  'account.edit.success.updated': 'Account "{name}" updated successfully',
  'account.edit.success.updated-with-references':
    'Account updated from "{oldName}" to "{newName}" and all note references updated',
  'account.edit.success.deleted': 'Account "{name}" deleted successfully',

  
  
  
  'button.next': 'Next',
  'button.discard': 'Discard',
  'guide.scroll-to-target.title': 'Scroll to continue the guide',
  'guide.scroll-to-target.description':
    'The next step is offscreen. Scroll to keep going, or let Journalit take you there.',
  'guide.scroll-to-target.description-up':
    'The next step is higher on the page. Scroll up to keep going, or let Journalit take you there.',
  'guide.scroll-to-target.description-down':
    'The next step is lower on the page. Scroll down to keep going, or let Journalit take you there.',
  'guide.scroll-to-target.button': 'Show me',

  
  
  
  'templateEditor.loading': 'Loading layout...',
  'templateEditor.mode.preview': 'Preview',
  'templateEditor.mode.editor': 'Editor',
  'templateEditor.built-in-badge': '(Built-in)',
  'templateEditor.built-in-notice':
    'Built-in layouts cannot be edited. Duplicate this layout or create a new one to customise.',
  'templateEditor.unsaved-changes': 'Unsaved changes',
  'templateEditor.split.resize': 'Resize editor and preview',
  'templateEditor.field.template-name': 'Layout Name',
  'templateEditor.field.widgets': 'Widgets ({count})',
  'templateEditor.button.add-widget': '+ Add Widget',
  'templateEditor.button.insert-widget-here': 'Add widget here',
  'templateEditor.button.widget-library-docs': 'Widget library docs',
  'templateEditor.widget.locked': 'Locked',
  'templateEditor.widget.select-placeholder': 'Select a widget...',
  'templateEditor.widget.header-text-placeholder': 'Header text...',
  'templateEditor.widget.markdown-zone-text-label': 'Preset text',
  'templateEditor.widget.markdown-zone-text-placeholder':
    'Text to insert into new review notes...',
  'templateEditor.widget.page-size': 'Page size:',
  'templateEditor.widget.show-rating-column': 'Show rating column',
  'image.uploader.too-many-files':
    'You can add at most {count} more files at once.',
  'template.transformation.editor-busy':
    'This note was still being edited, so the layout was not changed. Try again.',
  'templateEditor.widget.option.max-images': 'Max images',
  'templateEditor.widget.option.no-limit': 'No limit',
  'templateEditor.widget.option.layout': 'Layout',
  'templateEditor.widget.option.layout.carousel': 'Carousel',
  'templateEditor.widget.option.layout.stacked': 'Stacked',
  'templateEditor.widget.option.layout.side-by-side': 'Side by side',
  'templateEditor.widget.option.show-uploader': 'Upload area',
  'templateEditor.widget.option.trades-per-page': 'Trades per page',
  'templateEditor.widget.option.show-open-trades': 'Include open trades',
  'templateEditor.widget.option.columns': 'Columns',
  'templateEditor.widget.option.rows': 'Rows',
  'templateEditor.widget.option.sort-by': 'Sort by',
  'templateEditor.widget.option.show': 'Show',
  'templateEditor.widget.option.long-and-short': 'Long and short',
  'templateEditor.widget.option.long-only': 'Long only',
  'templateEditor.widget.option.short-only': 'Short only',
  'templateEditor.widget.option.chart-and-table': 'Chart and table',
  'templateEditor.widget.option.chart-only': 'Chart only',
  'templateEditor.widget.option.table-only': 'Table only',
  'templateEditor.widget.option.best-and-worst': 'Best and worst',
  'templateEditor.widget.option.best-only': 'Best only',
  'templateEditor.widget.option.worst-only': 'Worst only',
  'templateEditor.widget.option.show-duration': 'Show duration',
  'templateEditor.widget.option.show-setups': 'Show setups',
  'templateEditor.widget.option.show-mistakes': 'Show mistakes',
  'templateEditor.widget.demon-tracker.tracking-method': 'Track mistakes by:',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences':
    'Trade occurrences',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences-desc':
    'Every trade tagged with the mistake counts, plus each day it is logged only in the daily review.',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days':
    'Trading days',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days-desc':
    'Trade and daily review mistakes are merged and count once per trading day.',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries':
    'Daily review entries',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries-desc':
    'Only mistakes recorded in daily reviews count.',
  'templateEditor.widget.demon-tracker.stop-after': 'Stop trading after:',

  
  
  
  'notice.error.template-save-failed': "Couldn't save the layout.",

  
  
  
  'builder.sidebar.title': 'Layout Builder',
  'builder.sidebar.section.trade': 'Trade',
  'builder.sidebar.section.drc': 'DRC',
  'builder.sidebar.section.weekly': 'Weekly',
  'builder.sidebar.section.monthly': 'Monthly',
  'builder.sidebar.section.quarterly': 'Quarterly',
  'builder.sidebar.section.yearly': 'Yearly',
  'builder.sidebar.section.library': 'Library',
  'builder.sidebar.new-item': 'New {title}',
  'builder.sidebar.coming-soon': 'Coming soon',
  'builder.sidebar.built-in': 'Built-in',
  'builder.sidebar.default-template': 'Default layout',
  'builder.sidebar.set-as-default': 'Set as default',
  'builder.sidebar.duplicate': 'Duplicate',
  'builder.sidebar.delete': 'Delete',
  'builder.sidebar.no-templates': 'No layouts yet',
  'builder.sidebar.share-template': 'Share Layout',
  'builder.sidebar.new-template-name': 'New {type} Layout',
  'builder.sidebar.copy-suffix': '(Copy)',

  
  'notice.default-trade-template-updated': 'Default trade layout updated',
  'notice.trade-template-duplicated': 'Trade layout duplicated',
  'notice.trade-template-deleted': 'Trade layout deleted',
  'notice.error.create-template': "Couldn't create the layout.",
  'notice.error.duplicate-template': "Couldn't duplicate the layout.",
  'notice.error.delete-template': "Couldn't delete the layout.",

  
  
  
  'account.weight-legend.aria-label': 'Account type distribution legend',
  'account.weight-legend.item-aria-label': '{name}: {percent}',

  
  
  
  'account.transaction.deposit': 'Deposit',
  'account.transaction.withdrawal': 'Withdrawal',
  'account.transaction.edit-row-label':
    'Edit or delete this transaction: {date}, {amount}',
  'account.deposits-withdrawals.title': 'Deposits & Withdrawals',
  'account.deposits-withdrawals.empty':
    'No manual deposits or withdrawals recorded.',
  'account.deposits-withdrawals.empty-sub':
    'Click the + button in the header to add your first transaction.',
  'account.deposits-withdrawals.summary':
    '{deposits} deposited · {withdrawn} withdrawn · last {date}',
  'account.payouts.title': 'Payouts',
  'account.payouts.prior-summary': '{total} before Journalit',
  'account.payouts.summary': '{count} payouts · {total} · last {date}',
  'account.payouts.summary-masked':
    'Payout history is hidden while values are masked',
  'account.payouts.summary-one': '1 payout · {total} · last {date}',
  'account.payouts.empty': 'No payouts yet',
  'account.payouts.empty-sub':
    'Record a payout with the + button in the header.',
  'account.ledger.column.date': 'Date',
  'account.ledger.column.type': 'Type',
  'account.ledger.column.payout': 'Payout',
  'account.ledger.column.description': 'Description',
  'account.ledger.column.amount': 'Amount',
  'account.ledger.column.balance-after': 'Balance after',

  
  
  
  'settings.reset.modal.title': 'Reset Settings to Defaults?',
  'settings.reset.modal.explanation':
    'This will reset ALL plugin settings to their default values. This includes:',
  'settings.reset.modal.item-custom-options':
    'All custom options (tickers, setups, mistakes)',
  'settings.reset.modal.item-account-settings': 'Account settings and metadata',
  'settings.reset.modal.item-dashboard-layouts': 'Dashboard layouts',
  'settings.reset.modal.item-symbol-mappings': 'Symbol mappings',
  'settings.reset.modal.item-csv-templates': 'CSV templates',
  'settings.reset.modal.item-other': 'All other customizations',
  'settings.reset.modal.backup-note': 'A backup will be created before reset.',
  'settings.reset.modal.warning':
    'This action cannot be undone (except by restoring from backup).',
  'settings.reset.backup-failed.title': 'Backup Failed',
  'settings.reset.backup-failed.message':
    'Unable to create a backup of your current settings.',
  'settings.reset.backup-failed.warning':
    'If you proceed with the reset, you will not be able to restore your current settings.',
  'notice.settings-reset-with-backup':
    'Settings reset to defaults. A backup was created. Restart Obsidian to apply all changes.',
  'notice.settings-reset-no-backup':
    'Settings reset to defaults. No backup was created. Restart Obsidian to apply all changes.',

  
  
  
  'home.quick-links.hide': 'Hide quick link',
  'home.quick-links.add-trade': 'Add Trade',
  'home.quick-links.trade-log': 'Trade Log',
  'home.quick-links.trading-dashboard': 'Dashboard',
  'home.quick-links.account-dashboard': 'Accounts',
  'home.quick-links.todays-drc': "Today's DRC",
  'home.quick-links.weekly-review': 'This Week Review',
  'home.quick-links.monthly-review': 'This Month Review',
  'home.quick-links.quarterly-review': 'This Quarter Review',
  'home.quick-links.yearly-review': 'This Year Review',
  'home.quick-links.csv-import': 'Trade Import',
  'home.quick-links.layout-builder': 'Layout Builder',
  'home.quick-links.navigation-sidebar': 'Navigation Sidebar',
  'home.quick-links.session-mode': 'Session Mode',
  'home.quick-links.economic-calendar': 'Economic Calendar',
  'home.quick-links.move-above': 'Move quick links above widgets',
  'home.quick-links.move-below': 'Move quick links below widgets',

  
  
  
  'home.widget-selector.title': 'Add to Home',
  'home.widget-selector.subtitle':
    'Browse widgets by preview and click one to add it to your Home.',
  'home.widget-selector.sample-note.title': 'Trading Plan',
  'home.widget-selector.sample-note.intro':
    'Trade only A+ setups at key levels. Max 3 trades per day.',
  'home.widget-selector.sample-note.checklist': 'Checklist',
  'home.widget-selector.sample-note.task.calendar':
    'Review the economic calendar',
  'home.widget-selector.sample-note.task.levels':
    'Mark key levels on the chart',
  'home.widget-selector.sample-note.task.max-loss': 'Set max daily loss',
  'home.widget-selector.sample-note.task.journal': 'Journal the first trade',
  'home.widget-selector.tab.performance': 'Performance',
  'home.widget-selector.tab.accounts': 'Accounts',
  'home.widget-selector.tab.workflow': 'Workflow',
  'home.widget-selector.section.quick-links': 'Quick Links',
  'home.widget-selector.restore': 'restore',
  'home.widget-selector.add-shortcut': 'Add account/setup shortcut',

  
  
  
  
  'home.period.month': 'Month',
  'home.period.week': 'Week',
  'home.period.custom': 'Custom range',
  'home.period.invalid-range':
    'The end date must be on or after the start date.',
  'date-input.error.day': 'Day must be between 1 and {max}.',
  'date-input.error.invalid': 'Please enter a valid date',
  'date-input.error.month': 'Month must be between 1 and 12.',
  'date-input.error.year': 'Use YY (2000–2099) or YYYY (1000–9999).',
  'home.period.quarter': 'Quarter',
  'home.period.year': 'Year',
  'home.period.lifetime': 'All Time',

  

  'home.aria.filter-trade-types': 'Filter Trade Types',
  'home.aria.open-settings': 'Open Journalit settings',
  'home.aria.save-layout': 'Save Layout',
  'home.aria.customize': 'Customise',

  
  'home.button.add-widget': 'Add Widget',

  
  'home.greeting.welcome': 'Welcome to Journalit!',
  'home.greeting.hey': 'Hey',

  
  'home.greeting.nightowl': 'Hey nightowl',
  'home.greeting.still-up': 'still up?',
  'home.greeting.late-night': 'late night session?',
  'home.greeting.midnight-oil': 'burning the midnight oil?',

  
  'home.greeting.good-morning': 'Good morning',
  'home.greeting.rise-and-shine': 'Rise and shine',
  'home.greeting.morning-trader': 'Morning trader',
  'home.greeting.ready-conquer': 'ready to conquer the day?',
  'home.greeting.fresh-start': 'Fresh start',

  
  'home.greeting.good-afternoon': 'Good afternoon',
  'home.greeting.day-going-well': "Hope your day's going well",
  'home.greeting.afternoon-checkin': 'Afternoon check-in',
  'home.greeting.midday-momentum': 'Midday momentum',
  'home.greeting.hows-it-going': "how's it going?",

  
  'home.greeting.good-evening': 'Good evening',
  'home.greeting.winding-down': 'winding down?',
  'home.greeting.evening-review': 'Evening review',
  'home.greeting.how-did-today-go': 'how did today go?',
  'home.greeting.time-to-reflect': 'Time to reflect',

  
  'home.greeting.welcome-back': 'Welcome back',
  'home.greeting.name-placeholder': 'Your name',
  'home.greeting.edit-name-aria': '{name}. Edit display name',
  'home.greeting.hey-there': 'Hey there',
  'home.greeting.good-to-see-you': 'Good to see you',

  
  'home.subtitle.first-time': "Let's get you started with your trading journey",

  
  'home.subtitle.see-how-doing': "Let's see how you're doing",
  'home.subtitle.elevate-trading': 'Time to elevate your trading',
  'home.subtitle.journey-continues': 'Your trading journey continues',
  'home.subtitle.check-progress': "Let's check your progress",

  
  'home.subtitle.ready-elevate': 'Ready to elevate your trading?',
  'home.subtitle.agenda-today': "What's on the agenda today?",
  'home.subtitle.trading-going': "How's your trading going?",

  
  
  
  'home.grid.error.title': 'Grid Layout Error',
  'home.grid.error.message': 'Error: {error}',
  'home.grid.error.retry': 'Retry',
  'home.grid.widget.remove-aria': 'Remove widget',
  'home.grid.widget.unknown-type': 'Unknown widget type: {widgetId}',

  
  
  
  'home.widget.unreviewed.all-reviewed': 'All trades reviewed',
  'home.widget.unreviewed.title-review': 'Open Trade Log to review',
  'home.widget.unreviewed.need-review.one': '{count} trade needs review',
  'home.widget.unreviewed.need-review.few': '{count} trades need review',
  'home.widget.unreviewed.need-review.many': '{count} trades need review',
  'home.widget.unreviewed.need-review.other': '{count} trades need review',
  'home.widget.unreviewed.today': '{count} today',
  'home.widget.unreviewed.this-week': '{count} this week',

  
  'home.widget.embedded-note.title': 'Embedded Note',
  'home.widget.embedded-note.select-note': 'Select a Note',
  'home.widget.embedded-note.search-placeholder': 'Search notes...',
  'home.widget.embedded-note.no-notes': 'No notes found',

  'home.widget.embedded-note.open-note': 'Click to open note',
  'home.widget.embedded-note.change-note': 'Change note',
  'home.widget.embedded-note.error.not-found': 'File not found: {path}',
  'home.widget.embedded-note.error.load-failed': 'Failed to load note content',
  'home.widget.embedded-note.error.deleted': 'Source file was deleted',

  
  'home.widget.goals-progress.type.pnl': 'P&L Target',
  'home.widget.goals-progress.type.trades-logged': 'Trade Count',
  'home.widget.goals-progress.type.win-rate': 'Win Rate',
  'home.widget.goals-progress.period.daily': 'Daily',
  'home.widget.goals-progress.period.weekly': 'Weekly',
  'home.widget.goals-progress.period.monthly': 'Monthly',
  'home.widget.goals-progress.period-label.today': 'today',
  'home.widget.goals-progress.period-label.this-week': 'this week',
  'home.widget.goals-progress.period-label.this-month': 'this month',
  'home.widget.goals-progress.period-label.total': 'total',
  'home.widget.goals-progress.trades-count': '{count} trades',
  'home.widget.goals-progress.set-goal': 'Set Goal',
  'home.widget.goals-progress.target': 'Target',
  'home.widget.goals-progress.use-r-multiples': 'Use R-multiples',
  'home.widget.goals-progress.account-aware': 'Account-aware targets',
  'home.widget.goals-progress.no-target-selected':
    'No target for selected account',
  'home.widget.goals-progress.configured-for': 'Configured for {accounts}',
  'home.widget.goals-progress.add-account': 'Add account',
  'home.widget.goals-progress.click-to-set': 'Click to set a goal',
  'home.widget.goals-progress.header.pnl': 'P&L Goal',
  'home.widget.goals-progress.header.trades': 'Trades Goal',
  'home.widget.goals-progress.header.win-rate': 'Win Rate Goal',
  'home.widget.goals-progress.of-target': 'of {target} {period}',
  'home.widget.goals-progress.complete-100': '100% complete',
  'home.widget.goals-progress.complete-percent': '{percent}% complete',
  'home.widget.goals-progress.goal-reached': 'Goal reached',
  'home.widget.goals-progress.aria.save-goal': 'Save goal',
  'home.widget.goals-progress.aria.set-goal': 'Set a goal',
  'home.widget.goals-progress.aria.change-goal': 'Click to change goal',
  'home.widget.goals-progress.type.profit-factor': 'Profit Factor',
  'home.widget.goals-progress.type.expectancy': 'Expectancy',
  'home.widget.goals-progress.type.max-drawdown': 'Max Drawdown',
  'home.widget.goals-progress.period.sessions': 'Sessions',
  'home.widget.goals-progress.period.lifetime': 'All Time',
  'home.widget.goals-progress.period-label.sessions.one':
    'over the last {count} session',
  'home.widget.goals-progress.period-label.sessions.few':
    'over the last {count} sessions',
  'home.widget.goals-progress.period-label.sessions.many':
    'over the last {count} sessions',
  'home.widget.goals-progress.period-label.sessions.other':
    'over the last {count} sessions',
  'home.widget.goals-progress.field.metric': 'Metric',
  'home.widget.goals-progress.field.rule': 'Rule',
  'home.widget.goals-progress.field.limit': 'Limit',
  'home.widget.goals-progress.field.targets': 'Targets',
  'home.widget.goals-progress.field.limits': 'Limits',
  'home.widget.goals-progress.field.period': 'Period',
  'home.widget.goals-progress.field.last': 'Last',
  'home.widget.goals-progress.field.sessions-unit': 'sessions',
  'home.widget.goals-progress.direction.at-least': 'At least',
  'home.widget.goals-progress.direction.at-most': 'At most',
  'home.widget.goals-progress.aria.account-target': '{account} target',
  'home.widget.goals-progress.aria.remove-account': 'Remove {account}',
  'home.widget.goals-progress.header.profit-factor': 'Profit Factor Goal',
  'home.widget.goals-progress.header.expectancy': 'Expectancy Goal',
  'home.widget.goals-progress.header.max-drawdown': 'Drawdown Goal',
  'home.widget.goals-progress.header.limit.pnl': 'P&L Limit',
  'home.widget.goals-progress.header.limit.trades': 'Trade Limit',
  'home.widget.goals-progress.header.limit.win-rate': 'Win Rate Limit',
  'home.widget.goals-progress.header.limit.profit-factor':
    'Profit Factor Limit',
  'home.widget.goals-progress.header.limit.expectancy': 'Expectancy Limit',
  'home.widget.goals-progress.header.limit.max-drawdown': 'Drawdown Limit',
  'home.widget.goals-progress.of-limit': 'of {target} limit {period}',
  'home.widget.goals-progress.limit-used': '{percent}% of limit used',
  'home.widget.goals-progress.over-limit': 'Over the limit',
  'home.widget.goals-progress.limit-exceeded': 'Limit exceeded',

  
  'home.widget.best-hours.title': 'Best Hours',
  'home.widget.best-hours.no-data': 'No trade data',
  'home.widget.best-hours.trades-count': '{count} trades',
  'home.widget.best-hours.win-rate': '{rate}% win',
  'home.widget.best-hours.win-rate-na': 'Win rate unavailable',
  'home.widget.best-hours.days-count': '{count} days',
  'home.widget.best-hours.avg-per-trade': 'avg/trade',

  'home.widget.best-hours.hidden': 'Hidden',
  'home.widget.best-hours.hidden-detail': 'Privacy mode',
  'home.widget.best-hours.no-positive-window': 'No positive window',
  'home.widget.best-hours.insufficient-history': 'Need more data',
  'home.widget.best-hours.sample-requirement': '{count}/2 sampled windows',
  'home.widget.best-hours.developing': 'developing',
  'home.widget.best-hours.no-positive-detail': 'Sampled windows are negative',

  
  'home.widget.aum.title': 'AUM',
  'home.widget.aum.current-trend': 'Current · 30-day trend',
  'home.widget.aum.period.month': 'This Month',
  'home.widget.aum.period.quarter': 'This Quarter',
  'home.widget.aum.period.year': 'This Year',
  'home.widget.aum.period.all': 'All Time',
  'home.widget.aum.unable-to-load': 'Unable to load',
  'home.widget.aum.no-accounts': 'No accounts',
  'home.widget.aum.account-count': '{count} account',
  'home.widget.aum.account-count-plural': '{count} accounts',

  
  'home.widget.streak.title': 'Streak',
  'home.widget.streak.period.ever': 'ever',
  'home.widget.streak.win': 'win',
  'home.widget.streak.wins': 'wins',
  'home.widget.streak.loss': 'loss',
  'home.widget.streak.losses': 'losses',
  'home.widget.streak.in-a-row': 'in a row',
  'home.widget.streak.no-active': 'no active streak',
  'home.widget.streak.start-trading': 'start trading to build a streak',
  'home.widget.streak.best-streak': 'your best streak {period}',
  'home.widget.streak.above-average': 'above your average {period}',
  'home.widget.streak.stay-focused': 'stay focused, keep it going',
  'home.widget.streak.keep-going': 'keep it going',
  'home.widget.streak.good-start': 'good start',
  'home.widget.streak.pause': 'pause before your next trade',
  'home.widget.streak.review': 'review before next trade',
  'home.widget.streak.losses-process': 'losses are part of the process',
  'home.widget.streak.best': 'best',
  'home.widget.streak.avg': 'avg',

  
  'home.widget.drawdown.title': 'Drawdown Limit',
  'home.widget.drawdown.breached': 'Breached',
  'home.widget.drawdown.remaining': 'remaining',
  'home.widget.drawdown.unable-to-load': 'Unable to load',
  'home.widget.drawdown.no-accounts': 'No accounts with limits',

  'home.widget.profit-target.title': 'Profit Target',
  'home.widget.profit-target.achieved': 'Achieved',
  'home.widget.profit-target.remaining': 'remaining',
  'home.widget.profit-target.unable-to-load': 'Unable to load',
  'home.widget.profit-target.no-accounts': 'No accounts with targets',
  'home.widget.account-progress.configure-aria': 'Choose accounts for {widget}',
  'home.widget.account-progress.config-title': 'Accounts shown',
  'home.widget.account-progress.mode.automatic': 'Automatic',
  'home.widget.account-progress.mode.selected': 'Choose accounts',
  'home.widget.account-progress.automatic-drawdown': 'Highest drawdown first.',
  'home.widget.account-progress.automatic-profit-target':
    'Closest to target first.',
  'home.widget.account-progress.max-label': 'Show up to',
  'home.widget.account-progress.max-all': 'All',
  'home.widget.account-progress.select-hint': 'Choose as many as you like.',
  'home.widget.account-progress.no-eligible': 'No accounts to choose from yet.',
  'home.widget.account-progress.none-selected':
    'No accounts selected. Click to choose.',
  'home.widget.account-progress.search': 'Search accounts',
  'home.widget.account-progress.select-all': 'All',
  'home.widget.account-progress.select-none': 'None',
  'home.widget.account-progress.select-all-aria': 'Select all listed accounts',
  'home.widget.account-progress.select-none-aria': 'Clear listed accounts',
  'home.widget.account-progress.no-match': 'No accounts match.',
  'home.widget.account-progress.none-available':
    'None of the chosen accounts can be shown. Click to choose others.',
  'home.widget.eval-roi.title': 'Eval ROI',
  'home.widget.eval-roi.unable-to-load': 'Unable to load',
  'home.widget.eval-roi.no-challenges': 'No prop challenges',
  'home.widget.eval-roi.challenge-count': '{count} eval',
  'home.widget.eval-roi.challenge-count-plural': '{count} evals',
  'home.widget.eval-roi.net': 'Net',
  'home.widget.eval-roi.spent': 'Spent',
  'home.widget.eval-roi.break-even': 'Break-even',
  'home.widget.challenge-alerts.title': 'Challenge Alerts',
  'home.widget.challenge-alerts.unable-to-load':
    'Could not check challenge alerts',
  'home.widget.challenge-alerts.empty': 'No challenge alerts',
  'home.widget.challenge-alerts.count': '{count} alert',
  'home.widget.challenge-alerts.count-plural': '{count} alerts',
  'home.widget.challenge-alerts.more': '+{count} more',
  'home.widget.challenge-alerts.kind.failed': 'Failed',
  'home.widget.challenge-alerts.kind.target': 'Target reached',
  'home.widget.challenge-alerts.kind.passed': 'Passed',
  'home.widget.challenge-alerts.kind.payout': 'Payout ready',
  'home.widget.challenge-alerts.kind.lost': 'Payout no longer available',
  'home.widget.challenge-alerts.kind.unknown-account': 'New account {label}',
  'home.widget.eval-roi.roi-aria': 'Return on evaluation spend',
  
  'home.widget.recent.title': 'Recent',
  'home.widget.recent.unknown': 'Unknown',
  'home.widget.recent.just-now': 'Just now',
  'home.widget.recent.minutes-ago': '{minutes}m ago',
  'home.widget.recent.hours-ago': '{hours}h ago',
  'home.widget.recent.days-ago': '{days}d ago',
  'home.widget.recent.no-items': 'No recent items yet',
  'home.widget.recent.hint': 'Open files or views to see them here',

  
  'home.widget.top-breakdown.title': 'Top {dimension}',
  'home.widget.top-breakdown.configure-title': 'Customise Top {dimension}',
  'home.widget.top-breakdown.aria.customize':
    'Click to customise Top {dimension}',

  'home.widget.setups.trades-count': '{count} trades',
  'home.widget.setups.win-rate': '{rate}% win rate',

  
  'home.widget.weekly.title': 'This Week',
  'home.widget.weekly.no-trades': 'no trades yet this week',
  'home.widget.weekly.breakeven': 'breakeven so far this week',
  'home.widget.weekly.losing-days': '{count} losing days in a row',
  'home.widget.weekly.winning-days': '{count} winning days straight',
  'home.widget.weekly.above-average': 'above your weekly average',
  'home.widget.weekly.below-average': 'below your weekly average',
  'home.widget.weekly.better-than-last': 'better than last week',
  'home.widget.weekly.slower-than-last': 'slower than last week',
  'home.widget.weekly.on-track': 'on track this week',
  'home.widget.weekly.room-to-recover': 'room to recover',
  'home.widget.weekly.solid-start': 'solid start to the week',
  'home.widget.weekly.early-in-week': 'early in the week',
  'home.widget.weekly.no-trade-data': 'No trade data',
  'home.widget.weekly.trade': 'trade',
  'home.widget.weekly.trades': 'trades',
  'home.widget.weekly.no-trades-tooltip': 'no trades',

  
  'home.widget.heatmap.last-3-months': 'Last 3 Months',
  'home.widget.heatmap.last-6-months': 'Last 6 Months',
  'home.widget.heatmap.year-activity': '{year} Activity',
  'home.widget.heatmap.select-year': 'Select Year',
  'home.widget.heatmap.close-selector': 'Close year selector',

  
  'calendar.weekday.mon': 'Mon',
  'calendar.weekday.tue': 'Tue',
  'calendar.weekday.wed': 'Wed',
  'calendar.weekday.thu': 'Thu',
  'calendar.weekday.fri': 'Fri',
  'calendar.weekday.sat': 'Sat',
  'calendar.weekday.sun': 'Sun',
  'calendar.pnl': 'P&L',
  'calendar.week': 'WEEK',
  'calendar.trade': '{count} trade',
  'calendar.trades': '{count} trades',
  'calendar.missed': '{count} missed',
  'calendar.trades-short': '{count}T',
  'calendar.missed-short': '{count}M',
  'calendar.reviewed': 'Reviewed',
  'calendar.month.january': 'January',
  'calendar.month.february': 'February',
  'calendar.month.march': 'March',
  'calendar.month.april': 'April',
  'calendar.month.june': 'June',
  'calendar.month.july': 'July',
  'calendar.month.august': 'August',
  'calendar.month.september': 'September',
  'calendar.month.october': 'October',
  'calendar.month.november': 'November',
  'calendar.month.december': 'December',

  

  
  
  

  
  
  
  'filter.modal.no-setup': 'No Setup',
  'filter.modal.no-tags': 'No Tags',
  'filter.modal.no-mistakes': 'No Mistakes',
  'filter.modal.type.regular': 'Regular',
  'filter.modal.type.backtest': 'Backtest',
  'filter.summary.regular-trades': 'Regular Trades',

  'filter.modal.review-status.reviewed': 'Reviewed',
  'filter.modal.review-status.unreviewed': 'Unreviewed',
  'filter.modal.direction.long-call': 'Long/Call',
  'filter.modal.direction.short-put': 'Short/Put',
  'filter.modal.section.custom-fields': 'Custom Fields',
  'filter.modal.custom-field.none-available': 'No values available',

  
  
  
  'widget.checklist.title': 'DRC Checklist',
  'widget.checklist.weekly-title': 'Weekly Checklist',
  'widget.checklist.tooltip.day-only':
    'Items added here only apply to this day.',
  'widget.checklist.tooltip.weekly':
    'Items added here only apply to this week.',
  'widget.checklist.tooltip.settings-link':
    'For recurring items on all new DRCs, go to Settings > Reviews.',
  'widget.checklist.tooltip.weekly-settings-link':
    'For recurring items on all new weekly reviews, go to Settings > Reviews.',
  'widget.checklist.completed': 'completed',
  'widget.checklist.edit-item': 'Edit item',
  'widget.checklist.delete-item': 'Delete item',
  'widget.checklist.empty.preview': 'No checklist items configured',
  'widget.checklist.empty.add-one': 'No checklist items. Add one below.',
  'widget.checklist.placeholder': 'Add a new checklist item...',
  'widget.checklist.invalid-context':
    "Checklist widget requires a DRC or Weekly Review note (frontmatter type: 'drc' or 'weekly-review')",

  
  'widget.session-mistakes.title': 'Session Mistakes',
  'widget.session-mistakes.subtitle':
    'Log mistakes once for the session instead of repeating them on every trade.',

  'widget.session-mistakes.placeholder': 'Select or create mistakes',
  'widget.session-mistakes.empty': 'No session mistakes logged',

  'widget.day-trade-fields.name': 'Day Trade Fields',
  'widget.day-trade-fields.description':
    'Fields applied to every trade of the day',
  'widget.day-trade-fields.title': 'Day Trade Fields',
  'widget.day-trade-fields.mistakes': 'Mistakes',
  'widget.day-trade-fields.tags': 'Tags',
  'widget.day-trade-fields.not-set': 'Not set',
  'widget.day-trade-fields.apply.one': 'Apply to {count} trade',
  'widget.day-trade-fields.apply.few': 'Apply to {count} trades',
  'widget.day-trade-fields.apply.many': 'Apply to {count} trades',
  'widget.day-trade-fields.apply.other': 'Apply to {count} trades',
  'widget.day-trade-fields.add-field': 'Add field',
  'widget.day-trade-fields.empty':
    'Set a field once and it applies to every trade of this day, including trades you take later.',
  'widget.day-trade-fields.invalid-context':
    "Day Trade Fields widget requires a DRC note (frontmatter type: 'drc')",
  'widget.day-trade-fields.notice-updated.one': 'Updated {count} trade',
  'widget.day-trade-fields.notice-updated.few': 'Updated {count} trades',
  'widget.day-trade-fields.notice-updated.many': 'Updated {count} trades',
  'widget.day-trade-fields.notice-updated.other': 'Updated {count} trades',
  'widget.day-trade-fields.notice-failed.one': 'Could not update {count} trade',
  'widget.day-trade-fields.notice-failed.few':
    'Could not update {count} trades',
  'widget.day-trade-fields.notice-failed.many':
    'Could not update {count} trades',
  'widget.day-trade-fields.notice-failed.other':
    'Could not update {count} trades',
  'widget.day-trade-fields.notice-save-failed': "Couldn't save the day field.",
  'widget.day-trade-fields.notice-conflict':
    'Day Trade Fields changed in another view. Review them and apply again.',
  'widget.day-trade-fields.retry': 'Retry',
  'widget.session-mistakes.invalid-context':
    "Session Mistakes widget requires a DRC note (frontmatter type: 'drc')",

  
  'widget.directional-pnl.title.long': 'Long Trades P&L',
  'widget.directional-pnl.title.short': 'Short Trades P&L',
  'widget.directional-pnl.empty.not-enough':
    'Not enough trades for directional analysis',
  'widget.directional-pnl.empty.no-closed': 'No closed trades for this period',
  'widget.directional-pnl.empty.no-long': 'No long trades this period',
  'widget.directional-pnl.empty.no-short': 'No short trades this period',
  'widget.directional-drawdown.title.long': 'Long Drawdown',
  'widget.directional-drawdown.title.short': 'Short Drawdown',
  'widget.directional-drawdown.empty.not-enough':
    'Not enough closed trades for directional analysis',
  'widget.directional-drawdown.empty.no-closed':
    'No closed directional trades for this period',
  'widget.directional-drawdown.empty.no-long':
    'No long closed trades for this period',
  'widget.directional-drawdown.empty.no-short':
    'No short closed trades for this period',

  
  'widget.missed-trades.title': 'Missed Trades',
  'widget.missed-trades.add-button': 'Add',
  'widget.missed-trades.add-aria': 'Add missed trade',

  'widget.missed-trades.additional-setups': 'Additional Setups:',
  'widget.missed-trades.no-trades-today': 'None today',
  'widget.missed-trades.no-trades-week': 'No missed trades this week',
  'widget.missed-trades.invalid-context':
    'Missed Trades widget is only available in DRC and Weekly review notes.',
  'widget.missed-trades.error-no-date':
    'Cannot determine date for new missed trade',
  'widget.missed-trades.error-open-form':
    "Couldn't open the missed trade form.",
  'widget.backtest-trades.empty': 'No backtest trades for this period',

  
  
  
  'widget.trade-table.column.images': 'Images',
  'widget.trade-table.column.date': 'Date',
  'widget.trade-table.column.entry': 'Entry',
  'widget.trade-table.column.ticker': 'Ticker',
  'widget.trade-table.column.account': 'Account',
  'widget.trade-table.column.pnl': 'P&L',
  'widget.trade-table.column.direction': 'Direction',
  'widget.trade-table.column.setups': 'Setups',
  'widget.trade-table.column.mistakes': 'Mistakes',
  'widget.trade-table.empty': 'No trades for this period',
  'widget.trade-table.status.open': 'OPEN',
  'widget.trade-table.na': 'N/A',
  'widget.trade-table.unknown': 'Unknown',

  'widget.trade-table.image-alt': 'Trade {id} preview',
  'widget.trade-table.fullscreen-title': 'Trade {id} Image',
  'widget.trade-table.fullscreen-alt': 'Trade {id} Image {index}',
  'widget.trade-table.duration.days-hours': '{days}d {hours}h',
  'widget.trade-table.duration.hours-mins': '{hours}h {mins}m',
  'widget.trade-table.duration.mins': '{mins}m',
  'widget.trade-table.pagination.showing':
    'Showing {start}-{end} of {total} trades',
  'widget.trade-table.pagination.prev': '← Prev',
  'widget.trade-table.pagination.next': 'Next →',
  'widget.trade-table.pagination.page': 'Page {current} of {total}',

  
  'widget.pagination.showing': 'Showing {start}-{end} of {total} {items}',
  'widget.pagination.prev': 'Prev',
  'widget.pagination.next': 'Next',
  'widget.pagination.page': 'Page {current} of {total}',

  
  
  
  'widget.empty.no-data': 'No data available',
  'widget.empty.no-trades': 'No trades for this period',
  'widget.empty.no-closed-trades': 'No closed trades for this period',
  'widget.empty.no-daily-data': 'No daily data for this period',
  'widget.empty.no-weekly-data': 'No weekly data for this period',
  'widget.empty.no-monthly-data': 'No monthly data for this period',
  'widget.empty.no-quarterly-data': 'No quarterly data for this period',
  'widget.empty.no-tag-data': 'No tag data available for this period',
  'widget.empty.no-setup-data': 'No setup data available for this period',
  'widget.empty.no-mental-game-data':
    'No mental game data available for {period}',
  'widget.empty.no-technical-game-data':
    'No technical game data available for {period}',

  
  
  
  'widget.invalid-context.title': 'Invalid Context',
  'widget.invalid-context.default':
    'This {widgetType} widget requires a review or trade note',
  'widget.invalid-context.monthly-quarterly-yearly':
    'This widget is only available in Monthly, Quarterly, and Yearly reviews',
  'widget.invalid-context.weekly-monthly-quarterly-yearly':
    'This widget is only available in Weekly, Monthly, Quarterly, and Yearly reviews',
  'widget.invalid-context.quarterly-yearly':
    'This widget is only available in Quarterly and Yearly reviews',
  'widget.invalid-context.yearly-only':
    'This widget is only available in Yearly reviews',
  'widget.invalid-context.monthly-only':
    'This widget is only available in Monthly reviews',
  'widget.invalid-context.weekly-monthly':
    'This widget is only available in Weekly and Monthly reviews',
  'widget.invalid-context.review-note':
    'This widget requires a DRC, Weekly Review, Monthly Review, Quarterly Review, or Yearly Review note',

  
  
  
  'widget.key-levels.title': 'Key Levels',
  'widget.key-levels.support': 'Support',
  'widget.key-levels.resistance': 'Resistance',
  'widget.key-levels.no-levels': 'No levels defined',
  'widget.key-levels.price-placeholder': 'Price...',
  'widget.key-levels.select-importance': 'Select importance',
  'widget.key-levels.remove-level': 'Remove level',
  'widget.key-levels.invalid-context':
    'Key Levels widget requires a DRC, weekly review, or monthly review note',
  'widget.key-levels.source.weekly': 'Weekly',
  'widget.key-levels.source.monthly': 'Monthly',
  'widget.key-levels.open-source-review': 'Open {label} review',
  'widget.key-levels.importance.none': 'None',
  'widget.key-levels.importance.high': 'High',
  'widget.key-levels.importance.medium': 'Medium',
  'widget.key-levels.importance.low': 'Low',
  'widget.key-levels.no-group': 'No group',
  'widget.key-levels.groups.add': 'Group',
  'widget.key-levels.groups.new': 'New group',
  'widget.key-levels.groups.name': 'Group name',
  'widget.key-levels.groups.options': 'Options for {name}',
  'widget.key-levels.groups.rename': 'Rename',
  'widget.key-levels.groups.move-left': 'Move left',
  'widget.key-levels.groups.move-right': 'Move right',
  'widget.key-levels.groups.delete': 'Delete group',
  'widget.key-levels.groups.delete-title': 'Delete “{name}”?',
  'widget.key-levels.groups.delete-message':
    'Its levels in this note ({count}) will be deleted.',
  'widget.key-levels.groups.all': 'All {count}',
  'widget.key-levels.groups.name-taken':
    'A group named “{name}” already exists.',
  'widget.key-levels.groups.changed':
    'This Key Levels widget changed in the note. Try again.',

  
  
  
  'manual-drawdown.notice.deleted': 'Snapshot deleted',
  'manual-drawdown.notice.updated': 'Snapshot updated',
  'manual-drawdown.notice.added': 'Snapshot added',
  'manual-drawdown.validation.date-required': 'Date is required',
  'manual-drawdown.validation.invalid-date': 'Please enter a valid date',
  'manual-drawdown.validation.future-date': 'Date cannot be in the future',
  'manual-drawdown.validation.limit-required': 'Drawdown limit is required',
  'manual-drawdown.validation.limit-positive':
    'Drawdown limit must be a positive number',
  'manual-drawdown.validation.duplicate-date':
    'A snapshot already exists for this date. Please choose a different date or edit the existing one.',
  'manual-drawdown.section.recorded': 'Recorded snapshots',
  'manual-drawdown.table.date': 'Date',
  'manual-drawdown.table.limit': 'Drawdown limit',
  'manual-drawdown.table.note': 'Note',
  'manual-drawdown.table.actions': 'Actions',
  'manual-drawdown.button.editing': 'Editing',
  'manual-drawdown.button.edit': 'Edit',
  'manual-drawdown.button.delete': 'Delete',
  'manual-drawdown.header.edit': 'Edit snapshot',
  'manual-drawdown.header.add': 'Add new snapshot',
  'manual-drawdown.field.date': 'Drawdown date',
  'manual-drawdown.field.date-desc': 'When the broker issued this limit',
  'manual-drawdown.field.limit': 'Minimum balance ($)',
  'manual-drawdown.field.limit-desc': 'Lowest balance allowed',
  'manual-drawdown.field.note': 'Note',
  'manual-drawdown.field.note-desc': 'Additional context for this snapshot',
  'manual-drawdown.placeholder.note': 'e.g., End of month statement',
  'manual-drawdown.button.update': 'Update snapshot',
  'manual-drawdown.button.add': 'Add snapshot',
  'manual-drawdown.button.cancel-edit': 'Cancel edit',
  'manual-drawdown.modal.delete-title': 'Delete Snapshot?',
  'manual-drawdown.modal.delete-confirm':
    'Delete drawdown snapshot from {date}?',
  'manual-drawdown.modal.delete-limit': 'Drawdown limit: {limit}',
  'manual-drawdown.modal.delete-warning': 'This action cannot be undone.',

  
  
  
  'dashboard.selector.title': 'Add to Dashboard',
  'dashboard.selector.subtitle':
    'Browse charts and metrics by preview and click one to add it to your Dashboard.',
  'dashboard.selector.tab.performance': 'Performance',
  'dashboard.selector.tab.breakdowns': 'Breakdowns',
  'dashboard.selector.tab.risk': 'Risk & Analysis',
  'widget-drawer.tab.all': 'All',
  'widget-drawer.search.placeholder': 'Search widgets',
  'widget-drawer.section.available': 'Available',
  'widget-drawer.section.in-use': 'In use',
  'widget-drawer.empty-search': 'No widgets match your search',
  'widget-drawer.added-count': '{count} added',
  'widget-drawer.add-aria': 'Add {name}',
  'widget-drawer.remove': 'Remove',
  'widget-drawer.remove-aria': 'Remove {name}',
  'dashboard.selector.metrics': 'Metrics',

  
  'metric.expectancyGap.name': 'Expectancy Gap',
  'metric.expectancyGap.description': 'Actual vs. expected R per trade.',
  'expectancy-gap.expected': 'Expected (R/trade)',
  'expectancy-gap.realized': 'Realized (R/trade)',
  'expectancy-gap.sample':
    '{included} of {total} closed trades have usable net R.',
  'expectancy-gap.method-title': 'How this is calculated',
  'expectancy-gap.benchmark-help':
    'Model/backtest average. Shared across filters; blank clears.',
  'expectancy-gap.formula': 'Gap = realized − expected',
  'expectancy-gap.realized-help':
    'Realized = average net R of closed trades with usable risk data.',
  'expectancy-gap.interpretation':
    'Negative = below model; positive = above. This does not explain why.',
  'expectancy-gap.method':
    'Gap = realized − expected. Realized is the mean net R of fully closed actual trades, including breakeven. Open, missed and backtest trades are excluded. Missing P&L or risk data is excluded, not counted as zero. Recorded R or trade-specific risk is used, never the current default risk. Exit-date filters count each whole trade once at its final close. Use an independent model or historical benchmark with matching costs. A negative gap means underperformance, not proof of poor execution. Clear the benchmark to unset it.',
  'expectancy-gap.invalid': 'Enter a finite number, or leave blank to clear.',
  'expectancy-gap.save-failed': 'Could not save the benchmark. Please retry.',
  'widget.pnlChart.name': 'Cumulative P&L',
  'widget.pnlChart.description': 'Cumulative P&L over time',

  'widget.longPnLChart.name': 'Long P&L',
  'widget.longPnLChart.description':
    'Cumulative P&L curve for long closed trades only',
  'widget.shortPnLChart.name': 'Short P&L',
  'widget.shortPnLChart.description':
    'Cumulative P&L curve for short closed trades only',
  'widget.performanceCalendar.name': 'Performance Calendar',
  'widget.performanceCalendar.description': 'Calendar of your daily P&L',

  'widget.dailyPerformance.name': 'Daily Performance',
  'widget.dailyPerformance.description': 'P&L for each trading day',

  'widget.tradesChart.name': 'Trades Chart',
  'widget.tradesChart.description': 'P&L for each individual trade',
  'widget.mfeScatter.name': 'MFE vs Realized PnL',
  'widget.mfeScatter.description':
    'Best open profit vs final P&L for each trade',
  'widget.excursionScatter.y': 'Realized PnL ({unit})',
  'widget.excursionScatter.winners': 'Winners',
  'widget.excursionScatter.losers': 'Losers',
  'widget.excursionScatter.breakeven': 'Breakeven',
  'widget.mfeScatter.empty': 'No closed trades with usable MFE in this unit.',
  'widget.maeScatter.name': 'MAE vs Realized PnL',
  'widget.maeScatter.description':
    'Worst open loss vs final P&L for each trade',
  'widget.maeScatter.empty': 'No closed trades with usable MAE in this unit.',
  'widget.mfeBars.name': 'MFE left on the table',
  'widget.mfeBars.description':
    "How much of each trade's best open profit was kept",
  'widget.mfeBars.empty': 'Not enough trades with an MFE yet',
  'widget.idealExitBars.name': 'Ideal exit left on the table',
  'widget.idealExitBars.description':
    "How much of each trade's ideal exit was kept",
  'widget.idealExitBars.empty': 'Not enough trades with an ideal exit yet',
  'widget.leftOnTable.realized': 'Realized',
  'widget.leftOnTable.left': 'Left on the table',
  'widget.leftOnTable.reference.mfe': 'MFE {amount}',
  'widget.leftOnTable.reference.ideal': 'Ideal exit {amount}',
  'widget.leftOnTable.loss.mfe': 'Was up, closed at a loss',
  'widget.leftOnTable.loss.ideal': 'Ideal was a win, closed at a loss',
  'widget.leftOnTable.beat': 'Beat it by {amount}',
  'widget.leftOnTable.kept': 'Kept {percent}, left {amount}',
  'widget.setupExitBars.name': 'Left on the table by setup',
  'widget.setupExitBars.description':
    'What each setup left on the table, and how often you exited early.',
  'widget.setupExitBars.empty': 'Needs {count} trades with a setup and an MFE',
  'widget.setupExits.left': 'Left on the table {amount}',
  'widget.setupExits.mfe': 'MFE',
  'widget.setupExits.ideal': 'Ideal exit',
  'widget.setupExits.shown': '{shown} of {total} setups',
  'widget.setupExits.trades': 'Trades: {count}',
  'widget.setupExits.ideal-coverage': 'Ideal exit on {count} of {total} trades',
  'widget.setupExits.early': 'Early exit {percent} ({early} of {total})',
  'widget.setupExits.no-ideal': 'No ideal exit data',
  'widget.setupExits.no-mfe': 'No MFE data',
  'widget.setupExits.kept': 'Kept {percent} of MFE',

  'widget.weekdayPerformance.name': 'Weekday Performance',
  'widget.weekdayPerformance.description': 'P&L for each day of the week',

  'widget.hourlyPerformance.name': 'Hourly Performance',
  'widget.hourlyPerformance.description': 'P&L for each hour of the day',

  'widget.tickerPerformance.name': 'Ticker Performance',
  'widget.tickerPerformance.description':
    'Ranked bars comparing performance by ticker',
  'widget.tradesChart.limit': '{count} Trades',
  'widget.drawdownChart.name': 'Drawdown Chart',
  'widget.drawdownChart.description':
    'Drop from your previous realized P&L high',

  'widget.directionalDrawdownChart.name': 'Directional Realized Drawdown',

  'widget.longDrawdownChart.name': 'Long Drawdown',
  'widget.longDrawdownChart.description': 'Drawdown for long trades only',

  'widget.shortDrawdownChart.name': 'Short Drawdown',
  'widget.shortDrawdownChart.description': 'Drawdown for short trades only',

  'widget.drawdownStats.no-conversion':
    'Drawdown stats are unavailable for mixed currencies without FX conversion.',
  'widget.recentTrades.name': 'Recent Trades',
  'widget.recentTrades.description':
    'Shows the 10 most recent trades with details',
  'widget.recentTrades.date': 'Date',
  'widget.recentTrades.ticker': 'Ticker',
  'widget.recentTrades.direction': 'Direction',
  'widget.recentTrades.pnl': 'P&L',
  'widget.recentTrades.no-trades': 'No trades found',
  'widget.recentTrades.empty-submessage':
    'Try selecting a different date range',
  'widget.recentTrades.unknown': 'Unknown',
  'widget.rollingWinRate.name': 'Rolling Win/Loss Ratio',
  'widget.rollingWinRate.description':
    'Average win vs loss ratio over recent trades',

  'widget.rollingStats.name': 'Rolling Avg Win/Loss',
  'widget.rollingStats.description': 'Average win and loss over recent trades',
  'widget.rollingStatsWinRate.name': 'Rolling Win Rate',
  'widget.rollingStatsWinRate.description': 'Win rate over recent trades',
  'widget.rollingStatsProfitFactor.name': 'Rolling Profit Factor',
  'widget.rollingStatsProfitFactor.description':
    'Profit factor over recent trades',
  'widget.rollingStatsExpectancy.name': 'Rolling Expectancy',
  'widget.rollingStatsExpectancy.description': 'Expectancy over recent trades',
  'widget.rollingStatsAvgSessionPnL.name': 'Rolling Avg Session P&L',
  'widget.rollingStatsAvgSessionPnL.description':
    'Average P&L per trading session',

  
  
  

  
  
  
  'shared.filter.disabled-preview': 'Filters disabled in preview',
  'shared.filter.open': 'Open filters',
  'shared.filter.active-count': '{count} active filters',

  
  
  
  'ui.toggle-switch.aria-label': 'Toggle switch',
  'ui.folder-browser.placeholder': 'Select a folder...',
  'ui.folder-browser.root': 'Root',
  'ui.folder-browser.clear-aria': 'Clear to use default location',

  
  
  

  
  
  
  'combobox.placeholder.default': 'Select or type...',
  'combobox.placeholder.creatable': 'Select or type to add new...',
  'combobox.aria.remove-item': 'Remove {item}',
  'combobox.add-option': 'Add "{value}"',
  'trade-form.instrument.your-symbols': 'Your symbols',
  'trade-form.instrument.library': 'Journalit library',
  'trade-form.instrument.tick-value': '{value} per tick',
  'trade-form.instrument.pip-size': 'Pip {value}',
  'trade-form.instrument.cfd-broker-size': 'Contract size from your broker',

  
  
  

  
  'error.render-component': 'Error rendering {component}: {error}',

  
  'error.session-expired':
    'Your session has expired. Sign in again in plugin settings.',
  'error.ftp-not-found':
    'FTP account not found. The system will automatically create one for you.',
  'error.no-trading-data':
    'No trading data found. Please ensure your MetaTrader account is properly connected and has trade history.',
  'error.unable-connect-service':
    'Unable to connect to trading data service. Please check your internet connection.',
  'error.invalid-verification-code':
    'Invalid verification code. Please check the code and try again.',
  'error.invalid-registration-data':
    'Invalid registration data. Please check your settings and try again.',
  'error.invalid-request':
    'Invalid request. Please check your input and try again.',
  'error.access-denied':
    'Access denied. Please check your account permissions or contact support.',
  'error.too-many-requests':
    'Too many requests. Please wait a moment before trying again.',
  'error.service-unavailable':
    'Trading data service is temporarily unavailable. Please try again in a few minutes.',
  'error.server-error':
    'Server error occurred. Please try again later or contact support if the problem persists.',
  'error.network-error':
    'Cannot connect to trading data service. Please check your internet connection and try again.',
  'error.unknown': 'Unknown error occurred',
  'error.unexpected':
    'An unexpected error occurred. Please try again or contact support if the problem persists.',

  
  'error.settings.invalid-pattern':
    'Invalid validation pattern. Please check your regular expression and try again.',
  'error.settings.field-name-conflict':
    'This field name conflicts with an existing field. Please choose a different name.',
  'error.settings.invalid-field-name':
    'Invalid field name. Field names can only contain letters, numbers, and underscores.',
  'error.settings.save-failed': "Couldn't save your changes.",
  'error.settings.load-failed':
    'Unable to load custom field settings. Your custom fields may not display correctly.',
  'error.settings.import-failed':
    'Unable to import field settings. Please check the file format and try again.',
  'error.settings.create-failed':
    'Unable to create the custom field. Please check your input and try again.',
  'error.settings.remove-failed':
    'Unable to remove the custom field. Please try again.',
  'error.settings.generic':
    'An error occurred while managing custom fields. Please check your settings and try again.',

  
  'error.options.duplicate':
    'This option already exists. Please choose a different name.',
  'error.options.invalid-ticker':
    'Invalid ticker symbol. Use only letters, numbers, and periods (e.g., AAPL, SPX).',
  'error.options.add-ticker-failed':
    'Unable to add ticker symbol. Please check the format and try again.',
  'error.options.add-failed':
    'Unable to add option. It may already exist or be invalid.',
  'error.options.update-failed':
    'Unable to update option. It may already exist or be invalid.',
  'error.options.remove-failed': 'Unable to remove option. Please try again.',
  'error.options.no-options-reset':
    'No options to reset. The category is already empty.',
  'error.options.reset-failed': 'Unable to reset options. Please try again.',
  'error.options.save-failed': "Couldn't save your option changes.",
  'error.options.generic':
    'An error occurred while managing options. Please try again.',

  
  'error.clipboard.permission-denied':
    'Clipboard access denied. Please allow clipboard permissions in your browser for paste functionality.',
  'error.clipboard.not-supported':
    'Clipboard paste is not supported in your browser. Try using Ctrl+V or Cmd+V instead.',
  'error.clipboard.image-too-large':
    'Image is too large to paste. Please use images smaller than 10MB.',
  'error.clipboard.no-content':
    'Nothing found in clipboard to paste. Try copying an image first.',
  'error.clipboard.no-images':
    'No images found in clipboard. Make sure you copied an image, not text or other content.',
  'error.clipboard.network-error':
    'Network error occurred while processing paste. Please check your connection and try again.',
  'error.clipboard.paste-failed':
    'Unable to complete paste operation. Please try copying the image again and pasting.',
  'error.clipboard.generic':
    'Clipboard operation failed. Please try copying your content again and pasting.',

  
  
  

  'datetime.aria.open-picker': 'Open date picker',

  
  
  
  'modal.template-switch.title': 'Switch Layout?',
  'modal.template-switch.switching-from': "You're switching from",
  'modal.template-switch.switching-to': 'to',
  'modal.template-switch.has-content-title': 'This note has content',
  'modal.template-switch.has-content-desc':
    "Content will be reorganized to fit the new layout. Any content that doesn't fit will be preserved at the bottom of the note for you to review.",
  'modal.template-switch.cannot-undo':
    'This cannot be undone (but you can switch back).',
  'modal.template-switch.button.switch': 'Switch Layout',

  
  
  

  
  
  

  
  
  
  'skeleton.tradelog.loading': 'Loading trade data',
  'skeleton.dashboard-widget.loading': 'Loading widget data',
  'skeleton.account-page.loading': 'Loading account page',

  'grid.aria.remove-widget': 'Remove widget',

  

  'trade.metadata.broker-comment': 'Broker Comment',

  
  
  
  'navigation.title': 'Journalit',
  'calendar.sidebar.title': 'Performance Calendar',
  'navigation.section.overview': 'Overview',
  'navigation.section.reviews': 'Reviews',
  'navigation.section.tools': 'Tools',
  'navigation.edit-mode.toggle': 'Customise navigation',
  'navigation.edit-mode.hide-item': 'Hide navigation item',
  'navigation.edit-mode.restore-section': 'Hidden Items',
  'navigation.edit-mode.restore': 'Restore',
  'navigation.items.nav-settings': 'Settings',
  'navigation.shortcuts.add': 'Add shortcut',
  'navigation.shortcuts.remove': 'Remove shortcut',
  'navigation.shortcuts.close': 'Close shortcut picker',
  'navigation.shortcuts.search': 'Search accounts and setups',
  'navigation.shortcuts.accounts': 'Accounts',
  'navigation.shortcuts.setups': 'Setups',
  'navigation.shortcuts.empty': 'No accounts or setups available',
  'navigation.shortcuts.unavailable': 'Unavailable',
  'navigation.shortcuts.added': 'Added',
  'navigation.shortcuts.parent-required':
    'Remove its shortcuts before hiding this navigation item.',
  'navigation.items.nav-home': 'Home',
  'navigation.items.nav-dashboard': 'Dashboard',
  'navigation.items.nav-trade-log': 'Trade Log',
  'navigation.items.nav-account-dashboard': 'Accounts',
  'navigation.items.nav-mistakes': 'Mistakes',
  'navigation.items.nav-drc': "Today's DRC",
  'navigation.items.nav-weekly': "This Week's Review",
  'navigation.items.nav-monthly': "This Month's Review",
  'navigation.items.nav-quarterly': "This Quarter's Review",
  'navigation.items.nav-yearly': "This Year's Review",
  'navigation.items.nav-add-trade': 'Add Trade',
  'navigation.items.nav-layout-builder': 'Layout Builder',
  'navigation.items.nav-quick-import': 'Quick Import',
  'navigation.items.nav-sync-trades': 'Sync Trades',
  'navigation.items.nav-csv-import': 'Trade Import',
  'navigation.items.nav-session-mode': 'Session Mode',
  'navigation.items.nav-economic-calendar': 'Economic Calendar',
  'navigation.items.nav-position-size': 'Position Size Calculator',
  'notice.error.open-navigation-sidebar':
    "Couldn't open the navigation sidebar.",
  'navigation.setting.open': 'Navigation sidebar',
  'navigation.setting.open.desc':
    "Reveal it now and expand Obsidian's sidebar if it is collapsed.",
  'navigation.setting.open.button': 'Open Sidebar',
  'calendar.setting.open': 'Calendar sidebar',
  'calendar.setting.open.button': 'Open Calendar',
  'notice.error.open-calendar-sidebar': "Couldn't open the calendar.",
  'navigation.setting.tab-behavior': 'Navigation opens in',
  'navigation.setting.tab-behavior.desc':
    'How to open views and reviews from Journalit sidebars',
  'navigation.setting.tab-behavior.new-tab': 'Open in new tab',
  'navigation.setting.tab-behavior.replace': 'Replace active tab',
  'navigation.search.placeholder': 'Search trades & reviews...',
  'navigation.search.clear': 'Clear search',
  'navigation.search.section.trades': 'Trades',
  'navigation.search.section.reviews': 'Reviews',
  'navigation.search.empty': 'No results found',
  'navigation.search.trade-open': 'Open',

  'command.open-navigation-sidebar': 'Open navigation sidebar',
  'command.open-calendar-sidebar': 'Open calendar sidebar',
  'command.open-economic-calendar': 'Open economic calendar',
  'widget.previous-trading-day-context.name': 'Previous Trading Day Context',
  'widget.previous-trading-day-context.description':
    'Read-only context pulled from headings in the previous DRC',
  'widget.previous-trading-day-context.reference-label': 'Previous DRC',
  'widget.previous-trading-day-context.open-source': 'Open',
  'widget.previous-trading-day-context.image-alt-prefix': 'Previous DRC image',
  'widget.previous-trading-day-context.no-sections-configured':
    'Choose at least one section in the layout settings.',
  'widget.previous-trading-day-context.preview-note':
    'Yesterday price swept liquidity, rejected from the weekly level, and closed back inside the planned range.',
  'widget.previous-trading-day-context.preview-bullet-two':
    'Main deviation: entered before confirmation on the first pullback.',
  'widget.previous-trading-day-context.preview-source':
    'Preview: previous DRC from the prior trading day',
  'widget.previous-trading-day-context.preview-bullet-one':
    'Daily bias matched the plan after the opening drive.',
  'widget.weekly-drc-context.name': 'Daily Reviews by Weekday',
  'widget.weekly-drc-context.description':
    'Show selected DRC sections for each day in the weekly review',

  'widget.weekly-drc-context.no-activity': 'No activity for this day.',
  'widget.weekly-drc-context.no-sections-configured':
    'Choose at least one DRC section in the layout settings.',
  'widget.weekly-drc-context.current-week-not-found':
    'Current weekly review not found.',
  'widget.weekly-drc-context.current-week-date-not-found':
    'Current weekly review date not found.',
  'widget.weekly-drc-context.load-error': 'Failed to load weekly DRC review.',
  'widget.weekly-drc-context.invalid-context':
    'This widget is only available in Weekly Review notes',
  'templateEditor.widget.weekly-drc-day-label': 'Day',

  'templateEditor.widget.weekly-drc-start-collapsed': 'Start collapsed',
  'templateEditor.widget.weekly-drc-day-all': 'All days',

  'templateEditor.widget.previous-context-sections-label':
    'Sections to include',
  'templateEditor.widget.previous-context-heading-label':
    'Previous DRC section heading',
  'templateEditor.widget.previous-context-heading-placeholder':
    'Choose a heading',
  'templateEditor.widget.review-context-fields.selection': 'Fields to display',
  'templateEditor.widget.review-context-fields.selection.all': 'All fields',
  'templateEditor.widget.review-context-fields.selection.group': 'Field group',
  'templateEditor.widget.review-context-fields.selection.fields':
    'Specific fields',
  'templateEditor.widget.review-context-fields.group': 'Group',
  'templateEditor.widget.review-context-fields.group-placeholder':
    'Select group',
  'templateEditor.widget.review-context-fields.fields': 'Fields',
  'templateEditor.widget.review-context-fields.fields-placeholder':
    'Select fields',
  'templateEditor.widget.review-context-fields.no-fields':
    'Create review fields in Settings first.',

  'templateEditor.widget.review-context-fields.context': 'Context',
  'templateEditor.widget.review-context-fields.context.both': 'Both',
  'templateEditor.widget.review-context-fields.inherited': 'Inherited',
  'templateEditor.widget.review-context-fields.current': 'Current',
  'templateEditor.widget.review-context-fields.empty-values': 'Empty values',
  'templateEditor.widget.review-context-fields.hide-empty': 'Hide empty values',
  'templateEditor.widget.session-log.hide-empty-outside':
    'Hide outside-session log when empty',
  'templateEditor.widget.key-levels.inherited': 'Weekly and monthly levels',
  'templateEditor.widget.key-levels.inherited-show': 'Show',
  'templateEditor.widget.key-levels.inherited-hide': 'Hide',
  'templateEditor.widget.trade-review.more-context': 'More context',
  'templateEditor.widget.trade-review.notes-sections': 'Notes sections',
  'templateEditor.widget.trade-review.notes-all': 'All notes',
  'templateEditor.widget.trade-review.notes-sections-empty':
    'Add section headers under Note Sections in your trade layout',
  'templateEditor.widget.trade-review.placement.cards': 'Stat cards',
  'templateEditor.widget.trade-review.placement.visible': 'Always visible',
  'templateEditor.widget.trade-review.future-custom-fields':
    'Custom fields added later',
  'templateEditor.widget.trade-review.display': 'Display',
  'templateEditor.widget.trade-review.show-images': 'Show images',
  'templateEditor.widget.trade-review.fields-none': 'No fields',
  'templateEditor.widget.trade-review.questions': 'Review questions',
  'templateEditor.widget.trade-review.questions-help':
    'Choose the prompts shown for each trade outcome. Question IDs remain stable so saved answers stay connected when you edit or reorder prompts.',
  'templateEditor.widget.trade-review.outcome.win': 'Wins',
  'templateEditor.widget.trade-review.outcome.loss': 'Losses',
  'templateEditor.widget.trade-review.outcome.breakeven': 'Breakeven',
  'templateEditor.widget.trade-review.outcome.open': 'Open',
  'templateEditor.widget.trade-review.questions-empty':
    'No questions for this outcome.',
  'templateEditor.widget.trade-review.question-label': 'Question',
  'templateEditor.widget.trade-review.question-placeholder':
    'Type a review question',
  'templateEditor.widget.trade-review.answer-placeholder-label':
    'Answer placeholder',
  'templateEditor.widget.trade-review.answer-placeholder':
    'Optional prompt shown in the answer field',
  'templateEditor.widget.trade-review.add-question': '+ Add question',
  'templateEditor.widget.trade-review.answer-type-label': 'Answer type',
  'templateEditor.widget.trade-review.answer-type-text': 'Text',
  'templateEditor.widget.trade-review.answer-type-choice': 'Choice',
  'templateEditor.widget.trade-review.option-placeholder': 'Option label',
  'templateEditor.widget.trade-review.add-option': '+ Add option',
  'templateEditor.widget.trade-review.condition-label': 'Show when',
  'templateEditor.widget.trade-review.condition-always': 'Always shown',
  'templateEditor.widget.trade-review.condition-option-label':
    'When Q{questionNumber} = {option}',
  'templateEditor.widget.previous-context-add-section': '+ Add section',

  'templateEditor.widget.previous-context-fallback-label':
    'Previous DRC fallback',
  'templateEditor.widget.previous-context-fallback-nearest':
    'Nearest earlier DRC',
  'templateEditor.widget.previous-context-fallback-expected':
    'Expected previous trading day only',
  'calendar.aria.open-daily-review': 'Open daily review for {date}',
  'calendar.aria.open-weekly-review': 'Open weekly review for {date}',
  'calendar.aria.open-monthly-review': 'Open monthly review for {date}',
  'calendar.aria.open-quarterly-review': 'Open quarterly review for {date}',

  'csv.mapper.aria.map-column': 'Map column {header}',
  'command.quick-import-trades': 'Quick import trades',
  'command.sync-trades-now': 'Sync Trades',
  'trade-import.error.file-empty':
    'This file is empty. Export the file again and try again.',
  'trade-import.error.file-too-large':
    'Selected file exceeds the Trade Import size limit',
  'trade-import.error.file-type-unsupported':
    'Selected file type is not supported by Trade Import',
  'trade-import.error.broker-file-type-unsupported':
    'Selected broker does not support this file type',
  
  'quick-import.title': 'Quick Import',
  'quick-import.subtitle':
    'Use your favorite Trade Import setup to preview and import a file faster.',
  'quick-import.gate.sign-in':
    'Sign in or create a free Journalit account to preview files in Trade Import. Pro is only required when you import the trades.',
  'quick-import.gate.sign-in-cta': 'Sign in to preview free',
  'quick-import.gate.pro': 'Quick Import is included with Trade Import Pro.',
  'quick-import.gate.preview-free': 'Preview your file free',
  'quick-import.message.needs-setup':
    'Choose a favorite broker or template in Trade Import before using Quick Import.',
  'quick-import.message.capabilities-failed':
    'Quick Import setup could not be loaded.',
  'quick-import.message.mapping-required':
    'This file needs column mapping. Open the full Trade Import flow to review mappings.',
  'quick-import.message.preview-failed':
    'This file needs review in the full Trade Import flow.',
  'quick-import.message.no-importable':
    'No importable trades were found. Review this file in Trade Import for details.',

  'quick-import.privacy-note':
    'The selected file and import options are uploaded to Journalit. Encrypted diagnostic captures expire after 1 day (free) or 14 days (Pro); previews expire after 7 days. Optional AI mapping sends headers and sample rows to an AI model. Trade Import sends no separate client telemetry or background failure reports.',
  'quick-import.dropzone.title': 'Drop a broker export here',
  'quick-import.dropzone.subtitle': 'Or click to choose a file',

  'quick-import.status.checking-subscription':
    'Checking subscription status...',
  'quick-import.status.analysing': 'Analysing and preparing preview...',
  'quick-import.status.importing': 'Importing...',
  'quick-import.processing.sent-to-server':
    'Uploaded to Journalit for private processing',
  'quick-import.file.selected': 'Selected file',
  'quick-import.file.processed': 'Processed and ready to write to your vault',
  'quick-import.summary.title': 'Ready to import',

  'quick-import.summary.to-import': 'To import',
  'quick-import.summary.duplicates': 'Duplicates',
  'quick-import.summary.failed': 'Needs review',
  'quick-import.summary.failed-rows': 'Rows not imported',
  'quick-import.summary.incomplete-rows': 'Incomplete rows skipped',
  'quick-import.complete.title': 'Import complete',
  'quick-import.complete.message':
    '{written} written, {duplicates} duplicates, {failed} need review.',
  'quick-import.action.open-full': 'Open full Trade Import',
  'quick-import.action.review-in-trade-import': 'Review in Trade Import',
  'quick-import.action.setup-in-trade-import': 'Set up in Trade Import',
  'quick-import.action.replace-file': 'Replace file',
  'quick-import.action.import-count.one': 'Import {count} trade',
  'quick-import.action.import-count.few': 'Import {count} trades',
  'quick-import.action.import-count.many': 'Import {count} trades',
  'quick-import.action.import-count.other': 'Import {count} trades',
  'quick-import.preview.more': '+ {count} more processed trades',

  'trade-import.notice.capabilities-failed': "Couldn't load Trade Import.",
  'trade-import.notice.open-failed': "Couldn't open Trade Import.",
  'trade-import.notice.template-exists':
    'A Trade Import template with this name already exists',
  'trade-import.notice.template-saved': 'Trade Import template saved',
  'trade-import.notice.analyse-failed': "Couldn't analyse the file.",
  'trade-import.notice.preview-failed': 'Trade Import preview failed',
  'trade-import.notice.free-preview-rate-limited':
    'Free preview limit reached. Start PRO or try again in about {minutes} minutes.',
  'trade-import.notice.free-preview-storage-limit-reached':
    'Free preview storage can hold up to {limit} trades. You have {storedItems} stored, and this file would add {requestedItems}. Wait for an earlier preview to expire or start PRO.',
  'trade-import.preview-error.guidance':
    'Check that every required field is mapped, the selected date format matches your file, and numeric columns contain valid trade values.',
  'trade-import.notice.complete':
    'Trade Import complete: {written} written or updated, {duplicateCount} duplicates, {failedCount} failed',
  'trade-import.free-offer.first-import': 'Your first import is free',
  'trade-import.free-offer.no-card': 'No card needed',

  'trade-import.step.select': 'Upload',
  'trade-import.step.privacy': 'Privacy note',
  'trade-import.step.analyse': 'Review',
  'trade-import.step.preview': 'Import',
  'trade-import.label.template': 'Local mapping template',
  'trade-import.label.template-actions': 'Template actions',
  'trade-import.template.none': 'No template',
  'trade-import.label.account': 'Account',
  'trade-import.label.broker': 'Export source / platform',
  'trade-import.label.asset-type': 'Asset type',
  'trade-import.label.destination': 'Import as',
  'trade-import.destination.live': 'Regular trades',
  'trade-import.destination.backtest': 'Backtest trades',
  'trade-import.destination.backtest-hint':
    'Saved as backtest trades, separate from your live trades.',
  'trade-import.label.export-format': 'Export type',
  'trade-import.format.tradingview.paper': 'Paper Trading',
  'trade-import.format.tradingview.strategy': 'Strategy Tester',
  'trade-import.format.tradingview.paper-hint':
    'The Order History export from the Paper Trading panel.',
  'trade-import.format.tradingview.strategy-hint':
    'The List of Trades export from the Strategy Tester.',
  'trade-import.label.symbol': 'Symbol',
  'trade-import.symbol.hint':
    "This export doesn't name the symbol it was tested on. Enter it as TradingView shows it, for example CME_MINI:ES1!.",
  'trade-import.asset.stock': 'Stock',
  'trade-import.asset.options': 'Options',
  'trade-import.asset.futures': 'Futures',
  'trade-import.asset.forex': 'Forex',
  'trade-import.asset.crypto': 'Crypto',
  'trade-import.manual-mode.price-based':
    'Orders or fills (matched into trades)',
  'trade-import.manual-mode.direct-pnl': 'One trade per row (uses P/L)',
  'trade-import.label.ai-mapping': 'Request AI mapping suggestions',
  'trade-import.privacy.copy':
    'The selected file and import options are uploaded to Journalit. Encrypted diagnostic captures expire after 1 day (free) or 14 days (Pro); previews expire after 7 days. Optional AI mapping sends headers and sample rows to an AI model. Trade Import sends no separate client telemetry or background failure reports. Exports may contain account identifiers, trade history, notes, prices, quantities, fees, balances and P/L. Requests also send custom field definitions and saved options; preview includes the target account name. Disable AI mapping to avoid AI processing.',

  'trade-import.action.analyse': 'Analyse file',
  'trade-import.action.choose-file': 'Click to upload or drag and drop',
  'trade-import.hyperliquid.export-guidance':
    'Use Trade History → Export as CSV in Hyperliquid, not Export More (a separate third-party report). Do not use Funding History or Order History.',
  'trade-import.hyperliquid.date-us': 'US: month/day/year - 24-hour time',
  'trade-import.hyperliquid.date-day-first':
    'Day-first: day/month/year, with or without “ - ” before the time',
  'trade-import.hyperliquid.date-german':
    'German: day.month.year - 24-hour time',
  'trade-import.hyperliquid.invalid-time-zone':
    'Could not detect this device’s time zone. Check your system settings.',
  'trade-import.hyperliquid.backend-update-required':
    'Hyperliquid import needs a server update before preview. Please try again later.',
  'trade-import.action.drop-file': 'Drop file to upload',
  'trade-import.analyse.detected':
    'Read your {fileType} file. Check the rows below, then match each column to a trade field.',
  'trade-import.analyse.detected-native':
    'Read your {fileType} file. Check the rows below, then select Generate preview.',
  'trade-import.table.screenshots': 'Screenshots',
  'trade-import.preview.screenshot-alt':
    'Screenshot for {symbol} from spreadsheet row {row}',
  'trade-import.preview.screenshots-more': '{count} more',
  'trade-import.preview.include-screenshots':
    'Add the screenshots from your spreadsheet to their trades ({count})',
  'trade-import.completion.screenshots-added':
    'Screenshots added from your spreadsheet: {count}',
  'trade-import.completion.screenshots-failed':
    "Screenshots from your spreadsheet that couldn't be added: {count}",
  'trade-import.preview.import-anyway': 'Import anyway',
  'trade-import.preview.import-anyway-aria': 'Import {symbol} on {date} anyway',
  'trade-import.preview.import-all-anyway':
    'Import all {count} possible duplicates anyway',
  'csv.mapper.missing-fields.pnl-or-prices':
    'Or map Entry Price, Exit Price and Quantity to calculate P/L from prices.',
  'trade-import.pnl-from-prices.title':
    'P/L will be calculated from your prices',
  'trade-import.pnl-from-prices.body':
    "There's no P/L column, so P/L is worked out from entry price, exit price and quantity. That's only right for the correct asset type, so choose what these trades are.",
  'trade-import.pnl-from-prices.contract-size':
    'Forex and futures also need a Contract size column to calculate P/L. Without one, map your P/L column instead.',
  'trade-import.diagnostic.choose-date-format': 'Choose date format',
  'trade-import.date-question.ambiguous':
    'Your dates look like {example}. Which date is that?',
  'trade-import.date-question.mixed':
    'Some dates in this column use a different order, like {example}. Which order do most of your dates use?',
  'trade-import.date-question.mixed-note':
    'Rows written in the other order will be listed so you can fix them in your file.',
  'quick-import.message.date-order':
    'Your dates can be read two ways. Open the full import to choose which.',
  'quick-import.message.symbol-required':
    "This export doesn't name its symbol. Open the full import to enter it.",
  'csv.date-format.eu-dot': 'EU Dot: 25.12.2024 (day.month.year)',
  'csv.date-format.ymd-dot': 'Year first with dots: 2024.12.25',
  'trade-import.unmapped.title': 'Not imported ({count})',
  'trade-import.unmapped.body':
    "These columns aren't matched to a Journalit field and will be left out. If a field fits, map the column to it above.",
  'trade-import.unmapped.keep': 'Keep as custom field',
  'trade-import.unmapped.keep-aria': 'Keep {header} as a custom field',
  'trade-import.custom-field.title': 'Keep “{header}” as a custom field',
  'trade-import.custom-field.hint':
    'Adds a field to your trades and fills it from this column. If one of Journalit’s fields already fits, map the column to it instead.',
  'trade-import.custom-field.name': 'Field name',
  'trade-import.custom-field.type': 'Field type',
  'trade-import.custom-field.type.text': 'Text',
  'trade-import.custom-field.type.number': 'Number',
  'trade-import.custom-field.type.dropdown': 'Choice list',
  'trade-import.custom-field.create': 'Create field',
  'trade-import.custom-field.error.reserved':
    'This name is used by a built-in trade field. Choose a different name.',
  'trade-import.table.open-closed': 'Open/closed',
  'trade-import.status.open': 'Open',
  'trade-import.status.partially-closed': 'Partly closed',
  'trade-import.status.closed': 'Closed',
  'trade-import.status.cancelled': 'Cancelled',
  'trade-import.diagnostic.column': 'Column: {columns}',
  'trade-import.diagnostic.unmap-column': "Don't import this column",
  'trade-import.diagnostic.edit-mapping': 'Change mapping',
  'trade-import.label.sheet': 'Sheet',
  'trade-import.label.header-row': 'Header row',
  'trade-import.placeholder.auto': 'Auto',
  'trade-import.label.date-format': 'Date format',

  'trade-import.label.save-template': 'Save mapping template',
  'trade-import.placeholder.template-name': 'Template name',
  'trade-import.action.save-template': 'Save template',
  'trade-import.action.preview': 'Generate preview',

  'trade-import.preview.found.one': 'We found {count} trade',
  'trade-import.preview.found.few': 'We found {count} trades',
  'trade-import.preview.found.many': 'We found {count} trades',
  'trade-import.preview.found.other': 'We found {count} trades',
  'trade-import.preview.date-range': '{start}–{end}',
  'trade-import.preview.metric.symbols': 'Symbols',
  'trade-import.preview.metric.ready': 'Ready to import',
  'trade-import.preview.metric.duplicates': 'Possible duplicates',
  'trade-import.preview.metric.attention': 'Need attention',
  'trade-import.preview.partial.message':
    'Trades ready: {count}. Rows not imported: {failed}. Incomplete rows skipped: {incomplete}.',
  'trade-import.preview.partial.guidance':
    'Only the valid trades shown below will be imported.',

  'trade-import.preview.failed.message':
    'No trades could be prepared from this file.',
  'trade-import.preview.failed.guidance':
    'Review the column mappings, date format, selected sheet and header row, and any invalid values below.',
  'trade-import.preview.tradovate-performance.title': 'Wrong Tradovate report',
  'trade-import.preview.tradovate-performance.message':
    'This looks like a Tradovate Performance export. Journalit imports the Orders report so it can reconstruct your executions accurately. In Tradovate, go to Reports > Orders and download the CSV.',
  'trade-import.preview.tradovate-performance.guide':
    'View Tradovate export guide',
  'trade-import.preview.ninjatrader-fills.title': 'Wrong NinjaTrader export',
  'trade-import.preview.ninjatrader-fills.message':
    'This looks like a NinjaTrader Fills export. Export the Orders tab instead, or connect Tradovate sync if your account is linked to Tradovate.',
  'trade-import.preview.ninjatrader-fills.guide':
    'View NinjaTrader export guide',
  'trade-import.preview.metatrader-statement.title':
    'Unsupported MetaTrader statement',
  'trade-import.preview.metatrader-statement.message':
    'On desktop, right-click the list in Account History (MT4) or Toolbox > History (MT5). Choose Save as Report (MT4) or Report (MT5). Upload the original .html or .htm file (or .xlsx for MT5) without editing or converting it. If the file is rejected, switch MetaTrader to English and export the report again.',
  'trade-import.preview.metatrader-statement.guide':
    'View MetaTrader export guide',
  'trade-import.preview.tradingview-export.title': 'Wrong TradingView export',
  'trade-import.preview.tradingview-export.message':
    'Journalit expects the TradingView Paper Trading Order History / History CSV. Do not use Account History, chart data, strategy exports, or other TradingView CSV files.',
  'trade-import.preview.tradingview-export.guide':
    'View TradingView export guide',
  'trade-import.preview.tradingview-open-orders.title':
    'Wrong TradingView export: Orders',
  'trade-import.preview.tradingview-open-orders.message':
    "This is TradingView's Orders export. It only lists working orders that haven't filled, so it has no trades to import. In the Paper Trading panel, open Export data..., choose Order History, and upload that file.",
  'trade-import.preview.tradingview-balance-history.title':
    'Wrong TradingView export: Balance History',
  'trade-import.preview.tradingview-balance-history.message':
    "This is TradingView's Balance History export. It lists balance changes, not orders, so Journalit can't rebuild your trades from it. In the Paper Trading panel, open Export data..., choose Order History, and upload that file.",
  'trade-import.source-recovery.title':
    'This file looks like an export from {source}',
  'trade-import.source-recovery.message':
    'Journalit can import this file directly with {source} instead of {selected}.',
  'trade-import.source-recovery.continue': 'Continue with {selected}',
  'trade-import.source-recovery.switch': 'Switch to {source}',
  'trade-import.source-recovery.guide': 'View {source} export guide',
  'trade-import.source-recovery.metatrader.message':
    'Journalit can import this MetaTrader statement directly, so no column mapping is needed.',
  'trade-import.source-recovery.deepcharts.rithmic-message':
    'The file came from DeepCharts even if the account executes through Rithmic. Use DeepCharts so long and short trades are read correctly from the Trade List.',
  'trade-import.source-recovery.deepcharts.manual-message':
    "Use the DeepCharts importer. It reads long and short from the Trade List's signed Quantity or Direction column, so no Manual mapping is needed.",
  'trade-import.source-recovery.motivewave.title':
    'This file looks like a MotiveWave execution export',
  'trade-import.source-recovery.motivewave.message':
    'Use MotiveWave so Journalit can pair the execution rows into completed trades correctly.',
  'quick-import.message.source-mismatch':
    'Journalit identified a different export source. Review it in Trade Import to switch sources without uploading the file again.',
  'trade-import.preview.no-eligible':
    'The file parsed successfully, but no new or updated trades are eligible to import. Review duplicate and classification details below.',
  'trade-import.pro-gate.title.one': '{count} trade is ready to import',
  'trade-import.pro-gate.title.few': '{count} trades are ready to import',
  'trade-import.pro-gate.title.many': '{count} trades are ready to import',
  'trade-import.pro-gate.title.other': '{count} trades are ready to import',
  'trade-import.pro-gate.subtitle':
    'Activate PRO to write them to your vault as trade notes.',
  'trade-import.pro-gate.cta': 'Activate PRO',
  'trade-import.trial-gate.title.one':
    'Import this trade with a 14-day free trial',
  'trade-import.trial-gate.title.few':
    'Import these {count} trades with a 14-day free trial',
  'trade-import.trial-gate.title.many':
    'Import these {count} trades with a 14-day free trial',
  'trade-import.trial-gate.title.other':
    'Import these {count} trades with a 14-day free trial',
  'trade-import.trial-gate.cta': 'Start 14-day free trial',
  'trade-import.preview.diagnostics': 'Review details',
  'trade-import.preview.affected-rows': 'Affected rows: {count}',

  'trade-import.table.status': 'Status',
  'trade-import.table.symbol': 'Symbol',
  'trade-import.table.direction': 'Direction',
  'trade-import.table.entry-time': 'Entry time',
  'trade-import.table.date': 'Date',
  'trade-import.table.quantity': 'Quantity',
  'trade-import.table.result': 'Result',
  'trade-import.table.message': 'Message',
  'trade-import.status.new': 'New',
  'trade-import.status.already-imported': 'Already imported',
  'trade-import.status.other-account': 'In another account',
  'trade-import.status.other-account.detail': 'Already imported into {account}',
  'trade-import.status.split-across-trades.detail':
    'Its fills are already in your journal, split across trades. To add the missing fills, import the same date ranges as before.',
  'trade-import.status.updates-existing': 'Updates existing trade',
  'trade-import.status.possible-duplicate': 'Possible duplicate',
  'trade-import.status.needs-review': 'Needs review',
  'trade-import.status.duplicate-in-file': 'Duplicate in file',
  'trade-import.status.invalid': 'Invalid trade',
  'trade-import.status.no-open-trade': 'No open trade to close',
  'trade-import.status.multiple-open-trades': 'Several open trades match',
  'trade-import.status.quantity-mismatch': 'Quantity mismatch',
  'trade-import.commit-failure.update-target-changed':
    'The trade this row updates was changed or deleted after the preview. Import the file again.',
  'trade-import.commit-failure.tradovate-overlap':
    'Overlaps a trade already synced from Tradovate that it could not be matched to.',
  'trade-import.server-deletion.deleted':
    'Trades deleted from the Journalit server: {count}',
  'trade-import.server-deletion.kept':
    'Trades kept because another import also contains them: {count}',
  'trade-import.server-deletion.blocked-broker-connected':
    'This account is synced by a broker connection. Disconnect the broker to delete its data.',
  'trade-import.server-deletion.blocked-broker-history':
    'This account holds broker sync history and cannot be deleted here. Delete individual imports instead.',
  'trade-import.server-deletion.failed':
    "Couldn't delete it from the Journalit server.",
  'trade-import.server-deletion.notice':
    'Trade notes moved to the trash after a server deletion: {count}',
  'trade-import.server-deletion.account.title': 'Delete server account?',
  'trade-import.server-deletion.account.message':
    'This permanently deletes "{account}" and its imported trades ({count} on server) from the Journalit server and moves their notes to the trash in every synced vault. You can import the files again afterwards.',
  'trade-import.server-deletion.account.confirm': 'Delete from server',
  'trade-import.server-deletion.account.button': 'Delete from server',
  'trade-import.history.title': 'Import history',
  'trade-import.completion.wrong-account': 'Imported into the wrong account?',
  'trade-import.completion.undo-import': 'Undo this import',
  'trade-import.action.manage-imports': 'Manage past imports',
  'trade-import.history.loading': 'Loading import history…',
  'trade-import.history.load-failed': 'Could not load import history.',
  'trade-import.history.empty': 'No imports yet.',
  'trade-import.history.trades-on-server': '{count} on server',
  'trade-import.history.delete.title': 'Delete this import?',
  'trade-import.history.delete.message':
    'This permanently deletes the trades this import added to "{account}" ({count} on server) from the Journalit server and moves their notes to the trash in every synced vault. Trades that another import also contains are kept. You can import the file again afterwards.',
  'trade-import.history.delete.updates-kept':
    'Changes it made to trades imported earlier, such as closing them, stay.',
  'trade-import.history.delete.message-updates-only':
    'This import only changed trades imported earlier, such as closing them. Deleting it removes it from the import history; those changes stay.',
  'trade-import.history.delete.message-none-deleted':
    'No trades are deleted: every trade this import contains is also in another import. Deleting it removes it from the import history.',
  'trade-import.history.delete.confirm': 'Delete import',
  'trade-import.history.load-more': 'Load more',
  'account.edit.modal.delete.delete-server-trades':
    'Also delete its imported trades from the Journalit server ({count} on server). Their notes move to the trash in every synced vault, even if you keep them here.',
  'trade-import.preview.other-account.message':
    'Already in {account} ({count}), so these will be skipped.',
  'trade-import.preview.other-account.import-instead':
    'Import into {account} instead',
  'trade-import.preview.other-account.undo-earlier': 'Undo the earlier import',
  'trade-import.action.confirm': 'Confirm import',
  'trade-import.action.activate-pro.one':
    'Activate PRO to import {count} trade',
  'trade-import.action.activate-pro.few':
    'Activate PRO to import {count} trades',
  'trade-import.action.activate-pro.many':
    'Activate PRO to import {count} trades',
  'trade-import.action.activate-pro.other':
    'Activate PRO to import {count} trades',
  'trade-import.action.importing-count.one': 'Importing {count} trade…',
  'trade-import.action.importing-count.few': 'Importing {count} trades…',
  'trade-import.action.importing-count.many': 'Importing {count} trades…',
  'trade-import.action.importing-count.other': 'Importing {count} trades…',
  'trade-import.action.sign-in-to-import.one':
    'Sign in to import {count} trade',
  'trade-import.action.sign-in-to-import.few':
    'Sign in to import {count} trades',
  'trade-import.action.sign-in-to-import.many':
    'Sign in to import {count} trades',
  'trade-import.action.sign-in-to-import.other':
    'Sign in to import {count} trades',
  'trade-import.notice.signed-out-rate-limited':
    'Preview limit reached for this hour. Sign in to keep importing.',
  'trade-import.notice.signed-out-file-too-large':
    'Files over {size} MB need an account. Sign in to preview this file.',
  'trade-import.action.cancel-preview': 'Cancel preview',
  'trade-import.broker.manual': 'Manual Mapping',
  'trade-import.source.title': 'Where are these trades from?',
  'trade-import.source.subtitle':
    'Pick the platform you exported from. Journalit reads its file format directly, no column mapping needed.',
  'trade-import.source.search': 'Search brokers and platforms',
  'trade-import.source.sync-available': 'Also supports automatic Trade Sync',
  'trade-import.source.manual.tile': 'Own spreadsheet / other file',
  'trade-import.source.manual.title': 'Own spreadsheet or other file',
  'trade-import.source.manual.hint':
    "You'll match your file's columns to Journalit fields.",
  'trade-import.source.native.hint':
    'File format is read automatically, no mapping needed.',
  'trade-import.source.guide': 'How to export',
  'trade-import.source.change': 'Change',
  'trade-import.recovery.wrong-source.title':
    "This doesn't look like a {source} file",
  'trade-import.recovery.wrong-source.suggested-message':
    'It looks like a {source} export.',
  'trade-import.recovery.wrong-source.suggested-action': 'Import as {source}',
  'trade-import.recovery.wrong-source.manual-message':
    'Try importing it as your own spreadsheet and map the columns.',
  'trade-import.recovery.wrong-source.manual-action':
    'Import as own spreadsheet',
  'trade-import.recovery.rithmic-order-history.title':
    'Unsupported Rithmic format',
  'trade-import.recovery.rithmic-order-history.message':
    'Upload a Rithmic order-history export, or choose the platform that created this file.',
  'trade-import.recovery.no-trade-rows.title':
    'This file has no trades to import',
  'trade-import.recovery.no-trade-rows.message':
    'Fix this in a new export, then choose the new file.',
  'trade-import.action.choose-another-file': 'Choose another file',
  'trade-import.source.change-action': 'Change source',
  'trade-import.sync-suggestion.full.title': '{broker} can sync automatically',
  'trade-import.sync-suggestion.full.body':
    'Trade Sync brings new trades in on its own, no exports needed. You can still import a file below.',
  'trade-import.sync-suggestion.partial.title':
    'On {provider}? Sync it instead',
  'trade-import.sync-suggestion.partial.body':
    'Trade Sync brings {provider} trades in automatically. Other statements still import below.',
  'trade-import.sync-suggestion.action': 'Set up Trade Sync',
  'trade-import.sync-suggestion.sync-only.title':
    '{broker} connects through Trade Sync',
  'trade-import.sync-suggestion.sync-only.body':
    'No export needed: Trade Sync brings your {broker} trades in automatically. Have a {broker} file anyway? Choose Not listed / custom file.',
  'trade-import.sync-suggestion.action.open': 'Open Trade Sync',

  'home.quick-links.quick-import': 'Quick Import',
  'home.quick-links.sync-trades': 'Sync Trades',

  
  'home.quick-links.setups': 'Setups',
  'home.quick-links.mistakes': 'Mistakes',
  'command.open-setups': 'Open Setups',
  'command.open-mistakes': 'Open Mistakes',
  'setups.view.loading': 'Loading setups…',
  'setups.view.error.title': 'Could not load setups',
  'setups.view.error.load-failed': 'Failed to load setup data.',
  'setups.view.action.retry': 'Retry',

  'setups.view.action.create': 'Create setup',
  'setups.view.action.new': 'New setup',
  'setups.create.title': 'Create Setup',
  'setups.create.field.name': 'Setup Name',
  'setups.create.placeholder.name': 'Opening Drive',
  'setups.create.field.status': 'Status',
  'setups.create.field.direction': 'Direction',
  'setups.create.field.color': 'Color',
  'setups.create.field.color-description':
    'Choose a color to identify this setup.',
  'setups.create.field.tags': 'Tags',
  'setups.create.placeholder.tags': 'Momentum, Breakout, Morning',
  'setups.create.profile.heading': 'Preferred fields',
  'setups.create.profile.optional-label': '(Optional)',
  'setups.create.field.sessions': 'Sessions',
  'setups.create.field.preferred-sessions-tooltip':
    'Manage these sessions in Settings → Journal → Session Mode.',
  'setups.create.placeholder.preferred-sessions': 'London, New York',
  'setups.create.field.timeframes': 'Timeframes',
  'setups.create.placeholder.preferred-timeframes': '5m, 15m, 1h',
  'setups.create.field.tickers': 'Tickers',
  'setups.create.placeholder.preferred-tickers': 'ES, NQ, EURUSD',
  'setups.create.direction.any': 'Not specified',
  'setups.create.direction.long': 'Long',
  'setups.create.direction.short': 'Short',
  'setups.create.direction.both': 'Both',
  'setups.create.field.linked-notes': 'Linked Notes',
  'setups.create.field.linked-notes-desc':
    'Attach existing notes that document the playbook for this setup.',
  'setups.create.linked-notes.empty': 'No notes linked yet.',
  'setups.create.linked-notes.add': '+ Link note',
  'setups.create.linked-notes.remove': 'Remove linked note',
  'setups.create.linked-notes.picker-title': 'Choose a playbook note',
  'setups.create.linked-notes.search': 'Search notes...',
  'setups.create.linked-notes.no-notes': 'No markdown notes found.',
  'setups.create.button.creating': 'Creating...',
  'setups.create.button.create': 'Create Setup',
  'setups.create.success': 'Setup "{name}" created successfully',
  'setups.create.error.name-required': 'Setup name is required',
  'setups.create.error.tag-save-failed':
    'The tag could not be saved to your global tag list.',
  'setups.create.error.failed': "Couldn't create the setup.",
  'setups.edit.title': 'Edit Setup',
  'setups.edit.button.saving': 'Saving...',
  'setups.edit.button.save': 'Save Setup',
  'setups.edit.button.rename-and-update': 'Rename and update trades',
  'setups.edit.rename-warning.title': 'Rename setup and update trades',
  'setups.edit.rename-warning.message':
    'Renaming {oldName} to {newName} will update trade notes that use the old setup name.',
  'setups.edit.delete.button': 'Delete setup',
  'setups.edit.delete.title': 'Delete setup',
  'setups.edit.delete.confirm': 'Confirm delete',
  'setups.edit.delete.warning':
    'Deleting "{name}" permanently removes the setup and clears it from linked trades. This cannot be undone.',
  'setups.edit.delete.success': 'Deleted setup "{name}"',
  'setups.edit.delete.error': "Couldn't delete the setup.",
  'setups.edit.success': 'Setup "{name}" updated successfully',
  'setups.edit.error.failed': "Couldn't update the setup.",
  'setups.view.tabs.aria': 'Setup view tabs',
  'setups.view.tab.overview': 'Overview',
  'setups.view.tab.compare': 'Compare',
  'setups.view.card.select-for-compare': 'Select setup for comparison',

  'setups.view.compare.title': 'Compare setups',

  'setups.view.compare.empty': 'Select two setups to compare.',
  'setups.view.compare.empty-submessage':
    'Choose two setup cards from the overview to build a side-by-side report.',
  'setups.view.compare.metrics-title': 'Comparison metrics',
  'setups.view.compare.metric': 'Metric',
  'setups.view.compare.edge-column': 'Edge',
  'setups.view.compare.edge-label': 'Winner',

  'setups.view.compare.no-clear-edge': 'No clear edge',
  'setups.view.compare.expectancy-edge': 'Expectancy edge',
  'setups.view.compare.confidence': 'Confidence',
  'setups.view.compare.sample': 'Sample',
  'setups.view.compare.confidence.high': 'High',
  'setups.view.compare.confidence.moderate': 'Moderate',
  'setups.view.compare.confidence.low': 'Low',
  'setups.view.compare.edge-strength.strong': 'Strong edge',
  'setups.view.compare.edge-strength.clear': 'Clear edge',
  'setups.view.compare.edge-strength.slight': 'Slight edge',
  'setups.view.compare.edge-reasons-privacy':
    'Edge details are hidden while Privacy Mode is on.',
  'setups.view.compare.reason.higher.net-pnl': 'Higher Net PnL',
  'setups.view.compare.reason.lower.net-pnl': 'Lower Net PnL',
  'setups.view.compare.reason.similar.net-pnl': 'Similar Net PnL',
  'setups.view.compare.reason.higher.total-r': 'Higher Total R',
  'setups.view.compare.reason.lower.total-r': 'Lower Total R',
  'setups.view.compare.reason.similar.total-r': 'Similar Total R',
  'setups.view.compare.reason.higher.win-rate': 'Higher Win Rate',
  'setups.view.compare.reason.lower.win-rate': 'Lower Win Rate',
  'setups.view.compare.reason.similar.win-rate': 'Similar Win Rate',
  'setups.view.compare.reason.higher.expectancy': 'Higher Expectancy',
  'setups.view.compare.reason.lower.expectancy': 'Lower Expectancy',
  'setups.view.compare.reason.similar.expectancy': 'Similar Expectancy',
  'setups.view.compare.reason.higher.profit-factor': 'Higher Profit Factor',
  'setups.view.compare.reason.lower.profit-factor': 'Lower Profit Factor',
  'setups.view.compare.reason.similar.profit-factor': 'Similar Profit Factor',

  'setups.view.compare.cumulative-title': 'Cumulative performance',
  'setups.view.compare.cumulative-privacy':
    'Cumulative performance is hidden while Privacy Mode is on.',
  'setups.view.compare.cumulative-empty':
    'No cumulative trade data for the selected setups.',

  'setups.view.trade.unknown-instrument': 'Unknown instrument',

  'setups.guide.create-new-setup.title': 'Create new setups',
  'setups.guide.create-new-setup.description':
    'Use New setup when you want to add another playbook. The modal walks you through its details, tags, linked notes, and rules.',
  'setups.guide.detail-intro.title': 'This is the setup page',
  'setups.guide.detail-intro.description':
    'This setup page brings one tagged playbook into focus with its performance chart, context panel, reference material, actions, and execution rules.',
  'setups.guide.detail-actions.title': 'Setup actions',
  'setups.guide.detail-actions.description':
    'Use these buttons to open related trades or edit the setup, including its details, linked notes, screenshots, and playbook rules.',
  'setups.guide.empty.create-setup.title': 'Start with New setup',
  'setups.guide.empty.create-setup.description':
    'Create one setup first. After it exists, this guide will continue with the normal setup walkthrough.',

  'setups.guide.switcher.title': 'Setups and Mistakes',
  'setups.guide.switcher.description':
    'Switch between Setups and Mistakes here. Mistakes shows which habits cost you money.',
  'setups.guide.whats-new.mistakes.switcher.title': 'New: Mistakes',
  'setups.guide.whats-new.mistakes.switcher.description':
    'Use this switch to move between Setups and Mistakes. Mistakes now has its own page.',
  'setups.guide.whats-new.mistakes.page.title': 'What Mistakes shows',
  'setups.guide.whats-new.mistakes.page.description':
    'Mistakes ranks the mistakes you tag on trades by what they cost, and each one gets a page with a recovery plan. You can also open it from the sidebar.',
  'setups.guide.intro.title': 'Welcome to Setups',
  'setups.guide.intro.description':
    'This view brings your setup playbooks, linked trades, notes, screenshots, and rules into one place.',
  'setups.guide.view-tabs.title': 'Switch setup views',
  'setups.guide.view-tabs.description':
    'Use these tabs to move between the overview, setup pairs, and comparison flow when enough setups are available.',
  'setups.guide.setup-cards.title': 'Setup cards',
  'setups.guide.setup-cards.description':
    'Cards summarize each setup with key metrics, status, tags, last traded date, and a small performance trend.',
  'setups.guide.open-detail.title': 'Open a setup page',
  'setups.guide.open-detail.description':
    "When you're ready, open a setup card to see its page. A short guide will meet you there.",
  'setups.guide.detail-performance.title': 'Detail performance',
  'setups.guide.detail-performance.description':
    'The Performance tab shows this setup’s chart and key metrics over time, including P&L, win rate, expectancy, and drawdown.',
  'setups.guide.detail-context.title': 'Setup context',
  'setups.guide.detail-context.description':
    'This panel keeps setup health, attention items, linked notes, and screenshots close at hand.',
  'setups.guide.detail-playbook.title': 'Playbook notes',
  'setups.guide.detail-playbook.description':
    'The playbook area previews the linked note for this setup. It can be markdown, images, Excalidraw, or any reference material you want.',
  'setups.guide.detail-rules.title': 'Execution rules',
  'setups.guide.detail-rules.description':
    'Rules capture the structured checklist for best conditions, entries, risk, and mistakes to avoid.',

  'setups.guide.compare-select.title': 'Select two setups',
  'setups.guide.compare-summary.title': 'This is the comparison page',
  'setups.guide.compare-summary.description':
    'This page compares two setups side by side. The top summary row shows the winner, expectancy edge, confidence, and why one setup may have an edge.',
  'setups.guide.compare-body.title': 'Comparison summary row',
  'setups.guide.compare-body.description':
    'The top row summarizes the comparison: winner, expectancy edge, confidence, and the reasons behind the edge.',
  'setups.guide.compare-details.title': 'Comparison details',
  'setups.guide.compare-details.description':
    'Use the metrics table and cumulative chart to understand how the two setups differ.',
  'setups.guide.detail-execution-gap.title': 'Execution gap analysis',
  'setups.guide.detail-execution-gap.description':
    'When missed-trade or backtest data exists, this tab compares captured execution against missed or benchmark opportunity.',

  'setups.view.title': 'Setups',
  'setups.view.open-as-markdown': 'Open as Markdown',
  'setups.view.open-as-setup': 'Open as Journalit Setup',

  'mistakes.view.title': 'Mistakes',
  'mistakes.guide.intro.title': 'Welcome to Mistakes',
  'mistakes.guide.intro.description':
    'A mistake is something you tag on a trade, like moving your stop. This page shows what each one costs you and whether it is getting better.',
  'mistakes.guide.switcher.title': 'Setups and Mistakes',
  'mistakes.guide.switcher.description':
    'Switch between Setups and Mistakes here. Both open in this tab.',
  'mistakes.guide.create.title': 'Name your first mistake',
  'mistakes.guide.create.description':
    'Add a mistake, then tag it on the trades where it happened. This page fills in from those trades.',
  'mistakes.guide.filter.title': 'Choose the trades',
  'mistakes.guide.filter.description':
    'Look at all your trades or just the last 25, 50 or 100, or pick a date range, and narrow by mistake tag, direction or setup.',
  'mistakes.guide.tiles.title': 'The summary',
  'mistakes.guide.tiles.description':
    'What trades with a mistake made, how often you make one, and which mistakes keep repeating.',
  'mistakes.guide.chart.title': 'What mistakes cost you',
  'mistakes.guide.chart.description':
    'Your P&L against the same trades without the ones that had a mistake. The gap between the lines is the cost.',
  'mistakes.guide.cost-list.title': 'Your mistakes, by cost',
  'mistakes.guide.cost-list.description':
    'Each mistake is ranked by what its trades cost. Open one to see its own page, with a recovery plan and when it happens.',
  'mistakes.view.open-as-markdown': 'Open as Markdown',
  'mistakes.view.open-as-mistake': 'Open as Journalit Mistake',
  'mistakes.view.loading': 'Loading mistakes…',
  'mistakes.view.error.title': 'Could not load mistakes',
  'mistakes.view.error.load-failed': 'Failed to load mistake data.',
  'mistakes.view.error.not-found': 'This mistake no longer exists.',
  'mistakes.view.action.retry': 'Retry',

  'entity.switcher.aria': 'Switch between Setups and Mistakes',
  'mistakes.view.window.aria': 'Analysis window',
  'mistakes.view.filter.aria': 'Filter mistakes',
  'mistakes.view.overview.window.one': 'Last {count} trade',
  'mistakes.view.overview.window.few': 'Last {count} trades',
  'mistakes.view.overview.window.many': 'Last {count} trades',
  'mistakes.view.overview.window.other': 'Last {count} trades',
  'mistakes.view.overview.window.all': 'All time',
  'mistakes.view.detail.chart.in-range.one': 'in {count} trade in range',
  'mistakes.view.detail.chart.in-range.few': 'in {count} trades in range',
  'mistakes.view.detail.chart.in-range.many': 'in {count} trades in range',
  'mistakes.view.detail.chart.in-range.other': 'in {count} trades in range',
  'mistakes.view.overview.tile.pnl': 'P&L on mistake trades',
  'mistakes.view.overview.tile.leaks': 'Repeating leaks',
  'mistakes.view.overview.tile.average': 'Avg mistake trade',
  'mistakes.view.overview.tile.share': 'Trades with a mistake',
  'mistakes.view.overview.chart.title': 'What mistakes cost you',
  'mistakes.view.overview.chart.subtitle':
    'Your P&L against the same trades without the ones that had a mistake',
  'mistakes.view.overview.chart.actual': 'Your P&L',
  'mistakes.view.overview.chart.clean': 'Without mistake trades',
  'mistakes.view.overview.chart.gap.lost': 'Lost on mistakes',
  'mistakes.view.overview.chart.gap.made': 'Made on mistakes',
  'mistakes.view.overview.chart.tooltip.trade': 'Trade {index} · {date}',
  'mistakes.view.overview.chart.tooltip.this-trade':
    'This trade: {mistakes} ({pnl})',
  'mistakes.view.overview.list.empty': 'No active mistakes.',
  'mistakes.view.overview.list.show-all': 'Show all {count}',
  'mistakes.view.overview.list.show-fewer': 'Show fewer',
  'mistakes.view.overview.list.unseen': '{count} not seen lately',
  'mistakes.view.overview.list.archived': '{count} archived',
  'mistakes.view.overview.column.mistake': 'Mistake',
  'mistakes.view.overview.column.repeats': 'Repeats',
  'mistakes.view.overview.column.repeats-span':
    'last {count} trades · per {size}',
  'mistakes.view.overview.column.repeats-span-all':
    'all {count} trades · per {size}',
  'mistakes.view.overview.column.times': 'Times',
  'mistakes.view.overview.column.pnl': 'P&L',
  'mistakes.view.overview.column.seen': 'Last seen',
  'mistakes.view.overview.repeats.sr':
    'Times per {size} trades, oldest first: {values}',
  'mistakes.view.overview.repeats.tip.one': '1 time in {size} trades',
  'mistakes.view.overview.repeats.tip.other': '{count} times in {size} trades',
  'mistakes.view.overview.repeats.tip.latest': 'Latest trades',
  'mistakes.view.overview.repeats.tip.ago': '{from}–{to} trades ago',
  'mistakes.view.overview.repeats.tip.average': 'Average {count}',
  'mistakes.view.overview.times.more': 'More than usual',
  'mistakes.view.overview.times.less': 'Less than usual',
  'mistakes.view.overview.times.missed': '{count} missed',
  'mistakes.view.overview.usual.about': 'Usually about {count}',
  'mistakes.view.overview.usual.under-one': 'Usually less than once',
  'mistakes.view.overview.usual.zero': 'Usually none',
  'mistakes.view.overview.usual.unknown': 'No usual yet',
  'mistakes.view.overview.seen.never': 'Never',
  'mistakes.view.overview.seen.latest': 'Last trade',
  'mistakes.view.action.new': 'New mistake',
  'mistakes.view.empty.title': 'No mistakes yet',
  'mistakes.view.empty.detail':
    'Add a mistake when you log or review a trade, or create one here to start a recovery plan.',
  'mistakes.view.empty.open-trade-log': 'Open trade log',
  'mistakes.view.overview.filtered-empty.title':
    'No trades match these filters',
  'mistakes.view.overview.filtered-empty.detail':
    'Change or reset the filters to see what your mistakes cost.',
  'mistakes.view.status.active': 'Active',
  'mistakes.view.status.archived': 'Archived',
  'mistakes.view.plan.title': 'Recovery plan',
  'mistakes.view.plan.progress': '{done} of {total} done',
  'mistakes.view.plan.edit': 'Edit plan',
  'mistakes.view.plan.empty.title': 'No recovery plan yet',
  'mistakes.view.plan.example.pause': 'Pause after it happens',
  'mistakes.view.plan.example.check': 'Check the next entry against your rules',
  'mistakes.view.plan.example.note': 'Write down what triggered it',
  'mistakes.view.plan.empty.action': 'Write plan',
  'mistakes.view.plan.hint':
    'One commitment per line. Empty lines are dropped.',
  'mistakes.view.plan.placeholder': 'e.g. Max 3 trades per session',
  'mistakes.view.plan.add': 'Add item',
  'mistakes.view.plan.remove': 'Remove item',
  'mistakes.view.plan.error.save': 'Could not save the recovery plan.',
  'mistakes.view.detail.back': 'Back',
  'mistakes.view.detail.action.view-trades': 'View trades with this mistake',
  'mistakes.view.detail.action.edit': 'Edit mistake',
  'mistakes.view.detail.calendar.legend.clean': 'Clean',
  'mistakes.view.detail.calendar.legend.none': 'No trades',
  'mistakes.view.detail.calendar.range.half': 'Last 6 months',
  'mistakes.view.detail.calendar.range.quarter': 'Last 3 months',
  'mistakes.view.detail.calendar.range.weeks': 'Last {count} weeks',
  'mistakes.view.detail.calendar.range.year': 'Last 12 months',
  'mistakes.view.detail.calendar.summary': 'On {hit} of {traded} trading days',
  'mistakes.view.detail.calendar.tip.clean.one': '1 trade, none with it',
  'mistakes.view.detail.calendar.tip.clean.other':
    '{trades} trades, none with it',
  'mistakes.view.detail.calendar.tip.hit': '{times} of {trades} trades had it',
  'mistakes.view.detail.calendar.tip.none': 'No trades',
  'mistakes.view.detail.calendar.tip.missed.one': '1 missed trade had it',
  'mistakes.view.detail.calendar.tip.missed.other':
    '{count} missed trades had it',
  'mistakes.view.detail.calendar.tip.review': 'Logged in your daily review',
  'mistakes.view.detail.calendar.title': 'On your calendar',
  'mistakes.view.detail.calendar.weekday':
    'Most often on {weekday}: {times} of {trades} trades',
  'mistakes.view.detail.calendar.weekday.mon': 'Mondays',
  'mistakes.view.detail.calendar.weekday.tue': 'Tuesdays',
  'mistakes.view.detail.calendar.weekday.wed': 'Wednesdays',
  'mistakes.view.detail.calendar.weekday.thu': 'Thursdays',
  'mistakes.view.detail.calendar.weekday.fri': 'Fridays',
  'mistakes.view.detail.calendar.weekday.sat': 'Saturdays',
  'mistakes.view.detail.calendar.weekday.sun': 'Sundays',
  'mistakes.view.detail.calendar.weekday.none': 'No weekday stands out',
  'mistakes.view.detail.chart.repeats': 'Times per 10 trades',
  'mistakes.view.detail.chart.empty.title': 'Not enough trades yet',
  'mistakes.view.detail.chart.empty.detail':
    'The chart starts at {needed} trades. You have {count}.',
  'mistakes.view.detail.chart.in-window.one': 'in your last {count} trade',
  'mistakes.view.detail.chart.in-window.few': 'in your last {count} trades',
  'mistakes.view.detail.chart.in-window.many': 'in your last {count} trades',
  'mistakes.view.detail.chart.in-window.other': 'in your last {count} trades',
  'mistakes.view.detail.chart.in-all.one': 'in your {count} trade',
  'mistakes.view.detail.chart.in-all.few': 'in all {count} of your trades',
  'mistakes.view.detail.chart.in-all.many': 'in all {count} of your trades',
  'mistakes.view.detail.chart.in-all.other': 'in all {count} of your trades',
  'mistakes.view.detail.chart.latest': 'Latest',
  'mistakes.view.detail.chart.average': 'Average',
  'mistakes.view.detail.chart.average-per-block': 'Average {count}',
  'mistakes.view.detail.never.title': 'Not tagged on any trade yet',
  'mistakes.view.detail.never.detail':
    'Tag a trade with {name} and its record shows here.',
  'mistakes.view.detail.never.detail-trades':
    'None of your {count} trades has it. Tag a trade with {name} and its record shows here.',
  'mistakes.view.detail.stat.clean': 'Clean',
  'mistakes.view.detail.stat.cost': 'Cost',
  'mistakes.view.detail.stat.each-time': 'Each time costs',
  'mistakes.view.detail.stat.since': 'Since last time',
  'mistakes.view.detail.stat.since.value': '{count} clean',
  'mistakes.view.detail.stat.with': 'With {name}',
  'mistakes.view.detail.times.one': '1 time',
  'mistakes.view.detail.times.other': '{count} times',
  'mistakes.view.detail.together.title': 'Shows up with',
  'mistakes.view.detail.together.alone': 'Always on its own.',
  'mistakes.view.detail.trend.up': 'Happening more',
  'mistakes.view.detail.trend.down': 'Happening less',
  'mistakes.view.detail.trend.flat': 'About usual',
  'mistakes.view.detail.usual.about': 'usually about {count}',
  'mistakes.view.detail.usual.after': 'usual after {count} trades',
  'mistakes.view.detail.usual.none': 'usually none',
  'mistakes.view.detail.usual.range': 'usually {low}–{high}',
  'mistakes.view.detail.usual.under-one': 'usually less than once',
  'mistakes.view.detail.action.gallery': 'View screenshots with this mistake',
  'mistakes.view.ago.trades.zero': 'On the latest trade',
  'mistakes.view.ago.trades.one': '1 trade ago',
  'mistakes.view.ago.trades.other': '{count} trades ago',
  'mistakes.view.ago.days.zero': 'On the latest trading day',
  'mistakes.view.ago.days.one': '1 trading day ago',
  'mistakes.view.ago.days.other': '{count} trading days ago',
  'mistakes.create.title': 'Create Mistake',
  'mistakes.edit.title': 'Edit Mistake',
  'mistakes.create.field.name': 'Name',
  'mistakes.create.placeholder.name': 'Overtrading',
  'mistakes.create.field.status': 'Status',
  'mistakes.create.field.color': 'Color',
  'mistakes.create.field.tags': 'Tags',
  'mistakes.create.placeholder.tags': 'Discipline, Emotions',
  'mistakes.create.field.linked-notes': 'Linked notes',
  'mistakes.create.field.linked-notes-desc':
    'Attach notes that describe this mistake or how you handle it.',
  'mistakes.create.linked-notes.add': '+ Link note',
  'mistakes.create.linked-notes.remove': 'Remove linked note',
  'mistakes.create.linked-notes.picker-title': 'Choose a note',
  'mistakes.create.linked-notes.no-notes': 'No markdown notes found.',
  'mistakes.create.button.create': 'Create Mistake',
  'mistakes.create.success': 'Mistake "{name}" created',
  'mistakes.create.error.name-required': 'Mistake name is required',
  'mistakes.create.error.save': 'Could not save the mistake.',
  'mistakes.create.error.tag-save-failed':
    'The tag could not be saved to your global tag list.',
  'mistakes.edit.button.save': 'Save changes',
  'mistakes.edit.success': 'Mistake "{name}" updated',
  'mistakes.edit.delete.button': 'Delete mistake',
  'mistakes.edit.delete.title': 'Delete mistake',
  'mistakes.edit.delete.message':
    'Delete "{name}"? The label is removed from your trades and daily reviews. This cannot be undone.',
  'mistakes.edit.delete.confirm': 'Delete',
  'mistakes.edit.delete.success': 'Mistake "{name}" deleted',
  'mistakes.edit.delete.error': 'Could not delete the mistake.',

  'setups.view.summary.aria': 'Setup overview summary',

  'setups.view.summary.needs-review': 'Needs review',
  'setups.view.summary.best-performer': 'Best performer',

  'setups.view.ranking.metric-aria': 'Performance metric',

  'setups.view.overview.mode.pairs': 'Pairs',
  'setups.view.pairs.summary-aria': 'Setup pairs summary',
  'setups.view.pairs.best': 'Best pair',
  'setups.view.pairs.worst': 'Worst pair',
  'setups.view.pairs.worst-short': 'Worst',
  'setups.view.pairs.empty': 'No setup pairs with 5+ trades yet.',
  'setups.view.pairs.empty-submessage':
    'Pairs appear after two setups share enough linked trades.',
  'setups.view.pairs.privacy':
    'Pair performance is hidden while Privacy Mode is on.',

  'setups.view.pairs.metric-aria': 'Pair metric',
  'setups.view.pairs.metric.edge': 'Pair edge',
  'setups.view.pairs.metric.edge-short': 'edge',
  'setups.view.pairs.edge-label': 'Edge',
  'setups.view.pairs.metric.expectancy': 'Pair expectancy',

  'setups.view.pairs.together': 'Together',
  'setups.view.pairs.table.setup-pair': 'Setup pair',

  'setups.view.pairs.evidence': 'Evidence',
  'setups.view.pairs.edge-comparison': 'Edge comparison',
  'setups.view.pairs.edge-caption': 'Combined edge: {edge}',
  'setups.view.overview.setup-filter.all': 'Setups: All',
  'setups.view.overview.setup-filter.selected': 'Setups: {count} selected',
  'setups.view.overview.setup-filter.aria': 'Choose setups to show',
  'setups.view.overview.setup-filter.select-all': 'Select all',
  'setups.view.overview.setup-filter.clear': 'Clear',
  'setups.view.overview.tag-filter.aria': 'Filter setups',
  'setups.view.overview.tag-filter.reset': 'Reset',
  'setups.view.overview.tag-filter.untagged': 'Untagged',
  'setups.view.overview.tag-filter.empty': 'No setups match these filters',
  'setups.view.overview.tag-filter.empty-submessage':
    'Adjust or clear the filters to show more setups.',

  'setups.view.overview.pnl-chart.dropdown-label': 'P&L curve',

  'setups.view.overview.pnl-chart.combined': 'All setups',
  'setups.view.overview.pnl-chart.selected-combined': 'Selected setups',

  'setups.view.overview.pnl-chart.hidden':
    'Setup P&L over time is hidden while privacy mode is enabled.',
  'setups.view.overview.pnl-chart.trade': 'Trade',
  'setups.view.overview.pnl-chart.start': 'Start',
  'setups.view.ranking.privacy':
    'Performance values are hidden while Privacy Mode is on.',
  'setups.view.ranking.empty': 'No setup performance data yet.',
  'setups.view.ranking.empty-submessage':
    'Log trades with setups to start ranking performance.',

  'setups.view.metric.trade-count': 'Trade count',
  'setups.view.metric.share-of-trades': 'Share of trades',
  'setups.view.metric.share-of-trades-value': '{share} of trades',
  'setups.view.overview.outcome.largest': 'Largest',
  'setups.view.overview.outcome.count': '{statuses}: {count}',
  'setups.view.overview.outcome.metric': '{metric} · {statuses}',
  'setups.view.overview.outcome.share': '{share} of trades counted',
  'setups.view.overview.outcome.empty':
    'No trades with these setups match the Status filter',
  'setups.view.overview.outcome.empty-submessage':
    'Clear the Status filter to see every trade.',
  'setups.view.overview.outcome.privacy-submessage':
    'Turn off Privacy Mode to filter the chart by Status.',
  'setups.view.metric.times-seen': 'Times seen',
  'setups.view.times-seen.taken': 'Taken',
  'setups.view.times-seen.missed': 'Missed',
  'setups.view.times-seen.seen-count': '{count} seen',
  'setups.view.times-seen.missed-count': '{count} missed',
  'setups.view.times-seen.breakdown': '{taken} taken · {missed} missed',
  'setups.view.times-seen.most-skipped': 'Most skipped',
  'setups.view.times-seen.not-taken': '{missed} of {seen} not taken',
  'setups.view.times-seen.none-missed': 'No missed trades logged',
  'setups.view.times-seen.empty':
    'No trades or missed trades with these setups',
  'setups.view.metric.trades': 'Trades',
  'setups.view.trade-count.one': '{count} trade',
  'setups.view.trade-count.few': '{count} trades',
  'setups.view.trade-count.many': '{count} trades',
  'setups.view.trade-count.other': '{count} trades',
  'setups.view.metric.net-pnl': 'Total P&L',
  'setups.view.metric.total-pnl': 'Total PnL',
  'setups.view.metric.win-rate': 'Win rate',
  'setups.view.metric.profit-factor': 'Profit factor',
  'setups.view.metric.last-traded': 'Last traded',
  'setups.view.metric.not-in-range': 'No trades in this range',
  'setups.view.metric.expected-value': 'Expected value',

  'setups.view.status.active': 'Active',
  'setups.view.status.testing': 'Testing',
  'setups.view.status.archived': 'Archived',

  'setups.view.empty.no-setups':
    'No setups yet. Create your first setup to start tracking playbooks.',
  'setups.view.empty.no-setups-submessage':
    'Setups collect your playbook notes, rules, trades, and performance in one place.',

  'setups.view.detail.back': 'Back',

  'setups.view.detail.action.edit': 'Edit setup',
  'setups.view.detail.action.view-trades': 'View in Trade Log',

  'setups.view.detail.playbook': 'Playbook',

  'setups.view.detail.no-playbook-note':
    'Link a playbook note to preview it here.',
  'setups.view.detail.link-playbook-note': 'Link note',
  'setups.view.detail.change-playbook-note': 'Change note',

  'setups.view.detail.playbook-note-modal.empty': 'No matching notes found.',
  'setups.view.detail.empty-playbook-note':
    'The linked playbook note is empty.',
  'setups.view.detail.rules': 'Rules',

  'setups.view.detail.rules.edit': 'Edit rules',

  'setups.view.detail.rules.add': 'Add rule',

  'setups.view.detail.rules.empty-title': 'Build the setup playbook',
  'setups.view.detail.rules.use-template': 'Use template',
  'setups.view.detail.rules.applying-template': 'Applying template...',
  'setups.view.detail.rules.add-custom': 'Custom rule',
  'setups.view.detail.rules.template-error':
    "Couldn't apply the playbook template.",
  'setups.view.detail.rules.template.best-conditions': 'Best Conditions',
  'setups.view.detail.rules.template.entry-criteria': 'Entry Criteria',
  'setups.view.detail.rules.template.invalidation': 'Invalidation',
  'setups.view.detail.rules.template.risk-management': 'Risk / Management',
  'setups.view.detail.rules.template.avoid-when': 'Avoid When',
  'setups.view.detail.rules.template.common-mistakes': 'Common Mistakes',
  'setups.view.detail.rules.template.rule.best-conditions':
    'Market context supports this setup',
  'setups.view.detail.rules.template.rule.entry-criteria':
    'Entry trigger is clearly defined',
  'setups.view.detail.rules.template.rule.invalidation':
    'Invalidation is clear before entry',
  'setups.view.detail.rules.template.rule.risk-management':
    'Risk is acceptable and target is defined',
  'setups.view.detail.rules.template.rule.avoid-when':
    'Avoid conditions are not present',
  'setups.view.detail.rules.template.rule.common-mistakes':
    'Known execution mistakes are avoided',
  'setups.view.detail.rules.field.label': 'Rule',
  'setups.view.detail.rules.field.description': 'Details',
  'setups.view.detail.rules.field.group': 'Group',
  'setups.view.detail.rules.move-up': 'Move rule up',
  'setups.view.detail.rules.move-down': 'Move rule down',
  'setups.view.detail.rules.delete': 'Delete rule',
  'setups.view.detail.rules.save-error': "Couldn't save the setup rules.",
  'setups.view.detail.rules.validation-label':
    'Add a rule name or delete the blank rule before saving.',
  'setups.view.detail.rules.groups': 'Groups',
  'setups.view.detail.rules.add-group': 'Add group',
  'setups.view.detail.rules.new-group': 'New group',
  'setups.view.detail.rules.validation-group':
    'Add a group name or remove the blank group before saving.',
  'setups.view.detail.rules.summary': '{count} rules · {groups} groups',

  'setups.view.detail.rule.category.context': 'Context',
  'setups.view.detail.rule.category.entry': 'Entry',
  'setups.view.detail.rule.category.exit': 'Exit',
  'setups.view.detail.rule.category.risk': 'Risk',
  'setups.view.detail.rule.category.management': 'Management',
  'setups.view.detail.rule.category.invalidation': 'Invalidation',
  'setups.view.detail.rule.category.psychology': 'Psychology',
  'setups.view.detail.rule.required': 'Required',

  'setups.view.detail.no-linked-notes': 'No linked notes yet.',

  'setups.view.detail.performance.cumulative-pnl': 'Cumulative PnL',
  'setups.view.detail.performance.cumulative-r': 'Cumulative R',
  'setups.view.detail.performance.drawdown': 'Drawdown',
  'setups.view.detail.performance.empty': 'No linked trades yet.',
  'setups.view.detail.performance.empty-submessage':
    'Trades using this setup will appear here once you start logging them.',

  'setups.view.detail.analysis.performance': 'Performance',
  'setups.view.detail.analysis.execution-gap': 'Execution Gap',
  'setups.view.detail.analysis.tabs-aria': 'Setup performance tabs',
  'setups.view.detail.brief.linked-notes-add': 'Edit linked notes',

  'setups.view.detail.execution-gap.live-pnl': 'Live PnL',
  'setups.view.detail.execution-gap.live-r': 'Live R',
  'setups.view.detail.execution-gap.missed-edge': 'Missed Edge',
  'setups.view.detail.execution-gap.live-plus-missed': 'Live + Missed',
  'setups.view.detail.execution-gap.backtest': 'Backtest',

  'setups.view.detail.execution-gap.capture-rate': 'Capture Rate',
  'setups.view.detail.execution-gap.capture-rate-tooltip':
    'Live P&L ÷ (Live P&L + missed-trade P&L). Shows how much available edge you captured.',
  'setups.view.detail.execution-gap.average-r-delta': 'Avg R Delta',
  'setups.view.detail.execution-gap.live-execution': 'Live Execution',
  'setups.view.detail.execution-gap.backtest-benchmark': 'Backtest Benchmark',
  'setups.view.detail.execution-gap.hidden':
    'Execution gap is hidden in privacy mode.',
  'setups.view.detail.execution-gap.empty':
    'Log missed trades or backtest trades for this setup to analyze execution gaps.',

  'setups.view.detail.brief.health': 'Setup health',
  'setups.view.detail.brief.profile': 'Profile',
  'setups.view.detail.brief.linked-notes': 'Linked notes ({count})',
  'setups.view.detail.brief.screenshots': 'Screenshots ({count})',
  'setups.view.detail.brief.view-all': 'View all',
  'setups.view.detail.brief.no-screenshots': 'No screenshots linked yet.',
  'setups.view.detail.brief.screenshot-alt': 'Setup screenshot {index}',
  'setups.view.detail.brief.screenshot-open': 'Open screenshot {index}',
  'setups.view.detail.brief.status.complete': 'Complete',
  'setups.view.detail.brief.status.missing': 'Missing',
  'setups.view.detail.brief.health.playbook': 'Playbook',
  'setups.view.detail.brief.health.rules': 'Rules',
  'setups.view.detail.brief.health.notes': 'Notes',
  'setups.view.detail.brief.health.screenshots': 'Screenshots',
  'setups.view.detail.brief.health.trades': 'Trades',
  'setups.view.detail.brief.count.rules.one': '{count} rule',
  'setups.view.detail.brief.count.rules.few': '{count} rules',
  'setups.view.detail.brief.count.rules.many': '{count} rules',
  'setups.view.detail.brief.count.rules.other': '{count} rules',
  'setups.view.detail.brief.count.notes.one': '{count} note',
  'setups.view.detail.brief.count.notes.few': '{count} notes',
  'setups.view.detail.brief.count.notes.many': '{count} notes',
  'setups.view.detail.brief.count.notes.other': '{count} notes',
  'setups.view.detail.brief.count.images.one': '{count} image',
  'setups.view.detail.brief.count.images.few': '{count} images',
  'setups.view.detail.brief.count.images.many': '{count} images',
  'setups.view.detail.brief.count.images.other': '{count} images',
  'setups.view.detail.brief.more': '+{count} more',

  'setups.view.detail.brief.profile.direction': 'Direction',
  'setups.view.detail.brief.profile.sessions': 'Sessions',
  'setups.view.detail.brief.profile.timeframes': 'Timeframes',
  'setups.view.detail.brief.profile.tickers': 'Tickers',
  'setups.view.detail.brief.direction.long': 'Long',
  'setups.view.detail.brief.direction.short': 'Short',
  'setups.view.detail.brief.direction.both': 'Both',
  'setups.view.detail.attention.title': 'Needs attention',
  'setups.view.detail.attention.count.one': '{count} item',
  'setups.view.detail.attention.count.few': '{count} items',
  'setups.view.detail.attention.count.many': '{count} items',
  'setups.view.detail.attention.count.other': '{count} items',
  'setups.view.detail.attention.empty': 'No setup issues found.',
  'setups.view.detail.attention.show-more': '+{count} more',
  'setups.view.detail.attention.show-less': 'Show less',
  'setups.view.detail.attention.no-playbook-title': 'Link a playbook note',
  'setups.view.detail.attention.no-playbook-detail':
    'Link one source note for context and examples.',
  'setups.view.detail.attention.no-rules-title': 'Build the execution playbook',
  'setups.view.detail.attention.no-rules-detail':
    'Add criteria for entries, invalidation, risk, and mistakes.',

  'setups.view.detail.attention.no-trades-title': 'No live trades yet',
  'setups.view.detail.attention.no-trades-detail':
    'No linked live trade history yet.',
  'setups.view.detail.attention.no-screenshots-title':
    'Save example screenshots',
  'setups.view.detail.attention.no-screenshots-detail':
    'Attach screenshots to trades for review examples.',
  'setups.view.detail.attention.stale-title': 'Review recent relevance',
  'setups.view.detail.attention.stale-detail':
    'This setup has not been traded in {count} days.',
  'setups.view.detail.attention.profit-factor-title':
    'Performance needs review',
  'setups.view.detail.attention.profit-factor-detail':
    'Profit factor is below 1.0 across linked trades.',
  'setups.view.detail.attention.expectancy-title': 'Expectancy is negative',
  'setups.view.detail.attention.expectancy-detail':
    'Average linked-trade outcome is below breakeven.',
  'setups.view.completeness.incomplete-playbook': 'Incomplete playbook',
  'setups.view.completeness.no-rules': 'No rules',
  'setups.view.completeness.no-linked-notes': 'No linked notes',
  'setups.view.date.never': 'Never',
  'setups.view.metric.expectancy-r': 'Expectancy (R)',

  'setups.view.card.open-named': 'Open {name}',
  'setups.view.card.sparkline-aria': 'Setup sparkline',
  'setups.view.card.status.active': 'Stable',
  'setups.view.card.status.monitor': 'Monitor',
  'setups.view.card.status.review': 'Review',
  'setups.view.tags': 'Tags',
  'setups.view.date.today': 'Today',
  'setups.view.date.yesterday': 'Yesterday',
  'setups.view.date.days-ago': '{count} days ago',

  'trade-import.restore.complete':
    'Restored {written} imported trades; {failed} failed.',
  'trade-import.restore.broker-label': 'Backend restore',
  'trade-sync.source.metatrader': 'MetaTrader',
  'trade-sync.providers.title': 'Trade Sync',

  'trade-sync.source.trade-import': 'Trade Import',
  'trade-sync.source.tradovate': 'Tradovate',
  'trade-sync.source.metatrader.description':
    'Sync trades from MetaTrader reports uploaded through your FTP connection.',
  'trade-sync.source.trade-import.description':
    'Restore broker-file imports across vaults and recover missing local trade notes.',
  'trade-sync.source.tradovate.description':
    'Synchronize Tradovate trades in the cloud and project them into this vault.',
  'trade-sync.tradovate.status-failed': "Couldn't load the Tradovate status.",
  'trade-sync.tradovate.last-sync': 'Last sync',
  'trade-sync.tradovate.last-projection': 'Last projection',
  'trade-sync.tradovate.pending-projections': '{count} pending projection(s)',
  'trade-sync.tradovate.pending-acks': '{count} pending local ACK(s)',
  'trade-sync.source.rithmic': 'Rithmic',
  'trade-sync.sync-stopped.title': 'Sync stopped',
  'trade-sync.sync-stopped.reconnect': 'Reconnect',
  'trade-sync.sync-stopped.until-reconnect':
    "New trades from {connection} won't sync until you reconnect.",
  'trade-sync.sync-stopped.not-listed':
    'This account no longer shows at {broker}. If you still use it, reconnect.',
  'trade-sync.sync-stopped.tradovate.renewal-exhausted':
    'Tradovate stopped letting Journalit renew its sign-in.',
  'trade-sync.sync-stopped.tradovate.signed-out':
    'Tradovate signed Journalit out of your account.',
  'trade-sync.sync-stopped.ctrader.approve-again':
    "cTrader needs you to approve Journalit's access again.",
  'trade-sync.sync-stopped.rithmic.agreements':
    'Rithmic needs you to accept its agreements. Log in to R|Trader once and accept them.',
  'trade-sync.sync-stopped.rithmic.invalid-credentials':
    'Rithmic rejected your saved username or password.',
  'trade-sync.sync-stopped.rithmic.log-in-again':
    'Rithmic needs you to log in again.',
  'trade-sync.source.rithmic.description':
    'Synchronize Rithmic trades in the cloud and project them into this vault.',
  'trade-sync.rithmic.plugin-sync-description':
    'Connect Rithmic on Journalit.co, then sync here to write your latest Rithmic activity into this vault.',
  'trade-sync.rithmic.status-failed': "Couldn't load the Rithmic status.",
  'trade-sync.rithmic.status.connecting': 'Connecting',
  'trade-sync.rithmic.status.paused': 'Paused',
  'trade-sync.rithmic.status.waiting-for-accounts': 'Waiting for accounts',
  'trade-sync.rithmic.status.reauthorization-required':
    'Reauthorization required on Journalit.co',
  'trade-sync.rithmic.status.error': 'Connection error',
  'trade-sync.rithmic.no-connections':
    'Connect a Rithmic account on Journalit.co to synchronize it here.',
  'trade-sync.rithmic.connect': 'Connect',
  'trade-sync.rithmic.manage': 'Manage on Journalit.co',
  'trade-sync.rithmic.system': 'Rithmic system',
  'trade-sync.rithmic.accounts': 'Accounts',
  'trade-sync.rithmic.last-sync': 'Last sync',
  'trade-sync.rithmic.last-provider-event': 'Last provider event',
  'trade-sync.rithmic.last-durable-fill': 'Last durable fill',
  'trade-sync.rithmic.last-reconciliation': 'Last reconciliation',
  'trade-sync.rithmic.never': 'Never',
  'trade-sync.rithmic.job.running': 'Synchronization in progress…',
  'trade-sync.rithmic.job.last': 'Last job: {status}',
  'trade-sync.job.status.queued': 'Queued',
  'trade-sync.job.status.running': 'Running',
  'trade-sync.job.status.succeeded': 'Succeeded',
  'trade-sync.job.status.partial': 'Partial',
  'trade-sync.job.status.failed': 'Failed',
  'trade-sync.job.status.cancelled': 'Cancelled',
  'trade-sync.job.status.unknown': 'Unknown',
  'trade-sync.rithmic.sync-to-vault': 'Sync',
  'trade-sync.rithmic.reconcile-to-vault': 'Reconcile',
  'trade-sync.rithmic.syncing': 'Syncing…',
  'trade-sync.rithmic.mapping-required':
    'Choose a local vault account for every synchronized Rithmic account.',
  'trade-sync.rithmic.sync-complete-connection':
    '{connection} synchronization completed.',
  'trade-sync.rithmic.sync-partial-connection':
    '{connection} synchronization completed with issues.',
  'trade-sync.rithmic.sync-all': 'Sync all',
  'trade-sync.rithmic.sync-all-complete':
    'Synchronized {succeeded} of {total} Rithmic connections.',
  'trade-sync.rithmic.sync-all-partial':
    'Synchronized {succeeded} of {total} Rithmic connections. Review the connections with issues.',
  'trade-sync.rithmic.sync-all-provider-partial':
    'Synchronized {succeeded} of {total} Rithmic connections · sync partly finished',
  'trade-sync.rithmic.error.session-conflict':
    'This Rithmic login is already in use by another Journalit connection or another platform session. Refresh status and retry once that session ends.',
  'trade-sync.rithmic.error.auto-retry': 'Journalit retries automatically.',
  'trade-sync.rithmic.error.invalid-credentials':
    'Rithmic rejected the stored credentials. Update them on Journalit.co and try again.',
  'trade-sync.rithmic.error.agreements-required':
    'Rithmic requires the market data agreements to be signed in R|Trader. Sign them, then try again.',
  'trade-sync.rithmic.error.disabled':
    'Rithmic synchronization is disabled for this connection. Manage it on Journalit.co.',
  'trade-sync.rithmic.error.sync-failed':
    'Rithmic synchronization failed. Review the connection on Journalit.co and try again.',
  'trade-sync.rithmic.error.history-no-data':
    'Rithmic returned no past trades for this connection, so nothing older was imported. Journalit asks again on the next sync.',
  'trade-sync.rithmic.error.stream-attention':
    'The persistent Rithmic connection needs attention. Refresh its status, then reconcile again.',
  'trade-sync.broker.mapping-unsaved-hint':
    'Mapping is saved when you synchronize.',
  'trade-sync.broker.sync-all-blocked.unsaved-changes':
    'Unsaved account changes. Synchronize that connection to save them.',
  'trade-sync.broker.sync-all-blocked.mapping-required':
    'Choose a Journalit account for every account you synchronize first.',
  'trade-sync.broker.sync-all-blocked.running-job':
    'A synchronization is already running.',
  'trade-sync.broker.sync-all-blocked.not-ready':
    'No connection is ready to synchronize.',
  'trade-sync.rithmic.connect-another': 'Connect another Rithmic account',
  'trade-sync.rithmic.error.sync-failed-detail':
    'Rithmic synchronization failed: {message}',
  'trade-sync.tradovate.never': 'Never',

  'trade-sync.import.card.inventory-summary':
    '{accounts} account(s) · {trades} trade(s)',
  'trade-sync.import.action.check': 'Check',
  'trade-sync.import.more-actions': 'More actions',

  'trade-sync.import.action.open-import': 'Open Trade Import',

  'trade-sync.import.action.create-local-account': 'Create account',

  'trade-sync.import.action.restore-account': 'Restore',
  'trade-sync.import.action.restoring': 'Restoring…',

  'trade-sync.import.pending-acks': '{count} pending ACK(s)',

  'trade-sync.import.empty-accounts':
    'No backed-up Trade Import accounts found yet.',
  'trade-sync.import.account.restorable-count': '{count} restorable',
  'trade-sync.import.account.synced-count': '{count} synced',
  'trade-sync.import.account.missing-count': '{count} missing',
  'trade-sync.import.account.issue-count': '{count} issue(s)',
  'notice.error.canonical-trade-type-change':
    'Broker-synced trades cannot be changed to a different trade type.',
  'trade-sync.import.account.conflict-repair':
    'Duplicate canonicalTradeId notes were found. Keep one note, then delete canonicalTradeId from the duplicate note or remove that duplicate note. Renaming the file does not repair the conflict.',
  'trade-sync.import.account.local-account': 'Journalit account',
  'trade-sync.import.notice.restored': 'Restored {count} imported trade(s).',

  'trade-sync.import.notice.sync-cloud-failed': "Couldn't start cloud sync.",
  'trade-sync.import.notice.load-failed':
    "Couldn't load the Trade Import sync status.",
  'trade-sync.import.notice.mapping-failed':
    "Couldn't save the Trade Import account mapping.",
  'trade-sync.import.notice.create-account-failed':
    "Couldn't create the local account.",
  'trade-sync.import.notice.restore-failed':
    "Couldn't restore the Trade Import account.",
  'trade-sync.rate-limit.action.mapping': 'Account mapping',
  'trade-sync.import.notice.rate-limited':
    '{action}: Too many requests. Try again in {seconds}s.',
  'command.open-session-mode': 'Open session mode',
  'view.session-mode': 'Session mode',

  'session-mode.loading': 'Loading Session Mode',

  'session-mode.section.timeline': 'Timeline',
  'session-mode.title.preparation': 'Session preparation',
  'session-mode.title.live': 'Live session',
  'session-mode.title.break': 'Session break',
  'session-mode.title.ended': 'Session ended',

  'session-mode.prep.resources': 'Resources',

  'session-mode.action.open-drc-for-date': 'Open DRC for {date}',
  'session-mode.ended.helper': 'Log your trades or review the day.',
  'session-mode.ended.action.import-trades': 'Import trades',
  'session-mode.ended.action.add-trade-manually': 'Add trade manually',
  'session-mode.ended.action.open-drc': 'Open DRC',

  'session-mode.unplanned.name': 'Unplanned session',
  'session-mode.unplanned.start': 'Start unplanned session',
  'session-mode.unplanned.stop': 'Stop session',
  'session-mode.unplanned.badge': 'Unplanned',
  'session-mode.unplanned.status.live': 'Started {time} · {elapsed} elapsed',
  'session-mode.unplanned.ended.summary':
    'Unplanned session · {start}–{end} · {duration}',
  'session-mode.unplanned.modal.title': 'Start an unplanned session',
  'session-mode.unplanned.modal.description':
    'You are outside your planned session windows. This session will be marked as unplanned in your daily review. Write down why you are trading now.',
  'session-mode.unplanned.modal.reason-label': 'Reason',
  'session-mode.unplanned.modal.reason-placeholder':
    'e.g. FOMC at 14:00, missed the morning session',
  'session-mode.unplanned.modal.reason-required':
    'Enter a reason before starting.',
  'session-mode.unplanned.notice.started': 'Unplanned session started.',
  'session-mode.unplanned.notice.stopped': 'Unplanned session stopped.',
  'session-mode.unplanned.notice.blocked-live': 'A session is already live.',
  'session-mode.unplanned.notice.none-running':
    'No unplanned session is running.',
  'session-mode.unplanned.notice.failed':
    "Couldn't update the unplanned session.",
  'session-mode.ended.stat.trades': 'Trades',
  'session-mode.ended.stat.notes': 'Notes',
  'session-mode.ended.stat.gate-checks': 'Gate checks',
  'session-mode.waiting.next-session': 'Next session',
  'session-mode.waiting.starts-at': '{session} starts at {time}',
  'session-mode.waiting.preparation-opens-in':
    'Preparation opens in {remaining}',
  'session-mode.waiting.open-drc': 'Open DRC',

  'session-mode.break.reset-before': 'Reset before {session}',
  'session-mode.break.reset': 'Reset before the next session',
  'session-mode.break.next-session-meta':
    'Next session starts at {time} · {remaining} remaining',
  'session-mode.break.description':
    'Step away, hydrate, and clear your mind before the next session.',
  'session-mode.break.open-drc': 'Open DRC',
  'session-mode.countdown.starts-in': 'Starts in',
  'session-mode.countdown.starts-at': '{session} starts at {time}',
  'session-mode.countdown.hours': 'hrs',
  'session-mode.countdown.minutes': 'min',
  'session-mode.countdown.seconds': 'sec',
  'session-mode.phase.preparation': 'Preparation',
  'session-mode.phase.live': 'Live',
  'session-mode.phase.waiting': 'Waiting',
  'session-mode.phase.break': 'Break',
  'session-mode.phase.ended': 'Ended',
  'session-mode.phase.unconfigured': 'Session schedule not configured',
  'session-mode.status.preparation':
    '{session} starts at {time}. You have {remaining} to prepare.',
  'session-mode.status.preparation-generic':
    'Prepare for the next live trading session.',
  'session-mode.status.waiting':
    '{session} starts at {time}. Preparation starts in {remaining}.',
  'session-mode.status.waiting-generic':
    'Your next session is scheduled, but preparation has not started yet.',
  'session-mode.status.live': '{remaining} remaining in this session.',
  'session-mode.status.live-generic': 'Your trading session is live.',
  'session-mode.status.break':
    '{session} starts at {time}. You are on break for {remaining}.',
  'session-mode.status.break-generic': 'You are between trading sessions.',
  'session-mode.status.ended':
    'Your configured trading sessions are finished for now.',
  'session-mode.status.unconfigured':
    'Configure session windows to unlock preparation, live, break, and ended phases. The timeline remains available for today’s DRC.',

  'session-mode.unconfigured.title': 'Set up Session Mode',
  'session-mode.unconfigured.description':
    'Add your session times to get started.',
  'session-mode.unconfigured.step.window.title': 'Add a session window',
  'session-mode.unconfigured.step.prep.title': 'Review preparation timing',
  'session-mode.unconfigured.step.gate.title': 'Use the Starter Trade Gate',
  'session-mode.unconfigured.step.log.title': 'Log notes during live sessions',
  'session-mode.unconfigured.action': 'Configure Session Mode',
  'session-mode.guide.why.title': 'Trade your plan, not your mood',
  'session-mode.guide.why.description':
    "Session Mode prepares you before each session, holds you to your rules with a Trade Gate while it's live, and keeps a timestamped log so you can replay the day. It takes two minutes to set up.",
  'session-mode.guide.configure.title': 'Set it up now',
  'session-mode.guide.configure.description':
    'Add your session times and build your first Trade Gate. A short walkthrough will guide you in Settings.',
  'session-mode.guide.preparation.countdown.title': 'Your session is coming up',
  'session-mode.guide.preparation.countdown.description':
    'This is the preparation phase. The countdown shows when you go live, and this page switches to live mode on its own.',
  'session-mode.guide.preparation.goals.title': "Set today's goals",
  'session-mode.guide.preparation.goals.description':
    'Write down what a good session looks like before the market opens, so you have something to hold yourself to.',
  'session-mode.guide.preparation.checklist.title': 'Run your checklist',
  'session-mode.guide.preparation.checklist.description':
    "Tick off your pre-session routine here. Everything you check is saved to today's review note.",
  'session-mode.guide.preparation.next.title': 'When you go live',
  'session-mode.guide.preparation.next.description':
    "Your Trade Gate and session log appear here. We'll show you around them the first time.",
  'session-mode.guide.live.trade-gate.title':
    'Run the Trade Gate before every trade',
  'session-mode.guide.live.trade-gate.description':
    'Press Start and answer the questions built from your criteria. The gate ends in green light, wait, or no trade, so you only take the trades your system allows.',
  'session-mode.guide.live.session-log.title': 'Log what you see and feel',
  'session-mode.guide.live.session-log.description':
    'Jot down setups, emotions and decisions as they happen. Every note is timestamped, so later you can replay exactly what was going on.',
  'session-mode.guide.live.settings.title': 'Tune it any time',
  'session-mode.guide.live.settings.description':
    'Edit opens Session Mode settings: session times, phase layout, Trade Gate workflows and log tags.',
  'settings.session-mode.guide.setting-name': 'Walkthrough',
  'settings.session-mode.guide.setting-desc':
    'A short tour of these settings, from session times to your first Trade Gate.',
  'settings.session-mode.guide.replay': 'Show guide',
  'settings.session-mode.guide.intro.title': "Let's set up Session Mode",
  'settings.session-mode.guide.intro.description':
    'Four things to set: when your sessions run, what each phase shows, your Trade Gate, and your session log tags.',
  'settings.session-mode.guide.lead-time.title': 'Preparation lead time',
  'settings.session-mode.guide.lead-time.description':
    'How many minutes before a session the preparation phase opens.',
  'settings.session-mode.guide.windows.title': 'Add your session windows',
  'settings.session-mode.guide.windows.description':
    "One window per session you trade, with a name, start and end. Session Mode uses these to know when to prepare and when you're live.",
  'settings.session-mode.guide.layout.title': 'Choose what each phase shows',
  'settings.session-mode.guide.layout.description':
    'Turn modules on or off per phase: resources, goals and checklist for preparation; the Trade Gate and session timeline while live.',
  'settings.session-mode.guide.trade-gate.title': 'Build your Trade Gate',
  'settings.session-mode.guide.trade-gate.description':
    'Add builds a starter workflow from common questions the first time, or an empty one after that; Library holds ready-made questions. Each question routes to the next one or to an outcome: green light, wait, or no trade.',
  'settings.session-mode.guide.editor.title': 'Questions and outcomes',
  'settings.session-mode.guide.editor.description':
    "Expand a workflow to add questions and set where each answer leads. The play button runs it exactly as you'll see it during a session.",
  'settings.session-mode.guide.tags.title': 'Tags for your session log',
  'settings.session-mode.guide.tags.description':
    'Tag notes as you log them, for example by emotion or setup, so you can filter them in your review.',
  'settings.session-mode.guide.finish.title': "You're set",
  'settings.session-mode.guide.finish.description':
    'Open Session Mode from the ribbon or Home. Add the Session log widget to your DRC layout to see your notes in every review.',

  'session-mode.layout.empty.title': 'Nothing enabled for this phase',
  'session-mode.layout.empty.description':
    'Turn modules back on to build this Session Mode phase.',
  'session-mode.duration.minutes': '{minutes}m',
  'session-mode.duration.hours': '{hours}h',
  'session-mode.duration.hours-minutes': '{hours}h {minutes}m',
  'settings.session-mode.title': 'Session Mode',
  'settings.session-mode.description':
    'Configure session windows, preparation, phase layout, Trade Gate workflows, and session log tags.',
  'settings.session-mode.preparation-lead-time':
    'Preparation lead time (minutes)',
  'settings.session-mode.preparation-lead-time-desc':
    'How early preparation mode starts before a session.',
  'settings.session-mode.windows': 'Session windows',

  'settings.session-mode.add-window-short': 'Add',
  'settings.session-mode.no-windows':
    'No session windows configured yet. The live timeline still works, but phase-aware preparation starts after adding a window.',
  'settings.session-mode.layout.title': 'Phase layout',

  'settings.session-mode.layout.phase-desc.preparation':
    'Choose what appears during pre-session preparation before trading starts.',
  'settings.session-mode.layout.phase-desc.live':
    'Choose what appears while a configured trading session is live.',

  'settings.session-mode.layout.phase-desc.ended':
    'Choose what appears after all configured trading sessions have ended.',
  'settings.session-mode.layout.reset-phase': 'Reset',

  'settings.session-mode.layout.module.preparation-resources': 'Resources',
  'settings.session-mode.layout.module.preparation-resources-desc':
    'Shows linked preparation notes and playbooks.',
  'settings.session-mode.layout.module.preparation-goals': 'Goals',
  'settings.session-mode.layout.module.preparation-goals-desc':
    'Shows the DRC goals widget for pre-session focus.',
  'settings.session-mode.layout.module.preparation-checklist': 'Checklist',
  'settings.session-mode.layout.module.preparation-checklist-desc':
    'Shows the DRC checklist widget for pre-session preparation.',
  'settings.session-mode.layout.module.trade-gate': 'Trade Gate',
  'settings.session-mode.layout.module.trade-gate-desc':
    'Runs your configured IF/THEN gate during the live session.',
  'settings.session-mode.layout.module.timeline': 'Session timeline',
  'settings.session-mode.layout.module.timeline-desc':
    'Shows current-session notes and trade timeline entries.',

  'settings.session-mode.layout.module.ended-actions': 'End-of-session actions',
  'settings.session-mode.layout.module.ended-actions-desc':
    'Shows import, manual trade, and DRC actions after sessions end.',
  'settings.session-mode.layout.module.ended-stats': 'Session stats',
  'settings.session-mode.layout.module.ended-stats-desc':
    'Shows trade, note, and gate-check totals for the day.',
  'settings.session-mode.linked-resources': 'Linked resources',
  'settings.session-mode.linked-resources-desc':
    'Show quick note links during preparation.',
  'settings.session-mode.linked-resources-count': '{count} linked',
  'settings.session-mode.linked-resources-hide': 'Hide linked',
  'settings.session-mode.session-log': 'Session log',
  'settings.session-mode.session-log-desc':
    'Choose which automatic events appear alongside your session notes.',
  'settings.session-mode.show-trade-executions': 'Trade entries and exits',
  'settings.session-mode.show-trade-executions-desc':
    'Show trade entries and exits in Session Mode and Daily Review logs.',
  'settings.session-mode.session-log-tags': 'Session log tags',
  'settings.session-mode.session-log-tags-desc':
    'Customize the tags available in the Session Mode composer and DRC session log.',
  'settings.session-mode.tag-label-placeholder': 'Tag name',
  'settings.session-mode.tag-short-label-placeholder': 'Label',
  'settings.session-mode.tag-label-example': 'Trade',
  'settings.session-mode.tag-short-label-example': 'TR',
  'settings.session-mode.tag-color': 'Tag color',
  'settings.session-mode.tag-requires-resolution': 'Needs classification',
  'settings.session-mode.tag-lesson': 'Lesson tag',
  'settings.session-mode.tag-requires-resolution-tooltip':
    'Entries with this tag are treated as uncategorized notes. Use it when the right tag is not clear during the session; classify the entry later.',
  'settings.session-mode.tag-lesson-tooltip':
    'Marks this tag as a learning entry. Lesson-tagged notes stay in the session log and can be surfaced by lesson filters and review summaries.',
  'settings.session-mode.add-session-log-tag': 'Add session log tag',
  'settings.session-mode.reset-session-log-tags': 'Reset',
  'settings.session-mode.tag-color.blue': 'Blue',
  'settings.session-mode.tag-color.indigo': 'Indigo',
  'settings.session-mode.tag-color.purple': 'Purple',
  'settings.session-mode.tag-color.green': 'Green',
  'settings.session-mode.tag-color.pink': 'Pink',
  'settings.session-mode.tag-color.amber': 'Amber',
  'settings.session-mode.tag-color.red': 'Red',
  'settings.session-mode.tag-color.orange': 'Orange',

  'settings.session-mode.search-resource-placeholder':
    'Search vault files to link…',

  'settings.session-mode.window-name': 'Session name',
  'settings.session-mode.window-name-placeholder': 'e.g. NY AM',

  'settings.session-mode.start-time': 'Start time',
  'settings.session-mode.end-time': 'End time',
  'widget.session-log.name': 'Session log',
  'widget.session-log.description':
    'Capture timestamped execution notes and trade events.',
  'session-log.title': 'Session mode log',
  'session-log.description':
    'Capture what happened during the current trading session.',
  'session-log.notice.invalid-timestamp':
    'Enter a valid session-log timestamp.',
  'session-log.action.auto-time': 'Auto time',
  'session-log.action.set-time': 'Set time',

  'session-log.composer.tag-label': 'Session log tag',
  'session-log.placeholder.entry-short': 'Add session note...',
  'session-log.action.add-entry': 'Add timestamped entry',
  'session-log.action.add-note': 'Add',
  'session-log.action.hide-composer': 'Hide composer',
  'session-log.filter.all': 'All',
  'session-log.filter.label': 'Filter session log',
  'session-log.filter.clear': 'Clear filter',
  'session-log.timeline.most-recent': 'Most recent',
  'session-log.timeline.start': 'Start of session',
  'session-log.empty': 'No session log entries yet.',
  'session-log.empty-filtered': 'No entries match this filter.',
  'session-log.loading': 'Loading session log…',
  'session-log.session-group.outside': 'Outside sessions',
  'session-log.session-group.unplanned': 'Unplanned @ {time}',
  'session-log.lessons.title': 'Lessons learned',

  'session-log.lessons.badge': 'LSN',

  'session-log.trade.entered': 'Entered',
  'session-log.trade.exited': 'Exited',
  'session-log.trade.size': 'size',

  'session-log.status.unclassified': 'unclassified',
  'session-log.action.save': 'Save',
  'session-log.action.cancel': 'Cancel',

  'session-log.action.classify': 'Classify',
  'session-log.action.edit': 'Edit',
  'session-log.action.delete': 'Delete',
  'session-log.action.open-trade': 'Open trade',
  'session-log.preview':
    'Session log preview: timestamped notes and trade events will appear here during the session mode.',
  'session-log.alert.tag-concentration':
    '{tag} is {percentage}% of session notes ({count}/{total}). Mindset was a major theme this session.',

  'trade-gate.workflow': 'Workflow',

  'trade-gate.action.start-short': 'Start',
  'trade-gate.action.start-another': 'Start another',
  'trade-gate.outcome.green-light': 'Green light',
  'trade-gate.outcome.green-light-description': 'Conditions met.',
  'trade-gate.outcome.no-trade': 'No trade',
  'trade-gate.outcome.no-trade-description': 'Conditions are not met.',
  'trade-gate.outcome.wait': 'Wait',
  'trade-gate.outcome.wait-description':
    'Setup is not ready. Wait for the next opportunity.',
  'settings.session-mode.trade-gate.title': 'Trade Gate workflows',
  'settings.session-mode.trade-gate.desc':
    'Create IF/THEN decision flows for live entry checks.',
  'settings.session-mode.trade-gate.delete-workflow.title':
    'Delete Trade Gate workflow?',
  'settings.session-mode.trade-gate.delete-workflow.message':
    'Delete “{name}”? This removes every question and branch in this workflow. This action cannot be undone.',
  'settings.session-mode.trade-gate.delete-workflow.confirm': 'Delete workflow',
  'settings.session-mode.trade-gate.name': 'Workflow name',
  'settings.session-mode.trade-gate.untitled': 'Untitled workflow',
  'settings.session-mode.trade-gate.start-node': 'Start question',
  'settings.session-mode.trade-gate.simulation.show': 'Simulate',
  'settings.session-mode.trade-gate.simulation.unavailable':
    'Connect the start question to at least one complete outcome before starting the simulation.',
  'settings.session-mode.trade-gate.add-question': 'Add question',
  'settings.session-mode.trade-gate.question': 'Question',
  'settings.session-mode.trade-gate.new-question-title': 'New question',
  'settings.session-mode.trade-gate.edit-question': 'Edit question',
  'settings.session-mode.trade-gate.question-title': 'Question title',
  'settings.session-mode.trade-gate.prompt': 'Prompt',
  'settings.session-mode.trade-gate.options': 'Options',
  'settings.session-mode.trade-gate.option': 'Option',
  'settings.session-mode.trade-gate.no-options':
    'Add answer options for this question.',
  'settings.session-mode.trade-gate.option-label': 'Option label',
  'settings.session-mode.trade-gate.option-target': 'Leads to',
  'settings.session-mode.trade-gate.not-wired': 'Not wired yet',
  'settings.session-mode.trade-gate.not-wired-hint': 'Click to connect',
  'settings.session-mode.trade-gate.target-group-questions': 'Questions',
  'settings.session-mode.trade-gate.target-current': 'Current: {title}',
  'settings.session-mode.trade-gate.target-group-outcomes': 'Outcomes',
  'settings.session-mode.trade-gate.new-question-target': '+ New question',
  'settings.session-mode.trade-gate.outcome-note':
    'Outcome note (this branch only)',
  'settings.session-mode.trade-gate.remove-from-workflow':
    'Remove from this workflow',
  'settings.session-mode.trade-gate.used-in-workflows':
    'Used in {count} workflow(s)',
  'settings.session-mode.trade-gate.not-used': 'Not used yet',
  'settings.session-mode.trade-gate.question-count': '{count} question(s)',
  'settings.session-mode.trade-gate.library-title': 'Question library',
  'settings.session-mode.trade-gate.library-search': 'Search questions...',
  'settings.session-mode.trade-gate.library-empty':
    'No questions found. Create one to get started.',
  'settings.session-mode.trade-gate.delete-question.title': 'Delete question?',
  'settings.session-mode.trade-gate.delete-question.message':
    'Delete “{name}” from the question library? This action cannot be undone.',
  'settings.session-mode.trade-gate.delete-question.message-used':
    'Delete “{name}” from the question library? It is used in: {workflows}. Its branches in those workflows will be removed. This action cannot be undone.',
  'settings.session-mode.trade-gate.delete-question.confirm': 'Delete question',
  'settings.session-mode.trade-gate.unplaced-title':
    'In this workflow, not connected yet',
  'settings.session-mode.trade-gate.flow-map': 'Flow map',
  'settings.session-mode.trade-gate.flow-fit': 'Fit',
  'settings.session-mode.trade-gate.flow-click-hint':
    'Click a card, path label, or outcome to edit it.',
  'settings.session-mode.trade-gate.no-start':
    'Choose a start question to see the flow.',
  'settings.session-mode.trade-gate.no-questions':
    'Add the first question to begin this workflow.',
  'filter.modal.image.annotation-status': 'Annotation status',
  'filter.modal.image.status.tagged': 'Tagged',
  'filter.modal.image.status.untagged': 'Untagged',
  'filter.modal.image.status.has-notes': 'Has notes',
  'filter.modal.image.status.no-notes': 'No notes',
  'filter.modal.image.tags': 'Media tags',
  'setups.view.detail.action.gallery': 'Open gallery',
  'tradelog.mode.label': 'Trade Log mode',
  'tradelog.mode.trades': 'Trades',
  'tradelog.mode.image-gallery': 'Gallery',

  'imageGallery.empty.error.title': 'Gallery unavailable',
  'imageGallery.empty.no-images.title': 'No media yet',
  'imageGallery.empty.no-images.description':
    'Images, GIFs, videos, and YouTube links attached to trades or review notes will appear here automatically.',
  'imageGallery.empty.no-results.title': 'No media matches these filters',
  'imageGallery.empty.no-results.description':
    'Try clearing the active filters or widening the date range to bring more gallery items back into view.',
  'imageGallery.empty.no-source.title': 'No media in this source',
  'imageGallery.empty.no-source.description':
    'This source does not have gallery items yet. Switch back to all media or choose a different source.',
  'imageGallery.empty.action.clear-filters': 'Clear filters',
  'imageGallery.empty.action.show-all': 'Show all media',
  'imageGallery.error.load-failed': 'Could not load gallery.',

  'imageGallery.open-source': 'Open source',
  'imageGallery.image-alt': '{source} media from {date}',
  'imageGallery.privacy-blurred': 'Blurred for privacy',

  'imageGallery.sort.label': 'Sort:',
  'imageGallery.sort.newest': 'Newest',
  'imageGallery.sort.oldest': 'Oldest',
  'imageGallery.sort.best': 'Best P&L',
  'imageGallery.sort.worst': 'Worst P&L',
  'imageGallery.size-aria': 'Gallery media size',
  'imageGallery.size.small': 'Small',
  'imageGallery.size.medium': 'Medium',
  'imageGallery.size.large': 'Large',
  'imageGallery.view-mode-aria': 'Gallery card grouping',
  'imageGallery.view-mode.grouped': 'Grouped',
  'imageGallery.view-mode.individual': 'Individual',
  'imageGallery.group.additional-media': '{count} additional media items',
  'imageGallery.group.annotation-summary':
    '{annotated} of {total} media items annotated',
  'imageGallery.group.navigation':
    'Media {mediaCurrent} of {mediaTotal} · Entry {groupCurrent} of {groupTotal}',
  'imageGallery.source.label': 'Source:',
  'imageGallery.source.all': 'All media',
  'imageGallery.source.trade': 'Trades',
  'imageGallery.source.folder': 'Folders',
  'imageGallery.source.reviews': 'Reviews',
  'imageGallery.source.drc': 'Daily reviews',
  'imageGallery.source.weekly': 'Weekly reviews',
  'imageGallery.source.monthly': 'Monthly reviews',
  'imageGallery.source.quarterly': 'Quarterly reviews',
  'imageGallery.source.yearly': 'Yearly reviews',

  'imageGallery.annotation.reviewed': 'Reviewed',
  'imageGallery.annotation.unreviewed': 'Unreviewed',
  'imageGallery.date.unknown': 'Unknown date',
  'imageGallery.annotation.tag': 'Tag',

  'imageGallery.annotation.editor-title': 'Annotate media',
  'imageGallery.annotation.editor-title-with-file': 'Annotate {fileName}',
  'imageGallery.annotation.tags': 'Tags',
  'imageGallery.annotation.tags-placeholder': 'Breakout, A+ Setup, Mistake',
  'imageGallery.annotation.notes': 'Notes',
  'imageGallery.annotation.notes-placeholder':
    'What should future you learn from this chart?',
  'imageGallery.annotation.error.save-failed':
    'Could not save media annotation.',
  'imageGallery.annotation.error.load-failed': "Couldn't load the annotation.",
  'imageGallery.annotation.saving': 'Saving...',
  'settings.gallery-folders.section': 'Media Gallery',
  'settings.gallery-folders.description':
    'Show media from these folders in the Trade Log gallery.',
  'settings.gallery-folders.placeholder': 'Choose a folder...',
  'settings.gallery-folders.add': 'Add',
  'settings.gallery-folders.remove-aria': 'Remove gallery folder {path}',
  'settings.gallery-folders.not-a-folder':
    'Select a folder rather than a media file.',
  'settings.gallery-folders.save-failed': "Couldn't save the gallery folders.",
  'tradelog.guide.gallery-grouping.title': 'Group media by journal entry',
  'tradelog.guide.gallery-grouping.description':
    'Grouped keeps every trade, review, or configured folder together. Individual displays each media item as its own card.',
  'tradelog.guide.gallery-source-sort.title':
    'Choose the media source and order',
  'tradelog.guide.gallery-source-sort.description':
    'Use Source to focus on all media, trade attachments, review-note media, or configured vault folders. Use Sort to review items from newest to oldest or by trade performance.',
  'tradelog.guide.gallery-filters.title':
    'Filter the gallery with the same entry point',
  'tradelog.guide.gallery-filters.description':
    'The filter menu works the same way here. In Gallery mode it also has a Gallery section with media filters such as annotation status and media tags.',
  'tradelog.guide.gallery-grid.title': 'Open media for closer review',
  'tradelog.guide.gallery-grid.description':
    'Each card keeps the media unobstructed while showing compact trade and review context. Click any card, or press Next to open the first visible item fullscreen.',
  'tradelog.guide.gallery-finish.title': 'You now know both Trade Log modes',
  'tradelog.guide.gallery-finish.description':
    'Use Trades when you need the table and batch tools. Use Gallery when you want to review images, GIFs, videos, YouTube links, and annotations across your journal.',
  'filter.menu.whats-new.open.title': 'Filters have a new menu',
  'filter.menu.whats-new.open.description':
    'Every filter now lives in one layered menu, with two new ways to narrow your trades. Open it to see them.',
  'filter.menu.whats-new.exclude.title': "Exclude what you don't want",
  'filter.menu.whats-new.exclude.description':
    'Every value has a ⊘ button. Excluding a value leaves out every trade that has it, whatever else that trade matches.',
  'filter.menu.whats-new.match.title': 'Choose how several values match',
  'filter.menu.whats-new.match.description':
    'When you pick several values, choose whether a trade needs any of them, all of them, only these, or exactly these. Tags, setups, mistakes and custom fields all have this Match option.',
  'filter.menu.whats-new.phases.title': 'Filter by challenge phase',
  'filter.menu.whats-new.phases.description':
    'Prop accounts with more than one phase open a list of their phases. Pick single phases instead of the whole account.',
  'filter.menu.whats-new.done.title': "That's what's new in filters",
  'filter.menu.whats-new.done.description':
    'The same menu works in the Trade Log, Dashboard, Home, Setups and reviews. Changes apply as soon as you click.',
  'tradelog.guide.image-gallery-empty.intro.title': 'No media yet',
  'tradelog.guide.image-gallery-empty.intro.description':
    'Add media to trades or review notes, or configure Media Gallery folders in Trading settings. Once media exists, Journalit will show the full gallery guide for fullscreen review, tags, and notes.',

  'filter.modal.section.image-gallery': 'Gallery',
  'filter.modal.session-tags.placeholder': 'Session Tags',
  'filter.modal.session-tags.none-found': 'No session tags found',

  'home.mode.overview': 'Overview',
  'home.mode.dashboard': 'Dashboard',
  'home.mode.aria': 'Switch Home mode',
  'home.filters.period': 'Period',
  'home.filters.trade-type': 'Trade type',
  'home.filters.accounts': 'Accounts',
  'home.filters.back': 'Back',
  'filter.reset': 'Reset filters',
  'filter.menu.title': 'Filter by',
  'filter.menu.accounts': 'Accounts',
  'filter.menu.tickers': 'Tickers',
  'filter.menu.setups': 'Setups',
  'filter.menu.tags': 'Tags',
  'filter.menu.mistakes': 'Mistakes',
  'filter.menu.trade-type': 'Trade type',
  'filter.menu.status': 'Status',
  'filter.menu.direction': 'Direction',
  'filter.menu.review-status': 'Review status',
  'filter.menu.rating': 'Rating',
  'filter.menu.rating.unrated': 'Unrated',
  'filter.menu.status.cancelled': 'Cancelled',
  'filter.menu.included-count': '{count} included',
  'filter.menu.excluded-count': '{count} excluded',
  'filter.menu.search': 'Search',
  'filter.menu.no-matches': 'No matches',
  'filter.menu.no-options': 'Nothing to filter yet',
  'filter.menu.clear': 'Clear',
  'filter.menu.match.label': 'Match',
  'filter.menu.match.any': 'Any of',
  'filter.menu.match.all': 'All of',
  'filter.menu.match.only': 'Only these',
  'filter.menu.match.exact': 'Exactly these',
  'filter.menu.match.hint.any': 'Trades with at least one selected value.',
  'filter.menu.match.hint.all':
    'Trades with every selected value. Other values are allowed.',
  'filter.menu.match.hint.only':
    'Trades whose values are all among the selected ones.',
  'filter.menu.match.hint.exact':
    'Trades with exactly the selected values, nothing more or less.',
  'filter.menu.match.no-value-any-only': 'Only with “Any of”',
  'filter.menu.exclude-value': 'Exclude {label}',
  'filter.menu.match.badge.all': 'All',
  'filter.menu.match.badge.only': 'Only',
  'filter.menu.match.badge.exact': 'Exact',
  'home.guide.modes.title': 'One more thing: the Dashboard',
  'home.guide.modes.description':
    'Overview and Dashboard share this page. Switch to Dashboard now to continue with a short tour of your performance stats.',
  'home.guide.whats-new.mode.title': 'One Home, two modes',
  'home.guide.whats-new.mode.description':
    'Overview and Dashboard now share one page. Switch modes here without losing either layout or scroll position.',
  'home.guide.whats-new.filters.title': 'Home filters are in one place',
  'home.guide.whats-new.filters.description':
    'Open the filter button to choose Period, Trade type, or Accounts from a compact layered menu.',
  'home.guide.whats-new.done.title': 'Your workspace stays in context',
  'home.guide.whats-new.done.description':
    'Use Overview for your personal widgets and Dashboard for deeper analysis. Each mode keeps its own filters and layout.',
  'account.prop-challenge.stage': 'Stage type',
  'account.prop-challenge.stage.evaluation': 'Evaluation',
  'account.prop-challenge.stage.sim-funded': 'Sim funded',
  'account.prop-challenge.stage.live-funded': 'Live funded',
  'account.prop-challenge.payout-rules.title': 'Payout rules',
  'account.prop-challenge.payout-rules.cycle': 'Eligibility cycle',
  'account.prop-challenge.payout-rules.request-window': 'Request timing',
  'account.prop-challenge.payout-rules.request-window.anytime': 'Any day',
  'account.prop-challenge.payout-rules.request-window.weekdays':
    'Specific weekdays',
  'account.prop-challenge.payout-rules.request-window.time-zone': 'Time zone',
  'account.prop-challenge.payout-rules.request-window.allowed-days':
    'Allowed request days',
  'account.prop-challenge.payout-rules.cycle.none': 'No waiting cycle',
  'account.prop-challenge.payout-rules.cycle.trading-days': 'Trading days',
  'account.prop-challenge.payout-rules.cycle.qualifying-days':
    'Qualifying days',
  'account.prop-challenge.payout-rules.cycle.calendar-days': 'Calendar days',
  'account.prop-challenge.payout-rules.days': 'Required days',
  'account.prop-challenge.payout-rules.minimum-daily-profit':
    'Minimum daily profit',
  'account.prop-challenge.payout-rules.anchor': 'Cycle starts from',
  'account.prop-challenge.payout-rules.anchor.phase-start': 'Stage start',
  'account.prop-challenge.payout-rules.anchor.first-trade': 'First trade',
  'account.prop-challenge.payout-rules.minimum-balance':
    'Minimum account balance',
  'account.prop-challenge.payout-rules.minimum-cycle-profit':
    'Minimum cycle profit',
  'account.prop-challenge.payout-rules.minimum-cycle-profit-schedule':
    'Minimum cycle profit by payout number',
  'account.prop-challenge.payout-rules.positive-cycle-after-first':
    'Require positive cycle profit after first payout',
  'account.prop-challenge.payout-rules.consistency-percent':
    'Maximum best-day share (%)',
  'account.prop-challenge.payout-rules.consistency-percent-schedule':
    'Maximum best-day share by payout number (%)',
  'account.prop-challenge.payout-rules.availability': 'Available profit',
  'account.prop-challenge.payout-rules.availability.starting-balance':
    'Above starting balance',
  'account.prop-challenge.payout-rules.availability.balance-floor':
    'Above balance floor',
  'account.prop-challenge.payout-rules.balance-floor': 'Balance floor',
  'account.prop-challenge.payout-rules.balance-floor-first-payouts':
    'Floor applies to first payouts',
  'account.prop-challenge.payout-rules.below-floor-allowance':
    'Allowance below floor',
  'account.prop-challenge.payout-rules.request-percent':
    'Withdrawable share (%)',
  'account.prop-challenge.payout-rules.new-profit-percent':
    'New profit required from each request (%)',
  'account.prop-challenge.payout-rules.new-profit-percent-help':
    'Caps the request so the configured percentage is backed by profit earned during the current payout cycle. For example, 50% allows a request up to twice current-cycle profit.',
  'account.prop-challenge.payout-rules.minimum-request': 'Minimum request',
  'account.prop-challenge.payout-rules.maximum': 'Maximum request',
  'account.prop-challenge.payout-rules.maximum.none': 'No maximum',
  'account.prop-challenge.payout-rules.maximum.fixed': 'Fixed maximum',
  'account.prop-challenge.payout-rules.maximum.first-fixed-then-none':
    'First payout maximum only',
  'account.prop-challenge.payout-rules.maximum.schedule':
    'Maximum by payout number',
  'account.prop-challenge.payout-rules.maximum.cycle-profit-percent':
    'Percentage of cycle profit',
  'account.prop-challenge.payout-rules.maximum-amount': 'Maximum amount',
  'account.prop-challenge.payout-rules.maximum-first-payouts':
    'Maximum applies to first payouts',
  'account.prop-challenge.payout-rules.maximum-first-amount':
    'First payout maximum',
  'account.prop-challenge.payout-rules.maximum-cycle-profit-percent':
    'Maximum cycle profit (%)',
  'account.prop-challenge.payout-rules.schedule-repeat-last':
    'Keep using the final amount for later payouts',
  'account.prop-challenge.payout-rules.schedule-repeat-value':
    'Keep using the final value for later payouts',
  'account.prop-challenge.payout-rules.schedule': 'Amounts by payout number',
  'account.prop-challenge.payout-rules.profit-split': 'Trader profit share (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock':
    'Change limits after lifetime qualifying days',
  'account.prop-challenge.payout-rules.lifetime-unlock-help':
    'Counts qualifying days across the whole funded phase, even when payout cycles reset.',
  'account.prop-challenge.payout-rules.lifetime-unlock-days':
    'Lifetime qualifying days required',
  'account.prop-challenge.payout-rules.lifetime-unlock-availability':
    'Availability after unlock',
  'account.prop-challenge.payout-rules.lifetime-unlock-balance-floor':
    'Balance floor after unlock',
  'account.prop-challenge.payout-rules.lifetime-unlock-request-percent':
    'Available profit after unlock (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum':
    'Maximum request after unlock',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-amount':
    'Maximum amount after unlock',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-schedule':
    'Maximum schedule after unlock',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-cycle-profit-percent':
    'Maximum cycle-profit percentage after unlock',
  'account.prop-challenge.payout-rules.profit-split-model':
    'Profit split model',
  'account.prop-challenge.payout-rules.profit-split.fixed': 'Fixed percentage',
  'account.prop-challenge.payout-rules.profit-split.threshold':
    'Changes after cumulative payouts',
  'account.prop-challenge.payout-rules.profit-split.account-profit-threshold':
    'Changes by account profit',
  'account.prop-challenge.payout-rules.profit-split.initial':
    'Initial trader share (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-amount':
    'Cumulative payout threshold',
  'account.prop-challenge.payout-rules.profit-split.thereafter':
    'Trader share after threshold (%)',
  'account.prop-challenge.payout-rules.profit-split.account-profit-help':
    'Lifetime account profit equals current balance minus starting balance plus prior withdrawals. The below or at/above percentage applies to the entire request.',
  'account.prop-challenge.payout-rules.profit-split.marginal-help':
    'The request portion below this account-profit threshold uses the below share; the portion above it uses the above share.',
  'account.prop-challenge.payout-rules.profit-split.below':
    'Trader share below threshold (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-profit':
    'Account profit threshold',
  'account.prop-challenge.payout-rules.profit-split.at-or-above':
    'Trader share at or above threshold (%)',
  'account.prop-challenge.payout-rules.maximum-payouts': 'Maximum payouts',
  'account.prop-challenge.payout-rules.maximum-payout-outcome':
    'After final payout',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.continue':
    'Continue account',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.conclude':
    'Conclude account',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.promote':
    'Advance to next stage',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.live-review':
    'Eligible for live review',
  'account.prop-challenge.payout-rules.aftermath': 'After an approved payout',
  'account.prop-challenge.payout-rules.aftermath.unchanged':
    'Deduct payout; keep drawdown floor',
  'account.prop-challenge.payout-rules.aftermath.lock':
    'Deduct payout; lock drawdown floor',
  'account.prop-challenge.payout-rules.aftermath.reset':
    'Reset account and drawdown',
  'account.prop-challenge.payout-rules.drawdown-floor':
    'Drawdown floor after payout',
  'account.prop-challenge.payout-rules.first-payout-exempt':
    'First payout ignores minimum cycle profit',
  'account.prop-challenge.payout-rules.reset-cycle':
    'Reset eligibility cycle after payout',
  'account.prop-challenge.payout-rules.group.eligibility': 'Eligibility',
  'account.prop-challenge.payout-rules.group.availability': 'Available payout',
  'account.prop-challenge.payout-rules.group.terms': 'Payout terms',
  'account.prop-challenge.payout-rules.group.aftermath': 'After payout',
  'account.prop-challenge.payout.requirement.elapsed-hours': 'Elapsed time',
  'account.prop-challenge.payout-rules.minimum-elapsed-hours':
    'Minimum elapsed hours',
  'account.prop-challenge.field.help-label': 'Help: {field}',
  'account.prop-challenge.payout-rules.help.cycle':
    'Choose how payout waiting is measured: distinct trade-entry days, days meeting a net-profit threshold, or elapsed calendar days. No waiting cycle disables only this day requirement.',
  'account.prop-challenge.payout-rules.help.days':
    'Number of days required by the selected cycle. Trading days use trade entries; qualifying days use net realized daily profit; calendar days are complete 24-hour periods.',
  'account.prop-challenge.payout-rules.help.daily-profit':
    'Minimum net realized profit for a day to qualify, after trading costs. Multiple trades are combined using your trading-day cutoff. The threshold must be greater than zero.',
  'account.prop-challenge.payout-rules.help.qualifying-days':
    'Add a daily-profit requirement alongside the selected waiting cycle. Both requirements must pass within the current payout cycle.',
  'account.prop-challenge.payout-rules.help.profitable-days':
    'Number of distinct days whose net realized profit reaches the minimum daily profit within the current payout cycle.',
  'account.prop-challenge.payout-rules.help.anchor':
    'Start calendar waiting at the cycle start or the first trade opened in that cycle. With cycle reset enabled, a recorded payout starts the next cycle.',
  'account.prop-challenge.payout-rules.help.elapsed-hours':
    'Hours required since the first trade entry in the current cycle. Without a trade, the clock has not started. Leave blank to disable this requirement.',
  'account.prop-challenge.payout-rules.help.request-window':
    'Allow requests on any day or only selected weekdays. Day restrictions use the configured time zone and do not replace other eligibility requirements.',
  'account.prop-challenge.payout-rules.help.time-zone':
    'Time zone used to determine allowed request weekdays, such as America/New_York. This does not change your trading-day cutoff.',
  'account.prop-challenge.payout-rules.help.request-days':
    'Weekdays on which a request is allowed in the selected time zone. At least one day must be selected.',
  'account.prop-challenge.payout-rules.help.minimum-balance':
    'Account balance required before a payout. This is an eligibility gate, not the balance floor used to calculate available profit. Leave blank to disable it.',
  'account.prop-challenge.payout-rules.help.cycle-profit':
    'Net realized trading profit required in the current payout cycle. Deposits and balance corrections do not count. Leave blank to disable this gate.',
  'account.prop-challenge.payout-rules.help.profit-schedule':
    'Comma-separated minimum cycle profits for payout 1, payout 2, and later payouts. A schedule replaces the single minimum cycle-profit amount.',
  'account.prop-challenge.payout-rules.help.repeat-final':
    'Reuse the final scheduled value for payout numbers beyond the listed entries.',
  'account.prop-challenge.payout-rules.help.positive-cycle':
    'After the first recorded payout, require current-cycle net realized trading profit to be strictly greater than zero.',
  'account.prop-challenge.payout-rules.help.consistency':
    'Largest winning day divided by net realized cycle profit. Losing days reduce total profit and can increase this percentage. Leave blank to disable this limit.',
  'account.prop-challenge.payout-rules.help.consistency-schedule':
    'Comma-separated best-day percentage limits for payout 1, payout 2, and later payouts. A schedule replaces the single consistency limit.',
  'account.prop-challenge.payout-rules.help.availability':
    'Calculate requestable profit above the phase starting balance or a chosen balance floor. Request percentages and other caps still apply.',
  'account.prop-challenge.payout-rules.help.balance-floor':
    'Balance excluded from available profit. The withdrawable share is applied only to the amount above this floor; this does not change the drawdown rule.',
  'account.prop-challenge.payout-rules.help.balance-floor-first-payouts':
    'Number of payouts the balance floor applies to. Later payouts are limited only by the drawdown floor. Leave blank to apply the floor to every payout.',
  'account.prop-challenge.payout-rules.help.below-floor-allowance':
    'Once the balance reaches the floor, a request may take it this far below the floor. Leave blank for no allowance.',
  'account.prop-challenge.payout-rules.help.request-percent':
    'Percentage of balance above the selected availability floor that can be requested. The maximum-request and new-profit caps may reduce it further.',
  'account.prop-challenge.payout-rules.help.minimum-request':
    'Smallest permitted payout request. Eligibility also requires the calculated available amount to reach this minimum.',
  'account.prop-challenge.payout-rules.help.maximum':
    'Choose a fixed cap, a first-payout-only cap, amounts by payout number, or a percentage of cycle profit. No maximum removes only this cap.',
  'account.prop-challenge.payout-rules.help.maximum-amount':
    'Maximum gross request before the trader profit split. Available profit and other request caps can reduce the amount further.',
  'account.prop-challenge.payout-rules.help.maximum-first-payouts':
    'Number of payouts this maximum caps. Later payouts have no cap from this setting. Leave blank to cap every payout.',
  'account.prop-challenge.payout-rules.help.first-maximum':
    'Gross request cap for the first payout in this phase only. Later payouts have no cap from this setting; other limits still apply.',
  'account.prop-challenge.payout-rules.help.maximum-schedule':
    'Comma-separated gross request caps for payout 1, payout 2, and later payouts. Without repeating the final value, unlisted later payouts have a zero request cap.',
  'account.prop-challenge.payout-rules.help.maximum-percent':
    'Cap the gross request at this percentage of current-cycle net realized trading profit. This is separate from the withdrawable share of account balance.',
  'account.prop-challenge.payout-rules.help.lifetime-days':
    'Qualifying-day total required across the whole funded phase to activate the replacement availability and maximum-request limits. Payout resets do not erase this count.',
  'account.prop-challenge.payout-rules.help.split-model':
    'Use a fixed trader share, change rates after cumulative gross payouts, or select a rate from lifetime account profit. The split determines proceeds, not the request cap.',
  'account.prop-challenge.payout-rules.help.trader-share':
    'Percentage of the gross request paid to the trader under this rate. The remaining share belongs to the firm.',
  'account.prop-challenge.payout-rules.help.cumulative-threshold':
    'Total recorded gross payouts in this phase at which the later trader-share rate begins. A request crossing the threshold uses both rates for the respective portions.',
  'account.prop-challenge.payout-rules.help.maximum-payouts':
    'Number of recorded payouts permitted in this phase. Once reached, another payout is blocked. Leave blank for no payout-count limit.',
  'account.prop-challenge.payout-rules.help.maximum-outcome':
    'What happens when the configured final payout is reached: continue, conclude the account, advance stages, or become eligible for live review. Live-review eligibility is not automatic approval.',
  'account.prop-challenge.payout-rules.help.aftermath':
    'Balance and drawdown treatment after a recorded payout: deduct the request, deduct and lock the floor, or reset to starting balance and reset drawdown.',
  'account.prop-challenge.payout-rules.help.drawdown-floor':
    'Drawdown floor locked in after a payout when that treatment is selected. The remaining balance must stay above the resulting floor.',
  'account.prop-challenge.payout-rules.help.first-exempt':
    'For the first payout in this phase, treat the minimum cycle profit as zero: current-cycle net realized profit must not be negative. All other requirements still apply.',
  'account.prop-challenge.payout-rules.help.reset-cycle':
    'Restart cycle days, daily-profit counts, cycle profit, and consistency after a recorded payout. Lifetime qualifying-day progress is retained; previews do not reset progress.',

  
  'account.merge.challenge.move-earlier': 'Move {account} earlier',
  'account.merge.challenge.move-later': 'Move {account} later',
  'account.merge.warning.use-profile-balance': "Use the firm's balance",
  'account.merge.warning.edit-phases': 'Edit phases',
  'account.merge.title': 'Challenge setup',
  'account.merge.loading': 'Loading...',
  'account.merge.step.accounts': 'Accounts',
  'account.merge.step.phases': 'Phases',
  'account.merge.step.review': 'Review',
  'account.merge.accounts.title': 'Accounts to merge',
  'account.merge.accounts.show-archived': 'Show archived',
  'account.merge.accounts.empty': 'No eligible accounts',
  'account.merge.target.title': 'Target account',
  'account.merge.target.keep': 'Keep',
  'account.merge.target.new': 'New name',
  'account.merge.phase.name': 'Phase',
  'account.merge.phase.status': 'Status',
  'account.merge.phase.started': 'Started',
  'account.merge.phase.completed': 'Completed',
  'account.merge.phase.no-rules': 'None',
  'account.merge.review.notes': 'trades moved',
  'account.merge.review.identities': 'broker accounts',
  'account.merge.warning.trade-outside-window':
    'Trades outside their phase window',
  'account.merge.warning.identity-shared':
    'Identity claimed by several accounts',
  'account.merge.warning.copy-trading-dropped': 'Copy trading periods dropped',
  'account.merge.error.too-few-sources': 'Select at least two accounts.',
  'account.merge.error.target-needs-balance':
    "This account's starting balance is 0, so a percentage target can't be measured. Use a dollar target, or cancel and set the account's initial balance first.",
  'account.merge.error.duplicate-source': 'An account is listed twice.',
  'account.merge.error.target-exists': 'That name belongs to another account.',
  'account.merge.error.currency-mismatch': 'Accounts use different currencies.',
  'account.merge.error.timeline-not-monotonic':
    'Phase start times must increase.',
  'account.merge.error.invalid-override': 'Check this phase’s dates.',
  'account.merge.error.source-missing': 'An account has no saved settings.',
  'account.merge.error.unknown': 'Merge failed.',
  'account.merge.action.merge': 'Merge',
  'account.merge.action.undo': 'Undo',
  'account.merge.action.looks-right': 'Looks right',
  'account.merge.action.delete': 'Delete legacy accounts',
  'account.merge.notice.converted': 'Converted to a challenge',
  'account.merge.summary.intro': 'Check that this matches your challenge:',
  'account.merge.summary.phases': 'Phases: {phases}',
  'account.merge.summary.current': 'Now in {phase} ({stage}), started {date}',
  'account.merge.summary.current-stage': 'Now in {phase}, started {date}',
  'account.merge.summary.trades':
    '{counted} of {total} trades count toward the challenge',
  'account.merge.summary.trades-missing':
    '{counted} of {total} trades count toward the challenge. The rest fall outside the dates of every phase.',
  'account.merge.summary.rules': 'Rules for {phase}: {rules}',
  'account.merge.summary.no-rules':
    "No rules set for {phase} yet. Add your firm's rules in Edit account.",
  'account.merge.notice.title': 'Merged from {accounts}',
  'account.merge.notice.error': "Couldn't finish this action.",
  'account.merge.undo.title': 'Undo merge',
  'account.merge.undo.message':
    'Restores the legacy accounts and their trades.',
  'account.merge.delete.title': 'Delete legacy accounts',
  'account.merge.delete.message':
    'Deletes the archived legacy accounts. This cannot be undone.',
  'command.open-legacy-challenge-onboarding': 'Set up prop challenges',
  'account.merge.step.challenge': 'Challenge',
  'account.merge.action.convert': 'Convert',
  'account.merge.profile.applied': 'Applied: {firm} · {challenge}',
  'account.merge.profile.remove': 'Remove',
  'account.merge.phase.apply-profile': 'Apply firm rules',
  'account.merge.profile.replace-rules.title': 'Replace hand-typed rules?',
  'account.merge.profile.replace-rules.body':
    "{firm}'s profile defines every phase's rules. The rules you typed on this page will be replaced.",
  'account.merge.profile.replace-rules.confirm': 'Replace rules',
  'guide.legacy-setup.list.title':
    'Every account without a challenge is listed here',
  'guide.legacy-setup.list.description':
    'Decide per account. Leaving one as is keeps it exactly as it was; you can always set it up later from dashboard settings.',
  'guide.legacy-setup.assign.title': 'Group phases of one challenge together',
  'guide.legacy-setup.assign.description':
    'Accounts that were phases of the same challenge go in one group (we suggest groups from matching names). An account on its own becomes a single-phase challenge.',
  'guide.legacy-setup.continue.title': 'One short setup per challenge',
  'guide.legacy-setup.continue.description':
    'Continue opens the challenge setup for each group in turn. Nothing changes until you confirm each one.',
  'guide.merge-wizard.target.title': 'One account keeps the history',
  'guide.merge-wizard.target.description':
    'The target account survives with every phase attached. The others are archived, not deleted, and their trades move to the target.',
  'guide.merge-wizard.identity.title': "Pick your firm's rules",
  'guide.merge-wizard.identity.description':
    'Choose your firm and plan to fill in its phases and rules. Firm not listed? Choose Other / custom firm and set the rules on the next page.',
  'guide.merge-wizard.identity.free-title': 'Name your challenge',
  'guide.merge-wizard.identity.free-description':
    "Give it a name, and your firm's if you like. Saved rules from an earlier challenge fill in its phases and rules; otherwise you set them on the next page.",
  'guide.merge-wizard.phases.title': 'Check each phase',
  'guide.merge-wizard.phases.description':
    'Set the stage type, mark phases you completed as Passed and the one you are in as Active, and confirm the dates.',
  'guide.merge-wizard.review.title': 'Nothing happens until you confirm',
  'guide.merge-wizard.review.description':
    'Once you convert, the account page lists what was set up so you can check it, and you can undo it from there.',
  'account.merge.challenge.accounts': 'Accounts',
  'account.merge.challenge.order-hint': 'Oldest phase first',
  'account.merge.challenge.single-hint':
    'This account becomes a challenge on its own',
  'account.merge.phase.broker-accounts.one': '{count} broker account',
  'account.merge.phase.broker-accounts.few': '{count} broker accounts',
  'account.merge.phase.broker-accounts.many': '{count} broker accounts',
  'account.merge.phase.broker-accounts.other': '{count} broker accounts',
  'account.merge.review.phase-count.one': 'phase',
  'account.merge.review.phase-count.few': 'phases',
  'account.merge.review.phase-count.many': 'phases',
  'account.merge.review.phase-count.other': 'phases',
  'account.merge.phase.pending': 'Pending',
  'account.merge.phase.starts-after': 'Starts after {phase} is passed',
  'account.merge.phase.pending-rules': 'Rules: {rules}',
  'account.merge.review.archived': 'archived',
  'account.merge.review.starts-after': 'After {phase}',
  'account.merge.review.since': 'Since {date}',
  'account.merge.sequence': 'Challenge {index} of {total}',
  'account.merge.warning.balance-differs':
    "Starting balance differs from the firm's rules",
  'account.merge.error.profile-phase-mismatch':
    "More accounts than phases in the firm's rules",
  'account.merge.error.profile-currency-mismatch':
    "The firm's rules use a different currency from these accounts.",
  'account.merge.error.source-changed':
    'An account changed. Review the merge again.',
  'account.merge.error.multiple-active-phases':
    'Only the last account can still be active.',
  'account.merge.error.phases-after-failed-source':
    'A failed account ends the challenge, so it must be the last one selected.',
  'account.merge.error.copy-trading-overlap':
    'Copy-trading periods overlap. Close one first.',
  'onboarding.legacy-challenge.legend':
    'Choose what happens to each older account. Kept a separate account for each phase, like Phase 1 and Funded? Put them in the same challenge so they become one account with phases.',
  'onboarding.legacy-challenge.assign.leave': 'Keep as a normal account',
  'onboarding.legacy-challenge.assign.own': 'Make it a challenge',
  'onboarding.legacy-challenge.assign.group': 'Add to challenge {letter}',
  'onboarding.legacy-challenge.assign.new-group':
    'Combine into a new challenge…',
  'onboarding.legacy-challenge.action.continue': 'Continue',
  'onboarding.legacy-challenge.action.continue-count': 'Set up {count}',
  'guide.action-step.dismiss': 'Not now',
  'guide.legacy-challenge.title': 'Set up accounts from before this update',
  'guide.legacy-challenge.description':
    'Turn older evaluation or funded accounts into challenges. Setup walks you through phases and dates, and at the end shows what it set up so you can check it.',
  'guide.legacy-challenge.action': 'Set up my accounts',
  'onboarding.legacy-challenge.title': 'Prop challenges',
  'onboarding.legacy-challenge.action.skip': 'Skip',
  'onboarding.legacy-challenge.accounts.show-archived': 'Show archived',
  'onboarding.legacy-challenge.accounts.empty': 'No accounts to set up',
  'onboarding.legacy-challenge.loading': 'Loading...',
  'onboarding.legacy-challenge.suggested': 'Suggested',
  'onboarding.legacy-challenge.row.aria': 'Action for {account}',
  'onboarding.legacy-challenge.status.combined': 'Combined',
  'onboarding.legacy-challenge.status.converted': 'Converted',
  'onboarding.legacy-challenge.entry.name': 'Prop challenges',
  'onboarding.legacy-challenge.entry.desc':
    'Combine or convert existing accounts into challenges.',
  'onboarding.legacy-challenge.entry.action': 'Set up',

  'dashboard.conversion.requires-conversion':
    'Multi-currency P&L charts require exchange-rate conversion.',

  'home.widget.streak.kind.trade-outcome': 'Trade outcomes',
  'home.widget.streak.kind.trade-review': 'Trade reviews',
  'home.widget.streak.kind.drc-review': 'DRC reviews',
  'home.widget.streak.kind.weekly-review': 'Weekly reviews',
  'home.widget.streak.kind.monthly-review': 'Monthly reviews',
  'home.widget.streak.configure': 'Choose streak type',
  'home.widget.streak.configure-aria': 'Configure {kind} streak',
  'home.widget.streak.no-review-streak': 'no active review streak',
  'home.widget.streak.start-reviewing': 'start reviewing to build a streak',
  'home.widget.streak.keep-reviewing': 'keep reviewing to continue',
  'home.widget.streak.reviewed-trades-in-a-row.one': 'trade reviewed in a row',
  'home.widget.streak.reviewed-trades-in-a-row.few': 'trades reviewed in a row',
  'home.widget.streak.reviewed-trades-in-a-row.many':
    'trades reviewed in a row',
  'home.widget.streak.reviewed-trades-in-a-row.other':
    'trades reviewed in a row',
  'home.widget.streak.reviewed-days-in-a-row.one': 'day reviewed in a row',
  'home.widget.streak.reviewed-days-in-a-row.few': 'days reviewed in a row',
  'home.widget.streak.reviewed-days-in-a-row.many': 'days reviewed in a row',
  'home.widget.streak.reviewed-days-in-a-row.other': 'days reviewed in a row',
  'home.widget.streak.reviewed-weeks-in-a-row.one': 'week reviewed in a row',
  'home.widget.streak.reviewed-weeks-in-a-row.few': 'weeks reviewed in a row',
  'home.widget.streak.reviewed-weeks-in-a-row.many': 'weeks reviewed in a row',
  'home.widget.streak.reviewed-weeks-in-a-row.other': 'weeks reviewed in a row',
  'home.widget.streak.reviewed-months-in-a-row.one': 'month reviewed in a row',
  'home.widget.streak.reviewed-months-in-a-row.few': 'months reviewed in a row',
  'home.widget.streak.reviewed-months-in-a-row.many':
    'months reviewed in a row',
  'home.widget.streak.reviewed-months-in-a-row.other':
    'months reviewed in a row',
  'home.widget.streak.missed-trades.one':
    'missed {count} trade since your last review',
  'home.widget.streak.missed-trades.few':
    'missed {count} trades since your last review',
  'home.widget.streak.missed-trades.many':
    'missed {count} trades since your last review',
  'home.widget.streak.missed-trades.other':
    'missed {count} trades since your last review',
  'home.widget.streak.missed-days.one':
    'missed {count} day since your last review',
  'home.widget.streak.missed-days.few':
    'missed {count} days since your last review',
  'home.widget.streak.missed-days.many':
    'missed {count} days since your last review',
  'home.widget.streak.missed-days.other':
    'missed {count} days since your last review',
  'home.widget.streak.missed-weeks.one':
    'missed {count} week since your last review',
  'home.widget.streak.missed-weeks.few':
    'missed {count} weeks since your last review',
  'home.widget.streak.missed-weeks.many':
    'missed {count} weeks since your last review',
  'home.widget.streak.missed-weeks.other':
    'missed {count} weeks since your last review',
  'home.widget.streak.missed-months.one':
    'missed {count} month since your last review',
  'home.widget.streak.missed-months.few':
    'missed {count} months since your last review',
  'home.widget.streak.missed-months.many':
    'missed {count} months since your last review',
  'home.widget.streak.missed-months.other':
    'missed {count} months since your last review',
  'trade-handoff.action.view-trades-count.one': 'View {count} trade',
  'trade-handoff.action.view-trades-count.few': 'View {count} trades',
  'trade-handoff.action.view-trades-count.many': 'View {count} trades',
  'trade-handoff.action.view-trades-count.other': 'View {count} trades',
  'trade-handoff.action.review-now': 'Review now',
  'trade-handoff.action.open-period': 'Open {period} review',
  'trade-handoff.review.creation-disabled':
    'That review does not exist and automatic review creation is disabled.',
  'trade-handoff.review.open-failed': "Couldn't open that review.",
  'trade-handoff.trades.open-failed': "Couldn't open the Trade Log.",
  'trade-handoff.scope.label':
    'Showing {trades} from the latest operation for {accounts}',
  'trade-handoff.scope.exit': 'Exit operation view',
  'trade-handoff.trade-count.one': '{count} trade',
  'trade-handoff.trade-count.few': '{count} trades',
  'trade-handoff.trade-count.many': '{count} trades',
  'trade-handoff.trade-count.other': '{count} trades',
  'trade-handoff.title.sync': 'Synchronization complete',
  'trade-handoff.summary.import-complete': '{trades} imported',
  'trade-handoff.summary.import-partial': '{trades} imported with issues',
  'trade-handoff.summary.import-provider-partial':
    '{trades} imported · sync partly finished',
  'trade-handoff.summary.update-provider-partial':
    '{trades} updated · sync partly finished',
  'trade-handoff.summary.mixed-provider-partial':
    '{imported} imported · {updated} updated · sync partly finished',
  'trade-handoff.summary.update-complete': '{trades} updated',
  'trade-handoff.summary.update-partial': '{trades} updated with issues',
  'trade-handoff.summary.mixed-complete':
    '{imported} imported · {updated} updated',
  'trade-handoff.summary.mixed-partial':
    '{imported} imported · {updated} updated, with issues',
  'trade-handoff.periods.choose': 'Choose another review period',
  'trade-handoff.periods.recommended': 'Recommended',
  'trade-handoff.action.dismiss': 'Dismiss recent trade result',
  'sample.action.try': 'Try a sample journal',
  'sample.action.reset': 'Reset sample',
  'sample.popout.title': 'Sample journal',
  'sample.popout.action.exit': 'Exit sample',
  'sample.popout.description': 'Changes here are for practice only.',
  'sample.popout.closed': 'Practice journal saved and closed.',
  'sample.popout.recovery': 'Practice journal needs recovery.',
  'sample.notice.sync-blocked':
    'You are editing fictional sample data. Backend sync is paused.',
  'sample.notice.folder-locked':
    'The journal folder cannot be changed while the sample journal is active.',
  'sample.empty.description':
    'Explore a populated fictional journal without changing your journal files or settings.',
  'sample.progress.creating':
    'Creating sample journal: {completed} of {total} items',
  'sample.progress.removing':
    'Removing sample journal: {completed} of {total} items',
  'sample.progress.verifying':
    'Checking sample journal: {completed} of {total} items',
  'sample.exit.title': 'Exit sample journal?',
  'sample.exit.remove-warning':
    'Removing deletes edits inside manifest-owned sample files. Files without provable sample ownership are preserved.',
  'sample.exit.remove': 'Exit and remove',
  'sample.reset.title': 'Reset sample journal?',
  'sample.reset.message':
    'This restores every sample file and sample-only setting to the original fictional pack.',
  'sample.reset.warning':
    'Your edits inside the sample journal will be deleted.',
  'sample.collision.title': 'Sample folder already exists',
  'sample.collision.message':
    'Journalit will not overwrite the existing folder. Create the sample journal at “{path}” instead?',
  'sample.collision.confirm': 'Use available folder',
  'sample.notice.ready': 'Sample journal is ready.',
  'sample.notice.reset': 'Sample journal restored.',
  'sample.notice.reset-preserved':
    'Sample journal restored. {count} files without provable ownership were preserved.',
  'sample.notice.removed': 'Sample journal removed.',
  'sample.notice.removed-preserved':
    'Sample journal removed. {count} files without provable ownership were preserved.',
  'sample.notice.error': "Couldn't update the sample journal.",
  'command.open-sample-journal': 'Open sample journal',
  'command.exit-sample-journal': 'Exit sample journal',
  'command.reset-sample-journal': 'Reset sample journal',
  'sample.notice.busy':
    'Another sample journal operation is already in progress.',
  'actions.value.cleared': 'cleared',
  'actions.trade.set.account_id': 'Account: {value}',
  'actions.trade.set.setup_id': 'Setup: {value}',
  'actions.trade.set.setup_ids': 'Setups: {value}',
  'actions.trade.review-answer.set': 'Trade Review answer: {question}',
  'actions.trade.review-answer.clear': 'Clear Trade Review answer: {question}',
  'actions.trade.set.stop_loss': 'Stop loss: {value}',
  'actions.trade.thesis.set': 'Update thesis',
  'actions.trade.thesis.clear': 'Remove thesis',
  'actions.trade.reviewed.mark': 'Mark as reviewed',
  'actions.trade.reviewed.unmark': 'Mark as not reviewed',
  'actions.trade.notes.set': 'Replace notes',
  'actions.trade.rating.set': 'Rating: {value}/5',
  'actions.trade.rating.clear': 'Remove rating',
  'actions.trade.stop-losses': 'Stop losses: {value}',
  'actions.trade.stop-losses.clear': 'Remove stop losses',
  'actions.trade.take-profits': 'Take profits: {value}',
  'actions.trade.take-profits.clear': 'Remove take profits',
  'actions.trade.set.take_profit': 'Take profit: {value}',
  'actions.trade.set.risk_amount': 'Risk amount: {value}',
  'actions.trade.add-tags': 'Add tags: {labels}',
  'actions.trade.remove-tags': 'Remove tags: {labels}',
  'actions.trade.add-mistakes': 'Add mistakes: {labels}',
  'actions.trade.remove-mistakes': 'Remove mistakes: {labels}',
  'actions.review.summary': 'Replace the summary',
  'actions.review.target.day': 'Daily review {date}',
  'actions.review.target.week': 'Weekly review {date}',
  'actions.review.target.month': 'Monthly review {date}',
  'actions.review.target.quarter': 'Quarterly review {date}',
  'actions.review.target.year': 'Yearly review {date}',
  'agent-requests.deny': 'Deny',
  'agent-requests.approve': 'Approve',
  'actions.options.catalog.tags': 'Tags',
  'actions.options.catalog.mistakes': 'Mistakes',
  'actions.options.catalog.account_types': 'Account types',
  'actions.options.catalog.events': 'Events',
  'actions.options.create': 'Create: {labels}',
  'actions.options.set-color': 'Set the color of {value}',
  'actions.options.clear-color': 'Clear the color of {value}',
  'actions.options.update-style': 'Update the style of {value}',
  'actions.options.rename.one': 'Rename {source} to {target} in {count} note',
  'actions.options.rename.other':
    'Rename {source} to {target} in {count} notes',
  'actions.options.rename-account-type.one':
    'Rename {source} to {target} for {count} account',
  'actions.options.rename-account-type.other':
    'Rename {source} to {target} for {count} accounts',
  'actions.options.merge.one': 'Merge {source} into {target} in {count} note',
  'actions.options.merge.other':
    'Merge {source} into {target} in {count} notes',
  'actions.options.delete.one': 'Delete {value} from {count} note',
  'actions.options.delete.other': 'Delete {value} from {count} notes',
  'actions.options.delete-entry': 'Delete {value}',
  'actions.options.move': 'Move {value} before {before}',
  'actions.options.move-last': 'Move {value} to the end',
  'actions.configuration.target.settings': 'Settings',
  'actions.configuration.target.dashboard_layouts': 'Dashboard layouts',
  'actions.configuration.target.home_layouts': 'Home layouts',
  'actions.configuration.target.review_templates': 'Review templates',
  'actions.configuration.target.session_workflows': 'Session workflows',
  'actions.configuration.settings': 'Change {count} settings',
  'actions.configuration.create': 'Create {name}',
  'actions.configuration.duplicate': 'Create {name} as a copy',
  'actions.configuration.replace': 'Replace {name}',
  'actions.configuration.rename': 'Rename to {name}',
  'actions.configuration.delete': 'Delete {name}',
  'actions.configuration.delete-question.one':
    'Delete “{name}” and its {count} placement {workflows}',
  'actions.configuration.delete-question.other':
    'Delete “{name}” and its {count} placements {workflows}',
  'actions.configuration.delete-question-workflows.one': 'in {count} workflow',
  'actions.configuration.delete-question-workflows.other':
    'in {count} workflows',
  'actions.configuration.delete-question-unused':
    'Delete “{name}” (not used in any workflow)',
  'actions.configuration.set-active': 'Make {name} the active layout',
  'actions.configuration.set-goal': 'Set {goal}',
  'actions.configuration.set-default': 'Change the default {type} template',
  'actions.configuration.reset-default':
    'Use the built-in {type} template by default',
  'actions.setup.target': 'Setup {name}',
  'actions.setup.update': 'Update: {fields}',
  'actions.setup.field.status': 'status',
  'actions.setup.field.direction': 'direction',
  'actions.setup.field.color': 'color',
  'actions.setup.field.tags': 'tags',
  'actions.setup.field.preferred_sessions': 'preferred sessions',
  'actions.setup.field.preferred_timeframes': 'preferred timeframes',
  'actions.setup.field.preferred_tickers': 'preferred tickers',
  'actions.setup.field.playbook': 'playbook',
  'actions.setup.field.rules': 'rules',
  'actions.setup.field.linked_notes': 'linked notes',
  'actions.mistake.target': 'Mistake {name}',
  'actions.mistake.update': 'Update: {fields}',
  'actions.mistake.field.status': 'status',
  'actions.mistake.field.color': 'color',
  'actions.mistake.field.tags': 'tags',
  'actions.mistake.field.plan_items': 'recovery plan',
  'actions.mistake.field.notes': 'notes',
  'actions.mistake.field.linked_notes': 'linked notes',
  'actions.trade.set.direction': 'Direction: {value}',
  'actions.trade.set.direct_pnl': 'Direct P&L: {value}',
  'actions.trade.set.commission': 'Commission: {value}',
  'actions.trade.set.fees': 'Fees: {value}',
  'actions.trade.set.swap': 'Swap: {value}',
  'actions.trade.executions': 'Replace executions: {entries}, {exits}',
  'actions.trade.set.missed_reason': 'Missed reason: {value}',
  'actions.trade.set.exit_reason': 'Exit reason: {value}',
  'actions.trade.set.instrument': 'Instrument: {value}',
  'actions.trade.set.asset_type': 'Asset type: {value}',
  'actions.trade.set.option': 'Option: {value}',
  'actions.trade.set.entry_time': 'Entry time: {value}',
  'actions.trade.set.exit_time': 'Exit time: {value}',
  'actions.trade.set.commission_type': 'Commission type: {value}',
  'actions.trade.set.rebate': 'Rebate: {value}',
  'actions.trade.set.currency': 'Currency: {value}',
  'actions.trade.set.fx_rate': 'FX rate: {value}',
  'actions.trade.set.forex_conversion_rate': 'Forex conversion rate: {value}',
  'actions.trade.set.exchange': 'Exchange: {value}',
  'actions.trade.set.dollar_per_point': 'Dollars per point: {value}',
  'actions.trade.set.tick_size': 'Tick size: {value}',
  'actions.trade.set.tick_value': 'Tick value: {value}',
  'actions.trade.set.lot_size': 'Lot size: {value}',
  'actions.trade.set.pip_value': 'Pip value: {value}',
  'actions.trade.set.pip_size': 'Pip size: {value}',
  'actions.trade.set.contract_size': 'Contract size: {value}',
  'actions.trade.set.leverage_ratio': 'Leverage ratio: {value}',
  'actions.trade.set.mae': 'MAE: {value}',
  'actions.trade.set.mfe': 'MFE: {value}',
  'actions.trade.set.mae_price': 'MAE price: {value}',
  'actions.trade.set.mfe_price': 'MFE price: {value}',
  'actions.trade.set.unrealized_price_snapshot': 'Unrealized price: {value}',
  'actions.trade.remove-executions':
    'Remove executions; keep the directly entered P&L',
  'actions.trade.ideal-exits': 'Ideal exits: {value}',
  'actions.trade.ideal-exits.clear': 'Remove ideal exits',
  'actions.trade.dividends': 'Dividends: {value}',
  'actions.trade.dividends.clear': 'Remove dividends',
  'actions.trade.create.result-only':
    'Create {type}: {direction} {instrument}, result {pnl}',
  'actions.trade.create':
    'Create {type}: {direction} {instrument}, {entries}, {exits}',
  'actions.trade.create.new-instrument': 'Add {instrument} to the instruments',
  'actions.trade.set-type': 'Change type: {source} to {target}',
  'actions.trade.delete': 'Move the trade note to the trash',
  'actions.trade.repair-property': 'Repair property: {name}',
  'actions.trade.custom-fields': 'Custom fields: {labels}',
  'actions.custom-field.create': 'Create field {label} ({type})',
  'actions.custom-field.field.label': 'label',
  'actions.custom-field.field.options': 'options',
  'actions.custom-field.field.validation': 'validation',
  'actions.custom-field.field.placeholder': 'placeholder',
  'actions.custom-field.field.helper_text': 'helper text',
  'actions.custom-field.field.allow_create_options': 'new options from trades',
  'actions.custom-field.order-target': 'Custom fields',
  'actions.custom-field.reorder': 'New order: {labels}',
  'actions.dashboard-comparison.create': 'Save comparison {comparison}',
  'actions.dashboard-comparison.field.name': 'name',
  'actions.dashboard-comparison.field.a': 'filter A',
  'actions.dashboard-comparison.field.b': 'filter B',
  'actions.verified-share.revoke':
    'Withdraw the public verify page for everyone',
  'actions.dashboard-comparison.delete':
    'Remove from the Dashboard filter menu',
  'actions.session-log-tag.create': 'Create tag {short} {label}',
  'actions.session-log-tag.field.label': 'name',
  'actions.session-log-tag.field.short_label': 'short label',
  'actions.session-log-tag.field.color': 'color',
  'actions.session-log-tag.field.requires_resolution': 'needs classification',
  'actions.session-log-tag.field.lesson': 'lesson tag',
  'actions.session-log-tag.delete-alert-rule':
    'The session log alert rule counts this tag',
  'actions.custom-field.delete.one':
    'Delete the field; {count} trade keeps its value',
  'actions.custom-field.delete.other':
    'Delete the field; {count} trades keep their values',
  'actions.session-log-tag.delete.one':
    'Remove the tag from the composer; {count} day of session logs keeps it',
  'actions.session-log-tag.delete.other':
    'Remove the tag from the composer; {count} days of session logs keep it',
  'actions.review.answers.one': 'Answer {count} question',
  'actions.review.answers.other': 'Answer {count} questions',
  'actions.review.goals.one': 'Set {count} goal',
  'actions.review.goals.other': 'Set {count} goals',
  'actions.review.checklist.one': 'Set {count} checklist item',
  'actions.review.checklist.other': 'Set {count} checklist items',
  'actions.review.key-levels':
    'Set key levels: {support} support, {resistance} resistance',
  'actions.review.key-level-groups': 'Set key levels for {groups}',
  'actions.review.grade.mental': 'Mental grade: {value}',
  'actions.review.grade.technical': 'Technical grade: {value}',
  'actions.review.reviewed': 'Mark reviewed',
  'actions.review.not-reviewed': 'Mark not reviewed',
  'actions.review.session-log.add.one': 'Add {count} session log entry',
  'actions.review.session-log.add.other': 'Add {count} session log entries',
  'actions.review.session-log.update': 'Update a session log entry: {fields}',
  'actions.review.session-log.field.time': 'time',
  'actions.review.session-log.field.tag_id': 'tag',
  'actions.review.session-log.field.text': 'text',
  'actions.review.session-log.field.resolved': 'classification',
  'actions.review.session-log.delete': 'Delete a session log entry',
  'actions.review.images.add.one': 'Add {count} image',
  'actions.review.images.add.other': 'Add {count} images',
  'actions.review.images.remove.one': 'Remove {count} image',
  'actions.review.images.remove.other': 'Remove {count} images',
  'actions.images.annotate.one': 'Change tags or notes of {count} image',
  'actions.images.annotate.other': 'Change tags or notes of {count} images',
  'actions.review.key-events.add.one': 'Add {count} key event',
  'actions.review.key-events.add.other': 'Add {count} key events',
  'actions.review.key-events.update': 'Update key event {name}',
  'actions.review.key-events.delete': 'Delete key event {name}',
  'actions.review.day-trade-fields.set.one':
    'Set day trade fields and update {count} trade',
  'actions.review.day-trade-fields.set.other':
    'Set day trade fields and update {count} trades',
  'actions.session.unplanned.start': 'Start an unplanned session: {reason}',
  'actions.session.unplanned.stop': 'Stop the unplanned session',
  'actions.account.create':
    'Create a {type} account in {currency} with a starting balance of {balance}',
  'actions.account.field.account_type': 'type',
  'actions.account.field.currency': 'currency',
  'actions.account.field.created_date': 'start date',
  'actions.account.field.initial_balance': 'starting balance',
  'actions.account.field.live_balance': 'live balance',
  'actions.account.field.drawdown': 'drawdown',
  'actions.account.field.profit_target': 'profit target',
  'actions.account.field.monthly_cost': 'monthly cost',
  'actions.account.field.copy_trading': 'copy trading',
  'actions.account.rename': 'Rename to {name}',
  'actions.account.rename-trades.one':
    'Update {count} trade that references it',
  'actions.account.rename-trades.other':
    'Update {count} trades that reference it',
  'actions.account.delete': 'Delete the account',
  'actions.account.transaction.deposit':
    'Record a deposit of {amount} on {date}',
  'actions.account.transaction.withdrawal':
    'Record a withdrawal of {amount} on {date}',
  'actions.account.transaction.delete-deposit':
    'Delete the deposit of {amount} on {date}',
  'actions.account.transaction.delete-withdrawal':
    'Delete the withdrawal of {amount} on {date}',
  'actions.prop-challenge.advance': 'Pass {from} and start {to}',
  'actions.prop-challenge.conclude':
    'Pass {phase} and conclude the challenge as passed',
  'actions.prop-challenge.account-type': 'Move the account to {type}',
  'actions.prop-challenge.fail': 'Mark {phase} and the challenge failed',
  'actions.prop-challenge.reopen': 'Reopen {phase}',
  'actions.prop-challenge.cost.purchase':
    'Record a purchase of {amount} on {date}',
  'actions.prop-challenge.cost.reset':
    'Record a reset fee of {amount} on {date}',
  'actions.prop-challenge.cost.activation':
    'Record an activation fee of {amount} on {date}',
  'actions.prop-challenge.cost.other': 'Record a cost of {amount} on {date}',
  'actions.prop-challenge.cost.delete': 'Delete the cost of {amount} on {date}',
  'actions.prop-challenge.prior-payout.add':
    'Record an earlier payout of {amount} on {date}',
  'actions.prop-challenge.prior-payout.delete':
    'Delete the earlier payout of {amount} on {date}',
  'actions.prop-challenge.floor.set':
    'Set the drawdown floor to {floor} ({remaining} room before a breach)',
  'actions.prop-challenge.floor.replaces':
    'Replaces the floor of {floor} set before the balance moved',
  'actions.prop-challenge.floor.remove':
    'Remove the {floor} drawdown floor; the floor returns to {restored}',
  'actions.prop-challenge.floor.remove-fails':
    'This fails the phase: the balance touched the earlier floor on {date}',
  'actions.prop-challenge.configure.create.one':
    'Set up {name} with {count} phase',
  'actions.prop-challenge.configure.create.other':
    'Set up {name} with {count} phases',
  'actions.prop-challenge.configure.update.one':
    'Update {name}: {count} phase and its rules',
  'actions.prop-challenge.configure.update.other':
    'Update {name}: {count} phases and their rules',
  'actions.prop-challenge.configure.remove-phase':
    'Remove the pending phase {phase}',
  'agent-history.title': 'Recent agent changes',
  'agent-history.empty': 'Changes AI agents make on this device appear here.',
  'agent-history.undo': 'Undo',
  'agent-history.undone': 'Undone',
  'agent-history.undone-notice': "The agent's change was undone.",
  'agent-history.undo-failed':
    'Some of this change could not be undone because it was edited since.',
  'agent-history.undo-in-use':
    'Some of this change could not be undone because the item is now used in your journal.',
  'agent-history.partly-applied': 'Only part of this change was applied.',
  'agent-history.not-applied': 'This change was not applied.',
  'agent-action.title.trade.create': 'Create trade',
  'agent-action.title.trade.update': 'Update trade',
  'agent-action.title.trade.set_type': 'Change trade type',
  'agent-action.title.trade.delete': 'Delete trade',
  'agent-action.title.trade.repair_properties': 'Repair trade note properties',
  'agent-action.title.review.create': 'Create review',
  'agent-action.title.review.update': 'Update review',
  'agent-action.title.review.add_session_log_entries':
    'Add session log entries',
  'agent-action.title.review.update_session_log_entry':
    'Update session log entry',
  'agent-action.title.review.delete_session_log_entry':
    'Delete session log entry',
  'agent-action.title.trade.add_images': 'Add trade images',
  'agent-action.title.trade.remove_images': 'Remove trade images',
  'agent-action.title.review.add_images': 'Add review images',
  'agent-action.title.review.set_image_annotations':
    'Set review image tags and notes',
  'agent-action.title.trade.set_image_annotations':
    'Set trade image tags and notes',
  'agent-action.title.review.add_key_events': 'Add key events',
  'agent-action.title.review.update_key_event': 'Update key event',
  'agent-action.title.review.delete_key_event': 'Delete key event',
  'agent-action.title.review.set_day_trade_fields': 'Set day trade fields',
  'agent-action.title.session.start_unplanned': 'Start unplanned session',
  'agent-action.title.session.stop_unplanned': 'Stop unplanned session',
  'agent-action.title.review.remove_images': 'Remove review images',
  'agent-action.title.tag.create': 'Create tags',
  'agent-action.title.tag.set_color': 'Set tag color',
  'agent-action.title.tag.clear_color': 'Clear tag color',
  'agent-action.title.tag.rename': 'Rename tag',
  'agent-action.title.tag.merge': 'Merge tags',
  'agent-action.title.tag.delete': 'Delete tag',
  'agent-action.title.mistake.create': 'Create mistakes',
  'agent-action.title.mistake.rename': 'Rename mistake',
  'agent-action.title.mistake.merge': 'Merge mistakes',
  'agent-action.title.mistake.delete': 'Delete mistake',
  'agent-action.title.mistake.update': 'Update mistake page',
  'agent-action.title.account_type.create': 'Create account types',
  'agent-action.title.account_type.rename': 'Rename account type',
  'agent-action.title.account_type.move': 'Move account type',
  'agent-action.title.account_type.delete': 'Delete account type',
  'agent-action.title.event.create': 'Create events',
  'agent-action.title.event.update_style': 'Update event style',
  'agent-action.title.event.rename': 'Rename event',
  'agent-action.title.event.merge': 'Merge events',
  'agent-action.title.event.delete': 'Delete event',
  'agent-action.title.settings.set_analytics_calculation':
    'Set analytics calculation',
  'agent-action.title.settings.set_date_time_display':
    'Set date and time display',
  'agent-action.title.settings.set_display_preferences':
    'Set display preferences',
  'agent-action.title.settings.set_trading_day': 'Set trading day',
  'agent-action.title.settings.set_risk_display': 'Set risk and display',
  'agent-action.title.settings.set_break_even': 'Set break-even threshold',
  'agent-action.title.settings.set_trade_entry': 'Set trade entry preferences',
  'agent-action.title.settings.set_review_automation': 'Set review automation',
  'agent-action.title.settings.set_economic_calendar':
    'Set economic calendar import',
  'agent-action.title.settings.set_session_schedule': 'Set session schedule',
  'agent-action.title.dashboard_layout.create': 'Create dashboard layout',
  'agent-action.title.dashboard_layout.duplicate': 'Duplicate dashboard layout',
  'agent-action.title.dashboard_layout.update': 'Replace dashboard layout',
  'agent-action.title.dashboard_layout.rename': 'Rename dashboard layout',
  'agent-action.title.dashboard_layout.delete': 'Delete dashboard layout',
  'agent-action.title.dashboard_layout.set_active':
    'Set active dashboard layout',
  'agent-action.title.home_layout.create': 'Create home layout',
  'agent-action.title.home_layout.duplicate': 'Duplicate home layout',
  'agent-action.title.home_layout.update': 'Replace home layout',
  'agent-action.title.home_layout.rename': 'Rename home layout',
  'agent-action.title.home_layout.delete': 'Delete home layout',
  'agent-action.title.home_layout.set_active': 'Set active home layout',
  'agent-action.title.home_goal.set': 'Set home goal',
  'agent-action.title.review_template.create': 'Create review template',
  'agent-action.title.review_template.duplicate': 'Duplicate review template',
  'agent-action.title.review_template.update': 'Replace review template',
  'agent-action.title.review_template.delete': 'Delete review template',
  'agent-action.title.review_template.set_default':
    'Set default review template',
  'agent-action.title.session_workflow.create': 'Create session workflow',
  'agent-action.title.session_workflow.update': 'Replace session workflow',
  'agent-action.title.session_workflow.delete': 'Delete session workflow',
  'agent-action.title.session_workflow.delete_question':
    'Delete session question',
  'agent-action.title.setup.create': 'Create setup',
  'agent-action.title.setup.update': 'Update setup',
  'agent-action.title.setup.rename': 'Rename setup',
  'agent-action.title.setup.delete': 'Delete setup',
  'agent-action.title.custom_field.create': 'Create custom field',
  'agent-action.title.custom_field.update': 'Update custom field',
  'agent-action.title.custom_field.delete': 'Delete custom field',
  'agent-action.title.custom_field.reorder': 'Reorder custom fields',
  'agent-action.title.dashboard_comparison.create': 'Save Dashboard comparison',
  'agent-action.title.dashboard_comparison.update':
    'Update Dashboard comparison',
  'agent-action.title.verified_share.revoke': 'Revoke verified share link',
  'agent-action.title.dashboard_comparison.delete':
    'Delete Dashboard comparison',
  'agent-action.title.session_log_tag.create': 'Create session log tag',
  'agent-action.title.session_log_tag.update': 'Update session log tag',
  'agent-action.title.session_log_tag.delete': 'Delete session log tag',
  'agent-action.title.account.create': 'Create account',
  'agent-action.title.account.update': 'Update account',
  'agent-action.title.account.rename': 'Rename account',
  'agent-action.title.account.delete': 'Delete account',
  'agent-action.title.account.add_transaction': 'Record deposit or withdrawal',
  'agent-action.title.account.delete_transaction':
    'Delete deposit or withdrawal',
  'agent-action.title.prop_challenge.advance': 'Advance challenge phase',
  'agent-action.title.prop_challenge.fail': 'Mark challenge failed',
  'agent-action.title.prop_challenge.reopen': 'Reopen challenge',
  'agent-action.title.prop_challenge.add_cost': 'Record challenge cost',
  'agent-action.title.prop_challenge.delete_cost': 'Delete challenge cost',
  'agent-action.title.prop_challenge.add_prior_payout': 'Record earlier payout',
  'agent-action.title.prop_challenge.delete_prior_payout':
    'Delete earlier payout',
  'agent-action.title.prop_challenge.set_drawdown_floor': 'Set drawdown floor',
  'agent-action.title.prop_challenge.remove_drawdown_floor':
    'Remove drawdown floor',
  'agent-action.title.prop_challenge.configure': 'Set up challenge',
  'agent-history.undo-confirm.title': "Undo the agent's change?",
  'agent-history.undo-confirm.message':
    'Journalit reverses this change. Anything edited since is left as it is.',
  'agent-approval.eyebrow': 'AI agent request',
  'agent-approval.position': '{index} of {total}',
  'agent-approval.previous': 'Previous request',
  'agent-approval.next': 'Next request',
  'agent-approval.hide': 'Hide for now',
  'agent-approval.details': 'Details',
  'agent-approval.hide-details': 'Hide details',
  'agent-approval.applying': 'Approved. Applying…',
  'agent-approval.applied': 'Approved and applied.',
  'agent-approval.partially-applied':
    "Approved, but some changes couldn't be made. The agent can see which.",
  'agent-approval.failed':
    "Approved, but the changes couldn't be made. The agent can see why.",
  'agent-approval.denied': "Denied. The agent won't make these changes.",
  'agent-approval.expired': 'That request expired. Ask the agent to try again.',
  'agent-activity.title': 'AI agent activity',
  'agent-activity.waiting': 'Waiting for you',
  'command.open-agent-activity': 'Open AI agent activity',
  'settings.mcp-access.title': 'MCP',
  'settings.mcp-access.description':
    'Let AI apps you connect to your Journalit account, such as Claude or ChatGPT, read and update this vault through MCP.',
  'settings.mcp-access.loading': 'Loading MCP access…',
  'settings.mcp-access.unavailable':
    'MCP access is unavailable right now. Reopen settings to try again.',
  'settings.mcp-access.toggle.label': 'Enable MCP access',
  'settings.mcp-access.toggle.description':
    'Make this vault available to AI apps you approve on journalit.co.',
  'settings.mcp-access.status.label': 'Status',
  'settings.mcp-access.status.off': 'Off',
  'settings.mcp-access.status.off-detail':
    "No AI app can use this vault. Turn it on to let apps like Claude and ChatGPT read and update it, and you'll see how to connect one here.",
  'settings.mcp-access.status.connecting': 'Connecting',
  'settings.mcp-access.status.connecting-detail':
    'Registering this vault with your Journalit account.',
  'settings.mcp-access.status.connected': 'Connected',
  'settings.mcp-access.status.connected-detail':
    "AI apps you've approved can use this vault.",
  'settings.mcp-access.status.failed': 'Not connected',
  'settings.mcp-access.status.lost-detail':
    "Journalit no longer recognises this vault's connection, so your AI apps can't use it. Reconnect to let them in again.",
  'settings.mcp-access.status.update-detail':
    "Your AI apps can't use this vault with this version of Journalit. Check for a Journalit update to let them in again.",
  'settings.mcp-access.failed.account-unavailable':
    "Your Journalit account can't use MCP access right now.",
  'settings.mcp-access.failed.vault-limit-reached':
    'Your plan has no MCP access left for another vault.',
  'settings.mcp-access.failed.vault-limit-move':
    'AI apps are connected to another vault, "{vault}" (last used {lastUsed}), and your plan\'s vault limit is reached.',
  'settings.mcp-access.failed.vault-limit-move-never-used':
    'AI apps are connected to another vault, "{vault}" (never used), and your plan\'s vault limit is reached.',
  'settings.mcp-access.action.move-here': 'Move AI access to this vault',
  'settings.mcp-access.move.confirm-title': 'Move AI access to this vault?',
  'settings.mcp-access.move.confirm-message':
    'AI apps connected to "{vault}" will stop working there. You\'ll need to reconnect them to this vault.',
  'settings.mcp-access.move.confirm': 'Move AI access',
  'settings.mcp-access.failed.temporarily-unavailable':
    'MCP access is temporarily unavailable. Try again in a moment.',
  'settings.mcp-access.failed.settings-unavailable':
    'Your MCP access setting could not be saved to this vault. Try again.',
  'settings.mcp-access.activity.description':
    'Approve waiting requests and review or undo recent agent changes.',
  'settings.mcp-access.activity.open': 'Open',
  'settings.mcp-access.action.retry': 'Retry',
  'settings.mcp-access.action.reconnect': 'Reconnect',
  'settings.mcp-access.action.check-updates': 'Check for updates',
  'settings.mcp-access.failed.sign-in-required':
    'Sign in to your Journalit account, then try again.',
  'settings.mcp-access.failed.vault-identity':
    'This vault could not be identified. Restart Obsidian, then try again.',
  'settings.mcp-access.failed.request-rejected':
    'This vault could not be registered. Check your account and try again.',
  'settings.mcp-access.failed.unexpected-response':
    'Journalit sent an unexpected response. Try again in a moment.',
  'settings.mcp-access.failed.rate-limited':
    'Too many attempts. Wait a moment before trying again.',
  'settings.mcp-access.failed.connection':
    'Could not reach Journalit. Check your connection, then try again.',
  'settings.mcp-access.full-access.label': 'Full access',
  'settings.mcp-access.full-access.description':
    'Let AI agents make every change without asking first. When off, deletions, merges, and large changes wait for your approval.',
  'settings.mcp-access.full-access.warning':
    'With full access, an agent can delete and change trades, accounts, reviews, and settings, and rewrite many notes, without your approval. Only turn it on for agents you trust.',
  'settings.mcp-access.usage.label': 'Monthly usage',
  'settings.mcp-access.usage.loading': 'Loading usage…',
  'settings.mcp-access.usage.unavailable': "Usage isn't available right now.",
  'settings.mcp-access.usage.limited':
    '{consumed} of {limit} AI tool calls used this month. Resets on {date}.',
  'settings.mcp-access.usage.unlimited':
    '{consumed} AI tool calls this month. Resets on {date}.',
  'settings.mcp-access.usage.reached':
    'All {limit} AI tool calls used this month. Resets on {date}.',
  'settings.mcp-access.usage.upgrade': 'Upgrade',
  'settings.mcp-access.usage.not-counted':
    "Inspection, previews, navigation, image views and docs lookups don't count.",
  'settings.mcp-access.usage.pro-offer':
    'Upgrade to Pro for more AI tool calls',
  'settings.mcp-access.connect.title': 'Connect an AI app',
  'settings.mcp-access.connect.url-label': 'MCP server URL',
  'settings.mcp-access.connect.copy': 'Copy',
  'settings.mcp-access.connect.copied': 'Copied',
  'settings.mcp-access.connect.copy-failed': "Couldn't copy",
  'settings.mcp-access.connect.copy-url': 'Copy MCP server URL',
  'settings.mcp-access.connect.copy-command': 'Copy command',
  'settings.mcp-access.connect.copy-config': 'Copy config',
  'settings.mcp-access.connect.opencode.add':
    'Add this to your OpenCode V2 config (opencode.json):',
  'settings.mcp-access.connect.opencode.protocol':
    'Use "protocol": "auto"; OpenCode defaults to an older MCP protocol.',
  'settings.mcp-access.connect.opencode.sign-in':
    'Run opencode mcp auth journalit, then sign in to Journalit in your browser.',
  'settings.mcp-access.connect.app-label': 'AI app',
  'settings.mcp-access.connect.claude.open':
    'In Claude (web or desktop), open Customize → Connectors.',
  'settings.mcp-access.connect.claude.add':
    'Choose + Add → Add custom connector and paste the MCP server URL.',
  'settings.mcp-access.connect.chatgpt.open':
    'In ChatGPT on the web, open Plugins (chatgpt.com/plugins).',
  'settings.mcp-access.connect.chatgpt.add':
    'Choose + → Add custom MCP server, paste the MCP server URL and choose OAuth.',
  'settings.mcp-access.connect.step.approve':
    'Sign in to Journalit and approve access.',
  'settings.mcp-access.connect.claude-code.run':
    'Run this command in your terminal:',
  'settings.mcp-access.connect.claude-code.sign-in':
    'In Claude Code, run /mcp and sign in to Journalit.',
  'settings.mcp-access.connect.sign-in-note':
    'Your AI app will open journalit.co so you can sign in and choose this vault.',
  'settings.mcp-access.connect.manage': 'Manage connected apps',
  'actions.options.rename-none': 'Rename {source} to {target}',
  'actions.options.merge-none': 'Merge {source} into {target}',
  'actions.custom-field.delete-unused':
    'Delete the field; no trades have a value for it',
  'actions.session-log-tag.delete-unused':
    'Remove the tag from the composer; no session logs use it',
  'actions.trade.entries.one': '{count} entry',
  'actions.trade.entries.other': '{count} entries',
  'actions.trade.exits.one': '{count} exit',
  'actions.trade.exits.other': '{count} exits',
  'agent-requests.changes.one': '{count} change',
  'agent-requests.changes.other': '{count} changes',
  'agent-requests.kind-count': '{title} ×{count}',
  'widget.rollingBiasWinRate.name': 'Rolling Win Rate by Bias',
  'widget.rollingBiasWinRate.description':
    'Rolling win rate of trades taken with and against your market bias',
  'dashboard.rolling_bias.title': 'Rolling Win Rate by Bias',
  'dashboard.rolling_bias.last_trades': 'Last {count} trades',
  'dashboard.rolling_bias.empty':
    'Needs {count} closed trades with or against your bias. Set a bias on your DRC or Weekly Review.',
  'dashboard.rolling_bias.window_filling': 'Not enough trades yet',
  'dashboard.rolling_bias.tooltip_label': '{label} · last {count} trades',
  'dashboard.rolling_bias.before_period': 'Earlier trade, before this period',
  'dashboard.rolling_bias.with_value': 'With bias: {value}',
  'dashboard.rolling_bias.against_value': 'Against bias: {value}',
  'dashboard.rolling_bias.with_bias': 'With bias',
  'dashboard.rolling_bias.against_bias': 'Against bias',
  'dashboard.rolling_bias.before_period_legend': 'Dashed: earlier trades',
  'widget.biasPnl.name': 'P&L With vs Against Bias',
  'widget.biasPnl.description':
    'Total P&L of trades taken with your bias and of trades taken against it',
  'dashboard.bias_pnl.tooltip.trades': 'Trades: {count} · Avg {average}',
  'dashboard.bias_pnl.empty':
    'No trades with a long or short bias yet. Set your bias in the Daily Bias widget of your daily review.',
  'widget.bias-check.question': 'How did your bias play out?',
  'widget.bias-check.outcome.played-out': 'Played out',
  'widget.bias-check.outcome.mixed': 'Mixed',
  'widget.bias-check.outcome.not-played-out': "Didn't",
  'widget.bias-check.row-aria': 'How the bias for {row} played out',
  'widget.bias-check.save-failed': 'Could not save your answer. Try again.',
  'templateEditor.widget.option.bias-check': 'Ask if the bias played out',
  'widget.rolling-bias-win-rate.name': 'Rolling Win Rate by Bias',
  'widget.rolling-bias-win-rate.description':
    'Rolling win rate with and against your market bias',
  'widget.rolling-bias-win-rate.empty':
    'No trades with or against your bias in this period',
  'widget.rolling-bias-win-rate.week-starts': 'Week starts',
  'widget.rolling-bias-win-rate.month-starts': 'Month starts',
  'widget.rolling-bias-win-rate.quarter-starts': 'Quarter starts',
  'widget.rolling-bias-win-rate.year-starts': 'Year starts',
  'templateEditor.widget.rolling-bias-win-rate.window': 'Window',
  'tradelog.column.marketBias': 'Bias',
  'tradelog.bias.with': 'With · {bias}',
  'tradelog.bias.against': 'Against · {bias}',
  'tradelog.bias.neutral-day': 'Neutral day',
  'tradelog.bias.neutral-week': 'Neutral week',
  'tradelog.bias.from-week': '{label} (week)',
  'tradelog.bias.tooltip.daily': 'Daily bias: {bias}',
  'tradelog.bias.tooltip.weekly': 'Weekly bias: {bias}',
  'tradelog.bias.cell.with': 'With',
  'tradelog.bias.cell.against': 'Against',
  'tradelog.bias.tooltip.with-daily': 'With the daily bias: {bias}',
  'tradelog.bias.tooltip.with-weekly': 'With the weekly bias: {bias}',
  'tradelog.bias.tooltip.against-daily': 'Against the daily bias: {bias}',
  'tradelog.bias.tooltip.against-weekly': 'Against the weekly bias: {bias}',
  'tradelog.bias.filter.with': 'With bias',
  'tradelog.bias.filter.against': 'Against bias',
  'tradelog.bias.filter.neutral': 'Neutral bias',
  'tradelog.bias.filter.none': 'No bias',
  'filter.menu.market-bias': 'Bias',
  'form.trade-type.planned': 'Planned Trade',
  'form.trade-type.planned-desc':
    'A trade you plan to take. No exits or P&L, and kept out of your stats',
  'planned-trade.badge': 'Plan',
  'planned-trade.form.section': 'Plan details',
  'planned-trade.form.planned-on': 'Planned on',
  'planned-trade.form.entry': 'Planned entry',
  'planned-trade.form.entry-placeholder': 'Entry price',
  'planned-trade.form.size': 'Planned size',
  'planned-trade.form.size-placeholder': 'Optional',
  'planned-trade.form.trigger-placeholder':
    'What has to happen to take this trade?',
  'planned-trade.trigger': 'Trigger',
  'planned-trade.metric.entry': 'Entry',
  'planned-trade.metric.size': 'Size {size}',
  'planned-trade.metric.stop': 'Stop',
  'planned-trade.metric.targets': 'Targets',
  'planned-trade.metric.r': 'Planned R',
  'planned-trade.metric.r-subtitle': 'to the targets',
  'planned-trade.metric.reward': 'Reward',
  'planned-trade.metric.risking': 'risking {amount}',
  'planned-trade.no-outcome': 'No outcome yet',
  'planned-trade.reopen': 'Reopen',
  'planned-trade.pick-in-trade-log': 'Pick trade in Trade Log',
  'planned-trade.unlink-trade': 'Unlink {trade}',
  'planned-trade.pick.banner':
    'Pick the trade for {plan}. Select its row to link it.',
  'planned-trade.pick.back': 'Back to plan',
  'planned-trade.pick.back-to-review': 'Back to review',
  'planned-trade.pick.empty': 'No matching trade yet',
  'planned-trade.pick.empty-hint':
    "Only unlinked trades with this plan's ticker and side since its date are shown. Add the trade below and it is linked to this plan.",
  'planned-trade.pick.add-trade': 'Add trade',
  'planned-trade.pick.show-all-unlinked': 'Show all unlinked trades',
  'planned-trade.pick.link-failed': "Couldn't link the trade.",
  'planned-trade.pick.plan-missing':
    'The plan was deleted, so the trade was not linked.',
  'planned-trade.pick.empty-all-hint':
    'You have no unlinked trades. Add the trade below and it is linked to this plan.',
  'planned-trade.pick.already-linked':
    '{trade} is already linked to another plan. Open that plan and remove the link on its plan bar first.',
  'planned-trade.notice.linked': 'Linked {trade} to the plan',
  'planned-trade.linked.missed': 'Missed trade',
  'planned-trade.status.open': 'Open',
  'planned-trade.status.taken': 'Taken',
  'planned-trade.status.missed': 'Missed',
  'planned-trade.status.not-triggered': "Didn't trigger",
  'planned-trade.status.cancelled': 'Cancelled',
  'planned-trade.status.not-triggered-short': 'No trigger',
  'tradelog.planned-pnl': 'Planned reward',
  'planned-trade.notice.created': 'Plan created',
  'planned-trade.notice.updated': 'Plan updated',
  'planned-trade.notice.updated-unlinked':
    'Plan updated, but {count} linked trade(s) still link to its old note. Relink them from the trade.',
  'planned-trade.notice.outcome-failed': "Couldn't set the outcome.",
  'planned-trade.validation.date-required':
    'Choose the day this plan was written',
  'planned-trade.validation.size-needed':
    'Enter a planned size to close stops or targets by size',
  'planned-trade.validation.stop-below-entry':
    'Put the stop below the planned entry for a long',
  'planned-trade.validation.stop-above-entry':
    'Put the stop above the planned entry for a short',
  'planned-trade.validation.target-above-entry':
    'Put the target above the planned entry for a long',
  'planned-trade.validation.target-below-entry':
    'Put the target below the planned entry for a short',
  'planned-trade.button.add': 'Add Plan',
  'planned-trade.button.update': 'Update Plan',
  'tradelog.type.planned': 'Planned',
  'filter.plan.linked': 'Linked to a plan',
  'filter.menu.plan-outcome': 'Plan outcome',
  'planned-trade.plan': 'Plan',
  'planned-trade.plan-field-desc':
    'Link a trade to the planned trade it carries out.',
  'planned-trade.no-plan': 'No plan',
  'planned-trade.deleted-plan-option': '{name} (deleted)',
  'planned-trade.notice.link-failed': "Saved, but couldn't link the plan.",
  'planned-trade.vs.title': 'Plan vs execution',
  'planned-trade.vs.desc': 'A linked plan beside what the trade did.',
  'planned-trade.vs.actual': 'Actual',
  'planned-trade.vs.difference': 'Difference',
  'planned-trade.vs.plan-charts': 'Plan charts · {count}',
  'planned-trade.vs.plan-chart-alt': 'Plan chart {n}',
  'planned-trade.vs.charts': 'Charts',
  'planned-trade.vs.more-charts': 'Show {count} more plan charts',
  'planned-trade.vs.plan-deleted':
    'The linked plan was deleted, so its charts and the plan comparison no longer show here.',
  'planned-trade.vs.remove-link': 'Remove link',
  'planned-trade.notice.unlink-failed': "Couldn't remove the plan link.",
  'planned-trade.vs.as-planned': 'As planned',
  'planned-trade.vs.different': 'Different',
  'planned-trade.vs.target': 'Target',
  'planned-trade.vs.target-n': 'Target {n}',
  'planned-trade.vs.size': 'Size',
  'planned-trade.vs.result': 'Result',
  'planned-trade.vs.above-plan': '{amount} above plan',
  'planned-trade.vs.below-plan': '{amount} below plan',
  'agent-action.title.trade.create_plan': 'Create planned trade',
  'agent-action.title.trade.set_plan_outcome': 'Set planned trade outcome',
  'agent-action.title.trade.update-plan': 'Update planned trade',
  'agent-action.title.trade.delete-plan': 'Delete planned trade',
  'actions.trade.create-plan': 'Plan {direction} {instrument} for {date}',
  'actions.trade.plan-outcome': 'Outcome: {outcome}',
  'actions.trade.delete-plan': 'Move the plan note to the trash',
  'actions.trade.set.plan_date': 'Plan date: {value}',
  'actions.trade.set.trigger': 'Trigger: {value}',
  'actions.trade.set.planned_entry': 'Planned entry: {value}',
  'actions.trade.set.planned_size': 'Planned size: {value}',
  'actions.trade.set.plan_trade_id': 'Plan: {value}',
  'agent.notice.unreadable-trade-note-at':
    'Journalit AI tools skip the trade note "{note}": its properties are not valid YAML at line {line} ({field}). Fix that line to include the trade again. Or ask your AI agent to repair it.',
  'agent.notice.unreadable-trade-note':
    'Journalit AI tools skip the trade note "{note}": its properties are not valid YAML. Fix them to include the trade again. Or ask your AI agent to repair it.',
  'agent.notice.duplicate-trade-property':
    'Journalit AI tools skip the trade note "{note}": its property "{field}" appears more than once (line {line}). Keep the last value to repair it, or remove the extra line yourself.',
  'agent.notice.trade-note-problems.title.one':
    "{count} trade note can't be read",
  'agent.notice.trade-note-problems.title.few':
    "{count} trade notes can't be read",
  'agent.notice.trade-note-problems.title.many':
    "{count} trade notes can't be read",
  'agent.notice.trade-note-problems.title.other':
    "{count} trade notes can't be read",
  'agent.notice.trade-note-problems.duplicate': '{field} listed more than once',
  'agent.notice.trade-note-problems.unreadable': "Properties can't be read",
  'agent.notice.trade-note-problems.unreadable-at':
    'Invalid property on line {line}',
  'agent.notice.trade-note-problems.fix': 'Fix',
  'agent.notice.trade-note-problems.fix-all': 'Fix all',
  'agent.notice.trade-note-problems.open': 'Open',
  'agent.notice.trade-note-problems.fix-aria':
    'Fix "{note}" by keeping the last value',
  'agent.notice.trade-note-problems.open-aria': 'Open "{note}"',
  'agent.notice.trade-note-problems.fix-failed': "Couldn't fix, open the note",
  'filter.modal.review-status.skipped': 'Review skipped',
  'tradelog.batch.skip-review.label': 'Skip review',
  'tradelog.batch.skip-review.aria': 'Skip review for the selected trades',
  'tradelog.batch.skipping-review': 'Skipping...',
  'tradelog.batch.mark-unreviewed.label': 'Mark unreviewed',
  'tradelog.batch.mark-unreviewed.aria':
    'Mark the selected skipped trades unreviewed',
  'tradelog.batch.skip-review-confirm.title.one':
    'Skip review for {count} trade?',
  'tradelog.batch.skip-review-confirm.title.few':
    'Skip review for {count} trades?',
  'tradelog.batch.skip-review-confirm.title.many':
    'Skip review for {count} trades?',
  'tradelog.batch.skip-review-confirm.title.other':
    'Skip review for {count} trades?',
  'tradelog.batch.skip-review-confirm.message':
    'They leave the unreviewed list and review counts. They stay in the Trade Log, stats and dashboards.',
  'notice.undo': 'Undo',
  'notice.skip-review.one': 'Skipped review for {count} trade.',
  'notice.skip-review.few': 'Skipped review for {count} trades.',
  'notice.skip-review.many': 'Skipped review for {count} trades.',
  'notice.skip-review.other': 'Skipped review for {count} trades.',
  'notice.mark-unreviewed.one': '{count} trade marked unreviewed.',
  'notice.mark-unreviewed.few': '{count} trades marked unreviewed.',
  'notice.mark-unreviewed.many': '{count} trades marked unreviewed.',
  'notice.mark-unreviewed.other': '{count} trades marked unreviewed.',
  'notice.error.skip-review': "Couldn't skip the review.",
  'notice.error.mark-unreviewed': "Couldn't mark the trades as unreviewed.",
  'actions.trade.review-skipped.skip': 'Skip review',
  'actions.trade.review-skipped.unskip': 'Mark unreviewed (no longer skipped)',
  'plan-feature.unlimited-trades-accounts': 'Unlimited trades & accounts',
  'plan-feature.analytics': 'Analytics dashboard',
  'plan-feature.manual-entry': 'Manual trade entry',
  'plan-feature.mcp-free': '100 MCP tool calls / month',
  'plan-feature.trade-sync': 'Automatic Trade Sync for supported brokers',
  'plan-feature.trade-import': 'Trade Import for broker exports and statements',
  'plan-feature.economic-calendar':
    'Economic Calendar with weekly event imports',
  'plan-feature.multi-account-sync': 'Multi-account sync support',
  'plan-feature.priority-support': 'Priority support',
  'plan-feature.mcp-pro': '1,000 MCP tool calls / month',
  'plan-feature.ai-csv-mapping': 'AI CSV Mapping',
  'plan-feature.verified-pnl': 'Verified P&L badge and share links',
};

export type TranslationKey = keyof typeof en;
export type Lang = typeof en;
export default en;
