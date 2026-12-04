

import type { Lang } from './en';

const hi: Lang = {
  'share.download': 'छवि डाउनलोड करें',
  'share.download-failed': 'छवि डाउनलोड नहीं हो सकी',
  'share.saved-to-vault': 'छवि वॉल्ट में सहेजी गई: {filename}',
  'tradelog.export.button': 'निर्यात करें',
  'tradelog.export.title': 'ट्रेड निर्यात करें',
  'tradelog.export.format': 'प्रारूप',
  'tradelog.export.scope': '{count} मेल खाते ट्रेड · {columns} दिखाई देने वाले कॉलम',
  'tradelog.export.raw':
    'गोपनीयता मोड में भी मान छिपे नहीं होते। P&L रकम है, R नहीं; चित्रों के केवल पथ शामिल हैं।',
  'tradelog.export.mobile': 'मोबाइल पर फ़ाइल वॉल्ट के मूल फ़ोल्डर में सहेजी जाती है।',
  'tradelog.export.saved': 'निर्यात वॉल्ट में सहेजा गया: {filename}',
  'tradelog.export.failed': 'ट्रेड निर्यात नहीं हो सके।',
  'tradelog.export.empty':
    'निर्यात के लिए कोई मेल खाते ट्रेड या दिखाई देने वाले डेटा कॉलम नहीं हैं।',
  'tradelog.export.guide':
    'अपने दिखाई देने वाले कॉलम और उनके क्रम में सभी मेल खाते ट्रेड CSV, JSON या Markdown में सहेजने के लिए निर्यात करें का उपयोग करें। गोपनीयता मोड में भी फ़ाइलों में डेटा छिपा नहीं होता।',
  'expectancy-gap.benchmark-help':
    'मॉडल/बैकटेस्ट औसत। फ़िल्टरों में साझा; खाली करने पर हटता है।',
  'expectancy-gap.formula': 'अंतर = वास्तविक − अपेक्षित',
  'expectancy-gap.realized-help':
    'वास्तविक = उपयोग योग्य जोखिम डेटा वाले बंद ट्रेडों का औसत शुद्ध R.',
  'expectancy-gap.interpretation':
    'नकारात्मक = मॉडल से नीचे; सकारात्मक = ऊपर। यह कारण नहीं बताता।',
  'trade-import.recovery.bybit-header.columns':
    'आवश्यक कॉलम अनुपस्थित हैं: {columns}।',
  'trade-import.recovery.bybit-header.title': 'Bybit का हेडर या निर्यात जाँचें',
  'trade-import.recovery.bybit-header.message':
    'चुना हुआ हेडर Bybit के ट्रेड इतिहास से मेल नहीं खाता। हेडर पंक्ति जाँचें या केवल ऑर्डर कीमतों के बजाय निष्पादित कीमतों और मात्राओं वाले ट्रेड निर्यात करें। दूसरे प्रारूप की मैपिंग के लिए स्पष्ट रूप से {manualSource} चुनें।',
  'update.installed.title': 'नया क्या है',
  'settings.general.announcements': 'घोषणाएँ दिखाएँ',
  'settings.general.announcements-desc':
    'Journalit की कभी-कभार की खबरें, जैसे सेल और नई सुविधाएँ, एक छोटे कार्ड में। बंद होने पर Journalit कोई घोषणा डाउनलोड नहीं करता।',
  'announcements.card.aria-label': 'Journalit घोषणा',
  'announcements.card.hide': 'यह घोषणा छिपाएँ',
  'settings.general.available-update-notifications': 'अपडेट अनुस्मारक दिखाएँ',
  'settings.general.available-update-notifications-desc':
    'रोज़ नए संस्करण जाँचें और अपडेट अनुस्मारक दिखाएँ। बंद करने पर केवल अपडेट के बाद नई सुविधाएँ दिखाई देंगी।',
  'account.edit.field.unscoped-live-balance-desc':
    'पहले किए गए बैलेंस सुधार का चरण निर्धारित नहीं हो सका। सुधार सुरक्षित है; सक्रिय चरण का मिलान करने के लिए ब्रोकर का वर्तमान बैलेंस दर्ज करें।',
  'account.edit.error.inactive-phase':
    'लाइव बैलेंस केवल सक्रिय चरण में बदला जा सकता है।',
  'account.edit.error.phase-changed':
    'संपादन के दौरान खाते का विवरण बदल गया। सहेजने से पहले खाता संपादक फिर से खोलें।',
  'account.profiles.profitable-days-conflict':
    'इन शर्तों को लागू करने से पहले अपनी वर्तमान पेआउट पॉलिसी रखें या लाभदायक दिनों की आवश्यकता बदलें।',
  'account.prop-challenge.position-limits-not-monitored':
    'Journalit पोज़ीशन सीमा या कॉन्ट्रैक्ट स्केलिंग नियमों की निगरानी नहीं करता। अपनी फर्म के नियम और ट्रेडिंग प्लेटफ़ॉर्म देखें।',
  'account.prop-challenge.rule.profit-basis.cumulative':
    'संचयी ट्रेड लाभ (पेआउट कम नहीं करते)',
  'account.prop-challenge.rule.profit-basis': 'स्केलिंग के लिए लाभ का आधार',
  'account.prop-challenge.rule.manual_review': 'फ़र्म की समीक्षा / असमर्थित शर्तें',
  'account.prop-challenge.summary.rule.manual_review': 'फ़र्म की समीक्षा',
  'account.prop-challenge.ledger.state.needs-review': 'फ़र्म की समीक्षा आवश्यक',
  'account.prop-challenge.payout.estimated-net': 'ट्रेडर की अनुमानित शुद्ध राशि',
  'account.prop-challenge.payout.gross-withdrawals': 'खाते से सकल निकासी',
  'account.prop-challenge.payout.lifetime-gross':
    'चरण का वर्तमान लाभ + चरण की सभी पिछली सकल निकासियाँ (केवल भुगतान चक्र नहीं)',
  'account.prop-challenge.payout.unresolved-cap': 'फ़र्म से सीमा की पुष्टि करें',
  'account.prop-challenge.payout.marginal-split': 'लाभ के हिस्से के अनुसार विभाजन',
  'account.prop-challenge.payout-rules.profit-split.above':
    'सीमा से ऊपर ट्रेडर का हिस्सा (%)',
  'account.prop-challenge.payout.not-calculated': 'गणना उपलब्ध नहीं',
  'account.prop-challenge.payout.manual-only':
    'इन शर्तों के लिए निकासी की गणना उपलब्ध नहीं है। आप वास्तविक निकासी दर्ज कर सकते हैं।',
  'account.prop-challenge.payout.raise-floor':
    'नीचे की सीमा को शुरुआती शेष तक बढ़ाएँ',
  'account.prop-challenge.rule.comparison': 'तुलना',
  'templateEditor.widget.session-log.hide-empty-outside':
    'सत्र के बाहर का लॉग खाली होने पर छिपाएँ',
  'templateEditor.widget.key-levels.inherited': 'साप्ताहिक और मासिक स्तर',
  'templateEditor.widget.key-levels.inherited-show': 'दिखाएं',
  'templateEditor.widget.key-levels.inherited-hide': 'छिपाएं',
  'widget.mfeScatter.name': 'MFE बनाम प्राप्त लाभ/हानि',
  'widget.mfeScatter.description': 'हर ट्रेड का अधिकतम खुला लाभ बनाम अंतिम P&L',
  'widget.excursionScatter.y': 'प्राप्त लाभ/हानि ({unit})',
  'widget.excursionScatter.winners': 'लाभ वाले',
  'widget.excursionScatter.losers': 'हानि वाले',
  'widget.excursionScatter.breakeven': 'ब्रेकईवन',
  'widget.mfeScatter.empty': 'इस इकाई में उपयोगी MFE वाले कोई बंद ट्रेड नहीं हैं।',
  'widget.maeScatter.name': 'MAE बनाम प्राप्त लाभ/हानि',
  'widget.maeScatter.description': 'हर ट्रेड का अधिकतम खुला नुकसान बनाम अंतिम P&L',
  'widget.maeScatter.empty': 'इस इकाई में उपयोगी MAE वाले कोई बंद ट्रेड नहीं हैं।',
  'widget.mfeBars.name': 'MFE जो छूट गया',
  'widget.mfeBars.description':
    'हर ट्रेड के सबसे अच्छे खुले लाभ का कितना हिस्सा रखा गया',
  'widget.mfeBars.empty': 'अभी MFE वाले पर्याप्त ट्रेड नहीं हैं',
  'widget.idealExitBars.name': 'आइडियल एग्जिट जो छूट गया',
  'widget.idealExitBars.description':
    'हर ट्रेड के आइडियल एग्जिट का कितना हिस्सा रखा गया',
  'widget.idealExitBars.empty': 'अभी आइडियल एग्जिट वाले पर्याप्त ट्रेड नहीं हैं',
  'widget.leftOnTable.realized': 'प्राप्त',
  'widget.leftOnTable.left': 'छूट गया',
  'widget.leftOnTable.reference.mfe': 'MFE {amount}',
  'widget.leftOnTable.reference.ideal': 'आइडियल एग्जिट {amount}',
  'widget.leftOnTable.loss.mfe': 'लाभ में था, हानि पर बंद हुआ',
  'widget.leftOnTable.loss.ideal': 'आइडियल एग्जिट लाभ वाला था, हानि पर बंद हुआ',
  'widget.leftOnTable.beat': '{amount} से आगे',
  'widget.leftOnTable.kept': '{percent} रखा, {amount} छूटा',
  'widget.setupExitBars.name': 'सेटअप के अनुसार छूटा हुआ',
  'widget.setupExitBars.description':
    'हर सेटअप में कितना छूटा, और आप कितनी बार जल्दी बाहर निकले।',
  'widget.setupExitBars.empty': 'सेटअप और MFE वाले {count} ट्रेड चाहिए',
  'widget.setupExits.left': 'छूट गया {amount}',
  'widget.setupExits.mfe': 'MFE',
  'widget.setupExits.ideal': 'आदर्श एग्ज़िट',
  'widget.setupExits.shown': '{total} में से {shown} सेटअप',
  'widget.setupExits.trades': 'ट्रेड: {count}',
  'widget.setupExits.ideal-coverage': '{total} में से {count} ट्रेड में आदर्श एग्ज़िट',
  'widget.setupExits.early': 'जल्दी एग्ज़िट {percent} ({total} में से {early})',
  'widget.setupExits.no-ideal': 'आदर्श एग्ज़िट डेटा नहीं',
  'widget.setupExits.no-mfe': 'MFE डेटा नहीं',
  'widget.setupExits.kept': 'MFE का {percent} मिला',

  'trade-sync.tradovate.status.setup-required': 'अकाउंट सेटअप आवश्यक है',
  'trade-sync.tradovate.status.connecting': 'कनेक्ट हो रहा है',
  'trade-sync.tradovate.status.paused': 'पॉज़्ड',
  'trade-sync.tradovate.status.reauthorization-required': 'पुन:प्राधिकरण आवश्यक है',
  'trade-sync.tradovate.status.deleting': 'क्लाउड डेटा हटाया जा रहा है',
  'trade-sync.tradovate.status.error': 'कनेक्शन त्रुटि',

  'trade-sync.tradovate.sync-complete-connection': '{connection} सिंक पूरा हुआ।',
  'trade-sync.tradovate.sync-partial-connection':
    '{connection} सिंक समस्याओं के साथ पूरा हुआ।',
  'trade-sync.tradovate.sync-all': 'सभी सिंक करें',
  'trade-sync.tradovate.sync-all-complete':
    '{total} Tradovate कनेक्शनों में से {succeeded} सिंक हुए।',
  'trade-sync.tradovate.sync-all-partial':
    '{total} Tradovate कनेक्शनों में से {succeeded} सिंक हुए। समस्या वाले कनेक्शन रिव्यू करें।',
  'trade-sync.tradovate.sync-all-provider-partial':
    '{total} Tradovate कनेक्शनों में से {succeeded} सिंक हुए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-sync.tradovate.connect-another': 'दूसरा Tradovate अकाउंट कनेक्ट करें',
  'trade-sync.tradovate.no-connections':
    'कॉन्फ़िगर करने के लिए Tradovate अकाउंट को Journalit.co पर कनेक्ट करें और इसे यहाँ सिंक करें।',
  'trade-sync.tradovate.claimed-by-connection':
    '{connection} के माध्यम से सिंक सक्षम है। इस अकाउंट को स्विच करने से पहले इसे वहाँ अक्षम करें।',
  'trade-sync.tradovate.claim-conflict':
    'एक अन्य Tradovate कनेक्शन ने इस अकाउंट का दावा किया। फिर से कोशिश करने से पहले ताज़ा कनेक्शन कार्ड रिव्यू करें।',
  'trade-sync.tradovate.reconciliation-issues': '{count} समाधान मुद्दे',
  'trade-sync.tradovate.website-connection-description':
    'Tradovate को Journalit.co पर सुरक्षित रूप से कनेक्ट या पुनः अधिकृत करें, फिर अकाउंट्स चुनने और अपना वॉल्ट सिंक करने के लिए यहाँ वापस आएँ।',
  'trade-sync.tradovate.paused-website-description':
    'यह Tradovate कनेक्शन पॉज़ है। इसकी समीक्षा करने या इसे फिर से शुरू करने के लिए Journalit.co पर इसे प्रबंधित करें।',
  'trade-sync.tradovate.plugin-sync-description':
    'एक सिंक आपकी नवीनतम Tradovate गतिविधि प्राप्त करता है और परिणामी ट्रेड्स को इस वॉल्ट में लिखता है।',
  'trade-sync.tradovate.connect': 'कनेक्ट',
  'trade-sync.tradovate.manage-connection': 'कनेक्शन प्रबंधित करें',
  'trade-sync.tradovate.setup-guide': 'सेटअप गाइड',
  'trade-sync.tradovate.setup-and-sync': 'सेटअप और सिंक समाप्त करें',
  'trade-sync.tradovate.sync-to-vault': 'सिंक',
  'trade-sync.tradovate.discovery-description':
    'Journalit को आपके Tradovate कनेक्शन के माध्यम से उपलब्ध डेमो और लाइव अकाउंट की खोज करने की आवश्यकता है।',
  'trade-sync.tradovate.discover-accounts': 'Tradovate अकाउंट्स खोजें',
  'trade-sync.tradovate.discovering': 'अकाउंट्स की खोज…',
  'trade-sync.tradovate.discovery-failed':
    'Tradovate अकाउंट की खोज विफल रही। पुनः प्रयास करें या Journalit.co पर कनेक्शन प्रबंधित करें।',
  'trade-sync.tradovate.sync-account': 'सिंक में शामिल करें',
  'trade-sync.tradovate.history-label': 'प्रारंभिक इतिहास',
  'trade-sync.tradovate.history-all': 'सभी उपलब्ध इतिहास',
  'trade-sync.tradovate.history-recent': 'हाल के 90 दिन',
  'trade-sync.tradovate.history-custom': 'एक विशिष्ट तिथि से',
  'trade-sync.tradovate.history-new': 'केवल नए ट्रेड्स',
  'trade-sync.tradovate.start-date': 'आरंभ करने की तिथि',

  'trade-sync.tradovate.mapping-required':
    'प्रत्येक सक्षम Tradovate अकाउंट के लिए एक स्थानीय वॉल्ट अकाउंट चुनें।',
  'trade-sync.tradovate.custom-date-required':
    'प्रत्येक कस्टम इतिहास चयन के लिए एक प्रारंभ तिथि चुनें।',
  'trade-sync.tradovate.recovery-title': 'गुम ट्रेड नोट्स को पुनर्स्थापित करें',
  'trade-sync.tradovate.recovery-count': 'पुनर्स्थापित करने के लिए {count} ट्रेड नोट',
  'trade-sync.tradovate.recovery-select-account':
    'ट्रेड नोट्स को पुनर्स्थापित करने से पहले एक स्थानीय अकाउंट चुनें।',
  'trade-sync.tradovate.recovery-confirm':
    '{count} ट्रेड नोट को {account} में पुनर्स्थापित करें?',

  'trade-sync.ctrader.status.setup-required': 'अकाउंट सेटअप आवश्यक है',
  'trade-sync.ctrader.status.connecting': 'कनेक्ट हो रहा है',
  'trade-sync.ctrader.status.paused': 'पॉज़्ड',
  'trade-sync.ctrader.status.reauthorization-required': 'पुन:प्राधिकरण आवश्यक है',
  'trade-sync.ctrader.status.deleting': 'क्लाउड डेटा हटाया जा रहा है',
  'trade-sync.ctrader.status.error': 'कनेक्शन त्रुटि',
  'trade-sync.ctrader.sync-complete-connection': '{connection} सिंक पूरा हुआ।',
  'trade-sync.ctrader.sync-partial-connection':
    '{connection} सिंक समस्याओं के साथ पूरा हुआ।',
  'trade-sync.ctrader.sync-all': 'सभी सिंक करें',
  'trade-sync.ctrader.sync-all-complete':
    '{total} cTrader कनेक्शनों में से {succeeded} सिंक हुए।',
  'trade-sync.ctrader.sync-all-partial':
    '{total} cTrader कनेक्शनों में से {succeeded} सिंक हुए। समस्या वाले कनेक्शन रिव्यू करें।',
  'trade-sync.ctrader.sync-all-provider-partial':
    '{total} cTrader कनेक्शनों में से {succeeded} सिंक हुए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-sync.ctrader.connect-another': 'दूसरा cTrader अकाउंट कनेक्ट करें',
  'trade-sync.ctrader.no-connections':
    'कॉन्फ़िगर करने के लिए cTrader अकाउंट को Journalit.co पर कनेक्ट करें और इसे यहाँ सिंक करें।',
  'trade-sync.ctrader.claimed-by-connection':
    '{connection} के माध्यम से सिंक सक्षम है। इस अकाउंट को स्विच करने से पहले इसे वहाँ अक्षम करें।',
  'trade-sync.ctrader.claim-conflict':
    'एक अन्य cTrader कनेक्शन ने इस अकाउंट का दावा किया। फिर से कोशिश करने से पहले ताज़ा कनेक्शन कार्ड रिव्यू करें।',
  'trade-sync.ctrader.reconciliation-issues': '{count} समाधान मुद्दे',
  'trade-sync.ctrader.website-connection-description':
    'cTrader को Journalit.co पर सुरक्षित रूप से कनेक्ट या पुनः अधिकृत करें, फिर अकाउंट्स चुनने और अपना वॉल्ट सिंक करने के लिए यहाँ वापस आएँ।',
  'trade-sync.ctrader.plugin-sync-description':
    'एक सिंक आपकी नवीनतम cTrader गतिविधि प्राप्त करता है और परिणामी ट्रेड्स को इस वॉल्ट में लिखता है।',
  'trade-sync.ctrader.connect': 'कनेक्ट',
  'trade-sync.ctrader.manage-connection': 'कनेक्शन प्रबंधित करें',
  'trade-sync.ctrader.setup-guide': 'सेटअप गाइड',
  'trade-sync.ctrader.setup-and-sync': 'सेटअप और सिंक समाप्त करें',
  'trade-sync.ctrader.sync-to-vault': 'सिंक',
  'trade-sync.ctrader.discovery-description':
    'Journalit को आपके cTrader कनेक्शन के माध्यम से उपलब्ध डेमो और लाइव अकाउंट की खोज करने की आवश्यकता है।',
  'trade-sync.ctrader.discover-accounts': 'cTrader अकाउंट्स खोजें',
  'trade-sync.ctrader.discovering': 'अकाउंट्स की खोज…',
  'trade-sync.ctrader.discovery-failed':
    'cTrader अकाउंट की खोज विफल रही। पुनः प्रयास करें या Journalit.co पर कनेक्शन प्रबंधित करें।',
  'trade-sync.ctrader.sync-account': 'सिंक में शामिल करें',
  'trade-sync.ctrader.history-label': 'प्रारंभिक इतिहास',
  'trade-sync.ctrader.history-all': 'सभी उपलब्ध इतिहास',
  'trade-sync.ctrader.history-recent': 'हाल के 90 दिन',
  'trade-sync.ctrader.history-custom': 'एक विशिष्ट तिथि से',
  'trade-sync.ctrader.history-new': 'केवल नए ट्रेड्स',
  'trade-sync.ctrader.start-date': 'आरंभ करने की तिथि',
  'trade-sync.ctrader.mapping-required':
    'प्रत्येक सक्षम cTrader अकाउंट के लिए एक स्थानीय वॉल्ट अकाउंट चुनें।',
  'trade-sync.ctrader.custom-date-required':
    'प्रत्येक कस्टम इतिहास चयन के लिए एक प्रारंभ तिथि चुनें।',
  'trade-sync.ctrader.recovery-title': 'गुम ट्रेड नोट्स को पुनर्स्थापित करें',
  'trade-sync.ctrader.recovery-count': 'पुनर्स्थापित करने के लिए {count} ट्रेड नोट',
  'trade-sync.ctrader.recovery-select-account':
    'ट्रेड नोट्स को पुनर्स्थापित करने से पहले एक स्थानीय अकाउंट चुनें।',
  'trade-sync.ctrader.recovery-confirm':
    '{count} ट्रेड नोट को {account} में पुनर्स्थापित करें?',
  'trade-sync.oauth.remap.title': 'अकाउंट बदलें',
  'trade-sync.oauth.remap.message':
    'क्या मौजूदा नोट्स के लिए भी {newAccount} का उपयोग करें? नहीं तो केवल आगे के ब्रोकर अपडेट इसका उपयोग करेंगे।',
  'trade-sync.oauth.remap.update-notes': 'नोट्स अपडेट करें',
  'trade-sync.oauth.remap.future-only': 'केवल आगे के अपडेट',
  'trade-sync.oauth.remap.unavailable':
    'अकाउंट दोबारा जोड़ना उपलब्ध नहीं है। Journalit सर्वर अपडेट करें और फिर से प्रयास करें।',
  'trade-sync.oauth.remap.restore-in-progress':
    'रिस्टोर पूरा होने तक प्रतीक्षा करें, फिर से प्रयास करें।',
  'trade-sync.oauth.remap.operation-conflict':
    'यह रीमैप अनुरोध पिछले प्रयास से टकरा गया। फिर से प्रयास करें।',
  'trade-sync.oauth.remap.account-busy':
    'यह अकाउंट अभी सिंक हो रहा है। थोड़ी देर में फिर से प्रयास करें।',
  'trade-sync.oauth.remap.account-unavailable':
    'यह अकाउंट अब उपलब्ध नहीं है। रीफ़्रेश करें और फिर से प्रयास करें।',
  'trade-sync.oauth.remap.preserved-conflicts':
    '{count} मौजूदा टकराव बिना बदले छोड़े गए।',
  'trade-sync.oauth.remap.notes-pending':
    '{count} मौजूदा नोट अपडेट अभी बाकी हैं। फिर से प्रयास करने के लिए दोबारा सिंक करें।',
  'trade-sync.source.ctrader': 'cTrader',
  'trade-sync.source.hyperliquid': 'Hyperliquid',
  'trade-sync.source.hyperliquid.description':
    'Hyperliquid USDC परपेचुअल्स के लिए केवल-देखने वाला सिंक, जिसे Journalit.co पर सेट किया जाता है और इस वॉल्ट में लिखा जाता है।',
  'onboarding.broker.option.hyperliquid-sync.label':
    'Hyperliquid (USDC परपेचुअल्स)',
  'trade-sync.hyperliquid.recovery-title': 'गुम ट्रेड नोट्स को पुनर्स्थापित करें',
  'trade-sync.hyperliquid.recovery-count':
    'पुनर्स्थापित करने के लिए {count} ट्रेड नोट',
  'trade-sync.hyperliquid.recovery-select-account':
    'ट्रेड नोट्स को पुनर्स्थापित करने से पहले एक स्थानीय अकाउंट चुनें।',
  'trade-sync.hyperliquid.recovery-confirm':
    '{count} ट्रेड नोट को {account} में पुनर्स्थापित करें?',
  'trade-sync.hyperliquid.scope-description':
    'सिंक केवल USDC में सेटल होने वाले परपेचुअल्स को कवर करता है, और Hyperliquid अपने API से जो इतिहास देता है वह अधूरा हो सकता है। CSV इम्पोर्ट उपलब्ध रहता है, लेकिन CSV और सिंक किए गए ओवरलैप होने वाले ट्रेड अपने-आप डुप्लिकेट-मुक्त नहीं किए जाते।',
  'trade-sync.hyperliquid.description':
    'केवल देखने के लिए: Journalit.co पर वॉलेट पता जोड़ें और अकाउंट व इतिहास चुनें। यहाँ आप हर अकाउंट को एक Journalit अकाउंट से जोड़ते हैं और ट्रेड इस वॉल्ट में सिंक करते हैं।',
  'trade-sync.hyperliquid.manage-on-website': 'Journalit.co पर प्रबंधित करें',
  'trade-sync.hyperliquid.connect-on-website': 'Journalit.co पर कनेक्ट करें',
  'trade-sync.hyperliquid.manage-connection': 'वेबसाइट पर प्रबंधित करें',
  'trade-sync.hyperliquid.pending-acks':
    '{count} वॉल्ट अपडेट पुष्टि की प्रतीक्षा में हैं।',
  'trade-sync.hyperliquid.disabled': 'Hyperliquid सिंक अभी उपलब्ध नहीं है।',
  'trade-sync.hyperliquid.status-failed': 'Hyperliquid स्थिति लोड नहीं हो सकी।',
  'trade-sync.hyperliquid.no-connections':
    'अभी कोई Hyperliquid कनेक्शन नहीं है। Journalit.co पर वॉलेट पता जोड़ें, फिर यहाँ लौटें।',
  'trade-sync.hyperliquid.never': 'कभी नहीं',
  'trade-sync.hyperliquid.last-sync': 'पिछला सिंक',
  'trade-sync.hyperliquid.reconciliation-issues': '{count} मिलान समस्याएँ',
  'trade-sync.hyperliquid.status.pending': 'अकाउंट खोजे जा रहे हैं',
  'trade-sync.hyperliquid.status.setup-required': 'सेटअप आवश्यक',
  'trade-sync.hyperliquid.status.paused': 'पॉज़्ड',
  'trade-sync.hyperliquid.status.attention': 'ध्यान देने की ज़रूरत',
  'trade-sync.hyperliquid.status.error': 'कनेक्शन त्रुटि',
  'trade-sync.hyperliquid.status.deleting': 'क्लाउड डेटा हटाया जा रहा है',
  'trade-sync.hyperliquid.notice.setup-required':
    'Journalit.co पर चुनें कि कौन-से अकाउंट और कितना इतिहास सिंक करना है।',
  'trade-sync.hyperliquid.notice.paused':
    'सिंक पॉज़ है। मौजूदा नोट्स रखे जाते हैं। इसे Journalit.co पर फिर से शुरू करें।',
  'trade-sync.hyperliquid.notice.attention':
    'इस कनेक्शन पर ध्यान देने की ज़रूरत है। इसे Journalit.co पर देखें या सपोर्ट से संपर्क करें।',
  'trade-sync.hyperliquid.account.selected': 'सिंक के लिए चुना गया',
  'trade-sync.hyperliquid.account.not-selected': 'नहीं चुना गया',
  'trade-sync.hyperliquid.claimed-by-connection':
    '{connection} के ज़रिए सिंक किया गया।',
  'trade-sync.hyperliquid.mapping-required':
    'पहले हर चुने गए अकाउंट के लिए एक Journalit अकाउंट चुनें।',
  'trade-sync.hyperliquid.sync-to-vault': 'सिंक करें',
  'trade-sync.hyperliquid.sync-all': 'सभी सिंक करें',
  'trade-sync.hyperliquid.sync-complete': '{connection} का सिंक पूरा हुआ।',
  'trade-sync.hyperliquid.sync-partial':
    '{connection} का सिंक समस्याओं के साथ पूरा हुआ।',
  'trade-sync.hyperliquid.sync-all-complete':
    '{total} में से {succeeded} Hyperliquid कनेक्शन सिंक किए गए।',
  'trade-sync.hyperliquid.sync-all-partial':
    '{total} में से {succeeded} Hyperliquid कनेक्शन सिंक किए गए। समस्या वाले कनेक्शन देखें।',
  'trade-sync.hyperliquid.sync-all-provider-partial':
    '{total} में से {succeeded} Hyperliquid कनेक्शन सिंक किए गए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-sync.source.ctrader.description':
    'क्लाउड में cTrader ट्रेड्स सिंक करें और उन्हें इस वॉल्ट में प्रोजेक्ट करें।',
  'trade-sync.ctrader.status-failed': 'cTrader स्थिति लोड करने में असमर्थ.',
  'trade-sync.ctrader.last-sync': 'अंतिम सिंक',
  'trade-sync.ctrader.pending-acks': '{count} लंबित स्थानीय एसीके',
  'trade-sync.ctrader.never': 'कभी नहीं',

  'command.add-trade': 'नया ट्रेड जोड़ें',
  'command.import-trades-csv': 'Trade Import खोलें',
  'command.create-drc': 'DRC खोलें (दैनिक रिपोर्ट कार्ड)',
  'command.create-weekly-review': 'साप्ताहिक रिव्यू खोलें',
  'command.create-monthly-review': 'मासिक रिव्यू खोलें',
  'command.create-quarterly-review': 'त्रैमासिक रिव्यू खोलें',
  'command.create-yearly-review': 'वार्षिक रिव्यू खोलें',
  'command.open-dashboard': 'डैशबोर्ड खोलें',
  'command.open-account-dashboard': 'अकाउंट्स खोलें',
  'command.open-trade-log': 'ट्रेड लॉग खोलें',
  'command.open-home': 'होम व्यू खोलें',
  'command.open-settings': 'सेटिंग्स खोलें',
  'command.open-position-size-calculator': 'पोजीशन साइज़ कैलकुलेटर खोलें',
  'command.replay-onboarding': 'ऑनबोर्डिंग प्रवाह पुनः चलाएँ',
  'command.replay-current-view-guide': 'वर्तमान दृश्य के लिए रीप्ले गाइड',
  'command.open-release-notes': 'रिलीज़ नोट्स देखें',
  'command.open-layout-builder': 'लेआउट बिल्डर खोलें',
  'notice.guide.replay-unavailable':
    'गाइड सिस्टम अभी तैयार नहीं है. कृपया पुन: प्रयास करें।',
  'notice.guide.no-active-view':
    'पहले समर्थित Journalit दृश्य खोलें, फिर यह आदेश चलाएँ।',
  'notice.guide.no-guide-for-view':
    'इस दृश्य के लिए अभी तक कोई गाइड पंजीकृत नहीं है ({viewType})।',
  'notice.guide.unavailable-in-current-state':
    'इस दृश्य की गाइड इसकी वर्तमान स्थिति में उपलब्ध नहीं है।',
  'notice.guide.replay-failed': 'गाइड प्रारंभ करने में विफल.',
  'notice.guide.replay-started': 'इस दृश्य के लिए मार्गदर्शिका पुनः प्रारंभ की गई.',
  'template.switch-title': 'लेआउट स्विच करें',
  'template.switch-review-title': '{type} लेआउट स्विच करें',

  'template.review-type.drc': 'DRC',
  'template.review-type.weekly': 'साप्ताहिक',
  'template.review-type.monthly': 'मासिक',
  'template.review-type.quarterly': 'त्रैमासिक',
  'template.review-type.yearly': 'वार्षिक',
  'template.review-type.review': 'रिव्यू',
  'template.builder.select-template': 'संपादित करने के लिए एक लेआउट चुनें',
  'template.builder.loading': 'लेआउट बिल्डर लोड हो रहा है...',
  'template.builder.empty-subtitle':
    'नीचे एक लेआउट चुनें, या उसके बगल वाले मेनू से नया बनाएं।',
  'builder.picker.placeholder': 'लेआउट चुनें',
  'builder.picker.actions': 'लेआउट क्रियाएं',
  'template.builder.snippet-coming-soon': 'स्निपेट संपादक जल्द ही आ रहा है',
  'template.preview.empty': 'इस लेआउट में कोई विजेट्स नहीं है',
  'template.preview.summary': '{type} लेआउट - {count} विजेट्स',
  'template.preview.mode': 'प्रिव्यू मोड',
  'template.preview.markdown-zone-placeholder':
    'Markdown ज़ोन - उपयोगकर्ता यहां लिखते हैं',
  'template.preview.markdown-zone-placeholder-with-id':
    'Markdown ज़ोन ({id}) - उपयोगकर्ता यहां लिखते हैं',
  'template.preview.widget.game-performance-desc': 'मानसिक/तकनीकी ग्रेड वितरण',
  'template.preview.widget.unknown-desc': 'अज्ञात विजेट प्रकार',
  'template.preview.widget.unpicked-desc': 'यहाँ देखने के लिए एक विजेट चुनें',
  'template.section.forecast': 'पूर्वानुमान',
  'template.section.performance': 'प्रदर्शन',
  'template.section.review': 'रिव्यू',
  'template.question.drc.q1': 'मैंने आज क्या अच्छा किया?',
  'template.question.drc.q2': 'मैं क्या सुधार कर सकता हूँ?',
  'template.question.drc.q3': 'अगले सत्र में मैं किस पर ध्यान केंद्रित करूंगा?',
  'template.question.weekly.q1': 'इस सप्ताह क्या अच्छा रहा?',
  'template.question.weekly.q2': 'इस सप्ताह क्या काम नहीं आया?',
  'template.question.weekly.q3': 'कौन से सेटअप सबसे अधिक लाभदायक थे?',
  'template.question.weekly.q4':
    'किन गलतियों की वजह से मुझे सबसे ज्यादा पैसे खर्च करने पड़े?',
  'template.question.weekly.q5': 'मैं अगले सप्ताह के लिए क्या सुधार कर सकता हूँ?',
  'template.question.monthly.q1': 'इस महीने के प्रमुख सबक क्या थे?',
  'template.question.monthly.q2': 'कौन सी रणनीतियों ने सर्वोत्तम प्रदर्शन किया?',
  'template.question.monthly.q3': 'मैं अपनी ट्रेडिंग में कौन से पैटर्न देखता हूँ?',
  'template.question.monthly.q4': 'अगले महीने के लिए मेरे लक्ष्य क्या हैं?',
  'template.question.monthly.q5': 'मैं अपने जोखिम प्रबंधन को कैसे सुधार सकता हूँ?',
  'template-picker.empty': 'कोई लेआउट उपलब्ध नहीं है.',
  'template-picker.close': 'बंद करें',
  'template-picker.built-in': '(अंतर्निहित)',
  'template-picker.badge.default': 'डिफ़ॉल्ट',
  'template-picker.badge.current': 'मौजूदा',
  'template-picker.cancel': 'रद्द करें',

  'form.modal.unsaved-changes.title': 'असहेजे परिवर्तन',
  'form.modal.unsaved-changes.body1':
    'आपके पास ट्रेड फॉर्म में परिवर्तन सहेजे नहीं गए हैं।',
  'form.modal.unsaved-changes.body2': 'क्या आप वाकई बिना सहेजे बंद करना चाहते हैं?',
  'form.modal.unsaved-changes.continue': 'एडिट जारी रखें',
  'form.modal.unsaved-changes.discard': 'परिवर्तन त्यागें',
  'template-builder.modal.unsaved-changes.title': 'असहेजे परिवर्तन',
  'template-builder.modal.unsaved-changes.body1':
    'इस लेआउट में आपके परिवर्तन सहेजे नहीं गए हैं.',
  'template-builder.modal.unsaved-changes.body2':
    'क्या आप वाकई बिना सहेजे स्विच करना चाहते हैं?',
  'template-builder.modal.unsaved-changes.continue': 'एडिट जारी रखें',
  'template-builder.modal.unsaved-changes.discard': 'परिवर्तन त्यागें',
  'template-builder.modal.delete.title': 'लेआउट हटाएँ',
  'template-builder.modal.delete.body': 'क्या आप वाकई "{name}" को हटाना चाहते हैं?',
  'template-builder.modal.delete.warning': 'इस एक्शन को वापस नहीं किया जा सकता।',
  'template-builder.modal.delete.cancel': 'रद्द करें',
  'template-builder.modal.delete.confirm': 'हटाएँ',
  'tradelog.settings.modal.unsaved-changes.body1':
    'आपके पास बिना सहेजे गए बदलाव हैं।',
  'tradelog.settings.modal.unsaved-changes.body2':
    'क्या आप वाकई बिना सहेजे बंद करना चाहते हैं?',
  'notice.trade-updated': '{type} अद्यतन: {path}',
  'notice.trade-created': '{type} बनाया गया: {path}',
  'notice.new-trade-created': 'नया ट्रेड बनाया गया: {instrument} {direction}',
  'notice.error.trade-update-failed': '{type} को अपडेट करने में विफल।',
  'notice.error.trade-create-failed': '{type} बनाने में विफल।',
  'form.section.trade-details': 'ट्रेड डिटेल्स',
  'form.section.trading-costs': 'ट्रेडिंग कॉस्ट',
  'form.section.risk-management': 'रिस्क मैनेजमेंट',
  'form.section.take-profits': 'टारगेट्स',
  'form.section.analysis-thesis': 'एनालिसिस और थीसिस',
  'form.section.custom-fields': 'कस्टम फ़ील्ड्स',

  'form.section.custom-fields-empty-title': 'अभी तक कोई एडवांस्ड फ़ील्ड नहीं है.',
  'form.section.custom-fields-empty-desc':
    'वह सब कुछ ट्रैक करें जो अंतर्निहित फ़ील्ड में नहीं है, जैसे सेशन, टाइमफ़्रेम या सेटअप ग्रेड। कस्टम फ़ील्ड हर ट्रेड के साथ सेव होते हैं और ट्रेड लॉग में क्रमबद्ध किए जा सकने वाले कॉलम बन सकते हैं।',
  'form.section.attachments': 'अटैचमेंट्स',
  'form.tab.basic': 'बेसिक',
  'form.tab.details': 'डिटेल्स',
  'form.tab.advanced': 'एडवांस्ड',
  'form.import-shortcut.open': 'ट्रेड्स इंपोर्ट करें',
  'form.manual-import-nudge.title.one': 'आपने {count} ट्रेड हाथ से दर्ज किया है',
  'form.manual-import-nudge.title.few': 'आपने {count} ट्रेड हाथ से दर्ज किए हैं',
  'form.manual-import-nudge.title.many': 'आपने {count} ट्रेड हाथ से दर्ज किए हैं',
  'form.manual-import-nudge.title.other': 'आपने {count} ट्रेड हाथ से दर्ज किए हैं',
  'form.manual-import-nudge.body':
    'इन्हें अपने ब्रोकर या स्प्रेडशीट से इंपोर्ट करें। फ़ैसला करने से पहले अपने ट्रेड्स का प्रीव्यू मुफ़्त में देखें।',
  'form.manual-import-nudge.cta': 'मेरे ट्रेड्स का प्रीव्यू देखें',
  'form.manual-import-nudge.dismiss': 'अभी नहीं',
  'form.layout.customize': 'फ़ॉर्म कस्टमाइज़ करें',
  'form.layout.modal-title': 'ट्रेड फ़ॉर्म कस्टमाइज़ करें',
  'form.layout.back-to-trade': 'ट्रेड पर वापस जाएँ',
  'form.layout.save-layout': 'लेआउट सहेजें',
  'form.layout.discard-changes.body':
    'बिना सहेजे गए बदलाव छोड़ें? आपका ट्रेड ड्राफ़्ट सुरक्षित रहेगा।',

  'form.layout.input-mode': 'इनपुट मोड',
  'form.layout.input-mode-prices': 'कीमतें',
  'form.layout.input-mode-pnl-risk': 'P&L + रिस्क',
  'form.layout.input-mode-prices-desc':
    'एंट्री/एग्जिट कीमतें। Journalit P&L की गणना करता है।',
  'form.layout.input-mode-pnl-risk-desc':
    'प्रत्यक्ष P&L + जोखिम। Journalit आर दिखाता है।',
  'form.layout.asset-type-mode': 'एसेट टाइप',
  'form.layout.asset-type-mode-show': 'पूछें',
  'form.layout.asset-type-mode-fixed': 'फिक्स्ड',
  'form.layout.default-asset-type': 'डिफ़ॉल्ट एसेट टाइप',
  'form.layout.active-fields': 'दिखाए गए ब्लॉक',
  'form.layout.available-fields': 'छिपे ब्लॉक',
  'form.layout.active-fields-desc': 'क्रम बदलने के लिए खींचें।',
  'form.layout.available-fields-desc': 'छिपे ब्लॉक वापस जोड़ें।',
  'form.layout.empty-active': 'कोई वैकल्पिक ब्लॉक दिखाई नहीं दे रहे हैं.',
  'form.layout.all-active': 'सभी वैकल्पिक ब्लॉक दृश्यमान हैं.',
  'form.layout.add-field-aria': '{field} को ट्रेड फॉर्म में दिखाएं',
  'form.layout.remove-field-aria': '{field} को ट्रेड फॉर्म में छुपाएं',
  'form.layout.saved': 'ट्रेड फॉर्म लेआउट सहेजा गया',
  'form.layout.item.trading-costs.commission': 'ब्रोकरेज',
  'form.layout.item.import-shortcut': 'इंपोर्ट बटन',
  'form.layout.item.import-shortcut-desc':
    'एक फ़ुटर बटन दिखाएँ जो Trade Import खोलता है।',
  'form.layout.item.core-details': 'मुख्य ट्रेड डिटेल्स',
  'form.layout.item.core-details-desc':
    'अकाउंट, इंस्ट्रूमेंट, दिशा और एंट्री/एग्जिट इनपुट पहले रहते हैं।',
  'form.layout.item.asset-specific': 'एसेट-विशिष्ट फ़ील्ड्स',
  'form.layout.item.pnl-preview': 'P&L प्रीव्यू',

  'form.layout.item.trade-currency': 'ट्रेड मुद्रा / एफएक्स दर',
  'form.layout.item.trade-currency-desc':
    'वैकल्पिक मैन्युअल FX दर के साथ किसी अन्य मुद्रा में ट्रेड दर्ज करें।',
  'form.layout.item.exchange-desc': 'स्टॉक और क्रिप्टो ट्रेड के लिए एक्सचेंज फ़ील्ड।',
  'form.layout.item.direct-pnl-toggle-desc':
    'किसी एक ट्रेड को एग्ज़िट प्राइस के बजाय कुल P&L दर्ज करने पर स्विच करें।',
  'form.layout.item.trade-status': 'खुला/बंद स्टेटस',
  'form.layout.item.trade-status-desc':
    'परिणाम से दर्ज ट्रेड को अभी खुला चिह्नित करें। छिपाने पर ट्रेड बंद के रूप में सेव होते हैं।',
  'form.layout.manual-fx-rate': 'FX रेट ओवरराइड',
  'form.layout.result-r': 'R में रिजल्ट',
  'form.layout.mae-mfe-entry': 'MAE / MFE इस रूप में दर्ज करें',
  'form.layout.position-size-quantity': 'मात्रा',
  'form.layout.position-size-home-widget':
    'होम पर पोज़िशन साइज़ विजेट भी इसका उपयोग करता है।',
  'form.layout.trade-times': 'ट्रेड समय',
  'form.layout.trade-times-minutes': 'HH:MM',
  'form.layout.trade-times-seconds': 'HH:MM:SS',
  'form.layout.entry-time': 'ट्रेड समय',
  'form.field.account': 'अकाउंट',
  'form.field.asset-type': 'एसेट टाइप',
  'form.field.asset-type.stock': 'स्टॉक',
  'form.field.asset-type.options': 'ऑप्शंस',
  'form.field.asset-type.futures': 'फ्यूचर्स',
  'form.field.asset-type.forex': 'Forex',
  'form.field.asset-type.crypto': 'क्रिप्टो',
  'form.field.asset-type.cfd': 'CFD',
  'form.field.direction': 'दिशा',
  'form.field.direction.long': 'लॉन्ग',
  'form.field.direction.short': 'शॉर्ट',
  'form.field.commission': 'ब्रोकरेज',
  'form.field.commission-type': 'टाइप',
  'form.field.rebate': 'रिबेट',
  'form.field.swap': 'Swap',

  'form.field.other-fees': 'अन्य शुल्क',
  'form.field.stop-loss': 'स्टॉप लॉस',
  'form.field.take-profit': 'टारगेट',
  'form.field.take-profit-short': 'TP',
  'form.field.target-price': 'टारगेट कीमत',
  'form.field.close-percent': 'क्लोज %',
  'form.field.close-size': 'क्लोज़ साइज़',
  'form.placeholder.close-size': '0.5',
  'form.layout.take-profit-unit': 'टेक प्रॉफिट क्लोज़ मात्रा इस रूप में',
  'form.layout.take-profit-unit-percent': 'क्लोज %',
  'form.layout.take-profit-unit-size': 'साइज़',
  'trade.validation.take-profit-size-number':
    'टेक प्रॉफिट साइज़ एक मान्य संख्या होनी चाहिए।',
  'trade.validation.take-profit-size-positive':
    'टेक प्रॉफिट साइज़ 0 से अधिक होनी चाहिए।',
  'trade.validation.take-profit-total-size-range':
    'टेक प्रॉफिट साइज़ का योग पोजीशन साइज़ से अधिक नहीं हो सकता।',
  'form.risk.unit': 'जोखिम राशि की इकाई',
  'form.risk.amount-percent': 'जोखिम राशि (प्रतिशत)',
  'form.risk.based-on': 'जोखिम का आधार',
  'form.risk.choose-account-balance': 'खाते की शेष राशि चुनें',
  'form.risk.choose-balance': 'जोखिम की गणना के लिए एक शेष राशि चुनें।',
  'form.risk.select-account': 'जोखिम की गणना के लिए खाता चुनें।',
  'form.risk.loading-balances': 'खातों की शेष राशियाँ लोड हो रही हैं…',
  'form.risk.balance-unavailable':
    'इस खाते में जोखिम की गणना के लिए धनात्मक शेष राशि नहीं है।',
  'form.risk.currency-mismatch': 'ट्रेड की मुद्रा में खाते की शेष राशि इस्तेमाल करें।',
  'form.risk.invalid-amount': 'ऐसा प्रतिशत दर्ज करें जिससे मान्य जोखिम राशि मिले।',
  'form.risk.one-risk-amount': 'ट्रेड के लिए एक जोखिम राशि।',
  'form.risk.account-balance': 'खाते की शेष राशि: {balance}',
  'form.field.risk-amount': 'जोखिम राशि',
  'form.field.profit-loss': 'प्रॉफिट/लॉस',
  'form.field.total-pnl': 'ट्रेड P&L',
  'form.field.total-pnl-r': 'ट्रेड P&L (R)',
  'form.field.direct-pnl-r-placeholder': 'जैसे 2 या -1',
  'form.field.trade-status': 'स्थिति',
  'form.field.trade-status.closed': 'बंद',
  'form.field.trade-status.open': 'खुला',
  'form.field.mae-placeholder-r': 'R में अधिकतम ड्रॉडाउन',
  'form.field.mfe-placeholder-r': 'R में अधिकतम लाभ',
  'form.r-entry.one-r': '1R का मान {amount} है',
  'form.r-entry.saved-without-risk':
    '{amount} के रूप में सहेजा गया। इसे R में दिखाने के लिए जोखिम राशि या स्टॉप लॉस जोड़ें।',
  'form.r-entry.stop-unpriced':
    'कॉन्ट्रैक्ट साइज़ या टिक वैल्यू जोड़ें ताकि स्टॉप लॉस 1R की गणना कर सके।',
  'form.r-entry.set-risk-amount': 'जोखिम राशि सेट करें',
  'form.r-entry.set-default-risk': 'डिफ़ॉल्ट जोखिम सेट करें',
  'form.r-entry.needs-risk':
    'R में मान दर्ज करने के लिए जोखिम राशि या स्टॉप लॉस जोड़ें।',
  'trade.validation.r-entry-needs-risk':
    'इस R मान को सहेजने के लिए जोखिम राशि या स्टॉप लॉस जोड़ें।',
  'form.field.realized-pnl': 'रियलाइज़्ड P&L',
  'form.field.floating-pnl': 'फ्लोटिंग P&L',
  'form.field.total-costs': 'कुल लागत:',
  'form.field.setup': 'सेटअप',
  'form.field.mistake': 'गलती',
  'form.field.tags': 'टैग्स',
  'form.field.trade-thesis': 'ट्रेड थीसिस',
  'form.field.time': 'समय',
  'form.field.price': 'कीमत',

  'form.field.entries': 'एंट्रीज़',
  'form.field.exits': 'एग्जिट्स',
  'form.field.dividends': 'लाभांश',
  'form.field.dividend-amount': 'लाभांश राशि',
  'form.field.optional': '(वैकल्पिक)',
  'form.field.closed': 'क्लोज्ड',
  'form.field.incl-costs': '(लागत सहित)',
  'form.field.commission-type.fixed': 'फिक्स्ड',
  'form.field.commission-type.percentage': 'प्रतिशत (%)',
  'form.calculated': 'परिकलित',
  'form.account-empty-state.title': 'अपना पहला खाता सेट करें',
  'form.account-empty-state.description':
    'खाते आपका बैलेंस ट्रैक करते हैं ताकि Journalit रिटर्न, जोखिम और ड्रॉडाउन निकाल सके। बनाने के लिए सिर्फ़ एक नाम चाहिए।',
  'form.account-empty-state.create-account': 'अकाउंट बनाएं',
  'form.account-empty-state.submit-disabled':
    'इस ट्रेड को सहेजने के लिए पहले एक अकाउंट बनाएं।',
  'form.empty.take-profits': 'अभी तक कोई टारगेट नहीं है',
  'form.action.remove-take-profit': 'टारगेट निकालें',
  'form.field.position-size': 'पोजीशन साइज़',
  'form.field.position-size.shares': 'शेयर्स',
  'form.field.position-size.contracts': 'कॉन्ट्रैक्ट्स',
  'form.field.position-size.lots': 'Lots',
  'form.field.position-size.amount': 'मात्रा',
  'form.field.position-size.cfd-units': 'सीएफडी इकाइयाँ',
  'form.field.instrument': 'इंस्ट्रूमेंट',
  'form.field.instrument.ticker': 'सिंबल',
  'form.field.instrument.option-symbol': 'ऑप्शन सिंबल',
  'form.field.instrument.future-symbol': 'फ्यूचर सिंबल',
  'form.field.instrument.forex-pair': 'Forex पेयर',
  'form.field.instrument.crypto-symbol': 'क्रिप्टो सिंबल',
  'form.field.instrument.cfd-symbol': 'CFD सिंबल',
  'form.field.exchange': 'एक्सचेंज',
  'form.field.expiration-date': 'समाप्ति तिथि',
  'form.field.strike-price': 'स्ट्राइक कीमत',
  'form.field.contract-size': 'कॉन्ट्रैक्ट साइज़',
  'form.field.option-type': 'ऑप्शन टाइप',
  'form.field.option-type.call': 'Call',
  'form.field.option-type.put': 'Put',
  'form.field.dollars-per-point': 'डॉलर प्रति प्वाइंट',
  'form.field.tick-size': 'टिक साइज़',
  'form.field.tick-value': 'टिक वैल्यू',
  'form.field.lot-size': 'लॉट साइज़',
  'form.field.custom-lot-size': 'कस्टम लॉट साइज़',
  'form.field.pip-value': 'पिप मूल्य',
  'form.field.leverage-ratio': 'लेवरेज अनुपात',
  'form.field.trade-currency': 'ट्रेड मुद्रा',
  'form.field.fx-rate': '{base} में FX दर',
  'form.field.fx-rate-override': 'FX रेट ओवरराइड ({quote} → {base})',
  'form.forex.using-manual-rate': 'मैनुअल एफएक्स दर का उपयोग करना',
  'form.field.lot-size.standard': 'मानक (100,000)',
  'form.field.lot-size.mini': 'मिनी (10,000)',
  'form.field.lot-size.micro': 'माइक्रो (1,000)',
  'form.field.lot-size.custom': 'कस्टम',
  'form.field.image-url-placeholder': 'मीडिया URL या फ़ाइल पथ चिपकाएँ...',
  'form.field.image-duplicate-error': 'यह छवि पहले ही जोड़ी जा चुकी है.',
  'form.field.trade-image-alt': 'ट्रेड छवि',

  'form.field.value-dollar': 'मूल्य ($)',
  'form.field.dollar-amount-placeholder': 'डॉलर राशि',
  'form.field.direct-pnl-placeholder': 'लाभ या हानि राशि दर्ज करें',

  'form.field.mae-placeholder-currency': '{currency} में अधिकतम MAE',
  'form.field.mfe-placeholder-currency': '{currency} में अधिकतम MFE',
  'form.placeholder.select-accounts': 'अकाउंट्स चुनें',
  'form.placeholder.commission': '0.15',
  'form.placeholder.commission-alt': '5.50',
  'form.placeholder.rebate': 'ब्रोकरेज छूट/क्रेडिट',
  'form.placeholder.swap': 'रातोरात वित्तपोषण',
  'form.placeholder.other-fees': 'प्लेटफ़ॉर्म/नियामक शुल्क',
  'form.placeholder.dividend-amount': 'नकद राशि, सकारात्मक या नकारात्मक',
  'form.placeholder.stop-loss': 'स्टॉप कीमत',
  'form.layout.stop-loss-unit': 'स्टॉप लॉस मात्रा इस रूप में',
  'form.layout.stop-loss-unit-percent': 'पोज़िशन का %',
  'form.layout.stop-loss-unit-size': 'साइज़',
  'form.field.stop-loss-short': 'SL',
  'form.field.stop-price': 'स्टॉप कीमत',
  'form.field.stop-loss-percent': 'पोज़िशन का %',
  'form.field.stop-loss-size': 'साइज़',
  'form.action.remove-stop-loss': 'स्टॉप लॉस निकालें',
  'form.stop-loss.coverage': 'स्टॉप पोज़िशन का {percent} कवर करते हैं।',
  'form.stop-loss.coverage-partial':
    'जब तक हर यूनिट पर स्टॉप न हो, जोखिम के लिए जोखिम राशि का उपयोग होता है।',
  'form.placeholder.stop-loss-rest': 'बाकी',
  'form.empty.stop-losses': 'अभी कोई स्टॉप लॉस नहीं',
  'tradelog.tooltip.stop-losses': 'स्टॉप लॉस',
  'form.placeholder.stop-loss-size-amount': '{size} यूनिट',
  'trade.validation.stop-loss-price-required': 'स्टॉप लॉस कीमत आवश्यक है।',
  'trade.validation.stop-loss-close-percent-number':
    'स्टॉप लॉस प्रतिशत एक मान्य संख्या होनी चाहिए।',
  'trade.validation.stop-loss-close-percent-range':
    'स्टॉप लॉस प्रतिशत 1 और 100 के बीच होना चाहिए।',
  'trade.validation.stop-loss-size-number':
    'स्टॉप लॉस साइज़ एक मान्य संख्या होनी चाहिए।',
  'trade.validation.stop-loss-size-positive':
    'स्टॉप लॉस साइज़ 0 से अधिक होना चाहिए।',
  'trade.validation.stop-loss-single-blank-amount':
    'केवल एक स्टॉप लॉस की मात्रा खाली छोड़ी जा सकती है।',
  'trade.validation.stop-loss-total-over-position':
    'स्टॉप लॉस पोज़िशन से अधिक कवर करते हैं।',
  'trade.details.stop-loss-count': '{count} स्टॉप',
  'form.placeholder.target-price': 'टारगेट कीमत',
  'form.placeholder.close-percent': '50%',
  'form.placeholder.risk-amount': 'मुद्रा में नियोजित जोखिम',
  'form.placeholder.fx-rate': '1 {currency} = ? {base} (खाली: दैनिक दर)',
  'form.placeholder.custom-tag': 'एक कस्टम टैग टाइप करें और एंटर दबाएँ',
  'form.placeholder.thesis': 'इस ट्रेड के लिए अपनी थीसिस दर्ज करें...',

  'form.placeholder.exchange-stock': 'उदाहरण के लिए, NYSE, NASDAQ',
  'form.placeholder.exchange-crypto': 'जैसे, बिनेंस, कॉइनबेस',
  'form.placeholder.futures-point-value': 'उदाहरण: ईएस1 के लिए 50',
  'form.placeholder.leverage': 'उदाहरण के लिए, 1:100 के लिए 100',
  'form.entry-exit.add-entry': '+ एंट्री जोड़ें',
  'form.entry-exit.backtest-day': 'दिनांक {date}, आपके पिछले बैकटेस्ट ट्रेड का दिन।',
  'form.entry-exit.use-today': 'आज का उपयोग करें',
  'form.entry-exit.add-exit': '+ एग्जिट जोड़ें',
  'form.entry-exit.remove-entry': 'एंट्री हटाएँ',
  'form.entry-exit.remove-exit': 'एग्जिट हटाएँ',
  'form.dividends.add-dividend': '+ लाभांश जोड़ें',
  'form.dividends.remove-dividend': 'लाभांश हटाएँ',
  'form.dividends.total-dividends': 'कुल लाभांश:',
  'form.entry-exit.total-entry-size': 'कुल एंट्री साइज़:',
  'form.entry-exit.remaining-position': 'शेष पोजीशन:',
  'form.entry-exit.open': '(ओपन)',
  'form.entry-exit.closed': '(क्लोज्ड)',
  'form.entry-exit.direct-pnl': 'कीमतों के बजाय सीधे ट्रेड P&L दर्ज करें',
  'form.ideal-exit.title': 'आइडियल एग्जिट्स',

  'form.ideal-exit.price': 'आइडियल कीमत',
  'form.ideal-exit.size': 'साइज़',
  'form.ideal-exit.remove': 'आइडियल एग्जिट निकालें',

  'form.ideal-exit.copy-actual': 'वास्तविक एग्जिट्स की प्रतिलिपि बनाएँ',
  'form.ideal-exit.tooltip':
    'वह हाइंडसाइट एग्जिट योजना रिकॉर्ड करें जिसे आप लागू करना चाहते थे। कैप्चर रिव्यू के लिए स्केल किए गए एग्जिट्स समर्थित हैं।',
  'form.ideal-exit.empty': 'अभी तक कोई आइडियल एग्जिट्स नहीं',
  'form.unrealized.title': 'ओपन पोजीशन स्नैपशॉट',
  'form.unrealized.tooltip':
    'अनरियलाइज़्ड P&L ट्रैक करने के लिए अपने खुले पोजीशन का वर्तमान बाजार मूल्य रिकॉर्ड करें। ट्रेड बंद होने पर स्नैपशॉट अपने आप साफ़ हो जाता है।',
  'form.unrealized.price': 'स्नैपशॉट कीमत',
  'form.unrealized.time': 'स्नैपशॉट समय',
  'form.unrealized.preview': 'अनरियलाइज़्ड P&L',
  'form.unrealized.captured': '{time} पर कैप्चर किया',
  'form.layout.item.unrealized-snapshot-desc':
    'खुले पोजीशन के लिए अनरियलाइज़्ड P&L ट्रैक करें।',
  'trade.validation.unrealized-snapshot-price-non-negative':
    'स्नैपशॉट मूल्य शून्य या अधिक होना चाहिए',
  'trade.validation.unrealized-snapshot-open-position-required':
    'स्नैपशॉट का समय खुले पोजीशन के दौरान होना चाहिए।',
  'form.trade-type.title': 'ट्रेड टाइप',
  'form.trade-type.subtitle': 'आप जिस प्रकार का ट्रेड बना रहे हैं उसे चुनें',
  'form.trade-type.regular': 'रेगुलर ट्रेड',
  'form.trade-type.regular-desc': 'पूर्ण एंट्री और एग्जिट डेटा के साथ सामान्य ट्रेड',
  'form.trade-type.missed': 'मिस्ड ट्रेड',
  'form.trade-type.missed-desc':
    'ट्रेड अवसर जो आपने गँवा दिया - P&L और अकाउंट फ़ील्ड वैकल्पिक',
  'form.trade-type.backtest': 'बैकटेस्ट ट्रेड',
  'form.trade-type.backtest-desc': 'विश्लेषण प्रयोजनों के लिए बैकटेस्टिंग परिदृश्य',
  'form.trade-type.missed-reason': 'आपने यह ट्रेड क्यों मिस किया?',
  'form.trade-type.missed-reason-placeholder':
    'बताएं कि आपने यह ट्रेड अवसर क्यों गंवा दिया...',
  'form.trade-type.exit-reason': 'यह ट्रेड कैसे एग्ज़िट होता?',
  'form.trade-type.exit-reason-placeholder': 'बताएं कि यह ट्रेड कैसे आगे बढ़ता...',
  'button.save': 'सहेजें',
  'button.cancel': 'रद्द करें',
  'button.close': 'बंद करें',
  'button.open': 'खोलें',
  'button.done': 'हो गया',
  'button.edit': 'एडिट',
  'button.delete': 'हटाएँ',
  'button.update': 'अपडेट',
  'button.add': 'जोड़ें',
  'button.create': 'बनाएँ',
  'button.reset': 'रीसेट',
  'button.reset-to-defaults': 'डिफ़ॉल्ट पर रीसेट',

  'button.confirm': 'पुष्टि करें',

  'button.back': 'वापस',
  'button.add-trade': 'ट्रेड जोड़ें',
  'button.update-trade': 'ट्रेड अपडेट करें',
  'button.save-changes': 'परिवर्तन सहेजें',
  'button.delete-all': 'सभी हटाएँ',
  'button.clear-all': 'सभी साफ़ करें',

  'button.cancel-reset': 'रीसेट रद्द करें',
  'button.proceed-anyway': 'फिर भी जारी रखें',
  'button.mark-reviewed': 'रिव्यूड मार्क करें',
  'button.maybe-later': 'बाद में',
  'button.upgrade-now': 'अभी अपग्रेड करें',

  'button.learn-more': 'और जानें',
  'button.upload-image': 'मीडिया अपलोड करें',
  'button.discord': 'Discord',
  'form.error.image-upload-unavailable': 'छवि अपलोड उपलब्ध नहीं है',
  'trade.header.unknown-instrument': 'अज्ञात इंस्ट्रूमेंट',
  'validation.edit': 'संपादित करें',
  'validation.fix-errors': 'निम्नलिखित त्रुटियों को ठीक करें:',
  'validation.setup-resolution-failed':
    'चयनित सेटअप्स तैयार नहीं किया जा सका. उनकी जाँच करें और पुनः प्रयास करें.',
  'validation.basic-tab-errors.one': 'बेसिक टैब में {count} त्रुटि है',
  'validation.basic-tab-errors.few': 'बेसिक टैब में {count} त्रुटियाँ हैं',
  'validation.basic-tab-errors.many': 'बेसिक टैब में {count} त्रुटियाँ हैं',
  'validation.basic-tab-errors.other': 'बेसिक टैब में {count} त्रुटियाँ हैं',
  'validation.details-tab-errors.one': 'विवरण टैब में {count} त्रुटि है',
  'validation.details-tab-errors.few': 'विवरण टैब में {count} त्रुटियाँ हैं',
  'validation.details-tab-errors.many': 'विवरण टैब में {count} त्रुटियाँ हैं',
  'validation.details-tab-errors.other': 'विवरण टैब में {count} त्रुटियाँ हैं',
  'validation.advanced-tab-errors.one': 'उन्नत टैब में {count} त्रुटि है',
  'validation.advanced-tab-errors.few': 'उन्नत टैब में {count} त्रुटियाँ हैं',
  'validation.advanced-tab-errors.many': 'उन्नत टैब में {count} त्रुटियाँ हैं',
  'validation.advanced-tab-errors.other': 'उन्नत टैब में {count} त्रुटियाँ हैं',
  'validation.complete-required': 'कृपया सभी आवश्यक क्षेत्रों को भरें',

  'validation.missed-trade-requires-exit':
    'छूटे हुए ट्रेड्स में गैर-शून्य कीमतों वाला एग्जिट डेटा होना चाहिए। वे उन अवसरों का प्रतिनिधित्व करते हैं जो पहले ही बीत चुके हैं, इसलिए आपको यह निर्दिष्ट करना होगा कि एग्जिट की कीमत क्या होगी।',
  'trade.validation.entry-required': 'कम से कम एक एंट्री आवश्यक है.',
  'trade.validation.entry-time-required': 'एंट्री समय आवश्यक है.',
  'trade.validation.entry-price-required': 'एंट्री मूल्य आवश्यक है.',
  'trade.validation.entry-size-positive': 'एंट्री का आकार शून्य से बड़ा होना चाहिए.',
  'trade.validation.exit-required-closed':
    'बंद ट्रेड्स के लिए कम से कम एक एग्जिट आवश्यक है।',
  'trade.validation.exit-time-required': 'एग्जिट समय आवश्यक है.',
  'trade.validation.exit-price-required': 'एग्जिट मूल्य आवश्यक है.',
  'trade.validation.exit-size-positive': 'एग्जिट का आकार शून्य से बड़ा होना चाहिए.',
  'trade.validation.exit-size-exceeds-entry':
    'कुल एग्जिट आकार कुल एंट्री आकार से अधिक नहीं हो सकता।',
  'trade.validation.exit-before-entry': 'एग्जिट्स पहले एंट्री से पहले नहीं हो सकता।',
  'trade.validation.dividend-time-required': 'लाभांश समय आवश्यक है.',
  'trade.validation.dividend-amount-nonzero':
    'लाभांश राशि एक गैर-शून्य संख्या होनी चाहिए.',
  'trade.validation.direct-pnl-required': 'कृपया लाभ/हानि मूल्य दर्ज करें.',
  'trade.validation.entry-time-select': 'कृपया एंट्री समय चुनें।',
  'trade.validation.direction-required': 'कृपया एक दिशा चुनें.',
  'trade.validation.asset-type-required': 'कृपया एक एसेट टाइप चुनें.',
  'trade.validation.ticker-required': 'कृपया एक सिंबल चुनें।',
  'trade.validation.ticker-invalid':
    'एक वैध सिंबल प्रतीक (केवल अक्षर, संख्या और अवधि) दर्ज करें।',
  'trade.validation.account-required': 'कृपया कम से कम एक अकाउंट चुनें.',
  'trade.validation.exit-time-select': 'कृपया एग्जिट समय चुनें।',
  'trade.validation.entry-price-invalid': 'कृपया वैध एंट्री मूल्य दर्ज करें।',
  'trade.validation.exit-price-invalid': 'कृपया वैध एग्जिट मूल्य दर्ज करें।',
  'trade.validation.position-size-invalid': 'कृपया एक वैध पोजीशन साइज़ दर्ज करें।',
  'trade.validation.exit-time-after-entry':
    'एग्जिट समय एंट्री समय के बाद होना चाहिए।',
  'trade.validation.expiration-date-required': 'कृपया एक समाप्ति तिथि चुनें.',
  'trade.validation.strike-price-required': 'कृपया स्ट्राइक मूल्य दर्ज करें.',
  'trade.validation.option-type-required':
    'कृपया एक विकल्प प्रकार चुनें (कॉल करें या रखें)।',
  'trade.validation.contract-size-positive':
    'अनुबंध का आकार शून्य से बड़ा होना चाहिए.',
  'trade.validation.dollars-per-point-min':
    'कृपया प्रति पॉइंट डॉलर दर्ज करें (न्यूनतम 0.01)।',
  'trade.validation.lot-size-nonnegative': 'लॉट का आकार शून्य से बड़ा होना चाहिए.',
  'trade.validation.leverage-positive': 'उत्तोलन अनुपात शून्य से अधिक होना चाहिए.',
  'trade.validation.commission-type-invalid':
    'ब्रोकरेज प्रकार या तो "निश्चित" या "प्रतिशत" होना चाहिए।',
  'trade.validation.commission-number': 'ब्रोकरेज एक संख्या होनी चाहिए.',
  'trade.validation.commission-percentage-range':
    'प्रतिशत ब्रोकरेज 0 और 100 के बीच होना चाहिए।',
  'trade.validation.rebate-options-only': 'छूट केवल विकल्प ट्रेड्स के लिए अनुमत है।',
  'trade.validation.rebate-number': 'छूट एक संख्या होनी चाहिए.',
  'trade.validation.rebate-positive': 'छूट एक सकारात्मक मूल्य होना चाहिए.',
  'trade.validation.swap-invalid': 'अमान्य स्वैप राशि.',
  'trade.validation.fees-number': 'फीस एक संख्या होनी चाहिए.',
  'trade.validation.risk-number': 'जोखिम राशि एक संख्या होनी चाहिए.',
  'trade.validation.risk-valid-number': 'जोखिम राशि एक वैध संख्या होनी चाहिए.',
  'trade.validation.risk-positive': 'जोखिम राशि शून्य से अधिक होनी चाहिए.',
  'trade.validation.fx-rate-number': 'एफएक्स दर एक वैध संख्या होनी चाहिए।',
  'trade.validation.fx-rate-positive': 'एफएक्स दर शून्य से अधिक होनी चाहिए।',
  'trade.validation.stop-loss-number': 'स्टॉप लॉस एक संख्या होनी चाहिए.',
  'trade.validation.stop-loss-valid-number': 'स्टॉप लॉस एक वैध संख्या होनी चाहिए।',
  'trade.validation.take-profit-price-required': 'लाभ मूल्य लेना आवश्यक है.',
  'trade.validation.take-profit-price-number':
    'लाभ लाभ मूल्य एक संख्या होनी चाहिए।',
  'trade.validation.take-profit-price-valid-number':
    'टेक प्रॉफिट मूल्य एक वैध संख्या होनी चाहिए।',
  'trade.validation.take-profit-close-percent-number':
    'टेक प्रॉफिट क्लोज़ प्रतिशत एक संख्या होनी चाहिए।',
  'trade.validation.take-profit-close-percent-valid-number':
    'टेक प्रॉफिट क्लोज़ प्रतिशत एक वैध संख्या होनी चाहिए।',
  'trade.validation.take-profit-close-percent-range':
    'टेक प्रॉफिट क्लोज प्रतिशत 1 से 100 के बीच होना चाहिए।',
  'trade.validation.take-profit-total-close-percent-range':
    'टेक प्रॉफिट क्लोज प्रतिशत 100 से अधिक नहीं हो सकता।',
  'validation.custom-field.key-empty': 'फ़ील्ड कुंजी खाली नहीं हो सकती',
  'validation.custom-field.key-conflict':
    'यह फ़ील्ड नाम अंतर्निहित ट्रेड फ़ील्ड के साथ विरोध करता है',
  'validation.custom-field.key-format':
    'फ़ील्ड कुंजी एक अक्षर से शुरू होनी चाहिए और इसमें केवल अक्षर, संख्याएँ और अंडरस्कोर शामिल होने चाहिए',
  'validation.custom-field.required': '{label} आवश्यक है',
  'validation.custom-field.text': '{label} टेक्स्ट होना चाहिए',
  'validation.custom-field.min-length':
    '{label} कम से कम {minLength} वर्ण का होना चाहिए',
  'validation.custom-field.max-length':
    '{label} {maxLength} वर्णों से अधिक नहीं होना चाहिए',
  'validation.custom-field.pattern-invalid': '{label} प्रारूप अमान्य है',
  'validation.custom-field.pattern-invalid-pattern':
    '{label} में अमान्य सत्यापन पैटर्न है',
  'validation.custom-field.number': '{label} एक संख्या होनी चाहिए',
  'validation.custom-field.min': '{label} कम से कम {min} होना चाहिए',
  'validation.custom-field.max': '{label} {max} से अधिक नहीं होना चाहिए',
  'validation.custom-field.selection': '{label} एक वैध चयन होना चाहिए',
  'validation.custom-field.option': '{label} एक वैध विकल्प होना चाहिए',
  'validation.custom-field.array': '{label} चयनों की एक श्रृंखला होनी चाहिए',
  'validation.custom-field.invalid-option':
    '{label} में अमान्य विकल्प शामिल है: {item}',
  'validation.custom-field.date': '{label} एक वैध तिथि होनी चाहिए',
  'validation.custom-field.time': '{label} एक वैध समय होना चाहिए',
  'validation.custom-field.time-format':
    '{label} एक वैध समय प्रारूप होना चाहिए (HH:MM, HH:MM:SS, या AM/PM के साथ 12 घंटे)',
  'validation.custom-field.time-values': '{label} में अमान्य समय मान हैं',

  'notice.login-success': 'सफलतापूर्वक लॉग इन किया गया!',
  'notice.pro-access-ready': 'PRO एक्सेस तैयार है।',

  'notice.logout-success': 'सफलतापूर्वक साइन आउट हो गया',
  'notice.ftp-created': 'एफ़टीपी क्रेडेंशियल सफलतापूर्वक बनाए गए',
  'notice.ftp-reset': 'एफ़टीपी पासवर्ड सफलतापूर्वक रीसेट हो गया! नया पासवर्ड सेव करें.',
  'notice.ftp-password-rotated':
    'इस डिवाइस के लिए नए एफ़टीपी क्रेडेंशियल तैयार किए गए। अन्य डिवाइस (उदाहरण के लिए आपका MetaTrader EA) पर कॉन्फ़िगर किया गया FTP सिंक नए पासवर्ड के साथ अपडेट किया जाना चाहिए।',
  'notice.ftp-reused':
    'मौजूदा एफ़टीपी क्रेडेंशियल इस डिवाइस से लोड किए गए हैं। यदि वे अब काम नहीं करते हैं, तो पासवर्ड रीसेट करें का उपयोग करें।',
  'notice.template-saved': 'लेआउट सहेजा गया',
  'notice.template-created': 'लेआउट बनाया गया',
  'notice.template-duplicated': 'लेआउट डुप्लिकेट किया गया',
  'notice.template-applied': 'एप्लाइड लेआउट: {name}',
  'notice.template-deleted': 'लेआउट हटा दिया गया',
  'notice.default-template-updated': 'डिफ़ॉल्ट लेआउट अपडेट किया गया',
  'notice.tradelog-saved': 'ट्रेडलॉग सेटिंग्स सफलतापूर्वक सहेजा गया',
  'notice.settings-exported': 'सेटिंग्स एक्सपोर्ट किया गया से {filename}',
  'notice.settings-imported':
    'सेटिंग्स इंपोर्ट को v{version} से सफलतापूर्वक संपादित किया गया। सभी परिवर्तन लागू करने के लिए Obsidian को पुनरारंभ करें।',
  'notice.template-switched': 'पर स्विच किया गया: {name}',
  'notice.auto-sync-toggled': 'ऑटो-सिंक {status}',
  'notice.auto-sync-enabled': 'सक्षम',
  'notice.auto-sync-disabled': 'अक्षम',
  'notice.reset-items': 'आइटम को डिफ़ॉल्ट पर रीसेट करें',

  'notice.custom-fields-imported': 'सफलतापूर्वक इंपोर्ट किया गया {count} कस्टम फ़ील्ड',

  'notice.csv-template-deleted': 'टेम्पलेट "{name}" हटा दिया गया',
  'notice.csv-template-delete-failed': 'टेम्पलेट को हटाने में विफल।',
  'notice.csv-template-imported': 'टेम्पलेट "{name}" इंपोर्ट सफलतापूर्वक संपन्न हुआ',
  'notice.csv-missing-fields': 'प्रीव्यू बनाने से पहले सभी आवश्यक फ़ील्ड मैप करें।',
  'notice.setups-added': 'सेटअप्स को {count} ट्रेड्स में जोड़ा गया',
  'notice.tags-added': '{count} ट्रेड्स में टैग जोड़े गए',
  'notice.mistakes-added': '{count} ट्रेड्स में गलतियाँ जोड़ी गईं',
  'notice.trades-duplicated.one': 'डुप्लीकेट {count} ट्रेड',
  'notice.trades-duplicated.few': 'डुप्लीकेट {count} ट्रेड्स',
  'notice.trades-duplicated.many': 'डुप्लीकेट {count} ट्रेड्स',
  'notice.trades-duplicated.other': 'डुप्लीकेट {count} ट्रेड्स',
  'notice.trades-deleted.one': '{count} ट्रेड हटा दिया गया',
  'notice.trades-deleted.few': '{count} ट्रेड्स हटा दिया गया',
  'notice.trades-deleted.many': '{count} ट्रेड्स हटा दिया गया',
  'notice.trades-deleted.other': '{count} ट्रेड्स हटा दिया गया',
  'notice.mark-reviewed.one': '{count} ट्रेड को रिव्यूड के रूप में चिह्नित किया गया',
  'notice.mark-reviewed.few': '{count} ट्रेड्स को रिव्यूड के रूप में चिह्नित किया गया',
  'notice.mark-reviewed.many': '{count} ट्रेड्स को रिव्यूड के रूप में चिह्नित किया गया',
  'notice.mark-reviewed.other': '{count} ट्रेड्स को रिव्यूड के रूप में चिह्नित किया गया',

  'notice.error.open-journalit':
    'Journalit खोलने में विफल. कृपया Obsidian को पुनः लोड करने का प्रयास करें।',
  'notice.error.open-drc': 'DRC खोलने में विफल।',
  'notice.error.open-trade-log': 'ट्रेड लॉग खोलने में विफल।',
  'notice.error.open-csv-import': 'Trade Import खोलने में विफल।',
  'notice.error.open-account-dashboard': 'अकाउंट्स खोलने में विफल।',
  'notice.error.open-trade-form-edit': 'संपादन मोड में ट्रेड फॉर्म खोलने में विफल।',
  'notice.error.open-weekly-review': 'वीकली रिव्यू खोलने में विफल।',
  'notice.error.open-monthly-review': 'मंथली रिव्यू खोलने में विफल।',
  'notice.error.open-quarterly-review': 'क्वार्टरली रिव्यू खोलने में विफल।',
  'notice.error.open-yearly-review': 'इयरली रिव्यू खोलने में विफल।',
  'notice.error.open-onboarding': 'ऑनबोर्डिंग प्रवाह खोलने में विफल.',

  'notice.error.open-layout-builder': 'लेआउट बिल्डर खोलने में विफल।',
  'notice.error.switch-template': 'लेआउट स्विच करने में विफल।',

  'notice.error.no-template-support': 'यह नोट प्रकार लेआउट का समर्थन नहीं करता.',
  'notice.error.no-templates': 'इस नोट प्रकार के लिए कोई लेआउट उपलब्ध नहीं है.',
  'notice.error.asset-type-required': 'इंस्ट्रूमेंट जोड़ते समय एसेट टाइप आवश्यक है',
  'notice.error.column-required': 'कम से कम एक कॉलम दृश्यमान रहना चाहिए',
  'notice.error.save-settings': 'सेटिंग्स को सहेजने में त्रुटि।',
  'notice.error.sign-in-vault': 'कृपया अपना वॉल्ट पंजीकृत करने के लिए साइन इन करें।',
  'notice.error.sign-in-sync':
    'कृपया स्वचालित सिंक का उपयोग करने के लिए साइन इन करें।',
  'notice.error.restore-auth':
    'प्रमाणीकरण पुनर्स्थापित करने में विफल. कृपया सेटिंग्स → Auth से दोबारा साइन इन करें।',
  'notice.error.export-settings': 'सेटिंग्स एक्सपोर्ट करने में विफल।',
  'notice.error.import-settings': 'सेटिंग्स इंपोर्ट करने में विफल।',
  'notice.error.reset-settings': 'सेटिंग्स को रीसेट करने में विफल।',

  'notice.error.cannot-change-folder-during-sync':
    'सिंक प्रगति पर होने पर फ़ोल्डर पथ नहीं बदला जा सकता। कृपया सिंक के पूरा होने तक प्रतीक्षा करें।',
  'notice.error.file-not-found': 'फ़ाइल नहीं मिली: {path}',

  'notice.error.mark-reviewed': 'ट्रेड्स को रिव्यूड के रूप में चिह्नित करने में त्रुटि।',
  'notice.error.add-setups': 'सेटअप्स जोड़ने में त्रुटि।',
  'notice.error.add-tags': 'टैग जोड़ने में त्रुटि।',
  'notice.error.add-mistakes': 'ग़लतियाँ जोड़ने में त्रुटि।',
  'notice.error.delete-trades': 'ट्रेड्स को हटाने में त्रुटि।',
  'notice.error.duplicate-trades': 'ट्रेड्स की प्रतिलिपि बनाने में त्रुटि।',
  'notice.error.cannot-delete-builtin': 'अंतर्निहित लेआउट को हटाया नहीं जा सकता',
  'notice.error.duplicate-to-customize':
    'इस लेआउट को अनुकूलित करने के लिए इसकी प्रतिलिपि बनाएँ',
  'notice.error.sign-out': 'साइन आउट करने में विफल.',
  'notice.error.open-upgrade-modal':
    'एक प्रीमियम सुविधा का अनुरोध किया गया था लेकिन अपग्रेड संवाद लोड होने में विफल रहा।',

  'notice.plugin-updated': 'Journalit को v{version} में अपडेट किया गया!',
  'notice.info.settings-recovered':
    'सेटिंग्स को बैकअप से पुनर्प्राप्त किया गया। हाल के कुछ बदलाव खो सकते हैं.',
  'notice.info.cannot-remove-locked': 'लॉक किए गए विजेट्स को हटाया नहीं जा सकता',
  'notice.sync-mapping.updating':
    'नए फ़ोल्डर पथ के लिए ट्रेड सिंक मैपिंग अपडेट कर रहा है...',
  'notice.sync-mapping.updated': 'ट्रेड सिंक मैपिंग सफलतापूर्वक अपडेट की गई',
  'notice.error.sync-mapping-update-failed':
    'ट्रेड सिंक मैपिंग अपडेट करने में विफल। कृपया प्लगइन पुनः आरंभ करें.',
  'tradelog.title': 'ट्रेड लॉग',
  'tradelog.root.all-trades': 'सभी ट्रेड्स',
  'tradelog.view.selector.label': 'देखें',

  'trade-form.guide.customization-page.title': 'फॉर्म को अपने वर्कफ़्लो के अनुरूप बनाएं',
  'trade-form.guide.customization-page.description':
    'यहां आप वैकल्पिक ब्लॉक दिखा सकते हैं, छुपा सकते हैं और पुन: व्यवस्थित कर सकते हैं। फ़ॉर्म को उन फ़ील्ड पर केंद्रित रखें जिनका आप वास्तव में उपयोग करते हैं।',
  'trade-form.guide.finish.title': 'यही कस्टमाइज़ेशन फीचर है',
  'trade-form.guide.finish.description':
    'जब भी ट्रेड फॉर्म को एक अलग जर्नलिंग वर्कफ़्लो से मेल खाने की आवश्यकता हो तो आप इस बटन पर दोबारा जा सकते हैं।',
  'tradelog.guide.empty.intro.title': 'ट्रेड लॉग में आपका स्वागत है',
  'tradelog.guide.empty.intro.description':
    'यह पेज ट्रेड्स ब्राउज़ करने, सॉर्ट करने और रिव्यू करने की आपकी मुख्य जगह बन जाता है। ट्रेड्स जोड़ने के बाद आपको पूरा ट्रेड लॉग टूर भी मिलेगा।',
  'tradelog.guide.empty.state.title': 'कोई ट्रेडिंग डेटा उपलब्ध नहीं है',
  'tradelog.guide.empty.state.description':
    'अपना प्रदर्शन देखने के लिए पिछले ट्रेड्स इंपोर्ट करें, या मैन्युअल रूप से एक नया ट्रेड रिकॉर्ड करें।',
  'tradelog.guide.intro.title': 'यह आपका ट्रेड लॉग है',
  'tradelog.guide.intro.description':
    'इस पेज पर ट्रेड्स एक-एक करके रिव्यू करें, उन्हें सॉर्ट करें, फ़िल्टर करें, और एक साथ कई ट्रेड्स में बदलाव करें।',
  'tradelog.guide.view-selector.title':
    'चुनें कि आप अपना इतिहास कैसे रिव्यू करना चाहते हैं',
  'tradelog.guide.view-selector.description':
    'पूरी ट्रेड टेबल और महीने, सप्ताह या दिन जैसे ग्रुप किए हुए टाइम व्यू के बीच स्विच करने के लिए इस मेनू का उपयोग करें। ट्रेड्स डिफ़ॉल्ट है, लेकिन जब आप अवधि के हिसाब से रिव्यू करना चाहें तो ग्रुप व्यू काम आते हैं।',
  'tradelog.guide.filters.title':
    'ट्रेड लॉग को संकीर्ण करने के लिए फ़िल्टर्स का उपयोग करें',
  'tradelog.guide.filters.description':
    'जब आप केवल कुछ अकाउंट्स, सेटअप्स, टैग, ट्रेड प्रकार, स्टेटस या तारीखें रिव्यू करना चाहें तो फ़िल्टर्स खोलें। आप किसी भी मान को बाहर करके उन ट्रेड्स को हटा भी सकते हैं।',
  'tradelog.guide.sorting.title':
    'तालिका को क्रमबद्ध करने के लिए कॉलम हेडर पर क्लिक करें',
  'tradelog.guide.sorting.description':
    'ट्रेड्स दृश्य में, तालिका को पुन: व्यवस्थित करने के लिए क्रमबद्ध कॉलम हेडर पर क्लिक करें। उदाहरण के लिए, अपनी सबसे बड़ी जीत और सबसे बड़ी हार के आधार पर क्रमबद्ध करने के लिए Net P&L पर क्लिक करें।',
  'tradelog.guide.gallery-mode.title': 'एक इमेज गैलरी भी है',
  'tradelog.guide.gallery-mode.description':
    'अपने ट्रेड स्क्रीनशॉट को गैलरी के रूप में देखने के लिए यहाँ मोड बदलें। पहली बार खोलने पर एक छोटा गाइड आपको सब दिखाएगा।',
  'tradelog.guide.open-trades.title':
    'जब आप ट्रेड का नोट खोलना चाहें तो उस पर क्लिक करें',
  'tradelog.guide.open-trades.description':
    'सामान्य मोड में, ट्रेड पर क्लिक करने से यह खुल जाता है। बहु-चयन मोड में, क्लिक करने से इसका चयन हो जाता है। आप क्या करना चाहते हैं इसके आधार पर उन दो व्यवहारों के बीच स्विच करें।',
  'dashboard.guide.empty.intro.title': 'आपके डैशबोर्ड में आपका स्वागत है',
  'dashboard.guide.empty.intro.description':
    'जैसे ही Journalit के पास विश्लेषण करने के लिए ट्रेडिंग इतिहास होता है, आपका डैशबोर्ड उपयोगी हो जाता है।',
  'dashboard.guide.empty.state.title': 'अपना ट्रेडिंग इतिहास अपने साथ लाएँ',
  'dashboard.guide.empty.state.description':
    'सार्थक प्रदर्शन डेटा के साथ शुरू करने के लिए पिछले ट्रेड्स इंपोर्ट करें, या अगर आप अपने पहले ट्रेड्स रिकॉर्ड कर रहे हैं तो मैन्युअल रूप से ट्रेड जोड़ें।',
  'dashboard.guide.main.intro.title': 'यह आपका डैशबोर्ड है',
  'dashboard.guide.main.intro.description':
    'इस पेज पर अपना प्रदर्शन ट्रैक करें, अपने आँकड़े रिव्यू करें, और अपने सबसे काम के चार्ट एक जगह रखें।',
  'dashboard.guide.main.filters.title': 'फ़िल्टर्स संपूर्ण डैशबोर्ड को बदल देता है',
  'dashboard.guide.main.filters.description':
    'जब आप चाहते हैं कि इस पृष्ठ पर प्रत्येक स्टेट और चार्ट एक अलग दिनांक सीमा, अकाउंट, सेटअप, टैग, या ट्रेड प्रकार के लिए अपडेट हो तो फ़िल्टर का उपयोग करें। आप किसी भी मान को बाहर करके उन ट्रेड्स को हटा भी सकते हैं।',
  'dashboard.guide.main.edit-layout.title':
    'इस पृष्ठ को अनुकूलित करने के लिए संपादन मोड चालू करें',
  'dashboard.guide.main.edit-layout.description':
    'डैशबोर्ड विजेट को स्थानांतरित करने, आकार बदलने, हटाने और जोड़ने को अनलॉक करने के लिए लेआउट संपादित करें पर क्लिक करें।',
  'dashboard.guide.main.open-widget-selector.title': 'विजेट जोड़ें खोलें',
  'dashboard.guide.main.open-widget-selector.description':
    'और चार्ट जोड़ने और पहले हटाए गए विजेट वापस लाने के लिए विजेट जोड़ें पर क्लिक करें।',
  'dashboard.guide.main.widget-picker.title': 'आप जो दिखाना चाहते हैं उसे चुनें',
  'dashboard.guide.main.widget-picker.description':
    'यह पैनल हर चार्ट और मेट्रिक का प्रीव्यू दिखाता है। जोड़ने के लिए किसी एक पर क्लिक करें; जो पहले से आपके डैशबोर्ड पर है वह उपयोग में के अंतर्गत दिखता है।',
  'dashboard.guide.main.metrics.title': 'ये शीर्ष कार्ड आपका त्वरित सारांश हैं',
  'dashboard.guide.main.metrics.description':
    'शीर्ष पंक्ति आपको लाभ, विन रेट और कुल ट्रेड्स जैसे त्वरित उत्तर देती है। संपादन मोड में, आप बदल सकते हैं कि कौन से कार्ड दिखाई दें और उन्हें पुन: व्यवस्थित करें।',
  'dashboard.guide.main.bottom.title': 'यहीं पर स्थानांतरण और आकार बदलना होता है',
  'dashboard.guide.main.bottom.description':
    'जब संपादन लेआउट चालू हो, तो इसे स्थानांतरित करने के लिए विजेट खींचें। विजेट का आकार बदलने के लिए, इसके निचले-दाएँ कोने को खींचें। यह वह कदम है जिसे कई उपयोगकर्ता भूल जाते हैं।',
  'dashboard.guide.main.save-layout.title':
    'जब आपका काम पूरा हो जाए तो अपना लेआउट सहेजें',
  'dashboard.guide.main.save-layout.description':
    'जब आप कस्टमाइज़ करना समाप्त कर लें, तो अपने परिवर्तनों को बनाए रखने के लिए लेआउट सहेजें पर क्लिक करें। आप कभी भी वापस आकर इस पृष्ठ को दोबारा संपादित कर सकते हैं।',
  'home.guide.intro.title': 'होम में आपका स्वागत है',
  'home.guide.intro.description':
    'यह आपका मुख्य पृष्ठ है. यह आपके ट्रेडिंग आँकड़े, त्वरित कार्रवाई और शेष Journalit के शॉर्टकट दिखाता है।',
  'home.guide.filters.title': 'ये बटन बदलते हैं कि आपके विजेट्स क्या दिखाते हैं',
  'home.guide.filters.description':
    "अवधि, ट्रेड प्रकार या खाते के अनुसार फ़िल्टर करें। सप्ताह चुनें या कस्टम रेंज से शामिल 'से/तक' तिथियाँ सेट करें। अवधि-आधारित विजेट आपके चयन का पालन करते हैं; लाइव विजेट लाइव रहते हैं।",
  'home.guide.customize.title': 'होम को अनुकूलित करने के लिए संपादन मोड चालू करें',
  'home.guide.customize.description':
    'कस्टमाइज़ करना शुरू करने के लिए इस बटन पर क्लिक करें। संपादन मोड विजेट्स को स्थानांतरित करने, आकार बदलने, हटाने और जोड़ने को अनलॉक करता है।',
  'home.guide.quick-links-position.title':
    'त्वरित लिंक को विजेट्स के ऊपर या नीचे ले जाएँ',
  'home.guide.quick-links-position.description':
    'यह चुनने के लिए इस बटन का उपयोग करें कि त्वरित लिंक पंक्ति मुख्य विजेट क्षेत्र के ऊपर है या उसके नीचे।',
  'home.guide.quick-links.title': 'ये त्वरित लिंक आपके तेज़ शॉर्टकट हैं',
  'home.guide.quick-links.description':
    'त्वरित लिंक आपको सामान्य क्रियाओं और पृष्ठों के लिए एक-क्लिक शॉर्टकट प्रदान करते हैं। संपादन मोड में, आप उन लिंक को भी छिपा सकते हैं जिन्हें आप यहां दिखाना नहीं चाहते हैं।',
  'home.guide.move-and-resize.title':
    'अपने विजेट्स को स्थानांतरित करें और उनका आकार बदलें',
  'home.guide.widget-picker.title': 'यहां विजेट्स जोड़ें',
  'home.guide.widget-picker.description':
    'विजेट का पूर्वावलोकन देखें और जोड़ें, त्वरित लिंक वापस लाएँ या खाते और सेटअप के शॉर्टकट जोड़ें। होम पर पहले से मौजूद सब कुछ "उपयोग में" के तहत दिखता है, जहाँ से आप उसे हटा सकते हैं।',
  'home.guide.move-and-resize.description':
    'यह मुख्य क्षेत्र है जिसे आप संपादन मोड में पुनर्व्यवस्थित कर सकते हैं। विजेट को स्थानांतरित करने के लिए खींचें, या विजेट का आकार बदलने के लिए उसके निचले-दाएं कोने से खींचें।',
  'home.guide.add-widget.title': 'होम में आइटम जोड़ें',
  'home.guide.add-widget.description':
    'विजेट, त्वरित लिंक या खाते और सेटअप के शॉर्टकट जोड़ने के लिए विजेट जोड़ें खोलें।',
  'home.guide.save-layout.title': 'जब आपका काम पूरा हो जाए तो अपना लेआउट सहेजें',
  'home.guide.save-layout.description':
    'जब आप लेआउट से खुश हों, तो अपने परिवर्तनों को सहेजने और संपादन मोड छोड़ने के लिए इस बटन पर क्लिक करें।',
  'layoutBuilder.guide.intro.title': 'यह आपका लेआउट बिल्डर है',
  'layoutBuilder.guide.intro.description':
    'यह पृष्ठ नियंत्रित करता है कि आपके रिव्यू लेआउट कैसे संरचित हैं। शुरू करने का सबसे आसान तरीका एक अंतर्निहित लेआउट की नकल करना है, फिर अपनी कॉपी को कस्टमाइज़ करना है।',
  'layoutBuilder.guide.create-own-layout.title': 'अपना लेआउट बनाएँ',
  'layoutBuilder.guide.create-own-layout.description':
    'बिल्ट-इन लेआउट केवल पढ़ने योग्य हैं। किसी बिल्ट-इन DRC लेआउट की प्रतिलिपि बनाने के लिए कॉपी आइकन पर क्लिक करें, या नया लेआउट शुरू करने के लिए + दबाएँ। मानक DRC की प्रतिलिपि बनाने के लिए आगे दबाएँ।',
  'layoutBuilder.guide.editor-overview.title':
    'यह वह जगह है जहां आप लेआउट संपादित करते हैं',
  'layoutBuilder.guide.editor-overview.description':
    'यहां लेआउट का नाम बदलें, रिव्यू विजेट सूची, विजेट्स को पुनर्व्यवस्थित करने के लिए बाएं हैंडल को खींचें, इसे बदलने के लिए विजेट पर क्लिक करें, और जो कुछ भी आपको आवश्यकता नहीं है उसे हटा दें।',
  'layoutBuilder.guide.add-widget.title': 'एक विजेट जोड़ें',
  'layoutBuilder.guide.add-widget.description':
    'अपने लेआउट के अंत में ब्लॉक जोड़ने के लिए विजेट जोड़ें का उपयोग करें, या दो विजेट के बीच होवर करें और + पर क्लिक करके उसे ठीक वहीं डालें जहाँ आप चाहते हैं।',
  'layoutBuilder.guide.choose-widget.title': 'एक विजेट चुनें',
  'layoutBuilder.guide.choose-widget.description':
    'नाम, विवरण या श्रेणी के आधार पर विजेट खोजने के लिए खोज बॉक्स में टाइप करें, फिर उसे चुनें। आप नेक्स्ट भी दबा सकते हैं और Journalit आपके लिए पहला परिणाम चुन लेगा।',
  'layoutBuilder.guide.save-template.title': 'अपना लेआउट सहेजें',
  'layoutBuilder.guide.save-template.description':
    'एक बार जब आपकी कॉपी सही दिखने लगे तो उसे सेव कर लें। आप इसे बाद में परिष्कृत करना जारी रख सकते हैं क्योंकि आपकी रिव्यू प्रक्रिया में सुधार होता है।',
  'layoutBuilder.guide.set-default-template.title': 'इसे अपना डिफ़ॉल्ट लेआउट बनाएँ',
  'layoutBuilder.guide.set-default-template.description':
    'यदि आप चाहते हैं कि नए रिव्यू नोट स्वचालित रूप से इस लेआउट का उपयोग करें तो अपने नए लेआउट पर स्टार पर क्लिक करें।',
  'layoutBuilder.guide.whats-new.insert-slot.title': 'कहीं भी विजेट जोड़ें',
  'layoutBuilder.guide.whats-new.insert-slot.description':
    'दो विजेट्स के बीच होवर करें और + दबाएँ ताकि विजेट नीचे की बजाय ठीक वहीं जुड़े।',
  'layoutBuilder.guide.whats-new.add-widget-button.title': 'या इसे अंत में जोड़ें',
  'layoutBuilder.guide.whats-new.add-widget-button.description':
    'विजेट जोड़ें अब भी लेआउट के नीचे जोड़ता है, और अब नए विजेट तक स्क्रॉल करके उसकी खोज खोलता है।',
  'tradelog.empty': 'कोई ट्रेड्स नहीं मिला',
  'tradelog.processing': 'ट्रेड डेटा संसाधित हो रहा है...',
  'tradelog.node.file-not-found': 'ट्रेड फ़ाइल नहीं मिली: {path}',
  'tradelog.node.expand': 'विस्तार करें',
  'tradelog.node.collapse': 'संक्षिप्त करें',
  'tradelog.node.navigate-to-review': '{type} रिव्यू पर नेविगेट करें',
  'tradelog.node.performance.year': '{indicator} प्रदर्शन वर्ष',
  'tradelog.node.performance.quarter':
    '{indicator} {year} का तिमाही प्रदर्शन कर रहा है',
  'tradelog.node.performance.month':
    '{indicator} {quarter} {year} का प्रदर्शन माह',
  'tradelog.node.performance.week':
    '{indicator} {month} {year} का प्रदर्शन सप्ताह',
  'tradelog.node.performance.day': '{indicator} {week} {year} का प्रदर्शन दिवस',
  'tradelog.node.performance.period': '{indicator} प्रदर्शन अवधि',
  'tradelog.filter.winners': 'विनर्स',
  'tradelog.filter.losers': 'लूज़र्स',
  'tradelog.filter.breakeven': 'ब्रेकईवन',
  'tradelog.filter.open': 'ओपन',
  'tradelog.filter.closed': 'क्लोज्ड',
  'tradelog.type.regular': 'नियमित',
  'tradelog.type.missed': 'मिस्ड',
  'tradelog.type.backtest': 'बैकटेस्ट',
  'tradelog.status.win': 'WIN',
  'tradelog.status.loss': 'LOSS',
  'tradelog.status.open': 'खुला',
  'tradelog.status.cancelled': 'रद्द किया गया',
  'tradelog.status.breakeven': 'BREAKEVEN',
  'tradelog.status.missed': 'मिस्ड',
  'tradelog.status.backtest': 'BACKTEST',
  'tradelog.status.expired': 'खत्म हो चुका',
  'tradelog.no-columns': 'कोई कॉलम कॉन्फ़िगर नहीं किया गया',
  'tradelog.duration.ongoing': '(चल रहे)',
  'tradelog.tooltip.mistakes': 'गलतियाँ:',
  'tradelog.tooltip.setups': 'सेटअप्स:',
  'tradelog.tooltip.tags': 'टैग:',
  'tradelog.tooltip.thesis': 'थीसिस:',
  'tradelog.tooltip.mtComment': 'एमटी टिप्पणी:',
  'tradelog.tooltip.accounts': 'अकाउंट्स:',
  'tradelog.copy-trade.tooltip': '{account} से {multiplier}x पर कॉपी किया गया',
  'tradelog.tooltip.partial-exits': 'आंशिक एग्जिट्स:',
  'tradelog.copy-trade.base-tooltip-title': 'अकाउंट परिणाम कॉपी किए गए',
  'tradelog.copy-trade.adjustment-action': 'कॉपी किए गए P&L को समायोजित करें',
  'tradelog.copy-trade.adjustment-title': 'कॉपी किए गए P&L को समायोजित करें',
  'tradelog.copy-trade.adjustment-description-primary':
    'इस कॉपी किए गए ट्रेड के लिए मैन्युअल P&L समायोजन दर्ज करें।',
  'tradelog.copy-trade.adjustment-description-secondary':
    'ख़राब भरण/लागत के लिए ऋणात्मक संख्या का उपयोग करें।',
  'tradelog.copy-trade.adjustment-preview': 'प्रिव्यू नेट P&L:',

  'tradelog.copy-trade.adjustment-invalid': 'एक वैध P&L समायोजन दर्ज करें।',
  'tradelog.copy-trade.adjustment-saved':
    'कॉपी किया गया ट्रेड P&L समायोजन सहेजा गया।',
  'tradelog.tooltip.still-open': 'अभी भी खुला',

  'tradelog.alt.trade-image': '{instrument} छवि',
  'tradelog.alt.trade-image-n': '{instrument} छवि {n}',
  'tradelog.batch.delete-confirm.title': 'हटाने की पुष्टि करें',
  'tradelog.batch.delete-confirm.message.one':
    'क्या आप वाकई {count} चयनित ट्रेड को हटाना चाहते हैं?',
  'tradelog.batch.delete-confirm.message.few':
    'क्या आप वाकई {count} चयनित ट्रेड्स को हटाना चाहते हैं?',
  'tradelog.batch.delete-confirm.message.many':
    'क्या आप वाकई {count} चयनित ट्रेड्स को हटाना चाहते हैं?',
  'tradelog.batch.delete-confirm.message.other':
    'क्या आप वाकई {count} चयनित ट्रेड्स को हटाना चाहते हैं?',
  'tradelog.batch.delete-confirm.warning': 'इस एक्शन को वापस नहीं किया जा सकता।',
  'tradelog.batch.setups.title': 'सेटअप्स को ट्रेड्स में जोड़ें',
  'tradelog.batch.setups.placeholder': 'सेटअप्स चुनें या बनाएं...',
  'tradelog.batch.tags.title': 'ट्रेड्स में टैग जोड़ें',
  'tradelog.batch.tags.placeholder': 'टैग चुनें या बनाएं...',
  'tradelog.batch.mistakes.title': 'ट्रेड्स में गलतियाँ जोड़ें',
  'tradelog.batch.mistakes.placeholder': 'गलतियाँ चुनें या बनाएँ...',
  'tradelog.batch.none-selected': 'कोई भी चयनित नहीं',
  'tradelog.batch.selected-count': '{count} चयनित',
  'tradelog.batch.select-all.title': 'सभी दृश्यमान ट्रेड्स का चयन करें',
  'tradelog.batch.select-all.label': 'सभी चुनें',

  'tradelog.batch.already-reviewed': 'सभी {total} चयनित ट्रेड्स पहले से ही रिव्यूड हैं',
  'tradelog.batch.already-reviewed-single': 'चयनित ट्रेड पहले से ही रिव्यूड है',
  'tradelog.batch.already-reviewed-plain': 'पहले से ही रिव्यूड',
  'tradelog.batch.no-updates-needed':
    'किसी ट्रेड्स को अपडेट की आवश्यकता नहीं है - सभी {total} में पहले से ही ये {type} थे',
  'tradelog.batch.already-had-all': '{count} में पहले से ही सभी {type} थे',
  'tradelog.batch.errors-count.one': '{count} त्रुटि उत्पन्न हुई',
  'tradelog.batch.errors-count.few': '{count} त्रुटियाँ उत्पन्न हुईं',
  'tradelog.batch.errors-count.many': '{count} त्रुटियाँ उत्पन्न हुईं',
  'tradelog.batch.errors-count.other': '{count} त्रुटियाँ उत्पन्न हुईं',
  'tradelog.batch.enable-multi-select': 'बहु-चयन सक्षम करें',
  'tradelog.batch.disable-multi-select': 'बहु-चयन अक्षम करें',
  'tradelog.batch.column-settings': 'कॉलम सेटिंग्स',
  'tradelog.batch.marking-reviewed': 'चिन्हित कर रहा हूँ...',
  'tradelog.batch.add-setups.aria': 'सेटअप्स जोड़ें',

  'tradelog.batch.add-setups.label': 'सेटअप्स जोड़ें',
  'tradelog.batch.add-tags.aria': 'टैगों को जोड़ें',

  'tradelog.batch.add-tags.label': 'टैगों को जोड़ें',
  'tradelog.batch.add-mistakes.aria': 'गलतियाँ जोड़ें',

  'tradelog.batch.add-mistakes.label': 'गलतियाँ जोड़ें',
  'tradelog.batch.adding': 'जोड़ा जा रहा है...',
  'tradelog.batch.add-count': 'जोड़ें ({count})',
  'tradelog.batch.duplicate.aria': 'डुप्लिकेट ट्रेड्स',
  'tradelog.batch.duplicate.label': 'डुप्लिकेट',
  'tradelog.batch.duplicating': 'नकल हो रही है...',
  'tradelog.batch.duplicate-skipped.one':
    '{count} चयनित नोट की नकल नहीं की जा सकती',
  'tradelog.batch.duplicate-skipped.few':
    '{count} चयनित नोट्स की नकल नहीं की जा सकती',
  'tradelog.batch.duplicate-skipped.many':
    '{count} चयनित नोट्स की नकल नहीं की जा सकती',
  'tradelog.batch.duplicate-skipped.other':
    '{count} चयनित नोट्स की नकल नहीं की जा सकती',
  'tradelog.batch.delete.aria': 'ट्रेड्स हटाएं',

  'tradelog.batch.deleting': 'हटाया जा रहा है...',
  'tradelog.batch.clear.aria': 'चयन साफ़ करें',

  'tradelog.batch.clear.label': 'साफ़ करें',
  'tradelog.settings.tab-active': 'सक्रिय',
  'tradelog.settings.tab-hidden': 'छिपे हुए',
  'tradelog.settings.active-desc':
    'क्रम बदलने के लिए खींचें। छिपाने के लिए आँख पर क्लिक करें।',
  'tradelog.settings.available-desc':
    'अपनी तालिका में दिखाने के लिए किसी एक पर क्लिक करें।',
  'tradelog.settings.no-active': 'कुछ भी सक्रिय नहीं है। छिपे हुए टैब से कुछ दिखाएँ।',
  'tradelog.settings.all-active': 'कुछ भी छिपा नहीं है।',
  'tradelog.settings.expanded-view': 'विस्तारित दृश्य',
  'tradelog.settings.expanded-view-desc':
    'टैग, सेटअप्स और गलतियों को पिल बैज के रूप में दिखाएं',
  'tradelog.settings.expanded-view-aria': 'विस्तारित दृश्य मोड टॉगल करें',
  'tradelog.settings.saving': 'सहेजा जा रहा है...',
  'tradelog.settings.reset': 'डिफ़ॉल्ट पर रीसेट',
  'tradelog.category.basic': 'बुनियादी जानकारी',
  'tradelog.category.timing': 'समय',
  'tradelog.category.prices': 'कीमतें',
  'tradelog.category.risk': 'रिस्क मैनेजमेंट',
  'tradelog.category.position': 'पोजीशन एवं पी/एल',
  'tradelog.category.review': 'रिव्यू',
  'tradelog.column.image': 'इमेज',
  'tradelog.column.account': 'अकाउंट',
  'tradelog.column.ticker': 'सिंबल',
  'tradelog.column.exchange': 'एक्सचेंज',
  'tradelog.column.status': 'स्टेटस',
  'tradelog.column.direction': 'दिशा',
  'tradelog.column.date': 'ओपन तारीख',
  'tradelog.column.entryTime': 'एंट्री समय',
  'tradelog.column.exitDate': 'क्लोज तारीख',
  'tradelog.column.exitTime': 'एग्जिट समय',
  'tradelog.column.duration': 'अवधि',
  'tradelog.column.expirationDate': 'समाप्ति',
  'tradelog.column.daysToExpiry': 'DTE',
  'tradelog.column.entryPrice': 'एंट्री',
  'tradelog.column.exitPrice': 'एग्जिट',
  'tradelog.column.priceMove': 'मूल्य चाल',
  'tradelog.column.stopLoss': 'स्टॉप लॉस',
  'tradelog.column.slDistanceDollar': 'SL दूरी $',
  'tradelog.column.slDistancePercent': 'SL दूरी %',
  'tradelog.column.riskAmount': 'जोखिम $',
  'tradelog.column.rMultiple': 'R:R',
  'tradelog.column.maxR': 'Max R',
  'tradelog.column.maePrice': 'MAE कीमत',
  'tradelog.column.mfePrice': 'MFE कीमत',
  'tradelog.column.mae': 'MAE',
  'tradelog.column.mfe': 'MFE',
  'tradelog.column.mae-with-currency': 'MAE ({currency})',
  'tradelog.column.mfe-with-currency': 'MFE ({currency})',
  'tradelog.column.maePercent': 'MAE %',
  'tradelog.column.mfePercent': 'MFE %',
  'tradelog.column.positionSize': 'साइज़ #',
  'tradelog.column.positionValue': 'साइज़ $',
  'tradelog.column.fees': 'शुल्क',
  'tradelog.column.dividends': 'लाभांश',
  'tradelog.column.pnl': 'नेट P&L',
  'tradelog.column.returnPercent': 'रिटर्न %',
  'tradelog.column.setups': 'सेटअप्स',
  'tradelog.column.mistakes': 'गलतियाँ',
  'tradelog.column.tags': 'टैग्स',
  'tradelog.column.reviewed': 'रिव्यूड',
  'tradelog.column.tradeRating': 'रेटिंग',
  'tradelog.column.thesis': 'थीसिस',
  'tradelog.column.mtComment': 'MT कमेंट',
  'dashboard.title': 'डैशबोर्ड',
  'dashboard.empty.message': 'कोई ट्रेडिंग डेटा उपलब्ध नहीं है',
  'dashboard.empty.submessage':
    'अपना प्रदर्शन देखने के लिए पिछले ट्रेड्स इंपोर्ट करें, या मैन्युअल रूप से एक नया ट्रेड रिकॉर्ड करें।',
  'dashboard.empty.import-action': 'मौजूदा ट्रेड्स इंपोर्ट करें',
  'dashboard.empty.manual-action': 'मैन्युअल रूप से ट्रेड जोड़ें',
  'dashboard.empty.filter-hint': 'अपने फ़िल्टर सेटिंग्स को समायोजित करने का प्रयास करें',
  'dashboard.error.load-failed': 'डेटा लोड करने में विफल',
  'dashboard.no-data': 'कोई ट्रेडिंग डेटा उपलब्ध नहीं है',
  'dashboard.button.add-widget': 'विजेट जोड़ें',
  'dashboard.button.save-layout': 'लेआउट सहेजें',
  'dashboard.button.edit-layout': 'लेआउट संपादित करें',
  'dashboard.metrics.netPnL': 'नेट P&L',
  'dashboard.metrics.incl-unrealized': 'सहित {value} अनरियलाइज़्ड',
  'dashboard.metrics.winRate': 'विन रेट',
  'dashboard.metrics.profitFactor': 'प्रॉफिट फैक्टर',
  'dashboard.metrics.sharpeRatio': 'शार्प रेशियो',
  'dashboard.metrics.expectancy': 'एक्सपेक्टेंसी',
  'dashboard.metrics.numTrades': 'कुल ट्रेड्स',

  'dashboard.metrics.numWinTrades': 'विनिंग ट्रेड्स',
  'dashboard.metrics.numLossTrades': 'लूज़िंग ट्रेड्स',
  'dashboard.metrics.avgWin': 'औसत विन',
  'dashboard.metrics.avgLoss': 'औसत लॉस',
  'dashboard.metrics.totalCommission': 'कुल ब्रोकरेज',
  'dashboard.metrics.totalFees': 'कुल शुल्क',
  'dashboard.metrics.maxDrawdown': 'मैक्स ड्रॉडाउन',
  'dashboard.metrics.bestDay': 'सबसे अच्छा दिन',
  'dashboard.metrics.largestWin': 'सबसे बड़ा विन',
  'dashboard.metrics.largestLoss': 'सबसे बड़ा लॉस',
  'dashboard.metrics.commissionAndFees': 'ब्रोकरेज और शुल्क',
  'dashboard.metrics.avgTradesPerDay': 'औसत ट्रेड / दिन',
  'dashboard.metrics.longestWinStreak': 'बेस्ट स्ट्रीक',
  'dashboard.metrics.longestLossStreak': 'वर्स्ट स्ट्रीक',
  'dashboard.metrics.avgHoldTime': 'औसत होल्ड टाइम',
  'dashboard.metrics.avgWinHoldTime': 'औसत विन होल्ड टाइम',
  'dashboard.metrics.avgLossHoldTime': 'औसत लॉस होल्ड टाइम',
  'dashboard.metrics.avgWinnerHeat': 'औसत विनर हीट',
  'dashboard.metrics.winnerMaeP90': 'विनर MAE P90',
  'dashboard.metrics.winnerMaeMedian': 'विनर MAE मीडियन',
  'dashboard.metrics.avgLossHeat': 'औसत लॉस हीट',
  'dashboard.metrics.winnerAvgMfe': 'विनर औसत MFE',
  'dashboard.metrics.loserAvgMfe': 'लूज़र औसत MFE',
  'dashboard.metrics.winnerMfeP90': 'विनर MFE P90',
  'dashboard.metrics.loserMfeP90': 'लूज़र MFE P90',
  'dashboard.metrics.avgRR': 'औसत RR (पेऑफ)',
  'dashboard.metrics.avgRRRiskBased': 'औसत RR (R-आधारित)',
  'dashboard.avgRR.tooltip.formula': 'फॉर्मूला: औसत जीत/औसत हार',
  'dashboard.avgRR.tooltip.no-conversion':
    'यह भुगतान अनुपात एफएक्स रूपांतरण के बिना मिश्रित मुद्राओं पर आधारित है और भ्रामक हो सकता है।',
  'dashboard.sharpeRatio.tooltip.title': 'शार्प रेशियो',
  'dashboard.sharpeRatio.tooltip.formula':
    'सूत्र: औसत बंद-ट्रेड शुद्ध P&L / बंद-ट्रेड शुद्ध P&L का नमूना मानक विचलन। जोखिम-मुक्त दर 0 है और मूल्य वार्षिक नहीं है।',
  'dashboard.sharpeRatio.tooltip.coverage':
    '{total} बंद ट्रेड्स के {valid} से गणना की गई',
  'dashboard.sharpeRatio.tooltip.partial-coverage':
    'आंशिक कवरेज: {total} के {valid} बंद ट्रेड्स का परिमित शुद्ध P&L है।',
  'dashboard.sharpeRatio.tooltip.no-data':
    'गैर-शून्य P&L परिवर्तनशीलता के साथ कम से कम दो बंद ट्रेड्स की आवश्यकता है।',
  'dashboard.sharpeRatio.tooltip.no-conversion':
    'यह शार्प रेशियो एफएक्स रूपांतरण के बिना मिश्रित मुद्राओं पर आधारित है और भ्रामक हो सकता है।',
  'dashboard.avgRRRiskBased.tooltip.title': 'औसत RR (R-आधारित)',
  'dashboard.avgRRRiskBased.tooltip.formula': 'फॉर्मूला: औसत जीत आर / औसत हार आर',
  'dashboard.avgRRRiskBased.tooltip.coverage':
    '{total} के {valid} से गणना करके जोखिम डेटा के साथ ट्रेड्स को बंद कर दिया गया',
  'dashboard.avgRRRiskBased.tooltip.breakdown':
    'जोखिम-मान्य जीत: {wins}, हानि: {losses}',
  'dashboard.avgRRRiskBased.tooltip.partial-coverage':
    'आंशिक जोखिम कवरेज: {total} के {valid} बंद ट्रेड्स में वैध जोखिम डेटा है।',
  'dashboard.avgRRRiskBased.tooltip.no-data':
    'आर-आधारित आरआर के लिए अपर्याप्त डेटा। स्टॉप लॉस/जोखिम डेटा जोड़ें और सुनिश्चित करें कि वैध जीत और हार ट्रेड्स हैं।',
  'dashboard.conversion.title': '{currency} में कनवर्ट किया गया',
  'dashboard.conversion.converted-total': 'परिवर्तित कुल',
  'dashboard.conversion.base': 'आधार: {currency}',

  'dashboard.conversion.using-ecb': 'ईसीबी दरों का उपयोग करना ({date})',
  'dashboard.conversion.using-broker-pnl':
    '{count} {tradeLabel} के लिए ब्रोकर-प्रदत्त आधार-मुद्रा P&L का उपयोग करना',
  'dashboard.conversion.using-manual-rate':
    '{count} {tradeLabel} के लिए मैन्युअल FX दर का उपयोग करना',
  'dashboard.conversion.partial-warning':
    '⚠ {currencies} में लागत/जोखिम को परिवर्तित नहीं किया जा सका और उन्हें बाहर रखा गया है',
  'dashboard.conversion.trade-singular': 'ट्रेड',
  'dashboard.conversion.trade-plural': 'ट्रेड्स',
  'dashboard.conversion.excluded-warning':
    '⚠ {total} ट्रेड्स का {converted} ({excluded} को छोड़कर: {currencies})',
  'dashboard.conversion.original-pnl': 'मूल P&L',
  'dashboard.conversion.converted-pnl': 'परिवर्तित P&L',
  'dashboard.conversion.details-label': 'मुद्रा रूपांतरण विवरण',

  'dashboard.top-section.remove-metric': 'मीट्रिक हटाएँ',
  'dashboard.top-section.failed-load': 'मेट्रिक्स लोड करने में विफल',
  'dashboard.filter.date.today': 'आज',
  'dashboard.filter.date.yesterday': 'कल',
  'dashboard.filter.date.this-week': 'इस सप्ताह',
  'dashboard.filter.date.this-month': 'इस महीने',
  'dashboard.filter.date.this-quarter': 'यह तिमाही',
  'dashboard.filter.date.this-year': 'इस साल',
  'dashboard.filter.date.all-time': 'पूरे समय',
  'dashboard.filter.date.custom': 'रिवाज़',
  'dashboard.filter.date.tab.label': 'कस्टम अवधि का प्रकार',
  'dashboard.filter.date.tab.dates': 'तारीखें',
  'dashboard.filter.date.tab.recent': 'हाल का',
  'dashboard.filter.date.recent.last.sessions': 'पिछले',
  'dashboard.filter.date.recent.last.trades': 'पिछले',
  'dashboard.filter.date.recent.last.days': 'पिछले',
  'dashboard.filter.date.recent.label.sessions.one': 'पिछला {count} सत्र',
  'dashboard.filter.date.recent.label.sessions.few': 'पिछले {count} सत्र',
  'dashboard.filter.date.recent.label.sessions.many': 'पिछले {count} सत्र',
  'dashboard.filter.date.recent.label.sessions.other': 'पिछले {count} सत्र',
  'dashboard.filter.date.recent.label.trades.one': 'पिछला {count} ट्रेड',
  'dashboard.filter.date.recent.label.trades.few': 'पिछले {count} ट्रेड',
  'dashboard.filter.date.recent.label.trades.many': 'पिछले {count} ट्रेड',
  'dashboard.filter.date.recent.label.trades.other': 'पिछले {count} ट्रेड',
  'dashboard.filter.date.recent.label.days.one': 'पिछला {count} दिन',
  'dashboard.filter.date.recent.label.days.few': 'पिछले {count} दिन',
  'dashboard.filter.date.recent.label.days.many': 'पिछले {count} दिन',
  'dashboard.filter.date.recent.label.days.other': 'पिछले {count} दिन',
  'dashboard.filter.date.recent.count': 'संख्या',
  'dashboard.filter.date.recent.unit': 'इकाई',
  'dashboard.filter.date.recent.unit.sessions': 'सत्र',
  'dashboard.filter.date.recent.unit.trades': 'ट्रेड',
  'dashboard.filter.date.recent.unit.days': 'दिन',
  'dashboard.filter.date.recent.hint.sessions':
    'जिन दिनों आपने ट्रेड किया; छुट्टी के दिन छोड़ देता है',
  'dashboard.filter.date.recent.hint.trades': 'आपके सबसे हाल के बंद ट्रेड',
  'dashboard.filter.date.recent.hint.days': 'कैलेंडर दिन, ट्रेड हुआ हो या नहीं',
  'dashboard.filter.date.from': 'से',
  'dashboard.filter.date.to': 'को',

  'dashboard.filter.accounts.none-found': 'कोई अकाउंट्स नहीं मिला',
  'dashboard.filter.tickers.none-found': 'कोई सिंबल्स नहीं मिला',

  'dashboard.widgets.daily-performance.title': 'दैनिक प्रदर्शन',
  'dashboard.widgets.daily-performance.period-aria': 'अवधि',
  'dashboard.widgets.daily-performance.period-days': '{count} दिन',
  'dashboard.widgets.weekday-performance.title': 'कार्यदिवस प्रदर्शन',
  'dashboard.widgets.weekday-performance.metric-aria': 'मीट्रिक',
  'dashboard.widgets.weekday-performance.metric.net': 'नेट',
  'dashboard.widgets.weekday-performance.metric.win-rate': 'विन रेट',
  'dashboard.widgets.weekday-performance.metric.trades': 'ट्रेड्स',
  'dashboard.widgets.weekday-performance.tooltip.win-rate':
    'विन रेट: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.weekday-performance.tooltip.trades': 'ट्रेड्स: {count}',
  'dashboard.widgets.weekday-performance.tooltip.no-trades': 'कोई ट्रेड्स नहीं',
  'dashboard.widgets.hourly-performance.title': 'प्रति घंटा प्रदर्शन',
  'dashboard.widgets.hourly-performance.tooltip.trades': 'ट्रेड्स: {count}',
  'dashboard.widgets.hourly-performance.tooltip.win-rate-label': 'विन रेट',
  'dashboard.widgets.hourly-performance.tooltip.win-rate':
    'विन रेट: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.hourly-performance.bucket-aria': 'बाल्टी का आकार',
  'dashboard.widgets.hourly-performance.bucket-option': '{minutes}m',
  'dashboard.widgets.hourly-performance.metric-aria': 'मीट्रिक',
  'dashboard.widgets.hourly-performance.metric.total': 'कुल',
  'dashboard.widgets.hourly-performance.metric.average': 'औसत',

  'dashboard.widgets.hourly-performance.metric.total-r': 'कुल आर',

  'dashboard.widgets.setup-performance.title': 'सेटअप प्रदर्शन',
  'dashboard.widgets.setup-performance.description':
    'सेटअप के अनुसार प्रदर्शन की रैंकिंग',
  'dashboard.widgets.setup-performance.empty': 'कोई सेटअप प्रदर्शन डेटा नहीं',
  'dashboard.widgets.setup-performance.masked-label': 'सेटअप',
  'dashboard.widgets.tag-performance.title': 'टैग प्रदर्शन',
  'dashboard.widgets.tag-performance.description': 'टैग के अनुसार प्रदर्शन की रैंकिंग',
  'dashboard.widgets.tag-performance.empty': 'कोई टैग प्रदर्शन डेटा नहीं',
  'dashboard.widgets.tag-performance.masked-label': 'टैग',
  'dashboard.widgets.rating-performance.title': 'रेटिंग के अनुसार प्रदर्शन',
  'dashboard.widgets.rating-performance.description':
    'आपके ट्रेड्स को दी गई हर स्टार रेटिंग के लिए नेट P&L या जीत दर',
  'dashboard.widgets.rating-performance.empty':
    'अभी तक कोई रेटेड ट्रेड नहीं। यहाँ तुलना करने के लिए ट्रेड नोट से ट्रेड्स को रेट करें।',
  'dashboard.widgets.rating-performance.masked-label': 'रेटिंग',
  'dashboard.widgets.ticker-performance.title': 'सिंबल प्रदर्शन',
  'dashboard.widgets.ticker-performance.metric-aria': 'मीट्रिक',
  'dashboard.widgets.ticker-performance.view-aria': 'देखें',
  'dashboard.widgets.ticker-performance.view.best-and-worst':
    'सबसे अच्छा और सबसे खराब',
  'dashboard.widgets.ticker-performance.view.best': 'सर्वोत्तम 10',
  'dashboard.widgets.ticker-performance.view.worst': 'सबसे खराब 10',
  'dashboard.widgets.ticker-performance.metric.total-pnl': 'कुल P&L',
  'dashboard.widgets.ticker-performance.metric.total-r': 'कुल आर',
  'dashboard.widgets.ticker-performance.metric.win-rate': 'विन रेट',
  'dashboard.widgets.ticker-performance.tooltip.trades': 'ट्रेड्स: {count}',
  'dashboard.widgets.ticker-performance.tooltip.win-rate':
    'विन रेट: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.ticker-performance.empty': 'कोई सिंबल प्रदर्शन डेटा नहीं',
  'dashboard.widgets.ticker-performance.masked-ticker': 'सिंबल',
  'dashboard.widgets.ticker-performance.omitted-count': '{count} छोड़ा गया',
  'dashboard.widgets.rollingStats.title': 'रोलिंग औसत जीत/हार',
  'dashboard.widgets.rollingStats.period': 'अवधि',
  'dashboard.widgets.rollingStats.trades': '{count} ट्रेड्स',
  'dashboard.widgets.rollingStats.avgWin': 'औसत विन',
  'dashboard.widgets.rollingStats.avgLoss': 'औसत लॉस',
  'dashboard.widgets.rollingStats.tooltip.trade': 'ट्रेड {label}',
  'dashboard.compare.all-trades': 'सभी ट्रेड',
  'dashboard.compare.a-vs-b': 'B की तुलना में',
  'dashboard.compare.calendar-switch': 'कैलेंडर फ़िल्टर',
  'dashboard.compare.control-label': 'फ़िल्टर की तुलना करें',
  'dashboard.compare.delete-saved': '{name} हटाएँ',
  'dashboard.compare.filtered': 'फ़िल्टर किए गए ट्रेड',
  'dashboard.compare.filter-side': 'फ़िल्टर {side}',
  'dashboard.compare.in-filters': 'फ़िल्टर में',
  'dashboard.compare.latest-trade': 'सबसे नया',
  'dashboard.compare.menu': 'तुलना करें',
  'dashboard.compare.name-suggestion': '{a} बनाम {b}',
  'dashboard.compare.new': 'नई तुलना',
  'dashboard.compare.no-trades': 'कोई ट्रेड नहीं',
  'dashboard.compare.not-value': '{value} नहीं',
  'dashboard.compare.save': 'तुलना सहेजें',
  'dashboard.compare.saved': 'सहेजी गई',
  'dashboard.compare.saved-notice': 'तुलना "{name}" सहेजी गई',
  'dashboard.compare.save-name-label': 'तुलना का नाम',
  'dashboard.compare.side-label': 'फ़िल्टर {side}: {description}',
  'dashboard.compare.stop': 'तुलना बंद करें',
  'dashboard.compare.low-sample.one': 'छोटा नमूना: {count} ट्रेड',
  'dashboard.compare.low-sample.few': 'छोटा नमूना: {count} ट्रेड',
  'dashboard.compare.low-sample.many': 'छोटा नमूना: {count} ट्रेड',
  'dashboard.compare.low-sample.other': 'छोटा नमूना: {count} ट्रेड',
  'dashboard.compare.trade-count.one': '{count} ट्रेड',
  'dashboard.compare.trade-count.few': '{count} ट्रेड',
  'dashboard.compare.trade-count.many': '{count} ट्रेड',
  'dashboard.compare.trade-count.other': '{count} ट्रेड',
  'dashboard.compare.sessions-back.one': '{count} सत्र पहले',
  'dashboard.compare.sessions-back.few': '{count} सत्र पहले',
  'dashboard.compare.sessions-back.many': '{count} सत्र पहले',
  'dashboard.compare.sessions-back.other': '{count} सत्र पहले',
  'dashboard.compare.trades-back.one': '{count} ट्रेड पहले',
  'dashboard.compare.trades-back.few': '{count} ट्रेड पहले',
  'dashboard.compare.trades-back.many': '{count} ट्रेड पहले',
  'dashboard.compare.trades-back.other': '{count} ट्रेड पहले',
  'dashboard.widgets.rollingStats.avgSessionPnL': 'औसत सत्र P&L',
  'dashboard.widgets.rollingStats.sessions': '{count} सत्र',
  'dashboard.widgets.rollingStats.group.trades': 'ट्रेड्स',
  'dashboard.widgets.rollingStats.group.sessions': 'सत्र',
  'dashboard.rolling_win_loss.title': 'रोलिंग जीत/हार अनुपात',
  'dashboard.rolling_win_loss.period_aria': 'अवधि',
  'dashboard.rolling_win_loss.trades_count': '{count} ट्रेड्स',
  'dashboard.rolling_win_loss.trade_label': 'ट्रेड {label}',
  'dashboard.rolling_win_loss.ratio_label': 'अनुपात: {ratio}',
  'dashboard.rolling_win_loss.ratio_undefined': 'अनुपात: विंडो में कोई हानि नहीं',
  'dashboard.rolling_win_loss.avg_win_label': 'औसत जीत: {value}',
  'dashboard.rolling_win_loss.no_losses_band': 'कोई हानि नहीं',
  'dashboard.rolling_win_loss.window_not_filled':
    'कम से कम {count} बंद ट्रेड्स की आवश्यकता है',
  'dashboard.rolling_win_loss.avg_loss_label': 'औसत हानि: {value}',
  'home.widget.recent-items.name': 'हाल के आइटम',
  'home.widget.recent-items.description':
    'हाल ही में खोली गई फ़ाइलें और दृश्य दिखाता है',
  'home.widget.year-heatmap.name': 'ट्रेडिंग हीटमैप',
  'home.widget.year-heatmap.description':
    'वर्ष के लिए आपकी ट्रेडिंग गतिविधि दर्शाने वाला कैलेंडर',
  'home.widget.getting-started.name': 'शुरू करें',
  'home.widget.getting-started.description':
    'Journalit और ट्रेड सेट करने की चेकलिस्ट',
  'home.widget.getting-started.progress': '{completed}/{total} पूरा हुआ',
  'home.widget.getting-started.progress.loading': 'प्रगति की जाँच की जा रही है...',
  'home.widget.getting-started.item.account.title': 'अपना ट्रेडिंग खाता सेट करें',
  'home.widget.getting-started.item.account.description':
    'ट्रेड एक खाते में दर्ज होते हैं जो आपका बैलेंस ट्रैक करता है। खाते के बिना रिटर्न और ड्रॉडाउन की गणना नहीं हो सकती।',
  'home.widget.getting-started.item.account.time': '15s',
  'home.widget.getting-started.item.account.cta': 'खाता सेट करें',
  'home.widget.getting-started.item.create.title': 'अपना ट्रेडिंग इतिहास लाएँ',
  'home.widget.getting-started.item.create.description':
    'मौजूदा ट्रेड्स इंपोर्ट करें, Trade Sync कनेक्ट करें, या अपना पहला ट्रेड मैन्युअल रूप से जोड़ें।',
  'home.widget.getting-started.item.create.time': '30s',
  'home.widget.getting-started.item.create.cta': 'Trade Import खोलें',
  'home.widget.getting-started.item.tradelog.title': 'ट्रेड लॉग खोलें',
  'home.widget.getting-started.item.tradelog.description':
    'आपके सभी ट्रेड्स का एक ही स्थान पर विश्लेषण करने के लिए आपका ट्रेड डेटाबेस।',
  'home.widget.getting-started.item.tradelog.time': '10s',
  'home.widget.getting-started.item.tradelog.cta': 'ट्रेड लॉग खोलें',
  'home.widget.getting-started.item.layouts.title': 'लेआउट बिल्डर खोलें',
  'home.widget.getting-started.item.layouts.description':
    'अपने रिव्यू लेआउट को अपने तरीके से डिज़ाइन करें।',
  'home.widget.getting-started.item.layouts.time': '1 मिनट',
  'home.widget.getting-started.item.layouts.cta': 'लेआउट बिल्डर खोलें',
  'home.widget.getting-started.item.sidebar.title': 'नेविगेशन साइडबार खोलें',
  'home.widget.getting-started.item.sidebar.description':
    'Journalit के पेज, रिव्यूज़, टूल और खोज को पहुंच के भीतर रखें।',
  'home.widget.getting-started.item.sidebar.time': '10s',
  'home.widget.getting-started.item.sidebar.cta': 'साइडबार खोलें',
  'home.widget.getting-started.item.pro.title': 'प्रो सक्रिय करें',
  'home.widget.getting-started.item.pro.description':
    'Trade Import, Trade Sync और आर्थिक कैलेंडर सक्षम करें, साथ ही हर महीने ज़्यादा AI टूल कॉल पाएँ।',
  'home.widget.getting-started.item.pro.time': '1 मिनट',
  'home.widget.getting-started.item.pro.cta': 'सक्रिय करें',
  'home.widget.weekly-summary.name': 'साप्ताहिक सारांश',
  'home.widget.weekly-summary.description':
    'दैनिक P&L स्पार्कलाइन चार्ट के साथ वर्तमान सप्ताह मेट्रिक्स',
  'home.widget.key-events.name': 'प्रमुख घटनाएँ',
  'home.widget.key-events.description': 'इस सप्ताह की समीक्षा से खबरें और घटनाएँ',
  'home.widget.key-events.empty-title': 'अभी तक कोई महत्वपूर्ण घटनाएँ नहीं',
  'home.widget.key-events.open-aria': 'इस सप्ताह का वीकली रिव्यू खोलें',
  'home.widget.position-size.name': 'पोजीशन साइज़ कैलकुलेटर',
  'home.widget.position-size.description': 'खाते के जोखिम % से पोज़िशन साइज़',
  'home.widget.embedded-note.name': 'एंबेडेड नोट',
  'home.widget.embedded-note.description':
    'अपनी तिजोरी से कोई भी मार्कडाउन नोट प्रदर्शित करें',
  'home.widget.current-streak.name': 'वर्तमान लकीर',
  'home.widget.current-streak.description':
    'ट्रेड और रिव्यू की लगातार शृंखलाएँ ट्रैक करें',
  'home.widget.best-hours.name': 'सर्वोत्तम घंटे',
  'home.widget.best-hours.description':
    'देखें कि आप दिन के समय के अनुसार कब ट्रेड सर्वश्रेष्ठ करते हैं',
  'home.widget.setup-leaderboard.name': 'शीर्ष टूटना',
  'home.widget.setup-leaderboard.description':
    'अपने शीर्ष सेटअप्स, टैग, संपत्ति प्रकार, या सिंबल्स की तुलना करें',
  'home.widget.unreviewed-trades.name': 'असमीक्षित ट्रेड्स',
  'home.widget.unreviewed-trades.description': 'ट्रेड्स जिसे आपके रिव्यू की आवश्यकता है',
  'home.widget.goals-progress.name': 'लक्ष्य प्रगति',
  'home.widget.goals-progress.description':
    'अपने ट्रेडिंग लक्ष्य की ओर प्रगति को ट्रैक करें',
  'home.widget.trading-score.name': 'ट्रेडिंग स्कोर',
  'home.widget.trading-score.description': 'आपके कुल ट्रेडिंग प्रदर्शन का एक स्कोर',
  'home.widget.aum.name': 'AUM',
  'home.widget.aum.description': '30 दिनों के रुझान के साथ वर्तमान खाते की शेष राशि',
  'home.widget.drawdown-monitor.name': 'ड्रॉडाउन मॉनिटर',
  'home.widget.drawdown-monitor.description': 'हर खाते में ड्रॉडाउन सीमा का उपयोग',
  'home.widget.profit-target-widget.name': 'लाभ लक्ष्य',
  'home.widget.profit-target-widget.description':
    'अकाउंट्स में लाभ लक्ष्य प्रगति को ट्रैक करें',
  'account.header.add-event.aria': 'जमा/निकासी जोड़ें',
  'account.header.edit-account.aria': 'अकाउंट संपादित करें',
  'account.header.view-trades.aria': 'ट्रेड्स को ट्रेड लॉग में देखें',
  'account.header.type': 'प्रकार:',
  'account.header.initial-balance': 'प्रारंभिक शेष:',
  'account.header.account-id': 'अकाउंट आईडी:',
  'account.header.warning.trades-before-creation.one':
    '{count} ट्रेड अकाउंट निर्माण तिथि से पहले मिला',
  'account.header.warning.trades-before-creation.few':
    '{count} ट्रेड्स अकाउंट निर्माण तिथि से पहले मिला',
  'account.header.warning.trades-before-creation.many':
    '{count} ट्रेड्स अकाउंट निर्माण तिथि से पहले मिला',
  'account.header.warning.trades-before-creation.other':
    '{count} ट्रेड्स अकाउंट निर्माण तिथि से पहले मिला',
  'account.header.warning.earliest-trade':
    'सबसे पुराना ट्रेड: {date}। इससे शेष राशि की गलत गणना हो सकती है.',
  'account.header.warning.fix-date.aria': 'अकाउंट निर्मित तिथि ठीक करें',
  'account.header.warning.fixing': 'ठीक कर रहा हूँ...',
  'account.header.warning.fix-date': 'तारीख तय करें',
  'account.header.notice.date-updated':
    'अकाउंट निर्माण तिथि को {date} में अद्यतन किया गया',
  'account.header.notice.update-failed-log':
    'अकाउंट निर्मित तिथि को अपडेट करने में विफल:',
  'account.header.notice.update-failed': 'दिनांक अपडेट करने में विफल।',
  'ribbon.open-journalit': 'Journalit खोलें',

  'view.dashboard': 'डैशबोर्ड',
  'view.trade-log': 'ट्रेड लॉग',
  'view.account-dashboard': 'अकाउंट्स',
  'view.account-page.title': 'अकाउंट: {name}',
  'view.account-page.title-default': 'अकाउंट पेज',
  'view.account-page.no-account-selected': 'कोई अकाउंट चयनित नहीं',
  'view.account-page.no-account-instructions': 'कृपया अकाउंट्स से इस पृष्ठ पर जाएँ।',
  'view.account-page.service-loading': 'अकाउंट पेज सेवा लोड हो रही है...',
  'view.account-page.balance-chart-title': 'अकाउंट बैलेंस चार्ट',
  'view.account-page.balance-chart-loading': 'बैलेंस चार्ट लोड हो रहा है...',
  'view.layout-builder': 'लेआउट बिल्डर',
  'view.csv-import': 'Trade Import',
  'view.economic-calendar.title': 'आर्थिक कैलेंडर',
  'view.economic-calendar.this-week': 'इस सप्ताह',
  'view.economic-calendar.import-count.one': '{count} इवेंट आयात करें',
  'view.economic-calendar.import-count.few': '{count} इवेंट आयात करें',
  'view.economic-calendar.import-count.many': '{count} इवेंट आयात करें',
  'view.economic-calendar.import-count.other': '{count} इवेंट आयात करें',
  'view.economic-calendar.imported': 'आयातित',
  'view.economic-calendar.update-available': 'अपडेट उपलब्ध',
  'view.economic-calendar.filter.currency': 'मुद्रा',
  'view.economic-calendar.filter.impact': 'प्रभाव',
  'view.economic-calendar.impact.high': 'उच्च',
  'view.economic-calendar.impact.medium': 'मध्यम',
  'view.economic-calendar.impact.low': 'कम',
  'view.economic-calendar.impact.none': 'कोई नहीं',
  'view.economic-calendar.pro-required':
    'आर्थिक कैलेंडर के लिए Journalit Pro आवश्यक है',
  'view.economic-calendar.error.offline':
    'ऑफ़लाइन रहते हुए आर्थिक कैलेंडर लोड नहीं किया जा सकता।',
  'view.economic-calendar.error.generic': 'आर्थिक कैलेंडर लोड नहीं किया जा सका।',
  'view.economic-calendar.empty': 'इस सप्ताह कोई आर्थिक इवेंट नहीं है।',
  'view.economic-calendar.sync.aria': 'आर्थिक कैलेंडर सेटिंग खोलें',
  'view.economic-calendar.all-day': 'पूरा दिन',
  'view.economic-calendar.holiday-aria': 'अवकाश',
  'view.economic-calendar.refresh': 'इवेंट रिफ्रेश करें',
  'view.economic-calendar.retry': 'फिर प्रयास करें',
  'view.economic-calendar.select-all': 'सभी चुनें',
  'view.economic-calendar.select-aria': '{event} चुनें',
  'view.economic-calendar.impact-change-aria':
    '{impact} प्रभाव। बदलने के लिए क्लिक करें।',
  'view.economic-calendar.impact-changed-aria':
    '{impact} प्रभाव, आपके द्वारा सेट (कैलेंडर: {calendarImpact})। बदलने के लिए क्लिक करें।',
  'view.economic-calendar.impact-calendar-default': 'कैलेंडर डिफ़ॉल्ट',
  'view.economic-calendar.impact-save-failed': 'प्रभाव सहेजा नहीं जा सका।',
  'view.economic-calendar.forecast': 'पूर्वानुमान',
  'view.economic-calendar.previous': 'पिछला',
  'view.economic-calendar.actual': 'वास्तविक',
  'view.economic-calendar.import-success':
    '{imported} आयातित, {updated} अपडेट किए गए',
  'view.economic-calendar.import-failed': 'इवेंट आयात नहीं किए जा सके।',
  'view.economic-calendar.restore-missing-events':
    'गायब इवेंट पुनर्स्थापित करें ({count})',
  'economicCalendar.guide.main.intro.description':
    'यहाँ पूरे सप्ताह को देखें। Journalit आपकी साप्ताहिक समीक्षा को अपने आप अपडेट भी रख सकता है, इसलिए मैनुअल आयात वैकल्पिक है।',
  'economicCalendar.guide.main.filters.title': 'ये फ़िल्टर केवल इस कैलेंडर को बदलते हैं',
  'economicCalendar.guide.main.filters.description':
    'मुद्रा और प्रभाव फ़िल्टर यहाँ दिखाई देने और चुने जाने वाले इवेंट को सीमित करते हैं। वे आपके स्वचालित आयात नियमों को नहीं बदलते।',
  'economicCalendar.guide.impact.title': 'अपना प्रभाव स्वयं तय करें',
  'economicCalendar.guide.impact.description':
    'किसी इवेंट का प्रभाव बदलने के लिए उसके प्रभाव बिंदु पर क्लिक करें। Journalit उस इवेंट की हर आगामी रिलीज़ के लिए इसे याद रखता है।',
  'economicCalendar.guide.main.settings.title':
    'सेटिंग में स्वचालित आयात कॉन्फ़िगर करें',
  'economicCalendar.guide.main.settings.description':
    'मुद्राएँ, प्रभाव स्तर और अवकाश चुनने के लिए इस बटन का उपयोग करें, फिर स्वचालित आयात चालू करें। Journalit वर्तमान सप्ताह को आपकी साप्ताहिक समीक्षा में सिंक करता है और आपके द्वारा जानबूझकर हटाए गए इवेंट को दोबारा जोड़े बिना आयातित आँकड़े रिफ्रेश करता है।',
  'economicCalendar.guide.main.manual-import.title': 'मैनुअल आयात वैकल्पिक है',
  'economicCalendar.guide.main.manual-import.description':
    'दिखाई देने वाली पंक्तियाँ चुनें और एक बार के आयात के लिए इवेंट आयात करें का उपयोग करें। स्वचालित आयात चालू होने पर आपको हर सप्ताह ऐसा करने की आवश्यकता नहीं है।',
  'economicCalendar.guide.main.restore.title':
    'गायब कॉन्फ़िगर किए गए इवेंट पुनर्स्थापित करें',
  'economicCalendar.guide.main.restore.description':
    'आपके सहेजे गए स्वचालित आयात दायरे के इवेंट गायब होने पर यह बटन उपलब्ध होता है। सप्ताह फिर से पूरा होने पर यह दिखाई देता रहता है, लेकिन अक्षम रहता है।',
  'economicCalendar.guide.main.summary.title': 'एक बार सेट करें, फिर समीक्षा करें',
  'economicCalendar.guide.main.summary.description':
    'स्वचालित आयात कॉन्फ़िगर होने के बाद आपकी साप्ताहिक समीक्षा भरी रहती है। ब्राउज़ करने, एक बार का आयात करने या गायब इवेंट पुनर्स्थापित करने के लिए यहाँ लौटें।',
  'view.economic-calendar.pro-benefit': 'आपके साप्ताहिक नोट में उच्च-प्रभाव वाले इवेंट।',
  'view.economic-calendar.pro-benefit-trial': '14-दिन के निःशुल्क परीक्षण से शुरू करें।',
  'view.economic-calendar.sign-in': 'पहले से Pro है? साइन इन करें',
  'settings.economic-calendar.title': 'आर्थिक कैलेंडर',
  'settings.economic-calendar.description':
    'इस सप्ताह के आर्थिक इवेंट को आपके साप्ताहिक नोट के मुख्य इवेंट में अपने आप आयात करता है।',
  'settings.economic-calendar.auto-import': 'साप्ताहिक इवेंट अपने आप आयात करें',
  'settings.economic-calendar.auto-import-desc':
    'मौजूदा साप्ताहिक नोट को कैलेंडर फ़ीड के साथ सिंक रखता है।',
  'settings.economic-calendar.currencies': 'मुद्राएँ',
  'settings.economic-calendar.currencies-desc':
    'खाली छोड़ने पर सभी मुद्राएँ शामिल होंगी।',
  'settings.economic-calendar.impacts': 'प्रभाव स्तर',
  'settings.economic-calendar.impacts-desc': 'आयात करने के लिए प्रभाव स्तर चुनें।',
  'settings.economic-calendar.impacts-empty':
    'कोई रिलीज़ चयनित नहीं है। सक्षम होने पर छुट्टियाँ फिर भी इंपोर्ट की जा सकती हैं।',
  'settings.economic-calendar.include-holidays': 'अवकाश शामिल करें',
  'settings.economic-calendar.include-holidays-desc':
    'चुनी गई मुद्राओं के सार्वजनिक और बैंक अवकाश आयात करें।',
  'settings.economic-calendar.impact-overrides': 'आपके प्रभाव स्तर',
  'settings.economic-calendar.impact-overrides-desc':
    'वे इवेंट जिनका प्रभाव आपने कैलेंडर में बदला है। कैलेंडर का प्रभाव फिर से इस्तेमाल करने के लिए किसी को रीसेट करें।',
  'settings.economic-calendar.impact-overrides-reset-all': 'सभी रीसेट करें',
  'settings.economic-calendar.impact-overrides-reset': 'रीसेट करें',
  'settings.economic-calendar.impact-overrides-reset-aria':
    '{event} का प्रभाव रीसेट करें',
  'settings.economic-calendar.open-view': 'आर्थिक कैलेंडर खोलें',
  'settings.economic-calendar.open-view-desc':
    'इस सप्ताह के इवेंट देखें और चुनिंदा इवेंट आयात करें।',
  'settings.economic-calendar.pro-required':
    'स्वचालित कैलेंडर आयात के लिए Journalit Pro आवश्यक है।',
  'widget.key-events.currency-label': 'मुद्रा',
  'widget.key-events.time-label': 'समय',
  'widget.key-events.field-unset': 'सेट नहीं',
  'widget.key-events.open-calendar-aria': 'आर्थिक कैलेंडर खोलें',
  'widget.key-events.restore-auto-import':
    'स्वचालित रूप से आयात किए गए इवेंट पुनर्स्थापित करें',
  'widget.key-events.restore-missing-events': 'गायब इवेंट पुनर्स्थापित करें ({count})',
  'home.quick-links.economic-calendar': 'आर्थिक कैलेंडर',
  'navigation.items.nav-economic-calendar': 'आर्थिक कैलेंडर',
  'command.open-economic-calendar': 'आर्थिक कैलेंडर खोलें',

  'status-bar.update-available-branded': 'Journalit अपडेट करें',
  'status-bar.update-aria-label': 'Journalit {version} - देखने के लिए क्लिक करें',
  'update.available.ready': 'नया संस्करण तैयार है',
  'template.transformation.orphaned-content.header': 'पिछले लेआउट से सामग्री',
  'template.transformation.orphaned-content.desc1':
    'निम्नलिखित सामग्री नए लेआउट में फिट नहीं बैठती.',
  'template.transformation.orphaned-content.desc2':
    'इसे रिव्यू करें और ऊपर जोड़ें, या अगर अब ज़रूरत नहीं है तो हटा दें।',
  'template.editor.built-in': 'में निर्मित',
  'template.editor.unsaved-changes': 'सहेजे न गए परिवर्तन',

  'template.editor.built-in-notice':
    'अंतर्निहित लेआउट संपादित नहीं किए जा सकते. इस लेआउट को डुप्लिकेट करें या अनुकूलित करने के लिए एक नया बनाएं।',

  'template.editor.section-visibility': 'अनुभाग दृश्यता',
  'template.editor.trade-note-layout': 'ट्रेड नोट लेआउट',

  'template.editor.other-asset-types': 'अन्य',

  'template.editor.asset-type-add': 'एसेट टाइप',

  'template.editor.remove-asset-layout': 'एसेट लेआउट हटाएँ',

  'template.editor.nav-bar': 'नेविगेशन पट्टी',
  'template.editor.nav-bar-desc': 'ट्रेड टाइमलाइन और रिव्यू लिंक दिखाएँ',
  'template.editor.images': 'इमेज',
  'template.editor.images-desc': 'ट्रेड चार्ट छवियाँ दिखाएँ',
  'template.editor.image-layout': 'छवि लेआउट',
  'template.editor.image-layout-desc': 'छवियाँ एक-एक करके या सभी एक साथ दिखाएँ',
  'template.editor.image-layout-carousel': 'कैरोसेल',
  'template.editor.image-layout-stacked': 'स्टैक्ड',
  'template.editor.metrics': 'मेट्रिक्स',
  'template.editor.metrics-desc':
    'एंट्री, एग्जिट, अवधि दिखाएं और मीट्रिक कार्ड की योजना बनाएं',
  'template.editor.thesis': 'थीसिस',
  'template.editor.thesis-desc': 'ट्रेड थीसिस ब्लॉक दिखाएँ',
  'template.editor.missed-reason': 'मिस्ड ट्रेड कारण',
  'template.editor.missed-reason-desc': 'दिखाएँ कि मिस्ड ट्रेड क्यों नहीं लिया गया',
  'template.editor.metadata': 'मेटाडाटा',
  'template.editor.metadata-desc': 'अकाउंट्स, सेटअप्स और गलतियाँ दिखाएँ',
  'template.editor.metric-cards': 'मीट्रिक कार्ड',
  'template.editor.metadata-rows': 'मेटाडेटा पंक्तियाँ',
  'template.editor.note-sections': 'नोट सेक्शन',
  'template.editor.note-sections-desc':
    'नए ट्रेड नोट्स में ट्रेड के नीचे लिखे जाने वाले हेडर और टेक्स्ट, सभी एसेट प्रकारों के लिए। बाद में नोट में संपादित करें।',
  'template.editor.note-sections-zone-placeholder':
    'नए ट्रेड नोट्स में लिखा जाने वाला टेक्स्ट...',
  'template.editor.accounts': 'अकाउंट्स',
  'template.editor.setups': 'सेटअप्स',
  'template.editor.mistakes': 'गलतियाँ',
  'template.editor.tags': 'टैग्स',
  'template.editor.custom-fields': 'कस्टम फ़ील्ड्स',
  'template.editor.custom-fields-desc': '{count} कस्टम फ़ील्ड कॉन्फ़िगर किया गया',

  'template.editor.metric.position-size': 'पोजीशन आकार',
  'template.editor.metric.execution-breakdown': 'निष्पादन टूटना',
  'template.editor.metric.pnl': 'P&L',
  'template.editor.metric.r-multiple': 'आर एकाधिक',
  'template.editor.metric.costs': 'लागत',

  'template.editor.review-button': 'मार्क रिव्यूड बटन',
  'template.editor.review-button-desc':
    'ट्रेड को रिव्यूड के रूप में चिह्नित करने के लिए बटन दिखाएँ',
  'template.editor.rating': 'रेटिंग',
  'template.editor.rating-desc': 'ट्रेड को दी गई स्टार रेटिंग दिखाएँ',

  'csv.mapper.title': 'कॉलम को ट्रेड फ़ील्ड में मैप करें',
  'csv.mapper.subtitle': 'अपने कॉलमों का उनके द्वारा दर्शाए गए ट्रेड फ़ील्ड से मिलान करें।',
  'csv.mapper.do-not-import': 'इंपोर्ट न करें',
  'csv.mapper.required-badge': 'आवश्यक',
  'csv.mapper.required-label': 'आवश्यक',
  'csv.mapper.example': 'उदाहरण:',
  'csv.mapper.mode.title': 'हर पंक्ति क्या है?',
  'csv.mapper.mode.help':
    'जर्नल स्प्रेडशीट में आमतौर पर हर पंक्ति में एक बंद ट्रेड और P/L कॉलम होता है। ब्रोकर की ऑर्डर हिस्ट्री हर खरीद और बिक्री को अलग पंक्ति में दिखाती है।',

  'csv.mapper.tip.title': 'टिप: अतिरिक्त फ़ील्ड मैप करें',
  'csv.mapper.tip.desc':
    'ब्रोकरेज और प्रॉफिट_लॉस जैसे वैकल्पिक फ़ील्ड को मैप करने से इंपोर्ट गुणवत्ता में सुधार होता है। आप टैग, चित्र, सेटअप्स और गलतियों जैसे फ़ील्ड को सूचीबद्ध करने के लिए कई कॉलम भी मैप कर सकते हैं।',
  'csv.mapper.missing-fields': '{assetType} के लिए आवश्यक फ़ील्ड गुम:',
  'csv.mapper.summary.title': 'सारांश:',
  'csv.mapper.summary.of': 'का',
  'csv.mapper.summary.columns-mapped': 'कॉलम मैप किए गए',
  'csv.mapper.summary.all-mapped': 'सभी आवश्यक फ़ील्ड मैप किए गए',
  'csv.mapper.available-fields.title': 'उपलब्ध ट्रेड फ़ील्ड',
  'csv.mapper.available-fields.desc':
    'एसेट-विशिष्ट फ़ील्ड्स के विवरण के साथ कैटेगरी के अनुसार व्यवस्थित',

  'csv.template-import.label.share-code': 'कोड साझा करें',
  'csv.template-import.placeholder.share-code': 'JTT-v2-...',

  'csv.template-import.button.import': 'इंपोर्ट टेम्पलेट',

  'csv.template-import.error.import-failed': 'टेम्पलेट इंपोर्ट करने में विफल',

  'csv.export-template.label.share-code': 'कोड साझा करें',

  'csv.export-template.button.copied': 'नकल की गई!',
  'csv.export-template.button.copy': 'क्लिपबोर्ड पर कॉपी करें',
  'csv.mapper.field.symbol': 'सिंबल',
  'csv.mapper.field.direction': 'दिशा (लॉन्ग/शॉर्ट, Call/Put)',
  'csv.mapper.field.entry-time': 'एंट्री समय',
  'csv.mapper.field.exit-time': 'एग्जिट समय',
  'csv.mapper.field.entry-date': 'प्रवेश तिथि',
  'csv.mapper.field.exit-date': 'निकास तिथि',
  'csv.mapper.field.entry-price': 'एंट्री कीमत',
  'csv.mapper.field.exit-price': 'एग्जिट कीमत',
  'csv.mapper.field.quantity': 'क्वांटिटी',
  'csv.mapper.field.notes': 'नोट्स',
  'csv.mapper.field.order-id': 'ऑर्डर ID',
  'csv.mapper.field.account-id': 'अकाउंट आईडी',
  'csv.mapper.help.options-required': 'विकल्प ट्रेड्स के लिए आवश्यक',
  'csv.mapper.help.option-type-required': 'विकल्पों के लिए आवश्यक (कॉल या पुट)',
  'csv.mapper.help.contract-size':
    'विकल्प (आमतौर पर 100), वायदा या फॉरेक्स (प्रति लॉट इकाइयाँ, आमतौर पर 100,000) के लिए गुणक',
  'csv.mapper.help.order-id': 'आंशिक भरण एकत्र करने के लिए उपयोग किया जाता है',
  'csv.mapper.help.asset-types': 'स्टॉक, विकल्प, वायदा, विदेशी मुद्रा, क्रिप्टो',
  'csv.mapper.help.status': 'ट्रेड स्थिति: खुला या बंद',
  'csv.mapper.help.entry-date':
    'तारीख कॉलम जब समय अलग कॉलम में हो; उस कॉलम को प्रवेश समय के रूप में मैप करें',
  'csv.mapper.help.exit-date':
    'निकास तिथि जब वह निकास समय से अलग हो; मैप न करने पर प्रवेश तिथि उपयोग होती है',
  'csv.mapper.category.required': 'आवश्यक फील्ड्स',
  'csv.mapper.category.optional-core': 'वैकल्पिक कोर फ़ील्ड',
  'csv.mapper.category.identifiers': 'पहचानकर्ता',
  'csv.mapper.category.other': 'अन्य',
  'csv.mapper.category.options': 'विकल्प फ़ील्ड',
  'csv.mapper.category.futures': 'वायदा क्षेत्र',

  'csv.broker.remove-favorite-aria': 'पसंदीदा से हटाएँ',
  'csv.broker.set-favorite-aria': 'पसंदीदा के रूप में सेट करें',

  'csv.account-selector.favorite.remove': 'पसंदीदा से हटाएँ',
  'csv.account-selector.favorite.set': 'पसंदीदा के रूप में सेट करें',

  'csv.results.failed-to-import-prefix': 'इंपोर्ट में विफल',
  'csv.results.failed-to-import-suffix': 'पंक्तियाँ (नीचे विवरण देखें)',
  'csv.results.pending-local-writes':
    '{count} ट्रेड नोट लिखना अभी भी लंबित है। Journalit पूर्ण लेखन का समाधान करेगा और अधूरे अनुमानों को पुनर्सेटअप के लिए उपलब्ध छोड़ देगा।',
  'csv.results.pending-title': 'इंपोर्ट अभी भी सिंक हो रहा है',

  'image.uploader.paste-title': 'क्लिपबोर्ड से मीडिया चिपकाएँ (Ctrl+V)',
  'image.uploader.pasting': 'चिपकाया जा रहा है...',
  'image.uploader.paste': 'पेस्ट करें',
  'image.uploader.drop-or': 'छवि छोड़ें या',
  'image.uploader.drop-release': 'जोड़ने के लिए छोड़ें',
  'image.uploader.upload': 'अपलोड करें',
  'image.uploader.paste-link': 'छवि या चार्ट का लिंक पेस्ट करें',
  'image.uploader.url-placeholder': 'मीडिया URL या फ़ाइल पथ चिपकाएँ...',
  'image.uploader.url-input-aria': 'मीडिया यूआरएल इनपुट',
  'image.uploader.file-upload-aria': 'फ़ाइल से अपलोड करें',
  'image.uploader.paste-clipboard-aria': 'क्लिपबोर्ड से चिपकाएँ',
  'image.uploader.error-invalid-url':
    'अमान्य मीडिया यूआरएल या फ़ाइल पथ. कृपया एक समर्थित छवि/वीडियो यूआरएल, वॉल्ट मीडिया पथ, या एक्सकैलिड्रॉ लिंक दर्ज करें।',
  'image.uploader.error-save-failed':
    '{name} सहेजा नहीं जा सका। कृपया फिर से प्रयास करें।',
  'image.uploader.error-unsupported-file':
    '{name} समर्थित छवि या वीडियो फ़ाइल नहीं है।',
  'image.uploader.error-add-failed':
    'इस नोट में मीडिया नहीं जोड़ा जा सका। कृपया फिर से प्रयास करें।',
  'image.viewer.alt-default': 'इमेज',
  'image.viewer.description-default': 'मीडिया प्रिव्यू',

  'image.viewer.title-fullscreen': 'पूर्णस्क्रीन देखने के लिए क्लिक करें',

  'image.viewer.delete-button': 'मीडिया हटाएँ',
  'image.viewer.nav-prev': 'पिछली छवि',
  'image.viewer.nav-next': 'अगली छवि',
  'image.viewer.zoom-in-hint': 'ज़ूम इन करने के लिए पिंच करें या क्लिक करें',
  'image.viewer.zoom-out-hint': '{scale}x (ज़ूम आउट करने के लिए चुटकी या क्लिक करें)',

  'image.youtube.unavailable-title': 'YouTube वीडियो',

  'image.youtube.unavailable-description': 'निजी या अनुपलब्ध',

  'image.youtube.open': 'YouTube पर खोलें',

  'image.viewer.close-aria': 'फ़ुलस्क्रीन बंद करें',
  'image.viewer.copy-image': 'नकल छवि',

  'image.viewer.copied': 'कॉपी किया गया',
  'image.viewer.copy-failed': 'छवि को क्लिपबोर्ड पर कॉपी करने में विफल',
  'image.viewer.copy-unsupported':
    'इस परिवेश में छवि क्लिपबोर्ड प्रतिलिपि समर्थित नहीं है',
  'media.viewer.video-controls': 'वीडियो नियंत्रण',
  'media.viewer.play-video': 'वीडियो चलाएं',
  'media.viewer.pause-video': 'वीडियो रोकें',
  'media.viewer.mute-video': 'वीडियो म्यूट करें',
  'media.viewer.unmute-video': 'वीडियो अनम्यूट करें',
  'media.viewer.volume': 'वॉल्यूम',
  'media.viewer.back-5': '5 सेकंड पीछे',
  'media.viewer.forward-5': '5 सेकंड आगे बढ़ाएँ',
  'media.viewer.timeline': 'वीडियो टाइमलाइन',

  'image.carousel.no-images': 'प्रदर्शित करने के लिए कोई छवियाँ नहीं',
  'image.carousel.prev': 'पिछली छवि',
  'image.carousel.next': 'अगली छवि',
  'image.carousel.image-alt': '{prefix} {index}',
  'image.carousel.thumbnail-alt': 'थंबनेल {index}',
  'paste.notice.image-pasted': 'छवि सफलतापूर्वक चिपकाई गई',
  'paste.notice.images-pasted': '{count} छवियाँ सफलतापूर्वक चिपकाई गईं',
  'paste.error.clipboard-not-supported': 'क्लिपबोर्ड एपीआई समर्थित नहीं है',
  'paste.error.clipboard-empty': 'चिपकाने के लिए क्लिपबोर्ड में कुछ नहीं मिला',
  'paste.error.file-size-exceeds': 'फ़ाइल का आकार {size}MB सीमा से अधिक है',
  'paste.error.no-images-found':
    'क्लिपबोर्ड में कोई चित्र नहीं मिला. पहले एक छवि कॉपी करने का प्रयास करें.',
  'paste.error.permission-denied': 'अनुमति नहीं मिली',

  'datepicker.button.clear': 'साफ़ करें',
  'datepicker.button.today': 'आज',
  'datepicker.button.now': 'अब',
  'datepicker.aria.hour': 'घंटा',
  'datepicker.aria.minute': 'मिनट',
  'datepicker.aria.second': 'सेकंड',
  'datepicker.aria.previous-month': 'पिछला महीना',
  'datepicker.aria.next-month': 'अगला महीना',
  'datepicker.placeholder.day': 'DD',
  'datepicker.placeholder.month': 'MM',
  'datepicker.placeholder.year': 'YY',
  'datepicker.placeholder.hour': 'HH',
  'datepicker.placeholder.minute': 'MM',
  'datepicker.placeholder.second': 'SS',
  'common.loading': 'लोड हो रहा है...',
  'common.error': 'त्रुटि',
  'common.section-error': 'इस अनुभाग में एक त्रुटि हुई।',
  'common.retry': 'पुनः प्रयास करें',

  'common.warning': 'चेतावनी',
  'common.info': 'Info',
  'common.yes': 'हाँ',
  'common.no': 'नहीं',

  'common.select-option': 'एक विकल्प चुनें',

  'common.none': 'कोई नहीं',
  'common.other': 'अन्य',
  'common.breakdown': 'ब्रेकडाउन',
  'common.na': 'N/A',
  'common.unknown': 'अज्ञात',
  'common.unknown-error': 'अज्ञात त्रुटि',
  'common.all': 'सभी',
  'common.select-all': 'सभी चुनें',
  'common.n-types': '{count} प्रकार',
  'common.select-item': '{item} चुनें',
  'common.header': 'हेडर',

  'common.days': 'दिन',
  'common.week': 'सप्ताह',
  'common.weeks': 'सप्ताह',
  'common.month': 'महीना',
  'common.months': 'महीने',
  'common.year': 'साल',
  'common.years': 'साल',
  'common.quarter': 'क्वार्टर',
  'common.quarters': 'क्वार्टर',

  'common.best': 'सर्वश्रेष्ठ',
  'common.worst': 'सबसे खराब',

  'common.trade': 'ट्रेड',
  'common.trades': 'ट्रेड्स',

  'common.enabled': 'सक्षम',
  'common.disabled': 'अक्षम',
  'common.color.gray': 'ग्रे',
  'common.color.red': 'लाल',
  'common.color.orange': 'नारंगी',
  'common.color.yellow': 'पीला',
  'common.color.label': 'रंग',
  'common.color.default': 'डिफ़ॉल्ट',
  'common.day.monday': 'सोमवार',
  'common.day.tuesday': 'मंगलवार',
  'common.day.wednesday': 'बुधवार',
  'common.day.thursday': 'गुरुवार',
  'common.day.friday': 'शुक्रवार',
  'common.day.saturday': 'शनिवार',
  'common.day.sunday': 'रविवार',
  'common.day.all-week': 'पूरा सप्ताह',
  'common.month.january': 'जनवरी',
  'common.month.february': 'फरवरी',
  'common.month.march': 'मार्च',
  'common.month.april': 'अप्रैल',
  'common.month.may': 'मई',
  'common.month.june': 'जून',
  'common.month.july': 'जुलाई',
  'common.month.august': 'अगस्त',
  'common.month.september': 'सितंबर',
  'common.month.october': 'अक्टूबर',
  'common.month.november': 'नवंबर',
  'common.month.december': 'दिसंबर',
  'common.score.poor': 'कमज़ोर',
  'common.score.below-average': 'औसत से कम',
  'common.score.average': 'औसत',
  'common.score.strong': 'मज़बूत',
  'common.score.excellent': 'उत्कृष्ट',
  'chart.tooltip.pnl': 'P&L',
  'chart.tooltip.peak-equity': 'पीक रियलाइज़्ड P&L',
  'chart.tooltip.episode-start': 'ड्रॉडाउन एपिसोड की शुरुआत',
  'chart.tooltip.underwater-days': 'ड्रॉडाउन में समय',
  'chart.tooltip.underwater-trades': 'ड्रॉडाउन में ट्रेड्स',

  'chart.tooltip.drawdown-amount': 'ड्रॉडाउन राशि',
  'chart.tooltip.drawdown-percent': 'ड्रॉडाउन {basis} का %',
  'chart.tooltip.percent-basis': 'प्रतिशत आधार',
  'chart.tooltip.trade-pnl': 'ट्रेड P&L',

  'chart.tooltip.accounts-list': '{accounts}',
  'chart.tooltip.more-accounts': '+{count} अधिक',
  'chart.loading': 'चार्ट लोड हो रहा है...',
  'chart.label.pnl': 'P&L',
  'chart.legend.entry': 'एंट्री',
  'chart.legend.exit': 'एग्जिट',
  'chart.legend.trade': 'ट्रेड',
  'calendar.day.mon': 'सोम',
  'calendar.day.tue': 'मंगल',
  'calendar.day.wed': 'बुध',
  'calendar.day.thu': 'गुरु',
  'calendar.day.fri': 'शुक्र',
  'calendar.day.sat': 'शनि',
  'calendar.day.sun': 'रवि',
  'calendar.month.jan': 'जन',
  'calendar.month.feb': 'फर',
  'calendar.month.mar': 'मार्च',
  'calendar.month.apr': 'अप्रैल',
  'calendar.month.may': 'मई',
  'calendar.month.jun': 'जून',
  'calendar.month.jul': 'जुल',
  'calendar.month.aug': 'अग',
  'calendar.month.sep': 'सित',
  'calendar.month.oct': 'अक्टू',
  'calendar.month.nov': 'नव',
  'calendar.month.dec': 'दिस',
  'calendar.legend.less': 'कम',
  'calendar.legend.more': 'अधिक',

  'settings.ftp.title': 'एफ़टीपी क्रेडेंशियल',
  'settings.ftp.title-metatrader': 'MetaTrader के लिए एफ़टीपी क्रेडेंशियल',
  'settings.ftp.loading': 'एफ़टीपी क्रेडेंशियल लोड हो रहा है...',
  'settings.ftp.info-message':
    'MetaTrader के FTP प्रकाशन सेटिंग्स को कॉन्फ़िगर करने के लिए इन क्रेडेंशियल्स का उपयोग करें:',
  'settings.ftp.label.server': 'एफ़टीपी सर्वर:',
  'settings.ftp.label.login': 'एफ़टीपी लॉगिन:',
  'settings.ftp.label.password': 'एफ़टीपी पासवर्ड:',
  'settings.ftp.aria.copy-server': 'एफ़टीपी सर्वर की प्रतिलिपि बनाएँ',
  'settings.ftp.aria.copy-login': 'एफ़टीपी लॉगिन कॉपी करें',
  'settings.ftp.aria.copy-password': 'पासवर्ड कॉपी करें',
  'settings.ftp.aria.password-unavailable': 'कॉपी करने के लिए पासवर्ड उपलब्ध नहीं है',
  'settings.ftp.aria.password-hidden': 'पासवर्ड छिपा हुआ',
  'settings.ftp.aria.hide-password': 'पासवर्ड छिपाएं',
  'settings.ftp.aria.show-password': 'पासवर्ड दिखाए',
  'settings.ftp.notice.password-masked':
    'पासवर्ड संग्रहीत है लेकिन देखने/कॉपी करने के लिए उपलब्ध नहीं है। नया पासवर्ड पाने के लिए पासवर्ड रीसेट करें।',
  'settings.ftp.notice.password-save':
    'इस पासवर्ड को सुरक्षित रूप से सेव करें. इसे बाद में पुनः प्राप्त नहीं किया जा सकता.',
  'settings.ftp.button.reset': 'एफ़टीपी पासवर्ड रीसेट करें',
  'settings.ftp.button.resetting': 'पासवर्ड रीसेट किया जा रहा है...',
  'settings.ftp.reset-hint': 'नया FTP पासवर्ड जनरेट करने के लिए इस बटन पर क्लिक करें।',
  'settings.ftp.instructions.title': 'MetaTrader 4 सेटअप निर्देश:',
  'settings.ftp.instructions.step1': 'MetaTrader 4 (MT4) खोलें',
  'settings.ftp.instructions.step2': 'शीर्ष पर "टूल्स" मेनू पर क्लिक करें',
  'settings.ftp.instructions.step3': '"विकल्प" चुनें',
  'settings.ftp.instructions.step4':
    '"एफ़टीपी" टैब पर जाएँ और ऊपर दिखाए गए एफ़टीपी सर्वर, लॉगिन और पासवर्ड दर्ज करें',
  'settings.ftp.instructions.step5': '"निष्क्रिय मोड" सक्षम करें',
  'settings.ftp.instructions.step6':
    'एफ़टीपी के माध्यम से रिपोर्ट का स्वचालित प्रकाशन सक्षम करें और ताज़ा अंतराल को 60 मिनट पर सेट करें',
  'settings.ftp.no-credentials':
    'कोई एफ़टीपी क्रेडेंशियल नहीं मिला. उन्हें उत्पन्न करने के लिए उपरोक्त अनुभाग में "एफ़टीपी क्रेडेंशियल बनाएं" पर क्लिक करें।',
  'settings.ftp.error.reset-failed': 'पासवर्ड रीसेट करने में विफल',

  'settings.auth.sign-in-up': 'प्रवेश या साइन अप',
  'settings.auth.sign-out': 'साइन आउट',

  'settings.auth.your-plan': 'तुम्हारी योजना',
  'settings.auth.status-signed-in': 'साइन इन है',
  'settings.auth.not-signed-in': 'साइन इन नहीं है',
  'settings.auth.signed-out-desc':
    'Trade Sync, Trade Import, Economic Calendar और MCP का उपयोग करने के लिए साइन इन करें।',
  'settings.auth.plan-includes-pro': 'Pro में शामिल',
  'settings.auth.plan-includes-free': 'Free में शामिल',
  'settings.auth.first-trade-import':
    '{tradeImport} · पहला इंपोर्ट मुफ़्त, उसके बाद Pro ज़रूरी',
  'settings.auth.plan-includes-enterprise': 'Enterprise में शामिल',

  'settings.auth.manage-subscription': 'सदस्यता प्रबंधित करें',
  'payment-recovery.grace':
    'भुगतान विफल रहा। Pro {date} तक सक्रिय रहेगा। Pro बनाए रखने के लिए अपनी भुगतान विधि अपडेट करें।',
  'payment-recovery.no-access':
    'भुगतान विफल रहा। Pro वापस पाने के लिए अपना कार्ड अपडेट करें।',
  'payment-recovery.paused':
    'भुगतान पूरा न होने के कारण आपकी सदस्यता रोक दी गई है। Pro फिर से शुरू करने के लिए अपनी भुगतान विधि अपडेट करें।',
  'payment-recovery.action': 'भुगतान विधि अपडेट करें',
  'payment-recovery.home-notice': 'भुगतान विफल रहा। Pro {date} को समाप्त होगा।',
  'payment-recovery.home-notice-action': 'भुगतान ठीक करें',

  'settings.tab.journal-setup': 'जर्नल',
  'settings.page.reviews.title': 'रिव्यू लेआउट, लक्ष्य और चेकलिस्ट',
  'settings.page.reviews.desc':
    'लेआउट, आवर्ती लक्ष्यों और चेकलिस्ट के लिए पूरी रिव्यू सेटिंग्स खोलें।',
  'settings.page.trade-sync.desc':
    'ब्रोकर सिंक प्रदाता, FTP क्रेडेंशियल, खाता प्रबंधन, डायग्नोस्टिक्स और सिंक सूचना प्राथमिकताएँ खोलें।',
  'settings.page.advanced.desc':
    'जर्नल फ़ोल्डर, इमेज पाथ रखरखाव, सेटिंग्स बैकअप, इम्पोर्ट, एक्सपोर्ट और रीसेट।',
  'settings.page.mcp-access.desc':
    'MCP के ज़रिए जोड़े गए AI ऐप को यह वॉल्ट इस्तेमाल करने दें, चुनें कि किन बदलावों के लिए आपकी मंज़ूरी चाहिए, और एजेंट गतिविधि देखें।',

  'settings.reviews.template-builder': 'लेआउट निर्माता',
  'settings.reviews.template-builder-desc':
    'अपने लेआउट विज़ुअली बनाएं, संपादित करें और प्रबंधित करें। बिल्डर व्यू आपको वास्तविक समय में अनुभागों को खींचने और छोड़ने, विकल्पों को कॉन्फ़िगर करने और आपके लेआउट को प्रिव्यू करने की अनुमति देता है।',
  'settings.reviews.open-builder': 'लेआउट बिल्डर खोलें',
  'settings.reviews.open-location': 'समीक्षा नोट्स यहाँ खोलें',
  'settings.reviews.open-location-desc':
    'दाईं ओर का पैनल आपके मौजूदा व्यू को समीक्षा के साथ दिखाता रहता है।',
  'settings.reviews.open-location.tab': 'नया टैब',
  'settings.reviews.open-location.right-pane': 'दाईं ओर पैनल',
  'settings.general.review-links-new-tab': 'समीक्षा विजेट लिंक नए टैब में खोलें',
  'settings.general.review-links-new-tab-desc':
    'बंद होने पर, लिंक वर्तमान टैब को बदल देते हैं।',
  'settings.reviews.recurring-goals': 'आवर्ती लक्ष्य',
  'settings.reviews.recurring-goals-desc':
    'उन लक्ष्यों को परिभाषित करें जो प्रत्येक नए रिव्यू पर स्वचालित रूप से दिखाई देते हैं। रिव्यू बनने पर इन्हें कॉपी किया जाता है, और प्रति-रिव्यू संपादित किया जा सकता है।',
  'settings.reviews.daily-goals': 'दैनिक लक्ष्य',
  'settings.reviews.daily-goal-placeholder': 'एक आवर्ती दैनिक लक्ष्य जोड़ें...',
  'settings.reviews.weekly-goals': 'साप्ताहिक लक्ष्य',
  'settings.reviews.weekly-goal-placeholder': 'एक आवर्ती साप्ताहिक लक्ष्य जोड़ें...',
  'settings.reviews.checklist': 'DRC चेकलिस्ट',
  'settings.reviews.checklist-desc':
    'चेकलिस्ट आइटम को परिभाषित करें जो स्वचालित रूप से प्रत्येक नए दैनिक रिपोर्ट कार्ड पर दिखाई देते हैं। इन्हें बनाए जाने पर प्रत्येक DRC में कॉपी किया जाता है, और प्रति दिन संपादित किया जा सकता है।',
  'settings.reviews.checklist-placeholder': 'एक चेकलिस्ट आइटम जोड़ें...',
  'settings.reviews.weekly-checklist': 'साप्ताहिक चेकलिस्ट',
  'settings.reviews.weekly-checklist-desc':
    'चेकलिस्ट आइटम को परिभाषित करें जो स्वचालित रूप से प्रत्येक नए वीकली रिव्यू पर दिखाई देते हैं। इन्हें बनाए जाने पर प्रत्येक साप्ताहिक रिव्यू में कॉपी किया जाता है, और प्रति सप्ताह संपादित किया जा सकता है।',
  'settings.reviews.weekly-checklist-placeholder':
    'एक साप्ताहिक चेकलिस्ट आइटम जोड़ें...',
  'settings.reviews.auto-create': 'स्वचालित रूप से रिव्यू बनाएं',
  'settings.reviews.global-auto-create': 'ग्लोबल ऑटो-क्रिएट रिव्यूज़',
  'settings.reviews.global-auto-create-desc':
    'जब संबंधित अवधि का पहला ट्रेड रिकॉर्ड किया जाता है तो स्वचालित रूप से रिव्यू बनाएं। यह सेटिंग दैनिक, साप्ताहिक, मासिक, त्रैमासिक और वार्षिक रिव्यू पर लागू होती है।',
  'settings.reviews.auto-create-drc-nav-desc':
    'किसी ऐसे दिन पर नेविगेट करते समय स्वचालित रूप से एक नया दैनिक रिपोर्ट कार्ड बनाएं जिसमें कोई नहीं है',
  'settings.reviews.auto-create-weekly-nav-desc':
    'किसी ऐसे सप्ताह में नेविगेट करते समय स्वचालित रूप से एक नया वीकली रिव्यू बनाएं जिसमें कोई नहीं है',
  'settings.reviews.auto-create-monthly-nav-desc':
    'किसी ऐसे महीने में नेविगेट करते समय स्वचालित रूप से एक नया मंथली रिव्यू बनाएं जिसमें कोई नहीं है',
  'settings.reviews.auto-create-quarterly-nav-desc':
    'किसी ऐसे क्वार्टर में नेविगेट करते समय स्वचालित रूप से एक नया क्वार्टरली रिव्यू बनाएं जहां कोई नहीं है',
  'settings.reviews.auto-create-yearly-nav-desc':
    'किसी ऐसे वर्ष में नेविगेट करते समय स्वचालित रूप से एक नया इयरली रिव्यू बनाएं जिसमें कोई वर्ष नहीं है',

  'settings.reviews.notice.builder-not-found': 'लेआउट बिल्डर कमांड नहीं मिला',

  'library.type.drc': 'DRC',
  'library.type.weekly': 'साप्ताहिक',
  'library.type.monthly': 'मासिक',
  'library.type.quarterly': 'त्रैमासिक',
  'library.type.yearly': 'सालाना',
  'library.type.trade': 'ट्रेड',
  'library.error.invalid-share-code': 'अमान्य शेयर कोड',
  'library.notice.import-success': 'लेआउट "{name}" इंपोर्ट किया गया सफलतापूर्वक!',
  'library.error.import-failed': 'लेआउट इंपोर्ट करने में विफल',
  'library.notice.select-template': 'कृपया एक्सपोर्ट के लिए एक लेआउट चुनें',
  'library.notice.template-not-found': 'लेआउट नहीं मिला',
  'library.notice.code-generated': 'शेयर कोड जनरेट हुआ!',
  'library.error.export-failed': 'लेआउट एक्सपोर्ट करने में विफल',
  'library.error.export-too-large':
    'यह लेआउट शेयर कोड के रूप में एक्सपोर्ट करने के लिए बहुत बड़ा है।',
  'library.notice.copied': 'शेयर कोड क्लिपबोर्ड पर कॉपी किया गया!',
  'library.error.copy-failed': 'क्लिपबोर्ड पर कॉपी करने में विफल',
  'library.title.import': 'लेआउट इंपोर्ट करें',
  'library.desc.import':
    'किसी अन्य उपयोगकर्ता के लेआउट को इंपोर्ट पर JRT शेयर कोड चिपकाएँ।',
  'library.label.share-code': 'कोड साझा करें',
  'library.placeholder.import-code': 'यहां JRT-...शेयर कोड चिपकाएं',
  'library.button.validating': 'सत्यापन किया जा रहा है...',
  'library.button.validate': 'मान्य',
  'library.button.import': 'लेआउट इंपोर्ट करें',
  'library.preview.valid': 'वैध लेआउट',
  'library.preview.invalid': 'अमान्य शेयर कोड',
  'library.title.export': 'लेआउट एक्सपोर्ट करें',
  'library.desc.export':
    'एक शेयर कोड जनरेट करने के लिए एक लेआउट का चयन करें जिसे अन्य लोग इंपोर्ट कर सकते हैं।',
  'library.empty.title': 'एक्सपोर्ट के लिए कोई कस्टम लेआउट नहीं।',
  'library.empty.hint':
    'पहले रिव्यू या ट्रेड लेआउट टैब में एक कस्टम लेआउट बनाएं, फिर इसे साझा करने के लिए यहां वापस आएं।',
  'library.label.select-template': 'लेआउट चुनें',
  'library.option.select-template': '-- एक लेआउट चुनें --',
  'library.button.generate-code': 'शेयर कोड जनरेट करें',
  'library.button.copy-code': 'क्लिपबोर्ड पर कॉपी करें',

  'shared.empty-state.message': 'कोई डेटा मौजूद नहीं',

  'account.settings.modal.title': 'अकाउंट डैशबोर्ड सेटिंग्स',
  'account.settings.notice.name-empty': 'अकाउंट प्रकार का नाम रिक्त नहीं हो सकता',
  'account.settings.notice.type-exists': 'अकाउंट प्रकार "{name}" पहले से मौजूद है',
  'account.settings.notice.reserved-name':
    '"{name}" एक आरक्षित अकाउंट प्रकार का नाम है',
  'account.settings.notice.type-added':
    'अकाउंट प्रकार "{name}" सफलतापूर्वक जोड़ा गया',
  'account.settings.notice.add-error': 'अकाउंट प्रकार जोड़ने में त्रुटि।',
  'account.settings.notice.cannot-delete-archived':
    '"संग्रहीत" अकाउंट प्रकार को हटाया नहीं जा सकता - यह अकाउंट्स को संग्रहीत करने के लिए आरक्षित है',
  'account.settings.notice.analyze-error':
    'अकाउंट प्रकार के उपयोग का विश्लेषण करने में त्रुटि',
  'account.settings.notice.cannot-delete-has-accounts':
    '"{name}" को हटाया नहीं जा सकता - इसमें {count} संबद्ध अकाउंट्स है। माइग्रेशन सुविधा जल्द ही आ रही है.',
  'account.settings.notice.saved': 'अकाउंट डैशबोर्ड सेटिंग्स सफलतापूर्वक सहेजा गया',
  'account.settings.notice.save-error': 'सेटिंग्स को सहेजने में त्रुटि।',
  'account.settings.notice.migration-target-required':
    'कृपया पुन:असाइनमेंट के लिए लक्ष्य अकाउंट प्रकार का चयन करें',
  'account.settings.notice.migration-failed': 'माइग्रेशन विफल।',
  'account.settings.notice.type-deleted':
    'अकाउंट प्रकार "{name}" सफलतापूर्वक हटा दिया गया',
  'account.settings.notice.type-deleted-with-cleanup':
    'अकाउंट प्रकार "{name}" सफलतापूर्वक हटाया गया (साफ किया गया: {actions})',
  'account.settings.notice.migration-error': 'माइग्रेशन के दौरान त्रुटि।',
  'account.settings.notice.delete-error': 'अकाउंट प्रकार को हटाने में त्रुटि।',
  'account.settings.notice.migration-no-targets':
    'अकाउंट्स को माइग्रेट नहीं किया जा सकता - कोई अन्य अकाउंट प्रकार उपलब्ध नहीं है। पहले एक नया अकाउंट प्रकार बनाएं।',
  'account.settings.notice.type-deleted-migrated':
    'अकाउंट प्रकार "{name}" सफलतापूर्वक हटाया गया। {count} अकाउंट्स {action}',
  'account.settings.operation.type-deletion': 'अकाउंट प्रकार विलोपन',
  'account.settings.migration.error.target-required':
    'पुन:असाइनमेंट के लिए लक्ष्य प्रकार आवश्यक है',
  'account.settings.migration.error.invalid-option': 'अमान्य माइग्रेशन विकल्प',
  'account.settings.unnamed-account': 'अनाम अकाउंट',
  'account.settings.migration.title': 'हटाने से पहले अकाउंट्स माइग्रेट करें',
  'account.settings.migration.warning':
    'आप "{name}" को हटाने वाले हैं जिसमें {count} संबद्ध अकाउंट्स है।',
  'account.settings.migration.instruction':
    'अकाउंट प्रकार को हटाए जाने से पहले इन अकाउंट को संभाला जाना चाहिए:',
  'account.settings.migration.more-accounts': '... और {count} और अधिक',
  'account.settings.migration.choose-option': 'चुनें कि इन अकाउंट को कैसे संभालना है:',
  'account.settings.migration.option.reassign.title':
    'भिन्न प्रकार के लिए पुन: असाइन करें',
  'account.settings.migration.option.reassign.desc':
    'सभी अकाउंट को किसी अन्य अकाउंट प्रकार में ले जाएँ',
  'account.settings.migration.target-type.label': 'लक्ष्य अकाउंट प्रकार:',
  'account.settings.migration.option.archive.title': 'पुरालेख अकाउंट्स',
  'account.settings.migration.option.archive.desc':
    'सभी अकाउंट्स को "संग्रहीत" स्थिति में ले जाएँ',
  'account.settings.migration.option.delete.title': 'हटाने के लिए चिह्नित करें',
  'account.settings.migration.option.delete.desc':
    'सभी अकाउंट को हटाए गए के रूप में चिह्नित करें',
  'account.settings.migration.button.migrate': 'माइग्रेट करें और प्रकार हटाएं',
  'account.settings.migration.button.migrating': 'पलायन...',
  'account.settings.migration.action.reassigned': '"{target}" को पुनः सौंपा गया',
  'account.settings.migration.action.archived': 'संग्रहीत स्थिति में ले जाया गया',
  'account.settings.migration.action.deleted': 'हटाने के लिए चिह्नित किया गया',
  'account.settings.delete.title': 'अकाउंट प्रकार हटाएँ',
  'account.settings.delete.confirm-question':
    'क्या आप वाकई अकाउंट प्रकार "{name}" को हटाना चाहते हैं?',
  'account.settings.delete.impact-analysis': 'प्रभाव विश्लेषण:',
  'account.settings.delete.affected-accounts': '⚠️ {count} अकाउंट प्रभावित:',
  'account.settings.delete.migration-notice':
    'ध्यान दें: हटाने से पहले इन अकाउंट को एक अलग अकाउंट प्रकार में पुन: असाइन करने की आवश्यकता होगी।',
  'account.settings.delete.no-affected':
    '✅ कोई भी अकाउंट इस अकाउंट प्रकार का उपयोग नहीं कर रहा है',
  'account.settings.delete.cleanup-title': 'सेटिंग्स जिसे साफ़ किया जाएगा:',
  'account.settings.delete.cleanup.excluded':
    '✓ बहिष्कृत अकाउंट प्रकारों से हटाया गया',
  'account.settings.delete.cleanup.order': '✓ प्रदर्शन क्रम से हटा दिया गया',
  'account.settings.delete.cleanup.withdrawals': '✓ निकासी से हटाया गया सेटिंग्स',
  'account.settings.delete.cleanup.none': 'कोई सेटिंग्स सफ़ाई की आवश्यकता नहीं है',
  'account.settings.delete.button.setup-migration': 'माइग्रेशन सेट करें',
  'account.settings.delete.button.delete': 'अकाउंट प्रकार हटाएँ',
  'account.settings.delete.button.deleting': 'हटाया जा रहा है...',
  'account.settings.section.available-types.title': 'उपलब्ध अकाउंट प्रकार',
  'account.settings.section.available-types.desc':
    'आपके सिस्टम में वर्तमान अकाउंट प्रकार।',
  'account.settings.section.available-types.placeholder':
    'अकाउंट प्रकार का नाम दर्ज करें...',
  'account.settings.section.available-types.add-aria': 'नया अकाउंट प्रकार जोड़ें',
  'account.settings.section.available-types.delete-aria': '{name} हटाएं',
  'account.settings.section.available-types.empty':
    'कोई कस्टम अकाउंट प्रकार परिभाषित नहीं है।',
  'account.settings.section.inclusion.title': 'डैशबोर्ड अकाउंट प्रकार',
  'account.settings.section.inclusion.desc':
    'चुनें कि डैशबोर्ड आंकड़ों में कौन से अकाउंट प्रकार दिखाई देते हैं, क्या निकासी की गिनती होती है, और उनका प्रदर्शन क्रम क्या है।',
  'account.settings.section.inclusion.include-dashboard': 'डैशबोर्ड आँकड़ों में',
  'account.settings.section.inclusion.include-withdrawals': 'निकासी',
  'account.settings.section.inclusion.empty':
    'कॉन्फ़िगर करने के लिए कोई अकाउंट प्रकार उपलब्ध नहीं है।',

  'account.settings.section.order.move-up': 'ऊपर ले जाएँ',
  'account.settings.section.order.move-down': 'नीचे ले जाएँ',
  'account.settings.button.save': 'सेटिंग्स सहेजें',
  'account.settings.button.saving': 'सहेजा जा रहा है...',

  'backend.title': 'ट्रेड सिंक',
  'backend.description':
    'अपने वॉल्ट को अपने आप अपडेट रखने के लिए समर्थित ब्रोकरों के लिए Trade Sync सेट करें।',

  'trade-sync.gate.pro.description':
    'Trade Sync एक प्रो फीचर है। जारी रखने के लिए अपग्रेड करें.',

  'trade-sync.gate.feature-unavailable.title': 'सुविधा अनुपलब्ध',
  'trade-sync.gate.feature-unavailable.description':
    'यह सिंक सुविधा आपके Pro अकाउंट के लिए सक्षम नहीं है। यदि यह बनी रहती है तो अपनी स्थिति ताज़ा करें या सहायता से संपर्क करें।',
  'trade-sync.trial.title': 'अपने ट्रेडिंग जर्नल को स्वचालित करें',
  'trade-sync.trial.description': 'Journalit प्रो के साथ सप्ताह में 7 घंटे तक बचाएं।',
  'trade-sync.trial.cta': 'अपना 14-दिवसीय निःशुल्क परीक्षण प्रारंभ करें',
  'trade-sync.trial.existing-subscriber': 'पहले से सब्सक्राइब है? साइन इन करें',
  'trade-sync.trial.eligibility': 'निःशुल्क परीक्षण केवल नए ग्राहकों के लिए उपलब्ध है।',

  'premium.gate.cta.continue-pro': 'PRO जारी रखें',

  'premium.gate.cta.refresh': 'ताज़ा स्थिति',

  'premium.gate.offline':
    'आप ऑफ़लाइन प्रतीत होते हैं. सक्रियण के लिए इंटरनेट की आवश्यकता है.',
  'premium.gate.not-pro-yet':
    'आप साइन इन हैं, लेकिन आपका अकाउंट अभी तक PRO नहीं है। अपग्रेड करें और फिर रीफ्रेश करें.',

  'backend.status.connected': 'जुड़े हुए',
  'backend.status.disconnected': 'डिस्कनेक्ट किया गया',
  'backend.status.checking': 'जाँच हो रही है...',
  'backend.register.title': 'वॉल्ट रजिस्टर करें',
  'backend.register.description':
    'इस वॉल्ट को सिंक के लिए बैकएंड सर्वर के साथ पंजीकृत करें',
  'backend.register.button': 'वॉल्ट रजिस्टर करें',
  'backend.register.registering': 'पंजीकरण हो रहा है...',
  'backend.ftp.title': 'एफ़टीपी क्रेडेंशियल',
  'backend.ftp.description':
    'MetaTrader रिपोर्ट अपलोड करने के लिए FTP क्रेडेंशियल बनाएं। एक अद्वितीय उपयोगकर्ता नाम स्वचालित रूप से उत्पन्न हो जाएगा.',
  'backend.ftp.create-button': 'एफ़टीपी क्रेडेंशियल बनाएं',
  'backend.ftp.creating': 'बनाया जा रहा है...',

  'backend.sync.auto-sync': 'ऑटो-सिंक सक्षम करें',
  'backend.sync.auto-sync-desc': 'बैकएंड सर्वर से स्वचालित रूप से सिंक ट्रेड्स',
  'backend.sync.auto-sync-info': 'ऑटो-सिंक हर घंटे नए ट्रेड्स की जांच करता है',
  'backend.sync.auto-sync-aria': 'ऑटो-सिंक सक्षम करें',

  'backend.sync.syncing': 'सिंक हो रहा है...',

  'backend.sync.last-result': 'अंतिम सिंक परिणाम',
  'backend.sync.synced-trades': '{trades} ट्रेड्स सिंक हुए ({files} नई फ़ाइलें)',
  'backend.sync.no-new-trades': 'सिंक में कोई नए ट्रेड्स नहीं',
  'backend.sync.status': 'सिंक स्थिति',
  'backend.sync.last-sync': 'अंतिम सिंक',
  'backend.sync.total-syncs': 'कुल सिंक',
  'backend.sync.never': 'कभी नहीं',
  'backend.sync.invalid-date': 'अमान्य दिनांक',
  'backend.notice.vault-registered': 'ट्रेडिंग सर्वर के साथ पंजीकृत वॉल्ट',
  'backend.notice.sync-cancelled': '⏹️ सिंक रद्द कर दिया गया',
  'backend.notice.sync-in-progress': 'सिंक पहले से ही प्रगति पर है',
  'backend.notice.account-info-failed': 'अकाउंट जानकारी प्राप्त करने में विफल',
  'backend.notice.sync-batch-progress':
    '⏳ सिंकिंग बैच: {count} ट्रेड्स ({progress}% पूर्ण, {remaining} शेष)',
  'backend.notice.all-trades-synced':
    'सभी {count} ट्रेड्स पहले से ही सिंक किया गया हैं',
  'backend.notice.account-created': 'निर्मित अकाउंट: {name}',
  'backend.notice.batch-complete':
    '⏳ बैच पूर्ण: {processed}/{total} ट्रेड्स ({progress}%)। जारी...',
  'backend.notice.sync-complete':
    'सिंक पूर्ण: {total} ट्रेड्स संसाधित ({newFiles} नया, {updated} अद्यतन) {accounts} अकाउंट(s) में',
  'backend.notice.sync-complete-no-trades': 'सिंक पूर्ण - कोई नया ट्रेड्स नहीं मिला',
  'backend.notice.sync-failed': 'सिंक विफल।',

  'backend.accounts.linked': 'लिंक किए गए MT अकाउंट्स',
  'backend.accounts.linked-desc': 'सिंक की गई रिपोर्ट से मिले MetaTrader अकाउंट्स',
  'backend.accounts.server-disconnected':
    'सर्वर डिसकनेक्ट हो गया है. कृपया कनेक्शन स्थिति जांचें.',
  'backend.accounts.loading': 'अकाउंट्स लोड हो रहा है...',
  'backend.accounts.no-accounts': 'कोई अकाउंट्स नहीं मिला.',
  'backend.accounts.sync-to-detect': 'अकाउंट्स खोजने के लिए कुछ ट्रेड्स सिंक करें।',
  'backend.accounts.connect-to-see':
    'अकाउंट देखने के लिए सर्वर और सिंक ट्रेड्स से कनेक्ट करें।',
  'backend.accounts.account-id': 'अकाउंट आईडी',
  'backend.accounts.broker': 'ब्रोकर',
  'backend.accounts.first-seen': 'पहली बार देखा',
  'backend.accounts.last-seen': 'अंतिम बार देखा गया',
  'backend.accounts.refresh': 'अकाउंट्स ताज़ा करें',
  'backend.accounts.unlink-title': 'MetaTrader अकाउंट को अनलिंक करें',
  'backend.accounts.unlink': 'अनलिंक',
  'backend.accounts.unlink-confirm':
    'MetaTrader अकाउंट {accountId} को अनलिंक करें? इसे Trade Sync से छिपा दिया जाएगा और भविष्य के इंपोर्ट को तब तक छोड़ दिया जाएगा जब तक आप इसे दोबारा लिंक नहीं करते।',
  'backend.accounts.unlink-success': 'MetaTrader अकाउंट अनलिंक किया गया',
  'backend.accounts.relink': 'रीलिंक',
  'backend.accounts.relink-success': 'MetaTrader अकाउंट पुनः लिंक किया गया',
  'backend.accounts.ignored.title': 'अनलिंक किया गया अकाउंट्स',
  'backend.accounts.ignored.empty': 'कोई अनलिंक किया गया अकाउंट्स नहीं.',
  'backend.accounts.ignored-at': 'अनलिंक',

  'backend.cards.connection.title': 'कनेक्शन',
  'backend.cards.connection.refresh': 'ताज़ा करें',
  'backend.cards.sync.title': 'सिंक स्थिति',
  'backend.cards.sync.last-sync': 'अंतिम सिंक',
  'backend.cards.sync.total': 'कुल सिंक',
  'backend.cards.sync.button': 'अभी सिंक करें',
  'backend.cards.sync.cancel': 'सिंक रद्द करें',
  'backend.cards.accounts.title': 'अकाउंट्स',
  'backend.cards.accounts.linked': 'लिंक किए गए अकाउंट्स',
  'backend.cards.accounts.manage': 'प्रबंधित करें',
  'backend.section.setup.title': 'सेटअप और कॉन्फ़िगरेशन',
  'backend.section.sync.title': 'सिंक सेटिंग्स',
  'backend.section.accounts.title': 'अकाउंट प्रबंधन',

  'backend.sync.just-now': 'बस अब',
  'backend.sync.minutes-ago': '{count} मिनट पहले',
  'backend.sync.hours-ago': '{count} घंटा पहले',
  'backend.sync.days-ago': '{count} दिन पहले',

  'csv.button.export-template': 'एक्सपोर्ट टेम्पलेट',
  'csv.button.delete-template': 'टेम्पलेट हटाएं',

  'csv.button.import-another': 'एक अन्य फ़ाइल इंपोर्ट करें',
  'csv.results.history-ready': 'आपका ट्रेडिंग इतिहास तैयार है',
  'csv.results.completed-with-issues': 'आयात समस्याओं के साथ पूरा हुआ',
  'csv.results.failed': 'इंपोर्ट विफल',
  'csv.results.success.one':
    'सफलतापूर्वक इंपोर्ट किया गया {count} ट्रेड से अकाउंट: {account}',
  'csv.results.success.few':
    'सफलतापूर्वक इंपोर्ट किया गया {count} ट्रेड्स से अकाउंट: {account}',
  'csv.results.success.many':
    'सफलतापूर्वक इंपोर्ट किया गया {count} ट्रेड्स से अकाउंट: {account}',
  'csv.results.success.other':
    'सफलतापूर्वक इंपोर्ट किया गया {count} ट्रेड्स से अकाउंट: {account}',
  'csv.results.skipped.one':
    '{count} डुप्लिकेट ट्रेड को छोड़ दिया गया (पहले से ही वॉल्ट में)',
  'csv.results.skipped.few':
    '{count} डुप्लिकेट ट्रेड्स को छोड़ दिया गया (पहले से ही वॉल्ट में)',
  'csv.results.skipped.many':
    '{count} डुप्लिकेट ट्रेड्स को छोड़ दिया गया (पहले से ही वॉल्ट में)',
  'csv.results.skipped.other':
    '{count} डुप्लिकेट ट्रेड्स को छोड़ दिया गया (पहले से ही वॉल्ट में)',

  'csv.results.broker': 'ब्रोकर: {broker}',

  'csv.results.errors-title': 'त्रुटियाँ',
  'csv.results.discord-note':
    'वैकल्पिक: यदि आपको सहायता की आवश्यकता है, तो रिपोर्ट कॉपी करें पर क्लिक करें और इसे Discord में पेस्ट करें।',

  'csv.errors.copy-report': 'रिपोर्ट कॉपी करें',

  'csv.errors.copied': 'कॉपी किया गया',
  'csv.errors.rows': 'पंक्तियाँ: {rows}',

  'csv.errors.raw-errors-limit':
    '{total} त्रुटियों में से पहला {shown} दिखाया जा रहा है',

  'csv.report.top-issues': 'शीर्ष मुद्दे:',

  'csv.date-format.auto-detect': 'स्वतः-पहचान (आईएसओ/मानक प्रारूपों के लिए अनुशंसित)',
  'csv.date-format.us-date': 'यूएस दिनांक: 12/25/2024 (श्वाब, फिडेलिटी, ई*ट्रेड)',
  'csv.date-format.us-datetime': 'यूएस दिनांक समय: 12/25/2024 14:30:00 (वेबुल)',
  'csv.date-format.us-short': 'यूएस शॉर्ट: 1/5/2024 (ट्रेडज़ीरो)',
  'csv.date-format.us-short-datetime': 'यूएस शॉर्ट दिनांक समय: 1/5/2024 14:30:00',
  'csv.date-format.iso-datetime':
    'आईएसओ दिनांक समय: 2024-12-25 14:30:00 (Tradovate)',
  'csv.date-format.iso-date': 'आईएसओ दिनांक: 2024-12-25 (इंटरैक्टिव ब्रोकर्स)',
  'csv.date-format.eu-date': 'ईयू दिनांक: 25/12/2024 (दिन/माह/वर्ष)',
  'csv.date-format.eu-datetime': 'ईयू दिनांक समय: 25/12/2024 14:30:00',
  'csv.date-format.eu-dash': 'ईयू डैश: 25-12-2024',
  'csv.date-format.eu-dash-datetime': 'ईयू डैश दिनांक समय: 25-12-2024 14:30:00',
  'upgrade.title': 'प्रो में अपग्रेड',
  'upgrade.plan-message': 'Journalit की सभी Pro सुविधाएँ अनलॉक करें।',
  'upgrade.feature-message':
    '{featureName} एक प्रो फीचर है। उन्नत स्वचालन और सुविधाओं को अनलॉक करने के लिए अपग्रेड करें।',
  'upgrade.benefits-title': 'प्रो सुविधाओं में शामिल हैं:',
  'upgrade.prop-profiles.message-firms':
    'Journalit आपकी चैलेंज को प्रीफिल करने के लिए {count} प्रॉप फर्मों के नियम तैयार रखता है।',
  'upgrade.prop-profiles.message-firm':
    'Journalit के पास हर {firm} चैलेंज के नियम प्रीफिल के लिए तैयार हैं।',
  'upgrade.prop-profiles.message':
    'Journalit प्रॉप फर्म के नियम आपकी चैलेंज में भरने के लिए तैयार रखता है।',
  'upgrade.prop-profiles.message-updates':
    'अपने चैलेंज को उसकी फर्म के प्रकाशित नियमों से लिंक करें, फर्म जब इन्हें बदलेगी तो Journalit आपको बताएगा।',
  'upgrade.prop-profiles.message-updates-firm':
    'अपने चैलेंज को {firm} के प्रकाशित नियमों से लिंक करें, {firm} जब इन्हें बदलेगी तो Journalit आपको बताएगा।',
  'upgrade.prop-profiles.benefits-title': 'Pro आपके लिए क्या भरता है:',
  'upgrade.benefit.prop.rules':
    'आपकी फर्म के नियमों से सीधे ड्रॉडाउन और दैनिक हानि सीमाएं',
  'upgrade.benefit.prop.payout': 'पेआउट सीमाएं और पात्रता शर्तें',
  'upgrade.benefit.prop.phases': 'आपके चुने चैलेंज के फेज लक्ष्य और प्रगति',
  'upgrade.benefit.prop.updates': 'फर्म द्वारा नियम बदलने पर अपडेट',
  'upgrade.trial-notice':
    'अपने सभी ऐतिहासिक ट्रेड्स इंपोर्ट का 2 सप्ताह का निःशुल्क परीक्षण प्राप्त करें और सभी प्रो सुविधाओं को जोखिम-मुक्त आज़माएँ।',

  'settings.account-linking.title': 'अकाउंट लिंकिंग बदलें',
  'settings.account-linking.description':
    'सभी ट्रेड्स को एक MT अकाउंट से भिन्न Obsidian अकाउंट में ले जाएँ',
  'settings.account-linking.source.title': 'स्रोत एमटी अकाउंट',
  'settings.account-linking.source.description':
    'MT अकाउंट चुनें जिसका ट्रेड्स आप स्थानांतरित करना चाहते हैं',
  'settings.account-linking.source.placeholder': 'स्रोत अकाउंट चुनें...',
  'settings.account-linking.target.title': 'लक्ष्य Obsidian अकाउंट',
  'settings.account-linking.target.description':
    'ट्रेड्स को लिंक करने के लिए Obsidian अकाउंट का चयन करें',
  'settings.account-linking.target.placeholder': 'लक्ष्य अकाउंट चुनें...',
  'settings.account-linking.button.processing': 'प्रसंस्करण...',
  'settings.account-linking.button.relink': 'अकाउंट को पुनः लिंक करें',
  'settings.account-linking.warning':
    'यह लक्ष्य अकाउंट से लिंक होने के लिए स्रोत अकाउंट से सभी सिंक किया गया ट्रेड्स को अपडेट करेगा। यह कार्रवाई पूर्ववत नहीं की जा सकती.',
  'settings.account-linking.success.relinked':
    '{count} ट्रेड्स को {source} से {target} में सफलतापूर्वक पुनः लिंक किया गया',
  'settings.account-linking.error.select-both':
    'कृपया स्रोत और लक्ष्य अकाउंट दोनों का चयन करें',
  'settings.account-linking.error.source-not-found': 'स्रोत अकाउंट नहीं मिला',
  'settings.account-linking.error.target-not-found': 'लक्ष्य अकाउंट नहीं मिला',
  'settings.account-linking.error.already-linked':
    'यह MT अकाउंट पहले से ही चयनित Obsidian अकाउंट से लिंक है',
  'settings.account-linking.error.service-manager': 'सेवा प्रबंधक उपलब्ध नहीं है',
  'settings.account-linking.error.backend-service': 'बैकएंड सेवा उपलब्ध नहीं है',
  'settings.account-linking.error.relink-failed':
    'अकाउंट को पुनः लिंक करने में विफल।',
  'account.type.demo': 'डेमो',
  'account.type.evaluation': 'इवैल्यूएशन',
  'account.type.funded': 'फंडेड',
  'account.type.archived': 'संग्रहीत',
  'account-page.error.title': 'अकाउंट लोड करने में त्रुटि',
  'account-page.error.not-found': '"{accountName}" के लिए अकाउंट डेटा नहीं मिल सका',
  'account-page.error.not-found-sub':
    'कृपया जांचें कि क्या अकाउंट मौजूद है या पृष्ठ को ताज़ा करने का प्रयास करें।',
  'account-page.guide.empty.intro.title': 'यह पेज विस्तार से एक अकाउंट है',
  'account-page.guide.empty.intro.description':
    'एक अकाउंट को प्रबंधित करने, अकाउंट ईवेंट रिकॉर्ड करने और जब आप रिव्यू ट्रेड्स चाहते हैं तो इसके फ़िल्टर किए गए ट्रेड लॉग को खोलने के लिए अकाउंट पेज का उपयोग करें।',
  'account-page.guide.empty.edit-account.title':
    'अकाउंट संपादित करें पूर्ण अकाउंट सेटिंग्स खोलता है',
  'account-page.guide.empty.edit-account.description':
    'अकाउंट नाम, प्रकार, मुद्रा, ड्रॉडाउन नियम, लाभ लक्ष्य, मासिक लागत और बहुत कुछ बदलने के लिए इस बटन का उपयोग करें।',
  'account-page.guide.empty.add-event.title':
    'इवेंट जोड़ें जमा और निकासी रिकॉर्ड करता है',
  'account-page.guide.empty.add-event.description':
    'जब भी पैसा सामान्य ट्रेड्स के बाहर अकाउंट के अंदर या बाहर जाता है तो इस बटन का उपयोग करें।',
  'account-page.guide.empty.transactions.title': 'नकद लेन-देन यहाँ ट्रैक होते हैं',
  'account-page.guide.empty.transactions.description':
    'यह सेक्शन मैन्युअल जमा और निकासी का पंक्ति-दर-पंक्ति रिकॉर्ड रखता है; प्रॉप चैलेंज खाते पर इन्हें पेआउट के रूप में दिखाया जाता है। खाली होने पर पहला रिकॉर्ड बनाने के लिए इवेंट जोड़ें का उपयोग करें।',
  'account-page.guide.empty.trade-log.title': 'इस अकाउंट को ट्रेड लॉग में खोलें',
  'account-page.guide.empty.trade-log.description':
    'यह हेडर बटन पहले से चयनित इस अकाउंट के साथ ट्रेड लॉग को खोलता है, इसलिए ट्रेड रिव्यू समर्पित ट्रेड लॉग दृश्य में रहता है।',
  'account-page.guide.main.intro.title': 'यह पेज आपका अकाउंट ब्रेकडाउन है',
  'account-page.guide.main.intro.description':
    'एक अकाउंट को स्पष्ट रूप से समझने के लिए अकाउंट पेज का उपयोग करें: संतुलन इतिहास, प्रदर्शन, जोखिम सीमा और नकदी चाल।',
  'account-page.guide.main.balance-chart.title':
    'बैलेंस चार्ट सिर्फ बैलेंस से कहीं अधिक दिखाता है',
  'account-page.guide.main.balance-chart.description':
    'यह चार्ट समय के साथ अकाउंट दिखाता है, जिसमें जमा और निकासी, साथ ही ड्रॉडाउन और अकाउंट के लिए आपके द्वारा निर्धारित लाभ-लक्ष्य स्तर शामिल हैं।',
  'account-page.guide.main.metrics.title': 'केवल इस अकाउंट का प्रदर्शन',
  'account-page.guide.main.metrics.description':
    'केवल इस अकाउंट का बैलेंस, P&L, विन रेट और हर लागत। प्रॉप अकाउंट नेट कैश फ्लो की जगह पेआउट दिखाते हैं।',
  'account-page.guide.main.risk.title':
    'यहां जोखिम प्रगति को अलग से ट्रैक किया जाता है',
  'account-page.guide.main.risk.description':
    'आपकी ड्रॉडाउन सीमा का कितना हिस्सा इस्तेमाल हुआ है और आप अपने प्रॉफ़िट टारगेट के कितने क़रीब हैं।',
  'account-page.guide.main.transactions.title':
    'नकद लेन-देन अपने अलग सेक्शन में रहते हैं',
  'account-page.guide.main.transactions.description':
    'हर जमा और निकासी के बाद का बैलेंस, ट्रेडिंग नतीजों से अलग। प्रॉप अकाउंट यहां अपने पेआउट दिखाते हैं।',
  'account.monthly-returns.title': 'मासिक रिटर्न',
  'account.monthly-returns.total': 'कुल',
  'account.monthly-returns.view-trades': '{period} के ट्रेड देखें',
  'account.monthly-returns.unconverted':
    'शामिल नहीं: {currencies} अकाउंट (कोई विनिमय दर उपलब्ध नहीं)।',
  'account.monthly-returns.empty': 'अभी कोई मासिक रिटर्न नहीं।',
  'account.monthly-returns.empty-sub':
    'अकाउंट में पूंजी होने और कोई ट्रेड बंद होने पर ये दिखेंगे।',
  'account.monthly-returns.error': 'मासिक रिटर्न लोड नहीं हो सके।',
  'account-page.guide.main.monthly-returns.title': 'मासिक रिटर्न',
  'account-page.guide.main.monthly-returns.description':
    'इस अकाउंट की पूंजी पर हर महीने का रिटर्न। जमा और निकासी हटा दी जाती हैं, इसलिए वे कभी मुनाफे में नहीं गिनी जातीं, और कुल कॉलम महीनों को चक्रवृद्धि करता है। किसी महीने या साल को चुनकर उसके ट्रेड खोलें।',
  'account-dashboard.guide.main.monthly-returns.title': 'मासिक रिटर्न',
  'account-dashboard.guide.main.monthly-returns.description':
    'ऊपर गिने गए अकाउंट का संयुक्त मासिक रिटर्न, हर अकाउंट की पूंजी के अनुसार भारित। दूसरी मुद्राओं के अकाउंट आज की दर पर बदले जाते हैं। किसी महीने या साल को चुनकर उसके ट्रेड खोलें।',
  'account-page.guide.main.actions.title': 'ट्रेड, नकदी और सेटिंग्स',
  'account-page.guide.main.actions.description':
    'इस अकाउंट के ट्रेड Trade Log में खोलें, + से जमा या निकासी दर्ज करें, या अकाउंट और उसके नियम संपादित करें।',
  'account-dashboard.title': 'अकाउंट्स',
  'account-dashboard.copy-badge.base': 'आधार',
  'account-dashboard.copy-badge.copy': 'कापियर',
  'account-dashboard.copy-badge.copied-by': 'द्वारा कॉपी किया गया',
  'account-dashboard.copy-badge.copies-tooltip-masked':
    '{account} की कॉपी करता है',
  'account-dashboard.copy-badge.copies-tooltip':
    '{account} को {multiplier}x पर कॉपी करता है',
  'account-dashboard.error.init':
    'कई प्रयासों के बाद भी AccountPageService प्रारंभ नहीं हुई',
  'account-dashboard.error.loading': 'अकाउंट्स लोड करने में त्रुटि: {error}',
  'account-dashboard.error.retry':
    'अकाउंटपेजसेवा तैयार नहीं है, {delay}ms में पुनः प्रयास किया जा रहा है ({attempt}/{max} का प्रयास करें)',
  'account-dashboard.empty.title': 'कोई अकाउंट्स नहीं मिला',
  'account-dashboard.empty.message':
    'अपने ट्रेडिंग प्रदर्शन पर नज़र रखने के लिए एक अकाउंट बनाएं',
  'account-dashboard.section.empty': 'कोई {type} अकाउंट्स नहीं',
  'account-dashboard.section.empty-sub': 'इसे यहां देखने के लिए एक अकाउंट बनाएं',
  'account-dashboard.button.create-first': 'अपना पहला अकाउंट बनाएं',
  'account-dashboard.action.create': 'नया अकाउंट बनाएं',
  'account-dashboard.action.settings': 'अकाउंट्स सेटिंग्स',
  'account-dashboard.weight-bar.aria': 'अकाउंट प्रकार AUM वितरण',
  'account-dashboard.weight-bar.segment-aria': '{name}: कुल AUM का {percent}%',
  'account-dashboard.guide.empty.intro.title':
    'यह पृष्ठ आपके सभी अकाउंट्स को एक स्थान पर रखता है',
  'account-dashboard.guide.empty.intro.description':
    'अपने सभी अकाउंट्स को एक साथ देखने के लिए अकाउंट्स का उपयोग करें। एक बार अकाउंट्स मौजूद हो जाने पर, यह पृष्ठ उनकी तुलना करने का सबसे तेज़ तरीका बन जाता है।',
  'account-dashboard.guide.empty.state.title':
    'यहां अभी तक कुछ भी नहीं है क्योंकि कोई अकाउंट मौजूद नहीं है',
  'account-dashboard.guide.empty.state.description':
    'डैशबोर्ड तब तक खाली रहता है जब तक आप अपना पहला अकाउंट नहीं बना लेते। उसके बाद, यह प्रत्येक अकाउंट पृष्ठ में अकाउंट योग, अनुभाग और शॉर्टकट दिखाएगा।',
  'account-dashboard.guide.empty.create.title': 'यहां अपना पहला अकाउंट बनाएं',
  'account-dashboard.guide.empty.create.description':
    'पहला अकाउंट बनाने के लिए इस बटन पर क्लिक करें जिसे आप Journalit ट्रैक करना चाहते हैं।',
  'account-dashboard.guide.main.intro.title': 'ये आपके अकाउंट हैं',
  'account-dashboard.guide.main.intro.description':
    'इस पेज पर सभी खातों की तुलना एक जगह करें। प्रॉप चैलेंज उन्हीं खाता समूहों में रहते हैं, और उनका चरण व नियम प्रगति हर कार्ड पर सीधे दिखती है।',
  'account-dashboard.guide.main.aum-chart.title':
    'AUM का अर्थ है प्रबंधनाधीन संपत्ति',
  'account-dashboard.guide.main.aum-chart.description':
    'यह चार्ट समय के साथ आपके सभी खातों का संयुक्त मूल्य दिखाता है। प्रॉप खाते होने पर, इसके बगल में चैलेंज लेजर पास दर, लागत, पेआउट और शुद्ध परिणाम जोड़ता है।',
  'account-dashboard.guide.main.metrics.title':
    'ये मेट्रिक्स सभी दृश्यमान अकाउंट्स का सारांश प्रस्तुत करते हैं',
  'account-dashboard.guide.main.metrics.description':
    'विशिष्ट अकाउंट प्रकारों या विशिष्ट अकाउंट में ड्रिलिंग करने से पहले त्वरित अकाउंट-स्तरीय स्नैपशॉट के लिए इन आँकड़ों का उपयोग करें।',
  'account-dashboard.guide.main.mode-switch.title':
    'ओवरव्यू और चैलेंज एक ही खातों के दो दृश्य हैं',
  'account-dashboard.guide.main.mode-switch.description':
    'ओवरव्यू में AUM चार्ट और पोर्टफोलियो के कुल आँकड़े रहते हैं। प्रॉप-चैलेंज की अर्थव्यवस्था के लिए चैलेंज पर जाएँ: पास दर, लागत, भुगतान और हर चैलेंज खाते में चरण की अड़चनें।',
  'account-dashboard.guide.main.create-account.title':
    'आप किसी भी समय यहां से एक और अकाउंट बना सकते हैं',
  'account-dashboard.guide.main.create-account.description':
    'जब भी आप डैशबोर्ड में एक नया अकाउंट जोड़ना चाहें तो इस बटन का उपयोग करें।',
  'account-dashboard.guide.main.settings-types.title':
    'सेटिंग्स उपलब्ध अकाउंट प्रकारों को प्रबंधित कर सकता है',
  'account-dashboard.guide.main.settings-types.description':
    'सेटिंग्स के अंदर, आप कस्टम अकाउंट प्रकार जोड़ सकते हैं और यदि आपका वर्कफ़्लो बदलता है तो पुराने को हटा सकते हैं।',
  'account-dashboard.guide.main.settings-inclusion.title':
    'सेटिंग्स कुल में जो गिना जाता है उसे बदल सकता है',
  'account-dashboard.guide.main.settings-inclusion.description':
    'आप अकाउंट प्रकारों को डैशबोर्ड के कुल योग से बिना हटाए छिपा सकते हैं, और आप अलग से तय कर सकते हैं कि क्या उनकी निकासी अभी भी गिनी जाएगी।',
  'account-dashboard.guide.main.settings-order.title':
    'यह अनुभाग अकाउंट समूहों के क्रम को नियंत्रित करता है',
  'account-dashboard.guide.main.settings-order.description':
    'यह तय करने के लिए इन नियंत्रणों का उपयोग करें कि कौन सा अकाउंट प्रकार डैशबोर्ड पर सबसे पहले दिखाई देता है।',

  'account-dashboard.guide.main.open-account.title':
    'अधिक गहराई तक जाने के लिए कोई भी अकाउंट कार्ड खोलें',
  'account-dashboard.guide.main.open-account.description':
    'खाते प्रकार के अनुसार समूहित हैं ताकि आप समान खातों की तुलना कर सकें। पूरा विवरण देखने के लिए कोई भी कार्ड खोलें; वहाँ खाता पृष्ठ गाइड आगे बढ़ेगा।',
  'account-dashboard.metrics.total-accounts': 'कुल अकाउंट्स',
  'account-dashboard.metrics.total-aum': 'कुल AUM',
  'account-dashboard.metrics.total-growth': 'कुल विकास',
  'account-dashboard.metrics.growth-percent': 'विकास %',
  'account-dashboard.metrics.total-withdrawals': 'कुल निकासी',
  'account-dashboard.metrics.no-withdrawals': 'कोई निकासी नहीं',
  'account-dashboard.metrics.total-trades': 'कुल ट्रेड्स',
  'account-dashboard.type-header.excluded': 'छोड़ा गया',
  'account-dashboard.type-header.from-stats': 'आँकड़ों से',
  'account-dashboard.type-header.of-total-aum': 'कुल AUM का',
  'account-dashboard.type-header.aum': 'AUM',
  'account-dashboard.type-header.withdrawals': 'निकासी',
  'account-dashboard.type-header.account': 'अकाउंट',
  'account-dashboard.type-header.accounts': 'अकाउंट्स',
  'account-dashboard.type-header.trade': 'ट्रेड',
  'account-dashboard.type-header.trades': 'ट्रेड्स',
  'account-dashboard.type-header.growth': 'विकास ({percent})',
  'account-card.metric.trades': 'ट्रेड्स',
  'account-card.metric.withdrawals': 'निकासी',
  'account-card.metric.age': 'आयु',
  'account-card.progress.not-set': 'सेट नहीं',
  'account-card.footer.monthly': 'मासिक:',
  'account-card.footer.total-costs': 'कुल लागत:',
  'account.chart.event.added': 'अकाउंट जोड़ा गया',
  'account.chart.event.archived': 'अकाउंट संग्रहीत',
  'account.balance-chart.drawdown-floor-off-scale':
    'ड्रॉडाउन सीमा {value} ({distance} नीचे)',
  'account.balance-chart.profit-target-off-scale':
    'लाभ लक्ष्य {value} ({distance} ऊपर)',
  'account.balance-chart.empty': 'कोई ट्रेड्स नहीं मिला',
  'account.balance-chart.empty-sub':
    'इस अकाउंट के लिए कोई ट्रेडिंग गतिविधि उपलब्ध नहीं है',
  'account.aum-chart.empty': 'कोई अकाउंट डेटा नहीं',
  'account.aum-chart.empty-sub': 'AUM इतिहास देखने के लिए अकाउंट्स जोड़ें',
  'chart.shared.empty': 'कोई ट्रेड्स उपलब्ध नहीं है',
  'chart.shared.empty-sub': 'एक भिन्न समयावधि चुनने का प्रयास करें',
  'account.link-modal.title': 'नई ट्रेडिंग अकाउंट का पता चला',
  'account.link-modal.account-id': 'अकाउंट आईडी:',
  'account.link-modal.broker': 'ब्रोकर:',
  'account.link-modal.first-seen': 'पहली बार देखा गया:',
  'account.link-modal.question': 'आप इस अकाउंट को कैसे संभालना चाहेंगे?',
  'account.link-modal.option.new': 'कस्टम नाम के साथ नया अकाउंट बनाएं',
  'account.link-modal.placeholder.custom-name': 'उदाहरण के लिए, एफटीएमओ चैलेंज',
  'account.link-modal.account-type': 'अकाउंट प्रकार:',
  'account.link-modal.option.existing': 'मौजूदा अकाउंट से लिंक करें',
  'account.link-modal.no-accounts-available': '(कोई अकाउंट्स उपलब्ध नहीं)',
  'account.link-modal.select-account': 'एक अकाउंट चुनें...',

  'account.link-modal.option.default': 'डिफ़ॉल्ट नाम का उपयोग करें: अकाउंट-{id}',
  'account.link-modal.default-name': 'अकाउंट-{id}',
  'account.link-modal.button.linking': 'लिंक किया जा रहा है...',
  'account.link-modal.notice.select-existing': 'कृपया मौजूदा अकाउंट चुनें',
  'account.link-modal.notice.failed': 'अकाउंट: {error} को लिंक करने में विफल',

  'trade.details.entry': 'एंट्री',
  'trade.details.exit': 'एग्जिट',

  'trade.details.duration': 'अवधि',

  'trade.details.thesis': 'थीसिस',

  'trade.details.entries-summary': '{count} प्रविष्टियाँ',
  'trade.details.exits-summary': '{count} एग्जिट्स',
  'trade.details.take-profit-count': '{count} लक्ष्य',

  'trade.metadata.account': 'अकाउंट:',

  'trade.metadata.setups': 'सेटअप्स',
  'trade.metadata.mistakes': 'गलतियाँ',
  'trade.metadata.exit-reason': 'एग्ज़िट का कारण',
  'trade.image.no-images': 'इस ट्रेड के लिए कोई चित्र नहीं',
  'trade.image.click-edit': 'छवि जोड़ें',
  'trade.image.alt-prefix': 'ट्रेड छवि',
  'command.share-note-as-image': 'वर्तमान नोट को छवि के रूप में साझा करें',
  'trade.share.copied': 'ट्रेड स्क्रीनशॉट क्लिपबोर्ड पर कॉपी हो गया',
  'trade.share.failed': 'ट्रेड स्क्रीनशॉट कॉपी नहीं हो सका',
  'trade.share.not-ready':
    'ट्रेड नोट अभी लोड हो रहा है। थोड़ी देर में फिर से कोशिश करें।',
  'share.review.action': 'समीक्षा कार्ड साझा करें',
  'share.trade.modal-title': 'ट्रेड साझा करें',
  'share.trade.mode-label': 'साझा करने का प्रारूप',
  'share.trade.mode-note': 'ट्रेड नोट',
  'share.trade.mode-video-card': 'वीडियो कार्ड',
  'share.motion.preview-label': 'ट्रेड वीडियो कार्ड पूर्वावलोकन',
  'share.motion.background': 'पृष्ठभूमि',
  'share.motion.choose-file': 'छवि, GIF या वीडियो चुनें',
  'share.motion.remove-background': 'हटाएँ',
  'share.motion.error-unsupported':
    'यह फ़ाइल पढ़ी नहीं जा सकती। MP4, WebM, GIF, PNG या JPEG आज़माएँ।',
  'share.motion.return': 'रिटर्न',
  'share.motion.format': 'कार्ड प्रारूप',
  'share.motion.format-landscape': 'लैंडस्केप',
  'share.motion.format-square': 'वर्गाकार',
  'share.motion.format-portrait': 'पोर्ट्रेट',
  'share.motion.verified': 'सत्यापित',
  'share.motion.self-reported': 'स्व-घोषित',
  'share.motion.imported': 'फ़ाइल से आयातित',
  'share.motion.sim': 'सिम',
  'share.motion.prop-firm': 'प्रॉप फर्म',
  'share.motion.live': 'लाइव',
  'share.motion.length': 'अवधि',
  'share.motion.length-auto': 'पृष्ठभूमि के अनुसार',
  'share.motion.length-seconds': '{seconds} सेकंड',
  'share.motion.dim': 'पृष्ठभूमि मंद करें',
  'share.motion.sound': 'ध्वनि शामिल करें',
  'share.motion.sound-opus-hint':
    'यह कंप्यूटर ध्वनि को Opus में सहेजता है, जिसे कुछ ऐप और iPhone नहीं चला सकते। पोस्ट विफल होने पर ध्वनि बंद करें।',
  'share.motion.video-unavailable':
    'यह डिवाइस वीडियो नहीं बना सकता। आप फिर भी कार्ड को छवि के रूप में कॉपी कर सकते हैं।',
  'share.motion.copy-image': 'छवि कॉपी करें',
  'share.motion.copied': 'कार्ड की छवि क्लिपबोर्ड पर कॉपी हुई',
  'share.motion.copy-failed': 'कार्ड की छवि कॉपी नहीं हो सकी',
  'share.motion.save-video': 'वीडियो सहेजें',
  'share.motion.save-gif': 'GIF सहेजें',
  'share.motion.gif-saved': 'GIF {filename} के रूप में सहेजा गया',
  'share.motion.gif-failed': 'GIF नहीं बनाया जा सका',
  'share.motion.exporting': '{percent}% बन रहा है। रद्द करने के लिए क्लिक करें',
  'share.motion.saved': 'वीडियो {filename} के रूप में सहेजा गया',
  'share.motion.export-failed': 'वीडियो नहीं बनाया जा सका',
  'share.trade.position-return': 'पोज़िशन रिटर्न % (लागत से पहले)',
  'share.trade.account-return': 'खाता रिटर्न % (वर्तमान शेष)',
  'share.trade.hide-dollar-hint':
    'राशियाँ छिपाने के लिए R या % चुनें। अनुपलब्ध मान डैश के रूप में दिखते हैं।',
  'share.review.modal-title': 'समीक्षा साझा करें',
  'share.review.section.top': 'नोट की शुरुआत',
  'share.review.select-all': 'सभी चुनें',
  'share.review.clear': 'साफ़ करें',
  'share.review.legend.widget': 'विजेट',
  'share.review.legend.heading': 'शीर्षक और उसका टेक्स्ट',
  'share.review.legend.media': 'मीडिया',
  'share.review.legend.text': 'टेक्स्ट',
  'share.review.copy': 'इमेज कॉपी करें',
  'settings.general.hide-dollar-amounts-in-shares':
    'साझा की गई छवियों में डॉलर राशि छिपाएँ',
  'settings.general.hide-dollar-amounts-in-shares-desc':
    'R मल्टीपल चालू होने पर, ट्रेड स्क्रीनशॉट और रिव्यू कार्ड जोखिम, फीस, कमीशन और MAE/MFE को डॉलर में नहीं दिखाते।',
  'settings.general.verified-share-marks': 'साझा ट्रेड सत्यापित करें',
  'settings.general.verified-share-marks-desc':
    'ब्रोकर से सिंक किए गए ट्रेड की इमेज पर QR कोड जोड़ता है। यह journalit.co पर एक पेज खोलता है जहाँ कोई भी ट्रेड को ब्रोकर रिकॉर्ड से मिला सकता है। Journalit Pro आवश्यक है।',
  'settings.general.public-alias': 'सार्वजनिक उपनाम',
  'settings.general.public-alias-desc':
    'आपके द्वारा साझा किए गए ट्रेड और टेम्पलेट पर दिखने वाला @नाम।',
  'settings.general.public-alias-hint': '3–30 अक्षर: अक्षर, संख्याएँ, _ और .',
  'settings.general.public-alias-signed-out': 'उपनाम सेट करने के लिए साइन इन करें।',
  'settings.general.verified-links': 'सत्यापित लिंक',
  'settings.general.verified-links-desc':
    'आपकी साझा की गई छवियों के लिंक। हटाने के लिए किसी एक को रद्द करें।',
  'settings.general.verified-links-empty': 'अभी तक कोई सत्यापित लिंक नहीं।',
  'settings.general.verified-links-error': 'आपके सत्यापित लिंक लोड नहीं हो सके।',
  'settings.general.verified-links-signed-out':
    'अपने सत्यापित लिंक देखने के लिए साइन इन करें।',
  'settings.general.verified-links-retry': 'फिर से कोशिश करें',
  'settings.general.verified-links-open': 'खोलें',
  'settings.general.verified-links-revoke': 'रद्द करें',
  'settings.general.verified-links-confirm': 'पुष्टि करें',
  'settings.general.verified-links-revoked': 'रद्द किया गया',
  'settings.general.verified-links-more': 'पुराने दिखाएँ',
  'settings.general.verified-links-amount-hidden': 'राशि छिपी है',
  'settings.general.verified-links-revoke-failed':
    'लिंक रद्द नहीं हो सका। फिर से कोशिश करें।',
  'share.verified.qr': 'सत्यापन के लिए QR कोड',
  'share.verified.qr-hint':
    'journalit.co पर एक पेज खोलता है जो ब्रोकर रिकॉर्ड से यह ट्रेड दिखाता है।',
  'share.verified.qr-hint-note':
    'journalit.co पर एक पेज खोलता है जो ब्रोकर रिकॉर्ड से यह ट्रेड दिखाता है। जिन मानों की ब्रोकर रिकॉर्ड पुष्टि नहीं कर सकता, जैसे R, जोखिम, लागत और खाता, वे हटा दिए जाते हैं।',
  'share.verified.qr-unavailable':
    'Journalit अभी इन मानों की पुष्टि नहीं कर सका, इसलिए इमेज में QR कोड नहीं है।',
  'share.verified.show-alias': 'मेरा उपनाम दिखाएँ',
  'share.verified.alias-loading': 'आपका उपनाम जाँचा जा रहा है',
  'share.verified.alias-unavailable':
    'आपका उपनाम जाँचा नहीं जा सका। ऑनलाइन होने पर फिर से कोशिश करें।',
  'share.verified.alias-missing':
    'किसने साझा किया यह दिखाने के लिए एक उपनाम जोड़ें। आपका ईमेल कभी नहीं दिखाया जाता।',
  'share.verified.alias-shown': '{alias} के रूप में दिखाया जाता है',
  'share.verified.alias-set': 'उपनाम सेट करें',
  'share.verified.alias-change': 'उपनाम बदलें',
  'share.verified.alias-save': 'उपनाम सहेजें',
  'share.verified.alias-error-length': '3 से 30 अक्षर इस्तेमाल करें।',
  'share.verified.alias-error-characters':
    'अंग्रेज़ी अक्षर, अंक, अंडरस्कोर और बिंदु इस्तेमाल करें। बिंदु शुरुआत या अंत में, या किसी दूसरे बिंदु के बगल में नहीं हो सकता।',
  'share.verified.alias-error-reserved':
    'यह उपनाम आरक्षित है। ऐसा उपनाम चुनें जिसमें Journalit, सत्यापन या स्टाफ़ का ज़िक्र न हो।',
  'share.verified.alias-error-taken':
    'यह उपनाम या इससे बहुत मिलता-जुलता उपनाम कोई और इस्तेमाल करता है।',
  'share.verified.alias-error-failed':
    'आपका उपनाम सहेजा नहीं जा सका। फिर से कोशिश करें।',
  'share.verified.review.partial': '{total} में से {verified} सत्यापित',
  'share.verified.review.firms.one': '{count} प्रॉप फ़र्म',
  'share.verified.review.firms.few': '{count} प्रॉप फ़र्म',
  'share.verified.review.firms.many': '{count} प्रॉप फ़र्म',
  'share.verified.review.firms.other': '{count} प्रॉप फ़र्म',
  'share.verified.review.accounts.one': '{count} खाता',
  'share.verified.review.accounts.few': '{count} खाते',
  'share.verified.review.accounts.many': '{count} खाते',
  'share.verified.review.accounts.other': '{count} खाते',
  'share.verified.review.trades.one': '{count} ट्रेड',
  'share.verified.review.trades.few': '{count} ट्रेड',
  'share.verified.review.trades.many': '{count} ट्रेड',
  'share.verified.review.trades.other': '{count} ट्रेड',
  'share.verified.review.account-unnamed': 'ब्रोकर खाता',
  'share.verified.review.qr-hint':
    'journalit.co पर एक पेज खोलता है जो ब्रोकर रिकॉर्ड से इस अवधि के ब्रोकर-सिंक ट्रेड गिनता है। समीक्षा के नोट्स और विजेट सत्यापित नहीं होते।',
  'share.verified.review.qr-none':
    'इस अवधि में कोई ब्रोकर-सिंक ट्रेड नहीं है, इसलिए छवि में QR कोड नहीं है।',
  'share.verified.review.qr-not-started':
    'यह अवधि अभी शुरू नहीं हुई है, इसलिए सत्यापित करने के लिए कोई ट्रेड नहीं है और छवि में QR कोड नहीं है।',
  'share.verified.review.qr-invalid-period':
    'Journalit इस समीक्षा की तारीखें जाँच नहीं सका, इसलिए छवि में QR कोड नहीं है।',
  'share.verified.review.qr-differs':
    'इस अवधि का ब्रोकर रिकॉर्ड इस वॉल्ट के ट्रेड से मेल नहीं खाता, इसलिए छवि में QR कोड नहीं है।',
  'share.verified.review.qr-missing-trades':
    'यह समीक्षा इस अवधि के ब्रोकर रिकॉर्ड से {trades} छोड़ देती है, इसलिए छवि में QR कोड नहीं है।',
  'share.verified.review.qr-extra-trades':
    'इस अवधि के ब्रोकर रिकॉर्ड में इस समीक्षा में गिने गए {trades} शामिल नहीं हैं, इसलिए छवि में QR कोड नहीं है।',
  'settings.general.verified-links-review-day': 'दैनिक समीक्षा',
  'settings.general.verified-links-review-week': 'साप्ताहिक समीक्षा',
  'settings.general.verified-links-review-month': 'मासिक समीक्षा',
  'settings.general.verified-links-review-quarter': 'तिमाही समीक्षा',
  'settings.general.verified-links-review-year': 'वार्षिक समीक्षा',
  'settings.general.verified-links-review-trades':
    '{total} में से {verified} ट्रेड सत्यापित',
  'share.review.hide-dollar-amounts': 'डॉलर राशि छिपाएँ',
  'share.review.hide-dollar-amounts-hint':
    'जोखिम, फीस और अन्य डॉलर मान छोड़ देता है।',
  'share.review.hide-dollar-amounts-needs-r':
    'डॉलर राशि के बिना साझा करने के लिए सेटिंग्स में R मल्टीपल चालू करें।',
  'share.review.copied': 'शेयर कार्ड क्लिपबोर्ड पर कॉपी हो गया',
  'share.review.failed': 'शेयर कार्ड कॉपी नहीं हो सका',

  'trade.review.reviewed': 'रिव्यू हो चुका',
  'trade.review.reviewed-on': '{date} पर रिव्यूड',
  'trade.rating.label': 'रेटिंग',
  'trade.rating.hint':
    'रेट करने के लिए स्टार पर क्लिक करें, आधे स्टार के लिए फिर से क्लिक करें और हटाने के लिए एक बार और क्लिक करें',

  'timeline.aria.session-navigation': 'उसी दिन ट्रेड नेविगेशन',
  'timeline.aria.previous-trade': 'पिछला ट्रेड: {trade}',
  'timeline.aria.next-trade': 'अगला ट्रेड: {trade}',
  'timeline.aria.no-previous-trade': 'इस कारोबारी दिन में कोई पिछला ट्रेड नहीं है',
  'timeline.aria.no-next-trade': 'इस कारोबारी दिन में कोई अगला ट्रेड नहीं',

  'drc.missed-trades.label.reason': 'कारण:',

  'missed-trade.reason-title': 'मैं इस ट्रेड से क्यों चूक गया',

  'settings.general.docs': 'डॉक्स',
  'settings.general.discord': 'Discord',
  'settings.general.github': 'GitHub',
  'settings.general.currency': 'मुद्रा',
  'settings.general.currency-desc':
    'पूरे प्लगइन में सभी मौद्रिक मूल्यों को प्रदर्शित करने के लिए मुद्रा चुनें',
  'settings.general.path-change.title': 'जर्नल फ़ोल्डर का स्थान बदल गया',
  'settings.general.path-change.new-trades-title':
    'आपके नए फ़ोल्डर स्थान में नया ट्रेड्स बनाया जाएगा',
  'settings.general.path-change.new-trades-desc':
    'भविष्य की सभी ट्रेडिंग जर्नल इसका उपयोग करेंगी:',
  'settings.general.path-change.manual-title': 'मैन्युअल कार्रवाई आवश्यक:',
  'settings.general.path-change.manual-desc':
    'आपके वर्तमान फ़ोल्डर में ट्रेड्स मौजूद है। उन्हें स्थानांतरित करने के लिए:',
  'settings.general.path-change.step.open-explorer':
    'अपने वॉल्ट का फ़ाइल एक्सप्लोरर खोलें',
  'settings.general.path-change.step.find-folder-prefix': 'अपना ढूंदो',
  'settings.general.path-change.step.find-folder-suffix': 'फ़ोल्डर',
  'settings.general.path-change.step.drag-drop':
    'सुविधाजनक होने पर इसे अपने नए स्थान पर खींचें और छोड़ें',
  'settings.general.path-change.manual-note':
    'इससे आपको इस पर पूरा नियंत्रण मिलता है कि आपकी फ़ाइलें कब और कैसे स्थानांतरित की जाती हैं।',
  'settings.general.path-change.sync-title': 'सिंक मैपिंग अपडेट:',
  'settings.general.path-change.sync-desc':
    'नए फ़ोल्डर पथ को प्रतिबिंबित करने के लिए प्लगइन स्वचालित रूप से आपके ट्रेड सिंक मैपिंग को अपडेट कर देगा। यह सुनिश्चित करता है कि आपका सिंक किया गया ट्रेड्स उनके बैकएंड रिकॉर्ड से जुड़ा रहे।',
  'settings.general.path-change.button.cancel': 'रद्द करें',
  'settings.general.path-change.button.confirm': 'मैं समझता हूँ',
  'settings.general.display-name': 'प्रदर्शित होने वाला नाम',
  'settings.general.display-name-desc':
    'Journalit दृश्य स्वागत संदेश में प्रदर्शित करने के लिए वैकल्पिक नाम (उदाहरण के लिए, "गुड मॉर्निंग, एलेक्स")',
  'settings.general.display-name-placeholder': 'नया प्रदर्शन नाम जोड़ें...',
  'settings.general.display-name-aria': 'स्वागत संदेश के लिए प्रदर्शन नाम',
  'settings.general.display-name-save-failed': 'प्रदर्शन नाम सहेजने में विफल.',
  'settings.general.privacy-mode': 'गोपनीयता मोड',
  'settings.general.privacy-mode-desc':
    'सहेजे गए डेटा को बदले बिना यूआई में संवेदनशील ट्रेडिंग, टीएमटीओके0एक्स, कीमत और प्रदर्शन मूल्यों को छिपाएं।',
  'settings.general.appearance': 'रूप-रंग',
  'settings.general.accent-color': 'एक्सेंट रंग',
  'settings.general.accent-color-desc':
    'Journalit बटन, टॉगल और हाइलाइट के लिए रंग। Journalit एक्सेंट केवल तब उपयोग होता है जब Obsidian अपने डिफ़ॉल्ट एक्सेंट पर हो; Obsidian की Appearance सेटिंग्स में चुना गया एक्सेंट या थीम हमेशा प्राथमिकता लेता है।',
  'settings.general.accent-color-journalit': 'Journalit एक्सेंट (डिफ़ॉल्ट)',
  'settings.general.accent-color-obsidian': 'Obsidian का एक्सेंट अपनाएँ',
  'settings.general.home-auto-open': 'होम व्यू स्वतः-खुला',
  'settings.general.home-auto-open-desc':
    'चुनें कि होम व्यू को स्वचालित रूप से कब खोलना है',
  'settings.general.home-auto-open-always': 'हमेशा खुला + फोकस (डिफ़ॉल्ट)',
  'settings.general.home-auto-open-ifnone': 'केवल यदि कोई सक्रिय फ़ाइल नहीं है',
  'settings.general.home-auto-open-never': 'कभी नहीं (केवल मैनुअल)',
  'settings.general.filter-recent': 'फ़िल्टर Journalit फ़ाइलों में हाल के आइटम',
  'settings.general.filter-recent-desc':
    'हाल के आइटम विजेट (.journalit फ़ोल्डर के भीतर फ़ाइलें) में केवल Journalit-संबंधित फ़ाइलें दिखाएं। हाल की आइटम सूची से अन्य सभी वॉल्ट फ़ाइलें छुपाता है।',
  'settings.general.home-widget-opacity': 'विजेट की अपारदर्शिता',
  'settings.general.home-widget-opacity-desc':
    'छवि वाले विजेट की पृष्ठभूमि: 0% पारदर्शी है, 100% अपारदर्शी है। यह वर्तमान थीम पर लागू होता है; हल्की और गहरी थीम के मान अलग-अलग सहेजे जाते हैं।',
  'settings.general.home-widget-opacity-save-failed':
    'विजेट की अपारदर्शिता सहेजी नहीं जा सकी।',
  'settings.general.home-background': 'होम पृष्ठभूमि छवि',
  'settings.general.home-background-desc': 'आपके होम विजेट्स के पीछे दिखाया गया है।',
  'settings.general.home-background-dashboard': 'डैशबोर्ड में पृष्ठभूमि दिखाएँ',
  'settings.general.home-background-dashboard-desc':
    'डैशबोर्ड मोड में उसी पृष्ठभूमि छवि का उपयोग करें।',

  'settings.general.home-background-choose': 'छवि चुनें',
  'settings.general.home-background-clear': 'साफ़ करें',

  'settings.general.home-background-invalid-file': 'एक समर्थित छवि फ़ाइल चुनें.',
  'settings.general.home-background-saved': 'होम पृष्ठभूमि छवि सहेजी गई.',
  'settings.general.home-background-cleared': 'होम पृष्ठभूमि छवि साफ़ की गई.',
  'settings.general.home-background-save-failed': 'होम पृष्ठभूमि छवि सहेजने में विफल.',
  'settings.general.folder-section': 'फ़ोल्डर स्थान और छवि पथ',
  'settings.general.journal-folder': 'जर्नल फ़ोल्डर स्थान',
  'settings.general.journal-folder-desc':
    'चुनें कि आपके ट्रेडिंग जर्नल आपकी तिजोरी में कहाँ संग्रहीत हैं।',
  'settings.general.journal-folder-desc-2':
    'डिफ़ॉल्ट रूट फ़ोल्डर स्थान का उपयोग करने के लिए खाली छोड़ दें।',
  'settings.general.journal-folder-placeholder': 'कस्टम फ़ोल्डर चुनें...',
  'settings.general.journal-folder-default': 'डिफ़ॉल्ट: रूट फ़ोल्डर (!Journalit)',
  'settings.general.update-image-paths': 'छवि पथ अद्यतन करें',
  'settings.general.update-image-paths-desc':
    'वर्तमान फ़ोल्डर स्थान से मिलान करने के लिए सभी ट्रेड्स में छवि पथ अपडेट करता है। अपने !Journalit फ़ोल्डर को मैन्युअल रूप से स्थानांतरित करने के बाद इसका उपयोग करें।',
  'settings.general.update-image-paths-updating': 'अद्यतन किया जा रहा है...',
  'settings.general.update-image-paths-match':
    'सभी छवि पथ पहले से ही वर्तमान फ़ोल्डर स्थान से मेल खाते हैं',
  'settings.general.folder-updated':
    'जर्नल फ़ोल्डर पथ अद्यतन किया गया. नया ट्रेड्स इसमें बनाया जाएगा: {path}',
  'settings.general.folder-update-failed': 'पथ अद्यतन करने में विफल।',
  'settings.general.update-image-paths-success':
    '{count} ट्रेड्स में छवि पथ सफलतापूर्वक अद्यतन किया गया',
  'settings.general.update-image-paths-no-update':
    'किसी छवि पथ को अद्यतन करने की आवश्यकता नहीं है',
  'settings.general.update-image-paths-errors':
    '{failed} त्रुटियों के साथ अद्यतन {updated} ट्रेड्स।',
  'settings.general.update-image-paths-failed': 'छवि पथ अद्यतन करने में विफल.',
  'settings.general.auto-open-trades': 'ऑटो-ओपन निर्मित ट्रेड्स',
  'settings.general.auto-open-trades-desc':
    'ट्रेड नोट्स बनने के बाद उन्हें एक नए टैब में स्वचालित रूप से खोलें',
  'settings.general.trade-form': 'ट्रेड फ़ॉर्म',
  'settings.general.trade-form-desc':
    'ट्रेड फ़ॉर्म में कौन-से फ़ील्ड दिखते हैं और आप ट्रेड कैसे दर्ज करते हैं: पोज़िशन साइज़, MAE/MFE और ट्रेड समय।',
  'settings.hub.value.on': 'चालू',
  'settings.hub.value.off': 'बंद',
  'settings.hub.connections': 'कनेक्शन',
  'settings.hub.connections.desc':
    'Journalit खाता, Trade Sync, Trade Import, आर्थिक कैलेंडर, MCP',
  'settings.hub.journal.desc':
    'ट्रेड फ़ॉर्म, समीक्षाएँ, Session Mode, सिंबल और टैग, कस्टम फ़ील्ड',
  'settings.hub.calculations': 'गणनाएँ',
  'settings.hub.calculations.desc':
    'ट्रेडिंग दिवस, विश्लेषण, जोखिम और ब्रेक-ईवन नियम।',
  'settings.hub.calculations.value': 'दिन {time} पर समाप्त होता है',
  'settings.hub.preferences': 'प्राथमिकताएँ',
  'settings.hub.preferences.desc': 'मुद्रा और तिथियाँ, रूप-रंग, गोपनीयता, सूचनाएँ',
  'settings.hub.files': 'फ़ाइलें और बैकअप',
  'settings.hub.custom-fields': 'कस्टम फ़ील्ड',
  'settings.hub.custom-fields.desc': 'ट्रेड और समीक्षाओं में अपने फ़ील्ड जोड़ें।',
  'settings.hub.symbols-and-tags': 'सिंबल और टैग',
  'settings.hub.symbols.desc': 'आप जिन टिकरों में ट्रेड करते हैं, उनके एसेट प्रकार के साथ।',
  'settings.hub.tags.desc': 'लेबल जिन्हें आप ट्रेड में जोड़ सकते हैं।',
  'settings.hub.mistakes.desc': 'गलतियाँ जिन्हें आप ट्रेड पर दर्ज कर सकते हैं।',
  'settings.hub.events.desc': 'इवेंट जिन्हें आप ट्रेड पर दर्ज कर सकते हैं।',
  'settings.hub.checklists': 'चेकलिस्ट',
  'settings.hub.create-on-open': 'खाली अवधि खोलने पर बनाएँ',
  'settings.hub.period.day': 'दिन',
  'settings.hub.trading-day': 'ट्रेडिंग दिवस',
  'settings.hub.analytics': 'विश्लेषण',
  'settings.hub.risk': 'जोखिम',
  'settings.hub.break-even': 'ब्रेक-ईवन',
  'settings.hub.currency-and-dates': 'मुद्रा और तिथियाँ',
  'settings.hub.currency-and-dates.desc':
    'मुद्रा, R-मल्टीपल, MAE/MFE इकाइयाँ और तिथि व समय प्रारूप।',
  'settings.hub.numbers': 'संख्याएँ',
  'settings.hub.dates-and-times': 'तिथियाँ और समय',
  'settings.hub.appearance': 'रूप-रंग और नेविगेशन',
  'settings.hub.appearance.desc':
    'एक्सेंट रंग, होम, साइडबार और लिंक व नए ट्रेड कैसे खुलते हैं।',
  'settings.hub.privacy': 'गोपनीयता',
  'settings.hub.privacy.desc': 'स्क्रीन पर और साझा छवियों में संवेदनशील मान छिपाएँ।',
  'settings.hub.notifications': 'सूचनाएँ',
  'settings.hub.notifications.desc': 'आपको कौन-सी अपडेट सूचनाएँ दिखती हैं।',
  'settings.hub.home': 'होम',
  'settings.hub.sidebars': 'साइडबार',
  'settings.hub.opening-links': 'लिंक खोलना',
  'settings.hub.updates': 'अपडेट',
  'settings.general.date-format': 'तारिख का प्रारूप',
  'settings.general.date-format-desc':
    'संपूर्ण प्लगइन में दिनांक प्रदर्शित करने का प्रारूप',
  'settings.general.use-24-hour-time': '24 घंटे के समय प्रारूप का उपयोग करें',
  'settings.general.use-24-hour-time-desc':
    'समय को 12-घंटे पूर्वाह्न/अपराह्न प्रारूप (2:30 अपराह्न) के बजाय 24-घंटे प्रारूप (14:30) में प्रदर्शित करें',
  'settings.general.show-seconds-desc':
    'ट्रेड एंट्री और एग्जिट बार दर्ज करते समय सेकंड प्रदर्शित करें।',
  'settings.general.skip-weekends': 'सप्ताहांत छोड़ें',
  'settings.general.skip-weekends-desc':
    'सक्षम होने पर, Journalit पूरे प्लगइन में सप्ताहांत को गैर-ट्रेडिंग दिनों के रूप में मानता है। यदि आप शनिवार और रविवार को ट्रेड या रिव्यू गतिविधि करते हैं तो इसे अक्षम करें।',
  'settings.general.week-start': 'सप्ताह आरंभ दिवस',
  'settings.general.week-start-desc':
    'चुनें कि आपका ट्रेडिंग सप्ताह किस दिन शुरू होगा। साप्ताहिक रिव्यूज़ और रिपोर्ट को प्रभावित करता है।',
  'settings.general.analytics-date-basis': 'विश्लेषिकी दिनांक आधार',
  'settings.general.analytics-date-basis-desc':
    'स्विंग व्यापारियों के लिए सर्वोत्तम. विश्लेषण के लिए एंट्री दिनांक या अंतिम एग्जिट दिनांक का उपयोग करता है। एग्जिट दिनांक मोड केवल बंद ट्रेड्स की गणना करता है और सीधे P&L ट्रेड्स के लिए एग्जिट दिनांक की आवश्यकता होती है।',
  'settings.general.analytics-date-basis-entry': 'एंट्री दिनांक',
  'settings.general.analytics-date-basis-exit': 'एग्जिट दिनांक',
  'settings.general.dollar-value-input-desc':
    'सक्षम होने पर, मात्रा (शेयर/लॉट/अनुबंध) के बजाय डॉलर राशि (उदाहरण के लिए, $10,000) के रूप में पोजीशन साइज़ दर्ज करें। मात्रा की गणना कीमत से स्वचालित रूप से की जाएगी। स्टॉक के लिए सर्वोत्तम कार्य करता है; वायदा/विदेशी मुद्रा में अनुबंध गुणक होते हैं जिनका हिसाब नहीं दिया जाता है।',
  'settings.general.dollar-value': 'डॉलर का मूल्य',
  'settings.general.mae-mfe-input-mode-price': 'मूल्य स्तर',
  'settings.general.mae-mfe-input-mode-dollar': 'डॉलर का मूल्य',
  'settings.general.mae-mfe-display-unit': 'MAE/MFE डिस्प्ले यूनिट',
  'settings.general.mae-mfe-display-unit-desc':
    'एनालिटिक्स और ट्रेड लॉग पर मुद्रा या वायदा टिकों में MAE/MFE प्रदर्शित करें। टिक मोड स्वचालित रूप से सहेजे गए ट्रेड डेटा को बदले बिना पात्र मौजूदा वायदा ट्रेड्स की पुनर्गणना करता है।',
  'settings.general.mae-mfe-display-dollar': 'मुद्रा',
  'settings.general.mae-mfe-display-ticks': 'टिक',
  'common.ticks': 'ticks',
  'dashboard.mae-mfe-ticks.partial-coverage':
    '{total} ट्रेड्स में से केवल {eligible} में फ्यूचर्स टिक डेटा है। यह मीट्रिक अयोग्य ट्रेड्स को बाहर करता है।',
  'settings.general.cutoff-time': 'ट्रेडिंग दिवस का कटऑफ समय',
  'settings.general.cutoff-time-desc':
    'वह समय जो किसी ट्रेडिंग दिन के अंत को परिभाषित करता है। इस समय के बाद ट्रेड्स को अगले दिन के साथ समूहीकृत किया जाएगा। (24 घंटे का प्रारूप, उदाहरण के लिए, 23:30 रात 11:30 बजे तक)',
  'settings.general.break-even-threshold-mode': 'ब्रेक-ईवन थ्रेशोल्ड प्रकार',
  'settings.general.break-even-threshold-mode-desc':
    'अब से बंद होने वाली ट्रेड में यह सीमा सहेजी जाएगी। जिन ट्रेड की सीमा सहेजी नहीं गई है, वे अब भी इन सेटिंग्स का इस्तेमाल करेंगी।',
  'settings.general.break-even-mode-fixed': 'निश्चित राशि सीमा',
  'settings.general.break-even-mode-percent': 'वर्तमान अकाउंट बैलेंस का प्रतिशत',
  'settings.general.break-even-percent': 'सम-विच्छेद प्रतिशत',
  'settings.general.break-even-percent-desc':
    'शून्य के आसपास सममित सीमा (वर्तमान अकाउंट बैलेंस का ±X%)। समाधानयोग्य अकाउंट बैलेंस के बिना ट्रेड्स को जीत/नुकसान के आँकड़ों से बाहर रखा गया है।',
  'settings.general.break-even-range': 'ब्रेक ईवन रेंज',
  'settings.general.break-even-range-desc':
    'ट्रेड्स को ब्रेक ईवन मानने के लिए P&L रेंज को परिभाषित करें। उदाहरण के लिए, न्यूनतम: -20 और अधिकतम: 20 सेट करने पर -$20 और +$20 के बीच ट्रेड्स को ब्रेक ईवन माना जाएगा। सटीक $0.00 को ही ब्रेक ईवन मानने के लिए दोनों को 0 पर सेट करें। न्यूनतम अधिकतम से कम या उसके बराबर होना चाहिए.',
  'settings.general.break-even-min-aria': 'ब्रेक ईवन रेंज न्यूनतम',
  'settings.general.break-even-max-aria': 'ब्रेक ईवन रेंज अधिकतम',
  'settings.general.default-risk': 'डिफ़ॉल्ट जोखिम राशि',
  'settings.general.default-risk-desc': 'खाते की मुद्रा में निश्चित राशि।',
  'settings.general.default-risk-percent-desc':
    'खाते की शेष राशि का प्रतिशत। एक से अधिक खाते हों तो ट्रेड में एक शेष राशि चुनें।',
  'settings.general.default-risk-percent': 'डिफ़ॉल्ट जोखिम (प्रतिशत)',
  'settings.general.default-risk-rule': 'डिफ़ॉल्ट जोखिम नियम',
  'settings.general.default-risk-rule-desc':
    'नए ट्रेड पर लागू होता है। सेव करने पर जोखिम राशि तय हो जाती है।',
  'settings.general.default-risk-fixed': 'निश्चित राशि',
  'settings.general.default-risk-percent-option': 'शेष राशि का प्रतिशत',
  'settings.general.default-risk-account-preview': 'खाते का पूर्वावलोकन',
  'settings.general.default-risk-account-preview-desc':
    'पूर्वावलोकन के लिए चुना गया खाता सहेजा नहीं जाता।',
  'settings.general.default-risk-choose-account': 'खाता चुनें',
  'settings.general.display-r-multiples': 'आर-गुणकों को प्रदर्शित करें',
  'settings.general.display-r-multiples-desc':
    'पूरे प्लगइन में मुद्रा राशियों के बजाय आर-एकाधिक मान (जोखिम-से-इनाम अनुपात) दिखाएं',
  'settings.general.hide-dollar-amounts-in-r-mode': 'R मोड में मुद्रा राशियाँ छिपाएँ',
  'settings.general.hide-dollar-amounts-in-r-mode-desc':
    'जब परिणाम R-multiple में दिखते हैं, तो ट्रेड फ़ॉर्म परिणाम, MAE और MFE केवल R में दिखाता है। ट्रेड अब भी आपकी मुद्रा में सहेजे जाते हैं; जोखिम राशि और शुल्क उसे दिखाते रहते हैं।',
  'settings.general.include-copy-accounts-analytics':
    'सभी-अकाउंट एनालिटिक्स में कॉपी अकाउंट्स शामिल करें',
  'settings.general.include-copy-accounts-analytics-desc':
    'सक्षम होने पर, सभी-अकाउंट ट्रेडिंग एनालिटिक्स में व्युत्पन्न कॉपी-अकाउंट परिणाम शामिल होते हैं और उन्हें अकाउंट-स्तर ट्रेड्स के रूप में गिना जाता है।',
  'settings.general.include-unrealized-pnl':
    'एनालिटिक्स में अनरियलाइज़्ड P&L शामिल करें',
  'settings.general.include-unrealized-pnl-desc':
    'सक्षम होने पर, नेट P&L कुल में प्राइस स्नैपशॉट वाले खुले पोजीशन का अनरियलाइज़्ड P&L शामिल होता है, जो रियलाइज़्ड नतीजों से अलग दिखता है। विन रेट और स्ट्रीक्स जैसे ट्रेड रिजल्ट आँकड़े केवल रियलाइज़्ड रहते हैं।',
  'settings.general.notification-settings': 'अधिसूचना सेटिंग्स',
  'settings.general.sync-notifications': 'सिंक सूचनाएं',
  'settings.general.sync-notifications-desc':
    'सिंक संचालन पूरा होने पर सूचनाएं दिखाएं',
  'settings.general.sync-notifications-aria': 'सिंक सूचनाएं सक्षम करें',
  'settings.general.sync-notifications-toggled': 'सिंक सूचनाएं {status}',
  'settings.general.new-trade-notifications': 'नई ट्रेड सूचनाएं',
  'settings.general.new-trade-notifications-desc':
    'नई ट्रेड फ़ाइलों का पता चलने पर सूचनाएं दिखाएं',
  'settings.general.new-trade-notifications-aria': 'नई ट्रेड सूचनाएं सक्षम करें',
  'settings.general.new-trade-notifications-toggled': 'नई ट्रेड सूचनाएं {status}',
  'settings.general.update-notifications': 'अद्यतन सूचनाएं दिखाएँ',
  'settings.general.update-notifications-desc':
    'अपडेट अनुस्मारक और अपडेट के बाद नई सुविधाएँ दिखाएँ।',
  'settings.general.backup-restore-section': 'बैकअप, पुनर्सेटअप और रीसेट',
  'settings.general.export-settings': 'एक्सपोर्ट सेटिंग्स',
  'settings.general.export-settings-desc':
    'बैकअप या किसी अन्य वॉल्ट में स्थानांतरण के लिए सभी प्लगइन सेटिंग्स को JSON फ़ाइल के रूप में डाउनलोड करें',
  'settings.general.export-settings-exporting': 'एक्सपोर्ट किया जा रहा है...',
  'settings.general.import-settings': 'इंपोर्ट सेटिंग्स',
  'settings.general.import-settings-desc':
    'पिछली एक्सपोर्ट किया गया JSON फ़ाइल से सेटिंग्स को पुनर्स्थापित करें। सेटिंग्स को वर्तमान मूल्यों के साथ विलय कर दिया जाएगा।',
  'settings.general.import-settings-importing': 'इंपोर्ट करते हुए...',
  'settings.general.reset-to-defaults': 'डिफ़ॉल्ट पर रीसेट',
  'settings.general.reset-to-defaults-desc':
    'सभी प्लगइन सेटिंग्स को उनके डिफ़ॉल्ट मानों पर रीसेट करें। एक बैकअप स्वचालित रूप से बनाया जाएगा.',
  'settings.general.reset-to-defaults-warning':
    'चेतावनी: यह सभी कस्टम विकल्प, अकाउंट सेटिंग्स और लेआउट हटा देगा।',
  'settings.general.reset-to-defaults-resetting': 'रीसेट किया जा रहा है...',
  'settings.general.enabled': 'सक्षम',
  'settings.general.disabled': 'अक्षम',
  'settings.customization.trade-form-layout.button': 'लेआउट अनुकूलित करें',
  'settings.customization.tickers-symbols': 'सिंबल्स/प्रतीक',
  'settings.customization.symbol-mappings': 'प्रतीक मानचित्रण',

  'settings.customization.setups': 'सेटअप्स',
  'settings.customization.mistakes': 'गलतियाँ',
  'settings.customization.tags': 'टैग्स',
  'settings.customization.events': 'घटनाएँ',

  'settings.customization.options.confirm.update-notes': 'ठीक है (नोट अपडेट करें)',
  'settings.customization.options.confirm.save-name': 'केवल नाम सहेजें',
  'settings.customization.options.confirm.cancel': 'कार्रवाई रद्द करें',
  'settings.customization.options.type.tickers': 'सिंबल्स',
  'settings.customization.options.type.accounts': 'अकाउंट्स',
  'settings.customization.options.type.account-types': 'अकाउंट प्रकार',
  'settings.customization.options.type.mistakes': 'गलतियाँ',
  'settings.customization.options.type.tags': 'टैग्स',
  'settings.customization.options.type.events': 'घटनाएँ',
  'settings.customization.options.asset-type.cfd': 'CFD',
  'settings.customization.options.notice.empty-name':
    'विकल्प का नाम खाली नहीं हो सकता',
  'settings.customization.options.notice.invalid-ticker':
    'अमान्य सिंबल प्रारूप. केवल अक्षरों, संख्याओं और अवधियों की अनुमति है।',
  'settings.customization.options.notice.added':
    '{type} में "{newValue}" विकल्प जोड़ा गया',
  'settings.customization.options.notice.duplicate':
    'डुप्लिकेट विकल्प: {newValue} पहले से मौजूद है',
  'settings.customization.options.notice.asset-type-required':
    'इंस्ट्रूमेंट्स के लिए एसेट टाइप आवश्यक है',
  'settings.customization.options.notice.updated-with-notes':
    'विकल्प को "{oldValue}" से "{newValue}" में अपडेट किया गया और {count} नोट्स को अपडेट किया गया',
  'settings.customization.options.notice.updated':
    'विकल्प को "{oldValue}" से "{newValue}" में अपडेट किया गया',
  'settings.customization.options.confirm.rename-message':
    'क्या आप उन सभी मौजूदा नोटों को अपडेट करना चाहते हैं जो "{oldValue}" का उपयोग करके इसके बजाय "{newValue}" का उपयोग करते हैं? यह सभी नोट्स को खोजेगा और जहां भी विकल्प मान मिलेगा उसे अपडेट कर देगा।',
  'settings.customization.options.notice.cannot-delete-archived':
    '"संग्रहीत" अकाउंट प्रकार को हटाया नहीं जा सकता - यह अकाउंट्स को संग्रहीत करने के लिए आरक्षित है',
  'settings.customization.options.confirm.remove-message':
    'क्या आप वाकई "{option}" को हटाना चाहते हैं? इसे असंपादित नहीं किया जा सकता है।',
  'settings.customization.options.confirm.remove-tag-message':
    'वैश्विक टैग "{option}" हटाएं? यह इसे प्रत्येक Journalit ट्रेड और सेटअप नोट से हटा देता है।',
  'settings.customization.options.notice.removed': 'हटाया गया विकल्प "{option}"',
  'settings.customization.options.notice.remove-failed': 'विकल्प हटाना विफल रहा',
  'settings.customization.options.confirm.reset-message':
    'क्या आप वाकई सभी {type} को डिफ़ॉल्ट विकल्पों पर रीसेट करना चाहते हैं? इसे असंपादित नहीं किया जा सकता है।',
  'settings.customization.options.confirm.reset-tag-message':
    'वैश्विक टैग सूची और रंगों को उनके डिफ़ॉल्ट पर रीसेट करें? ट्रेड और सेटअप नोटों को पहले से ही निर्दिष्ट टैग उन नोटों में रहेंगे।',
  'settings.customization.options.notice.reset-success':
    '{type} को डिफ़ॉल्ट विकल्पों पर रीसेट करें',
  'settings.customization.options.notice.no-options-to-reset':
    'डिफ़ॉल्ट {type} विकल्प पहले से ही उपयोग में हैं',
  'settings.customization.options.notice.mapping-symbols-required':
    'दोनों प्रतीक आवश्यक हैं',
  'settings.customization.options.notice.mapping-added':
    'मैपिंग जोड़ी गई: {imported} → {base}',
  'settings.customization.options.notice.mapping-add-failed':
    'मैपिंग जोड़ने में विफल',
  'settings.customization.options.notice.mapping-deleted':
    'मैपिंग हटाई गई: {symbol}',
  'settings.customization.options.notice.mapping-delete-failed':
    'मैपिंग हटाने में विफल',
  'settings.customization.options.empty-state':
    'अभी तक कोई कस्टम {type} नहीं जोड़ा गया है।',
  'settings.customization.options.label.save-changes': 'परिवर्तनों को सहेजें',
  'settings.customization.options.label.cancel-editing': 'संपादन रद्द करें',
  'settings.customization.options.label.edit-option': '{option} संपादित करें',
  'settings.customization.options.label.remove-option': '{option} हटाएं',
  'settings.customization.options.field.pip-size': 'पिप का आकार',
  'settings.customization.options.field.priority': 'प्राथमिकता:',
  'settings.customization.options.field.default-event-notes':
    'डिफ़ॉल्ट ईवेंट नोट्स:',
  'settings.customization.options.placeholder.default-event-notes':
    'इस ईवेंट का चयन होने पर नोट्स स्वत: भर जाएंगे',
  'settings.customization.options.aria.confirm-add': '{type} जोड़ने की पुष्टि करें',
  'settings.customization.options.label.locked': 'बंद',
  'settings.customization.options.reset.name': 'डिफ़ॉल्ट पर रीसेट करें',
  'settings.customization.options.reset.desc':
    'इस सूची को डिफ़ॉल्ट सूची से बदलें। ट्रेड्स में पहले से भरे मान बने रहते हैं।',
  'settings.customization.options.placeholder.new-name': 'नया {type} नाम',
  'settings.customization.options.placeholder.dollar-per-point': '$/बिंदु',
  'settings.customization.options.placeholder.tick-size': 'टिक आकार',
  'settings.customization.options.placeholder.tick-value': 'मान पर टिक करें',
  'settings.customization.options.placeholder.lot-size': 'बड़ा आकार',
  'settings.customization.options.placeholder.pip-value': 'पिप मूल्य',
  'settings.customization.options.placeholder.pip-size': 'पिप का आकार',
  'settings.customization.options.field.optional': '(वैकल्पिक)',
  'settings.customization.options.mapping.description':
    'स्वचालित विशिष्ट लुकअप के लिए अनुबंध-विशिष्ट प्रतीकों (उदाहरण के लिए, NQZ5) को आधार प्रतीकों (उदाहरण के लिए, NQ) में मैप करें',
  'settings.customization.options.mapping.auto-detected': 'स्वत: पता लगाए',
  'settings.customization.options.mapping.manual': 'मैनुअल',
  'settings.customization.options.mapping.created-at': '{date} बनाया गया',
  'settings.customization.options.mapping.no-mappings':
    'अभी तक कोई प्रतीक मानचित्रण नहीं. जब अनुबंध प्रतीकों का पता लगाया जाता है तो CSV इंपोर्ट के दौरान मैपिंग स्वचालित रूप से बनाई जाती है।',
  'settings.customization.options.mapping.placeholder-imported':
    'इंपोर्ट किया गया प्रतीक (जैसे, NQZ5)',
  'settings.customization.options.mapping.placeholder-base':
    'आधार चिह्न (जैसे, NQ)',
  'settings.customization.options.mapping.button-add': 'मैपिंग जोड़ें',
  'settings.customization.options.placeholder.add-new': 'नया {type} जोड़ें',
  'settings.customization.options.aria.delete-mapping': 'मैपिंग हटाएँ',
  'settings.customization.options.instrument.specs-futures':
    '${dollar}/pt, {tick} टिक, ${value} टिक वैल',
  'settings.customization.options.instrument.specs-forex':
    '{lot} लॉट, ${pip} पिप वैल, {size} पिप आकार',
  'settings.customization.options.instrument.built-in': '(अंतर्निहित)',
  'settings.customization.options.instrument.mapped-to':
    '{base} पर मैप किया गया ({base} की विशिष्टताओं का उपयोग करता है)',
  'settings.customization.options.instrument.no-specs': '(कोई विशिष्टता सेट नहीं)',
  'settings.customization.options.commission.costs': 'लागत',
  'settings.customization.options.commission.add-rule': '+ लागत नियम जोड़ें',
  'settings.customization.options.commission.applies-to': 'पर लागू होता है',
  'settings.customization.options.commission.method': 'तरीका',
  'settings.customization.options.commission.entry': 'एंट्री',
  'settings.customization.options.commission.exit': 'एग्जिट',
  'settings.customization.options.commission.round-trip': 'राउंड ट्रिप',
  'settings.customization.options.commission.all-accounts': 'सभी अकाउंट्स',
  'settings.customization.options.commission.per-side': 'प्रति पक्ष',
  'settings.customization.options.commission.remove-rule': 'लागत नियम हटाएँ',

  'button.remove': 'हटाएँ',

  'button.move-up': 'ऊपर ले जाएँ',
  'button.move-down': 'नीचे ले जाएँ',

  'settings.customization.trade-fields': 'कस्टम ट्रेड फ़ील्ड',
  'settings.customization.custom-fields.description':
    'हर ट्रेड में अपने फ़ील्ड जोड़ें, जैसे सेशन, टाइमफ़्रेम या सेटअप ग्रेड। ये ट्रेड फ़ॉर्म के उन्नत टैब में दिखते हैं, ट्रेड नोट के फ्रंटमैटर में सेव होते हैं, और ट्रेड लॉग में क्रमबद्ध व फ़िल्टर किए जा सकने वाले कॉलम बन सकते हैं।',
  'settings.customization.custom-fields.title': 'कस्टम फ़ील्ड ({count})',
  'settings.customization.custom-fields.manage-desc':
    'अपने कस्टम ट्रेड फॉर्म फ़ील्ड प्रबंधित करें',
  'settings.customization.custom-fields.type-dropdown': 'ड्रॉप डाउन',
  'settings.customization.custom-fields.type-multiselect': 'बहु-चयन',
  'settings.customization.custom-fields.type-suffix': 'मैदान',
  'settings.customization.custom-fields.option-count.one': '{count} विकल्प',
  'settings.customization.custom-fields.option-count.few': '{count} विकल्प',
  'settings.customization.custom-fields.option-count.many': '{count} विकल्प',
  'settings.customization.custom-fields.option-count.other': '{count} विकल्प',
  'settings.customization.custom-fields.no-fields':
    'अभी तक कोई कस्टम फ़ील्ड परिभाषित नहीं है',
  'settings.customization.custom-fields.no-fields-desc':
    'ऐसे एक फ़ील्ड से शुरू करें जिसकी आप बाद में सच में समीक्षा करेंगे, जैसे आपने किस सेशन में ट्रेड किया या सेटअप आपकी योजना से कितना मेल खाता था।',
  'settings.customization.custom-fields.add-new': 'नया फ़ील्ड जोड़ें',

  'settings.customization.custom-fields.edit-field-with-name':
    '“{fieldLabel}” संपादित करें',
  'settings.customization.custom-fields.configure-desc':
    'नीचे अपना कस्टम फ़ील्ड सेटिंग्स कॉन्फ़िगर करें',
  'settings.customization.custom-fields.actions': 'कार्रवाई',
  'settings.customization.custom-fields.actions-desc':
    'अपने कस्टम फ़ील्ड प्रबंधित करें',
  'settings.customization.custom-fields.add-button': 'कस्टम फ़ील्ड जोड़ें',
  'settings.customization.custom-fields.delete-all-button': 'सभी फ़ील्ड हटाएँ',
  'settings.customization.custom-fields.editor.title': 'फ़ील्ड कॉन्फ़िगरेशन',
  'settings.customization.custom-fields.editor.label': 'फील्ड लेबल',
  'settings.customization.custom-fields.editor.label-desc':
    'इस फ़ील्ड के लिए प्रदर्शन नाम',
  'settings.customization.custom-fields.editor.label-placeholder':
    'फ़ील्ड लेबल दर्ज करें',
  'settings.customization.custom-fields.editor.key': 'फ्रंटमैटर कुंजी',
  'settings.customization.custom-fields.editor.key-desc':
    'यह कुंजी आपकी ट्रेड फ़ाइलों में दिखाई देगी:',
  'settings.customization.custom-fields.editor.key-placeholder': 'फ़ील्ड_नाम',
  'settings.customization.custom-fields.editor.key-reserved':
    '⚠️ आरक्षित फ़ील्ड का नाम',
  'settings.customization.custom-fields.editor.type': 'क्षेत्र प्रकार',
  'settings.customization.custom-fields.editor.type-desc': 'इनपुट फ़ील्ड का प्रकार',
  'settings.customization.custom-fields.editor.placeholder': 'प्लेसहोल्डर टेक्स्ट',
  'settings.customization.custom-fields.editor.placeholder-desc':
    'खाली फ़ील्ड में वैकल्पिक प्लेसहोल्डर टेक्स्ट दिखाया गया है',
  'settings.customization.custom-fields.editor.placeholder-input':
    'प्लेसहोल्डर टेक्स्ट दर्ज करें',
  'settings.customization.custom-fields.editor.trade-log': 'ट्रेड लॉग',
  'settings.customization.custom-fields.editor.trade-log-desc':
    'नियंत्रित करें कि ट्रेड लॉग कॉलम के रूप में जोड़े जाने पर यह फ़ील्ड कैसा दिखाई देगा',
  'settings.customization.custom-fields.editor.column-label':
    'ट्रेड लॉग कॉलम लेबल',
  'settings.customization.custom-fields.editor.column-label-desc':
    'वैकल्पिक छोटा लेबल केवल ट्रेड लॉग हेडर में उपयोग किया जाता है',
  'settings.customization.custom-fields.editor.column-label-placeholder':
    'डिफ़ॉल्ट रूप से फ़ील्ड लेबल का उपयोग करें',
  'settings.customization.custom-fields.editor.display-as-currency':
    'मुद्रा के रूप में प्रदर्शित करें',
  'settings.customization.custom-fields.editor.display-as-currency-desc':
    'इस संख्या फ़ील्ड को केवल ट्रेड लॉग में मुद्रा मान के रूप में प्रारूपित करें',
  'settings.customization.custom-fields.editor.dropdown-sort':
    'ड्रॉपडाउन सॉर्ट मोड',
  'settings.customization.custom-fields.editor.dropdown-sort-desc':
    'डिफ़ॉल्ट रूप से अक्षम. सॉर्टिंग तभी सक्षम करें जब इस ड्रॉपडाउन का कोई सार्थक क्रम हो।',
  'settings.customization.custom-fields.editor.dropdown-sort.disabled': 'अक्षम',
  'settings.customization.custom-fields.editor.dropdown-sort.alphabetical':
    'वर्णमाला',
  'settings.customization.custom-fields.editor.dropdown-sort.numeric':
    'संख्यात्मक',
  'settings.customization.custom-fields.editor.dropdown-sort.option-order':
    'विन्यस्त विकल्प क्रम',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display':
    'संक्षिप्त प्रदर्शन',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display-desc':
    'चुनें कि ट्रेड लॉग विस्तारित मोड बंद होने पर बहुचयनित मान कैसे प्रस्तुत होते हैं',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.count':
    'बैज गिनती',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.values':
    'मूल्य सूची',
  'settings.customization.custom-fields.editor.validation': 'मान्यकरण',
  'settings.customization.custom-fields.editor.validation-desc':
    'फ़ील्ड सत्यापन नियम',
  'settings.customization.custom-fields.editor.validation.required':
    'आवश्यक क्षेत्र',
  'settings.customization.custom-fields.editor.validation.required-desc':
    'इस फ़ील्ड को अनिवार्य बनाएं',
  'settings.customization.custom-fields.editor.validation.min-length':
    'न्यूनतम लंबाई',
  'settings.customization.custom-fields.editor.validation.min-length-desc':
    'वर्णों की न्यूनतम संख्या',
  'settings.customization.custom-fields.editor.validation.no-min':
    'कोई न्यूनतम नहीं',
  'settings.customization.custom-fields.editor.validation.max-length':
    'ज्यादा से ज्यादा लंबाई',
  'settings.customization.custom-fields.editor.validation.max-length-desc':
    'वर्णों की अधिकतम संख्या',
  'settings.customization.custom-fields.editor.validation.no-max':
    'कोई अधिकतम नहीं',
  'settings.customization.custom-fields.editor.validation.min-value':
    'न्यूनतम मूल्य',
  'settings.customization.custom-fields.editor.validation.min-value-desc':
    'न्यूनतम अनुमत संख्या',
  'settings.customization.custom-fields.editor.validation.max-value':
    'अधिकतम मूल्य',
  'settings.customization.custom-fields.editor.validation.max-value-desc':
    'अधिकतम अनुमत संख्या',
  'settings.customization.custom-fields.editor.options': 'ऑप्शंस',
  'settings.customization.custom-fields.editor.options-desc':
    'इस क्षेत्र के लिए उपलब्ध विकल्प',
  'settings.customization.custom-fields.editor.add-option': 'नया विकल्प जोड़ें',
  'settings.customization.custom-fields.editor.add-option-desc':
    'एक नया विकल्प दर्ज करें',
  'settings.customization.custom-fields.editor.add-option-placeholder':
    'नया विकल्प दर्ज करें',
  'settings.customization.custom-fields.editor.allow-create':
    'नए विकल्प बनाने की अनुमति दें',
  'settings.customization.custom-fields.editor.allow-create-desc':
    'ट्रेड फॉर्म में इस फ़ील्ड का उपयोग करते समय उपयोगकर्ता नए विकल्प बना सकते हैं',
  'settings.customization.custom-fields.editor.save': 'फ़ील्ड सहेजें',
  'settings.customization.custom-fields.editor.delete': 'फ़ील्ड हटाएँ',
  'settings.customization.custom-fields.type.text': 'मूलपाठ',
  'settings.customization.custom-fields.type.number': 'संख्या',
  'settings.customization.custom-fields.type.date': 'तारीख',
  'settings.customization.custom-fields.type.datetime': 'दिनांक समय',
  'settings.customization.custom-fields.type.time': 'समय',
  'settings.customization.custom-fields.error.cannot-save':
    'फ़ील्ड सहेजा नहीं जा सकता: {error}',
  'settings.customization.custom-fields.error.duplicate-key':
    'इस frontmatter कुंजी वाला एक फ़ील्ड पहले से मौजूद है',
  'settings.customization.custom-fields.error.save-failed': 'फ़ील्ड सहेजने में विफल.',
  'settings.customization.custom-fields.notice.import-summary':
    'कुल {totalCount} में से इंपोर्ट किया गया {validCount} वैध फ़ील्ड',
  'settings.customization.custom-fields.delete.confirm-message':
    'क्या आप वाकई कस्टम फ़ील्ड "{fieldLabel}" को हटाना चाहते हैं?',
  'settings.customization.custom-fields.delete.cannot-undo':
    'इस एक्शन को वापस नहीं किया जा सकता।',
  'settings.customization.custom-fields.convert.action':
    '{fieldLabel} को रेटिंग में बदलें',
  'settings.customization.custom-fields.convert.title':
    '{fieldLabel} को रेटिंग में बदलें',
  'settings.customization.custom-fields.convert.editor-name': 'बिल्ट-इन रेटिंग',
  'settings.customization.custom-fields.convert.editor-desc':
    'Journalit में हर ट्रेड के लिए स्टार रेटिंग है। हर ट्रेड का {fieldLabel} मान उसमें ले जाएँ।',
  'settings.customization.custom-fields.convert.intro':
    'हर ट्रेड का {fieldLabel} मान उसकी स्टार रेटिंग बन जाता है। फ़ील्ड हटाने तक आपके {fieldLabel} मान बने रहते हैं।',
  'settings.customization.custom-fields.convert.empty':
    'किसी भी ट्रेड में {fieldLabel} मान नहीं है।',
  'settings.customization.custom-fields.convert.scale-label':
    '{fieldLabel} का पैमाना',
  'settings.customization.custom-fields.convert.scale-out-of': '{max} में से',
  'settings.customization.custom-fields.convert.scale-custom': 'कस्टम',
  'settings.customization.custom-fields.convert.scale-custom-max':
    'सबसे बड़ा मान',
  'settings.customization.custom-fields.convert.table':
    '{fieldLabel} के मान और उनकी रेटिंग',
  'settings.customization.custom-fields.convert.col-trades': 'ट्रेड',
  'settings.customization.custom-fields.convert.value-rating':
    '{value} के लिए रेटिंग',
  'settings.customization.custom-fields.convert.skip': 'नहीं बदला जाएगा',
  'settings.customization.custom-fields.convert.unreadable.one':
    '{count} ट्रेड का मान रेटिंग के रूप में नहीं पढ़ा जा सकता और उसे नहीं बदला जाएगा।',
  'settings.customization.custom-fields.convert.unreadable.other':
    '{count} ट्रेड के मान रेटिंग के रूप में नहीं पढ़े जा सकते और उन्हें नहीं बदला जाएगा।',
  'settings.customization.custom-fields.convert.conflict.one':
    '{count} ट्रेड की पहले से अलग रेटिंग है',
  'settings.customization.custom-fields.convert.conflict.other':
    '{count} ट्रेड की पहले से अलग रेटिंग है',
  'settings.customization.custom-fields.convert.conflict-keep': 'उनकी रेटिंग रखें',
  'settings.customization.custom-fields.convert.conflict-overwrite':
    '{fieldLabel} इस्तेमाल करें',
  'settings.customization.custom-fields.convert.summary-rate.one':
    '{count} ट्रेड को रेट करेगा',
  'settings.customization.custom-fields.convert.summary-rate.other':
    '{count} ट्रेड को रेट करेगा',
  'settings.customization.custom-fields.convert.summary-done.one':
    '{count} पहले से बदला गया',
  'settings.customization.custom-fields.convert.summary-done.other':
    '{count} पहले से बदले गए',
  'settings.customization.custom-fields.convert.summary-skip.one':
    '{count} नहीं बदला जाएगा',
  'settings.customization.custom-fields.convert.summary-skip.other':
    '{count} नहीं बदले जाएँगे',
  'settings.customization.custom-fields.convert.submit.one':
    '{count} ट्रेड रेट करें',
  'settings.customization.custom-fields.convert.submit.other':
    '{count} ट्रेड रेट करें',
  'settings.customization.custom-fields.convert.continue': 'जारी रखें',
  'settings.customization.custom-fields.convert.progress':
    'ट्रेड रेट हो रहे हैं: {total} में से {done}',
  'settings.customization.custom-fields.convert.done.one':
    '{count} ट्रेड रेट किया गया।',
  'settings.customization.custom-fields.convert.done.other':
    '{count} ट्रेड रेट किए गए।',
  'settings.customization.custom-fields.convert.changed.one':
    'यह डायलॉग खोलने के बाद {count} ट्रेड बदला गया, इसलिए उसे छुआ नहीं गया। उसे शामिल करने के लिए इसे फिर से खोलें।',
  'settings.customization.custom-fields.convert.changed.other':
    'यह डायलॉग खोलने के बाद {count} ट्रेड बदले गए, इसलिए उन्हें छुआ नहीं गया। उन्हें शामिल करने के लिए इसे फिर से खोलें।',
  'settings.customization.custom-fields.convert.failed.one':
    '{count} ट्रेड अपडेट नहीं हो सका:',
  'settings.customization.custom-fields.convert.failed.other':
    '{count} ट्रेड अपडेट नहीं हो सके:',
  'settings.customization.custom-fields.convert.remove-title':
    '{fieldLabel} हटाएँ?',
  'settings.customization.custom-fields.convert.remove-desc.one':
    'उस {count} ट्रेड से {fieldLabel} मिटाता है जिसकी रेटिंग में अब वह मान है, फिर फ़ील्ड हटाता है।',
  'settings.customization.custom-fields.convert.remove-desc.other':
    'उन {count} ट्रेड से {fieldLabel} मिटाता है जिनकी रेटिंग में अब वह मान है, फिर फ़ील्ड हटाता है।',
  'settings.customization.custom-fields.convert.remove-keeps.one':
    '{count} ट्रेड अपना {fieldLabel} मान रखेगा क्योंकि उसे बदला नहीं गया।',
  'settings.customization.custom-fields.convert.remove-keeps.other':
    '{count} ट्रेड अपना {fieldLabel} मान रखेंगे क्योंकि उसे बदला नहीं गया।',
  'settings.customization.custom-fields.convert.remove-confirm.one':
    '{count} ट्रेड से {fieldLabel} मिटाएँ और फ़ील्ड हटाएँ?',
  'settings.customization.custom-fields.convert.remove-confirm.other':
    '{count} ट्रेड से {fieldLabel} मिटाएँ और फ़ील्ड हटाएँ?',
  'settings.customization.custom-fields.convert.remove-views':
    '{fieldLabel} का इस्तेमाल करने वाले ट्रेड लॉग कॉलम, फ़िल्टर और लेआउट ब्लॉक इसे दिखाना बंद कर देंगे।',
  'settings.customization.custom-fields.convert.remove': '{fieldLabel} हटाएँ',
  'settings.customization.custom-fields.convert.remove-progress':
    '{fieldLabel} हटाया जा रहा है: {total} में से {done}',
  'settings.customization.custom-fields.convert.removed':
    '{fieldLabel} हटा दिया गया। आपकी रेटिंग बनी रहेंगी।',
  'settings.customization.custom-fields.convert.remove-incomplete':
    'कुछ ट्रेड अपडेट नहीं हुए, इसलिए {fieldLabel} रखा गया। हटाना पूरा करने के लिए इसे फिर से खोलें।',
  'settings.customization.custom-fields.convert.remove-field-failed':
    '{fieldLabel} हर ट्रेड से हटा दिया गया, लेकिन फ़ील्ड नहीं हटाया जा सका। इसे कस्टम ट्रेड फ़ील्ड से हटाएँ।',
  'settings.customization.custom-fields.convert.field-changed':
    '{fieldLabel} को कहीं और बदला या हटाया गया, इसलिए बाकी ट्रेड अपडेट नहीं हुए। जारी रखने के लिए इसे फिर से खोलें।',
  'settings.customization.custom-fields.reset.confirm-message':
    'क्या आप वाकई सभी कस्टम फ़ील्ड हटाना चाहते हैं?',
  'settings.customization.custom-fields.saved-options.title':
    'सहेजे गए कस्टम विकल्प',
  'settings.customization.custom-fields.saved-options.description':
    'उपयोगकर्ताओं द्वारा कस्टम फ़ील्ड के लिए बनाए गए विकल्पों को प्रबंधित करें',
  'settings.customization.custom-fields.saved-options.delete-error':
    'विकल्प हटाने में विफल.',
  'settings.customization.custom-fields.saved-options.clear-error':
    'विकल्प साफ़ करने में विफल.',
  'settings.customization.custom-fields.option.delete-confirm':
    'क्या आप वाकई "{optionName}" विकल्प को हटाना चाहते हैं?',
  'settings.customization.custom-fields.option.clear-confirm':
    'क्या आप वाकई "{fieldLabel}" के लिए सभी सहेजे गए विकल्प हटाना चाहते हैं?',
  'settings.customization.review-fields': 'कस्टम रिव्यू फ़ील्ड',
  'settings.customization.review-fields.description':
    'रिव्यू नोट्स के लिए कस्टम फ़ील्ड बनाएं। इन फ़ील्ड्स को reviewCustomFields के अंतर्गत संग्रहीत किया जाता है और बाद में इन्हें मासिक, साप्ताहिक और दैनिक रिव्यूज़ में इनहेरिट किया जा सकता है।',
  'settings.customization.review-fields.title': 'रिव्यू फ़ील्ड्स ({count})',
  'settings.customization.review-fields.manage-desc':
    'रिव्यू नोट्स के लिए कस्टम फ़ील्ड प्रबंधित करें',
  'settings.customization.review-fields.no-fields':
    'अभी तक कोई कस्टम रिव्यू फ़ील्ड परिभाषित नहीं है',
  'settings.customization.review-fields.no-fields-desc':
    'रिव्यू फ़ील्ड का उपयोग रिव्यू-नोट विजेट द्वारा किया जाएगा और ट्रेड फॉर्म या ट्रेड लॉग में दिखाई नहीं देगा।',
  'settings.customization.review-fields.add-button': 'रिव्यू फ़ील्ड जोड़ें',
  'settings.customization.review-fields.delete-all-button':
    'सभी रिव्यू फ़ील्ड हटाएँ',
  'settings.customization.review-fields.add-new': 'नया रिव्यू फ़ील्ड जोड़ें',
  'settings.customization.review-fields.edit-field-with-name':
    '“{fieldLabel}” संपादित करें',
  'settings.customization.review-fields.configure-desc':
    'नीचे अपना रिव्यू फ़ील्ड सेटिंग्स कॉन्फ़िगर करें',
  'settings.customization.review-fields.actions-desc':
    'अपने कस्टम रिव्यू फ़ील्ड प्रबंधित करें',
  'settings.customization.review-fields.default-label': 'नया रिव्यू फ़ील्ड',
  'settings.customization.review-fields.unknown-field': 'अज्ञात रिव्यू फ़ील्ड',
  'settings.customization.review-fields.field-summary':
    'प्रकार: {type} • रिव्यूज़: {reviews}',
  'settings.customization.review-fields.error.save-failed':
    'रिव्यू फ़ील्ड सहेजने में विफल.',
  'settings.customization.review-fields.delete.confirm-message':
    'क्या आप वाकई कस्टम रिव्यू फ़ील्ड "{fieldLabel}" को हटाना चाहते हैं?',
  'settings.customization.review-fields.reset.confirm-message':
    'क्या आप वाकई सभी कस्टम रिव्यू फ़ील्ड हटाना चाहते हैं?',
  'settings.customization.review-fields.editor.title': 'रिव्यू फ़ील्ड कॉन्फ़िगरेशन',
  'settings.customization.review-fields.editor.label-desc':
    'इस रिव्यू फ़ील्ड के लिए प्रदर्शन नाम',
  'settings.customization.review-fields.editor.label-placeholder':
    'रिव्यू फ़ील्ड लेबल दर्ज करें',
  'settings.customization.review-fields.editor.key': 'रिव्यू फ़ील्ड कुंजी',
  'settings.customization.review-fields.editor.key-desc':
    'यह कुंजी रिव्यू नोट frontmatter के अंदर संग्रहीत की जाएगी',
  'settings.customization.review-fields.editor.type-desc':
    'रिव्यू फ़ील्ड इनपुट का प्रकार',
  'settings.customization.review-fields.editor.description': 'विवरण',
  'settings.customization.review-fields.editor.description-desc':
    'इस रिव्यू फ़ील्ड के लिए वैकल्पिक सहायता पाठ',
  'settings.customization.review-fields.editor.description-placeholder':
    'बताएं कि इस क्षेत्र का उपयोग कैसे किया जाना चाहिए',
  'settings.customization.review-fields.editor.placeholder-desc':
    'स्थानीय रिव्यू मान दर्ज करते समय वैकल्पिक प्लेसहोल्डर टेक्स्ट दिखाया जाता है',
  'settings.customization.review-fields.editor.placeholder-input':
    'रिव्यू फ़ील्ड प्लेसहोल्डर दर्ज करें',

  'settings.customization.review-fields.editor.group': 'फ़ील्ड समूह',
  'settings.customization.review-fields.editor.group-desc':
    'वह रिव्यू फ़ील्ड समूह चुनें जिससे यह फ़ील्ड संबंधित है।',
  'settings.customization.review-fields.groups.add-button': 'समूह जोड़ें',
  'settings.customization.review-fields.groups.default-name': 'नया समूह',
  'settings.customization.review-fields.groups.untitled': 'शीर्षकहीन समूह',
  'settings.customization.review-fields.groups.ungrouped': 'असमूहीकृत',
  'settings.customization.review-fields.groups.field-count': '{count} फ़ील्ड',
  'settings.customization.review-fields.groups.empty':
    'इस समूह में अभी तक कोई फ़ील्ड नहीं है.',
  'settings.customization.review-fields.groups.rename-prompt': 'समूह नाम',
  'settings.customization.review-fields.groups.delete-message':
    'रिव्यू फ़ील्ड समूह "{groupName}" हटाएँ?',
  'settings.customization.review-fields.groups.delete-note':
    'इस समूह के फ़ील्ड असमूहीकृत हो जाएंगे. उनके सहेजे गए रिव्यू मान हटाए नहीं गए हैं।',
  'settings.customization.review-fields.groups.error.duplicate':
    'इस नाम वाला एक रिव्यू फ़ील्ड समूह पहले से मौजूद है।',
  'settings.customization.review-fields.groups.error.save-failed':
    'रिव्यू फ़ील्ड समूह सहेजने में विफल.',
  'settings.customization.review-fields.editor.compact': 'कॉम्पैक्ट डिस्प्ले',
  'settings.customization.review-fields.editor.compact-desc':
    'जब यह फ़ील्ड रिव्यू विजेट्स में दिखाई दे तो कॉम्पैक्ट रेंडरिंग को प्राथमिकता दें',
  'settings.customization.review-fields.editor.appears-on': 'इस पर दिखता है',
  'settings.customization.review-fields.editor.appears-on-desc':
    'रिव्यू नोट प्रकार जो इस फ़ील्ड को दिखा सकते हैं',
  'settings.customization.review-fields.editor.editable-on': 'इस पर संपादन योग्य',
  'settings.customization.review-fields.editor.editable-on-desc':
    'रिव्यू नोट प्रकार जहां उपयोगकर्ता स्थानीय मान दर्ज कर सकते हैं',
  'settings.customization.review-fields.editor.inherit-to': 'इसमें इनहेरिट',
  'settings.customization.review-fields.editor.inherit-to-desc':
    'निचले रिव्यू नोट प्रकार जो इस फ़ील्ड से विरासत में मिले मान प्रदर्शित कर सकते हैं',
  'settings.customization.review-fields.editor.inheritance': 'इनहेरिटेंस सक्षम करें',
  'settings.customization.review-fields.editor.inheritance-desc':
    'इस फ़ील्ड को उच्च-समय सीमा रिव्यू नोट्स से पढ़ने की अनुमति दें',
  'settings.customization.review-fields.editor.inheritance-mode': 'इनहेरिटेंस मोड',
  'settings.customization.review-fields.editor.inheritance-mode-desc':
    'नियंत्रित करता है कि चाइल्ड रिव्यूज़ इनहेरिट किए गए मान, स्थानीय मान या दोनों दिखाते हैं या नहीं',
  'settings.customization.review-fields.editor.sources': 'इनहेरिटेंस स्रोत',
  'settings.customization.review-fields.editor.sources-desc':
    'उच्च-समय-सीमा रिव्यू प्रकार इस फ़ील्ड को विरासत में मिल सकते हैं',

  'settings.customization.review-fields.editor.options-desc':
    'इस रिव्यू फ़ील्ड के लिए उपलब्ध विकल्प',
  'settings.customization.review-fields.editor.allow-create-desc':
    'रिव्यू नोट्स में इस फ़ील्ड का उपयोग करते समय उपयोगकर्ता नए विकल्प बना सकते हैं',
  'settings.customization.review-fields.editor.save': 'रिव्यू फ़ील्ड सहेजें',
  'settings.customization.review-fields.editor.delete': 'रिव्यू फ़ील्ड हटाएँ',
  'settings.customization.review-fields.inheritance-mode.inherit-only':
    'केवल विरासत में मिला है',
  'settings.customization.review-fields.inheritance-mode.local-only':
    'केवल स्थानीय',
  'settings.customization.review-fields.inheritance-mode.inherit-and-local':
    'विरासत में मिला हुआ और स्थानीय',
  'onboarding.welcome.title': 'Journalit में आपका स्वागत है',
  'onboarding.welcome.subtitle': 'एक ट्रेडिंग जर्नल जो आपके डिवाइस पर रहता है।',
  'onboarding.welcome.cta': 'मेरा जर्नल सेट करें',
  'onboarding.welcome.chart.week': 'सप्ताह {count}',
  'onboarding.view.title': 'Journalit ऑनबोर्डिंग',

  'onboarding.common.continue': 'जारी रखना',
  'onboarding.common.close': 'बंद करें',

  'onboarding.features.badge.pro': 'प्रो',

  'onboarding.features.graphic.syncing': 'ट्रेड्स सिंक हो रहा है...',
  'onboarding.features.graphic.complete': 'सिंक पूर्ण',
  'onboarding.features.graphic.direction.long': 'LONG',
  'onboarding.features.graphic.direction.short': 'SHORT',
  'onboarding.features.graphic.status.win': 'जीत',
  'onboarding.features.graphic.status.loss': 'हानि',
  'onboarding.activation.title': 'Journalit में साइन इन करें',

  'onboarding.activation.status.initializing':
    'आपका प्रमाणीकरण कोड जनरेट किया जा रहा है...',

  'onboarding.activation.status.error': 'भाग लेना विफल हुआ',
  'onboarding.activation.error.init':
    'साइन-इन प्रारंभ करने में असमर्थ. अपने इंटरनेट कनेक्शन की जाँच करें और पुन: प्रयास करें।',
  'onboarding.activation.error.denied':
    'साइन-इन अस्वीकृत कर दिया गया. आप बाद में सेटिंग्स से साइन इन कर सकते हैं।',
  'onboarding.activation.error.expired':
    'प्रमाणीकरण कोड समाप्त हो गया. कृपया साइन-इन प्रक्रिया पुनः प्रारंभ करें.',
  'onboarding.activation.error.generic': 'कुछ गलत हो गया। कृपया पुन: प्रयास करें।',
  'onboarding.activation.error.save':
    'साइन-इन सफल हुआ लेकिन सहेजने में विफल रहा। कृपया प्लगइन पुनः आरंभ करें और पुनः प्रयास करें।',
  'onboarding.activation.error.connection':
    'कनेक्शन टूट गया। कृपया अपना इंटरनेट जांचें और पुनः प्रयास करें।',
  'onboarding.activation.notice.invalid-url':
    'अमान्य सक्रियण यूआरएल. कृपया समर्थन से संपर्क करें.',

  'onboarding.activation.notice.popup-blocked-manual':
    'कृपया इस URL को अपने ब्राउज़र में खोलें: {url}',
  'onboarding.activation.notice.copy-code-failed':
    'कोड कॉपी करने में विफल. कृपया मैन्युअल रूप से कॉपी करें.',
  'onboarding.activation.label.code': 'आपका प्रमाणीकरण कोड',
  'onboarding.activation.button.copy': 'कोड कॉपी करें',
  'onboarding.activation.button.copy-link': 'लिंक की प्रतिलिपि करें',
  'onboarding.activation.button.copied': 'नकल की गई!',
  'onboarding.activation.step.open-browser':
    'अपना ब्राउज़र खोलने के लिए नीचे क्लिक करें',
  'onboarding.activation.step.enter-code': 'अपना प्रमाणीकरण कोड दर्ज करें',
  'onboarding.activation.step.complete-signin': 'पूर्ण साइन-इन',
  'onboarding.activation.step.return-here': 'स्वचालित पूर्णता के लिए यहां वापस लौटें',
  'onboarding.activation.button.open-browser': 'साइन इन करने के लिए ब्राउज़र खोलें',
  'onboarding.activation.waiting.title': 'साइन-इन की प्रतीक्षा में...',
  'onboarding.activation.waiting.hint':
    'इसमें आमतौर पर एक मिनट से भी कम समय लगता है',
  'onboarding.activation.success.title': 'साइन इन पूर्ण!',

  'onboarding.notice.complete-failed': 'ऑनबोर्डिंग पूर्णता सहेजने में विफल.',
  'onboarding.notice.completed': 'आपका जर्नल तैयार है। ऑनबोर्डिंग पूर्ण हुई।',
  'onboarding.familiarity.title': 'क्या आपने पहले Obsidian इस्तेमाल किया है?',
  'onboarding.familiarity.subtitle':
    'Journalit Obsidian के अंदर चलता है। अगर यह आपके लिए नया है, तो हम सिर्फ़ ज़रूरी चीज़ें दिखाएँगे।',
  'onboarding.familiarity.option.yes.label': 'हाँ, मुझे पता है',
  'onboarding.familiarity.option.yes.description': 'परिचय छोड़ें।',
  'onboarding.familiarity.option.no.label': 'नहीं, Obsidian मेरे लिए नया है',
  'onboarding.familiarity.option.no.description': 'एक छोटी स्क्रीन, कोई टूर नहीं।',
  'onboarding.orientation.title': 'जानने योग्य चार बातें',
  'onboarding.orientation.subtitle':
    'Journalit इस्तेमाल करने के लिए बस इतना ही चाहिए।',
  'onboarding.orientation.inside.title': 'Journalit Obsidian के अंदर चलता है',
  'onboarding.orientation.inside.body':
    'पहले Obsidian सीखने की ज़रूरत नहीं है। यह स्क्रीन एक Journalit व्यू है।',
  'onboarding.orientation.sidebar.title': 'साइडबार से आप नेविगेट करते हैं',
  'onboarding.orientation.sidebar.body':
    'होम, डैशबोर्ड, ट्रेड लॉग और आपके रिव्यू सब वहीं हैं।',
  'onboarding.orientation.sidebar.action': 'मुझे साइडबार दिखाएँ',
  'onboarding.orientation.sidebar.action-mobile': 'साइडबार खोलें',
  'onboarding.orientation.sidebar.hint': 'वह बाईं ओर है। यह स्क्रीन खुली रहती है।',
  'onboarding.orientation.sidebar.hint-mobile':
    'यह इस स्क्रीन के ऊपर खुलता है। वापस आने के लिए स्वाइप करें या बाहर टैप करें।',
  'onboarding.orientation.tabs.title': 'व्यू टैब के रूप में खुलते हैं',
  'onboarding.orientation.tabs.body': 'इसी की तरह। ऊपर से उनके बीच स्विच करें।',
  'onboarding.orientation.privacy.title': 'आपका जर्नल आपके डिवाइस पर रहता है',
  'onboarding.orientation.privacy.body':
    'नोट्स, स्क्रीनशॉट और रिव्यू आपकी अपनी फ़ाइलें हैं। केवल वे ट्रेड जिन्हें आप इंपोर्ट या सिंक करते हैं, Journalit के सर्वर से होकर जाते हैं।',
  'onboarding.orientation.continue': 'समझ गया',
  'onboarding.data-source.title': 'आपके ट्रेड अभी कहाँ हैं?',
  'onboarding.data-source.subtitle':
    'अपना इतिहास साथ लाएँ, ताकि आपके आँकड़े पहले दिन से मायने रखें।',
  'onboarding.data-source.option.broker.label': 'मेरे ब्रोकर या प्लेटफ़ॉर्म पर',
  'onboarding.data-source.option.broker.description':
    'उसे कनेक्ट करें, या उसका एक्सपोर्ट इम्पोर्ट करें।',
  'onboarding.data-source.option.file.label': 'मेरी अपनी स्प्रेडशीट में',
  'onboarding.data-source.option.file.description':
    'Excel, Google Sheets या CSV में रखा आपका जर्नल।',
  'onboarding.data-source.option.fresh.label':
    'अभी कहीं नहीं, मैं नई शुरुआत कर रहा हूँ',
  'onboarding.data-source.option.fresh.description': 'ट्रेड करते समय उन्हें जोड़ें।',
  'onboarding.data-source.option.sample.label': 'अभी कहीं नहीं, मुझे एक नमूना देखने दें',
  'onboarding.data-source.option.sample.description':
    'अपने ट्रेड जोड़ने से पहले एक तैयार जर्नल देखें।',
  'onboarding.broker.title': 'कौन सा ब्रोकर या प्लेटफ़ॉर्म?',
  'onboarding.awaiting.sign-in.action': 'जारी रखने के लिए साइन इन करें',
  'onboarding.awaiting.sign-in.body':
    'पहले साइन इन करें या मुफ़्त Journalit खाता बनाएँ। फिर आपके ट्रेड आपके जर्नल में आ जाएँगे।',
  'onboarding.broker.badge.sync': 'ऑटो-सिंक',
  'onboarding.broker.search': 'ब्रोकर और प्लेटफ़ॉर्म खोजें',
  'onboarding.broker.subtitle': 'हम आपके ट्रेड लाने का सबसे अच्छा तरीका चुनेंगे।',
  'onboarding.broker.option.unlisted.label': 'सूची में नहीं है',
  'onboarding.broker.option.metatrader4.label': 'MetaTrader 4',
  'onboarding.broker.option.metatrader5.label': 'MetaTrader 5',
  'onboarding.broker.request.title': 'अभी सूची में नहीं? बताएँ कौन सा ब्रोकर',
  'onboarding.broker.request.body':
    'नए ब्रोकर अनुरोध पर जोड़े जाते हैं। बताएँ कौन सा (निर्यात नमूना मदद करता है); तब तक फ़ाइल निर्यात को हाथ से मैप किया जा सकता है।',
  'onboarding.broker.request.discord': 'Discord पर अनुरोध करें',
  'onboarding.broker.request.continue': 'मैन्युअल आयात के साथ जारी रखें',
  'onboarding.broker.loading': 'समर्थित ब्रोकर जाँचे जा रहे हैं...',
  'onboarding.broker.offline':
    'पूरी सूची लोड नहीं हो सकी। आप फिर भी समर्थित ब्रोकर कनेक्ट कर सकते हैं या फ़ाइल इम्पोर्ट कर सकते हैं।',
  'onboarding.personalise.title': 'कुछ त्वरित विकल्प',
  'onboarding.personalise.subtitle':
    'हम आपके जवाबों के आधार पर Journalit को पर्सनलाइज़ करते हैं।',
  'onboarding.personalise.style.question': 'आप कैसे ट्रेड करते हैं?',
  'onboarding.personalise.style.scalping': 'दिन में कई ट्रेड',
  'onboarding.personalise.style.intraday': 'दिन में कुछ ट्रेड, रात भर कुछ नहीं',
  'onboarding.personalise.style.swing': 'दिनों या हफ़्तों तक होल्ड',
  'onboarding.personalise.style.position': 'हफ़्तों या महीनों तक होल्ड',
  'onboarding.personalise.account.question': 'किस तरह का खाता?',
  'onboarding.personalise.account.personal': 'व्यक्तिगत',
  'onboarding.personalise.account.practice': 'डेमो या अभ्यास',
  'onboarding.personalise.account.prop': 'प्रॉप-फर्म चैलेंज या फंडेड',
  'onboarding.personalise.asset.question': 'आप मुख्य रूप से क्या ट्रेड करते हैं?',
  'onboarding.personalise.asset.stock': 'स्टॉक',
  'onboarding.personalise.asset.futures': 'फ़्यूचर्स',
  'onboarding.personalise.asset.forex': 'फ़ॉरेक्स',
  'onboarding.personalise.asset.crypto': 'क्रिप्टो',
  'onboarding.personalise.asset.options': 'ऑप्शंस',
  'onboarding.personalise.asset.mixed': 'मिश्रित',
  'onboarding.first-trade.title': 'अपना पहला ट्रेड जोड़ें',
  'onboarding.first-trade.subtitle':
    'आपका जर्नल तैयार है। एक ट्रेड दर्ज करें और Journalit उसी से काम शुरू कर देगा।',
  'onboarding.first-trade.cta': 'मेरा पहला ट्रेड जोड़ें',
  'onboarding.first-trade.sample': 'नमूना डेटा के साथ देखें',
  'onboarding.preparing-sample.title': 'आपका नमूना जर्नल तैयार हो रहा है',
  'onboarding.preparing-sample.body':
    'इसमें बस कुछ सेकंड लगते हैं। नोट्स लिखे जाने के दौरान Obsidian थोड़ा धीमा लग सकता है।',
  'onboarding.preparing-sample.starting': 'शुरू हो रहा है…',
  'onboarding.preparing-sample.hint':
    'आप कोने में मौजूद बैज से कभी भी नमूना जर्नल हटा सकते हैं।',
  'onboarding.preparing-sample.failed.title': 'नमूना जर्नल नहीं बन सका',
  'onboarding.preparing-sample.failed.body':
    'फिर से कोशिश करें या शुरू करने का दूसरा तरीका चुनें।',
  'onboarding.preparing-sample.retry': 'फिर से कोशिश करें',
  'onboarding.sample-exploring.title': 'आप नमूना जर्नल देख रहे हैं',
  'onboarding.sample-exploring.body':
    'आराम से देखें। नमूने से बाहर निकलने पर हम यहीं से आगे बढ़ेंगे: अपना जर्नल व्यक्तिगत बनाएँ और पहला ट्रेड जोड़ें।',
  'onboarding.sample-exploring.exit': 'नमूने से बाहर निकलें और जारी रखें',
  'onboarding.sample-exploring.failed.title':
    'नमूना जर्नल को पुनर्स्थापित नहीं किया जा सका',
  'onboarding.sample-exploring.failed.body':
    'बचे हुए हिस्से को हटाने के लिए नमूने से बाहर निकलें, फिर अपना जर्नल सेट करना जारी रखें।',
  'onboarding.awaiting.first-sync.title': 'ब्रोकर कनेक्शन पूरा करें',
  'onboarding.awaiting.first-sync.body':
    'सेटिंग्स > Trade Sync में कनेक्शन पूरा करें। आपके पहले ट्रेड सिंक होते ही यह सेटअप अपने आप बंद हो जाएगा।',
  'onboarding.awaiting.first-sync.action': 'Trade Sync खोलें',
  'onboarding.awaiting.first-import.title': 'अपनी फ़ाइल इम्पोर्ट करें',
  'onboarding.awaiting.first-import.body':
    'Trade Import टैब में इम्पोर्ट पूरा करें। आपके पहले ट्रेड आते ही यह सेटअप अपने आप बंद हो जाएगा।',
  'onboarding.awaiting.first-import.action': 'Trade Import खोलें',
  'onboarding.awaiting.first-trade.title': 'अपना पहला ट्रेड सहेजें',
  'onboarding.awaiting.first-trade.body':
    'आपका पहला ट्रेड सहेजते ही यह सेटअप अपने आप बंद हो जाएगा।',
  'onboarding.awaiting.first-trade.action': 'ट्रेड जोड़ें',
  'onboarding.awaiting.change-route': 'दूसरा तरीका चुनें',
  'onboarding.notice.personalise-failed':
    'आपके सेटअप विकल्प लागू नहीं हो सके। आप उन्हें बाद में सेटिंग्स में बदल सकते हैं।',
  'onboarding.notice.trade-sync-open-failed': 'Trade Sync खोलने में असमर्थ.',
  'onboarding.notice.skip-failed': 'ऑनबोर्डिंग स्किप सहेजने में विफल.',

  'widget.goals.title.daily': 'दैनिक लक्ष्य',
  'widget.goals.title.weekly': 'साप्ताहिक लक्ष्य',
  'widget.goals.title.monthly': 'मासिक लक्ष्य',
  'widget.goals.title.quarterly': 'त्रैमासिक लक्ष्य',
  'widget.goals.title.yearly': 'वार्षिक लक्ष्य',
  'widget.goals.title.default': 'गोल्स',
  'widget.goals.tooltip.daily':
    'यहां जोड़े गए आइटम केवल आज तक लागू होते हैं। सभी नए डीआरसी पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.goals.tooltip.weekly':
    'यहां जोड़े गए आइटम केवल इस सप्ताह पर लागू होते हैं। सभी नए साप्ताहिक रिव्यूज़ पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.goals.tooltip.monthly':
    'यहां जोड़े गए आइटम केवल इसी महीने पर लागू होते हैं। सभी नए मासिक रिव्यूज़ पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.goals.tooltip.quarterly':
    'यहां जोड़े गए आइटम केवल इस तिमाही पर लागू होते हैं। सभी नए त्रैमासिक रिव्यूज़ पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.goals.tooltip.yearly':
    'यहां जोड़े गए आइटम केवल इस वर्ष पर लागू होते हैं। सभी नए वार्षिक रिव्यूज़ पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.goals.completed': '{completed}/{total} पूरा हुआ',
  'widget.goals.placeholder': 'एक नया लक्ष्य जोड़ें...',
  'widget.goals.empty.preview': 'कोई लक्ष्य कॉन्फ़िगर नहीं किया गया',
  'widget.goals.empty.default': 'कोई लक्ष्य निर्धारित नहीं. नीचे एक जोड़ें.',
  'widget.goals.invalid-context':
    'लक्ष्य विजेट के लिए रिव्यू नोट की आवश्यकता होती है (DRC, साप्ताहिक, मासिक, त्रैमासिक या वार्षिक)',
  'widget.goals.aria.edit': 'लक्ष्य संपादित करें',
  'widget.goals.aria.delete': 'लक्ष्य हटाएँ',
  'review.header.guide.intro.title': 'आपकी समीक्षा यहाँ शुरू होती है',
  'review.header.guide.intro.description':
    'इस समीक्षा में नेविगेट करने और इसे प्रबंधित करने के लिए ज़रूरी सभी चीज़ें हेडर में हैं।',
  'review.header.guide.reviewed.title': 'समीक्षित चिह्नित करें',
  'review.header.guide.reviewed.description':
    'इस नोट को समीक्षित चिह्नित करने के लिए गोले पर क्लिक करें। वापस करने के लिए फिर से क्लिक करें।',
  'review.header.guide.dates.title': 'समीक्षा नोटों के बीच जाएँ',
  'review.header.guide.dates.description':
    'जून या 2026 जैसे तारीख लेबल पर क्लिक करके उसका समीक्षा नोट खोलें।',
  'review.header.guide.controls.title': 'फ़िल्टर, लेआउट और नेविगेशन',
  'review.header.guide.controls.description':
    'ट्रेड फ़िल्टर करने के लिए फ़नल, नोट का लेआउट बदलने के लिए «लेआउट स्विच करें» और समीक्षा अवधियों के बीच जाने के लिए «पिछला» / «अगला» इस्तेमाल करें।',
  'widget.header.name': 'हेडर',

  'widget.header.invalid-context':
    "अमान्य frontmatter: 'प्रकार' (drc/साप्ताहिक-रिव्यू/मासिक-रिव्यू/त्रैमासिक-रिव्यू/ट्रेड) और दिनांक फ़ील्ड (रिव्यूज़ के लिए 'तिथि', ट्रेड्स के लिए 'एंट्रीटाइम') की आवश्यकता है",
  'widget.header.aria.mark-reviewed': 'रिव्यूड के रूप में चिह्नित करने के लिए क्लिक करें',
  'widget.header.aria.mark-not-reviewed':
    'रिव्यूड नहीं के रूप में चिह्नित करने के लिए क्लिक करें',
  'widget.header.unknown-instrument': 'अज्ञात',
  'widget.header.week': 'सप्ताह {number}',
  'widget.header.quarter': 'Q{number}',
  'widget.header.drc': 'DRC',
  'widget.header.nav.prev': 'पिछला',
  'widget.header.nav.next': 'अगला',
  'widget.header.month.0': 'जनवरी',
  'widget.header.month.1': 'फरवरी',
  'widget.header.month.2': 'मार्च',
  'widget.header.month.3': 'अप्रैल',
  'widget.header.month.4': 'मई',
  'widget.header.month.5': 'जून',
  'widget.header.month.6': 'जुलाई',
  'widget.header.month.7': 'अगस्त',
  'widget.header.month.8': 'सितंबर',
  'widget.header.month.9': 'अक्टूबर',
  'widget.header.month.10': 'नवंबर',
  'widget.header.month.11': 'दिसंबर',
  'widget.header.month-short.0': 'जन',
  'widget.header.month-short.1': 'फर',
  'widget.header.month-short.2': 'मार्च',
  'widget.header.month-short.3': 'अप्रैल',
  'widget.header.month-short.4': 'मई',
  'widget.header.month-short.5': 'जून',
  'widget.header.month-short.6': 'जुल',
  'widget.header.month-short.7': 'अग',
  'widget.header.month-short.8': 'सित',
  'widget.header.month-short.9': 'अक्टू',
  'widget.header.month-short.10': 'नव',
  'widget.header.month-short.11': 'दिस',
  'widget.picker.placeholder': 'एक विजेट चुनें...',
  'widget.picker.search-placeholder': 'विजेट्स खोजें...',
  'widget.picker.search-label': 'विजेट्स खोजें',
  'widget.picker.clear-search': 'विजेट खोज साफ़ करें',
  'widget.picker.results-label': 'उपलब्ध विजेट्स',
  'widget.picker.no-results': 'कोई विजेट आपकी खोज से मेल नहीं खाता',
  'widget.category.charts': 'चार्ट',
  'widget.category.statistics': 'आंकड़े',
  'widget.category.content': 'सामग्री',
  'widget.category.tables': 'टेबल',
  'widget.category.layout': 'लेआउट',
  'widget.goals.name': 'गोल्स',
  'widget.goals.description': 'पूर्णता चेकबॉक्स के साथ दैनिक लक्ष्य',
  'widget.review.name': 'रिव्यू',
  'widget.review.description': 'मानसिक और तकनीकी प्रदर्शन ग्रेड',
  'widget.review-context-fields.name': 'रिव्यू संदर्भ फ़ील्ड',
  'widget.review-context-fields.description':
    'रिव्यू नोट्स के लिए संपादन योग्य कस्टम संदर्भ फ़ील्ड',
  'widget.review-context-fields.group.default': 'रिव्यू प्रसंग',

  'widget.review-context-fields.empty-title':
    'इस रिव्यू प्रकार के लिए कोई रिव्यू संदर्भ फ़ील्ड कॉन्फ़िगर नहीं किया गया है।',
  'widget.review-context-fields.empty-desc':
    'पूर्वाग्रह, फोकस, इरादे और अन्य नियोजन संदर्भ को पकड़ने के लिए सेटिंग्स में रिव्यू कस्टम फ़ील्ड बनाएं।',
  'widget.review-context-fields.configure': 'रिव्यू फ़ील्ड कॉन्फ़िगर करें',
  'widget.review-context-fields.service-unavailable':
    'रिव्यू कस्टम फ़ील्ड अभी तक उपलब्ध नहीं हैं।',
  'widget.review-context-fields.unsupported-type': 'असमर्थित रिव्यू फ़ील्ड प्रकार.',
  'widget.review-context-fields.source-missing':
    'यह मूल रिव्यू अभी तक मौजूद नहीं है।',
  'widget.review-context-fields.source-invalid':
    'यह मूल रिव्यू मौजूद है लेकिन वैध रिव्यू नोट नहीं है।',
  'widget.review-context-fields.source-empty':
    'इस मूल रिव्यू में अभी तक कोई विरासत में मिला मान नहीं भरा गया है।',
  'widget.review-context-fields.input-placeholder': '{field} जोड़ें',
  'widget.review-context-fields.expand-all': 'सभी समय-सीमाएँ विस्तृत करें',
  'widget.review-context-fields.collapse-all': 'समय-सीमाएँ संक्षिप्त करें',
  'widget.review-context-fields.show-all': 'सभी {count} दिखाएँ',
  'widget.review-context-fields.show-less': 'कम दिखाएँ',
  'widget.review-context-fields.show-source': '{source} दिखाएँ',
  'widget.review-context-fields.hide-source': '{source} छिपाएँ',

  'widget.review.title': 'प्रदर्शन रिव्यू',
  'widget.review.mental-game': 'मेंटल गेम',
  'widget.review.technical-game': 'टेक्निकल गेम',
  'widget.review.star-hint':
    'पूर्ण स्टार के लिए क्लिक करें, आधे स्टार के लिए फिर से क्लिक करें',
  'widget.review.invalid-context':
    "रिव्यू विजेट को DRC या वीकली रिव्यू नोट की आवश्यकता है (frontmatter प्रकार: 'drc' या 'साप्ताहिक-रिव्यू')",
  'widget.checklist.name': 'जांच सूची',
  'widget.checklist.description': 'सत्र पूर्व तैयारी चेकलिस्ट',
  'widget.session-mistakes.name': 'सत्र की गलतियाँ',
  'widget.session-mistakes.description':
    'सत्र के अंत में दिन भर की व्यवहार संबंधी गलतियों पर नज़र रखें',
  'widget.key-levels.name': 'प्रमुख स्तर',
  'widget.key-levels.description': 'देखने लायक महत्वपूर्ण मूल्य स्तर',
  'widget.market-bias.name': 'मार्केट बायस',
  'widget.market-bias.description':
    'दिन या सप्ताह के लिए लॉन्ग, न्यूट्रल या शॉर्ट बायस सेट करें',
  'widget.market-bias.title.day': 'दैनिक बायस',
  'widget.market-bias.title.week': 'साप्ताहिक बायस',
  'widget.market-bias.tooltip':
    'लेआउट बिल्डर में इस विजेट की सेटिंग्स में एक समग्र बायस और हर सिंबल के लिए एक बायस के बीच बदलें।',
  'widget.market-bias.overall.day': 'आज आपका बायस',
  'widget.market-bias.overall.week': 'इस सप्ताह आपका बायस',
  'widget.market-bias.long': 'लॉन्ग',
  'widget.market-bias.neutral': 'न्यूट्रल',
  'widget.market-bias.short': 'शॉर्ट',
  'widget.market-bias.row-aria': '{row} के लिए बायस',
  'widget.market-bias.save-failed': 'आपका बायस सहेजा नहीं जा सका।',
  'widget.market-bias.invalid-context':
    'यह विजेट केवल DRC और साप्ताहिक रिव्यूज़ में उपलब्ध है',
  'widget.trade-plans.name': 'ट्रेड योजनाएँ',
  'widget.trade-plans.description':
    'उस दिन या सप्ताह के लिए जो ट्रेड लेना चाहते हैं उनकी योजना बनाएँ, और हर योजना का परिणाम तय करें',
  'widget.trade-plans.title.day': 'ट्रेड योजनाएँ',
  'widget.trade-plans.title.week': 'सप्ताह की ट्रेड योजनाएँ',
  'widget.trade-plans.add': 'योजना जोड़ें',
  'widget.trade-plans.link-trade': 'ट्रेड लिंक करें',
  'widget.trade-plans.empty.day': 'इस दिन के लिए कोई योजना नहीं',
  'widget.trade-plans.empty.week': 'इस सप्ताह के लिए कोई योजना नहीं',
  'widget.trade-plans.more-setups': '{count} और: {setups}',
  'widget.trade-plans.planned-on': '{day} को योजना बनाई',
  'widget.trade-plans.level.entry': 'एंट्री {price}',
  'widget.trade-plans.level.stop': 'स्टॉप {price}',
  'widget.trade-plans.level.target': 'टारगेट {price}',
  'widget.trade-plans.open-plan': 'योजना {name} खोलें',
  'widget.trade-plans.invalid-context':
    'यह विजेट केवल DRC और साप्ताहिक रिव्यूज़ में उपलब्ध है',
  'templateEditor.widget.market-bias.bias-for': 'बायस किसके लिए',
  'templateEditor.widget.market-bias.bias-for.overall': 'एक समग्र बायस',
  'templateEditor.widget.market-bias.bias-for.tickers': 'हर सिंबल',
  'templateEditor.widget.market-bias.tickers': 'सिंबल्स',
  'templateEditor.widget.market-bias.tickers-placeholder':
    'सिंबल लिखें और Enter दबाएँ',
  'templateEditor.widget.market-bias.tickers-empty':
    'एक सिंबल जोड़ें। तब तक विजेट एक समग्र बायस दिखाता है।',
  'actions.review.market-bias': 'मार्केट बायस: {value}',
  'actions.review.market-bias.clear': 'मार्केट बायस हटाएँ',
  'widget.key-events.name': 'प्रमुख घटनाएँ',
  'widget.key-events.description': 'इस काल की महत्वपूर्ण घटनाएँ',
  'widget.key-events.title': 'प्रमुख घटनाएँ',
  'widget.key-events.tooltip':
    'मुख्य ईवेंट आपके वीकली रिव्यू में सहेजे जाते हैं और इन्हें यहां DRC में जोड़ा या संपादित किया जा सकता है।',
  'widget.key-events.placeholder': 'ईवेंट चुनें या बनाएं',
  'widget.key-events.color-label': 'रंग:',
  'widget.key-events.color-aria': '{color} रंग चुनें',
  'widget.key-events.day-label': 'दिन:',
  'widget.key-events.notes-placeholder': 'इस घटना के बारे में नोट्स (वैकल्पिक)',
  'widget.key-events.notes-label': 'नोट्स',
  'widget.key-events.default-notes-tooltip':
    'डिफ़ॉल्ट नोट्स सेटिंग्स → अनुकूलन → इवेंट में प्रबंधित किए जाते हैं। यहां किसी ईवेंट का चयन करने से उसके सहेजे गए डिफ़ॉल्ट नोट्स स्वतः भर जाएंगे।',
  'widget.key-events.add-button': 'कार्यक्रम जोड़ें',
  'widget.key-events.today': 'आज',
  'widget.key-events.day-picker-label': 'दिन',
  'widget.key-events.show-all-days': 'पूरा सप्ताह दिखाएँ',
  'widget.key-events.show-one-day': 'एक दिन दिखाएँ',
  'widget.key-events.event-count.one': '{count} इवेंट',
  'widget.key-events.event-count.few': '{count} इवेंट',
  'widget.key-events.event-count.many': '{count} इवेंट',
  'widget.key-events.event-count.other': '{count} इवेंट',
  'widget.key-events.mark-no-news': 'कोई खबर नहीं',
  'widget.key-events.news-question': 'आज बाज़ार को प्रभावित करने वाली कोई खबर?',
  'widget.key-events.no-news': 'आज कोई महत्वपूर्ण खबर नहीं',
  'widget.key-events.clear-no-news': 'कोई खबर नहीं का निशान हटाएं',
  'widget.key-events.empty-state': 'आज के लिए कोई महत्वपूर्ण कार्यक्रम नहीं',
  'widget.key-events.empty-state-sub': 'अपने वीकली रिव्यू में ईवेंट जोड़ें',
  'widget.missed-trades.name': 'मिस्ड ट्रेड्स',
  'widget.missed-trades.description': 'ट्रेड्स जो आपने पहचाने लेकिन नहीं लिए',
  'widget.images.name': 'चार्ट और मीडिया',
  'widget.images.description': 'अपलोड समर्थन के साथ मीडिया हिंडोला',
  'widget.images.invalid-context':
    "मीडिया विजेट को रिव्यू नोट की आवश्यकता है (प्रकार: 'drc', 'साप्ताहिक-रिव्यू', 'मासिक-रिव्यू', 'त्रैमासिक-रिव्यू', या 'वार्षिक-रिव्यू')",
  'widget.images.alt-prefix': 'रिव्यू मीडिया',
  'widget.images.open-fullscreen': 'मीडिया {index} फ़ुलस्क्रीन खोलें',
  'widget.images.delete': 'मीडिया हटाएँ',
  'widget.images.empty': 'कोई मीडिया नहीं',
  'widget.images.placeholder': 'मीडिया URL या फ़ाइल पथ चिपकाएँ...',
  'widget.images.placeholder-add-more': 'अधिक मीडिया जोड़ें...',
  'widget.images.notice-remove-failed': 'इस नोट से मीडिया नहीं हटाया जा सका।',
  'widget.mark-reviewed.name': 'रिव्यूड के रूप में चिह्नित करें',
  'widget.mark-reviewed.description':
    'रिव्यू को टाइमस्टैम्प के साथ पूर्ण के रूप में चिह्नित करने के लिए बैनर',
  'widget.mark-reviewed.status.reviewed': 'की समीक्षा',
  'widget.mark-reviewed.status.pending': 'लंबित समीक्षा',
  'widget.mark-reviewed.button.undo': 'पूर्ववत',
  'widget.mark-reviewed.button.mark': 'रिव्यूड के रूप में चिह्नित करें',
  'widget.pnl-chart.name': 'इक्विटी कर्व',
  'widget.pnl-chart.description': 'समय के साथ संचयी लाभ/हानि',
  'widget.drawdown-chart.name': 'ड्रॉडाउन',
  'widget.drawdown-chart.description':
    'पिछले रियलाइज़्ड P&L हाई से बंद-ट्रेड ड्रॉडाउन राशि',
  'widget.directional-pnl.name': 'दिशात्मक P&L',
  'widget.directional-pnl.description': 'लॉन्ग बनाम शॉर्ट प्रदर्शन तुलना',
  'widget.directional-drawdown.name': 'दिशात्मक रियलाइज़्ड ड्रॉडाउन',
  'widget.directional-drawdown.description':
    'लॉन्ग और शॉर्ट बंद-ट्रेड ड्रॉडाउन राशि कर्व अलग करें',
  'widget.long-drawdown.name': 'लॉन्ग ड्रॉडाउन',
  'widget.long-drawdown.description':
    'बंद-ट्रेड ड्रॉडाउन राशि कर्व केवल लॉन्ग ट्रेड्स के लिए',
  'widget.short-drawdown.name': 'शॉर्ट ड्रॉडाउन',
  'widget.short-drawdown.description':
    'बंद-ट्रेड ड्रॉडाउन राशि कर्व केवल शॉर्ट ट्रेड्स के लिए',
  'widget.trades-chart.name': 'ट्रेड P&L',
  'widget.trades-chart.description': 'प्रत्येक व्यक्तिगत ट्रेड के लिए P&L बार',
  'widget.trades-chart-daily.name': 'दैनिक P&L',
  'widget.trades-chart-daily.description': 'P&L दिन के हिसाब से एकत्रित',
  'widget.trades-chart-weekly.name': 'साप्ताहिक P&L',
  'widget.trades-chart-weekly.description': 'P&L सप्ताह के अनुसार एकत्रित',
  'widget.trades-chart-monthly.name': 'मासिक P&L',
  'widget.trades-chart-monthly.description': 'P&L महीने के हिसाब से एकत्रित',
  'widget.trades-chart-quarterly.name': 'त्रैमासिक P&L',
  'widget.trades-chart-quarterly.description': 'P&L तिमाही द्वारा एकत्रित',
  'widget.stats.name': 'आँकड़े ग्रिड',
  'widget.stats.description': 'ग्रिड प्रारूप में मुख्य प्रदर्शन मेट्रिक्स',
  'widget.stats.no-trades': 'इस अवधि के लिए कोई बंद ट्रेड्स नहीं',
  'widget.stats.vs-prev': 'बनाम पिछला',
  'common.r-missing.title': 'इस ट्रेड के लिए कोई R नहीं',
  'common.r-missing.trade':
    'इस ट्रेड में जोखिम राशि नहीं है, इसलिए इसका परिणाम R में नहीं दिखाया जा सकता।',
  'common.r-missing.fix': 'जोखिम राशि जोड़ें, या सेटिंग्स में डिफ़ॉल्ट जोखिम राशि सेट करें।',
  'common.r-coverage.partial':
    '{total} में से {valid} ट्रेड पर आधारित। बिना जोखिम राशि वाले ट्रेड R में नहीं गिने जाते।',
  'common.r-coverage.none':
    'यहाँ किसी भी ट्रेड में जोखिम राशि नहीं है, इसलिए दिखाने के लिए कोई R नहीं है।',
  'dashboard.r-coverage.no-comparison':
    'कोई बदलाव नहीं दिखाया गया: तुलना अवधि में इस आँकड़े का कोई R मान नहीं है।',
  'dashboard.metrics.past-30d': 'पिछले 30 दिन',

  'widget.stats.net-pnl': 'नेट P&L',
  'widget.stats.win-rate': 'विन रेट',
  'widget.stats.profit-factor': 'प्रॉफिट फैक्टर',
  'widget.stats.expectancy': 'एक्सपेक्टेंसी',
  'widget.stats.total-trades': 'कुल ट्रेड्स',
  'widget.stats.avg-win': 'औसत विन',
  'widget.stats.avg-loss': 'औसत लॉस',
  'widget.stats.pl-ratio': 'पी/एल अनुपात',
  'widget.account-breakdown.name': 'अकाउंट ब्रेकडाउन',
  'widget.account-breakdown.description':
    'इस रिव्यू अवधि में अकाउंट्स के प्रदर्शन की तुलना करें',
  'widget.account-breakdown.empty': 'इस अवधि के लिए कोई बंद ट्रेड्स नहीं',
  'widget.account-breakdown.column.account': 'अकाउंट',
  'widget.account-breakdown.column.trades': 'ट्रेड्स',
  'widget.account-breakdown.column.pnl': 'नेट P&L',
  'widget.account-breakdown.column.win-rate': 'विन रेट',
  'widget.account-breakdown.column.profit-factor': 'प्रॉफिट फैक्टर',
  'widget.tag-performance.name': 'टैग प्रदर्शन',
  'widget.tag-performance.description': 'ट्रेड टैग द्वारा प्रदर्शन विश्लेषण',
  'widget.setup-performance.name': 'सेटअप प्रदर्शन',
  'widget.setup-performance.description': 'सेटअप ट्रेडिंग द्वारा प्रदर्शन विश्लेषण',
  'widget.best-worst-trades.name': 'सबसे अच्छा/सबसे खराब ट्रेड्स',
  'widget.best-worst-trades.description': 'शीर्ष जीत और हार ट्रेड्स',
  'widget.best-worst.best-trade': 'सर्वश्रेष्ठ ट्रेड',
  'widget.best-worst.worst-trade': 'सबसे खराब ट्रेड',
  'widget.best-worst.no-win-trades': 'कोई विजेता ट्रेड्स नहीं',
  'widget.best-worst.no-loss-trades': 'कोई हार नहीं ट्रेड्स',
  'widget.best-worst.best-month': 'सर्वोत्तम महीना',
  'widget.best-worst.worst-month': 'सबसे ख़राब महीना',
  'widget.best-worst.no-profitable-months': 'कोई लाभदायक महीना नहीं',
  'widget.best-worst.no-losing-months': 'कोई घाटे वाला महीना नहीं',
  'widget.best-worst.n-trades': '{count} ट्रेड्स',
  'widget.best-worst.win-rate': '{rate}% विन रेट',
  'widget.best-worst-days.name': 'सबसे अच्छे/सबसे बुरे दिन',
  'widget.best-worst-days.description': 'उच्चतम और निम्नतम P&L दिन',
  'widget.best-worst-days.best-day': 'सबसे अच्छा दिन',
  'widget.best-worst-days.worst-day': 'सबसे ख़राब दिन',
  'widget.best-worst-days.no-profitable-days': 'कोई लाभदायक दिन नहीं',
  'widget.best-worst-days.no-losing-days': 'कोई घाटे वाला दिन नहीं',
  'widget.best-worst-days.trade-count.one': '{count} ट्रेड',
  'widget.best-worst-days.trade-count.few': '{count} ट्रेड्स',
  'widget.best-worst-days.trade-count.many': '{count} ट्रेड्स',
  'widget.best-worst-days.trade-count.other': '{count} ट्रेड्स',
  'widget.best-worst-days.win-rate': '{rate}% विन रेट',
  'widget.best-worst-days.invalid-context':
    'यह विजेट केवल साप्ताहिक और मासिक रिव्यूज़ में उपलब्ध है',
  'widget.position-size.title': 'पोजीशन साइज़',
  'widget.position-size.save-defaults': 'डिफ़ॉल्ट के रूप में सहेजें',
  'widget.position-size.reset-defaults': 'डिफ़ॉल्ट पर पुनः सेट करें',
  'widget.position-size.stock-crypto': 'स्टॉक/क्रिप्टो',
  'widget.position-size.futures': 'फ्यूचर्स',
  'widget.position-size.forex': 'Forex',
  'widget.position-size.account-balance': 'अकाउंट बैलेंस',
  'widget.position-size.risk-percent': 'जोखिम %',
  'widget.position-size.entry-price': 'एंट्री कीमत',
  'widget.position-size.profit-target-optional': 'लाभ लक्ष्य (वैकल्पिक)',
  'widget.position-size.currency-pair': 'मुद्रा जोड़ी',
  'widget.position-size.stop-loss-pips': 'स्टॉप लॉस (पिप्स)',
  'widget.position-size.target-pips-optional': 'लक्ष्य (पिप्स, वैकल्पिक)',
  'widget.position-size.placeholder.example': 'उदाहरण के लिए, {value}',
  'widget.position-size.enter-values': 'मान दर्ज',
  'widget.position-size.risk': 'जोखिम',
  'widget.position-size.reward': 'इनाम',
  'widget.position-size.stop': 'रुकना',
  'widget.position-size.pts': 'अंक',
  'widget.position-size.mini': 'मिनी',
  'widget.position-size.pip-value-info':
    'पिप मूल्य: ${value} (मानक लॉट) | पिप का आकार: {size}',
  'widget.position-size.futures-info':
    '${dollar}/pt | टिक करें: {size} = ${value}',
  'widget.position-size.investment-dollar': 'निवेश ($)',
  'widget.position-size.investment': 'निवेश',
  'widget.best-worst-weeks.name': 'सबसे अच्छे/सबसे बुरे सप्ताह',
  'widget.best-worst-weeks.description': 'उच्चतम और निम्नतम P&L सप्ताह',
  'widget.best-worst-weeks.best-week': 'सर्वोत्तम सप्ताह',
  'widget.best-worst-weeks.worst-week': 'सबसे ख़राब सप्ताह',
  'widget.best-worst-weeks.no-profitable': 'कोई लाभदायक सप्ताह नहीं',
  'widget.best-worst-weeks.no-losing': 'कोई सप्ताह नहीं खोना',
  'widget.best-worst-weeks.week-name': 'सप्ताह {number} ({start} - {end})',
  'widget.best-worst-weeks.trade-count': '{count} ट्रेड्स',
  'widget.best-worst-weeks.win-rate': '{percent}% विन रेट',
  'widget.best-worst-weeks.invalid-context':
    'यह विजेट केवल साप्ताहिक, मासिक, त्रैमासिक और वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.best-worst-months.name': 'सबसे अच्छे/सबसे बुरे महीने',
  'widget.best-worst-months.description': 'उच्चतम और निम्नतम P&L महीने',
  'widget.best-worst-months.invalid-context':
    'यह विजेट केवल त्रैमासिक और वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.best-worst-quarters.name': 'सबसे अच्छी/सबसे ख़राब तिमाहियाँ',
  'widget.best-worst-quarters.description': 'उच्चतम और निम्नतम P&L क्वार्टर',
  'widget.best-worst-quarters.best-quarter': 'सर्वोत्तम तिमाही',
  'widget.best-worst-quarters.worst-quarter': 'सबसे ख़राब तिमाही',
  'widget.best-worst-quarters.no-profitable': 'कोई लाभदायक तिमाही नहीं',
  'widget.best-worst-quarters.no-losing': 'कोई हारा हुआ क्वार्टर नहीं',
  'widget.best-worst-quarters.trade-count': '{count} ट्रेड्स',
  'widget.best-worst-quarters.win-rate': '{percent}% विन रेट',
  'widget.best-worst-quarters.invalid-context':
    'यह विजेट केवल वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.technical-game.name': 'टेक्निकल गेम',
  'widget.technical-game.description': 'DRCs से साप्ताहिक तकनीकी ग्रेड वितरण',
  'widget.mental-game.name': 'मेंटल गेम',
  'widget.mental-game.description': 'DRCs से साप्ताहिक मानसिक ग्रेड वितरण',
  'widget.demon-tracker.name': 'दानव ट्रैकर',
  'widget.demon-tracker.description': 'बार-बार होने वाली ट्रेडिंग गलतियों पर नज़र रखें',
  'widget.trading-score.title': 'ट्रेडिंग स्कोर',
  'widget.trading-score.no-data': 'कोई ट्रेड डेटा नहीं',
  'widget.trading-score.breakdown-title': 'स्कोर ब्रेकडाउन',
  'widget.trading-score.close-breakdown': 'ब्रेकडाउन बंद करें',
  'widget.trading-score.of-weeks': '{count} का',
  'widget.trading-score.start-trading': 'अपना स्कोर अनलॉक करने के लिए ट्रेडिंग शुरू करें',
  'widget.trading-score.one-week-down': '1 सप्ताह कम, चलते रहें!',
  'widget.trading-score.weeks-to-unlock.one': '{count} अनलॉक होने में एक सप्ताह और',
  'widget.trading-score.weeks-to-unlock.few':
    'अनलॉक करने के लिए {count} और सप्ताह',
  'widget.trading-score.weeks-to-unlock.many':
    'अनलॉक करने के लिए {count} और सप्ताह',
  'widget.trading-score.weeks-to-unlock.other':
    'अनलॉक करने के लिए {count} और सप्ताह',
  'widget.trading-score.trades-to-unlock.one':
    'अनलॉक करने के लिए {count} और अधिक ट्रेड',
  'widget.trading-score.trades-to-unlock.few':
    'अनलॉक करने के लिए {count} और अधिक ट्रेड्स',
  'widget.trading-score.trades-to-unlock.many':
    'अनलॉक करने के लिए {count} और अधिक ट्रेड्स',
  'widget.trading-score.trades-to-unlock.other':
    'अनलॉक करने के लिए {count} और अधिक ट्रेड्स',
  'widget.trading-score.collect-more-data':
    'अपना स्कोर अनलॉक करने के लिए थोड़ा और डेटा एकत्र करें',
  'widget.trading-score.trades-logged.one': '{count} ट्रेड लॉग किया गया',
  'widget.trading-score.trades-logged.few': '{count} ट्रेड्स लॉग किया गया',
  'widget.trading-score.trades-logged.many': '{count} ट्रेड्स लॉग किया गया',
  'widget.trading-score.trades-logged.other': '{count} ट्रेड्स लॉग किया गया',
  'widget.trading-score.trades-count': '{count} ट्रेड्स',
  'widget.trading-score.weight': 'वज़न: {weight}%',
  'widget.trading-score.weeks-suffix': '· {weeks}w',
  'widget.trading-score.axis-aria': '{axis}: {score} अंक, {weight}% भार',
  'widget.trading-score.phase.insufficient': 'अपर्याप्त डेटा',
  'widget.trading-score.phase.developing': 'विकासशील',
  'widget.trading-score.phase.established': 'स्थापित',
  'widget.trading-score.axis.profitability': 'लाभप्रदता',
  'widget.trading-score.axis.riskManagement': 'रिस्क मैनेजमेंट',
  'widget.trading-score.axis.execution': 'कार्यान्वयन',
  'widget.trading-score.axis.consistency': 'स्थिरता',
  'widget.trading-score.axis.returnConsistency': 'वापसी संगति',
  'widget.trading-score.axis.experience': 'अनुभव',
  'widget.trading-score.axis.profitability.desc':
    'माप प्रॉफिट फैक्टर और एक्सपेक्टेंसी प्रति ट्रेड',
  'widget.trading-score.axis.riskManagement.desc':
    'मैक्स ड्रॉडाउन नियंत्रण और पुनर्प्राप्ति क्षमता को मापता है',
  'widget.trading-score.axis.execution.desc':
    'विन रेट और औसत जीत/हार अनुपात को मापता है',
  'widget.trading-score.axis.consistency.desc':
    'उपाय स्थिरता और स्ट्रीक नियंत्रण लौटाते हैं',
  'widget.trading-score.axis.returnConsistency.desc':
    'टेक-प्रॉफिट और स्टॉप-लॉस की एकरूपता को मापता है',
  'widget.trading-score.axis.experience.desc':
    'सक्रिय ट्रेडिंग सप्ताहों और निरंतरता को मापता है',
  'widget.trades.name': 'ट्रेड्स',
  'widget.trades.description': 'मुख्य विवरण के साथ ट्रेड्स की सूची',
  'widget.trade-review.name': 'ट्रेड रिव्यू',
  'widget.trade-review.description':
    'प्रत्येक ट्रेड को छवियों, मुख्य तथ्यों और कॉन्फ़िगर किए जा सकने वाले प्रश्नों के साथ रिव्यू करें',
  'widget.trade-review.question.win-what-worked': 'क्या काम किया?',
  'widget.trade-review.placeholder.win-what-worked':
    'आपने इस ट्रेड में क्या अच्छा किया?',
  'widget.trade-review.question.win-repeatable': 'क्या यह दोहराने योग्य था?',
  'widget.trade-review.placeholder.win-repeatable':
    'किस कारण से यह ट्रेड दोहराने योग्य बना?',
  'widget.trade-review.question.key-lesson': 'मुख्य सबक',
  'widget.trade-review.placeholder.key-lesson':
    'आपको इस ट्रेड से क्या याद रखना चाहिए?',
  'widget.trade-review.question.loss-what-went-wrong': 'क्या गलत हो गया?',
  'widget.trade-review.placeholder.loss-what-went-wrong':
    'इस हानि का कारण क्या है?',
  'widget.trade-review.question.loss-valid-or-mistake':
    'क्या यह वैध हानि थी या निष्पादन संबंधी गलती?',
  'widget.trade-review.placeholder.loss-valid-or-mistake':
    'वर्णन करें कि क्या यह प्रक्रिया-मान्य था या टालने योग्य था।',
  'widget.trade-review.question.loss-avoid-next-time': 'अगली बार मैं क्या टालूँगा?',
  'widget.trade-review.placeholder.loss-avoid-next-time':
    'कौन सा विशिष्ट व्यवहार बदलना चाहिए?',
  'widget.trade-review.question.be-managed-correctly':
    'क्या इसका प्रबंधन सही ढंग से किया गया?',
  'widget.trade-review.placeholder.be-managed-correctly':
    'क्या प्रबंधन आपकी योजना से मेल खाता था?',
  'widget.trade-review.status.reviewed': 'रिव्यू हो चुका',
  'widget.trade-review.status.pending': 'लंबित रिव्यू',
  'widget.trade-review.image-alt-prefix': 'ट्रेड रिव्यू छवि',
  'widget.trade-review.no-image': 'कोई ट्रेड छवि नहीं',
  'widget.trade-review.placeholder.default': 'अपने विचार लिखें...',
  'widget.trade-review.step-count': 'प्रश्न {current} / {total}',
  'widget.trade-review.step-follow-up': 'अनुवर्ती',
  'widget.trade-review.previous-question': 'पिछला प्रश्न',
  'widget.trade-review.next-question': 'अगला प्रश्न',
  'widget.trade-review.done-answering': 'प्रश्न पूरे करें',
  'widget.trade-review.edit-answer': 'उत्तर संपादित करें: {question}',
  'widget.trade-review.no-answer': 'कोई उत्तर नहीं',
  'widget.trade-review.summary': 'सारांश',
  'widget.trade-review.finish': 'समाप्त करें',
  'widget.trade-review.back-to-summary': 'सारांश पर लौटें',
  'widget.trade-review.not-answered-count': 'अनुत्तरित: {count}',
  'widget.trade-review.all-answered': 'सभी के उत्तर दिए गए',

  'widget.trade-review.open-trade-note': 'ट्रेड नोट खोलें',

  'widget.trade-review.field.entry': 'एंट्री',
  'widget.trade-review.field.exit': 'एग्जिट',
  'widget.trade-review.field.duration': 'अवधि',
  'widget.trade-review.field.risk': 'जोखिम',
  'widget.trade-review.field.account': 'अकाउंट',
  'widget.trade-review.field.setup': 'सेटअप',
  'widget.trade-review.field.mistakes': 'गलतियाँ',
  'widget.trade-review.field.tags': 'टैग्स',
  'widget.trade-review.more-context': 'अधिक प्रसंग',
  'widget.trade-review.field.position-size': 'साइज़',
  'widget.trade-review.field.stop-loss': 'झड़ने बंद',
  'widget.trade-review.field.take-profit': 'लाभ लेने के',
  'widget.trade-review.field.fees': 'शुल्क',
  'widget.trade-review.field.commission': 'ब्रोकरेज',
  'widget.trade-review.field.mae': 'MAE',
  'widget.trade-review.field.mfe': 'MFE',
  'widget.trade-review.field.thesis': 'थीसिस',
  'widget.trade-review.field.notes': 'नोट्स',
  'widget.trade-review.field.custom-fields': 'कस्टम फ़ील्ड्स',
  'widget.trade-review.loading': 'ट्रेड रिव्यूज़ लोड हो रहा है...',
  'widget.trade-review.no-trades': 'कोई ट्रेड्स से रिव्यू नहीं।',
  'widget.trade-review.time.open': 'खोलें',
  'widget.trade-review.fallback-title': 'ट्रेड {index}',
  'widget.backtest-trades.name': 'बैकटेस्ट ट्रेड्स',
  'widget.backtest-trades.description': 'इस रिव्यू अवधि के लिए बैकटेस्ट ट्रेड्स की सूची',
  'widget.breakdown-daily.name': 'दैनिक सारांश',
  'widget.breakdown-daily.description': 'प्रदर्शन तालिका दिन के अनुसार समूहीकृत',
  'widget.breakdown-weekly.name': 'साप्ताहिक सारांश',
  'widget.breakdown-weekly.description': 'प्रदर्शन तालिका सप्ताह के अनुसार समूहीकृत',
  'widget.breakdown-monthly.name': 'मासिक सारांश',
  'widget.breakdown-monthly.description':
    'प्रदर्शन तालिका को महीने के अनुसार समूहीकृत किया गया',
  'widget.breakdown-quarterly.name': 'त्रैमासिक सारांश',
  'widget.breakdown-quarterly.description':
    'प्रदर्शन तालिका को तिमाही के अनुसार समूहीकृत किया गया',
  'widget.breakdown.empty.days-week': 'इस सप्ताह कोई ट्रेडिंग दिन नहीं',
  'widget.breakdown.empty.weeks-month': 'इस महीने कोई ट्रेडिंग सप्ताह नहीं',
  'widget.breakdown.empty.months-quarter': 'इस तिमाही में कोई ट्रेडिंग महीना नहीं',
  'widget.breakdown.empty.quarters-year': 'इस वर्ष कोई ट्रेडिंग क्वार्टर नहीं',
  'widget.table.header.date': 'तारीख',
  'widget.table.header.week': 'सप्ताह',
  'widget.table.header.month': 'महीना',
  'widget.table.header.quarter': 'क्वार्टर',

  'widget.table.header.trades': 'ट्रेड्स',
  'widget.table.header.pnl': 'P&L',
  'widget.table.header.win-rate': 'जीतना%',
  'widget.table.header.profit-factor': 'पीएफ',
  'widget.table.header.tag': 'टैग',
  'widget.table.header.setup': 'सेटअप',
  'widget.table.header.a-games': 'A गेम्स',
  'widget.table.header.b-games': 'B गेम्स',
  'widget.table.header.c-games': 'C गेम्स',
  'widget.table.header.rating': 'रेटिंग',
  'widget.table.header.avg-rating': 'औसत रेटिंग',
  'widget.demon-tracker.column.demon': 'राक्षस',
  'widget.demon-tracker.column.occurrences': 'घटनाओं',
  'widget.demon-tracker.column.stop-trading': 'ट्रेडिंग बंद करें',
  'widget.demon-tracker.period.this-week': 'इस सप्ताह',
  'widget.demon-tracker.period.this-month': 'इस महीने',
  'widget.demon-tracker.period.this-quarter': 'इस तिमाही',
  'widget.demon-tracker.period.this-year': 'इस साल',
  'widget.demon-tracker.empty.title': '{period} में कोई गलती ट्रैक नहीं की गई',
  'widget.demon-tracker.empty.description':
    'आपके ट्रेड्स में लॉग की गई गलतियाँ पैटर्न की पहचान करने में सहायता के लिए यहां दिखाई देंगी',
  'widget.demon-tracker.summary.unique': 'अनोखी गलतियाँ:',
  'widget.demon-tracker.summary.total': 'कुल घटनाएँ:',
  'widget.demon-tracker.summary.critical': 'गंभीर ({threshold}+):',
  'widget.markdown-zone.name': 'Markdown जोन',
  'widget.markdown-zone.description': 'फ्री-फॉर्म मार्कडाउन सामग्री क्षेत्र',
  'widget.markdown-header.name': 'अनुभाग शीर्षलेख',
  'widget.markdown-header.description':
    'कस्टम टेक्स्ट के साथ Markdown शीर्षक (H1-H6)।',
  'metric.netPnL.name': 'नेट P&L',
  'metric.netPnL.description': 'सभी ट्रेड्स पर कुल लाभ और हानि',
  'metric.winRate.name': 'विन रेट',
  'metric.winRate.description': 'ट्रेड्स जीतने का प्रतिशत',
  'metric.profitFactor.name': 'प्रॉफिट फैक्टर',
  'metric.profitFactor.description': 'सकल लाभ और सकल हानि का अनुपात',
  'metric.calmarRatio.name': 'कैलमर अनुपात',
  'metric.calmarRatio.description':
    'अधिकतम प्रतिशत गिरावट के सापेक्ष वार्षिकीकृत वास्तविक रिटर्न',
  'dashboard.calmarRatio.tooltip.formula':
    'वार्षिकीकृत रिटर्न को अधिकतम गिरावट से भाग दिया जाता है।',
  'dashboard.calmarRatio.unavailable.no-history':
    'अभी वास्तविक ट्रेड परिणामों का इतिहास नहीं है।',
  'dashboard.calmarRatio.unavailable.capital':
    'प्रदर्शन मुद्रा में प्रारंभिक इक्विटी उपलब्ध नहीं है।',
  'dashboard.calmarRatio.unavailable.incomplete-history':
    'कुछ वास्तविक लाभ/हानि उपलब्ध नहीं है।',
  'dashboard.calmarRatio.unavailable.dates': 'कुछ ट्रेड की तारीखें उपलब्ध नहीं हैं।',
  'dashboard.calmarRatio.unavailable.short-history':
    'कम से कम एक दिन का इतिहास चाहिए।',
  'dashboard.calmarRatio.unavailable.no-drawdown':
    'अभी कोई गिरावट दर्ज नहीं हुई है।',
  'dashboard.calmarRatio.unavailable.non-positive-equity':
    'इक्विटी शून्य या उससे नीचे पहुँची।',
  'dashboard.calmarRatio.unavailable.non-finite':
    'परिणाम गणना के लिए बहुत बड़ा है।',
  'dashboard.calmarRatio.unavailable.scope': 'पूरा समय और केवल पूरे खाते चुनें।',
  'dashboard.calmarRatio.unavailable.conversion': 'कुछ मुद्रा रूपांतरण उपलब्ध नहीं हैं।',
  'metric.sharpeRatio.name': 'शार्प रेशियो',
  'metric.sharpeRatio.description': 'अस्थिरता के सापेक्ष औसत ट्रेड P&L',
  'metric.expectancy.name': 'एक्सपेक्टेंसी',
  'metric.expectancy.description': 'प्रति ट्रेड जीती या हारी औसत राशि',
  'metric.maxDrawdown.name': 'मैक्स ड्रॉडाउन',
  'metric.maxDrawdown.description': 'पिछले P&L शिखर से सबसे बड़ी गिरावट',
  'metric.bestDay.name': 'सबसे अच्छा दिन',
  'metric.bestDay.description': 'उच्चतम एकल दिवस P&L',
  'metric.largestWin.name': 'सबसे बड़ा विन',
  'metric.largestWin.description': 'सबसे बड़ी जीत ट्रेड',
  'metric.largestLoss.name': 'सबसे बड़ा लॉस',
  'metric.largestLoss.description': 'सबसे बड़ी हार ट्रेड',
  'metric.avgTradesPerDay.name': 'औसत ट्रेड / दिन',
  'metric.avgTradesPerDay.description':
    'ट्रेड वाले प्रति ट्रेडिंग दिन औसत बंद ट्रेड (प्रति सत्र)',
  'metric.commissionAndFees.name': 'ब्रोकरेज और शुल्क',
  'metric.commissionAndFees.description': 'चुकाए गए कुल ब्रोकरेज और शुल्क',
  'metric.longestWinStreak.name': 'बेस्ट स्ट्रीक',
  'metric.longestWinStreak.description':
    'एग्जिट तारीख तक लॉन्ग सबसे लगातार जीत का सिलसिला',
  'metric.longestLossStreak.name': 'वर्स्ट स्ट्रीक',
  'metric.longestLossStreak.description':
    'एग्जिट तारीख तक लॉन्ग की लगातार हार का सिलसिला',
  'metric.numTrades.name': 'कुल ट्रेड्स',
  'metric.numTrades.description': 'बंद ट्रेड्स की कुल संख्या',
  'metric.numWinTrades.name': 'विनिंग ट्रेड्स',
  'metric.numWinTrades.description': 'जीतने वाले ट्रेड्स की संख्या',
  'metric.numLossTrades.name': 'लूज़िंग ट्रेड्स',
  'metric.numLossTrades.description': 'ट्रेड्स खोने की संख्या',
  'metric.avgWin.name': 'औसत विन',
  'metric.avgWin.description': 'ट्रेड्स जीतने का औसत लाभ',
  'metric.avgLoss.name': 'औसत लॉस',
  'metric.avgLoss.description': 'ट्रेड्स खोने का औसत नुकसान',
  'metric.avgRR.name': 'औसत RR (पेऑफ)',
  'metric.avgRR.description': 'औसत लाभ को औसत हानि से भाग',
  'metric.avgRRRiskBased.name': 'औसत RR (R-आधारित)',
  'metric.avgRRRiskBased.description': 'औसत जीत R बनाम हार R (स्टॉप डेटा ज़रूरी)',
  'metric.avgHoldTime.name': 'औसत होल्ड टाइम',
  'metric.avgHoldTime.description': 'सभी बंद ट्रेड्स में औसत समय',
  'metric.avgWinHoldTime.name': 'औसत विन होल्ड टाइम',
  'metric.avgWinHoldTime.description': 'ट्रेड्स को जीतने में औसत समय',
  'metric.avgLossHoldTime.name': 'औसत लॉस होल्ड टाइम',
  'metric.avgLossHoldTime.description': 'बंद ट्रेड्स खोने में औसत समय',
  'metric.avgWinnerHeat.name': 'औसत विनर हीट',
  'metric.avgWinnerHeat.description': 'जीतने वाले ट्रेडों का औसत MAE',
  'metric.winnerMaeP90.name': 'विनर MAE P90',
  'metric.winnerMaeP90.description': 'जीतने वाले ट्रेडों का 90वाँ पर्सेंटाइल MAE',
  'metric.winnerMaeMedian.name': 'विनर MAE मीडियन',
  'metric.winnerMaeMedian.description': 'जीतने वाले ट्रेडों का माध्यिका MAE',
  'metric.avgLossHeat.name': 'औसत लॉस हीट',
  'metric.avgLossHeat.description': 'हारने वाले ट्रेडों का औसत MAE',
  'metric.winnerAvgMfe.name': 'विनर औसत MFE',
  'metric.winnerAvgMfe.description': 'जीतने वाले ट्रेडों का औसत MFE',
  'metric.loserAvgMfe.name': 'लूज़र औसत MFE',
  'metric.loserAvgMfe.description': 'हारने वाले ट्रेडों का औसत MFE',
  'metric.winnerMfeP90.name': 'विनर MFE P90',
  'metric.winnerMfeP90.description': 'जीतने वाले ट्रेडों का 90वाँ पर्सेंटाइल MFE',
  'metric.loserMfeP90.name': 'लूज़र MFE P90',
  'metric.loserMfeP90.description': 'हारने वाले ट्रेडों का 90वाँ पर्सेंटाइल MFE',
  'metric.timeInDrawdown.name': 'ड्रॉडाउन में समय',
  'metric.timeInDrawdown.description': 'P&L शिखर से नीचे बिताया गया समय',
  'metric.avgRecoveryTime.name': 'औसत पुनर्प्राप्ति समय',
  'metric.avgRecoveryTime.description': 'ड्रॉडाउन से उबरने का औसत समय',
  'metric.longestDrawdown.name': 'सबसे लंबा ड्रॉडाउन',
  'metric.longestDrawdown.description': 'एक ड्रॉडाउन में बिताया सबसे लंबा समय',
  'metric.drawdownEpisodes.name': 'ड्रॉडाउन एपिसोड',
  'metric.drawdownEpisodes.description': 'अलग-अलग ड्रॉडाउन अवधियों की संख्या',

  'onboarding.wizard.skip-aria': 'इस स्टेप को छोड़ दें',
  'onboarding.wizard.skip-onboarding': 'ऑनबोर्डिंग छोड़ें',

  'guide.skip-guide': 'गाइड छोड़ें',
  'guide.step-count': '{count} चरण',
  'guide.step-position': 'चरण {current} / {total}',

  'account.create.title': 'अकाउंट बनाएं',
  'account.form.field.name': 'अकाउंट नाम',
  'account.form.placeholder.name': 'मेरी ट्रेडिंग अकाउंट',
  'account.form.field.type': 'अकाउंट प्रकार',
  'account.form.type.demo': 'डेमो',
  'account.form.type.evaluation': 'इवैल्यूएशन',
  'account.form.type.funded': 'फंडेड',
  'account.form.field.initial-balance': 'प्रारंभिक शेष',
  'account.form.field.initial-balance-desc': 'प्रारंभिक अकाउंट बैलेंस (डिफ़ॉल्ट 0)',
  'account.form.field.live-balance': 'लाइव बैलेंस',
  'account.form.field.live-balance-desc': 'वर्तमान ब्रोकर अकाउंट बैलेंस',
  'account.form.field.creation-date': 'निर्माण तिथि',
  'account.form.field.creation-date-desc': 'जब अकाउंट बनाया गया था',
  'account.form.field.currency': 'मुद्रा',
  'account.form.field.currency-desc': 'प्रदर्शन के लिए अकाउंट की मूल मुद्रा',
  'account.form.field.drawdown-type': 'ड्रॉडाउन प्रकार',
  'account.form.field.drawdown-amount': 'ड्रॉडाउन राशि',
  'account.form.field.drawdown-amount-desc': 'अधिकतम ड्रॉडाउन सीमा',
  'account.form.field.monthly-cost': 'मासिक लागत',
  'account.form.field.monthly-cost-desc': 'सदस्यता शुल्क, प्लेटफ़ॉर्म लागत',
  'account.form.field.target-type': 'लक्ष्य प्रकार',
  'account.form.field.target-type-desc': 'निरपेक्ष या प्रतिशत',
  'account.form.field.target-percent': 'लक्ष्य (%)',
  'account.form.field.target-dollar': 'लक्ष्य ($)',
  'account.form.field.target-percent-desc': 'प्रतिशत लाभ लक्ष्य',
  'account.form.field.target-dollar-desc': 'डॉलर राशि लक्ष्य',
  'account.form.field.target-date': 'लक्ष्य दिनांक',
  'account.form.field.target-date-desc': 'लाभ लक्ष्य प्राप्त करने की तिथि',
  'account.form.unsaved-changes.body': 'इस खाते में आपके परिवर्तन सहेजे नहीं गए हैं।',

  'account.create.success': 'अकाउंट "{name}" सफलतापूर्वक बनाया गया',
  'account.create.error.name-required': 'अकाउंट नाम आवश्यक है',
  'account.create.error.name-exists': '"{name}" नाम का एक अकाउंट पहले से मौजूद है',
  'account.create.error.rule-incomplete':
    'हर सक्रिय नियम को शून्य से बड़ा मान चाहिए',
  'account.create.error.balance-negative': 'प्रारंभिक संतुलन ऋणात्मक नहीं हो सकता',
  'account.create.error.invalid-live-balance': 'लाइव बैलेंस अमान्य है',
  'account.create.error.drawdown-required':
    'ड्रॉडाउन प्रकार सक्षम होने पर ड्रॉडाउन राशि की आवश्यकता होती है',
  'account.create.error.profit-target-required':
    'लाभ लक्ष्य सक्षम होने पर लाभ लक्ष्य राशि की आवश्यकता होती है',
  'account.create.error.profit-target-needs-balance':
    'प्रतिशत वाले लाभ लक्ष्य के लिए प्रारंभिक बैलेंस चाहिए। बैलेंस सेट करें या राशि वाला लक्ष्य इस्तेमाल करें।',
  'account.create.error.phase-profit-target-needs-balance':
    'प्रतिशत वाले लाभ लक्ष्य के लिए चरण का शुरुआती बैलेंस चाहिए। बैलेंस सेट करें या राशि वाला लक्ष्य इस्तेमाल करें।',
  'account.create.error.invalid-date': 'अमान्य निर्माण दिनांक',
  'account.create.error.future-date': 'निर्माण तिथि भविष्य में नहीं हो सकती',
  'account.create.error.cost-negative': 'मासिक लागत ऋणात्मक नहीं हो सकती',
  'account.create.error.service-unavailable':
    'अकाउंट सेवा उपलब्ध नहीं है. कृपया पुन: प्रयास करें।',
  'account.create.error.fix-target-date':
    'कृपया अकाउंट बनाने से पहले लाभ लक्ष्य दिनांक त्रुटि को ठीक करें',
  'account.create.error.invalid-target-date': 'अमान्य लाभ लक्ष्य दिनांक',
  'account.create.error.failed': 'अकाउंट बनाने में विफल: {error}',
  'account.add-event.title': 'जमा/निकासी जोड़ें',
  'account.add-event.field.type': 'लेनदेन प्रकार',
  'account.add-event.field.type-desc': 'जमा या निकासी',
  'account.add-event.field.amount': 'मात्रा',
  'account.add-event.field.amount-desc': '{currency} में राशि',
  'account.add-event.field.date': 'तारीख',
  'account.add-event.field.date-desc': 'कार्यवाही की तिथि',
  'account.add-event.field.description': 'विवरण (वैकल्पिक)',
  'account.add-event.field.description-desc': 'अतिरिक्त टिप्पणी',
  'account.add-event.type.deposit': 'जमा',
  'account.add-event.type.withdrawal': 'निकासी',
  'account.add-event.type.prior-payout': 'Journalit से पहले का पेआउट',
  'account.add-event.field.type-desc.prior-payout': 'बैलेंस नहीं बदलता',
  'account.add-event.placeholder.prior-payout': 'पिछला पेआउट',
  'account.add-event.confirm.type.prior-payout': 'Journalit से पहले का पेआउट',
  'account.add-event.placeholder.deposit': 'मैन्युअल जमा',
  'account.add-event.placeholder.withdrawal': 'मैन्युअल निकासी',
  'account.add-event.button.add': 'लेन-देन जोड़ें',
  'account.add-event.button.adding': 'जोड़ा जा रहा है...',
  'account.add-event.success': '{amount} का {type} सफलतापूर्वक जोड़ा गया',
  'account.add-event.error.amount-required': 'राशि 0 से अधिक होनी चाहिए',
  'account.add-event.error.date-required': 'दिनांक आवश्यक है',
  'account.add-event.error.invalid-date': 'अमान्य दिनांक प्रारूप',
  'account.add-event.error.future-date': 'लेन-देन की तारीख भविष्य में नहीं हो सकती',
  'account.add-event.error.failed': 'लेन-देन जोड़ने में त्रुटि।',
  'account.add-event.confirm.title': 'लेन-देन की पुष्टि करें',
  'account.add-event.confirm.message':
    '{amount} में से {type} को {date} पर अकाउंट "{account}" में जोड़ें?',
  'account.add-event.confirm.description': 'विवरण: {description}',
  'account.risk-metrics.title': 'रिस्क मैनेजमेंट',
  'account.risk-metrics.drawdown-used': 'ड्रॉडाउन सीमा का उपयोग किया गया',
  'account.risk-metrics.profit-target': 'लाभ लक्ष्य',
  'account.risk-metrics.profit-target-needs-balance':
    'प्रतिशत लक्ष्य को मापने के लिए प्रारंभिक बैलेंस चाहिए। इसे खाता संपादित करें में सेट करें या राशि वाला लक्ष्य इस्तेमाल करें।',
  'account.risk-metrics.status.breached': 'का उल्लंघन',
  'account.risk-metrics.status.achieved': 'हासिल किया',
  'account.risk-metrics.status.in-progress': 'प्रगति पर है',
  'account.risk-metrics.label.used': 'इस्तेमाल किया गया:',
  'account.risk-metrics.label.limit': 'सीमा:',
  'account.risk-metrics.label.remaining': 'शेष:',
  'account.risk-metrics.label.progress': 'प्रगति:',
  'account.risk-metrics.label.target': 'लक्ष्य:',
  'account.risk-metrics.label.target-date': 'नियोजित तारीख:',
  'account.edit-event.title': '{type} संपादित करें',
  'account.edit-event.type.prior-payout': 'पेआउट',
  'account.edit-event.field.type': 'लेनदेन प्रकार',
  'account.edit-event.field.type-desc': 'संपादन करते समय बदला नहीं जा सकता',
  'account.edit-event.field.amount': 'मात्रा',
  'account.edit-event.field.amount-desc': '{currency} में राशि',
  'account.edit-event.field.date': 'तारीख',
  'account.edit-event.field.date-desc': 'कार्यवाही की तिथि',
  'account.edit-event.field.description': 'विवरण (वैकल्पिक)',
  'account.edit-event.field.description-desc': 'अतिरिक्त टिप्पणी',
  'account.edit-event.button.save': 'परिवर्तन सहेजें',
  'account.edit-event.button.saving': 'सहेजा जा रहा है...',
  'account.edit-event.button.delete': '{type} हटाएं',
  'account.edit-event.button.deleting': 'हटाया जा रहा है...',
  'account.edit-event.success.update': '{type} सफलतापूर्वक अपडेट किया गया',
  'account.edit-event.success.delete': '{type} सफलतापूर्वक हटा दिया गया',
  'account.edit-event.error.update': 'लेन-देन अद्यतन करने में त्रुटि।',
  'account.edit-event.error.delete': 'लेन-देन हटाने में त्रुटि।',
  'account.edit-event.delete-confirm.title': '{type} हटाएं',
  'account.edit-event.delete-confirm.message':
    'क्या आप वाकई {amount} के इस {type} को {date} से हटाना चाहते हैं?',
  'account.edit-event.delete-confirm.warning':
    'इस एक्शन को वापस नहीं किया जा सकता।',
  'account.edit.title': 'अकाउंट संपादित करें',
  'account.edit.convert.discard-title': 'बिना सेव किए बदलाव छोड़ें?',
  'account.edit.convert.discard-message':
    'चैलेंज सेटअप अपनी अलग विंडो में खुलता है और यह फ़ॉर्म बंद कर देता है। यहाँ किए गए बदलाव सेव नहीं होंगे।',
  'account.edit.convert.discard-confirm': 'छोड़ें और जारी रखें',

  'account.edit.field.manual-snapshots': 'मैनुअल ड्रॉडाउन स्नैपशॉट',
  'account.edit.field.manual-snapshots-desc':
    'समय के साथ आपके ब्रोकर द्वारा तय की गई ड्रॉडाउन सीमाएँ दर्ज करें',
  'account.copy-trading.title': 'कॉपी ट्रेडिंग',
  'account.copy-trading.description':
    'ऐतिहासिक प्रतिलिपि अवधियों का उपयोग करके इस अकाउंट के प्रदर्शन को किसी अन्य अकाउंट से प्राप्त करें।',
  'account.copy-trading.enable': 'यह अकाउंट दूसरे अकाउंट की प्रतिलिपि बनाता है',
  'account.copy-trading.existing-trades-warning':
    'इस अकाउंट में पहले से ही प्रत्यक्ष ट्रेड्स है। वे बने रहेंगे, और चयनित प्रारंभ दिनांक से कॉपी किया गया ट्रेड्स जोड़ा जाएगा।',
  'account.copy-trading.base-account': 'बेस अकाउंट',
  'account.copy-trading.base-account-desc': 'समान मुद्रा, कॉपी अकाउंट नहीं',
  'account.copy-trading.base-account-placeholder': 'आधार अकाउंट चुनें',
  'account.copy-trading.multiplier': 'गुणक',
  'account.copy-trading.multiplier-desc': 'अनुमत सीमा: 0.1x से 100x',
  'account.copy-trading.all-history': 'सभी ऐतिहासिक ट्रेड्स की प्रतिलिपि बनाएँ',
  'account.copy-trading.start-date': 'दिनांक से कॉपी करें',
  'account.copy-trading.history': 'इतिहास कॉपी करें',
  'account.copy-trading.error.base-required': 'कॉपी ट्रेडिंग के लिए आधार अकाउंट चुनें।',
  'account.copy-trading.error.multiplier-range':
    'कॉपी ट्रेडिंग गुणक 0.1x और 100x के बीच होना चाहिए।',
  'account.copy-trading.error.start-date-required': 'कॉपी ट्रेडिंग आरंभ तिथि चुनें।',
  'account.copy-trading.error.base-account-is-copied':
    'यह अकाउंट पहले से ही आधार अकाउंट के रूप में उपयोग किया जाता है और किसी अन्य अकाउंट की प्रतिलिपि नहीं बना सकता है।',
  'account.copy-trading.base-account-is-copied-desc-primary':
    'यह अकाउंट वर्तमान में एक अन्य प्रति अकाउंट का आधार है।',
  'account.copy-trading.base-account-is-copied-desc-secondary':
    'आधार अकाउंट्स की प्रतिलिपि अकाउंट्स भी नहीं बनाई जा सकती।',
  'account.edit.button.show-snapshots':
    'स्नैपशॉट प्रबंधक दिखाएँ ({count} रिकॉर्ड किया गया)',
  'account.edit.button.hide-snapshots':
    'स्नैपशॉट मैनेजर छुपाएं ({count} रिकॉर्ड किया गया)',
  'account.edit.delete-warning':
    'यह एक स्थायी कार्रवाई है जिसे पूर्ववत नहीं किया जा सकता!',
  'account.drawdown.none': 'कोई नहीं',
  'account.drawdown.fixed': 'स्टैटिक',
  'account.drawdown.eod-trailing': 'EOD ट्रेलिंग',
  'account.drawdown.manual': 'मैनुअल',
  'account.profit-target.title': 'लाभ लक्ष्य',
  'account.profit-target.type.absolute': 'पूर्ण राशि',
  'account.profit-target.type.percentage': 'प्रतिशत',
  'account.create.button.creating': 'बनाया जा रहा है...',
  'account.create.button.create': 'अकाउंट बनाएं',
  'account.edit.button.saving': 'सहेजा जा रहा है...',
  'account.edit.button.save': 'परिवर्तन सहेजें',
  'account.edit.button.delete': 'अकाउंट हटाएं',
  'account.edit.button.delete-name': '"{name}" हटाएं',
  'account.edit.modal.update-notes.title': 'लिंक किए गए नोट्स अपडेट करें?',
  'account.edit.modal.update-notes.message':
    'नाम बदलने से "{oldName}" को संदर्भित करने वाले सभी नोट्स को "{newName}" में अपडेट कर दिया जाएगा। डेटा को सुसंगत रखने के लिए यह आवश्यक है।',
  'account.edit.modal.update-notes.yes': 'ठीक है (नोट अपडेट करें)',
  'account.edit.modal.update-notes.no': 'पुराना नाम रखें',
  'account.edit.modal.update-notes.cancel': 'कार्रवाई रद्द करें',
  'account.edit.modal.change-date.title': 'निर्माण दिनांक बदलें',
  'account.edit.modal.change-date.message':
    'आप अकाउंट "{account}" की निर्माण तिथि को {oldDate} से {newDate} में बदलने वाले हैं।',
  'account.edit.modal.change-date.warning':
    'यह प्रारंभिक जमा लेनदेन तिथि को अपडेट कर देगा और अकाउंट आयु गणना, मासिक बिलिंग चक्र और अन्य तिथि-आधारित मैट्रिक्स को प्रभावित कर सकता है।',

  'account.edit.modal.change-date.confirm': 'निर्माण दिनांक अद्यतन करें',
  'account.edit.modal.change-balance.title': 'आरंभिक शेष बदलें',
  'account.edit.modal.change-balance.message':
    'आप प्रारंभिक शेष राशि को {oldBalance} से {newBalance} में बदलने वाले हैं।',

  'account.edit.modal.change-balance.info':
    'यह सभी शेष गणनाओं, P&L प्रतिशत, ड्रॉडाउन गणनाओं और लेनदेन इतिहास को प्रभावित करेगा।',
  'account.edit.modal.change-balance.info2':
    'वर्तमान शेष राशि की गणना नए प्रारंभिक शेष और सभी ट्रेड P&L के आधार पर की जाएगी।',
  'account.edit.modal.change-balance.info3':
    'यह परिवर्तन अकाउंट मेट्रिक्स और ऐतिहासिक डेटा सटीकता पर महत्वपूर्ण प्रभाव डाल सकता है।',
  'account.edit.modal.change-balance.confirm': 'प्रारंभिक शेष अद्यतन करें',
  'account.edit.modal.delete.title': 'अकाउंट हटाएं',
  'account.edit.modal.delete.question':
    'क्या आप वाकई अकाउंट "{name}" को स्थायी रूप से हटाना चाहते हैं?',

  'account.edit.modal.delete.will': 'यह क्रिया होगी:',
  'account.edit.modal.delete.item1': 'सभी अकाउंट मेटाडेटा और सेटिंग्स हटाएं',
  'account.edit.modal.delete.item2': 'सभी लिंक किए गए ट्रेड्स से अकाउंट संदर्भ हटाएं',
  'account.edit.modal.delete.item3': 'नोट्स से स्वतः-जनरेट किए गए अकाउंट टैग हटाएँ',
  'account.edit.modal.delete.delete-associated-trades':
    'साथ ही इस अकाउंट से जुड़े सभी ट्रेड्स को मेरी तिजोरी से हटा दें',
  'common.note-label': 'नोट:',

  'account.edit.error.name-required': 'अकाउंट नाम आवश्यक है',
  'account.edit.error.name-exists': 'अकाउंट "{name}" पहले से मौजूद है',
  'account.edit.error.creation-date-required': 'निर्माण दिनांक आवश्यक है',
  'account.edit.error.balance-required': 'प्रारंभिक संतुलन ऋणात्मक नहीं हो सकता',
  'account.edit.error.invalid-live-balance': 'लाइव बैलेंस अमान्य है',
  'account.edit.error.drawdown-required': 'ड्रॉडाउन राशि 0 से अधिक होनी चाहिए',
  'account.edit.error.future-date': 'निर्माण तिथि भविष्य में नहीं हो सकती',
  'account.edit.error.update-failed': 'अकाउंट को अपडेट करने में त्रुटि।',
  'account.edit.error.service-unavailable': 'अकाउंट सेवा उपलब्ध नहीं है',
  'account.edit.error.delete-failed': 'अकाउंट को हटाने में त्रुटि।',
  'account.edit.success.updated': 'अकाउंट "{name}" सफलतापूर्वक अपडेट किया गया',
  'account.edit.success.updated-with-references':
    'अकाउंट को "{oldName}" से "{newName}" में अपडेट किया गया और सभी नोट संदर्भ अपडेट किए गए',
  'account.edit.success.deleted': 'अकाउंट "{name}" सफलतापूर्वक हटा दिया गया',
  'button.next': 'अगला',
  'button.discard': 'त्यागें',
  'guide.scroll-to-target.title': 'गाइड जारी रखने के लिए स्क्रॉल करें',
  'guide.scroll-to-target.description':
    'अगला कदम ऑफस्क्रीन है। आगे बढ़ने के लिए स्क्रॉल करें, या Journalit को आपको वहां ले जाने दें।',
  'guide.scroll-to-target.description-up':
    'अगला चरण पृष्ठ पर ऊपर है. आगे बढ़ने के लिए ऊपर स्क्रॉल करें, या Journalit को आपको वहां ले जाने दें।',
  'guide.scroll-to-target.description-down':
    'अगला चरण पृष्ठ पर नीचे है. आगे बढ़ने के लिए नीचे स्क्रॉल करें, या Journalit को आपको वहां ले जाने दें।',
  'guide.scroll-to-target.button': 'मुझे दिखाओ',
  'templateEditor.loading': 'लेआउट लोड हो रहा है...',
  'templateEditor.mode.preview': 'प्रिव्यू',
  'templateEditor.mode.editor': 'संपादक',
  'templateEditor.built-in-badge': '(अंतर्निहित)',
  'templateEditor.built-in-notice':
    'अंतर्निहित लेआउट संपादित नहीं किए जा सकते. इस लेआउट को डुप्लिकेट करें या अनुकूलित करने के लिए एक नया बनाएं।',
  'templateEditor.unsaved-changes': 'सहेजे न गए परिवर्तन',
  'templateEditor.split.resize': 'संपादक और पूर्वावलोकन का आकार बदलें',
  'templateEditor.field.template-name': 'लेआउट का नाम',
  'templateEditor.field.widgets': 'विजेट्स ({count})',
  'templateEditor.button.add-widget': '+ विजेट जोड़ें',
  'templateEditor.button.insert-widget-here': 'यहाँ विजेट जोड़ें',
  'templateEditor.button.widget-library-docs': 'विजेट लाइब्रेरी डॉक्स',
  'templateEditor.widget.locked': 'बंद',
  'templateEditor.widget.select-placeholder': 'एक विजेट चुनें...',
  'templateEditor.widget.header-text-placeholder': 'हेडर टेक्स्ट...',
  'templateEditor.widget.markdown-zone-text-label': 'पूर्व निर्धारित पाठ',
  'templateEditor.widget.markdown-zone-text-placeholder':
    'नए रिव्यू नोट्स में सम्मिलित करने के लिए टेक्स्ट...',
  'templateEditor.widget.page-size': 'पेज का आकार:',
  'templateEditor.widget.show-rating-column': 'रेटिंग कॉलम दिखाएँ',
  'image.uploader.too-many-files':
    'आप एक बार में अधिकतम {count} और फ़ाइलें जोड़ सकते हैं।',
  'template.transformation.editor-busy':
    'इस नोट में अभी भी बदलाव हो रहे थे, इसलिए लेआउट नहीं बदला गया। कृपया फिर से कोशिश करें।',
  'templateEditor.widget.option.max-images': 'अधिकतम चित्र',
  'templateEditor.widget.option.no-limit': 'कोई सीमा नहीं',
  'templateEditor.widget.option.layout': 'लेआउट',
  'templateEditor.widget.option.layout.carousel': 'कैरोसेल',
  'templateEditor.widget.option.layout.stacked': 'एक के नीचे एक',
  'templateEditor.widget.option.layout.side-by-side': 'साथ-साथ',
  'templateEditor.widget.option.show-uploader': 'अपलोड क्षेत्र',
  'templateEditor.widget.option.trades-per-page': 'प्रति पेज ट्रेड',
  'templateEditor.widget.option.show-open-trades': 'खुले ट्रेड शामिल करें',
  'templateEditor.widget.option.columns': 'कॉलम',
  'templateEditor.widget.option.rows': 'पंक्तियाँ',
  'templateEditor.widget.option.sort-by': 'इसके अनुसार क्रमबद्ध करें',
  'templateEditor.widget.option.show': 'दिखाएँ',
  'templateEditor.widget.option.long-and-short': 'लॉन्ग और शॉर्ट',
  'templateEditor.widget.option.long-only': 'केवल लॉन्ग',
  'templateEditor.widget.option.short-only': 'केवल शॉर्ट',
  'templateEditor.widget.option.chart-and-table': 'चार्ट और तालिका',
  'templateEditor.widget.option.chart-only': 'केवल चार्ट',
  'templateEditor.widget.option.table-only': 'केवल तालिका',
  'templateEditor.widget.option.best-and-worst': 'सर्वश्रेष्ठ और सबसे खराब',
  'templateEditor.widget.option.best-only': 'केवल सर्वश्रेष्ठ',
  'templateEditor.widget.option.worst-only': 'केवल सबसे खराब',
  'templateEditor.widget.option.show-duration': 'अवधि दिखाएँ',
  'templateEditor.widget.option.show-setups': 'सेटअप्स दिखाएँ',
  'templateEditor.widget.option.show-mistakes': 'गलतियाँ दिखाएँ',
  'templateEditor.widget.demon-tracker.tracking-method':
    'गलतियों को इसके द्वारा ट्रैक करें:',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences':
    'ट्रेड घटनाएँ',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences-desc':
    'गलती के साथ टैग किया गया प्रत्येक ट्रेड मायने रखता है, साथ ही हर वह दिन जब यह केवल दैनिक समीक्षा में दर्ज हो।',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days':
    'ट्रेडिंग दिन',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days-desc':
    'ट्रेड और दैनिक रिव्यू गलतियों को मर्ज कर दिया जाता है और प्रति ट्रेडिंग दिन में एक बार गिना जाता है।',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries':
    'दैनिक रिव्यू प्रविष्टियाँ',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries-desc':
    'दैनिक रिव्यूज़ गिनती में केवल गलतियाँ दर्ज की गईं।',
  'templateEditor.widget.demon-tracker.stop-after': 'इसके बाद ट्रेडिंग बंद करें:',
  'notice.error.template-save-failed': 'लेआउट सहेजने में विफल',
  'builder.sidebar.title': 'लेआउट बिल्डर',
  'builder.sidebar.section.trade': 'ट्रेड',
  'builder.sidebar.section.drc': 'DRC',
  'builder.sidebar.section.weekly': 'साप्ताहिक',
  'builder.sidebar.section.monthly': 'मासिक',
  'builder.sidebar.section.quarterly': 'त्रैमासिक',
  'builder.sidebar.section.yearly': 'सालाना',
  'builder.sidebar.section.library': 'पुस्तकालय',
  'builder.sidebar.new-item': 'नया {title}',
  'builder.sidebar.coming-soon': 'जल्द आ रहा है',
  'builder.sidebar.built-in': 'में निर्मित',
  'builder.sidebar.default-template': 'डिफ़ॉल्ट लेआउट',
  'builder.sidebar.set-as-default': 'डिफाल्ट के रूप में सेट',
  'builder.sidebar.duplicate': 'डुप्लिकेट',
  'builder.sidebar.delete': 'हटाएँ',
  'builder.sidebar.no-templates': 'अभी तक कोई लेआउट नहीं',
  'builder.sidebar.share-template': 'लेआउट साझा करें',
  'builder.sidebar.new-template-name': 'नया {type} लेआउट',
  'builder.sidebar.copy-suffix': '(प्रतिलिपि)',
  'notice.default-trade-template-updated': 'डिफ़ॉल्ट ट्रेड लेआउट अपडेट किया गया',
  'notice.trade-template-duplicated': 'ट्रेड लेआउट डुप्लिकेट किया गया',
  'notice.trade-template-deleted': 'ट्रेड लेआउट हटा दिया गया',
  'notice.error.create-template': 'लेआउट बनाने में विफल',
  'notice.error.duplicate-template': 'लेआउट का डुप्लिकेट बनाने में विफल',
  'notice.error.delete-template': 'लेआउट हटाने में विफल',
  'account.weight-legend.aria-label': 'अकाउंट प्रकार वितरण किंवदंती',
  'account.weight-legend.item-aria-label': '{name}: {percent}',
  'account.transaction.deposit': 'जमा',
  'account.transaction.withdrawal': 'निकासी',
  'account.deposits-withdrawals.title': 'जमा एवं निकासी',
  'account.deposits-withdrawals.empty':
    'कोई मैन्युअल जमा या निकासी दर्ज नहीं की गई।',
  'account.deposits-withdrawals.empty-sub':
    'अपना पहला लेनदेन जोड़ने के लिए हेडर में + बटन पर क्लिक करें।',
  'settings.reset.modal.title': 'सेटिंग्स को डिफ़ॉल्ट पर रीसेट करें?',
  'settings.reset.modal.explanation':
    'यह सभी प्लगइन सेटिंग्स को उनके डिफ़ॉल्ट मानों पर रीसेट कर देगा। यह भी शामिल है:',
  'settings.reset.modal.item-custom-options':
    'सभी कस्टम विकल्प (सिंबल्स, सेटअप्स, गलतियाँ)',
  'settings.reset.modal.item-account-settings': 'अकाउंट सेटिंग्स और मेटाडेटा',
  'settings.reset.modal.item-dashboard-layouts': 'डैशबोर्ड लेआउट',
  'settings.reset.modal.item-symbol-mappings': 'प्रतीक मानचित्रण',
  'settings.reset.modal.item-csv-templates': 'CSV टेम्पलेट्स',
  'settings.reset.modal.item-other': 'अन्य सभी अनुकूलन',
  'settings.reset.modal.backup-note': 'रीसेट से पहले एक बैकअप बनाया जाएगा.',
  'settings.reset.modal.warning':
    'इस क्रिया को पूर्ववत नहीं किया जा सकता (बैकअप से पुनर्स्थापित करने के अलावा)।',
  'settings.reset.backup-failed.title': 'बैकअप विफल',
  'settings.reset.backup-failed.message':
    'आपके वर्तमान सेटिंग्स का बैकअप बनाने में असमर्थ.',
  'settings.reset.backup-failed.warning':
    'यदि आप रीसेट के साथ आगे बढ़ते हैं, तो आप अपने वर्तमान सेटिंग्स को पुनर्स्थापित नहीं कर पाएंगे।',
  'notice.settings-reset-with-backup':
    'सेटिंग्स डिफ़ॉल्ट पर रीसेट हो गया। एक बैकअप बनाया गया. सभी परिवर्तन लागू करने के लिए Obsidian को पुनरारंभ करें।',
  'notice.settings-reset-no-backup':
    'सेटिंग्स डिफ़ॉल्ट पर रीसेट हो गया। कोई बैकअप नहीं बनाया गया. सभी परिवर्तन लागू करने के लिए Obsidian को पुनरारंभ करें।',
  'home.quick-links.hide': 'त्वरित लिंक छिपाएँ',
  'home.quick-links.add-trade': 'ट्रेड जोड़ें',
  'home.quick-links.trade-log': 'ट्रेड लॉग',
  'home.quick-links.trading-dashboard': 'ट्रेडिंग डैशबोर्ड',
  'home.quick-links.account-dashboard': 'अकाउंट्स',
  'home.quick-links.todays-drc': 'आज का DRC',
  'home.quick-links.weekly-review': 'इस सप्ताह रिव्यू',
  'home.quick-links.monthly-review': 'इस माह रिव्यू',
  'home.quick-links.quarterly-review': 'यह तिमाही रिव्यू',
  'home.quick-links.yearly-review': 'इस वर्ष रिव्यू',
  'home.quick-links.csv-import': 'Trade Import',
  'home.quick-links.layout-builder': 'लेआउट बिल्डर',
  'home.quick-links.navigation-sidebar': 'नेविगेशन साइडबार',
  'home.quick-links.session-mode': 'सेशन मोड',
  'home.quick-links.move-above': 'विजेट्स के ऊपर त्वरित लिंक ले जाएँ',
  'home.quick-links.move-below': 'विजेट्स के नीचे त्वरित लिंक ले जाएँ',
  'home.widget-selector.title': 'होम में जोड़ें',
  'home.widget-selector.subtitle':
    'प्रीव्यू देखकर विजेट चुनें और होम में जोड़ने के लिए किसी एक पर क्लिक करें।',
  'home.widget-selector.sample-note.title': 'ट्रेडिंग योजना',
  'home.widget-selector.sample-note.intro':
    'केवल मुख्य स्तरों पर A+ सेटअप ट्रेड करें। प्रतिदिन अधिकतम 3 ट्रेड।',
  'home.widget-selector.sample-note.checklist': 'जांच सूची',
  'home.widget-selector.sample-note.task.calendar': 'आर्थिक कैलेंडर देखें',
  'home.widget-selector.sample-note.task.levels': 'चार्ट पर मुख्य स्तर चिह्नित करें',
  'home.widget-selector.sample-note.task.max-loss': 'अधिकतम दैनिक हानि तय करें',
  'home.widget-selector.sample-note.task.journal': 'पहला ट्रेड जर्नल करें',
  'home.widget-selector.tab.performance': 'प्रदर्शन',
  'home.widget-selector.tab.accounts': 'खाते',
  'home.widget-selector.tab.workflow': 'वर्कफ़्लो',
  'home.widget-selector.section.quick-links': 'त्वरित लिंक',
  'home.widget-selector.restore': 'पुनर्स्थापित करें',
  'home.widget-selector.add-shortcut': 'खाता/सेटअप शॉर्टकट जोड़ें',
  'home.period.month': 'महीना',
  'home.period.week': 'सप्ताह',
  'home.period.custom': 'कस्टम अवधि',
  'home.period.invalid-range':
    'समाप्ति तिथि आरंभ तिथि के समान या उसके बाद होनी चाहिए।',
  'date-input.error.day': 'दिन 1 और {max} के बीच होना चाहिए।',
  'date-input.error.invalid': 'कृपया कोई मान्य दिनांक दर्ज करें',
  'date-input.error.month': 'महीना 1 और 12 के बीच होना चाहिए।',
  'date-input.error.year': 'YY (2000–2099) या YYYY (1000–9999) का उपयोग करें।',
  'home.period.quarter': 'क्वार्टर',
  'home.period.year': 'साल',
  'home.period.lifetime': 'ऑल टाइम',

  'home.aria.filter-trade-types': 'फ़िल्टर ट्रेड प्रकार',
  'home.aria.open-settings': 'Journalit सेटिंग्स खोलें',
  'home.aria.save-layout': 'लेआउट सहेजें',
  'home.aria.customize': 'अनुकूलित करें',
  'home.button.add-widget': 'विजेट जोड़ें',

  'home.greeting.welcome': 'Journalit में आपका स्वागत है!',
  'home.greeting.hey': 'नमस्ते',
  'home.greeting.nightowl': 'अरे नाइट आउल',
  'home.greeting.still-up': 'अभी भी जागे हो?',
  'home.greeting.late-night': 'देर रात का सत्र?',
  'home.greeting.midnight-oil': 'देर रात तक जागे हो?',
  'home.greeting.good-morning': 'शुभ प्रभात',
  'home.greeting.rise-and-shine': 'उठो, सुबह हो गई',
  'home.greeting.morning-trader': 'सुबह के ट्रेडर',
  'home.greeting.ready-conquer': 'दिन जीतने के लिए तैयार हैं?',
  'home.greeting.fresh-start': 'नयी शुरुआत',
  'home.greeting.good-afternoon': 'शुभ दोपहर',
  'home.greeting.day-going-well': 'आशा है आपका दिन अच्छा गुजरेगा',
  'home.greeting.afternoon-checkin': 'दोपहर का चेक-इन',
  'home.greeting.midday-momentum': 'मध्याह्न गति',
  'home.greeting.hows-it-going': 'कैसा चल रहा है?',
  'home.greeting.good-evening': 'शुभ संध्या',
  'home.greeting.winding-down': 'दिन समेट रहे हो?',
  'home.greeting.evening-review': 'शाम का रिव्यू',
  'home.greeting.how-did-today-go': 'आज का दिन कैसा बीता?',
  'home.greeting.time-to-reflect': 'रिव्यू का समय',
  'home.greeting.welcome-back': 'वापस स्वागत है',
  'home.greeting.name-placeholder': 'आपका नाम',
  'home.greeting.edit-name-aria': '{name}। प्रदर्शन नाम संपादित करें',
  'home.greeting.hey-there': 'नमस्ते',
  'home.greeting.good-to-see-you': 'आपको देखकर अच्छा लगा',
  'home.subtitle.first-time': 'आइए आपकी ट्रेडिंग यात्रा शुरू करें',
  'home.subtitle.see-how-doing': 'आइये देखें आप कैसा कर रहे हैं',
  'home.subtitle.elevate-trading': 'अपनी ट्रेडिंग को ऊपर उठाने का समय',
  'home.subtitle.journey-continues': 'आपकी ट्रेडिंग यात्रा जारी है',
  'home.subtitle.check-progress': 'आइए आपकी प्रगति की जाँच करें',
  'home.subtitle.ready-elevate': 'क्या आप अपनी ट्रेडिंग बढ़ाने के लिए तैयार हैं?',
  'home.subtitle.agenda-today': 'आज एजेंडे में क्या है?',
  'home.subtitle.trading-going': 'आपकी ट्रेडिंग कैसी चल रही है?',
  'home.grid.error.title': 'ग्रिड लेआउट त्रुटि',
  'home.grid.error.message': 'त्रुटि: {error}',
  'home.grid.error.retry': 'पुन: प्रयास करें',
  'home.grid.widget.remove-aria': 'विजेट निकालें',
  'home.grid.widget.unknown-type': 'अज्ञात विजेट प्रकार: {widgetId}',
  'home.widget.unreviewed.all-reviewed': 'सभी ट्रेड्स रिव्यूड',
  'home.widget.unreviewed.title-review': 'रिव्यू के लिए ट्रेड लॉग खोलें',
  'home.widget.unreviewed.need-review.one': '{count} ट्रेड को रिव्यू की आवश्यकता है',
  'home.widget.unreviewed.need-review.few': '{count} ट्रेड्स को रिव्यू की आवश्यकता है',
  'home.widget.unreviewed.need-review.many':
    '{count} ट्रेड्स को रिव्यू की आवश्यकता है',
  'home.widget.unreviewed.need-review.other':
    '{count} ट्रेड्स को रिव्यू की आवश्यकता है',
  'home.widget.unreviewed.today': '{count} आज',
  'home.widget.unreviewed.this-week': 'इस सप्ताह {count}',
  'home.widget.embedded-note.title': 'एंबेडेड नोट',
  'home.widget.embedded-note.select-note': 'एक नोट चुनें',
  'home.widget.embedded-note.search-placeholder': 'नोट्स खोजें...',
  'home.widget.embedded-note.no-notes': 'कोई नोट नहीं मिला',

  'home.widget.embedded-note.open-note': 'नोट खोलने के लिए क्लिक करें',
  'home.widget.embedded-note.change-note': 'नोट बदलें',
  'home.widget.embedded-note.error.not-found': 'फ़ाइल नहीं मिली: {path}',
  'home.widget.embedded-note.error.load-failed': 'नोट सामग्री लोड करने में विफल',
  'home.widget.embedded-note.error.deleted': 'स्रोत फ़ाइल हटा दी गई',
  'home.widget.goals-progress.type.pnl': 'P&L लक्ष्य',
  'home.widget.goals-progress.type.trades-logged': 'ट्रेड गणना',
  'home.widget.goals-progress.type.win-rate': 'विन रेट',
  'home.widget.goals-progress.period.daily': 'दैनिक',
  'home.widget.goals-progress.period.weekly': 'साप्ताहिक',
  'home.widget.goals-progress.period.monthly': 'मासिक',
  'home.widget.goals-progress.period-label.today': 'आज',
  'home.widget.goals-progress.period-label.this-week': 'इस सप्ताह',
  'home.widget.goals-progress.period-label.this-month': 'इस महीने',
  'home.widget.goals-progress.period-label.total': 'कुल',
  'home.widget.goals-progress.trades-count': '{count} ट्रेड्स',
  'home.widget.goals-progress.set-goal': 'लक्ष्य निर्धारित करें',
  'home.widget.goals-progress.target': 'टारगेट',
  'home.widget.goals-progress.use-r-multiples': 'आर-गुणकों का प्रयोग करें',
  'home.widget.goals-progress.account-aware': 'अकाउंट-जागरूक लक्ष्य',
  'home.widget.goals-progress.no-target-selected':
    'चयनित अकाउंट के लिए कोई लक्ष्य नहीं',
  'home.widget.goals-progress.configured-for':
    '{accounts} के लिए कॉन्फ़िगर किया गया',
  'home.widget.goals-progress.add-account': 'अकाउंट जोड़ें',
  'home.widget.goals-progress.click-to-set': 'लक्ष्य निर्धारित करने के लिए क्लिक करें',
  'home.widget.goals-progress.header.pnl': 'P&L लक्ष्य',
  'home.widget.goals-progress.header.trades': 'ट्रेड्स लक्ष्य',
  'home.widget.goals-progress.header.win-rate': 'विन रेट लक्ष्य',
  'home.widget.goals-progress.of-target': '{target} {period} का',
  'home.widget.goals-progress.complete-100': '100% पूर्ण',
  'home.widget.goals-progress.complete-percent': '{percent}% पूर्ण',
  'home.widget.goals-progress.goal-reached': 'लक्ष्य प्राप्त हुआ',
  'home.widget.goals-progress.aria.save-goal': 'लक्ष्य सहेजें',
  'home.widget.goals-progress.aria.set-goal': 'लक्ष्य निर्धारित करो',
  'home.widget.goals-progress.aria.change-goal': 'लक्ष्य बदलने के लिए क्लिक करें',
  'home.widget.goals-progress.type.profit-factor': 'प्रॉफिट फैक्टर',
  'home.widget.goals-progress.type.expectancy': 'एक्सपेक्टेंसी',
  'home.widget.goals-progress.type.max-drawdown': 'अधिकतम ड्रॉडाउन',
  'home.widget.goals-progress.period.sessions': 'सेशन',
  'home.widget.goals-progress.period.lifetime': 'सभी समय',
  'home.widget.goals-progress.period-label.sessions.one': 'पिछले {count} सेशन में',
  'home.widget.goals-progress.period-label.sessions.few': 'पिछले {count} सेशन में',
  'home.widget.goals-progress.period-label.sessions.many': 'पिछले {count} सेशन में',
  'home.widget.goals-progress.period-label.sessions.other':
    'पिछले {count} सेशन में',
  'home.widget.goals-progress.field.metric': 'मेट्रिक',
  'home.widget.goals-progress.field.rule': 'नियम',
  'home.widget.goals-progress.field.limit': 'सीमा',
  'home.widget.goals-progress.field.targets': 'लक्ष्य',
  'home.widget.goals-progress.field.limits': 'सीमाएँ',
  'home.widget.goals-progress.field.period': 'अवधि',
  'home.widget.goals-progress.field.last': 'पिछले',
  'home.widget.goals-progress.field.sessions-unit': 'सेशन',
  'home.widget.goals-progress.direction.at-least': 'कम से कम',
  'home.widget.goals-progress.direction.at-most': 'अधिक से अधिक',
  'home.widget.goals-progress.aria.account-target': '{account} का लक्ष्य',
  'home.widget.goals-progress.aria.remove-account': '{account} हटाएँ',
  'home.widget.goals-progress.header.profit-factor': 'प्रॉफिट फैक्टर लक्ष्य',
  'home.widget.goals-progress.header.expectancy': 'एक्सपेक्टेंसी लक्ष्य',
  'home.widget.goals-progress.header.max-drawdown': 'ड्रॉडाउन लक्ष्य',
  'home.widget.goals-progress.header.limit.pnl': 'P&L सीमा',
  'home.widget.goals-progress.header.limit.trades': 'ट्रेड सीमा',
  'home.widget.goals-progress.header.limit.win-rate': 'विन रेट सीमा',
  'home.widget.goals-progress.header.limit.profit-factor': 'प्रॉफिट फैक्टर सीमा',
  'home.widget.goals-progress.header.limit.expectancy': 'एक्सपेक्टेंसी सीमा',
  'home.widget.goals-progress.header.limit.max-drawdown': 'ड्रॉडाउन सीमा',
  'home.widget.goals-progress.of-limit': '{target} की सीमा में से {period}',
  'home.widget.goals-progress.limit-used': 'सीमा का {percent}% उपयोग हुआ',
  'home.widget.goals-progress.over-limit': 'सीमा से ऊपर',
  'home.widget.goals-progress.limit-exceeded': 'सीमा पार हो गई',
  'home.widget.best-hours.title': 'सर्वोत्तम घंटे',
  'home.widget.best-hours.no-data': 'कोई ट्रेड डेटा नहीं',
  'home.widget.best-hours.trades-count': '{count} ट्रेड्स',
  'home.widget.best-hours.win-rate': '{rate}% जीत',
  'home.widget.best-hours.win-rate-na': 'विन रेट अनुपलब्ध',
  'home.widget.best-hours.days-count': '{count} दिन',
  'home.widget.best-hours.avg-per-trade': 'औसत/ट्रेड',

  'home.widget.best-hours.hidden': 'छिपा हुआ',
  'home.widget.best-hours.hidden-detail': 'गोपनीयता मोड',
  'home.widget.best-hours.no-positive-window': 'कोई सकारात्मक खिड़की नहीं',
  'home.widget.best-hours.insufficient-history': 'अधिक डेटा चाहिए',
  'home.widget.best-hours.sample-requirement': '{count}/2 नमूना विंडो',
  'home.widget.best-hours.developing': 'विकासशील',
  'home.widget.best-hours.no-positive-detail': 'नमूनाकृत विंडो नकारात्मक हैं',

  'home.widget.aum.title': 'AUM',
  'home.widget.aum.current-trend': 'वर्तमान · 30 दिनों का रुझान',
  'home.widget.aum.period.month': 'इस महीने',
  'home.widget.aum.period.quarter': 'यह तिमाही',
  'home.widget.aum.period.year': 'इस साल',
  'home.widget.aum.period.all': 'पूरे समय',
  'home.widget.aum.unable-to-load': 'भरने में असमर्थ',
  'home.widget.aum.no-accounts': 'कोई अकाउंट्स नहीं',
  'home.widget.aum.account-count': '{count} अकाउंट',
  'home.widget.aum.account-count-plural': '{count} अकाउंट्स',
  'home.widget.streak.title': 'स्ट्रीक',
  'home.widget.streak.period.ever': 'कभी',
  'home.widget.streak.win': 'जीतना',
  'home.widget.streak.wins': 'जीत',
  'home.widget.streak.loss': 'नुकसान',
  'home.widget.streak.losses': 'हानि',
  'home.widget.streak.in-a-row': 'एक पंक्ति में',
  'home.widget.streak.no-active': 'कोई सक्रिय लकीर नहीं',
  'home.widget.streak.start-trading': 'एक स्ट्रीक बनाने के लिए ट्रेडिंग शुरू करें',
  'home.widget.streak.best-streak': 'आपकी सबसे अच्छी स्ट्रीक {period}',
  'home.widget.streak.above-average': 'आपके औसत {period} से ऊपर',
  'home.widget.streak.stay-focused': 'केंद्रित रहें, इसे जारी रखें',
  'home.widget.streak.keep-going': 'जा रहा',
  'home.widget.streak.good-start': 'अच्छी शुरुआत',
  'home.widget.streak.pause': 'अपने अगले ट्रेड से पहले रुकें',
  'home.widget.streak.review': 'अगले ट्रेड से पहले रिव्यू',
  'home.widget.streak.losses-process': 'हानियाँ प्रक्रिया का हिस्सा हैं',
  'home.widget.streak.best': 'श्रेष्ठ',
  'home.widget.streak.avg': 'औसत',
  'home.widget.drawdown.title': 'ड्रॉडाउन सीमा',
  'home.widget.drawdown.breached': 'का उल्लंघन',
  'home.widget.drawdown.remaining': 'शेष',
  'home.widget.drawdown.unable-to-load': 'भरने में असमर्थ',
  'home.widget.drawdown.no-accounts': 'सीमा के साथ कोई अकाउंट्स नहीं',
  'home.widget.profit-target.title': 'लाभ लक्ष्य',
  'home.widget.profit-target.achieved': 'हासिल किया',
  'home.widget.profit-target.remaining': 'शेष',
  'home.widget.profit-target.unable-to-load': 'भरने में असमर्थ',
  'home.widget.profit-target.no-accounts': 'लक्ष्य के साथ कोई अकाउंट्स नहीं',
  'home.widget.account-progress.configure-aria': '{widget} के लिए अकाउंट चुनें',
  'home.widget.account-progress.config-title': 'दिखाए गए अकाउंट',
  'home.widget.account-progress.mode.automatic': 'स्वचालित',
  'home.widget.account-progress.mode.selected': 'अकाउंट चुनें',
  'home.widget.account-progress.automatic-drawdown': 'सबसे ज़्यादा ड्रॉडाउन पहले।',
  'home.widget.account-progress.automatic-profit-target':
    'लक्ष्य के सबसे करीब पहले।',
  'home.widget.account-progress.max-label': 'अधिकतम दिखाएँ',
  'home.widget.account-progress.max-all': 'सभी',
  'home.widget.account-progress.select-hint': 'जितने चाहें चुनें।',
  'home.widget.account-progress.no-eligible': 'अभी चुनने के लिए कोई अकाउंट नहीं।',
  'home.widget.account-progress.none-selected':
    'कोई अकाउंट नहीं चुना। चुनने के लिए क्लिक करें।',
  'home.widget.account-progress.search': 'अकाउंट खोजें',
  'home.widget.account-progress.select-all': 'सभी',
  'home.widget.account-progress.select-none': 'कोई नहीं',
  'home.widget.account-progress.select-all-aria': 'दिखाए गए सभी अकाउंट चुनें',
  'home.widget.account-progress.select-none-aria': 'दिखाए गए अकाउंट हटाएँ',
  'home.widget.account-progress.no-match': 'कोई अकाउंट मेल नहीं खाता।',
  'home.widget.account-progress.none-available':
    'चुने गए किसी भी अकाउंट को दिखाया नहीं जा सकता। दूसरे चुनने के लिए क्लिक करें।',
  'home.widget.recent.title': 'हाल ही का',
  'home.widget.recent.unknown': 'अज्ञात',
  'home.widget.recent.just-now': 'बस अब',
  'home.widget.recent.minutes-ago': '{minutes}m पहले',
  'home.widget.recent.hours-ago': '{hours}h पहले',
  'home.widget.recent.days-ago': '{days}d पहले',
  'home.widget.recent.no-items': 'अभी तक कोई हालिया आइटम नहीं',
  'home.widget.recent.hint': 'फ़ाइलें या दृश्य यहां देखने के लिए खोलें',
  'home.widget.top-breakdown.title': 'शीर्ष {dimension}',
  'home.widget.top-breakdown.configure-title': 'शीर्ष {dimension} को अनुकूलित करें',
  'home.widget.top-breakdown.aria.customize':
    'शीर्ष {dimension} को अनुकूलित करने के लिए क्लिक करें',

  'home.widget.setups.trades-count': '{count} ट्रेड्स',
  'home.widget.setups.win-rate': '{rate}% विन रेट',
  'home.widget.weekly.title': 'इस सप्ताह',
  'home.widget.weekly.no-trades': 'इस सप्ताह अभी तक कोई ट्रेड्स नहीं है',
  'home.widget.weekly.breakeven': 'इस सप्ताह अब तक ब्रेक ईवेन',
  'home.widget.weekly.losing-days': '{count} लगातार दिन खो रहा है',
  'home.widget.weekly.winning-days': '{count} लगातार जीत के दिन',
  'home.widget.weekly.above-average': 'आपके साप्ताहिक औसत से ऊपर',
  'home.widget.weekly.below-average': 'आपके साप्ताहिक औसत से नीचे',
  'home.widget.weekly.better-than-last': 'पिछले सप्ताह से बेहतर',
  'home.widget.weekly.slower-than-last': 'पिछले सप्ताह की तुलना में धीमी',
  'home.widget.weekly.on-track': 'इस सप्ताह ट्रैक पर',
  'home.widget.weekly.room-to-recover': 'ठीक होने के लिए जगह',
  'home.widget.weekly.solid-start': 'सप्ताह की ठोस शुरुआत',
  'home.widget.weekly.early-in-week': 'सप्ताह के आरंभ में',
  'home.widget.weekly.no-trade-data': 'कोई ट्रेड डेटा नहीं',
  'home.widget.weekly.trade': 'ट्रेड',
  'home.widget.weekly.trades': 'ट्रेड्स',
  'home.widget.weekly.no-trades-tooltip': 'कोई ट्रेड्स नहीं',
  'home.widget.heatmap.last-3-months': 'पिछले 3 महीने',
  'home.widget.heatmap.last-6-months': 'पिछले 6 महीने',
  'home.widget.heatmap.year-activity': '{year} गतिविधि',
  'home.widget.heatmap.select-year': 'वर्ष चुनें',
  'home.widget.heatmap.close-selector': 'वर्ष चयनकर्ता बंद करें',
  'calendar.weekday.mon': 'सोम',
  'calendar.weekday.tue': 'मंगल',
  'calendar.weekday.wed': 'बुध',
  'calendar.weekday.thu': 'गुरु',
  'calendar.weekday.fri': 'शुक्र',
  'calendar.weekday.sat': 'शनि',
  'calendar.weekday.sun': 'रवि',
  'calendar.pnl': 'P&L',
  'calendar.week': 'सप्ताह',
  'calendar.trade': '{count} ट्रेड',
  'calendar.trades': '{count} ट्रेड्स',
  'calendar.missed': '{count} छूटे',
  'calendar.trades-short': '{count} ट्रे',
  'calendar.missed-short': '{count} छू',
  'calendar.reviewed': 'रिव्यू हो चुका',
  'calendar.month.january': 'जनवरी',
  'calendar.month.february': 'फरवरी',
  'calendar.month.march': 'मार्च',
  'calendar.month.april': 'अप्रैल',
  'calendar.month.june': 'जून',
  'calendar.month.july': 'जुलाई',
  'calendar.month.august': 'अगस्त',
  'calendar.month.september': 'सितंबर',
  'calendar.month.october': 'अक्टूबर',
  'calendar.month.november': 'नवंबर',
  'calendar.month.december': 'दिसंबर',

  'filter.modal.no-setup': 'कोई सेटअप नहीं',
  'filter.modal.no-tags': 'कोई टैग नहीं',
  'filter.modal.no-mistakes': 'कोई गलती नहीं',
  'filter.modal.type.regular': 'नियमित',
  'filter.modal.type.backtest': 'बैकटेस्ट',
  'filter.summary.regular-trades': 'नियमित ट्रेड्स',

  'filter.modal.review-status.reviewed': 'रिव्यू हो चुका',
  'filter.modal.review-status.unreviewed': 'अनरिव्यूड',
  'filter.modal.direction.long-call': 'लॉन्ग/Call',
  'filter.modal.direction.short-put': 'शॉर्ट/पुट',
  'filter.modal.section.custom-fields': 'कस्टम फ़ील्ड्स',
  'filter.modal.custom-field.none-available': 'कोई मान उपलब्ध नहीं है',
  'widget.checklist.title': 'DRC चेकलिस्ट',
  'widget.checklist.weekly-title': 'साप्ताहिक चेकलिस्ट',
  'widget.checklist.tooltip.day-only': 'यहां जोड़े गए आइटम केवल आज तक लागू होते हैं।',
  'widget.checklist.tooltip.weekly':
    'यहां जोड़े गए आइटम केवल इस सप्ताह पर लागू होते हैं।',
  'widget.checklist.tooltip.settings-link':
    'सभी नए डीआरसी पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.checklist.tooltip.weekly-settings-link':
    'सभी नए साप्ताहिक रिव्यूज़ पर आवर्ती आइटम के लिए, सेटिंग्स > रिव्यूज़ पर जाएं।',
  'widget.checklist.completed': 'पूरा',
  'widget.checklist.edit-item': 'आइटम संपादित करें',
  'widget.checklist.delete-item': 'आइटम हटाएँ',
  'widget.checklist.empty.preview': 'कोई चेकलिस्ट आइटम कॉन्फ़िगर नहीं किया गया',
  'widget.checklist.empty.add-one': 'कोई चेकलिस्ट आइटम नहीं. नीचे एक जोड़ें.',
  'widget.checklist.placeholder': 'एक नया चेकलिस्ट आइटम जोड़ें...',
  'widget.checklist.invalid-context':
    "चेकलिस्ट विजेट को DRC या वीकली रिव्यू नोट की आवश्यकता है (frontmatter प्रकार: 'drc' या 'साप्ताहिक-रिव्यू')",
  'widget.session-mistakes.title': 'सत्र की गलतियाँ',
  'widget.session-mistakes.subtitle':
    'प्रत्येक ट्रेड पर गलतियों को दोहराने के बजाय सत्र के लिए एक बार लॉग इन करें।',

  'widget.session-mistakes.placeholder': 'गलतियाँ चुनें या बनाएँ',
  'widget.session-mistakes.empty': 'कोई सत्र त्रुटियाँ लॉग नहीं की गईं',

  'widget.day-trade-fields.name': 'दिन के ट्रेड फ़ील्ड',
  'widget.day-trade-fields.description': 'दिन के सभी ट्रेड पर लागू फ़ील्ड',
  'widget.day-trade-fields.title': 'दिन के ट्रेड फ़ील्ड',
  'widget.day-trade-fields.mistakes': 'गलतियाँ',
  'widget.day-trade-fields.tags': 'टैग',
  'widget.day-trade-fields.not-set': 'सेट नहीं',
  'widget.day-trade-fields.apply.one': '{count} ट्रेड पर लागू करें',
  'widget.day-trade-fields.apply.few': '{count} ट्रेड पर लागू करें',
  'widget.day-trade-fields.apply.many': '{count} ट्रेड पर लागू करें',
  'widget.day-trade-fields.apply.other': '{count} ट्रेड पर लागू करें',
  'widget.day-trade-fields.add-field': 'फ़ील्ड जोड़ें',
  'widget.day-trade-fields.empty':
    'एक फ़ील्ड एक बार सेट करें और यह इस दिन के हर ट्रेड पर लागू होगा, बाद के ट्रेड सहित।',
  'widget.day-trade-fields.invalid-context':
    "दिन के ट्रेड फ़ील्ड विजेट के लिए DRC नोट चाहिए (frontmatter type: 'drc')",
  'widget.day-trade-fields.notice-updated.one': '{count} ट्रेड अपडेट हुआ',
  'widget.day-trade-fields.notice-updated.few': '{count} ट्रेड अपडेट हुए',
  'widget.day-trade-fields.notice-updated.many': '{count} ट्रेड अपडेट हुए',
  'widget.day-trade-fields.notice-updated.other': '{count} ट्रेड अपडेट हुए',
  'widget.day-trade-fields.notice-failed.one': '{count} ट्रेड अपडेट नहीं हो सका',
  'widget.day-trade-fields.notice-failed.few': '{count} ट्रेड अपडेट नहीं हो सके',
  'widget.day-trade-fields.notice-failed.many': '{count} ट्रेड अपडेट नहीं हो सके',
  'widget.day-trade-fields.notice-failed.other': '{count} ट्रेड अपडेट नहीं हो सके',
  'widget.day-trade-fields.notice-save-failed': 'दिन का फ़ील्ड सहेजा नहीं जा सका',
  'widget.day-trade-fields.notice-conflict':
    'दिन के ट्रेड फ़ील्ड किसी अन्य दृश्य में बदल गए हैं। उनकी समीक्षा करें और फिर से लागू करें।',
  'widget.day-trade-fields.retry': 'पुनः प्रयास करें',
  'widget.session-mistakes.invalid-context':
    "सत्र की गलतियाँ विजेट को DRC नोट की आवश्यकता है (frontmatter प्रकार: 'drc')",
  'widget.directional-pnl.title.long': 'लॉन्ग ट्रेड्स P&L',
  'widget.directional-pnl.title.short': 'शॉर्ट ट्रेड्स P&L',
  'widget.directional-pnl.empty.not-enough':
    'दिशात्मक विश्लेषण के लिए पर्याप्त ट्रेड्स नहीं',
  'widget.directional-pnl.empty.no-closed': 'इस अवधि के लिए कोई बंद ट्रेड्स नहीं',
  'widget.directional-pnl.empty.no-long': 'इस अवधि में कोई लॉन्ग ट्रेड्स नहीं है',
  'widget.directional-pnl.empty.no-short': 'इस अवधि में कोई शॉर्ट ट्रेड्स नहीं',
  'widget.directional-drawdown.title.long': 'लॉन्ग ड्रॉडाउन',
  'widget.directional-drawdown.title.short': 'शॉर्ट ड्रॉडाउन',
  'widget.directional-drawdown.empty.not-enough':
    'दिशात्मक विश्लेषण के लिए पर्याप्त बंद ट्रेड्स नहीं',
  'widget.directional-drawdown.empty.no-closed':
    'इस अवधि के लिए कोई बंद दिशात्मक ट्रेड्स नहीं',
  'widget.directional-drawdown.empty.no-long':
    'इस अवधि के लिए कोई लॉन्ग बंद ट्रेड्स नहीं',
  'widget.directional-drawdown.empty.no-short':
    'इस अवधि के लिए कोई शॉर्ट बंद ट्रेड्स नहीं',
  'widget.missed-trades.title': 'मिस्ड ट्रेड्स',
  'widget.missed-trades.add-button': 'जोड़ें',
  'widget.missed-trades.add-aria': 'मिस्ड ट्रेड जोड़ें',

  'widget.missed-trades.additional-setups': 'अतिरिक्त सेटअप्स:',
  'widget.missed-trades.no-trades-today': 'आज कोई नहीं',
  'widget.missed-trades.no-trades-week': 'इस सप्ताह कोई भी ट्रेड्स नहीं छूटा',
  'widget.missed-trades.invalid-context':
    'छूटा हुआ ट्रेड्स विजेट केवल DRC और साप्ताहिक रिव्यू नोट्स में उपलब्ध है।',
  'widget.missed-trades.error-no-date':
    'नए मिस्ड ट्रेड के लिए तारीख निर्धारित नहीं की जा सकती',
  'widget.missed-trades.error-open-form': 'मिस्ड ट्रेड फॉर्म खोलने में विफल',
  'widget.backtest-trades.empty': 'इस अवधि के लिए कोई बैकटेस्ट ट्रेड्स नहीं',
  'widget.trade-table.column.images': 'इमेज',
  'widget.trade-table.column.date': 'तारीख',
  'widget.trade-table.column.entry': 'एंट्री',
  'widget.trade-table.column.ticker': 'सिंबल',
  'widget.trade-table.column.account': 'अकाउंट',
  'widget.trade-table.column.pnl': 'P&L',
  'widget.trade-table.column.direction': 'दिशा',
  'widget.trade-table.column.setups': 'सेटअप्स',
  'widget.trade-table.column.mistakes': 'गलतियाँ',
  'widget.trade-table.empty': 'इस अवधि के लिए कोई ट्रेड्स नहीं',
  'widget.trade-table.status.open': 'खुला',
  'widget.trade-table.na': 'N/A',
  'widget.trade-table.unknown': 'अज्ञात',

  'widget.trade-table.image-alt': 'ट्रेड {id} प्रिव्यू',
  'widget.trade-table.fullscreen-title': 'ट्रेड {id} छवि',
  'widget.trade-table.fullscreen-alt': 'ट्रेड {id} छवि {index}',
  'widget.trade-table.duration.days-hours': '{days}d {hours}h',
  'widget.trade-table.duration.hours-mins': '{hours}h {mins}m',
  'widget.trade-table.duration.mins': '{mins}m',
  'widget.trade-table.pagination.showing':
    '{total} ट्रेड्स का {start}-{end} दिखाया जा रहा है',
  'widget.trade-table.pagination.prev': '← पिछला',
  'widget.trade-table.pagination.next': 'अगला →',
  'widget.trade-table.pagination.page': '{total} का पृष्ठ {current}',
  'widget.pagination.showing': '{total} {items} का {start}-{end} दिखा रहा है',
  'widget.pagination.prev': 'पिछला',
  'widget.pagination.next': 'अगला',
  'widget.pagination.page': '{total} का पृष्ठ {current}',

  'widget.empty.no-data': 'कोई डेटा मौजूद नहीं',
  'widget.empty.no-trades': 'इस अवधि के लिए कोई ट्रेड्स नहीं',
  'widget.empty.no-closed-trades': 'इस अवधि के लिए कोई बंद ट्रेड्स नहीं',
  'widget.empty.no-daily-data': 'इस अवधि के लिए कोई दैनिक डेटा नहीं',
  'widget.empty.no-weekly-data': 'इस अवधि के लिए कोई साप्ताहिक डेटा नहीं',
  'widget.empty.no-monthly-data': 'इस अवधि के लिए कोई मासिक डेटा नहीं',
  'widget.empty.no-quarterly-data': 'इस अवधि के लिए कोई त्रैमासिक डेटा नहीं',
  'widget.empty.no-tag-data': 'इस अवधि के लिए कोई टैग डेटा उपलब्ध नहीं है',
  'widget.empty.no-setup-data': 'इस अवधि के लिए कोई सेटअप डेटा उपलब्ध नहीं है',
  'widget.empty.no-mental-game-data':
    '{period} के लिए कोई मानसिक गेम डेटा उपलब्ध नहीं है',
  'widget.empty.no-technical-game-data':
    '{period} के लिए कोई तकनीकी गेम डेटा उपलब्ध नहीं है',
  'widget.invalid-context.title': 'अमान्य प्रसंग',
  'widget.invalid-context.default':
    'इस {widgetType} विजेट के लिए रिव्यू या ट्रेड नोट की आवश्यकता है',
  'widget.invalid-context.monthly-quarterly-yearly':
    'यह विजेट केवल मासिक, त्रैमासिक और वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.weekly-monthly-quarterly-yearly':
    'यह विजेट केवल साप्ताहिक, मासिक, त्रैमासिक और वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.quarterly-yearly':
    'यह विजेट केवल त्रैमासिक और वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.yearly-only': 'यह विजेट केवल वार्षिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.monthly-only': 'यह विजेट केवल मासिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.weekly-monthly':
    'यह विजेट केवल साप्ताहिक और मासिक रिव्यूज़ में उपलब्ध है',
  'widget.invalid-context.review-note':
    'इस विजेट के लिए DRC, वीकली रिव्यू, मंथली रिव्यू, क्वार्टरली रिव्यू, या इयरली रिव्यू नोट की आवश्यकता है',
  'widget.key-levels.title': 'प्रमुख स्तर',
  'widget.key-levels.support': 'सहायता',
  'widget.key-levels.resistance': 'प्रतिरोध',
  'widget.key-levels.no-levels': 'कोई स्तर परिभाषित नहीं',
  'widget.key-levels.price-placeholder': 'कीमत...',
  'widget.key-levels.select-importance': 'महत्व चुनें',
  'widget.key-levels.remove-level': 'स्तर हटाएँ',
  'widget.key-levels.invalid-context':
    'मुख्य स्तर विजेट के लिए DRC, साप्ताहिक रिव्यू, या मासिक रिव्यू नोट की आवश्यकता होती है',
  'widget.key-levels.source.weekly': 'साप्ताहिक',
  'widget.key-levels.source.monthly': 'मासिक',
  'widget.key-levels.open-source-review': '{label} रिव्यू खोलें',
  'widget.key-levels.importance.none': 'कोई नहीं',
  'widget.key-levels.importance.high': 'उच्च',
  'widget.key-levels.importance.medium': 'मध्यम',
  'widget.key-levels.importance.low': 'कम',
  'widget.key-levels.no-group': 'कोई समूह नहीं',
  'widget.key-levels.groups.add': 'समूह',
  'widget.key-levels.groups.new': 'नया समूह',
  'widget.key-levels.groups.name': 'समूह का नाम',
  'widget.key-levels.groups.options': '{name} के विकल्प',
  'widget.key-levels.groups.rename': 'नाम बदलें',
  'widget.key-levels.groups.move-left': 'बाएँ ले जाएँ',
  'widget.key-levels.groups.move-right': 'दाएँ ले जाएँ',
  'widget.key-levels.groups.delete': 'समूह हटाएँ',
  'widget.key-levels.groups.delete-title': '“{name}” हटाएँ?',
  'widget.key-levels.groups.delete-message':
    'इस नोट में इसके स्तर ({count}) हटा दिए जाएँगे।',
  'widget.key-levels.groups.all': 'सभी {count}',
  'widget.key-levels.groups.name-taken': '“{name}” नाम का समूह पहले से मौजूद है।',
  'widget.key-levels.groups.changed':
    'यह मुख्य स्तर विजेट नोट में बदल गया है। फिर से प्रयास करें।',
  'manual-drawdown.notice.deleted': 'स्नैपशॉट हटा दिया गया',
  'manual-drawdown.notice.updated': 'स्नैपशॉट अपडेट किया गया',
  'manual-drawdown.notice.added': 'स्नैपशॉट जोड़ा गया',
  'manual-drawdown.validation.date-required': 'दिनांक आवश्यक है',
  'manual-drawdown.validation.invalid-date': 'कृपया कोई मान्य दिनांक दर्ज करें',
  'manual-drawdown.validation.future-date': 'दिनांक भविष्य में नहीं हो सकता',
  'manual-drawdown.validation.limit-required': 'ड्रॉडाउन सीमा आवश्यक है',
  'manual-drawdown.validation.limit-positive':
    'ड्रॉडाउन सीमा एक धनात्मक संख्या होनी चाहिए',
  'manual-drawdown.validation.duplicate-date':
    'इस तिथि के लिए एक स्नैपशॉट पहले से मौजूद है. कृपया कोई भिन्न दिनांक चुनें या मौजूदा दिनांक संपादित करें।',
  'manual-drawdown.section.recorded': 'रिकॉर्ड किए गए स्नैपशॉट',
  'manual-drawdown.table.date': 'तारीख',
  'manual-drawdown.table.limit': 'ड्रॉडाउन सीमा',
  'manual-drawdown.table.note': 'टिप्पणी',
  'manual-drawdown.table.actions': 'कार्रवाई',
  'manual-drawdown.button.editing': 'संपादन',
  'manual-drawdown.button.edit': 'एडिट',
  'manual-drawdown.button.delete': 'हटाएँ',
  'manual-drawdown.header.edit': 'स्नैपशॉट संपादित करें',
  'manual-drawdown.header.add': 'नया स्नैपशॉट जोड़ें',
  'manual-drawdown.field.date': 'ड्रॉडाउन दिनांक',
  'manual-drawdown.field.date-desc': 'जब ब्रोकर ने यह सीमा जारी की',
  'manual-drawdown.field.limit': 'न्यूनतम शेष राशि ($)',
  'manual-drawdown.field.limit-desc': 'न्यूनतम शेष राशि की अनुमति',
  'manual-drawdown.field.note': 'नोट',
  'manual-drawdown.field.note-desc': 'इस स्नैपशॉट के लिए अतिरिक्त संदर्भ',
  'manual-drawdown.placeholder.note': 'उदाहरण के लिए, महीने के अंत का विवरण',
  'manual-drawdown.button.update': 'स्नैपशॉट अपडेट करें',
  'manual-drawdown.button.add': 'स्नैपशॉट जोड़ें',
  'manual-drawdown.button.cancel-edit': 'संपादन रद्द करें',
  'manual-drawdown.modal.delete-title': 'स्नैपशॉट हटाएं?',
  'manual-drawdown.modal.delete-confirm': '{date} से ड्रॉडाउन स्नैपशॉट हटाएं?',
  'manual-drawdown.modal.delete-limit': 'ड्रॉडाउन सीमा: {limit}',
  'manual-drawdown.modal.delete-warning': 'इस एक्शन को वापस नहीं किया जा सकता।',
  'dashboard.selector.title': 'डैशबोर्ड में जोड़ें',
  'dashboard.selector.subtitle':
    'प्रीव्यू देखकर चार्ट और मेट्रिक्स चुनें और डैशबोर्ड में जोड़ने के लिए किसी एक पर क्लिक करें।',
  'dashboard.selector.tab.performance': 'प्रदर्शन',
  'dashboard.selector.tab.breakdowns': 'विश्लेषण विभाजन',
  'dashboard.selector.tab.risk': 'जोखिम और विश्लेषण',
  'widget-drawer.tab.all': 'सभी',
  'widget-drawer.search.placeholder': 'विजेट खोजें',
  'widget-drawer.section.available': 'उपलब्ध',
  'widget-drawer.section.in-use': 'उपयोग में',
  'widget-drawer.empty-search': 'आपकी खोज से कोई विजेट मेल नहीं खाता',
  'widget-drawer.added-count': '{count} जोड़े गए',
  'widget-drawer.add-aria': '{name} जोड़ें',
  'widget-drawer.remove': 'हटाएँ',
  'widget-drawer.remove-aria': '{name} हटाएँ',
  'dashboard.selector.metrics': 'मेट्रिक्स',

  'metric.expectancyGap.name': 'प्रत्याशा अंतर',
  'metric.expectancyGap.description': 'प्रति ट्रेड वास्तविक बनाम अपेक्षित R.',
  'expectancy-gap.expected': 'अपेक्षित (R/ट्रेड)',
  'expectancy-gap.realized': 'वास्तविक (R/ट्रेड)',
  'expectancy-gap.sample':
    '{total} बंद ट्रेडों में से {included} में उपयोग योग्य शुद्ध R है।',
  'expectancy-gap.method-title': 'गणना कैसे होती है',
  'expectancy-gap.method':
    'अंतर = वास्तविक − अपेक्षित। वास्तविक, पूरी तरह बंद वास्तविक ट्रेडों के शुद्ध R का औसत है, जिसमें ब्रेकईवन शामिल है। खुले, छूटे और बैकटेस्ट ट्रेड शामिल नहीं हैं। अनुपलब्ध लाभ-हानि या जोखिम डेटा को हटाया जाता है, शून्य नहीं गिना जाता। दर्ज R या ट्रेड-विशिष्ट जोखिम उपयोग होता है, वर्तमान डिफ़ॉल्ट जोखिम नहीं। निकास-तिथि फ़िल्टर हर ट्रेड को अंतिम बंद होने पर एक बार गिनते हैं। समान लागत वाला स्वतंत्र मॉडल या ऐतिहासिक मानक लें। नकारात्मक अंतर कम प्रदर्शन दर्शाता है, खराब निष्पादन का प्रमाण नहीं। मानक हटाने के लिए फ़ील्ड खाली करें।',
  'expectancy-gap.invalid': 'सीमित संख्या दर्ज करें या हटाने के लिए खाली छोड़ें।',
  'expectancy-gap.save-failed': 'मानक सहेजा नहीं जा सका। फिर कोशिश करें।',
  'widget.pnlChart.name': 'संचयी P&L',
  'widget.pnlChart.description': 'समय के साथ संचयी P&L',

  'widget.longPnLChart.name': 'लॉन्ग P&L',
  'widget.longPnLChart.description': 'केवल लॉन्ग बंद ट्रेड्स के लिए संचयी P&L कर्व',
  'widget.shortPnLChart.name': 'शॉर्ट P&L',
  'widget.shortPnLChart.description': 'केवल शॉर्ट बंद ट्रेड्स के लिए संचयी P&L कर्व',
  'widget.performanceCalendar.name': 'परफॉर्मेंस कैलेंडर',
  'widget.performanceCalendar.description': 'आपके दैनिक P&L का कैलेंडर',

  'widget.dailyPerformance.name': 'दैनिक प्रदर्शन',
  'widget.dailyPerformance.description': 'हर ट्रेडिंग दिन का P&L',

  'widget.tradesChart.name': 'ट्रेड्स चार्ट',
  'widget.tradesChart.description': 'हर ट्रेड का P&L',

  'widget.weekdayPerformance.name': 'कार्यदिवस प्रदर्शन',
  'widget.weekdayPerformance.description': 'सप्ताह के हर दिन का P&L',

  'widget.hourlyPerformance.name': 'प्रति घंटा प्रदर्शन',
  'widget.hourlyPerformance.description': 'दिन के हर घंटे का P&L',

  'widget.tickerPerformance.name': 'सिंबल प्रदर्शन',
  'widget.tickerPerformance.description': 'टिकर के अनुसार प्रदर्शन की रैंकिंग',
  'widget.tradesChart.limit': '{count} ट्रेड्स',
  'widget.drawdownChart.name': 'ड्रॉडाउन चार्ट',
  'widget.drawdownChart.description': 'पिछले वास्तविक P&L शिखर से गिरावट',

  'widget.directionalDrawdownChart.name': 'दिशात्मक रियलाइज़्ड ड्रॉडाउन',

  'widget.longDrawdownChart.name': 'लॉन्ग ड्रॉडाउन',
  'widget.longDrawdownChart.description': 'केवल लॉन्ग ट्रेडों का ड्रॉडाउन',

  'widget.shortDrawdownChart.name': 'शॉर्ट ड्रॉडाउन',
  'widget.shortDrawdownChart.description': 'केवल शॉर्ट ट्रेडों का ड्रॉडाउन',

  'widget.drawdownStats.no-conversion':
    'ड्रॉडाउन आँकड़े एफएक्स रूपांतरण के बिना मिश्रित मुद्राओं के लिए उपलब्ध नहीं हैं।',
  'widget.recentTrades.name': 'हाल के ट्रेड्स',
  'widget.recentTrades.description': 'आपके सबसे नए ट्रेड्स की सूची',
  'widget.recentTrades.date': 'तारीख',
  'widget.recentTrades.ticker': 'सिंबल',
  'widget.recentTrades.direction': 'दिशा',
  'widget.recentTrades.pnl': 'P&L',
  'widget.recentTrades.no-trades': 'कोई ट्रेड नहीं',
  'widget.recentTrades.empty-submessage': 'ट्रेड्स जोड़ने के बाद वे यहां दिखाई देंगे',
  'widget.recentTrades.unknown': 'अज्ञात',
  'widget.rollingWinRate.name': 'रोलिंग जीत/हार अनुपात',
  'widget.rollingWinRate.description': 'हाल के ट्रेडों में औसत लाभ/हानि अनुपात',

  'widget.rollingStats.name': 'रोलिंग औसत जीत/हार',
  'widget.rollingStats.description': 'हाल के ट्रेडों का औसत लाभ और हानि',
  'widget.rollingStatsWinRate.name': 'रोलिंग विन रेट',
  'widget.rollingStatsWinRate.description': 'हाल के ट्रेडों का विन रेट',
  'widget.rollingStatsProfitFactor.name': 'रोलिंग प्रॉफिट फैक्टर',
  'widget.rollingStatsProfitFactor.description': 'हाल के ट्रेडों का प्रॉफिट फैक्टर',
  'widget.rollingStatsExpectancy.name': 'रोलिंग एक्सपेक्टेंसी',
  'widget.rollingStatsExpectancy.description': 'हाल के ट्रेडों की एक्सपेक्टेंसी',
  'widget.rollingStatsAvgSessionPnL.name': 'रोलिंग औसत सत्र P&L',
  'widget.rollingStatsAvgSessionPnL.description': 'प्रति ट्रेडिंग सत्र औसत P&L',

  'shared.filter.disabled-preview': 'फ़िल्टर्स प्रिव्यू में अक्षम है',
  'shared.filter.open': 'फ़िल्टर्स खोलें',
  'shared.filter.active-count': '{count} सक्रिय फ़िल्टर्स',
  'ui.toggle-switch.aria-label': 'गिल्ली टहनी',
  'ui.folder-browser.placeholder': 'एक फ़ोल्डर चुनें...',
  'ui.folder-browser.root': 'जड़',
  'ui.folder-browser.clear-aria': 'डिफ़ॉल्ट स्थान का उपयोग करने के लिए साफ़ करें',

  'combobox.placeholder.default': 'चुनें या टाइप करें...',
  'combobox.placeholder.creatable': 'चुनें या नया जोड़ने के लिए टाइप करें...',
  'combobox.aria.remove-item': '{item} हटाएं',
  'combobox.add-option': '"{value}" जोड़ें',
  'trade-form.instrument.your-symbols': 'आपके सिंबल',
  'trade-form.instrument.library': 'Journalit लाइब्रेरी',
  'trade-form.instrument.tick-value': '{value} प्रति टिक',
  'trade-form.instrument.pip-size': 'पिप {value}',
  'trade-form.instrument.cfd-broker-size': 'अनुबंध आकार आपके ब्रोकर से',
  'error.render-component': '{component} प्रस्तुत करने में त्रुटि: {error}',
  'error.session-expired':
    'आपका सत्र समाप्त हो गया है। कृपया प्लगइन सेटिंग्स में फिर से साइन इन करें।',
  'error.ftp-not-found':
    'एफ़टीपी अकाउंट नहीं मिला. सिस्टम स्वचालित रूप से आपके लिए एक बना देगा.',
  'error.no-trading-data':
    'कोई ट्रेडिंग डेटा नहीं मिला. कृपया सुनिश्चित करें कि आपका MetaTrader अकाउंट ठीक से कनेक्ट है और उसका ट्रेड इतिहास है।',
  'error.unable-connect-service':
    'ट्रेडिंग डेटा सेवा से कनेक्ट करने में असमर्थ. कृपया अपने इंटरनेट कनेक्शन की जाँच करें।',
  'error.invalid-verification-code':
    'अमान्य सत्यापन कोड। कृपया कोड जाँचें और फिर कोशिश करें।',
  'error.invalid-registration-data':
    'अमान्य पंजीकरण डेटा. कृपया अपना सेटिंग्स जांचें और पुनः प्रयास करें।',
  'error.invalid-request': 'अमान्य अनुरोध। कृपया अपना इनपुट जांचें और पुनः प्रयास करें।',
  'error.access-denied':
    'पहुंच अस्वीकृत। कृपया अपनी अकाउंट अनुमतियाँ जाँचें या सहायता से संपर्क करें।',
  'error.too-many-requests':
    'बहुत सारे अनुरोध. कृपया पुनः प्रयास करने से पहले एक क्षण प्रतीक्षा करें।',
  'error.service-unavailable':
    'ट्रेडिंग डेटा सेवा अस्थायी रूप से अनुपलब्ध है। कुछ ही मिनटों में पुनः प्रयास करें।',
  'error.server-error':
    'सर्वर त्रुटि उत्पन्न हुई. कृपया बाद में पुनः प्रयास करें या यदि समस्या बनी रहती है तो सहायता से संपर्क करें।',
  'error.network-error':
    'ट्रेडिंग डेटा सेवा से कनेक्ट नहीं हो सकता. अपने इंटरनेट कनेक्शन की जाँच करें और पुन: प्रयास करें।',
  'error.unknown': 'अज्ञात त्रुटि उत्पन्न हुई',
  'error.unexpected':
    'एक अप्रत्याशित त्रुटि हुई। यदि समस्या बनी रहती है तो कृपया पुनः प्रयास करें या सहायता से संपर्क करें।',
  'error.settings.invalid-pattern':
    'अमान्य सत्यापन पैटर्न. कृपया अपनी नियमित अभिव्यक्ति जांचें और पुनः प्रयास करें।',
  'error.settings.field-name-conflict':
    'यह फ़ील्ड नाम मौजूदा फ़ील्ड के साथ विरोध करता है. कृपया कोई भिन्न नाम चुनें.',
  'error.settings.invalid-field-name':
    'अमान्य फ़ील्ड नाम. फ़ील्ड नामों में केवल अक्षर, संख्याएँ और अंडरस्कोर हो सकते हैं।',
  'error.settings.save-failed': 'आपके परिवर्तन सहेजने में असमर्थ.',
  'error.settings.load-failed':
    'कस्टम फ़ील्ड सेटिंग्स लोड करने में असमर्थ। हो सकता है कि आपके कस्टम फ़ील्ड ठीक से प्रदर्शित न हों.',
  'error.settings.import-failed':
    'फ़ील्ड सेटिंग्स इंपोर्ट नहीं हो सकीं। फ़ाइल फ़ॉर्मैट जाँचें और फिर कोशिश करें।',
  'error.settings.create-failed':
    'कस्टम फ़ील्ड बनाने में असमर्थ. कृपया अपना इनपुट जांचें और पुनः प्रयास करें।',
  'error.settings.remove-failed':
    'कस्टम फ़ील्ड को हटाने में असमर्थ. कृपया पुन: प्रयास करें।',
  'error.settings.generic':
    'कस्टम फ़ील्ड प्रबंधित करते समय एक त्रुटि उत्पन्न हुई. कृपया अपना सेटिंग्स जांचें और पुनः प्रयास करें।',
  'error.options.duplicate': 'यह विकल्प पहले से मौजूद है. कृपया कोई भिन्न नाम चुनें.',
  'error.options.invalid-ticker':
    'अमान्य सिंबल प्रतीक. केवल अक्षरों, संख्याओं और अवधियों (जैसे, AAPL, SPX) का उपयोग करें।',
  'error.options.add-ticker-failed':
    'सिंबल प्रतीक जोड़ने में असमर्थ. कृपया प्रारूप की जाँच करें और पुनः प्रयास करें।',
  'error.options.add-failed':
    'विकल्प जोड़ने में असमर्थ. यह पहले से मौजूद हो सकता है या अमान्य हो सकता है.',
  'error.options.update-failed':
    'विकल्प अद्यतन करने में असमर्थ. यह पहले से मौजूद हो सकता है या अमान्य हो सकता है.',
  'error.options.remove-failed': 'विकल्प निकालने में असमर्थ. कृपया पुन: प्रयास करें।',
  'error.options.no-options-reset':
    'रीसेट करने का कोई विकल्प नहीं. श्रेणी पहले से ही खाली है.',
  'error.options.reset-failed': 'विकल्प रीसेट करने में असमर्थ. कृपया पुन: प्रयास करें।',
  'error.options.save-failed': 'विकल्प परिवर्तन सहेजने में असमर्थ.',
  'error.options.generic':
    'विकल्प प्रबंधित करते समय एक त्रुटि उत्पन्न हुई. कृपया पुन: प्रयास करें।',
  'error.clipboard.permission-denied':
    'क्लिपबोर्ड पहुंच अस्वीकृत. कृपया पेस्ट कार्यक्षमता के लिए अपने ब्राउज़र में क्लिपबोर्ड अनुमतियाँ दें।',
  'error.clipboard.not-supported':
    'आपके ब्राउज़र में क्लिपबोर्ड पेस्ट समर्थित नहीं है. इसके बजाय Ctrl+V या Cmd+V का उपयोग करने का प्रयास करें।',
  'error.clipboard.image-too-large':
    'चिपकाने के लिए छवि बहुत बड़ी है. कृपया 10 एमबी से छोटी छवियों का उपयोग करें।',
  'error.clipboard.no-content':
    'चिपकाने के लिए क्लिपबोर्ड में कुछ नहीं मिला. पहले एक छवि कॉपी करने का प्रयास करें.',
  'error.clipboard.no-images':
    'क्लिपबोर्ड में कोई चित्र नहीं मिला. सुनिश्चित करें कि आपने एक छवि कॉपी की है, टेक्स्ट या अन्य सामग्री नहीं।',
  'error.clipboard.network-error':
    'पेस्ट संसाधित करते समय नेटवर्क त्रुटि उत्पन्न हुई. अपने कनेक्शन की जांच करें और पुन: प्रयास करें।',
  'error.clipboard.paste-failed':
    'पेस्ट कार्रवाई पूर्ण करने में असमर्थ. कृपया छवि को दोबारा कॉपी करके चिपकाने का प्रयास करें।',
  'error.clipboard.generic':
    'क्लिपबोर्ड कार्रवाई विफल रही. कृपया अपनी सामग्री को दोबारा कॉपी करके चिपकाने का प्रयास करें।',

  'datetime.aria.open-picker': 'खुली तिथि चयनकर्ता',

  'modal.template-switch.title': 'लेआउट स्विच करें?',
  'modal.template-switch.switching-from': 'आप से स्विच कर रहे हैं',
  'modal.template-switch.switching-to': 'को',
  'modal.template-switch.has-content-title': 'इस नोट में सामग्री है',
  'modal.template-switch.has-content-desc':
    'नए लेआउट में फिट होने के लिए सामग्री को पुनर्गठित किया जाएगा। कोई भी सामग्री जो फिट नहीं होगी उसे आपके लिए रिव्यू पर नोट के निचले भाग में संरक्षित किया जाएगा।',
  'modal.template-switch.cannot-undo':
    'इसे पूर्ववत नहीं किया जा सकता (लेकिन आप वापस स्विच कर सकते हैं)।',
  'modal.template-switch.button.switch': 'लेआउट स्विच करें',

  'skeleton.tradelog.loading': 'ट्रेड डेटा लोड हो रहा है',
  'skeleton.dashboard-widget.loading': 'विजेट डेटा लोड हो रहा है',
  'skeleton.account-page.loading': 'अकाउंट पेज लोड हो रहा है',

  'grid.aria.remove-widget': 'विजेट निकालें',

  'trade.metadata.broker-comment': 'ब्रोकर टिप्पणी',

  'navigation.title': 'Journalit',
  'calendar.sidebar.title': 'परफॉर्मेंस कैलेंडर',
  'navigation.section.overview': 'ओवरव्यू',
  'navigation.section.reviews': 'रिव्यू',
  'navigation.section.tools': 'टूल्स',
  'navigation.edit-mode.toggle': 'नेविगेशन कस्टमाइज़ करें',
  'navigation.edit-mode.hide-item': 'नेविगेशन आइटम छिपाएँ',
  'navigation.edit-mode.restore-section': 'छिपे आइटम',
  'navigation.edit-mode.restore': 'रिस्टोर',
  'navigation.items.nav-settings': 'सेटिंग्स',
  'navigation.shortcuts.add': 'शॉर्टकट जोड़ें',
  'navigation.shortcuts.remove': 'शॉर्टकट हटाएँ',
  'navigation.shortcuts.close': 'शॉर्टकट चयनकर्ता बंद करें',
  'navigation.shortcuts.search': 'खाते और सेटअप खोजें',
  'navigation.shortcuts.accounts': 'खाते',
  'navigation.shortcuts.setups': 'सेटअप',
  'navigation.shortcuts.empty': 'कोई खाता या सेटअप उपलब्ध नहीं है',
  'navigation.shortcuts.unavailable': 'उपलब्ध नहीं',
  'navigation.shortcuts.added': 'जोड़ा गया',
  'navigation.shortcuts.parent-required':
    'इस नेविगेशन आइटम को छिपाने से पहले इसके शॉर्टकट हटाएँ।',
  'navigation.items.nav-home': 'होम',
  'navigation.items.nav-dashboard': 'डैशबोर्ड',
  'navigation.items.nav-trade-log': 'ट्रेड लॉग',
  'navigation.items.nav-account-dashboard': 'अकाउंट्स',
  'navigation.items.nav-drc': 'आज का DRC',
  'navigation.items.nav-weekly': 'इस सप्ताह का रिव्यू',
  'navigation.items.nav-monthly': 'इस महीने का रिव्यू',
  'navigation.items.nav-quarterly': 'इस क्वार्टर का रिव्यू',
  'navigation.items.nav-yearly': 'इस साल का रिव्यू',
  'navigation.items.nav-add-trade': 'ट्रेड जोड़ें',
  'navigation.items.nav-layout-builder': 'लेआउट बिल्डर',
  'navigation.items.nav-quick-import': 'क्विक इंपोर्ट',
  'navigation.items.nav-csv-import': 'Trade Import',
  'navigation.items.nav-session-mode': 'सेशन मोड',
  'navigation.items.nav-position-size': 'पोजीशन साइज़ कैलकुलेटर',
  'notice.error.open-navigation-sidebar': 'नेविगेशन साइडबार खोलने में विफल.',
  'navigation.setting.open': 'नेविगेशन साइडबार खोलें',
  'navigation.setting.open.desc':
    'इसे अभी दिखाएँ और यदि Obsidian का साइडबार संक्षिप्त है तो उसे खोलें।',
  'navigation.setting.open.button': 'साइडबार खोलें',
  'calendar.setting.open': 'कैलेंडर खोलें',
  'calendar.setting.open.button': 'कैलेंडर खोलें',
  'notice.error.open-calendar-sidebar': 'कैलेंडर खोलने में विफल.',
  'navigation.setting.tab-behavior': 'नेविगेशन टैब व्यवहार',
  'navigation.setting.tab-behavior.desc':
    'Journalit साइडबार से व्यू और समीक्षाएँ कैसे खोलें',
  'navigation.setting.tab-behavior.new-tab': 'नए टैब में खोलें',
  'navigation.setting.tab-behavior.replace': 'सक्रिय टैब बदलें',
  'navigation.search.placeholder': 'ट्रेड्स और रिव्यू खोजें...',
  'navigation.search.clear': 'खोज साफ़ करें',
  'navigation.search.section.trades': 'ट्रेड्स',
  'navigation.search.section.reviews': 'रिव्यू',
  'navigation.search.empty': 'कोई परिणाम नहीं मिला',
  'navigation.search.trade-open': 'खोलें',

  'command.open-navigation-sidebar': 'नेविगेशन साइडबार खोलें',
  'command.open-calendar-sidebar': 'कैलेंडर साइडबार खोलें',
  'widget.previous-trading-day-context.name': 'पिछला ट्रेडिंग दिवस संदर्भ',
  'widget.previous-trading-day-context.description':
    'पिछले DRC में शीर्षकों से केवल-पढ़ने के लिए संदर्भ निकाला गया',
  'widget.previous-trading-day-context.reference-label': 'पिछला DRC',
  'widget.previous-trading-day-context.open-source': 'खोलें',
  'widget.previous-trading-day-context.image-alt-prefix': 'पिछली DRC छवि',
  'widget.previous-trading-day-context.no-sections-configured':
    'लेआउट सेटिंग्स में कम से कम एक सेक्शन चुनें।',
  'widget.previous-trading-day-context.preview-note':
    'कल कीमत में तरलता बढ़ गई, साप्ताहिक स्तर से खारिज कर दिया गया, और नियोजित सीमा के अंदर वापस बंद हो गया।',
  'widget.previous-trading-day-context.preview-bullet-two':
    'मुख्य विचलन: पहले पुलबैक पर पुष्टि से पहले दर्ज किया गया।',
  'widget.previous-trading-day-context.preview-source':
    'प्रिव्यू: पिछले ट्रेडिंग दिन से पिछला DRC',
  'widget.previous-trading-day-context.preview-bullet-one':
    'शुरुआती ड्राइव के बाद दैनिक पूर्वाग्रह योजना से मेल खाता था।',
  'widget.weekly-drc-context.name': 'सप्ताह के दिन तक दैनिक रिव्यूज़',
  'widget.weekly-drc-context.description':
    'साप्ताहिक रिव्यू में प्रत्येक दिन के लिए चयनित DRC अनुभाग दिखाएं',

  'widget.weekly-drc-context.no-activity': 'इस दिन के लिए कोई गतिविधि नहीं.',
  'widget.weekly-drc-context.no-sections-configured':
    'लेआउट सेटिंग्स में कम से कम एक DRC अनुभाग चुनें।',
  'widget.weekly-drc-context.current-week-not-found':
    'वर्तमान साप्ताहिक रिव्यू नहीं मिला.',
  'widget.weekly-drc-context.current-week-date-not-found':
    'वर्तमान साप्ताहिक रिव्यू तिथि नहीं मिली।',
  'widget.weekly-drc-context.load-error': 'साप्ताहिक DRC रिव्यू लोड करने में विफल।',
  'widget.weekly-drc-context.invalid-context':
    'यह विजेट केवल वीकली रिव्यू नोट्स में उपलब्ध है',
  'templateEditor.widget.weekly-drc-day-label': 'दिन',

  'templateEditor.widget.weekly-drc-start-collapsed': 'शुरू में संक्षिप्त',
  'templateEditor.widget.weekly-drc-day-all': 'सारे दिन',

  'templateEditor.widget.previous-context-sections-label':
    'शामिल करने योग्य अनुभाग',
  'templateEditor.widget.previous-context-heading-label':
    'पिछला DRC अनुभाग शीर्षक',
  'templateEditor.widget.previous-context-heading-placeholder': 'एक शीर्षक चुनें',
  'templateEditor.widget.review-context-fields.selection':
    'प्रदर्शित करने के लिए फ़ील्ड',
  'templateEditor.widget.review-context-fields.selection.all': 'सभी क्षेत्र',
  'templateEditor.widget.review-context-fields.selection.group': 'फ़ील्ड समूह',
  'templateEditor.widget.review-context-fields.selection.fields': 'विशिष्ट क्षेत्र',
  'templateEditor.widget.review-context-fields.group': 'समूह',
  'templateEditor.widget.review-context-fields.group-placeholder':
    'समूह का चयन करें',
  'templateEditor.widget.review-context-fields.fields': 'खेत',
  'templateEditor.widget.review-context-fields.fields-placeholder': 'फ़ील्ड चुनें',
  'templateEditor.widget.review-context-fields.no-fields':
    'पहले सेटिंग्स में रिव्यू फ़ील्ड बनाएं।',

  'templateEditor.widget.review-context-fields.context': 'प्रसंग',
  'templateEditor.widget.review-context-fields.context.both': 'दोनों',
  'templateEditor.widget.review-context-fields.inherited': 'विरासत में मिला',
  'templateEditor.widget.review-context-fields.current': 'मौजूदा',
  'templateEditor.widget.review-context-fields.empty-values': 'खाली मान',
  'templateEditor.widget.review-context-fields.hide-empty': 'खाली मान छिपाएँ',
  'templateEditor.widget.trade-review.more-context': 'अधिक प्रसंग',
  'templateEditor.widget.trade-review.notes-sections': 'नोट सेक्शन',
  'templateEditor.widget.trade-review.notes-all': 'सभी नोट्स',
  'templateEditor.widget.trade-review.notes-sections-empty':
    'अपने ट्रेड लेआउट में नोट सेक्शन के अंतर्गत सेक्शन हेडर जोड़ें',
  'templateEditor.widget.trade-review.placement.cards': 'स्टैट कार्ड',
  'templateEditor.widget.trade-review.placement.visible': 'हमेशा दिखाई दे',
  'templateEditor.widget.trade-review.future-custom-fields':
    'बाद में जोड़े गए कस्टम फ़ील्ड',
  'templateEditor.widget.trade-review.display': 'प्रदर्शन',
  'templateEditor.widget.trade-review.show-images': 'छवियाँ दिखाएँ',
  'templateEditor.widget.trade-review.fields-none': 'कोई फ़ील्ड नहीं',
  'templateEditor.widget.trade-review.questions': 'रिव्यू प्रश्न',
  'templateEditor.widget.trade-review.questions-help':
    'प्रत्येक ट्रेड परिणाम के लिए दिखाए गए संकेत चुनें। प्रश्न आईडी स्थिर रहती हैं ताकि जब आप संपादित करें या संकेत पुनः व्यवस्थित करें तो सहेजे गए उत्तर जुड़े रहें।',
  'templateEditor.widget.trade-review.outcome.win': 'जीत',
  'templateEditor.widget.trade-review.outcome.loss': 'हानि',
  'templateEditor.widget.trade-review.outcome.breakeven': 'ब्रेकईवन',
  'templateEditor.widget.trade-review.outcome.open': 'खोलें',
  'templateEditor.widget.trade-review.questions-empty':
    'इस परिणाम के लिए कोई प्रश्न नहीं.',
  'templateEditor.widget.trade-review.question-label': 'सवाल',
  'templateEditor.widget.trade-review.question-placeholder':
    'एक रिव्यू प्रश्न टाइप करें',
  'templateEditor.widget.trade-review.answer-placeholder-label':
    'उत्तर प्लेसहोल्डर',
  'templateEditor.widget.trade-review.answer-placeholder':
    'उत्तर फ़ील्ड में वैकल्पिक संकेत दिखाया गया है',
  'templateEditor.widget.trade-review.add-question': '+ प्रश्न जोड़ें',
  'templateEditor.widget.trade-review.answer-type-label': 'उत्तर प्रकार',
  'templateEditor.widget.trade-review.answer-type-text': 'मूलपाठ',
  'templateEditor.widget.trade-review.answer-type-choice': 'पसंद',
  'templateEditor.widget.trade-review.option-placeholder': 'विकल्प लेबल',
  'templateEditor.widget.trade-review.add-option': '+ विकल्प जोड़ें',
  'templateEditor.widget.trade-review.condition-label': 'कब दिखाओ',
  'templateEditor.widget.trade-review.condition-always': 'हमेशा दिखाया गया',
  'templateEditor.widget.trade-review.condition-option-label':
    'जब Q{questionNumber} = {option}',
  'templateEditor.widget.previous-context-add-section': '+ अनुभाग जोड़ें',

  'templateEditor.widget.previous-context-fallback-label': 'पिछला DRC फ़ॉलबैक',
  'templateEditor.widget.previous-context-fallback-nearest':
    'निकटतम पूर्ववर्ती DRC',
  'templateEditor.widget.previous-context-fallback-expected':
    'केवल पिछले कारोबारी दिन की उम्मीद है',
  'calendar.aria.open-daily-review': '{date} के लिए दैनिक रिव्यू खोलें',
  'calendar.aria.open-weekly-review': '{date} के लिए साप्ताहिक रिव्यू खोलें',
  'calendar.aria.open-monthly-review': '{date} के लिए मासिक रिव्यू खोलें',
  'calendar.aria.open-quarterly-review': '{date} के लिए त्रैमासिक रिव्यू खोलें',

  'csv.mapper.aria.map-column': 'मानचित्र स्तंभ {header}',
  'command.quick-import-trades': 'ट्रेड्स क्विक इंपोर्ट करें',
  'trade-import.error.file-empty':
    'यह फ़ाइल खाली है। फ़ाइल को दोबारा एक्सपोर्ट करके फिर प्रयास करें।',
  'trade-import.error.file-too-large':
    'चयनित फ़ाइल Trade Import आकार सीमा से अधिक है',
  'trade-import.error.file-type-unsupported':
    'चयनित फ़ाइल प्रकार Trade Import द्वारा समर्थित नहीं है',
  'trade-import.error.broker-file-type-unsupported':
    'चयनित ब्रोकर इस फ़ाइल प्रकार का समर्थन नहीं करता है',
  'quick-import.title': 'क्विक इंपोर्ट',
  'quick-import.subtitle':
    'अपने पसंदीदा Trade Import सेटअप का उपयोग प्रिव्यू और इंपोर्ट फ़ाइल में तेजी से करें।',
  'quick-import.gate.sign-in':
    'साइन इन करें या Trade Import में निःशुल्क Journalit अकाउंट से प्रिव्यू फ़ाइलें बनाएं। प्रो की आवश्यकता केवल तभी होती है जब आप इंपोर्ट ट्रेड्स होते हैं।',
  'quick-import.gate.sign-in-cta': 'प्रिव्यू में निःशुल्क साइन इन करें',
  'quick-import.gate.pro': 'क्विक इंपोर्ट Trade Import प्रो के साथ शामिल है।',
  'quick-import.gate.preview-free': 'प्रिव्यू आपकी फ़ाइल निःशुल्क',
  'quick-import.message.needs-setup':
    'क्विक इंपोर्ट का उपयोग करने से पहले Trade Import में कोई पसंदीदा ब्रोकर या टेम्पलेट चुनें।',
  'quick-import.message.capabilities-failed':
    'क्विक इंपोर्ट सेटअप लोड नहीं किया जा सका.',
  'quick-import.message.mapping-required':
    'इस फ़ाइल को कॉलम मैपिंग की आवश्यकता है. पूर्ण Trade Import प्रवाह को रिव्यू मैपिंग में खोलें।',
  'quick-import.message.preview-failed':
    'इस फ़ाइल को पूर्ण Trade Import प्रवाह में रिव्यू की आवश्यकता है।',
  'quick-import.message.no-importable':
    'कोई इंपोर्ट योग्य ट्रेड्स नहीं मिला। विवरण के लिए रिव्यू यह फ़ाइल Trade Import में है।',

  'quick-import.privacy-note':
    'चुनी गई फ़ाइल और आयात विकल्प Journalit पर अपलोड होते हैं। एन्क्रिप्टेड निदान रिकॉर्ड 1 दिन (मुफ़्त) या 14 दिन (Pro) के बाद और पूर्वावलोकन 7 दिनों के बाद समाप्त होते हैं। वैकल्पिक AI मैपिंग हेडर और नमूना पंक्तियाँ AI मॉडल को भेजती है। Trade Import अलग क्लाइंट टेलीमेट्री या पृष्ठभूमि त्रुटि रिपोर्ट नहीं भेजता।',
  'quick-import.dropzone.title': 'यहां एक ब्रोकर एक्सपोर्ट डालें',
  'quick-import.dropzone.subtitle': 'या फ़ाइल चुनने के लिए क्लिक करें',

  'quick-import.status.checking-subscription':
    'सदस्यता स्थिति की जाँच की जा रही है...',
  'quick-import.status.analysing': 'प्रिव्यू का विश्लेषण और तैयारी...',
  'quick-import.status.importing': 'इंपोर्ट करते हुए...',
  'quick-import.processing.sent-to-server':
    'निजी प्रसंस्करण के लिए Journalit पर अपलोड किया गया',
  'quick-import.file.selected': 'चयनित फ़ाइल',
  'quick-import.file.processed': 'संसाधित और आपकी तिजोरी में लिखने के लिए तैयार',
  'quick-import.summary.title': 'इंपोर्ट के लिए तैयार',

  'quick-import.summary.to-import': 'इंपोर्ट के लिए',
  'quick-import.summary.duplicates': 'डुप्लिकेट',
  'quick-import.summary.failed': 'रिव्यू की आवश्यकता है',
  'quick-import.summary.failed-rows': 'पंक्तियाँ इंपोर्ट किया गया नहीं',
  'quick-import.summary.incomplete-rows': 'अधूरी पंक्तियाँ छोड़ दी गईं',
  'quick-import.complete.title': 'इंपोर्ट पूर्ण',
  'quick-import.complete.message':
    '{written} लिखा है, {duplicates} डुप्लिकेट है, {failed} को रिव्यू की आवश्यकता है।',
  'quick-import.action.open-full': 'पूरा Trade Import खोलें',
  'quick-import.action.review-in-trade-import': 'Trade Import में रिव्यू करें',
  'quick-import.action.setup-in-trade-import': 'Trade Import में सेट करें',
  'quick-import.action.replace-file': 'फ़ाइल बदलें',
  'quick-import.action.import-count.one': '{count} ट्रेड इंपोर्ट करें',
  'quick-import.action.import-count.few': '{count} ट्रेड्स इंपोर्ट करें',
  'quick-import.action.import-count.many': '{count} ट्रेड्स इंपोर्ट करें',
  'quick-import.action.import-count.other': '{count} ट्रेड्स इंपोर्ट करें',
  'quick-import.preview.more': '+ {count} अधिक संसाधित ट्रेड्स',
  'trade-import.notice.capabilities-failed':
    'Trade Import क्षमताओं को लोड करने में असमर्थ',
  'trade-import.notice.open-failed': 'Trade Import खोलने में असमर्थ',
  'trade-import.notice.template-exists':
    'इस नाम का एक Trade Import टेम्पलेट पहले से मौजूद है',
  'trade-import.notice.template-saved': 'Trade Import टेम्पलेट सहेजा गया',
  'trade-import.notice.analyse-failed': 'Trade Import विश्लेषण विफल रहा',
  'trade-import.notice.preview-failed': 'Trade Import प्रिव्यू विफल',
  'trade-import.notice.free-preview-rate-limited':
    'मुफ़्त प्रिव्यू की सीमा पूरी हो गई। PRO प्रारंभ करें या लगभग {minutes} मिनट में पुनः प्रयास करें।',
  'trade-import.notice.free-preview-storage-limit-reached':
    'मुफ़्त प्रिव्यू स्टोरेज {limit} ट्रेड्स तक रखा जा सकता है। आपके पास {storedItems} संग्रहीत है, और यह फ़ाइल {requestedItems} जोड़ देगी। पुराने प्रिव्यू के समाप्त होने या PRO प्रारंभ होने की प्रतीक्षा करें।',
  'trade-import.preview-error.guidance':
    'जांचें कि प्रत्येक आवश्यक फ़ील्ड मैप किया गया है, चयनित दिनांक प्रारूप आपकी फ़ाइल से मेल खाता है, और संख्यात्मक कॉलम में वैध ट्रेड मान शामिल हैं।',
  'trade-import.notice.complete':
    'Trade Import पूर्ण: {written} लिखा या अद्यतन, {duplicateCount} डुप्लिकेट, {failedCount} विफल',
  'trade-import.free-offer.first-import': 'आपका पहला इंपोर्ट निःशुल्क है',
  'trade-import.free-offer.no-card': 'कार्ड की ज़रूरत नहीं',

  'trade-import.step.select': 'अपलोड करें',
  'trade-import.step.privacy': 'गोपनीयता नोट',
  'trade-import.step.analyse': 'रिव्यू',
  'trade-import.step.preview': 'इंपोर्ट',
  'trade-import.label.template': 'स्थानीय मानचित्रण टेम्पलेट',
  'trade-import.label.template-actions': 'टेम्पलेट क्रियाएँ',
  'trade-import.template.none': 'कोई टेम्पलेट नहीं',
  'trade-import.label.account': 'अकाउंट',
  'trade-import.label.broker': 'एक्सपोर्ट स्रोत / प्लेटफ़ॉर्म',
  'trade-import.label.asset-type': 'एसेट टाइप',
  'trade-import.label.destination': 'इस रूप में इम्पोर्ट करें',
  'trade-import.destination.live': 'नियमित ट्रेड',
  'trade-import.destination.backtest': 'बैकटेस्ट ट्रेड',
  'trade-import.destination.backtest-hint':
    'बैकटेस्ट ट्रेड के रूप में सेव होते हैं, आपके लाइव ट्रेड से अलग।',
  'trade-import.label.export-format': 'एक्सपोर्ट प्रकार',
  'trade-import.format.tradingview.paper': 'पेपर ट्रेडिंग',
  'trade-import.format.tradingview.strategy': 'स्ट्रैटेजी टेस्टर',
  'trade-import.format.tradingview.paper-hint':
    'पेपर ट्रेडिंग पैनल का Order History एक्सपोर्ट।',
  'trade-import.format.tradingview.strategy-hint':
    'स्ट्रैटेजी टेस्टर का List of Trades एक्सपोर्ट।',
  'trade-import.label.symbol': 'सिंबल',
  'trade-import.symbol.hint':
    'इस एक्सपोर्ट में वह सिंबल नहीं है जिस पर टेस्ट किया गया था। इसे वैसे ही दर्ज करें जैसे TradingView दिखाता है, उदाहरण के लिए CME_MINI:ES1!।',
  'trade-import.asset.stock': 'स्टॉक',
  'trade-import.asset.options': 'ऑप्शंस',
  'trade-import.asset.futures': 'फ्यूचर्स',
  'trade-import.asset.forex': 'Forex',
  'trade-import.asset.crypto': 'क्रिप्टो',
  'trade-import.manual-mode.price-based': 'ऑर्डर या फ़िल (ट्रेड में जोड़े जाते हैं)',
  'trade-import.manual-mode.direct-pnl': 'हर पंक्ति में एक ट्रेड (P/L का उपयोग)',
  'trade-import.label.ai-mapping': 'एआई मैपिंग सुझावों का अनुरोध करें',
  'trade-import.privacy.copy':
    'चुनी गई फ़ाइल और आयात विकल्प Journalit पर अपलोड होते हैं। एन्क्रिप्टेड निदान रिकॉर्ड 1 दिन (मुफ़्त) या 14 दिन (Pro) के बाद और पूर्वावलोकन 7 दिनों के बाद समाप्त होते हैं। वैकल्पिक AI मैपिंग हेडर और नमूना पंक्तियाँ AI मॉडल को भेजती है। Trade Import अलग क्लाइंट टेलीमेट्री या पृष्ठभूमि त्रुटि रिपोर्ट नहीं भेजता। निर्यात में खाता पहचानकर्ता, ट्रेड इतिहास, नोट्स, कीमतें, मात्राएँ, शुल्क, शेष राशि और लाभ/हानि हो सकते हैं। अनुरोध कस्टम फ़ील्ड की परिभाषाएँ और सहेजे गए विकल्प भी भेजते हैं; पूर्वावलोकन में लक्ष्य खाते का नाम होता है। AI प्रसंस्करण से बचने के लिए AI मैपिंग बंद करें।',

  'trade-import.action.analyse': 'फ़ाइल का विश्लेषण करें',
  'trade-import.action.choose-file': 'अपलोड करने या खींचने और छोड़ने के लिए क्लिक करें',
  'trade-import.hyperliquid.export-guidance':
    'Hyperliquid में Trade History → Export as CSV चुनें, Export More नहीं (यह अलग तृतीय-पक्ष रिपोर्ट है)। Funding History या Order History का उपयोग न करें।',
  'trade-import.hyperliquid.date-us': 'अमेरिकी: महीना/दिन/वर्ष - 24 घंटे का समय',
  'trade-import.hyperliquid.date-day-first':
    'दिन पहले: दिन/महीना/वर्ष, समय से पहले “ - ” के साथ या बिना',
  'trade-import.hyperliquid.date-german': 'जर्मन: दिन.महीना.वर्ष - 24 घंटे का समय',
  'trade-import.hyperliquid.invalid-time-zone':
    'इस डिवाइस का समय क्षेत्र पता नहीं चल सका। सिस्टम सेटिंग्स जाँचें।',
  'trade-import.hyperliquid.backend-update-required':
    'Hyperliquid पूर्वावलोकन के लिए सर्वर अपडेट ज़रूरी है। कृपया बाद में पुनः प्रयास करें।',
  'trade-import.action.drop-file': 'अपलोड करने के लिए फ़ाइल छोड़ें',
  'trade-import.analyse.detected':
    'आपकी {fileType} फ़ाइल पढ़ ली गई है। नीचे की पंक्तियाँ जाँचें, फिर हर कॉलम को किसी ट्रेड फ़ील्ड से मिलाएँ।',
  'trade-import.analyse.detected-native':
    'आपकी {fileType} फ़ाइल पढ़ ली गई है। नीचे की पंक्तियाँ जाँचें, फिर "प्रिव्यू जनरेट करें" चुनें।',
  'trade-import.table.screenshots': 'स्क्रीनशॉट',
  'trade-import.preview.screenshot-alt':
    'स्प्रेडशीट की पंक्ति {row} से {symbol} का स्क्रीनशॉट',
  'trade-import.preview.screenshots-more': '{count} और',
  'trade-import.preview.include-screenshots':
    'अपनी स्प्रेडशीट के स्क्रीनशॉट उनके ट्रेड में जोड़ें ({count})',
  'trade-import.completion.screenshots-added':
    'आपकी स्प्रेडशीट से जोड़े गए स्क्रीनशॉट: {count}',
  'trade-import.completion.screenshots-failed':
    'आपकी स्प्रेडशीट के स्क्रीनशॉट जो जोड़े नहीं जा सके: {count}',
  'trade-import.preview.import-anyway': 'फिर भी इम्पोर्ट करें',
  'trade-import.preview.import-anyway-aria':
    '{date} का {symbol} फिर भी इम्पोर्ट करें',
  'trade-import.preview.import-all-anyway':
    'सभी {count} संभावित डुप्लिकेट फिर भी इम्पोर्ट करें',
  'csv.mapper.missing-fields.pnl-or-prices':
    'या कीमतों से P/L निकालने के लिए एंट्री प्राइस, एग्ज़िट प्राइस और मात्रा मैप करें।',
  'trade-import.pnl-from-prices.title': 'P/L आपकी कीमतों से निकाला जाएगा',
  'trade-import.pnl-from-prices.body':
    'कोई P/L कॉलम नहीं है, इसलिए P/L एंट्री प्राइस, एग्ज़िट प्राइस और मात्रा से निकाला जाता है। यह सही एसेट प्रकार के साथ ही सही होता है, इसलिए चुनें कि ये ट्रेड क्या हैं।',
  'trade-import.pnl-from-prices.contract-size':
    'फ़ॉरेक्स और फ़्यूचर्स में P/L निकालने के लिए कॉन्ट्रैक्ट साइज़ कॉलम भी चाहिए। उसके बिना, अपना P/L कॉलम मैप करें।',
  'trade-import.diagnostic.choose-date-format': 'तारीख़ का फ़ॉर्मैट चुनें',
  'trade-import.date-question.ambiguous':
    'आपकी तारीख़ें {example} जैसी दिखती हैं। यह कौन-सी तारीख़ है?',
  'trade-import.date-question.mixed':
    'इस कॉलम की कुछ तारीख़ें अलग क्रम में हैं, जैसे {example}। आपकी ज़्यादातर तारीख़ें किस क्रम में हैं?',
  'trade-import.date-question.mixed-note':
    'दूसरे क्रम में लिखी पंक्तियाँ सूची में दिखेंगी ताकि आप उन्हें अपनी फ़ाइल में ठीक कर सकें।',
  'quick-import.message.date-order':
    'आपकी तारीख़ें दो तरह से पढ़ी जा सकती हैं। चुनने के लिए पूरा इम्पोर्ट खोलें।',
  'quick-import.message.symbol-required':
    'इस एक्सपोर्ट में इसका सिंबल नहीं है। उसे दर्ज करने के लिए पूरा इम्पोर्ट खोलें।',
  'csv.date-format.eu-dot': 'EU डॉट: 25.12.2024 (दिन.महीना.साल)',
  'csv.date-format.ymd-dot': 'पहले साल, डॉट के साथ: 2024.12.25',
  'trade-import.unmapped.title': 'इम्पोर्ट नहीं होंगे ({count})',
  'trade-import.unmapped.body':
    'ये कॉलम किसी Journalit फ़ील्ड से मेल नहीं खाते और छोड़ दिए जाएँगे। अगर कोई फ़ील्ड सही बैठता है, तो ऊपर कॉलम को उससे मैप करें।',
  'trade-import.unmapped.keep': 'कस्टम फ़ील्ड के रूप में रखें',
  'trade-import.unmapped.keep-aria': '{header} को कस्टम फ़ील्ड के रूप में रखें',
  'trade-import.custom-field.title': '“{header}” को कस्टम फ़ील्ड के रूप में रखें',
  'trade-import.custom-field.hint':
    'आपके ट्रेड में एक फ़ील्ड जोड़ता है और इसे इस कॉलम से भरता है। अगर Journalit का कोई फ़ील्ड पहले से सही बैठता है, तो कॉलम को उसी से मैप करें।',
  'trade-import.custom-field.name': 'फ़ील्ड का नाम',
  'trade-import.custom-field.type': 'फ़ील्ड का प्रकार',
  'trade-import.custom-field.type.text': 'टेक्स्ट',
  'trade-import.custom-field.type.number': 'संख्या',
  'trade-import.custom-field.type.dropdown': 'विकल्प सूची',
  'trade-import.custom-field.create': 'फ़ील्ड बनाएँ',
  'trade-import.custom-field.error.reserved':
    'यह नाम एक बिल्ट-इन ट्रेड फ़ील्ड द्वारा उपयोग किया जाता है। कोई दूसरा नाम चुनें।',
  'trade-import.table.open-closed': 'खुला/बंद',
  'trade-import.status.open': 'खुला',
  'trade-import.status.partially-closed': 'आंशिक रूप से बंद',
  'trade-import.status.closed': 'बंद',
  'trade-import.status.cancelled': 'रद्द',
  'trade-import.diagnostic.column': 'कॉलम: {columns}',
  'trade-import.diagnostic.unmap-column': 'यह कॉलम इम्पोर्ट न करें',
  'trade-import.diagnostic.edit-mapping': 'मैपिंग बदलें',
  'trade-import.label.sheet': 'चादर',
  'trade-import.label.header-row': 'शीर्ष लेख पंक्ति',
  'trade-import.placeholder.auto': 'ऑटो',
  'trade-import.label.date-format': 'तारिख का प्रारूप',

  'trade-import.label.save-template': 'मैपिंग टेम्पलेट सहेजें',
  'trade-import.placeholder.template-name': 'टेम्पलेट नाम',
  'trade-import.action.save-template': 'टेम्पलेट सहेजें',
  'trade-import.action.preview': 'प्रिव्यू जनरेट करें',

  'trade-import.preview.found.one': 'हमें {count} ट्रेड मिला',
  'trade-import.preview.found.few': 'हमें {count} ट्रेड्स मिला',
  'trade-import.preview.found.many': 'हमें {count} ट्रेड्स मिला',
  'trade-import.preview.found.other': 'हमें {count} ट्रेड्स मिला',
  'trade-import.preview.date-range': '{start}–{end}',
  'trade-import.preview.metric.symbols': 'प्रतीक',
  'trade-import.preview.metric.ready': 'इंपोर्ट के लिए तैयार',
  'trade-import.preview.metric.duplicates': 'संभावित डुप्लिकेट',
  'trade-import.preview.metric.attention': 'ध्यान देने की जरूरत',
  'trade-import.preview.partial.message':
    'ट्रेड्स तैयार: {count}। पंक्तियाँ इंपोर्ट किया गया नहीं: {failed}। अधूरी पंक्तियाँ छोड़ दी गईं: {incomplete}.',
  'trade-import.preview.partial.guidance':
    'केवल नीचे दिखाया गया वैध ट्रेड्स इंपोर्ट किया गया होगा।',
  'trade-import.preview.failed.message':
    'इस फ़ाइल से कोई ट्रेड्स तैयार नहीं किया जा सका.',
  'trade-import.preview.failed.guidance':
    'कॉलम मैपिंग, दिनांक फ़ॉर्मैट, चयनित शीट और हेडर पंक्ति रिव्यू करें, और नीचे कोई अमान्य मान भी देखें।',
  'trade-import.preview.tradovate-performance.title': 'गलत Tradovate रिपोर्ट',
  'trade-import.preview.tradovate-performance.message':
    'यह Tradovate Performance एक्सपोर्ट जैसा दिखता है। Journalit आपके एक्जीक्यूशन को सटीक रूप से फिर से बनाने के लिए Orders रिपोर्ट इंपोर्ट करता है। Tradovate में Reports > Orders पर जाएँ और CSV डाउनलोड करें।',
  'trade-import.preview.tradovate-performance.guide':
    'Tradovate एक्सपोर्ट गाइड देखें',
  'trade-import.preview.ninjatrader-fills.title': 'गलत NinjaTrader एक्सपोर्ट',
  'trade-import.preview.ninjatrader-fills.message':
    'यह NinjaTrader का Fills एक्सपोर्ट लगता है। इसके बजाय Orders टैब एक्सपोर्ट करें, या यदि आपका खाता Tradovate से जुड़ा है तो Tradovate सिंक कनेक्ट करें।',
  'trade-import.preview.ninjatrader-fills.guide': 'NinjaTrader एक्सपोर्ट गाइड देखें',
  'trade-import.preview.metatrader-statement.title': 'असमर्थित MetaTrader स्टेटमेंट',
  'trade-import.preview.metatrader-statement.message':
    'डेस्कटॉप पर Account History (MT4) या Toolbox > History (MT5) में सूची पर राइट-क्लिक करें। Save as Report (MT4) या Report (MT5) चुनें। मूल .html या .htm फ़ाइल (या MT5 के लिए .xlsx) को बिना संपादित किए या उसका फ़ॉर्मैट बदले अपलोड करें। अगर फ़ाइल स्वीकार नहीं होती है, तो MetaTrader की भाषा अंग्रेज़ी पर सेट करें और रिपोर्ट फिर से एक्सपोर्ट करें।',
  'trade-import.preview.metatrader-statement.guide':
    'MetaTrader एक्सपोर्ट गाइड देखें',
  'trade-import.preview.tradingview-export.title': 'गलत TradingView एक्सपोर्ट',
  'trade-import.preview.tradingview-export.message':
    'Journalit को TradingView Paper Trading की Order History / History CSV चाहिए। Account History, चार्ट डेटा, स्ट्रैटेजी एक्सपोर्ट या अन्य TradingView CSV फ़ाइलों का उपयोग न करें।',
  'trade-import.preview.tradingview-export.guide':
    'TradingView एक्सपोर्ट गाइड देखें',
  'trade-import.preview.tradingview-open-orders.title':
    'गलत TradingView एक्सपोर्ट: Orders',
  'trade-import.preview.tradingview-open-orders.message':
    'यह TradingView का Orders एक्सपोर्ट है। इसमें केवल वे वर्किंग ऑर्डर हैं जो फ़िल नहीं हुए, इसलिए इसमें इम्पोर्ट करने के लिए कोई ट्रेड नहीं है। Paper Trading पैनल में Export data... खोलें, Order History चुनें और वह फ़ाइल अपलोड करें।',
  'trade-import.preview.tradingview-balance-history.title':
    'गलत TradingView एक्सपोर्ट: Balance History',
  'trade-import.preview.tradingview-balance-history.message':
    'यह TradingView का Balance History एक्सपोर्ट है। इसमें बैलेंस में बदलाव हैं, ऑर्डर नहीं, इसलिए Journalit इससे आपके ट्रेड नहीं बना सकता। Paper Trading पैनल में Export data... खोलें, Order History चुनें और वह फ़ाइल अपलोड करें।',
  'trade-import.source-recovery.title': 'यह फ़ाइल {source} एक्सपोर्ट जैसी दिखती है',
  'trade-import.source-recovery.message':
    'Journalit इस फ़ाइल को {selected} के बजाय सीधे {source} से इम्पोर्ट कर सकता है।',
  'trade-import.source-recovery.continue': '{selected} के साथ जारी रखें',
  'trade-import.source-recovery.switch': '{source} पर स्विच करें',
  'trade-import.source-recovery.guide': '{source} एक्सपोर्ट गाइड देखें',
  'trade-import.source-recovery.metatrader.message':
    'Journalit इस MetaTrader स्टेटमेंट को सीधे इम्पोर्ट कर सकता है, इसलिए कॉलम मैपिंग की ज़रूरत नहीं है।',
  'trade-import.source-recovery.deepcharts.rithmic-message':
    'यह फ़ाइल DeepCharts से आई है, भले ही खाता Rithmic के ज़रिए निष्पादित होता हो। DeepCharts का उपयोग करें ताकि Trade List से लॉन्ग और शॉर्ट ट्रेड सही ढंग से पढ़े जाएँ।',
  'trade-import.source-recovery.deepcharts.manual-message':
    'DeepCharts इम्पोर्टर का उपयोग करें। यह Trade List की साइन वाली Quantity या Direction कॉलम से लॉन्ग और शॉर्ट पढ़ता है, इसलिए मैनुअल मैपिंग की ज़रूरत नहीं है।',
  'trade-import.source-recovery.motivewave.title':
    'यह फ़ाइल MotiveWave निष्पादन एक्सपोर्ट जैसी दिखती है',
  'trade-import.source-recovery.motivewave.message':
    'MotiveWave का उपयोग करें ताकि Journalit निष्पादन पंक्तियों को सही तरीके से पूर्ण ट्रेड में जोड़ सके।',
  'quick-import.message.source-mismatch':
    'Journalit ने एक अलग एक्सपोर्ट स्रोत पहचाना है। फ़ाइल दोबारा अपलोड किए बिना स्रोत बदलने के लिए Trade Import में इसकी समीक्षा करें।',
  'trade-import.preview.no-eligible':
    'फ़ाइल सफलतापूर्वक पार्स हो गई, लेकिन कोई भी नया या अद्यतन ट्रेड्स इंपोर्ट के लिए पात्र नहीं है। रिव्यू डुप्लिकेट और वर्गीकरण विवरण नीचे।',
  'trade-import.pro-gate.title.one': '{count} ट्रेड आयात के लिए तैयार है',
  'trade-import.pro-gate.title.few': '{count} ट्रेड आयात के लिए तैयार हैं',
  'trade-import.pro-gate.title.many': '{count} ट्रेड आयात के लिए तैयार हैं',
  'trade-import.pro-gate.title.other': '{count} ट्रेड आयात के लिए तैयार हैं',
  'trade-import.pro-gate.subtitle':
    'उन्हें अपने वॉल्ट में ट्रेड नोट्स के रूप में लिखने के लिए PRO सक्रिय करें।',
  'trade-import.pro-gate.cta': 'PRO सक्रिय करें',
  'trade-import.trial-gate.title.one':
    'इस ट्रेड को 14 दिन के मुफ़्त ट्रायल के साथ इम्पोर्ट करें',
  'trade-import.trial-gate.title.few':
    'इन {count} ट्रेड को 14 दिन के मुफ़्त ट्रायल के साथ इम्पोर्ट करें',
  'trade-import.trial-gate.title.many':
    'इन {count} ट्रेड को 14 दिन के मुफ़्त ट्रायल के साथ इम्पोर्ट करें',
  'trade-import.trial-gate.title.other':
    'इन {count} ट्रेड को 14 दिन के मुफ़्त ट्रायल के साथ इम्पोर्ट करें',
  'trade-import.trial-gate.cta': '14 दिन का मुफ़्त ट्रायल शुरू करें',
  'trade-import.preview.diagnostics': 'रिव्यू विवरण',
  'trade-import.preview.affected-rows': 'प्रभावित पंक्तियाँ: {count}',
  'trade-import.table.status': 'स्टेटस',
  'trade-import.table.symbol': 'सिंबल',
  'trade-import.table.direction': 'दिशा',
  'trade-import.table.entry-time': 'एंट्री समय',
  'trade-import.table.date': 'तारीख',
  'trade-import.table.quantity': 'क्वांटिटी',
  'trade-import.table.result': 'परिणाम',
  'trade-import.table.message': 'संदेश',
  'trade-import.status.new': 'नया',
  'trade-import.status.already-imported': 'पहले से इम्पोर्ट किया गया',
  'trade-import.status.other-account': 'दूसरे अकाउंट में',
  'trade-import.status.other-account.detail':
    '{account} में पहले से इम्पोर्ट किया गया',
  'trade-import.status.split-across-trades.detail':
    'इसके फ़िल पहले से आपके जर्नल में हैं, कई ट्रेड में बँटे हुए। बाकी फ़िल जोड़ने के लिए, पहले जैसी ही तारीख सीमाएँ इम्पोर्ट करें।',
  'trade-import.status.updates-existing': 'मौजूदा ट्रेड अपडेट करता है',
  'trade-import.status.possible-duplicate': 'संभावित डुप्लिकेट',
  'trade-import.status.needs-review': 'समीक्षा ज़रूरी',
  'trade-import.status.duplicate-in-file': 'फ़ाइल में डुप्लिकेट',
  'trade-import.status.invalid': 'अमान्य ट्रेड',
  'trade-import.status.no-open-trade': 'बंद करने के लिए कोई ओपन ट्रेड नहीं',
  'trade-import.status.multiple-open-trades': 'कई ओपन ट्रेड मेल खाते हैं',
  'trade-import.status.quantity-mismatch': 'मात्रा मेल नहीं खाती',
  'trade-import.commit-failure.update-target-changed':
    'यह पंक्ति जिस ट्रेड को अपडेट करती है, वह प्रीव्यू के बाद बदला या हटाया गया। फ़ाइल फिर से इम्पोर्ट करें।',
  'trade-import.commit-failure.tradovate-overlap':
    'Tradovate से पहले से सिंक हुए एक ट्रेड से ओवरलैप करती है, जिससे इसका मिलान नहीं हो सका।',
  'trade-import.server-deletion.deleted':
    'Journalit सर्वर से डिलीट किए गए ट्रेड: {count}',
  'trade-import.server-deletion.kept':
    'रखे गए ट्रेड, क्योंकि किसी दूसरे इम्पोर्ट में भी ये हैं: {count}',
  'trade-import.server-deletion.blocked-broker-connected':
    'यह अकाउंट ब्रोकर कनेक्शन से सिंक होता है। इसका डेटा डिलीट करने के लिए ब्रोकर डिस्कनेक्ट करें।',
  'trade-import.server-deletion.blocked-broker-history':
    'इस अकाउंट में ब्रोकर सिंक हिस्ट्री है और इसे यहां डिलीट नहीं किया जा सकता। इसके बजाय अलग-अलग इम्पोर्ट डिलीट करें।',
  'trade-import.server-deletion.failed': 'Journalit सर्वर से डिलीट नहीं हो सका।',
  'trade-import.server-deletion.notice':
    'सर्वर पर डिलीट होने के बाद ट्रैश में भेजे गए ट्रेड नोट्स: {count}',
  'trade-import.server-deletion.account.title': 'सर्वर अकाउंट डिलीट करें?',
  'trade-import.server-deletion.account.message':
    'यह "{account}" और उसके इंपोर्ट किए गए ट्रेड (सर्वर पर {count}) Journalit सर्वर से स्थायी रूप से हटा देता है और उनके नोट्स हर सिंक किए गए वॉल्ट में ट्रैश में भेज देता है। बाद में आप फ़ाइलें फिर से इंपोर्ट कर सकते हैं।',
  'trade-import.server-deletion.account.confirm': 'सर्वर से डिलीट करें',
  'trade-import.server-deletion.account.button': 'सर्वर से डिलीट करें',
  'trade-import.history.title': 'इम्पोर्ट हिस्ट्री',
  'trade-import.completion.wrong-account': 'गलत अकाउंट में इम्पोर्ट हो गया?',
  'trade-import.completion.undo-import': 'यह इम्पोर्ट पूर्ववत करें',
  'trade-import.action.manage-imports': 'पिछले इम्पोर्ट मैनेज करें',
  'trade-import.history.loading': 'इम्पोर्ट हिस्ट्री लोड हो रही है…',
  'trade-import.history.load-failed': 'इम्पोर्ट हिस्ट्री लोड नहीं हो सकी।',
  'trade-import.history.empty': 'अभी कोई इम्पोर्ट नहीं।',
  'trade-import.history.trades-on-server': '{count} सर्वर पर',
  'trade-import.history.delete.title': 'यह इम्पोर्ट डिलीट करें?',
  'trade-import.history.delete.message':
    'यह इस इंपोर्ट द्वारा "{account}" में जोड़े गए ट्रेड (सर्वर पर {count}) Journalit सर्वर से स्थायी रूप से हटा देता है और उनके नोट्स हर सिंक किए गए वॉल्ट में ट्रैश में भेज देता है। जो ट्रेड किसी अन्य इंपोर्ट में भी हैं, वे बने रहते हैं। बाद में आप फ़ाइल फिर से इंपोर्ट कर सकते हैं।',
  'trade-import.history.delete.updates-kept':
    'पहले इंपोर्ट किए गए ट्रेड में इसके किए बदलाव, जैसे उन्हें बंद करना, बने रहेंगे।',
  'trade-import.history.delete.message-updates-only':
    'इस इंपोर्ट ने केवल पहले इंपोर्ट किए गए ट्रेड बदले, जैसे उन्हें बंद करना। इसे डिलीट करने से यह इंपोर्ट इतिहास से हट जाता है; वे बदलाव बने रहेंगे।',
  'trade-import.history.delete.message-none-deleted':
    'कोई ट्रेड नहीं हटाया जाएगा: इस इम्पोर्ट का हर ट्रेड किसी दूसरे इम्पोर्ट में भी है। इसे हटाने से यह केवल इम्पोर्ट इतिहास से हटता है।',
  'trade-import.history.delete.confirm': 'इम्पोर्ट डिलीट करें',
  'trade-import.history.load-more': 'और लोड करें',
  'account.edit.modal.delete.delete-server-trades':
    'इसके इंपोर्ट किए गए ट्रेड भी Journalit सर्वर से हटाएँ (सर्वर पर {count})। उनके नोट्स हर सिंक किए गए वॉल्ट में ट्रैश में चले जाएँगे, भले ही आप उन्हें यहाँ रखें।',
  'trade-import.preview.other-account.message':
    'पहले से {account} में ({count}), इसलिए छोड़ दिए जाएंगे।',
  'trade-import.preview.other-account.import-instead':
    'इसके बजाय {account} में इम्पोर्ट करें',
  'trade-import.preview.other-account.undo-earlier': 'पिछला इम्पोर्ट पूर्ववत करें',
  'trade-import.action.confirm': 'इंपोर्ट की पुष्टि करें',
  'trade-import.action.activate-pro.one':
    'PRO को इंपोर्ट {count} ट्रेड पर सक्रिय करें',
  'trade-import.action.activate-pro.few':
    'PRO को इंपोर्ट {count} ट्रेड्स पर सक्रिय करें',
  'trade-import.action.activate-pro.many':
    'PRO को इंपोर्ट {count} ट्रेड्स पर सक्रिय करें',
  'trade-import.action.activate-pro.other':
    'PRO को इंपोर्ट {count} ट्रेड्स पर सक्रिय करें',
  'trade-import.action.importing-count.one': '{count} ट्रेड इम्पोर्ट हो रहे हैं…',
  'trade-import.action.importing-count.few': '{count} ट्रेड इम्पोर्ट हो रहे हैं…',
  'trade-import.action.importing-count.many': '{count} ट्रेड इम्पोर्ट हो रहे हैं…',
  'trade-import.action.importing-count.other': '{count} ट्रेड इम्पोर्ट हो रहे हैं…',
  'trade-import.action.sign-in-to-import.one':
    '{count} ट्रेड इम्पोर्ट करने के लिए साइन इन करें',
  'trade-import.action.sign-in-to-import.few':
    '{count} ट्रेड इम्पोर्ट करने के लिए साइन इन करें',
  'trade-import.action.sign-in-to-import.many':
    '{count} ट्रेड इम्पोर्ट करने के लिए साइन इन करें',
  'trade-import.action.sign-in-to-import.other':
    '{count} ट्रेड इम्पोर्ट करने के लिए साइन इन करें',
  'trade-import.notice.signed-out-rate-limited':
    'इस घंटे की प्रीव्यू सीमा पूरी हो गई। इम्पोर्ट जारी रखने के लिए साइन इन करें।',
  'trade-import.notice.signed-out-file-too-large':
    '{size} MB से बड़ी फ़ाइलों के लिए खाता चाहिए। इस फ़ाइल का प्रीव्यू देखने के लिए साइन इन करें।',
  'trade-import.action.cancel-preview': 'प्रिव्यू रद्द करें',
  'trade-import.broker.manual': 'मैनुअल मैपिंग',
  'trade-import.source.title': 'ये ट्रेड कहाँ से हैं?',
  'trade-import.source.subtitle':
    'वह प्लेटफ़ॉर्म चुनें जिससे आपने एक्सपोर्ट किया है। Journalit उसका फ़ाइल फ़ॉर्मेट सीधे पढ़ता है, कॉलम मैपिंग की ज़रूरत नहीं।',
  'trade-import.source.search': 'ब्रोकर और प्लेटफ़ॉर्म खोजें',
  'trade-import.source.sync-available': 'स्वचालित Trade Sync भी समर्थित है',
  'trade-import.source.manual.tile': 'अपनी स्प्रेडशीट / अन्य फ़ाइल',
  'trade-import.source.manual.title': 'अपनी स्प्रेडशीट या अन्य फ़ाइल',
  'trade-import.source.manual.hint':
    'आप अपनी फ़ाइल के कॉलम को Journalit फ़ील्ड से मिलाएँगे।',
  'trade-import.source.native.hint':
    'फ़ाइल फ़ॉर्मेट अपने आप पढ़ा जाता है, मैपिंग की ज़रूरत नहीं।',
  'trade-import.source.guide': 'एक्सपोर्ट कैसे करें',
  'trade-import.source.change': 'बदलें',
  'trade-import.recovery.wrong-source.title': 'यह {source} फ़ाइल नहीं लगती',
  'trade-import.recovery.wrong-source.suggested-message':
    'यह {source} एक्सपोर्ट लगता है।',
  'trade-import.recovery.wrong-source.suggested-action':
    '{source} के रूप में इम्पोर्ट करें',
  'trade-import.recovery.wrong-source.manual-message':
    'इसे अपनी स्प्रेडशीट के रूप में इम्पोर्ट करके कॉलम मैप करें।',
  'trade-import.recovery.wrong-source.manual-action':
    'अपनी स्प्रेडशीट के रूप में इम्पोर्ट करें',
  'trade-import.recovery.rithmic-order-history.title': 'असमर्थित Rithmic प्रारूप',
  'trade-import.recovery.rithmic-order-history.message':
    'Rithmic ऑर्डर इतिहास का निर्यात अपलोड करें या वह प्लेटफ़ॉर्म चुनें जिसने यह फ़ाइल बनाई है।',
  'trade-import.recovery.no-trade-rows.title':
    'इस फ़ाइल में आयात करने के लिए कोई ट्रेड नहीं है',
  'trade-import.recovery.no-trade-rows.message':
    'इसे नए निर्यात में ठीक करें, फिर नई फ़ाइल चुनें।',
  'trade-import.action.choose-another-file': 'दूसरी फ़ाइल चुनें',
  'trade-import.source.change-action': 'स्रोत बदलें',
  'trade-import.sync-suggestion.full.title': '{broker} अपने आप सिंक हो सकता है',
  'trade-import.sync-suggestion.full.body':
    'Trade Sync नए ट्रेड खुद ले आता है, कोई एक्सपोर्ट नहीं चाहिए। आप फिर भी नीचे फ़ाइल इम्पोर्ट कर सकते हैं।',
  'trade-import.sync-suggestion.partial.title':
    '{provider} इस्तेमाल करते हैं? इसके बजाय सिंक करें',
  'trade-import.sync-suggestion.partial.body':
    'Trade Sync {provider} ट्रेड अपने आप ले आता है। अन्य स्टेटमेंट नीचे इम्पोर्ट होते रहेंगे।',
  'trade-import.sync-suggestion.action': 'Trade Sync सेट करें',
  'trade-import.sync-suggestion.sync-only.title':
    '{broker} Trade Sync से जुड़ता है',
  'trade-import.sync-suggestion.sync-only.body':
    'एक्सपोर्ट की ज़रूरत नहीं: Trade Sync आपके {broker} ट्रेड अपने आप ले आता है। फिर भी {broker} फ़ाइल है? सूची में नहीं / कस्टम फ़ाइल चुनें।',
  'trade-import.sync-suggestion.action.open': 'Trade Sync खोलें',

  'home.quick-links.quick-import': 'क्विक इंपोर्ट',
  'home.quick-links.setups': 'सेटअप्स',
  'command.open-setups': 'सेटअप्स खोलें',
  'setups.view.loading': 'सेटअप्स लोड हो रहा है…',
  'setups.view.error.title': 'सेटअप्स लोड नहीं हो सका',
  'setups.view.error.load-failed': 'सेटअप डेटा लोड करने में विफल.',
  'setups.view.action.retry': 'पुन: प्रयास करें',

  'setups.view.action.create': 'सेटअप बनाएं',
  'setups.view.action.new': 'नया सेटअप',
  'setups.create.title': 'सेटअप बनाएं',
  'setups.create.field.name': 'सेटअप नाम',
  'setups.create.placeholder.name': 'Opening Drive',
  'setups.create.field.status': 'स्टेटस',
  'setups.create.field.direction': 'दिशा',
  'setups.create.field.color': 'रंग',
  'setups.create.field.color-description': 'इस सेटअप को पहचानने के लिए एक रंग चुनें।',
  'setups.create.field.tags': 'टैग्स',
  'setups.create.placeholder.tags': 'गति, ब्रेकआउट, सुबह',
  'setups.create.profile.heading': 'पसंदीदा फ़ील्ड',
  'setups.create.profile.optional-label': '(वैकल्पिक)',
  'setups.create.field.sessions': 'सत्र',
  'setups.create.field.preferred-sessions-tooltip':
    'इन सत्रों को सेटिंग्स → जर्नल → सत्र मोड में प्रबंधित करें।',
  'setups.create.placeholder.preferred-sessions': 'लंदन, न्यूयॉर्क',
  'setups.create.field.timeframes': 'समय-सीमा',
  'setups.create.placeholder.preferred-timeframes': '5 मी, 15 मी, 1 घंटा',
  'setups.create.field.tickers': 'सिंबल्स',
  'setups.create.placeholder.preferred-tickers': 'ईएस, एनक्यू, EURUSD',
  'setups.create.direction.any': 'निर्दिष्ट नहीं है',
  'setups.create.direction.long': 'लॉन्ग',
  'setups.create.direction.short': 'शॉर्ट',
  'setups.create.direction.both': 'दोनों',
  'setups.create.field.linked-notes': 'लिंक्ड नोट्स',
  'setups.create.field.linked-notes-desc':
    'मौजूदा नोट्स संलग्न करें जो इस सेटअप के लिए प्लेबुक का दस्तावेजीकरण करते हैं।',
  'setups.create.linked-notes.empty': 'अभी तक कोई नोट लिंक नहीं हुआ है.',
  'setups.create.linked-notes.add': '+ लिंक नोट',
  'setups.create.linked-notes.remove': 'लिंक किया गया नोट हटाएँ',
  'setups.create.linked-notes.picker-title': 'एक प्लेबुक नोट चुनें',
  'setups.create.linked-notes.search': 'नोट्स खोजें...',
  'setups.create.linked-notes.no-notes': 'कोई मार्कडाउन नोट नहीं मिला.',
  'setups.create.button.creating': 'बनाया जा रहा है...',
  'setups.create.button.create': 'सेटअप बनाएं',
  'setups.create.success': 'सेटअप "{name}" सफलतापूर्वक बनाया गया',
  'setups.create.error.name-required': 'सेटअप नाम आवश्यक है',
  'setups.create.error.tag-save-failed':
    'टैग को आपकी वैश्विक टैग सूची में सहेजा नहीं जा सका.',
  'setups.create.error.failed': 'सेटअप बनाने में विफल',
  'setups.edit.title': 'सेटअप संपादित करें',
  'setups.edit.button.saving': 'सहेजा जा रहा है...',
  'setups.edit.button.save': 'सेटअप सहेजें',
  'setups.edit.button.rename-and-update': 'ट्रेड्स का नाम बदलें और अद्यतन करें',
  'setups.edit.rename-warning.title': 'सेटअप का नाम बदलें और ट्रेड्स को अपडेट करें',
  'setups.edit.rename-warning.message':
    '{oldName} का नाम बदलकर {newName} करने से ट्रेड नोट अपडेट हो जाएंगे जो पुराने सेटअप नाम का उपयोग करते हैं।',
  'setups.edit.delete.button': 'सेटअप हटाएं',
  'setups.edit.delete.title': 'सेटअप हटाएं',
  'setups.edit.delete.confirm': 'हटाने की पुष्टि करें',
  'setups.edit.delete.warning':
    '"{name}" को हटाने से सेटअप स्थायी रूप से हट जाता है और इसे लिंक किए गए ट्रेड्स से साफ़ कर दिया जाता है। इसे असंपादित नहीं किया जा सकता है।',
  'setups.edit.delete.success': 'हटाया गया सेटअप "{name}"',
  'setups.edit.delete.error': 'सेटअप को हटाने में विफल',
  'setups.edit.success': 'सेटअप "{name}" सफलतापूर्वक अपडेट किया गया',
  'setups.edit.error.failed': 'सेटअप को अपडेट करने में विफल',
  'setups.view.tabs.aria': 'सेटअप दृश्य टैब',
  'setups.view.tab.overview': 'ओवरव्यू',
  'setups.view.tab.compare': 'तुलना करें',
  'setups.view.card.select-for-compare': 'तुलना के लिए सेटअप चुनें',

  'setups.view.compare.title': 'सेटअप्स की तुलना करें',

  'setups.view.compare.empty': 'तुलना करने के लिए दो सेटअप चुनें।',
  'setups.view.compare.empty-submessage':
    'साइड-बाय-साइड रिपोर्ट बनाने के लिए अवलोकन से दो सेटअप कार्ड चुनें।',
  'setups.view.compare.metrics-title': 'तुलना मेट्रिक्स',
  'setups.view.compare.metric': 'मीट्रिक',
  'setups.view.compare.edge-column': 'एज',
  'setups.view.compare.edge-label': 'विजेता',

  'setups.view.compare.no-clear-edge': 'कोई स्पष्ट एज नहीं',
  'setups.view.compare.expectancy-edge': 'एक्सपेक्टेंसी एज',
  'setups.view.compare.confidence': 'आत्मविश्वास',
  'setups.view.compare.sample': 'नमूना',
  'setups.view.compare.confidence.high': 'उच्च',
  'setups.view.compare.confidence.moderate': 'मध्यम',
  'setups.view.compare.confidence.low': 'कम',
  'setups.view.compare.edge-strength.strong': 'मजबूत एज',
  'setups.view.compare.edge-strength.clear': 'स्पष्ट एज',
  'setups.view.compare.edge-strength.slight': 'हल्का एज',
  'setups.view.compare.edge-reasons-privacy':
    'गोपनीयता मोड चालू होने पर एज का विवरण छिपा रहता है।',
  'setups.view.compare.reason.higher.net-pnl': 'उच्चतर नेट P&L',
  'setups.view.compare.reason.lower.net-pnl': 'निचला नेट P&L',
  'setups.view.compare.reason.similar.net-pnl': 'समान नेट P&L',
  'setups.view.compare.reason.higher.total-r': 'उच्चतर कुल आर',
  'setups.view.compare.reason.lower.total-r': 'निचला कुल आर',
  'setups.view.compare.reason.similar.total-r': 'समान कुल आर',
  'setups.view.compare.reason.higher.win-rate': 'उच्चतर विन रेट',
  'setups.view.compare.reason.lower.win-rate': 'निचला विन रेट',
  'setups.view.compare.reason.similar.win-rate': 'समान विन रेट',
  'setups.view.compare.reason.higher.expectancy': 'उच्चतर एक्सपेक्टेंसी',
  'setups.view.compare.reason.lower.expectancy': 'निचला एक्सपेक्टेंसी',
  'setups.view.compare.reason.similar.expectancy': 'समान एक्सपेक्टेंसी',
  'setups.view.compare.reason.higher.profit-factor': 'उच्चतर प्रॉफिट फैक्टर',
  'setups.view.compare.reason.lower.profit-factor': 'निचला प्रॉफिट फैक्टर',
  'setups.view.compare.reason.similar.profit-factor': 'समान प्रॉफिट फैक्टर',

  'setups.view.compare.cumulative-title': 'संचयी प्रदर्शन',
  'setups.view.compare.cumulative-privacy':
    'गोपनीयता मोड चालू होने पर संचयी प्रदर्शन छिपा हुआ है।',
  'setups.view.compare.cumulative-empty':
    'चयनित सेटअप्स के लिए कोई संचयी ट्रेड डेटा नहीं।',

  'setups.view.trade.unknown-instrument': 'अज्ञात यंत्र',

  'setups.guide.create-new-setup.title': 'नए सेटअप बनाएं',
  'setups.guide.create-new-setup.description':
    'जब आप कोई अन्य प्लेबुक जोड़ना चाहें तो नई सेटअप का उपयोग करें। मोडल आपको इसके विवरण, टैग, लिंक किए गए नोट्स और नियमों के बारे में बताता है।',
  'setups.guide.detail-intro.title': 'यह सेटअप पेज है',
  'setups.guide.detail-intro.description':
    'यह सेटअप पृष्ठ अपने प्रदर्शन चार्ट, संदर्भ पैनल, संदर्भ सामग्री, कार्यों और निष्पादन नियमों के साथ एक टैग की गई प्लेबुक को फोकस में लाता है।',
  'setups.guide.detail-actions.title': 'सेटअप क्रियाएँ',
  'setups.guide.detail-actions.description':
    'संबंधित ट्रेड्स को खोलने या इसके विवरण, लिंक किए गए नोट्स, स्क्रीनशॉट और प्लेबुक नियमों सहित सेटअप को संपादित करने के लिए इन बटनों का उपयोग करें।',
  'setups.guide.empty.create-setup.title': 'नए सेटअप से शुरुआत करें',
  'setups.guide.empty.create-setup.description':
    'पहले एक सेटअप बनाएं। अस्तित्व में आने के बाद, यह मार्गदर्शिका सामान्य सेटअप वॉकथ्रू के साथ जारी रहेगी।',

  'setups.guide.switcher.title': 'सेटअप्स और गलतियाँ',
  'setups.guide.switcher.description':
    'यहाँ सेटअप्स और गलतियों के बीच बदलें। गलतियाँ दिखाती हैं कि कौन सी आदतें आपको पैसे गँवाती हैं।',
  'setups.guide.whats-new.mistakes.switcher.title': 'नया: गलतियाँ',
  'setups.guide.whats-new.mistakes.switcher.description':
    'सेटअप्स और गलतियों के बीच जाने के लिए इस स्विच का उपयोग करें। गलतियों का अब अपना पेज है।',
  'setups.guide.whats-new.mistakes.page.title': 'गलतियाँ क्या दिखाती हैं',
  'setups.guide.whats-new.mistakes.page.description':
    'गलतियाँ ट्रेड्स पर टैग की गई गलतियों को उनकी कीमत के हिसाब से क्रम में रखती हैं, और हर गलती का सुधार योजना वाला पेज होता है। आप इसे साइडबार से भी खोल सकते हैं।',
  'setups.guide.intro.title': 'सेटअप्स में आपका स्वागत है',
  'setups.guide.intro.description':
    'यह दृश्य आपकी सेटअप प्लेबुक, लिंक किए गए ट्रेड्स, नोट्स, स्क्रीनशॉट और नियमों को एक ही स्थान पर लाता है।',
  'setups.guide.view-tabs.title': 'सेटअप दृश्य स्विच करें',
  'setups.guide.view-tabs.description':
    'पर्याप्त सेटअप उपलब्ध होने पर अवलोकन, सेटअप जोड़े और तुलना प्रवाह के बीच जाने के लिए इन टैब का उपयोग करें।',
  'setups.guide.setup-cards.title': 'सेटअप कार्ड',
  'setups.guide.setup-cards.description':
    'कार्ड प्रत्येक सेटअप को प्रमुख मेट्रिक्स, स्थिति, टैग, अंतिम ट्रेड तिथि और एक छोटे प्रदर्शन रुझान के साथ सारांशित करते हैं।',
  'setups.guide.open-detail.title': 'एक सेटअप पृष्ठ खोलें',
  'setups.guide.open-detail.description':
    'तैयार होने पर किसी सेटअप कार्ड को खोलकर उसका पृष्ठ देखें। वहाँ एक छोटा गाइड आपका इंतज़ार करेगा।',
  'setups.guide.detail-performance.title': 'विस्तृत प्रदर्शन',
  'setups.guide.detail-performance.description':
    'प्रदर्शन टैब समय के साथ इस सेटअप के चार्ट और प्रमुख मेट्रिक्स को दिखाता है, जिसमें P&L, विन रेट, एक्सपेक्टेंसी और ड्रॉडाउन शामिल हैं।',
  'setups.guide.detail-context.title': 'सेटअप प्रसंग',
  'setups.guide.detail-context.description':
    'यह पैनल सेटअप स्वास्थ्य, ध्यान आइटम, लिंक किए गए नोट्स और स्क्रीनशॉट को हाथ में रखता है।',
  'setups.guide.detail-playbook.title': 'प्लेबुक नोट्स',
  'setups.guide.detail-playbook.description':
    'प्लेबुक क्षेत्र इस सेटअप के लिए लिंक किए गए नोट का पूर्वावलोकन करता है। यह मार्कडाउन, इमेज, एक्सकैलिड्रा, या कोई भी संदर्भ सामग्री हो सकती है जो आप चाहते हैं।',
  'setups.guide.detail-rules.title': 'निष्पादन नियम',
  'setups.guide.detail-rules.description':
    'नियम सर्वोत्तम स्थितियों, प्रविष्टियों, जोखिम और बचने के लिए गलतियों के लिए संरचित चेकलिस्ट को कैप्चर करते हैं।',

  'setups.guide.compare-select.title': 'दो सेटअप्स चुनें',
  'setups.guide.compare-summary.title': 'यह तुलना पृष्ठ है',
  'setups.guide.compare-summary.description':
    'यह पृष्ठ दो सेटअप्स की एक साथ तुलना करता है। शीर्ष सारांश पंक्ति विजेता, एक्सपेक्टेंसी बढ़त, आत्मविश्वास और क्यों एक सेटअप को बढ़त मिल सकती है, दिखाती है।',
  'setups.guide.compare-body.title': 'तुलना सारांश पंक्ति',
  'setups.guide.compare-body.description':
    'शीर्ष पंक्ति तुलना का सारांश प्रस्तुत करती है: विजेता, एक्सपेक्टेंसी बढ़त, आत्मविश्वास और बढ़त के पीछे के कारण।',
  'setups.guide.compare-details.title': 'तुलना विवरण',
  'setups.guide.compare-details.description':
    'यह समझने के लिए कि दोनों सेटअप कैसे भिन्न हैं, मेट्रिक्स तालिका और संचयी चार्ट का उपयोग करें।',
  'setups.guide.detail-execution-gap.title': 'निष्पादन अंतराल विश्लेषण',
  'setups.guide.detail-execution-gap.description':
    'जब छूटा हुआ-ट्रेड या बैकटेस्ट डेटा मौजूद होता है, तो यह टैब छूटे हुए या बेंचमार्क अवसर के विरुद्ध कैप्चर किए गए निष्पादन की तुलना करता है।',

  'setups.view.title': 'सेटअप्स',
  'setups.view.open-as-markdown': 'Markdown के रूप में खोलें',
  'setups.view.open-as-setup': 'Journalit सेटअप के रूप में खोलें',

  'setups.view.summary.aria': 'सेटअप सिंहावलोकन सारांश',

  'setups.view.summary.needs-review': 'रिव्यू की आवश्यकता है',
  'setups.view.summary.best-performer': 'सर्वश्रेष्ठ प्रदर्शन करने वाला',

  'setups.view.ranking.metric-aria': 'प्रदर्शन मीट्रिक',

  'setups.view.overview.mode.pairs': 'जोड़े',
  'setups.view.pairs.summary-aria': 'सेटअप जोड़े सारांश',
  'setups.view.pairs.best': 'सबसे अच्छी जोड़ी',
  'setups.view.pairs.worst': 'सबसे खराब जोड़ी',
  'setups.view.pairs.worst-short': 'सबसे खराब',
  'setups.view.pairs.empty': 'अभी तक 5+ ट्रेड्स के साथ कोई सेटअप जोड़ा नहीं गया है।',
  'setups.view.pairs.empty-submessage':
    'दो सेटअप द्वारा पर्याप्त लिंक किए गए ट्रेड्स को साझा करने के बाद जोड़े दिखाई देते हैं।',
  'setups.view.pairs.privacy':
    'गोपनीयता मोड चालू होने पर जोड़ी का प्रदर्शन छिपा हुआ है।',

  'setups.view.pairs.metric-aria': 'जोड़ी मीट्रिक',
  'setups.view.pairs.metric.edge': 'जोड़ी एज',
  'setups.view.pairs.metric.edge-short': 'एज',
  'setups.view.pairs.edge-label': 'एज',
  'setups.view.pairs.metric.expectancy': 'जोड़ी एक्सपेक्टेंसी',

  'setups.view.pairs.together': 'एक साथ',
  'setups.view.pairs.table.setup-pair': 'सेटअप जोड़ी',

  'setups.view.pairs.evidence': 'प्रमाण',
  'setups.view.pairs.edge-comparison': 'एज की तुलना',
  'setups.view.pairs.edge-caption': 'संयुक्त एज: {edge}',
  'setups.view.overview.setup-filter.all': 'सेटअप्स: सभी',
  'setups.view.overview.setup-filter.selected': 'सेटअप्स: {count} चयनित',
  'setups.view.overview.setup-filter.aria': 'दिखाने के लिए सेटअप्स चुनें',
  'setups.view.overview.setup-filter.select-all': 'सबका चयन करें',
  'setups.view.overview.setup-filter.clear': 'साफ़ करें',
  'setups.view.overview.tag-filter.aria': 'फ़िल्टर सेटअप्स',
  'setups.view.overview.tag-filter.reset': 'रीसेट',
  'setups.view.overview.tag-filter.untagged': 'टैग नहीं किए गए',
  'setups.view.overview.tag-filter.empty': 'कोई भी सेटअप इन फ़िल्टर से मेल नहीं खाता',
  'setups.view.overview.tag-filter.empty-submessage':
    'अधिक सेटअप्स दिखाने के लिए फ़िल्टर्स को समायोजित या साफ़ करें।',

  'setups.view.overview.pnl-chart.dropdown-label': 'P&L वक्र',

  'setups.view.overview.pnl-chart.combined': 'सभी सेटअप्स',
  'setups.view.overview.pnl-chart.selected-combined': 'चयनित सेटअप्स',

  'setups.view.overview.pnl-chart.hidden':
    'गोपनीयता मोड सक्षम होने पर सेटअप P&L समय के साथ छिपा रहता है।',
  'setups.view.overview.pnl-chart.trade': 'ट्रेड',
  'setups.view.overview.pnl-chart.start': 'शुरू',
  'setups.view.ranking.privacy': 'गोपनीयता मोड चालू होने पर प्रदर्शन मान छिपे हुए हैं।',
  'setups.view.ranking.empty': 'अभी तक कोई सेटअप प्रदर्शन डेटा नहीं है।',
  'setups.view.ranking.empty-submessage':
    'रैंकिंग प्रदर्शन शुरू करने के लिए सेटअप्स के साथ ट्रेड्स लॉग करें।',

  'setups.view.metric.trade-count': 'ट्रेड गिनती',
  'setups.view.metric.share-of-trades': 'ट्रेड्स में हिस्सा',
  'setups.view.metric.share-of-trades-value': 'ट्रेड्स का {share}',
  'setups.view.overview.outcome.largest': 'सबसे बड़ा',
  'setups.view.overview.outcome.count': '{statuses}: {count}',
  'setups.view.overview.outcome.metric': '{metric} · {statuses}',
  'setups.view.overview.outcome.share': 'गिने गए ट्रेड्स का {share}',
  'setups.view.overview.outcome.empty':
    'इन सेटअप वाला कोई ट्रेड स्थिति फ़िल्टर से मेल नहीं खाता',
  'setups.view.overview.outcome.empty-submessage':
    'हर ट्रेड देखने के लिए स्थिति फ़िल्टर हटाएँ।',
  'setups.view.overview.outcome.privacy-submessage':
    'चार्ट को स्थिति से फ़िल्टर करने के लिए प्राइवेसी मोड बंद करें।',
  'setups.view.metric.times-seen': 'कितनी बार दिखा',
  'setups.view.times-seen.taken': 'लिए गए',
  'setups.view.times-seen.missed': 'मिस्ड',
  'setups.view.times-seen.seen-count': '{count} बार दिखा',
  'setups.view.times-seen.missed-count': '{count} मिस्ड',
  'setups.view.times-seen.breakdown': '{taken} लिए गए · {missed} मिस्ड',
  'setups.view.times-seen.most-skipped': 'सबसे ज़्यादा छोड़ा गया',
  'setups.view.times-seen.not-taken': '{seen} में से {missed} नहीं लिए गए',
  'setups.view.times-seen.none-missed': 'कोई मिस्ड ट्रेड दर्ज नहीं',
  'setups.view.times-seen.empty': 'इन सेटअप्स के साथ कोई ट्रेड या मिस्ड ट्रेड नहीं',
  'setups.view.metric.trades': 'ट्रेड्स',
  'setups.view.trade-count.one': '{count} ट्रेड',
  'setups.view.trade-count.few': '{count} ट्रेड्स',
  'setups.view.trade-count.many': '{count} ट्रेड्स',
  'setups.view.trade-count.other': '{count} ट्रेड्स',
  'setups.view.metric.net-pnl': 'कुल P&L',
  'setups.view.metric.total-pnl': 'कुल P&L',
  'setups.view.metric.win-rate': 'विन रेट',
  'setups.view.metric.profit-factor': 'प्रॉफिट फैक्टर',
  'setups.view.metric.last-traded': 'अंतिम बार कारोबार हुआ',
  'setups.view.metric.not-in-range': 'इस अवधि में कोई ट्रेड नहीं',
  'setups.view.metric.expected-value': 'अपेक्षित मूल्य',

  'setups.view.status.active': 'सक्रिय',
  'setups.view.status.testing': 'परीक्षण',
  'setups.view.status.archived': 'संग्रहीत',

  'setups.view.empty.no-setups':
    'अभी तक कोई सेटअप्स नहीं. प्लेबुक को ट्रैक करना शुरू करने के लिए अपना पहला सेटअप बनाएं।',
  'setups.view.empty.no-setups-submessage':
    'सेटअप आपके प्लेबुक नोट्स, नियम, ट्रेड्स और प्रदर्शन को एक ही स्थान पर एकत्रित करते हैं।',

  'setups.view.detail.back': 'वापस',

  'setups.view.detail.action.edit': 'सेटअप संपादित करें',
  'setups.view.detail.action.view-trades': 'ट्रेड लॉग में देखें',

  'setups.view.detail.playbook': 'प्लेबुक',

  'setups.view.detail.no-playbook-note': 'प्लेबुक नोट को यहां प्रिव्यू से लिंक करें।',
  'setups.view.detail.link-playbook-note': 'लिंक नोट',
  'setups.view.detail.change-playbook-note': 'नोट बदलें',

  'setups.view.detail.playbook-note-modal.empty': 'कोई मेल खाता नोट नहीं मिला.',
  'setups.view.detail.empty-playbook-note': 'लिंक किया गया प्लेबुक नोट खाली है.',
  'setups.view.detail.rules': 'नियम',

  'setups.view.detail.rules.edit': 'नियम संपादित करें',

  'setups.view.detail.rules.add': 'नियम जोड़ें',

  'setups.view.detail.rules.empty-title': 'सेटअप प्लेबुक बनाएं',
  'setups.view.detail.rules.use-template': 'टेम्पलेट का प्रयोग करें',
  'setups.view.detail.rules.applying-template': 'टेम्पलेट लागू किया जा रहा है...',
  'setups.view.detail.rules.add-custom': 'कस्टम नियम',
  'setups.view.detail.rules.template-error': 'प्लेबुक टेम्पलेट लागू करने में विफल।',
  'setups.view.detail.rules.template.best-conditions': 'सर्वोत्तम स्थितियाँ',
  'setups.view.detail.rules.template.entry-criteria': 'एंट्री मानदंड',
  'setups.view.detail.rules.template.invalidation': 'इनवैलिडेशन',
  'setups.view.detail.rules.template.risk-management': 'जोखिम प्रबंधन',
  'setups.view.detail.rules.template.avoid-when': 'कब से बचें',
  'setups.view.detail.rules.template.common-mistakes': 'सामान्य गलतियां',
  'setups.view.detail.rules.template.rule.best-conditions':
    'बाज़ार संदर्भ इस सेटअप का समर्थन करता है',
  'setups.view.detail.rules.template.rule.entry-criteria':
    'एंट्री ट्रिगर स्पष्ट रूप से परिभाषित है',
  'setups.view.detail.rules.template.rule.invalidation':
    'एंट्री से पहले अमान्यता स्पष्ट है',
  'setups.view.detail.rules.template.rule.risk-management':
    'जोखिम स्वीकार्य है और लक्ष्य परिभाषित है',
  'setups.view.detail.rules.template.rule.avoid-when':
    'टालने की स्थितियाँ मौजूद नहीं हैं',
  'setups.view.detail.rules.template.rule.common-mistakes':
    'ज्ञात निष्पादन गलतियों से बचा जाता है',
  'setups.view.detail.rules.field.label': 'नियम',
  'setups.view.detail.rules.field.description': 'डिटेल्स',
  'setups.view.detail.rules.field.group': 'समूह',
  'setups.view.detail.rules.move-up': 'नियम को ऊपर ले जाएँ',
  'setups.view.detail.rules.move-down': 'नियम को नीचे ले जाएँ',
  'setups.view.detail.rules.delete': 'नियम हटाएँ',
  'setups.view.detail.rules.save-error': 'सेटअप नियम सहेजने में विफल.',
  'setups.view.detail.rules.validation-label':
    'सहेजने से पहले नियम का नाम जोड़ें या रिक्त नियम हटा दें।',
  'setups.view.detail.rules.groups': 'समूह',
  'setups.view.detail.rules.add-group': 'समूह जोड़ें',
  'setups.view.detail.rules.new-group': 'नया समूह',
  'setups.view.detail.rules.validation-group':
    'सहेजने से पहले समूह का नाम जोड़ें या रिक्त समूह हटा दें।',
  'setups.view.detail.rules.summary': '{count} नियम · {groups} समूह',

  'setups.view.detail.rule.category.context': 'प्रसंग',
  'setups.view.detail.rule.category.entry': 'एंट्री',
  'setups.view.detail.rule.category.exit': 'एग्जिट',
  'setups.view.detail.rule.category.risk': 'जोखिम',
  'setups.view.detail.rule.category.management': 'प्रबंध',
  'setups.view.detail.rule.category.invalidation': 'इनवैलिडेशन',
  'setups.view.detail.rule.category.psychology': 'मनोविज्ञान',
  'setups.view.detail.rule.required': 'आवश्यक',

  'setups.view.detail.no-linked-notes': 'अभी तक कोई लिंक्ड नोट नहीं है.',

  'setups.view.detail.performance.cumulative-pnl': 'संचयी P&L',
  'setups.view.detail.performance.cumulative-r': 'संचयी आर',
  'setups.view.detail.performance.drawdown': 'ड्रॉडाउन',
  'setups.view.detail.performance.empty': 'अभी तक कोई लिंक नहीं किया गया ट्रेड्स।',
  'setups.view.detail.performance.empty-submessage':
    'एक बार जब आप उन्हें लॉग करना शुरू करेंगे तो इस सेटअप का उपयोग करने वाला ट्रेड्स यहां दिखाई देगा।',

  'setups.view.detail.analysis.performance': 'प्रदर्शन',
  'setups.view.detail.analysis.execution-gap': 'निष्पादन अंतराल',
  'setups.view.detail.analysis.tabs-aria': 'सेटअप प्रदर्शन टैब',
  'setups.view.detail.brief.linked-notes-add': 'लिंक किए गए नोट्स संपादित करें',

  'setups.view.detail.execution-gap.live-pnl': 'लाइव P&L',
  'setups.view.detail.execution-gap.live-r': 'जिगर',
  'setups.view.detail.execution-gap.missed-edge': 'मिस्ड एज',
  'setups.view.detail.execution-gap.live-plus-missed': 'लाइव + मिस्ड',
  'setups.view.detail.execution-gap.backtest': 'बैकटेस्ट',

  'setups.view.detail.execution-gap.capture-rate': 'कैप्चर दर',
  'setups.view.detail.execution-gap.capture-rate-tooltip':
    'लाइव P&L ÷ (लाइव P&L + मिस्ड-ट्रेड P&L)। दिखाता है कि आपने कितनी उपलब्ध बढ़त हासिल की है।',
  'setups.view.detail.execution-gap.average-r-delta': 'औसत आर डेल्टा',
  'setups.view.detail.execution-gap.live-execution': 'लाइव निष्पादन',
  'setups.view.detail.execution-gap.backtest-benchmark': 'बैकटेस्ट बेंचमार्क',
  'setups.view.detail.execution-gap.hidden':
    'निष्पादन अंतर गोपनीयता मोड में छिपा हुआ है.',
  'setups.view.detail.execution-gap.empty':
    'निष्पादन अंतराल का विश्लेषण करने के लिए इस सेटअप के लिए छूटे हुए ट्रेड्स या बैकटेस्ट ट्रेड्स को लॉग करें।',

  'setups.view.detail.brief.health': 'सेटअप स्वास्थ्य',
  'setups.view.detail.brief.profile': 'प्रोफ़ाइल',
  'setups.view.detail.brief.linked-notes': 'लिंक किए गए नोट्स ({count})',
  'setups.view.detail.brief.screenshots': 'स्क्रीनशॉट ({count})',
  'setups.view.detail.brief.view-all': 'सभी को देखें',
  'setups.view.detail.brief.no-screenshots':
    'अभी तक कोई स्क्रीनशॉट लिंक नहीं हुआ है.',
  'setups.view.detail.brief.screenshot-alt': 'सेटअप स्क्रीनशॉट {index}',
  'setups.view.detail.brief.screenshot-open': 'स्क्रीनशॉट {index} खोलें',
  'setups.view.detail.brief.status.complete': 'पूरा',
  'setups.view.detail.brief.status.missing': 'गुम',
  'setups.view.detail.brief.health.playbook': 'प्लेबुक',
  'setups.view.detail.brief.health.rules': 'नियम',
  'setups.view.detail.brief.health.notes': 'नोट्स',
  'setups.view.detail.brief.health.screenshots': 'स्क्रीनशॉट',
  'setups.view.detail.brief.health.trades': 'ट्रेड्स',
  'setups.view.detail.brief.count.rules.one': '{count} नियम',
  'setups.view.detail.brief.count.rules.few': '{count} नियम',
  'setups.view.detail.brief.count.rules.many': '{count} नियम',
  'setups.view.detail.brief.count.rules.other': '{count} नियम',
  'setups.view.detail.brief.count.notes.one': '{count} नोट',
  'setups.view.detail.brief.count.notes.few': '{count} नोट्स',
  'setups.view.detail.brief.count.notes.many': '{count} नोट्स',
  'setups.view.detail.brief.count.notes.other': '{count} नोट्स',
  'setups.view.detail.brief.count.images.one': '{count} छवि',
  'setups.view.detail.brief.count.images.few': '{count} छवियाँ',
  'setups.view.detail.brief.count.images.many': '{count} छवियाँ',
  'setups.view.detail.brief.count.images.other': '{count} छवियाँ',
  'setups.view.detail.brief.more': '+{count} अधिक',

  'setups.view.detail.brief.profile.direction': 'दिशा',
  'setups.view.detail.brief.profile.sessions': 'सत्र',
  'setups.view.detail.brief.profile.timeframes': 'समय-सीमा',
  'setups.view.detail.brief.profile.tickers': 'सिंबल्स',
  'setups.view.detail.brief.direction.long': 'लॉन्ग',
  'setups.view.detail.brief.direction.short': 'शॉर्ट',
  'setups.view.detail.brief.direction.both': 'दोनों',
  'setups.view.detail.attention.title': 'ध्यान देने की जरूरत है',
  'setups.view.detail.attention.count.one': '{count} आइटम',
  'setups.view.detail.attention.count.few': '{count} आइटम',
  'setups.view.detail.attention.count.many': '{count} आइटम',
  'setups.view.detail.attention.count.other': '{count} आइटम',
  'setups.view.detail.attention.empty': 'कोई सेटअप समस्या नहीं मिली.',
  'setups.view.detail.attention.show-more': '+{count} अधिक',
  'setups.view.detail.attention.show-less': 'कम दिखाओ',
  'setups.view.detail.attention.no-playbook-title': 'प्लेबुक नोट लिंक करें',
  'setups.view.detail.attention.no-playbook-detail':
    'संदर्भ और उदाहरणों के लिए एक स्रोत नोट लिंक करें।',
  'setups.view.detail.attention.no-rules-title': 'निष्पादन प्लेबुक बनाएं',
  'setups.view.detail.attention.no-rules-detail':
    'प्रविष्टियों, अमान्यकरण, जोखिम और गलतियों के लिए मानदंड जोड़ें।',

  'setups.view.detail.attention.no-trades-title': 'अभी तक कोई लाइव ट्रेड्स नहीं है',
  'setups.view.detail.attention.no-trades-detail':
    'अभी तक कोई लाइव ट्रेड इतिहास जुड़ा नहीं है।',
  'setups.view.detail.attention.no-screenshots-title': 'उदाहरण स्क्रीनशॉट सहेजें',
  'setups.view.detail.attention.no-screenshots-detail':
    'रिव्यू उदाहरणों के लिए ट्रेड्स में स्क्रीनशॉट संलग्न करें।',
  'setups.view.detail.attention.stale-title': 'हालिया प्रासंगिकता रिव्यू करें',
  'setups.view.detail.attention.stale-detail':
    'इस सेटअप का {count} दिनों में कारोबार नहीं किया गया है।',
  'setups.view.detail.attention.profit-factor-title':
    'प्रदर्शन के लिए रिव्यू की आवश्यकता है',
  'setups.view.detail.attention.profit-factor-detail':
    'लिंक किए गए ट्रेड्स में प्रॉफिट फैक्टर 1.0 से नीचे है।',
  'setups.view.detail.attention.expectancy-title': 'एक्सपेक्टेंसी नकारात्मक है',
  'setups.view.detail.attention.expectancy-detail':
    'औसत लिंक्ड-ट्रेड परिणाम ब्रेकईवन से नीचे है।',
  'setups.view.completeness.incomplete-playbook': 'अधूरी प्लेबुक',
  'setups.view.completeness.no-rules': 'कोई नियम नहीं',
  'setups.view.completeness.no-linked-notes': 'कोई लिंक्ड नोट नहीं',
  'setups.view.date.never': 'कभी नहीं',
  'setups.view.metric.expectancy-r': 'एक्सपेक्टेंसी (आर)',

  'setups.view.card.open-named': '{name} खोलें',
  'setups.view.card.sparkline-aria': 'सेटअप स्पार्कलाइन',
  'setups.view.card.status.active': 'स्थिर',
  'setups.view.card.status.monitor': 'मॉनिटर',
  'setups.view.card.status.review': 'रिव्यू',
  'setups.view.tags': 'टैग्स',
  'setups.view.date.today': 'आज',
  'setups.view.date.yesterday': 'कल',
  'setups.view.date.days-ago': '{count} दिन पहले',

  'trade-import.restore.complete':
    '{written} इंपोर्ट किए गए ट्रेड्स पुनर्स्थापित हुए; {failed} विफल रहे.',
  'trade-import.restore.broker-label': 'बैकएंड पुनर्सेटअप',
  'trade-sync.source.metatrader': 'MetaTrader',
  'trade-sync.providers.title': 'ट्रेड सिंक',

  'trade-sync.source.trade-import': 'Trade Import',
  'trade-sync.source.tradovate': 'Tradovate',
  'trade-sync.source.metatrader.description':
    'अपने FTP कनेक्शन से अपलोड हुई MetaTrader रिपोर्ट से ट्रेड्स सिंक करें।',
  'trade-sync.source.trade-import.description':
    'ब्रोकर-फ़ाइल इंपोर्ट को वॉल्ट में पुनर्स्थापित करें और गुम हुए स्थानीय ट्रेड नोट पुनर्प्राप्त करें।',
  'trade-sync.source.tradovate.description':
    'क्लाउड में Tradovate ट्रेड्स सिंक करें और उन्हें इस वॉल्ट में प्रोजेक्ट करें।',
  'trade-sync.tradovate.status-failed': 'Tradovate स्थिति लोड करने में असमर्थ.',
  'trade-sync.tradovate.last-sync': 'अंतिम सिंक',
  'trade-sync.tradovate.last-projection': 'अंतिम प्रोजेक्शन',
  'trade-sync.tradovate.pending-projections': '{count} लंबित प्रोजेक्शन',
  'trade-sync.tradovate.pending-acks': '{count} लंबित स्थानीय एसीके',
  'trade-sync.tradovate.never': 'कभी नहीं',

  'trade-sync.source.rithmic': 'Rithmic',
  'trade-sync.sync-stopped.title': 'सिंक रुक गया',
  'trade-sync.sync-stopped.reconnect': 'फिर से कनेक्ट करें',
  'trade-sync.sync-stopped.until-reconnect':
    'जब तक आप फिर से कनेक्ट नहीं करते, {connection} के नए ट्रेड सिंक नहीं होंगे।',
  'trade-sync.sync-stopped.not-listed':
    'यह खाता अब {broker} पर नहीं दिखता। अगर आप अब भी इसका उपयोग करते हैं, तो फिर से कनेक्ट करें।',
  'trade-sync.sync-stopped.tradovate.renewal-exhausted':
    'Tradovate ने Journalit को साइन-इन नवीनीकृत करने देना बंद कर दिया है।',
  'trade-sync.sync-stopped.tradovate.signed-out':
    'Tradovate ने Journalit को आपके खाते से साइन आउट कर दिया है।',
  'trade-sync.sync-stopped.ctrader.approve-again':
    'cTrader चाहता है कि आप Journalit की पहुँच को फिर से स्वीकृत करें।',
  'trade-sync.sync-stopped.rithmic.agreements':
    'Rithmic चाहता है कि आप उसके समझौते स्वीकार करें। R|Trader में एक बार लॉग इन करें और उन्हें स्वीकार करें।',
  'trade-sync.sync-stopped.rithmic.invalid-credentials':
    'Rithmic ने आपका सहेजा गया उपयोगकर्ता नाम या पासवर्ड अस्वीकार कर दिया।',
  'trade-sync.sync-stopped.rithmic.log-in-again':
    'Rithmic चाहता है कि आप फिर से लॉग इन करें।',
  'trade-sync.source.rithmic.description':
    'क्लाउड में Rithmic ट्रेड्स सिंक करें और उन्हें इस वॉल्ट में प्रोजेक्ट करें।',
  'trade-sync.rithmic.plugin-sync-description':
    'Journalit.co पर Rithmic कनेक्ट करें, फिर यहाँ सिंक करके अपनी नवीनतम Rithmic गतिविधि इस वॉल्ट में लिखें।',
  'trade-sync.rithmic.status-failed': 'Rithmic स्थिति लोड करने में असमर्थ.',
  'trade-sync.rithmic.status.connecting': 'कनेक्ट हो रहा है',
  'trade-sync.rithmic.status.paused': 'रोका गया',
  'trade-sync.rithmic.status.waiting-for-accounts': 'खातों की प्रतीक्षा',
  'trade-sync.rithmic.status.reauthorization-required':
    'Journalit.co पर पुनः अधिकृति आवश्यक है',
  'trade-sync.rithmic.status.error': 'कनेक्शन त्रुटि',
  'trade-sync.rithmic.no-connections':
    'यहाँ सिंक करने के लिए Journalit.co पर एक Rithmic खाता कनेक्ट करें।',
  'trade-sync.rithmic.connect': 'कनेक्ट करें',
  'trade-sync.rithmic.manage': 'Journalit.co पर प्रबंधित करें',
  'trade-sync.rithmic.system': 'Rithmic सिस्टम',
  'trade-sync.rithmic.accounts': 'खाते',
  'trade-sync.rithmic.last-sync': 'अंतिम सिंक',
  'trade-sync.rithmic.last-provider-event': 'अंतिम प्रदाता इवेंट',
  'trade-sync.rithmic.last-durable-fill': 'अंतिम सुरक्षित फ़िल',
  'trade-sync.rithmic.last-reconciliation': 'अंतिम मिलान',
  'trade-sync.rithmic.never': 'कभी नहीं',
  'trade-sync.rithmic.job.running': 'सिंक चल रहा है…',
  'trade-sync.rithmic.job.last': 'अंतिम कार्य: {status}',
  'trade-sync.job.status.queued': 'कतार में',
  'trade-sync.job.status.running': 'चल रहा है',
  'trade-sync.job.status.succeeded': 'सफल',
  'trade-sync.job.status.partial': 'आंशिक',
  'trade-sync.job.status.failed': 'विफल',
  'trade-sync.job.status.cancelled': 'रद्द',
  'trade-sync.job.status.unknown': 'अज्ञात',
  'trade-sync.rithmic.sync-to-vault': 'सिंक',
  'trade-sync.rithmic.reconcile-to-vault': 'मिलान करें',
  'trade-sync.rithmic.syncing': 'सिंक हो रहा है…',
  'trade-sync.rithmic.mapping-required':
    'प्रत्येक सिंक किए गए Rithmic खाते के लिए एक स्थानीय वॉल्ट खाता चुनें।',
  'trade-sync.rithmic.sync-complete-connection': '{connection} सिंक पूरा हुआ.',
  'trade-sync.rithmic.sync-partial-connection':
    '{connection} सिंक पूरा हुआ, लेकिन समस्याएँ हैं.',
  'trade-sync.rithmic.sync-all': 'सभी सिंक करें',
  'trade-sync.rithmic.sync-all-complete':
    '{total} Rithmic कनेक्शनों में से {succeeded} सिंक हुए।',
  'trade-sync.rithmic.sync-all-partial':
    '{total} Rithmic कनेक्शनों में से {succeeded} सिंक हुए। समस्या वाले कनेक्शन रिव्यू करें।',
  'trade-sync.rithmic.sync-all-provider-partial':
    '{total} Rithmic कनेक्शनों में से {succeeded} सिंक हुए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-sync.rithmic.error.session-conflict':
    'यह Rithmic लॉगिन पहले से किसी अन्य Journalit कनेक्शन या किसी अन्य प्लेटफ़ॉर्म सत्र द्वारा उपयोग में है। स्थिति रीफ़्रेश करें और वह सत्र समाप्त होने के बाद फिर से प्रयास करें।',
  'trade-sync.rithmic.error.auto-retry': 'Journalit अपने आप फिर कोशिश करता है।',
  'trade-sync.rithmic.error.invalid-credentials':
    'Rithmic ने सहेजे गए क्रेडेंशियल अस्वीकार कर दिए। उन्हें Journalit.co पर अपडेट करके फिर कोशिश करें।',
  'trade-sync.rithmic.error.agreements-required':
    'Rithmic को R|Trader में मार्केट डेटा समझौतों पर हस्ताक्षर चाहिए। हस्ताक्षर करें, फिर फिर कोशिश करें।',
  'trade-sync.rithmic.error.disabled':
    'इस कनेक्शन के लिए Rithmic सिंक बंद है। इसे Journalit.co पर प्रबंधित करें।',
  'trade-sync.rithmic.error.sync-failed':
    'Rithmic सिंक विफल रहा। Journalit.co पर कनेक्शन जाँचें और फिर कोशिश करें।',
  'trade-sync.rithmic.error.history-no-data':
    'Rithmic ने इस कनेक्शन के लिए कोई पिछला ट्रेड नहीं लौटाया, इसलिए पुराना कुछ भी इम्पोर्ट नहीं हुआ। Journalit अगले सिंक पर फिर से माँगेगा।',
  'trade-sync.rithmic.error.stream-attention':
    'स्थायी Rithmic कनेक्शन पर ध्यान देने की आवश्यकता है। स्थिति रीफ़्रेश करें और फिर से मिलान करें।',
  'trade-sync.broker.mapping-unsaved-hint':
    'मैपिंग सिंक्रोनाइज़ करने पर सहेजी जाती है।',
  'trade-sync.broker.sync-all-blocked.unsaved-changes':
    'खाते में सहेजे नहीं गए बदलाव। उन्हें सहेजने के लिए उस कनेक्शन को सिंक्रोनाइज़ करें।',
  'trade-sync.broker.sync-all-blocked.mapping-required':
    'पहले हर सिंक किए जाने वाले खाते के लिए एक Journalit खाता चुनें।',
  'trade-sync.broker.sync-all-blocked.running-job':
    'एक सिंक्रोनाइज़ेशन पहले से चल रहा है।',
  'trade-sync.broker.sync-all-blocked.not-ready':
    'कोई भी कनेक्शन सिंक्रोनाइज़ करने के लिए तैयार नहीं है।',
  'trade-sync.rithmic.connect-another': 'एक और Rithmic खाता कनेक्ट करें',
  'trade-sync.rithmic.error.sync-failed-detail':
    'Rithmic सिंक विफल रहा: {message}',

  'trade-sync.import.card.inventory-summary':
    '{accounts} अकाउंट(s) · {trades} ट्रेड(s)',
  'trade-sync.import.action.check': 'जाँचें',
  'trade-sync.import.more-actions': 'और कार्रवाइयां',

  'trade-sync.import.action.open-import': 'Trade Import खोलें',

  'trade-sync.import.action.create-local-account': 'अकाउंट बनाएं',

  'trade-sync.import.action.restore-account': 'रिस्टोर',
  'trade-sync.import.action.restoring': 'पुनर्स्थापित किया जा रहा है...',

  'trade-sync.import.pending-acks': '{count} लंबित ACK',

  'trade-sync.import.empty-accounts':
    'अभी तक कोई बैकअप Trade Import अकाउंट्स नहीं मिला।',
  'trade-sync.import.account.restorable-count': '{count} पुनर्स्थापित करने योग्य',
  'trade-sync.import.account.synced-count': '{count} सिंक किया गया',
  'trade-sync.import.account.missing-count': '{count} गायब है',
  'trade-sync.import.account.issue-count': '{count} मुद्दे',
  'notice.error.canonical-trade-type-change':
    'ब्रोकर-सिंक किया गया ट्रेड्स को किसी भिन्न ट्रेड प्रकार में नहीं बदला जा सकता।',
  'trade-sync.import.account.conflict-repair':
    'डुप्लिकेट canonicalTradeId नोट पाए गए। एक नोट रखें, फिर डुप्लिकेट नोट से canonicalTradeId हटा दें या उस डुप्लिकेट नोट को हटा दें। फ़ाइल का नाम बदलने से विरोध ठीक नहीं होता.',
  'trade-sync.import.account.local-account': 'Journalit अकाउंट',
  'trade-sync.import.notice.restored':
    '{count} इंपोर्ट किया गया ट्रेड(s) को पुनर्स्थापित किया गया।',

  'trade-sync.import.notice.sync-cloud-failed': 'क्लाउड सिंक प्रारंभ करने में असमर्थ.',
  'trade-sync.import.notice.load-failed':
    'Trade Import सिंक स्थिति लोड नहीं हो सकी.',
  'trade-sync.import.notice.mapping-failed':
    'Trade Import अकाउंट मैपिंग सहेजा नहीं जा सका.',
  'trade-sync.import.notice.create-account-failed':
    'स्थानीय अकाउंट नहीं बनाया जा सका.',
  'trade-sync.import.notice.restore-failed':
    'Trade Import अकाउंट को पुनर्स्थापित नहीं किया जा सका।',
  'trade-sync.rate-limit.action.mapping': 'खाता मैपिंग',
  'trade-sync.import.notice.rate-limited':
    '{action}: बहुत अधिक अनुरोध। {seconds} सेकंड में फिर कोशिश करें।',
  'command.open-session-mode': 'सेशन मोड खोलें',
  'view.session-mode': 'सेशन मोड',

  'session-mode.loading': 'सत्र मोड लोड हो रहा है',

  'session-mode.section.timeline': 'समय',
  'session-mode.title.preparation': 'सत्र की तैयारी',
  'session-mode.title.live': 'लाइव सत्र',
  'session-mode.title.break': 'सत्र विराम',
  'session-mode.title.ended': 'सत्र ख़त्म हुआ',

  'session-mode.prep.resources': 'संसाधन',

  'session-mode.action.open-drc-for-date': '{date} के लिए DRC खोलें',
  'session-mode.ended.helper': 'उस दिन अपना ट्रेड्स या रिव्यू लॉग करें।',
  'session-mode.ended.action.import-trades': 'ट्रेड्स इंपोर्ट करें',
  'session-mode.ended.action.add-trade-manually': 'ट्रेड को मैन्युअल रूप से जोड़ें',
  'session-mode.ended.action.open-drc': 'DRC खोलें',
  'session-log.session-group.unplanned': 'अनियोजित @ {time}',
  'session-mode.unplanned.name': 'अनियोजित सत्र',
  'session-mode.unplanned.start': 'अनियोजित सत्र शुरू करें',
  'session-mode.unplanned.stop': 'सत्र रोकें',
  'session-mode.unplanned.badge': 'अनियोजित',
  'session-mode.unplanned.status.live': '{time} पर शुरू · {elapsed} बीत चुके',
  'session-mode.unplanned.ended.summary':
    'अनियोजित सत्र · {start}–{end} · {duration}',
  'session-mode.unplanned.modal.title': 'अनियोजित सत्र शुरू करें',
  'session-mode.unplanned.modal.description':
    'आप अपनी नियोजित सत्र विंडो से बाहर हैं। यह सत्र आपकी दैनिक समीक्षा में अनियोजित के रूप में चिह्नित होगा। लिखें कि आप अभी ट्रेड क्यों कर रहे हैं।',
  'session-mode.unplanned.modal.reason-label': 'कारण',
  'session-mode.unplanned.modal.reason-placeholder':
    'जैसे 14:00 पर FOMC, सुबह का सत्र छूट गया',
  'session-mode.unplanned.modal.reason-required': 'शुरू करने से पहले कारण लिखें।',
  'session-mode.unplanned.notice.started': 'अनियोजित सत्र शुरू हुआ।',
  'session-mode.unplanned.notice.stopped': 'अनियोजित सत्र रोका गया।',
  'session-mode.unplanned.notice.blocked-live': 'एक सत्र पहले से चल रहा है।',
  'session-mode.unplanned.notice.none-running':
    'कोई अनियोजित सत्र नहीं चल रहा है।',
  'session-mode.unplanned.notice.failed': 'अनियोजित सत्र अपडेट नहीं हो सका।',
  'session-mode.ended.stat.trades': 'ट्रेड्स',
  'session-mode.ended.stat.notes': 'नोट्स',
  'session-mode.ended.stat.gate-checks': 'गेट की जाँच',
  'session-mode.waiting.next-session': 'अगला सत्र',
  'session-mode.waiting.starts-at': '{session} {time} से शुरू होता है',
  'session-mode.waiting.preparation-opens-in': 'तैयारी {remaining} में खुलती है',
  'session-mode.waiting.open-drc': 'DRC खोलें',

  'session-mode.break.reset-before': '{session} से पहले रीसेट करें',
  'session-mode.break.reset': 'अगले सत्र से पहले रीसेट करें',
  'session-mode.break.next-session-meta':
    'अगला सत्र {time} · {remaining} शेष पर प्रारंभ होगा',
  'session-mode.break.description':
    'अगले सत्र से पहले दूर हटें, हाइड्रेट करें और अपने दिमाग को साफ़ करें।',
  'session-mode.break.open-drc': 'DRC खोलें',
  'session-mode.countdown.starts-in': 'में शुरू होता है',
  'session-mode.countdown.starts-at': '{session} {time} से शुरू होता है',
  'session-mode.countdown.hours': 'घंटे',
  'session-mode.countdown.minutes': 'मिन',
  'session-mode.countdown.seconds': 'सेकंड',
  'session-mode.phase.preparation': 'तैयारी',
  'session-mode.phase.live': 'लाइव',
  'session-mode.phase.waiting': 'इंतज़ार में',
  'session-mode.phase.break': 'तोड़ना',
  'session-mode.phase.ended': 'समाप्त',
  'session-mode.phase.unconfigured': 'सत्र शेड्यूल कॉन्फ़िगर नहीं किया गया',
  'session-mode.status.preparation':
    '{session} {time} से शुरू होता है। आपके पास तैयारी के लिए {remaining} है।',
  'session-mode.status.preparation-generic':
    'अगले लाइव ट्रेडिंग सत्र के लिए तैयारी करें।',
  'session-mode.status.waiting':
    '{session} {time} से शुरू होता है। {remaining} में तैयारी शुरू होती है.',
  'session-mode.status.waiting-generic':
    'आपका अगला सत्र निर्धारित है, लेकिन तैयारी अभी तक शुरू नहीं हुई है।',
  'session-mode.status.live': '{remaining} इस सत्र में शेष है।',
  'session-mode.status.live-generic': 'आपका ट्रेडिंग सत्र लाइव है.',
  'session-mode.status.break':
    '{session} {time} से शुरू होता है। आप {remaining} के लिए ब्रेक पर हैं।',
  'session-mode.status.break-generic': 'आप ट्रेडिंग सत्रों के बीच हैं।',
  'session-mode.status.ended':
    'आपके कॉन्फ़िगर किए गए ट्रेडिंग सत्र अभी समाप्त हो गए हैं।',
  'session-mode.status.unconfigured':
    'तैयारी, लाइव, ब्रेक और समाप्त चरणों को अनलॉक करने के लिए सत्र विंडो कॉन्फ़िगर करें। आज के DRC के लिए टाइमलाइन उपलब्ध है।',

  'session-mode.unconfigured.title': 'सत्र मोड सेट करें',
  'session-mode.unconfigured.description': 'आरंभ करने के लिए अपने सत्र का समय जोड़ें.',
  'session-mode.unconfigured.step.window.title': 'एक सत्र विंडो जोड़ें',
  'session-mode.unconfigured.step.prep.title': 'रिव्यू तैयारी का समय',
  'session-mode.unconfigured.step.gate.title': 'स्टार्टर ट्रेड गेट का उपयोग करें',
  'session-mode.unconfigured.step.log.title': 'लाइव सत्र के दौरान नोट्स लॉग करें',
  'session-mode.unconfigured.action': 'सत्र मोड कॉन्फ़िगर करें',
  'session-mode.guide.why.title': 'अपनी योजना पर ट्रेड करें, मूड पर नहीं',
  'session-mode.guide.why.description':
    'सेशन मोड हर सेशन से पहले आपको तैयार करता है, लाइव के दौरान Trade Gate से आपको नियमों पर रखता है, और टाइमस्टैम्प वाला लॉग रखता है ताकि आप दिन को दोबारा देख सकें। सेट करने में दो मिनट लगते हैं।',
  'session-mode.guide.configure.title': 'अभी सेट करें',
  'session-mode.guide.configure.description':
    'अपने सेशन के समय जोड़ें और पहला Trade Gate बनाएँ। सेटिंग्स में एक छोटा गाइड आपकी मदद करेगा।',
  'session-mode.guide.preparation.countdown.title': 'आपका सेशन आने वाला है',
  'session-mode.guide.preparation.countdown.description':
    'यह तैयारी का चरण है। उल्टी गिनती बताती है आप कब लाइव होंगे, और यह पेज अपने आप लाइव मोड में बदल जाता है।',
  'session-mode.guide.preparation.goals.title': 'आज के लक्ष्य तय करें',
  'session-mode.guide.preparation.goals.description':
    'बाज़ार खुलने से पहले लिखें कि अच्छा सेशन कैसा दिखेगा, ताकि आपके पास कुछ हो जिस पर टिके रहें।',
  'session-mode.guide.preparation.checklist.title': 'अपनी चेकलिस्ट पूरी करें',
  'session-mode.guide.preparation.checklist.description':
    'यहाँ अपनी सेशन-पूर्व दिनचर्या टिक करें। जो भी टिक करेंगे वह आज के रिव्यू नोट में सहेजा जाएगा।',
  'session-mode.guide.preparation.next.title': 'जब आप लाइव हों',
  'session-mode.guide.preparation.next.description':
    'आपका Trade Gate और सेशन लॉग यहाँ दिखेंगे। पहली बार हम आपको दिखाएँगे।',
  'session-mode.guide.live.trade-gate.title': 'हर ट्रेड से पहले Trade Gate चलाएँ',
  'session-mode.guide.live.trade-gate.description':
    'शुरू दबाएँ और अपने मानदंडों से बने सवालों के जवाब दें। गेट ग्रीन लाइट, रुको, या ट्रेड नहीं पर खत्म होता है, ताकि आप वही ट्रेड लें जो आपका सिस्टम अनुमति देता है।',
  'session-mode.guide.live.session-log.title': 'जो देखें और महसूस करें, लिखें',
  'session-mode.guide.live.session-log.description':
    'सेटअप, भावनाएँ और फैसले जैसे-जैसे हों, नोट करें। हर नोट पर टाइमस्टैम्प है, ताकि बाद में आप ठीक-ठीक देख सकें क्या चल रहा था।',
  'session-mode.guide.live.settings.title': 'कभी भी बदलें',
  'session-mode.guide.live.settings.description':
    'संपादित करें से सेशन मोड सेटिंग्स खुलती हैं: सेशन समय, चरण लेआउट, Trade Gate वर्कफ़्लो और लॉग टैग।',
  'settings.session-mode.guide.setting-name': 'गाइड',
  'settings.session-mode.guide.setting-desc':
    'इन सेटिंग्स का छोटा टूर, सेशन समय से लेकर आपके पहले Trade Gate तक।',
  'settings.session-mode.guide.replay': 'गाइड दिखाएँ',
  'settings.session-mode.guide.intro.title': 'चलिए सेशन मोड सेट करें',
  'settings.session-mode.guide.intro.description':
    'चार चीज़ें: आपके सेशन कब चलते हैं, हर चरण क्या दिखाता है, आपका Trade Gate, और सेशन लॉग टैग।',
  'settings.session-mode.guide.lead-time.title': 'तैयारी का पूर्व समय',
  'settings.session-mode.guide.lead-time.description':
    'सेशन से कितने मिनट पहले तैयारी चरण खुलता है।',
  'settings.session-mode.guide.windows.title': 'अपनी सेशन विंडो जोड़ें',
  'settings.session-mode.guide.windows.description':
    'हर उस सेशन के लिए एक विंडो जिसमें आप ट्रेड करते हैं, नाम, शुरुआत और अंत के साथ। इसी से सेशन मोड जानता है कब तैयारी करनी है और कब आप लाइव हैं।',
  'settings.session-mode.guide.layout.title': 'चुनें हर चरण क्या दिखाए',
  'settings.session-mode.guide.layout.description':
    'चरण के अनुसार मॉड्यूल चालू या बंद करें: तैयारी में संसाधन, लक्ष्य और चेकलिस्ट; लाइव में Trade Gate और सेशन टाइमलाइन।',
  'settings.session-mode.guide.trade-gate.title': 'अपना Trade Gate बनाएँ',
  'settings.session-mode.guide.trade-gate.description':
    'पहली बार जोड़ें सामान्य सवालों से एक शुरुआती वर्कफ़्लो बनाता है, उसके बाद खाली; लाइब्रेरी में तैयार सवाल हैं। हर सवाल अगले सवाल या किसी नतीजे तक ले जाता है: ग्रीन लाइट, रुको, या ट्रेड नहीं।',
  'settings.session-mode.guide.editor.title': 'सवाल और नतीजे',
  'settings.session-mode.guide.editor.description':
    'सवाल जोड़ने और हर जवाब कहाँ ले जाए यह तय करने के लिए वर्कफ़्लो खोलें। प्ले बटन इसे वैसे ही चलाता है जैसे सेशन में दिखेगा।',
  'settings.session-mode.guide.tags.title': 'सेशन लॉग के लिए टैग',
  'settings.session-mode.guide.tags.description':
    'लॉग करते समय नोट्स को टैग करें, जैसे भावना या सेटअप के अनुसार, ताकि समीक्षा में उन्हें फ़िल्टर कर सकें।',
  'settings.session-mode.guide.finish.title': 'सब तैयार है',
  'settings.session-mode.guide.finish.description':
    'रिबन या होम से सेशन मोड खोलें। हर समीक्षा में नोट्स देखने के लिए DRC लेआउट में सेशन लॉग विजेट जोड़ें।',

  'session-mode.layout.empty.title': 'इस चरण के लिए कुछ भी सक्षम नहीं है',
  'session-mode.layout.empty.description':
    'इस सत्र मोड चरण को बनाने के लिए मॉड्यूल को वापस चालू करें।',
  'session-mode.duration.minutes': '{minutes}m',
  'session-mode.duration.hours': '{hours}h',
  'session-mode.duration.hours-minutes': '{hours}h {minutes}m',
  'settings.session-mode.title': 'सेशन मोड',
  'settings.session-mode.description':
    'सत्र विंडो, तैयारी, चरण लेआउट, ट्रेड गेट वर्कफ़्लो और सत्र लॉग टैग कॉन्फ़िगर करें।',
  'settings.session-mode.preparation-lead-time': 'तैयारी का समय (मिनट)',
  'settings.session-mode.preparation-lead-time-desc':
    'एक सत्र से पहले प्रारंभिक तैयारी मोड कैसे शुरू होता है।',
  'settings.session-mode.windows': 'सत्र खिड़कियाँ',

  'settings.session-mode.add-window-short': 'जोड़ें',
  'settings.session-mode.no-windows':
    'अभी तक कोई सत्र विंडो कॉन्फ़िगर नहीं की गई है. लाइव टाइमलाइन अभी भी काम करती है, लेकिन चरण-जागरूक तैयारी एक विंडो जोड़ने के बाद शुरू होती है।',
  'settings.session-mode.layout.title': 'चरण लेआउट',

  'settings.session-mode.layout.phase-desc.preparation':
    'ट्रेडिंग शुरू होने से पहले सत्र पूर्व तैयारी के दौरान जो दिखाई देता है उसे चुनें।',
  'settings.session-mode.layout.phase-desc.live':
    'चुनें कि कॉन्फ़िगर किए गए ट्रेडिंग सत्र के लाइव होने पर क्या दिखाई देता है।',

  'settings.session-mode.layout.phase-desc.ended':
    'चुनें कि सभी कॉन्फ़िगर किए गए ट्रेडिंग सत्र समाप्त होने के बाद क्या दिखाई देगा।',
  'settings.session-mode.layout.reset-phase': 'रीसेट',

  'settings.session-mode.layout.module.preparation-resources': 'संसाधन',
  'settings.session-mode.layout.module.preparation-resources-desc':
    'लिंक किए गए तैयारी नोट्स और प्लेबुक दिखाता है।',
  'settings.session-mode.layout.module.preparation-goals': 'गोल्स',
  'settings.session-mode.layout.module.preparation-goals-desc':
    'सत्र-पूर्व फोकस के लिए DRC लक्ष्य विजेट दिखाता है।',
  'settings.session-mode.layout.module.preparation-checklist': 'जांच सूची',
  'settings.session-mode.layout.module.preparation-checklist-desc':
    'सत्र पूर्व तैयारी के लिए DRC चेकलिस्ट विजेट दिखाता है।',
  'settings.session-mode.layout.module.trade-gate': 'ट्रेड गेट',
  'settings.session-mode.layout.module.trade-gate-desc':
    'लाइव सत्र के दौरान आपके कॉन्फ़िगर किए गए IF/THEN गेट को चलाता है।',
  'settings.session-mode.layout.module.timeline': 'सत्र समयरेखा',
  'settings.session-mode.layout.module.timeline-desc':
    'वर्तमान सत्र के नोट्स और ट्रेड टाइमलाइन प्रविष्टियाँ दिखाता है।',

  'settings.session-mode.layout.module.ended-actions': 'सत्र के अंत की कार्रवाइयां',
  'settings.session-mode.layout.module.ended-actions-desc':
    'सत्र समाप्त होने के बाद इंपोर्ट, मैन्युअल ट्रेड और DRC क्रियाएँ दिखाता है।',
  'settings.session-mode.layout.module.ended-stats': 'सत्र आँकड़े',
  'settings.session-mode.layout.module.ended-stats-desc':
    'दिन के लिए ट्रेड, नोट और गेट-चेक योग दिखाता है।',
  'settings.session-mode.linked-resources': 'जुड़े हुए संसाधन',
  'settings.session-mode.linked-resources-desc':
    'तैयारी के दौरान त्वरित नोट लिंक दिखाएं।',
  'settings.session-mode.linked-resources-count': '{count} लिंक किया गया',
  'settings.session-mode.linked-resources-hide': 'छिपाएँ लिंक किया हुआ',
  'settings.session-mode.session-log': 'सत्र लॉग',
  'settings.session-mode.session-log-desc':
    'चुनें कि आपके सत्र नोट्स के साथ कौन से स्वचालित ईवेंट दिखाई देंगे।',
  'settings.session-mode.show-trade-executions': 'ट्रेड एंट्रीज़ और एग्जिट्स',
  'settings.session-mode.show-trade-executions-desc':
    'सत्र मोड और डेली रिव्यू लॉग में ट्रेड प्रविष्टियाँ और एग्जिट दिखाएँ।',
  'settings.session-mode.session-log-tags': 'सत्र लॉग टैग',
  'settings.session-mode.session-log-tags-desc':
    'सत्र मोड कंपोज़र और DRC सत्र लॉग में उपलब्ध टैग को अनुकूलित करें।',
  'settings.session-mode.tag-label-placeholder': 'टैग नाम',
  'settings.session-mode.tag-short-label-placeholder': 'लेबल',
  'settings.session-mode.tag-label-example': 'ट्रेड',
  'settings.session-mode.tag-short-label-example': 'टी.आर.',
  'settings.session-mode.tag-color': 'रंग टैग करें',
  'settings.session-mode.tag-requires-resolution': 'वर्गीकरण की आवश्यकता है',
  'settings.session-mode.tag-lesson': 'पाठ टैग',
  'settings.session-mode.tag-requires-resolution-tooltip':
    'इस टैग वाली प्रविष्टियों को अवर्गीकृत नोट्स के रूप में माना जाता है। सत्र के दौरान सही टैग स्पष्ट न होने पर इसका उपयोग करें; एंट्री को बाद में वर्गीकृत करें।',
  'settings.session-mode.tag-lesson-tooltip':
    'इस टैग को सीखने वाले एंट्री के रूप में चिह्नित करता है। पाठ-टैग किए गए नोट्स सत्र लॉग में रहते हैं और पाठ फ़िल्टर्स और रिव्यू सारांश द्वारा सामने लाए जा सकते हैं।',
  'settings.session-mode.add-session-log-tag': 'सत्र लॉग टैग जोड़ें',
  'settings.session-mode.reset-session-log-tags': 'रीसेट',
  'settings.session-mode.tag-color.blue': 'नीला',
  'settings.session-mode.tag-color.indigo': 'नील',
  'settings.session-mode.tag-color.purple': 'बैंगनी',
  'settings.session-mode.tag-color.green': 'हरा',
  'settings.session-mode.tag-color.pink': 'गुलाबी',
  'settings.session-mode.tag-color.amber': 'अंबर',
  'settings.session-mode.tag-color.red': 'लाल',
  'settings.session-mode.tag-color.orange': 'नारंगी',
  'settings.session-mode.search-resource-placeholder':
    'लिंक करने के लिए वॉल्ट फ़ाइलें खोजें...',

  'settings.session-mode.window-name': 'सत्र का नाम',
  'settings.session-mode.window-name-placeholder': 'जैसे एनवाई एएम',

  'settings.session-mode.start-time': 'समय शुरू',
  'settings.session-mode.end-time': 'अंत समय',
  'widget.session-log.name': 'सत्र लॉग',
  'widget.session-log.description':
    'टाइमस्टैम्प्ड निष्पादन नोट्स और ट्रेड ईवेंट कैप्चर करें।',
  'session-log.title': 'सत्र मोड लॉग',
  'session-log.description': 'वर्तमान ट्रेडिंग सत्र के दौरान क्या हुआ, इसे कैप्चर करें।',
  'session-log.notice.invalid-timestamp': 'एक वैध सत्र-लॉग टाइमस्टैम्प दर्ज करें।',
  'session-log.action.auto-time': 'ऑटो समय',
  'session-log.action.set-time': 'निर्धारित समय',

  'session-log.composer.tag-label': 'सत्र लॉग टैग',
  'session-log.placeholder.entry-short': 'सत्र नोट जोड़ें...',
  'session-log.action.add-entry': 'टाइमस्टैम्प्ड एंट्री जोड़ें',
  'session-log.action.add-note': 'जोड़ें',
  'session-log.action.hide-composer': 'संगीतकार छिपाएँ',
  'session-log.filter.all': 'सभी',
  'session-log.filter.label': 'फ़िल्टर सत्र लॉग',
  'session-log.filter.clear': 'फ़िल्टर साफ़ करें',
  'session-log.timeline.most-recent': 'सबसे हाल का',
  'session-log.timeline.start': 'सत्र का प्रारम्भ',
  'session-log.empty': 'अभी तक कोई सत्र लॉग प्रविष्टियाँ नहीं.',
  'session-log.empty-filtered': 'कोई भी प्रविष्टि इस फ़िल्टर से मेल नहीं खाती।',
  'session-log.loading': 'सत्र लॉग लोड हो रहा है...',
  'session-log.session-group.outside': 'बाहरी सत्र',
  'session-log.lessons.title': 'सीख सीखी',

  'session-log.lessons.badge': 'LSN',

  'session-log.trade.entered': 'प्रविष्टि की',
  'session-log.trade.exited': 'बाहर निकल गए',
  'session-log.trade.size': 'आकार',

  'session-log.status.unclassified': 'अवर्गीकृत',
  'session-log.action.save': 'सहेजें',
  'session-log.action.cancel': 'रद्द करें',

  'session-log.action.classify': 'वर्गीकृत करें',
  'session-log.action.edit': 'एडिट',
  'session-log.action.delete': 'हटाएँ',
  'session-log.action.open-trade': 'ट्रेड खोलें',
  'session-log.preview':
    'सत्र लॉग प्रिव्यू: टाइमस्टैम्प्ड नोट्स और ट्रेड इवेंट सत्र मोड के दौरान यहां दिखाई देंगे।',
  'session-log.alert.tag-concentration':
    '{tag} सत्र नोट्स का {percentage}% है ({count}/{total})। इस सत्र में मानसिकता एक प्रमुख विषय था।',

  'trade-gate.workflow': 'कार्यप्रवाह',

  'trade-gate.action.start-short': 'शुरू',
  'trade-gate.action.start-another': 'दूसरा प्रारंभ करें',
  'trade-gate.outcome.green-light': 'हरी बत्ती',
  'trade-gate.outcome.green-light-description': 'शर्तें पूरी हुईं.',
  'trade-gate.outcome.no-trade': 'कोई ट्रेड नहीं',
  'trade-gate.outcome.no-trade-description': 'शर्तें पूरी नहीं हुईं.',
  'trade-gate.outcome.wait': 'इंतज़ार',
  'trade-gate.outcome.wait-description':
    'सेटअप तैयार नहीं है. अगले अवसर की प्रतीक्षा करें.',
  'settings.session-mode.trade-gate.title': 'ट्रेड गेट वर्कफ़्लोज़',
  'settings.session-mode.trade-gate.desc':
    'लाइव एंट्री जांच के लिए IF/THEN निर्णय प्रवाह बनाएं।',
  'settings.session-mode.trade-gate.delete-workflow.title':
    'ट्रेड गेट वर्कफ़्लो हटाएँ?',
  'settings.session-mode.trade-gate.delete-workflow.message':
    '"{name}" हटाएं? यह इस वर्कफ़्लो में प्रत्येक प्रश्न और शाखा को हटा देता है। इस एक्शन को वापस नहीं किया जा सकता।',
  'settings.session-mode.trade-gate.delete-workflow.confirm': 'वर्कफ़्लो हटाएँ',
  'settings.session-mode.trade-gate.name': 'वर्कफ़्लो नाम',
  'settings.session-mode.trade-gate.untitled': 'शीर्षक रहित वर्कफ़्लो',
  'settings.session-mode.trade-gate.start-node': 'प्रश्न प्रारंभ करें',
  'settings.session-mode.trade-gate.simulation.show': 'अनुकरण',
  'settings.session-mode.trade-gate.simulation.unavailable':
    'सिमुलेशन शुरू करने से पहले आरंभ प्रश्न को कम से कम एक पूर्ण परिणाम से जोड़ें।',
  'settings.session-mode.trade-gate.add-question': 'प्रश्न जोड़ें',
  'settings.session-mode.trade-gate.question': 'सवाल',
  'settings.session-mode.trade-gate.new-question-title': 'नया प्रश्न',
  'settings.session-mode.trade-gate.edit-question': 'प्रश्न संपादित करें',
  'settings.session-mode.trade-gate.question-title': 'प्रश्न का शीर्षक',
  'settings.session-mode.trade-gate.prompt': 'तत्पर',
  'settings.session-mode.trade-gate.options': 'ऑप्शंस',
  'settings.session-mode.trade-gate.option': 'विकल्प',
  'settings.session-mode.trade-gate.no-options':
    'इस प्रश्न के लिए उत्तर विकल्प जोड़ें.',
  'settings.session-mode.trade-gate.option-label': 'विकल्प लेबल',
  'settings.session-mode.trade-gate.option-target': 'ओर जाता है',
  'settings.session-mode.trade-gate.not-wired': 'अभी तक वायर्ड नहीं किया गया है',
  'settings.session-mode.trade-gate.not-wired-hint': 'कनेक्ट करने के लिए क्लिक करें',
  'settings.session-mode.trade-gate.target-group-questions': 'प्रश्न',
  'settings.session-mode.trade-gate.target-current': 'वर्तमान: {title}',
  'settings.session-mode.trade-gate.target-group-outcomes': 'परणाम',
  'settings.session-mode.trade-gate.new-question-target': '+ नया प्रश्न',
  'settings.session-mode.trade-gate.outcome-note': 'परिणाम नोट (केवल यह शाखा)',
  'settings.session-mode.trade-gate.remove-from-workflow': 'इस वर्कफ़्लो से हटाएँ',
  'settings.session-mode.trade-gate.used-in-workflows':
    '{count} वर्कफ़्लो में प्रयुक्त',
  'settings.session-mode.trade-gate.not-used': 'अभी तक उपयोग नहीं किया गया',
  'settings.session-mode.trade-gate.question-count': '{count} प्रश्न',
  'settings.session-mode.trade-gate.library-title': 'प्रश्न पुस्तकालय',
  'settings.session-mode.trade-gate.library-search': 'प्रश्न खोजें...',
  'settings.session-mode.trade-gate.library-empty':
    'कोई प्रश्न नहीं मिला. आरंभ करने के लिए एक बनाएं.',
  'settings.session-mode.trade-gate.delete-question.title': 'प्रश्न हटाएँ?',
  'settings.session-mode.trade-gate.delete-question.message':
    'प्रश्न लाइब्रेरी से "{name}" हटाएं? इस एक्शन को वापस नहीं किया जा सकता।',
  'settings.session-mode.trade-gate.delete-question.message-used':
    'प्रश्न लाइब्रेरी से "{name}" हटाएं? इसका उपयोग इसमें किया जाता है: {workflows}। उन वर्कफ़्लोज़ में इसकी शाखाएँ हटा दी जाएंगी. इस एक्शन को वापस नहीं किया जा सकता।',
  'settings.session-mode.trade-gate.delete-question.confirm': 'प्रश्न हटाएँ',
  'settings.session-mode.trade-gate.unplaced-title':
    'इस वर्कफ़्लो में, अभी तक कनेक्ट नहीं हुआ है',
  'settings.session-mode.trade-gate.flow-map': 'प्रवाह मानचित्र',
  'settings.session-mode.trade-gate.flow-fit': 'उपयुक्त',
  'settings.session-mode.trade-gate.flow-click-hint':
    'किसी कार्ड, पथ लेबल या परिणाम को संपादित करने के लिए उस पर क्लिक करें।',
  'settings.session-mode.trade-gate.no-start':
    'प्रवाह देखने के लिए एक आरंभ प्रश्न चुनें.',
  'settings.session-mode.trade-gate.no-questions':
    'इस वर्कफ़्लो को शुरू करने के लिए पहला प्रश्न जोड़ें।',
  'filter.modal.image.annotation-status': 'एनोटेशन स्थिति',
  'filter.modal.image.status.tagged': 'टैग',
  'filter.modal.image.status.untagged': 'टैग नहीं किए गए',
  'filter.modal.image.status.has-notes': 'नोट्स हैं',
  'filter.modal.image.status.no-notes': 'कोई नोट नहीं',
  'filter.modal.image.tags': 'मीडिया टैग',
  'setups.view.detail.action.gallery': 'गैलरी खोलें',
  'tradelog.mode.label': 'ट्रेड लॉग मोड',
  'tradelog.mode.trades': 'ट्रेड्स',
  'tradelog.mode.image-gallery': 'गैलरी',

  'imageGallery.empty.error.title': 'गैलरी अनुपलब्ध',
  'imageGallery.empty.no-images.title': 'अभी तक कोई मीडिया नहीं',
  'imageGallery.empty.no-images.description':
    'ट्रेड्स या रिव्यू नोट्स से जुड़ी छवियां, GIF, वीडियो और YouTube लिंक यहां स्वचालित रूप से दिखाई देंगे।',
  'imageGallery.empty.no-results.title':
    'कोई भी मीडिया इन फ़िल्टर्स से मेल नहीं खाता',
  'imageGallery.empty.no-results.description':
    'अधिक गैलरी आइटम को दृश्य में वापस लाने के लिए सक्रिय फ़िल्टर को साफ़ करने या दिनांक सीमा को बढ़ाने का प्रयास करें।',
  'imageGallery.empty.no-source.title': 'इस स्रोत में कोई मीडिया नहीं',
  'imageGallery.empty.no-source.description':
    'इस स्रोत में अभी तक गैलरी आइटम नहीं हैं। सभी मीडिया पर वापस जाएँ या कोई भिन्न स्रोत चुनें।',
  'imageGallery.empty.action.clear-filters': 'फ़िल्टर साफ़ करें',
  'imageGallery.empty.action.show-all': 'सभी मीडिया दिखाएँ',
  'imageGallery.error.load-failed': 'गैलरी लोड नहीं हो सकी.',

  'imageGallery.open-source': 'स्रोत खोलें',
  'imageGallery.image-alt': '{date} से {source} मीडिया',
  'imageGallery.privacy-blurred': 'गोपनीयता के लिए धुंधला कर दिया गया',

  'imageGallery.sort.label': 'क्रम से लगाना:',
  'imageGallery.sort.newest': 'नवीनतम',
  'imageGallery.sort.oldest': 'सबसे पुराने',
  'imageGallery.sort.best': 'सर्वश्रेष्ठ P&L',
  'imageGallery.sort.worst': 'सबसे खराब P&L',
  'imageGallery.size-aria': 'गैलरी मीडिया का आकार',
  'imageGallery.size.small': 'छोटा',
  'imageGallery.size.medium': 'मध्यम',
  'imageGallery.size.large': 'बड़ा',
  'imageGallery.view-mode-aria': 'गैलरी कार्ड समूहन',
  'imageGallery.view-mode.grouped': 'समूहीकृत',
  'imageGallery.view-mode.individual': 'व्यक्ति',
  'imageGallery.group.additional-media': '{count} अतिरिक्त मीडिया आइटम',
  'imageGallery.group.annotation-summary':
    '{total} मीडिया आइटम का {annotated} एनोटेट किया गया',
  'imageGallery.group.navigation':
    '{mediaTotal} का मीडिया {mediaCurrent} · {groupTotal} का एंट्री {groupCurrent}',
  'imageGallery.source.label': 'स्रोत:',
  'imageGallery.source.all': 'सभी मीडिया',
  'imageGallery.source.trade': 'ट्रेड्स',
  'imageGallery.source.folder': 'फ़ोल्डर',
  'imageGallery.source.reviews': 'रिव्यू',
  'imageGallery.source.drc': 'दैनिक रिव्यूज़',
  'imageGallery.source.weekly': 'साप्ताहिक रिव्यूज़',
  'imageGallery.source.monthly': 'मासिक रिव्यूज़',
  'imageGallery.source.quarterly': 'त्रैमासिक रिव्यूज़',
  'imageGallery.source.yearly': 'वार्षिक रिव्यूज़',

  'imageGallery.annotation.reviewed': 'रिव्यू हो चुका',
  'imageGallery.annotation.unreviewed': 'समीक्षा नहीं की गई',
  'imageGallery.date.unknown': 'अज्ञात तिथि',
  'imageGallery.annotation.tag': 'टैग',

  'imageGallery.annotation.editor-title': 'एनोटेट मीडिया',
  'imageGallery.annotation.editor-title-with-file': '{fileName} पर टिप्पणी करें',
  'imageGallery.annotation.tags': 'टैग्स',
  'imageGallery.annotation.tags-placeholder': 'ब्रेकआउट, A+ सेटअप, गलती',
  'imageGallery.annotation.notes': 'नोट्स',
  'imageGallery.annotation.notes-placeholder':
    'इस चार्ट से आपको भविष्य में क्या सीखना चाहिए?',
  'imageGallery.annotation.error.save-failed': 'मीडिया एनोटेशन सहेजा नहीं जा सका.',
  'imageGallery.annotation.error.load-failed':
    'मीडिया एनोटेशन लोड नहीं किया जा सका.',
  'imageGallery.annotation.saving': 'सहेजा जा रहा है...',
  'settings.gallery-folders.section': 'मीडिया गैलरी',
  'settings.gallery-folders.description':
    'ट्रेड लॉग गैलरी में इन फ़ोल्डरों से मीडिया दिखाएं।',
  'settings.gallery-folders.placeholder': 'एक फ़ोल्डर चुनें...',
  'settings.gallery-folders.add': 'जोड़ें',
  'settings.gallery-folders.remove-aria': 'गैलरी फ़ोल्डर {path} निकालें',
  'settings.gallery-folders.not-a-folder': 'मीडिया फ़ाइल के बजाय एक फ़ोल्डर चुनें.',
  'settings.gallery-folders.save-failed': 'गैलरी फ़ोल्डर सहेजने में विफल.',
  'tradelog.guide.gallery-grouping.title': 'जर्नल एंट्री द्वारा समूह मीडिया',
  'tradelog.guide.gallery-grouping.description':
    'समूहीकृत प्रत्येक ट्रेड, रिव्यू, या कॉन्फ़िगर किए गए फ़ोल्डर को एक साथ रखता है। व्यक्ति प्रत्येक मीडिया आइटम को अपने कार्ड के रूप में प्रदर्शित करता है।',
  'tradelog.guide.gallery-source-sort.title': 'मीडिया स्रोत और ऑर्डर चुनें',
  'tradelog.guide.gallery-source-sort.description':
    'सभी मीडिया, ट्रेड अनुलग्नकों, रिव्यू-नोट मीडिया, या कॉन्फ़िगर किए गए वॉल्ट फ़ोल्डरों पर ध्यान केंद्रित करने के लिए स्रोत का उपयोग करें। रिव्यू आइटम को नवीनतम से सबसे पुराने या ट्रेड प्रदर्शन के आधार पर क्रमित करें का उपयोग करें।',
  'tradelog.guide.gallery-filters.title': 'फ़िल्टर समान एंट्री बिंदु वाली गैलरी',
  'tradelog.guide.gallery-filters.description':
    'फ़िल्टर मेनू यहाँ भी उसी तरह काम करता है। गैलरी मोड में इसमें एक गैलरी सेक्शन भी होता है, जिसमें एनोटेशन स्थिति और मीडिया टैग जैसे मीडिया फ़िल्टर होते हैं।',
  'tradelog.guide.gallery-grid.title': 'करीब रिव्यू के लिए मीडिया खोलें',
  'tradelog.guide.gallery-grid.description':
    'प्रत्येक कार्ड कॉम्पैक्ट ट्रेड और रिव्यू संदर्भ दिखाते हुए मीडिया को अबाधित रखता है। किसी भी कार्ड पर क्लिक करें, या पहले दृश्यमान आइटम को पूर्णस्क्रीन खोलने के लिए अगला दबाएँ।',
  'tradelog.guide.gallery-finish.title': 'अब आप दोनों ट्रेड लॉग मोड जानते हैं',
  'tradelog.guide.gallery-finish.description':
    'जब आपको टेबल और बैच टूल की आवश्यकता हो तो ट्रेड्स का उपयोग करें। जब आप अपने जर्नल में रिव्यू छवियां, GIF, वीडियो, YouTube लिंक और एनोटेशन चाहते हैं तो गैलरी का उपयोग करें।',
  'filter.menu.whats-new.open.title': 'फ़िल्टर्स का नया मेनू',
  'filter.menu.whats-new.open.description':
    'अब सारे फ़िल्टर एक स्तरित मेनू में हैं, जिसमें ट्रेड्स को सीमित करने के दो नए तरीके हैं। इन्हें देखने के लिए इसे खोलें।',
  'filter.menu.whats-new.exclude.title': 'जो नहीं चाहिए उसे बाहर करें',
  'filter.menu.whats-new.exclude.description':
    'हर मान के साथ एक ⊘ बटन है। किसी मान को बाहर करने पर वह मान वाला हर ट्रेड हट जाता है, चाहे वह और किसी से भी मेल खाए।',
  'filter.menu.whats-new.match.title': 'कई मान कैसे मिलें, चुनें',
  'filter.menu.whats-new.match.description':
    'कई मान चुनने पर तय करें कि ट्रेड को "इनमें से कोई", "ये सभी", "केवल ये" या "बिल्कुल यही" चाहिए। टैग, सेटअप्स, गलतियों और कस्टम फ़ील्ड्स सभी में यह मिलान विकल्प है।',
  'filter.menu.whats-new.phases.title': 'चैलेंज फ़ेज़ से फ़िल्टर करें',
  'filter.menu.whats-new.phases.description':
    'एक से अधिक फ़ेज़ वाले प्रॉप अकाउंट्स अपने फ़ेज़ की सूची खोलते हैं। पूरे अकाउंट की जगह अलग-अलग फ़ेज़ चुनें।',
  'filter.menu.whats-new.done.title': 'फ़िल्टर्स में यही नया है',
  'filter.menu.whats-new.done.description':
    'यही मेनू ट्रेड लॉग, डैशबोर्ड, होम, सेटअप्स और रिव्यू में भी काम करता है। क्लिक करते ही बदलाव लागू हो जाते हैं।',
  'tradelog.guide.image-gallery-empty.intro.title': 'अभी तक कोई मीडिया नहीं',
  'tradelog.guide.image-gallery-empty.intro.description':
    'ट्रेड्स या रिव्यू नोट्स में मीडिया जोड़ें, या ट्रेडिंग सेटिंग्स में मीडिया गैलरी फ़ोल्डर कॉन्फ़िगर करें। एक बार मीडिया मौजूद हो जाने पर, Journalit फुलस्क्रीन रिव्यू, टैग और नोट्स के लिए पूरी गैलरी गाइड दिखाएगा।',

  'filter.modal.section.image-gallery': 'गैलरी',
  'filter.modal.session-tags.placeholder': 'सत्र टैग',
  'filter.modal.session-tags.none-found': 'कोई सत्र टैग नहीं मिला',

  'home.mode.overview': 'ओवरव्यू',
  'home.mode.dashboard': 'डैशबोर्ड',
  'home.mode.aria': 'होम मोड स्विच करें',
  'home.filters.period': 'अवधि',
  'home.filters.trade-type': 'ट्रेड प्रकार',
  'home.filters.accounts': 'अकाउंट्स',
  'home.filters.back': 'वापस',
  'filter.reset': 'फ़िल्टर्स रीसेट करें',
  'filter.menu.title': 'इसके अनुसार फ़िल्टर करें',
  'filter.menu.accounts': 'खाते',
  'filter.menu.tickers': 'टिकर',
  'filter.menu.setups': 'सेटअप',
  'filter.menu.tags': 'टैग',
  'filter.menu.mistakes': 'गलतियाँ',
  'filter.menu.trade-type': 'ट्रेड प्रकार',
  'filter.menu.status': 'स्थिति',
  'filter.menu.direction': 'दिशा',
  'filter.menu.review-status': 'समीक्षा स्थिति',
  'filter.menu.rating': 'रेटिंग',
  'filter.menu.rating.unrated': 'बिना रेटिंग',
  'filter.menu.status.cancelled': 'रद्द',
  'filter.menu.included-count': '{count} शामिल',
  'filter.menu.excluded-count': '{count} बाहर',
  'filter.menu.search': 'खोजें',
  'filter.menu.no-matches': 'कोई मिलान नहीं',
  'filter.menu.no-options': 'अभी फ़िल्टर करने के लिए कुछ नहीं',
  'filter.menu.clear': 'साफ़ करें',
  'filter.menu.match.label': 'मिलान',
  'filter.menu.match.any': 'इनमें से कोई',
  'filter.menu.match.all': 'ये सभी',
  'filter.menu.match.only': 'केवल ये',
  'filter.menu.match.exact': 'बिल्कुल यही',
  'filter.menu.match.hint.any': 'कम से कम एक चुने गए मान वाले ट्रेड।',
  'filter.menu.match.hint.all': 'हर चुने गए मान वाले ट्रेड। अन्य मान भी हो सकते हैं।',
  'filter.menu.match.hint.only': 'ऐसे ट्रेड जिनके सभी मान चुने गए मानों में से हैं।',
  'filter.menu.match.hint.exact': 'ठीक चुने गए मानों वाले ट्रेड, न कम न ज़्यादा।',
  'filter.menu.match.no-value-any-only': 'केवल “इनमें से कोई” के साथ',
  'filter.menu.exclude-value': '{label} बाहर रखें',
  'filter.menu.match.badge.all': 'सभी',
  'filter.menu.match.badge.only': 'केवल',
  'filter.menu.match.badge.exact': 'बिल्कुल',
  'home.guide.modes.title': 'एक और बात: डैशबोर्ड',
  'home.guide.modes.description':
    'अवलोकन और डैशबोर्ड इस पृष्ठ को साझा करते हैं। अपने प्रदर्शन आँकड़ों का संक्षिप्त दौरा जारी रखने के लिए अभी डैशबोर्ड पर स्विच करें।',
  'home.guide.whats-new.mode.title': 'एक होम, दो मोड',
  'home.guide.whats-new.mode.description':
    'अवलोकन और डैशबोर्ड अब एक पृष्ठ साझा करते हैं। लेआउट खोए बिना यहां मोड स्विच करें या पोजीशन स्क्रॉल करें।',
  'home.guide.whats-new.filters.title': 'होम फ़िल्टर्स एक ही स्थान पर हैं',
  'home.guide.whats-new.filters.description':
    'कॉम्पैक्ट स्तरित मेनू से अवधि, ट्रेड प्रकार, या अकाउंट चुनने के लिए फ़िल्टर बटन खोलें।',
  'home.guide.whats-new.done.title': 'आपका कार्यक्षेत्र संदर्भ में रहता है',
  'home.guide.whats-new.done.description':
    'गहन विश्लेषण के लिए अपने व्यक्तिगत विजेट्स और डैशबोर्ड के लिए अवलोकन का उपयोग करें। प्रत्येक मोड अपना स्वयं का फ़िल्टर्स और लेआउट रखता है।',

  'dashboard.conversion.requires-conversion':
    'बहु-मुद्रा P&L चार्ट को विनिमय-दर रूपांतरण की आवश्यकता होती है।',

  'home.widget.streak.kind.trade-outcome': 'ट्रेड परिणाम',
  'home.widget.streak.kind.trade-review': 'ट्रेड रिव्यू',
  'home.widget.streak.kind.drc-review': 'DRC रिव्यू',
  'home.widget.streak.kind.weekly-review': 'साप्ताहिक रिव्यू',
  'home.widget.streak.kind.monthly-review': 'मासिक रिव्यू',
  'home.widget.streak.configure': 'स्ट्रीक प्रकार चुनें',
  'home.widget.streak.configure-aria': '{kind} स्ट्रीक कॉन्फ़िगर करें',
  'home.widget.streak.no-review-streak': 'कोई सक्रिय रिव्यू लकीर नहीं',
  'home.widget.streak.start-reviewing': 'एक स्ट्रीक बनाने के लिए रिव्यू शुरू करें',
  'home.widget.streak.keep-reviewing': 'जारी रखने के लिए रिव्यू करते रहें',
  'home.widget.streak.reviewed-trades-in-a-row.one':
    'एक पंक्ति में रिव्यू किया गया ट्रेड',
  'home.widget.streak.reviewed-trades-in-a-row.few':
    'एक पंक्ति में रिव्यू किए गए ट्रेड्स',
  'home.widget.streak.reviewed-trades-in-a-row.many':
    'एक पंक्ति में रिव्यू किए गए ट्रेड्स',
  'home.widget.streak.reviewed-trades-in-a-row.other':
    'एक पंक्ति में रिव्यू किए गए ट्रेड्स',
  'home.widget.streak.reviewed-days-in-a-row.one':
    'एक पंक्ति में रिव्यू किया गया दिन',
  'home.widget.streak.reviewed-days-in-a-row.few': 'एक पंक्ति में रिव्यू किए गए दिन',
  'home.widget.streak.reviewed-days-in-a-row.many': 'एक पंक्ति में रिव्यू किए गए दिन',
  'home.widget.streak.reviewed-days-in-a-row.other':
    'एक पंक्ति में रिव्यू किए गए दिन',
  'home.widget.streak.reviewed-weeks-in-a-row.one':
    'एक पंक्ति में रिव्यू किया गया सप्ताह',
  'home.widget.streak.reviewed-weeks-in-a-row.few':
    'एक पंक्ति में रिव्यू किए गए सप्ताह',
  'home.widget.streak.reviewed-weeks-in-a-row.many':
    'एक पंक्ति में रिव्यू किए गए सप्ताह',
  'home.widget.streak.reviewed-weeks-in-a-row.other':
    'एक पंक्ति में रिव्यू किए गए सप्ताह',
  'home.widget.streak.reviewed-months-in-a-row.one':
    'एक पंक्ति में रिव्यू किया गया महीना',
  'home.widget.streak.reviewed-months-in-a-row.few':
    'एक पंक्ति में रिव्यू किए गए महीने',
  'home.widget.streak.reviewed-months-in-a-row.many':
    'एक पंक्ति में रिव्यू किए गए महीने',
  'home.widget.streak.reviewed-months-in-a-row.other':
    'एक पंक्ति में रिव्यू किए गए महीने',
  'home.widget.streak.missed-trades.one':
    'आपके पिछले रिव्यू के बाद से {count} ट्रेड छूट गया',
  'home.widget.streak.missed-trades.few':
    'आपके पिछले रिव्यू के बाद से {count} ट्रेड्स छूट गए',
  'home.widget.streak.missed-trades.many':
    'आपके पिछले रिव्यू के बाद से {count} ट्रेड्स छूट गए',
  'home.widget.streak.missed-trades.other':
    'आपके पिछले रिव्यू के बाद से {count} ट्रेड्स छूट गए',
  'home.widget.streak.missed-days.one':
    'आपके पिछले रिव्यू के बाद से {count} दिन छूट गया',
  'home.widget.streak.missed-days.few':
    'आपके पिछले रिव्यू के बाद से {count} दिन छूट गए',
  'home.widget.streak.missed-days.many':
    'आपके पिछले रिव्यू के बाद से {count} दिन छूट गए',
  'home.widget.streak.missed-days.other':
    'आपके पिछले रिव्यू के बाद से {count} दिन छूट गए',
  'home.widget.streak.missed-weeks.one':
    'आपके पिछले रिव्यू के बाद से {count} सप्ताह छूट गया',
  'home.widget.streak.missed-weeks.few':
    'आपके पिछले रिव्यू के बाद से {count} सप्ताह छूट गए',
  'home.widget.streak.missed-weeks.many':
    'आपके पिछले रिव्यू के बाद से {count} सप्ताह छूट गए',
  'home.widget.streak.missed-weeks.other':
    'आपके पिछले रिव्यू के बाद से {count} सप्ताह छूट गए',
  'home.widget.streak.missed-months.one':
    'आपके पिछले रिव्यू के बाद से {count} महीना छूट गया',
  'home.widget.streak.missed-months.few':
    'आपके पिछले रिव्यू के बाद से {count} महीने छूट गए',
  'home.widget.streak.missed-months.many':
    'आपके पिछले रिव्यू के बाद से {count} महीने छूट गए',
  'home.widget.streak.missed-months.other':
    'आपके पिछले रिव्यू के बाद से {count} महीने छूट गए',
  'trade-sync.quick.started': 'सक्षम ट्रेड स्रोत सिंक हो रहे हैं…',
  'trade-sync.quick.running': 'सिंक हो रहा है…',
  'trade-sync.quick.offline':
    'ट्रेड सिंक के लिए इंटरनेट कनेक्शन आवश्यक है। ऑनलाइन होने पर फिर प्रयास करें।',
  'trade-sync.quick.no-sources':
    'कोई सक्षम ट्रेड सिंक स्रोत नहीं मिला। सेटिंग्स में Trade Sync कॉन्फ़िगर करें।',
  'trade-sync.quick.complete':
    'ट्रेड सिंक पूरा: {sources} स्रोत सिंक हुए और {imported} ट्रेड आयात या अपडेट हुए।',
  'trade-sync.quick.partial':
    'ट्रेड सिंक समस्याओं के साथ पूरा हुआ: {total} में से {completed} स्रोत पूरे हुए और {imported} ट्रेड आयात या अपडेट हुए।',
  'trade-sync.quick.failed':
    '{sources} स्रोतों के लिए ट्रेड सिंक पूरा नहीं हो सका। अपनी Trade Sync सेटिंग्स जाँचें और फिर प्रयास करें।',
  'navigation.items.nav-sync-trades': 'ट्रेड सिंक करें',
  'command.sync-trades-now': 'ट्रेड सिंक करें',
  'home.quick-links.sync-trades': 'ट्रेड सिंक करें',
  'trade-sync.quick.not-ready':
    'अभी कोई सक्षम ट्रेड सिंक स्रोत तैयार नहीं है। चल रहे सिंक के पूरा होने की प्रतीक्षा करें या Trade Sync सेटिंग्स जाँचें।',
  'trade-sync.quick.mapping-required':
    '{imported} ट्रेड आयात या अपडेट किए गए। सेटिंग्स → Trade Sync में {providers} के लिए अकाउंट मैपिंग पूरी करें, फिर दोबारा कोशिश करें।',
  'trade-handoff.action.view-trades-count.one': '{count} ट्रेड देखें',
  'trade-handoff.action.view-trades-count.few': '{count} ट्रेड देखें',
  'trade-handoff.action.view-trades-count.many': '{count} ट्रेड देखें',
  'trade-handoff.action.view-trades-count.other': '{count} ट्रेड देखें',
  'trade-handoff.action.review-now': 'अभी समीक्षा करें',
  'trade-handoff.action.open-period': '{period} समीक्षा खोलें',
  'trade-handoff.review.creation-disabled':
    'वह समीक्षा मौजूद नहीं है और स्वचालित समीक्षा निर्माण अक्षम है।',
  'trade-handoff.review.open-failed': 'वह समीक्षा नहीं खोली जा सकी।',
  'trade-handoff.trades.open-failed': 'ट्रेड लॉग नहीं खोला जा सका।',
  'trade-handoff.scope.label':
    '{accounts} के लिए नवीनतम ऑपरेशन के {trades} दिखाए जा रहे हैं',
  'trade-handoff.scope.exit': 'ऑपरेशन दृश्य से बाहर निकलें',
  'trade-handoff.trade-count.one': '{count} ट्रेड',
  'trade-handoff.trade-count.few': '{count} ट्रेड',
  'trade-handoff.trade-count.many': '{count} ट्रेड',
  'trade-handoff.trade-count.other': '{count} ट्रेड',
  'trade-handoff.title.sync': 'सिंक्रनाइज़ेशन पूर्ण',
  'trade-handoff.summary.import-complete': '{trades} आयात किए गए',
  'trade-handoff.summary.update-complete': '{trades} अपडेट किए गए',
  'trade-handoff.summary.update-partial': '{trades} समस्याओं के साथ अपडेट किए गए',
  'trade-handoff.summary.mixed-complete':
    '{imported} आयात किए गए · {updated} अपडेट किए गए',
  'trade-handoff.summary.mixed-partial':
    '{imported} आयात किए गए · {updated} अपडेट किए गए, समस्याओं के साथ',
  'trade-handoff.summary.import-partial': '{trades} समस्याओं के साथ आयात किए गए',
  'trade-handoff.summary.import-provider-partial':
    '{trades} आयात किए गए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-handoff.summary.update-provider-partial':
    '{trades} अपडेट किए गए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-handoff.summary.mixed-provider-partial':
    '{imported} आयात किए गए · {updated} अपडेट किए गए · सिंक आंशिक रूप से पूरा हुआ',
  'trade-handoff.periods.choose': 'दूसरी समीक्षा अवधि चुनें',
  'trade-handoff.periods.recommended': 'अनुशंसित',
  'trade-handoff.action.dismiss': 'हाल का ट्रेड परिणाम हटाएँ',
  'sample.action.try': 'नमूना जर्नल आज़माएँ',
  'sample.action.reset': 'नमूना रीसेट करें',
  'sample.popout.title': 'नमूना जर्नल',
  'sample.popout.action.exit': 'बाहर निकलें',
  'sample.popout.description': 'यहाँ किए गए बदलाव केवल अभ्यास के लिए हैं।',
  'sample.popout.closed': 'अभ्यास जर्नल सहेजा और बंद किया गया।',
  'sample.popout.recovery': 'अभ्यास जर्नल को पुनर्प्राप्त करना होगा।',
  'sample.notice.sync-blocked':
    'आप काल्पनिक नमूना डेटा संपादित कर रहे हैं। बैकएंड सिंक रुका हुआ है।',
  'sample.notice.folder-locked':
    'सैंपल जर्नल सक्रिय होने पर जर्नल फ़ोल्डर बदला नहीं जा सकता।',
  'sample.empty.description':
    'अपने जर्नल की फ़ाइलें या सेटिंग बदले बिना भरे हुए काल्पनिक जर्नल को देखें।',
  'sample.progress.creating':
    'नमूना जर्नल बनाया जा रहा है: {total} में से {completed} आइटम',
  'sample.progress.removing':
    'नमूना जर्नल हटाया जा रहा है: {total} में से {completed} आइटम',
  'sample.progress.verifying': 'नमूना जर्नल की जाँच: {total} में से {completed} आइटम',
  'sample.exit.title': 'नमूना जर्नल से बाहर निकलें?',
  'sample.exit.remove-warning':
    'हटाने पर प्रमाणित नमूना फ़ाइलों में किए गए बदलाव मिट जाएंगे। जिन फ़ाइलों का नमूना स्वामित्व प्रमाणित नहीं है, वे सुरक्षित रहेंगी।',
  'sample.exit.remove': 'बाहर निकलें और हटाएँ',
  'sample.reset.title': 'नमूना जर्नल रीसेट करें?',
  'sample.reset.message':
    'यह हर नमूना फ़ाइल और केवल नमूने वाली सेटिंग को मूल काल्पनिक पैक में पुनर्स्थापित करता है।',
  'sample.reset.warning': 'नमूना जर्नल में आपके बदलाव हटा दिए जाएँगे।',
  'sample.collision.title': 'नमूना फ़ोल्डर पहले से मौजूद है',
  'sample.collision.message':
    'Journalit मौजूदा फ़ोल्डर को अधिलेखित नहीं करेगा। इसके बजाय नमूना जर्नल “{path}” पर बनाएँ?',
  'sample.collision.confirm': 'उपलब्ध फ़ोल्डर उपयोग करें',
  'sample.notice.ready': 'नमूना जर्नल तैयार है।',
  'sample.notice.reset': 'नमूना जर्नल पुनर्स्थापित किया गया।',
  'sample.notice.reset-preserved':
    'नमूना जर्नल पुनर्स्थापित किया गया। बिना प्रमाणित स्वामित्व वाली {count} फ़ाइलें सुरक्षित रखी गईं।',
  'sample.notice.removed': 'नमूना जर्नल हटा दिया गया।',
  'sample.notice.removed-preserved':
    'नमूना जर्नल हटा दिया गया। बिना प्रमाणित स्वामित्व वाली {count} फ़ाइलें सुरक्षित रखी गईं।',
  'sample.notice.error': 'नमूना जर्नल कार्रवाई विफल।',
  'command.open-sample-journal': 'नमूना जर्नल खोलें',
  'command.exit-sample-journal': 'नमूना जर्नल से बाहर निकलें',
  'command.reset-sample-journal': 'नमूना जर्नल रीसेट करें',
  'sample.notice.busy': 'नमूना जर्नल की एक अन्य कार्रवाई पहले से जारी है।',
  'account.profiles.no-matching-phase': 'इन फर्म नियमों में कोई मेल खाता फेज नहीं है।',
  'account.profiles.history-unchanged': 'पिछला इतिहास अपरिवर्तित रहता है।',
  'account.profiles.notice-title': 'फर्म के अपडेटेड नियम उपलब्ध हैं',
  'account.profiles.notice-description':
    'फर्म के प्रकाशित नियम इस अकाउंट पर सेव नियमों से अलग हैं। आपके अकाउंट के नियम नहीं बदले हैं।',
  'account.profiles.review-changes': 'बदलाव रिव्यू करें',
  'account.profiles.check-failed': 'नियम अपडेट जाँचे नहीं जा सके।',
  'account.profiles.retry': 'पुनः प्रयास करें',
  'account.profiles.source-changed':
    'यह समीक्षा खुली रहते हुए फर्म के नियम बदल गए। लागू करने से पहले समीक्षा दोबारा खोलें।',
  'account.profiles.retain': 'वर्तमान नियम रखें',
  'account.profiles.not-configured': 'कॉन्फ़िगर नहीं',
  'account.profiles.no-rule-changes':
    'इस फेज के लिए कोई नियम या पेआउट-पॉलिसी अंतर नहीं है।',
  'account.profiles.accept': 'अपडेट लागू करें',
  'account.profiles.cached':
    'कैश किए गए फर्म नियम उपयोग हो रहे हैं; नवीनतम नियम जाँचे नहीं जा सके।',
  'account.profiles.account-phase': 'अकाउंट फेज',
  'account.profiles.choose': 'सेव किए नियम चुनें',
  'account.profiles.completed': 'पूर्ण फेज अपने मूल नियम रखते हैं।',
  'account.profiles.confirm': 'ये नियम मेरे अकाउंट पर लागू होते हैं।',
  'account.profiles.currency':
    'लागू करने से पहले इन नियमों से मेल खाती अकाउंट मुद्रा चुनें।',
  'account.profiles.current': 'वर्तमान अकाउंट नियम',
  'account.profiles.custom-transition': 'कस्टम ट्रांज़िशन शर्तें',
  'account.profiles.cycle-start': 'पेआउट चक्र शुरुआत (स्थानीय समय)',
  'account.profiles.delete-help':
    'ये सेव किए नियम हटाएँ? जो अकाउंट पहले से इनका उपयोग करते हैं वे नहीं बदलेंगे।',
  'account.profiles.effective': 'प्रभावी से (स्थानीय समय)',
  'account.profiles.correction-title': 'कैटलॉग सुधार',
  'account.profiles.correction-source': 'नियम स्रोत',
  'account.profiles.correction-period': 'प्रभावित इतिहास',
  'account.profiles.correction-history': 'नियमों में सुधार',
  'account.profiles.correction-before': 'पहले',
  'account.profiles.correction-after': 'बाद में',
  'account.profiles.correction-stale':
    'अकाउंट इतिहास बदल गया। सुधार लागू करने से पहले यह रिव्यू फिर खोलें।',
  'account.profiles.correction-effect': 'इस खाते पर प्रभाव',
  'account.profiles.not-failed': 'फेल नहीं',
  'account.profiles.correction-consent': 'इतिहास पुनर्गणना करें',
  'account.profiles.correction-consent-help':
    'प्रभावित इतिहास के लिए इस चरण के नियम बदलता है और उसका परिणाम फिर से जाँचता है। ट्रेड और भुगतान नहीं बदलते।',
  'account.profiles.correction-period-open': '{date} से',
  'account.profiles.correction-details': 'विवरण',
  'account.profiles.correction-apply': 'सुधार लागू करें',
  'account.profiles.purchase-date': 'मूल खरीद तिथि',
  'account.profiles.save-purchase': 'खरीद तिथि सहेजें',
  'account.profiles.purchase-needed':
    'इन शर्तों की जाँच के लिए मूल खरीद तिथि दर्ज करें।',
  'account.profiles.purchase-excluded': 'यह खरीद अपनी मौजूदा शर्तें रखती है।',
  'account.profiles.purchase-uncertain':
    'लागूता की पुष्टि फर्म से ज़रूरी है। नियम अपरिवर्तित रहते हैं।',
  'account.profiles.initial-terms':
    'ये शर्तें खरीद से या इस फेज से पहले लागू होती हैं। प्रारंभिक सेटअप अलग से रिव्यू करें; इतिहास अपरिवर्तित रहता है।',
  'account.profiles.announcement': 'फर्म घोषणा',
  'account.profiles.firm-effective': 'फर्म-पुष्ट प्रभावी तिथि',
  'account.profiles.published-date': 'प्रकाशित प्रभावी तिथि',
  'account.profiles.applicability-checking': 'लागूता जाँची जा रही है…',
  'account.profiles.error': 'नियम सेव नहीं हो सके। मान जाँचें और फिर से प्रयास करें।',
  'account.profiles.floor': 'ट्रांज़िशन पर ड्रॉडाउन फ्लोर',
  'account.profiles.history': 'नियम इतिहास',
  'account.profiles.history-help':
    'पुराने नियम सुरक्षित रहते हैं। किसी संस्करणित फेज को बदलने के लिए नियम अपडेट की समीक्षा करें का उपयोग करें; इतिहास की सुरक्षा के लिए सीधा संपादन लॉक है।',
  'account.profiles.incoming': 'फर्म के आने वाले नियम',
  'account.profiles.independent':
    'सेव किए नियम इस वॉल्ट में ही स्थानीय हैं। इन्हें लागू करने से अकाउंट पर एक स्वतंत्र कॉपी बनती है; नया संशोधन सेव करने से मौजूदा अकाउंट कभी नहीं बदलते।',
  'account.profiles.keep-local': 'मेरे रखें:',
  'account.profiles.keep-payout': 'वर्तमान पेआउट पॉलिसी रखें',
  'account.profiles.library': 'मेरे सेव किए नियम',
  'account.profiles.locked': 'ड्रॉडाउन फ्लोर पहले से लॉक है',
  'account.profiles.missing': 'ये सेव किए नियम अब मौजूद नहीं हैं।',
  'account.profiles.peak': 'ले जाया गया पीक बैलेंस',
  'account.profiles.review': 'नियम अपडेट की समीक्षा करें',
  'account.profiles.save-new': 'ये नियम सेव करें',
  'account.profiles.saved': 'मेरे सेव किए नियम में सेव किया गया।',
  'account.profiles.update-saved': 'सेव किए नियम अपडेट करें',
  'account.profiles.delete-saved': 'सेव किए नियम हटाएँ',
  'account.profiles.save-revision': 'चुने गए नियमों के नए संशोधन के रूप में सेव करें',
  'account.profiles.source-phase': 'फर्म नियमों का फेज',
  'account.profiles.transition-help':
    'कोई सत्यापित ट्रांज़िशन डिफ़ॉल्ट नहीं दिए गए। फर्म-पुष्ट शर्तें दर्ज करें: फ्लोर, पीक और पेआउट चक्र शुरुआत। इन्हें कस्टम चिह्नित किया जाता है। फेज लाभ और आजीवन पेआउट संख्या बनी रहती है; पुराने ट्रेड अपने मूल नियम रखते हैं।',
  'account.profiles.transition-source': 'फर्म पुष्टि या संदर्भ',
  'account.profiles.link-intro':
    'इस चैलेंज को उसकी फर्म के नियमों से लिंक करें, फर्म जब इन्हें बदलेगी तो Journalit आपको बताएगा। पहले आप देखेंगे कि ये इस अकाउंट के नियमों से कैसे अलग हैं; लागू करने तक कुछ नहीं बदलता।',
  'account.profiles.link-title': 'फर्म के नियमों से लिंक करें',
  'account.profiles.choose-source': 'फर्म के नियम चुनें',
  'form.field.prop-challenge-phase': 'फेज: {name}',
  'form.field.prop-challenge-phase.none': 'इस समय कोई फेज नहीं',
  'dashboard.filter.accounts.phase-now': 'अभी',
  'home.widget.eval-roi.name': 'इवैल आरओआई',
  'home.widget.mistakes-clean.name': 'साफ़ ट्रेड',
  'home.widget.mistakes-clean.description':
    'आपके पिछले 25 ट्रेड में बिना गलती वाले ट्रेड का हिस्सा और आपकी सबसे आम गलती',
  'home.widget.mistakes-clean.title': 'साफ़ ट्रेड',
  'home.widget.mistakes-clean.window': 'पिछले {count} ट्रेड',
  'home.widget.mistakes-clean.clean': 'साफ़',
  'home.widget.mistakes-clean.change': '{change}%',
  'home.widget.mistakes-clean.most-frequent': 'सबसे आम गलती:',
  'home.widget.mistakes-clean.strip-label':
    'पिछले {total} ट्रेड में से {clean} बिना गलती, सबसे पुराना पहले',
  'home.widget.mistakes-clean.empty-trades': 'अभी कोई ट्रेड नहीं',
  'home.widget.mistakes-clean.empty-mistakes':
    'साफ़ ट्रेड ट्रैक करने के लिए अपने ट्रेड पर गलतियाँ टैग करें',
  'home.widget.mistakes-clean.unable-to-load': 'गलतियाँ लोड नहीं हो सकीं',
  'home.widget.challenge-alerts.name': 'चैलेंज अलर्ट',
  'home.widget.challenge-alerts.description':
    'विफल, पास या भुगतान-योग्य प्रॉप खाते',
  'home.widget.eval-roi.description': 'प्रॉप चैलेंज शुल्क बनाम प्राप्त भुगतान',
  'account.header.back-to-dashboard': 'डैशबोर्ड पर वापस',
  'account.header.warning.trades-before-phase.one':
    'फेज 1 शुरू होने से पहले {count} ट्रेड मिला',
  'account.header.warning.trades-before-phase.few':
    'फेज 1 शुरू होने से पहले {count} ट्रेड्स मिले',
  'account.header.warning.trades-before-phase.many':
    'फेज 1 शुरू होने से पहले {count} ट्रेड्स मिले',
  'account.header.warning.trades-before-phase.other':
    'फेज 1 शुरू होने से पहले {count} ट्रेड्स मिले',
  'account.header.warning.earliest-trade-phase':
    'सबसे पहला ट्रेड: {date}। फेज शुरू होने से पहले के ट्रेड चैलेंज में नहीं गिने जाते।',
  'account.header.notice.phase-start-updated':
    'फेज 1 की शुरुआत {date} पर स्थानांतरित',
  'account.header.warning.fix-phase-start.aria': 'फेज 1 शुरुआत ठीक करें',
  'account.settings.section.challenge-stages.title': 'चैलेंज स्टेज',
  'account.settings.section.challenge-stages.desc':
    'चैलेंज इस स्टेज पर पहुँचने पर लागू अकाउंट प्रकार।',
  'account.settings.section.challenge-stages.no-change': 'कोई बदलाव नहीं',
  'account.settings.section.challenge-stages.aria': '{stage} के लिए अकाउंट प्रकार',
  'account-dashboard.challenges.empty.title': 'अभी कोई चैलेंज नहीं',
  'account-dashboard.challenges.empty.message':
    'प्रॉप-फर्म चैलेंज को फेज, नियमों और पेआउट के साथ एक अकाउंट के रूप में ट्रैक करें।',
  'account-dashboard.challenges.empty.create': 'नया चैलेंज',
  'account-dashboard.challenges.empty.setup': 'मौजूदा अकाउंट सेट अप करें',
  'account-dashboard.guide.main.settings-stages.title':
    'चैलेंज स्टेज अकाउंट प्रकार सेट कर सकते हैं',
  'account-dashboard.guide.main.settings-stages.description':
    'चैलेंज इवैल्यूएशन, सिम फंडेड या लाइव फंडेड पर पहुँचने पर लागू अकाउंट प्रकार चुनें। प्रकार ज्यों का त्यों रखने के लिए स्टेज को कोई बदलाव नहीं पर छोड़ें।',
  'account-dashboard.guide.whats-new.prop-challenges.intro.title':
    'नया: प्रॉप फर्म चैलेंज',
  'account-dashboard.guide.whats-new.prop-challenges.intro.description':
    'अब एक अकाउंट प्रॉप फर्म चैलेंज ट्रैक कर सकता है: उसके फेज, फर्म के नियम और आपके पेआउट।',
  'account-dashboard.guide.whats-new.prop-challenges.enable.title':
    'नया चैलेंज शुरू करें',
  'account-dashboard.guide.whats-new.prop-challenges.enable.description':
    'अकाउंट बनाते समय प्रॉप फर्म चैलेंज चालू करें और अपनी फर्म चुनें। उसके नियम आपके लिए भर दिए जाते हैं।',
  'account-dashboard.guide.whats-new.prop-challenges.mode.title':
    'अपने सभी चैलेंज देखें',
  'account-dashboard.guide.whats-new.prop-challenges.mode.description':
    'सभी चैलेंज की प्रगति, पास दर, लागत और पेआउट देखने के लिए चैलेंज पर स्विच करें।',
  'account-dashboard.prop.metrics.pass-rate': 'पास दर',
  'account-dashboard.prop.metrics.costs': 'चैलेंज लागत',
  'account-dashboard.prop.metrics.net': 'नेट',
  'account-dashboard.mode.selector': 'अकाउंट डैशबोर्ड मोड',
  'account-dashboard.mode.account-overview': 'अवलोकन',
  'account-dashboard.mode.challenges': 'चैलेंज',
  'account-dashboard.prop.metrics.active': 'सक्रिय चैलेंज',
  'account-dashboard.prop.economics.title': 'इकोनॉमिक्स',
  'account-dashboard.prop.economics.roi': 'आरओआई',
  'account-dashboard.prop.economics.roi-no-cost': 'कोई लागत नहीं',
  'account-dashboard.prop.economics.average-cost-per-attempt':
    'प्रति प्रयास औसत लागत',
  'account-dashboard.prop.economics.cost-per-funded-account':
    'प्रति फंडेड अकाउंट लागत',
  'account-dashboard.prop.economics.payout-conversion': 'पेआउट रूपांतरण',
  'account-dashboard.prop.insights.title': 'चैलेंज इनसाइट',
  'account-dashboard.prop.phases.title': 'फेज इनसाइट',
  'account-dashboard.prop.phases.phase': 'फेज',
  'account-dashboard.prop.phases.average-duration': 'औसत अवधि',
  'account-dashboard.prop.phases.show-more': '{count} और दिखाएँ',
  'account-dashboard.prop.phases.show-fewer': 'कम दिखाएँ',
  'account-dashboard.prop.tooltip.open-explanation': '{metric} समझाएँ',
  'account-dashboard.prop.tooltip.calculation-unavailable':
    'अभी पर्याप्त पूर्ण डेटा नहीं',
  'account-dashboard.prop.tooltip.pass-rate.description':
    'पूर्ण चैलेंज में से पास हुए चैलेंज का हिस्सा। सक्रिय चैलेंज और बिना परिणाम वाले संग्रहीत चैलेंज शामिल नहीं हैं।',
  'account-dashboard.prop.tooltip.pass-rate.formula': 'पास चैलेंज ÷ पूर्ण चैलेंज × 100',
  'account-dashboard.prop.tooltip.roi.description':
    'चैलेंज लागत के सापेक्ष नेट पेआउट रिटर्न (पेआउट माइनस चैलेंज लागत)। आरओआई तभी गणना होता है जब सभी शामिल चैलेंज एक ही मुद्रा उपयोग करें।',
  'account-dashboard.prop.tooltip.roi.formula':
    '(पेआउट − चैलेंज लागत) ÷ चैलेंज लागत × 100',
  'account-dashboard.prop.tooltip.roi.no-cost':
    'इन चैलेंज की कोई लागत नहीं थी, इसलिए भाग देने के लिए कोई लागत आधार नहीं है। शुद्ध रिटर्न {payouts} के पेआउट हैं।',
  'account-dashboard.prop.tooltip.average-cost.description':
    'प्रत्येक प्रयास की औसत चैलेंज लागत, प्रत्येक मुद्रा के लिए अलग गणना।',
  'account-dashboard.prop.tooltip.average-cost.formula':
    'चैलेंज लागत ÷ कुल चैलेंज प्रयास',
  'account-dashboard.prop.tooltip.funded-cost.description':
    'प्रत्येक पास चैलेंज के लिए आवश्यक औसत चैलेंज लागत, प्रत्येक मुद्रा के लिए अलग गणना।',
  'account-dashboard.prop.tooltip.funded-cost.formula': 'चैलेंज लागत ÷ पास चैलेंज',
  'account-dashboard.prop.tooltip.payout-conversion.description':
    'पास चैलेंज में से कम से कम एक पेआउट वाले चैलेंज का हिस्सा।',
  'account-dashboard.prop.tooltip.payout-conversion.formula':
    'पेआउट वाले पास चैलेंज ÷ पास चैलेंज × 100',
  'account-dashboard.prop.tabs.phases': 'फेज',
  'account-dashboard.prop.tabs.firms': 'फर्म्स',
  'account-dashboard.prop.firms.firm': 'फर्म',
  'account-dashboard.prop.firms.attempts': 'प्रयास',
  'account-dashboard.prop.phases.most-failed': 'सबसे अधिक फेल',
  'account-dashboard.prop.phases.days': '{count} दिन',
  'account-dashboard.prop.phases.empty': 'अभी कोई पूर्ण फेज नहीं',
  'account.metrics.total-account-costs': 'अनुमानित कुल लागत',
  'account.metrics.total-costs': 'कुल लागत',
  'account.metrics.one-time-costs': 'एकमुश्त लागत',
  'account.metrics.recurring-costs-to-date': 'अब तक की आवर्ती लागत',
  'account.metrics.monthly-cost': 'मासिक लागत',
  'account.challenge.toggle.label': 'प्रॉप फर्म चैलेंज',
  'account.challenge.toggle.help':
    'इस अकाउंट के लिए मूल्यांकन चरण, फर्म के नियम और भुगतान ट्रैक करें।',
  'account.prop-challenge.title': 'प्रॉप चैलेंज',
  'account.prop-challenge.identity': 'चैलेंज पहचान',
  'account.prop-challenge.prefill.heading-link': 'अपनी फर्म से प्रीफ़िल करें',
  'account.prop-challenge.prefill.updates-link': 'फर्म के नियम अपडेट रखें',
  'account.prop-challenge.prefill.updates-link-firm': '{firm} के नियम अपडेट रखें',
  'account.prop-challenge.prefill.phase-link': 'PRO से नियम पहले से भरें',
  'account.prop-challenge.prefill.phase-link-firm':
    'PRO से {firm} के नियम पहले से भरें',
  'account.prop-challenge.prefill.heading-link-firms':
    '{firms} +{count} और, PRO के साथ नियम प्रीफ़िल',
  'account.prop-challenge.prefill.heading-link-firms-all':
    '{firms}, PRO के साथ नियम प्रीफ़िल',
  'account.prop-challenge.prefill.match':
    'हमारे पास {firm} है: {count} चैलेंज, नियम तैयार',
  'account.prop-challenge.rules.empty':
    'अभी कोई नियम नहीं जोड़े गए। इस फेज को परिभाषित करने के लिए नियम जोड़ें का उपयोग करें।',
  'account.prop-challenge.rules': 'नियम',
  'account.prop-challenge.costs.empty': 'अभी कोई लागत नहीं जोड़ी गई।',
  'account.prop-challenge.challenge-name': 'चैलेंज नाम',
  'account.prop-challenge.challenge-name-placeholder': 'उदा. 25K इवैल्यूएशन',
  'account.prop-challenge.firm-name': 'फर्म नाम',
  'account.prop-challenge.firm-name-placeholder': 'उदा. Apex Trader Funding',
  'account.prop-challenge.profile.title': 'फर्म के नियम लागू करें',
  'account.prop-challenge.profile.firm': 'फर्म',
  'account.prop-challenge.profile.challenge': 'चैलेंज',
  'account.prop-challenge.profile.choose-firm': 'फर्म चुनें',
  'account.prop-challenge.profile.choose-challenge': 'चैलेंज चुनें',
  'account.prop-challenge.profile.custom-firm': 'अन्य / कस्टम फर्म',
  'account.prop-challenge.profile.help':
    'नियम भरने के लिए अपनी फर्म और प्लान चुनें: ड्रॉडाउन, लक्ष्य, पेआउट। आप बाद में इन्हें संपादित कर सकते हैं।',
  'account.prop-challenge.profile.current': 'वर्तमान: {identity}',
  'account.prop-challenge.profile.apply': 'लागू करें',
  'account.prop-challenge.profile.loading': 'फर्म के नियम लोड हो रहे हैं…',
  'account.prop-challenge.profile.refreshing': 'नियम अपडेट जाँचे जा रहे हैं…',
  'account.prop-challenge.profile.unavailable':
    'फर्म के नियम ऑफ़लाइन उपलब्ध नहीं हैं।',
  'account.prop-challenge.profile.confirm-title': 'चैलेंज सेटअप बदलें?',
  'account.prop-challenge.profile.confirm-message':
    'ये फर्म नियम लागू करने से वर्तमान में सेट फेज और नियम बदल जाएँगे।',
  'account.prop-challenge.phase-rules': '{phase} के नियम',
  'account.prop-challenge.next-phase': 'अगला: {phase}',
  'account.prop-challenge.view-phase': 'फेज देखें',
  'account.prop-challenge.unnamed-phase': 'अनाम फेज',
  'account.prop-challenge.phase-name': 'फेज नाम',
  'account.prop-challenge.starting-balance': 'प्रारंभिक शेष',
  'account.prop-challenge.broker-account-id': 'ब्रोकर अकाउंट्स',
  'account.prop-challenge.broker-accounts.assigned': '{phase} को असाइन किए',
  'account.prop-challenge.broker-accounts.trades': '{count} ट्रेड्स',
  'account.prop-challenge.broker-accounts.trade-one': '1 ट्रेड',
  'account.prop-challenge.phase-started': 'शुरू',
  'account.prop-challenge.phase-completed': 'पूर्ण',
  'account.prop-challenge.timeline.completed-before-started':
    '{phase} के लिए पूर्ण शुरू के साथ या उसके बाद होना चाहिए।',
  'account.prop-challenge.timeline.out-of-order':
    '{phase} का पूर्ण {next} शुरू होने के साथ या उससे पहले होना चाहिए।',
  'account.prop-challenge.timeline.policy-history-conflict':
    '{phase} बाद के नियम परिवर्तन के बाद शुरू होता है। प्रारंभ पीछे करें।',
  'account.prop-challenge.default-phase-name': 'फेज {number}',
  'account.prop-challenge.add-phase': 'फेज जोड़ें',
  'account.prop-challenge.remove-phase': 'फेज हटाएँ',
  'account.prop-challenge.add-rule': 'नियम जोड़ें',
  'account.prop-challenge.rule.enabled': 'नियम सक्षम',
  'account.prop-challenge.rule.amount': 'राशि',
  'account.prop-challenge.rule.target-type': 'टारगेट प्रकार',
  'account.prop-challenge.rule.credit-withdrawals': 'निकासी को टारगेट में गिनें',
  'account.prop-challenge.rule.drawdown-mode': 'ड्रॉडाउन मोड',
  'account.prop-challenge.rule.lock-at-balance': 'बैलेंस पर लॉक',
  'account.prop-challenge.rule.daily-loss-model': 'दैनिक हानि राशि',
  'account.prop-challenge.rule.help.target-amount':
    'पूर्ण लक्ष्य खाते की मुद्रा में हैं; प्रतिशत लक्ष्य इस चरण के शुरुआती बैलेंस पर आधारित हैं। प्रगति दैनिक गिने गए लाभ की सीमा के बाद बैलेंस की वृद्धि से बनती है, अनरियलाइज़्ड P&L से नहीं।',
  'account.prop-challenge.rule.target-needs-balance':
    'प्रतिशत लक्ष्य के लिए 0 से अधिक शुरुआती बैलेंस चाहिए।',
  'account.prop-challenge.rule.help.credit-withdrawals':
    'दर्ज सकल निकासी को पूर्ण लक्ष्य की प्रगति में वापस जोड़ता है। बैलेंस या निकासी पात्रता नहीं बदलता।',
  'account.prop-challenge.rule.help.drawdown-amount':
    'शुरुआती बैलेंस (स्थिर) या रियलाइज़्ड बैलेंस के उच्चतम स्तर (ट्रेलिंग) से नीचे मुद्रा में दूरी। न्यूनतम स्तर छूना नियम का उल्लंघन है।',
  'account.prop-challenge.rule.help.drawdown-mode':
    'स्थिर मोड न्यूनतम स्तर को स्थिर रखता है। EOD ट्रेलिंग ट्रेडिंग दिन के बंद उच्चतम बैलेंस का, और इंट्राडे ट्रेलिंग दर्ज रियलाइज़्ड बैलेंस लेनदेन का अनुसरण करता है, अनरियलाइज़्ड इक्विटी का नहीं।',
  'account.prop-challenge.rule.help.lock-balance':
    'ट्रेलिंग ड्रॉडाउन के न्यूनतम स्तर की ऊपरी सीमा है, सक्रियण बैलेंस नहीं। इस बैलेंस पर स्तर बढ़ना रोक देता है। खाली रखने पर कोई ऊपरी सीमा नहीं।',
  'account.prop-challenge.rule.help.daily-loss-amount':
    'ट्रेडिंग दिन में ट्रेडों की सबसे खराब संचयी रियलाइज़्ड शुद्ध हानि की मुद्रा सीमा है, दिन के उच्चतम स्तर से गिरावट नहीं। सीमा छूना उल्लंघन है।',
  'account.prop-challenge.rule.help.breach-action':
    'खाता विफल करना ऐतिहासिक उल्लंघन को सक्रिय रखता है। अगले सत्र तक रोकना केवल वर्तमान ट्रेडिंग दिन पर लागू है; पुराने उल्लंघन इतिहास में रहते हैं।',
  'account.prop-challenge.rule.help.daily-loss-model':
    'स्थिर सीमा, लाभ सीमा पर स्थायी बदलाव, उच्चतम EOD लाभ के अनुसार वृद्धि या पिछले EOD लाभ के स्तर चुनें। सशर्त फ़ील्ड चुने हुए मॉडल को सेट करते हैं।',
  'account.prop-challenge.rule.help.profit-basis':
    'संचयी ट्रेड लाभ में नकदी प्रवाह शामिल नहीं हैं। वर्तमान खाता लाभ में वे शामिल हैं, इसलिए निकासी इसे घटाती है। दोनों पिछले ट्रेडिंग दिनों के बंद मान लेते हैं।',
  'account.prop-challenge.rule.help.position-model':
    'प्रति ट्रेड स्थिर सीमा, प्रत्येक लाभ चरण पर एक अतिरिक्त कॉन्ट्रैक्ट या स्पष्ट लाभ स्तर चुनें। वृद्धि पिछले ट्रेडिंग दिनों के बंद मान पर आधारित है।',
  'account.prop-challenge.rule.help.max-contracts':
    'वैकल्पिक माइक्रो रूपांतरण के बाद प्रति ट्रेड अधिकतम आकार है, कई ट्रेडों का संयुक्त एक्सपोज़र नहीं। सीमा से अधिक होना उल्लंघन है।',
  'account.prop-challenge.rule.help.initial-contracts':
    'दिन के अंत का पूर्ण लाभ बड़ी सीमाएँ देने से पहले प्रति ट्रेड शुरुआती कॉन्ट्रैक्ट सीमा।',
  'account.prop-challenge.rule.help.maximum-contracts':
    'लाभ आधारित कॉन्ट्रैक्ट वृद्धि की वैकल्पिक ऊपरी सीमा। खाली रखने पर कोई अतिरिक्त सीमा नहीं।',
  'account.prop-challenge.rule.help.daily-profit':
    'योग्य दिन के रियलाइज़्ड शुद्ध ट्रेड P&L की मुद्रा सीमा, जिसमें लाभ, हानि और लागत शामिल हैं। अनरियलाइज़्ड लाभ और नकदी प्रवाह नहीं गिने जाते।',
  'account.prop-challenge.rule.help.consistency-cushion':
    'सर्वश्रेष्ठ दिन के अधिकतम हिस्से में प्रतिशत अंक जोड़ता है: 30% + 5 अंक से 35% की अनुमति है। खाली रखने पर कोई अतिरिक्त मार्जिन नहीं।',
  'account.prop-challenge.rule.help.daily-profit-cap':
    'चरण के लक्ष्य में गिने जाने वाले प्रत्येक ट्रेडिंग दिन के लाभ की मुद्रा सीमा। अतिरिक्त लाभ बैलेंस में रहता है; हानि पूरी गिनी जाती है।',
  'account.prop-challenge.rule.help.live-review':
    'समीक्षा पात्रता के लिए एक ट्रेडिंग दिन में आवश्यक रियलाइज़्ड शुद्ध लाभ। चरण को स्वतः आगे नहीं बढ़ाता और लाइव खाता नहीं देता।',
  'account.prop-challenge.rule.daily-loss-model.fixed': 'निश्चित राशि',
  'account.prop-challenge.rule.daily-loss-model.threshold':
    'अकाउंट लाभ सीमा पर बढ़ती है',
  'account.prop-challenge.rule.daily-loss-model.peak-eod-profit':
    'पीक EOD लाभ के साथ स्केल होती है',
  'account.prop-challenge.rule.daily-loss-peak-eod-help':
    'अकाउंट सक्रियण बैलेंस पर बंद होने तक निश्चित सीमा उपयोग होती है। अगले ट्रेडिंग दिन से सीमा उच्चतम दिन-समाप्ति अकाउंट लाभ का कॉन्फ़िगर प्रतिशत बन जाती है और कभी नहीं घटती।',
  'account.prop-challenge.rule.scale-at-balance': 'सक्रियण बैलेंस',
  'account.prop-challenge.rule.scaled-percent-of-peak-eod-profit':
    'सीमा के रूप में प्रयुक्त पीक EOD लाभ (%)',
  'account.prop-challenge.rule.peak-eod-profit-percent-summary':
    'पीक EOD लाभ का {value}',
  'account.prop-challenge.rule.daily-loss-tiered-summary':
    'पिछले EOD बैलेंस से लाभ टियर',
  'account.prop-challenge.rule.daily-loss-model.profit-tiers':
    'पिछले-EOD लाभ टियर',
  'account.prop-challenge.rule.daily-loss-tiers-help':
    'अल्पविराम से अलग लाभ:हानि-सीमा जोड़े दर्ज करें। पिछले ट्रेडिंग दिन के बंद पर चुना गया लाभ आधार अगले दिन की सीमा तय करता है; सीमा बढ़ या घट सकती है।',
  'account.prop-challenge.rule.loss-tiers': 'लाभ टियर और हानि सीमाएँ',
  'account.prop-challenge.rule.daily-loss-threshold-help':
    'जब इस चरण का संचयी रियलाइज़्ड ट्रेड लाभ पहली बार चरण के शुरुआती बैलेंस के तय प्रतिशत तक पहुँचता है, समायोजित मुद्रा सीमा स्थायी रूप से सक्रिय हो जाती है।',
  'account.prop-challenge.rule.profit-threshold-percent': 'अकाउंट लाभ सीमा (%)',
  'account.prop-challenge.rule.amount-after-threshold':
    'सीमा के बाद दैनिक हानि राशि',
  'account.prop-challenge.rule.breach-action': 'उल्लंघन व्यवहार',
  'account.prop-challenge.rule.breach-action.hard': 'अकाउंट फेल करें',
  'account.prop-challenge.rule.breach-action.soft': 'अगले सेशन तक रोकें',
  'account.prop-challenge.rule.days': 'ट्रेडिंग दिन',
  'account.prop-challenge.rule.minimum-daily-profit': 'प्रति दिन न्यूनतम लाभ',
  'account.prop-challenge.rule.minimum-daily-profit-summary':
    'प्रति दिन {value}+',
  'account.prop-challenge.rule.best-day-percent': 'अधिकतम सर्वश्रेष्ठ दिन (%)',
  'account.prop-challenge.rule.strict-help':
    'सबसे अच्छे दिन का शुद्ध लाभ सीमा से सख्ती से कम होना चाहिए। बराबरी मान्य नहीं है।',
  'account.prop-challenge.rule.profit-basis.current-account':
    'वर्तमान अकाउंट लाभ (पेआउट कम करते हैं)',
  'account.prop-challenge.rule.profit_target': 'लाभ लक्ष्य',
  'account.prop-challenge.rule.drawdown': 'ड्रॉडाउन',
  'account.prop-challenge.rule.daily_loss_limit': 'दैनिक हानि सीमा',
  'account.prop-challenge.rule.live_review_daily_profit': 'लाइव-रिव्यू दैनिक लाभ',
  'account.prop-challenge.rule.best-profitable-day': 'लाभदायक दिन ट्रिगर',
  'account.prop-challenge.rule.daily_profit_cap': 'दैनिक लाभ क्रेडिट कैप',
  'account.prop-challenge.rule.per-trading-day': 'प्रति ट्रेडिंग दिन',
  'account.prop-challenge.rule.minimum_trading_days': 'न्यूनतम ट्रेडिंग दिन',
  'account.prop-challenge.rule.minimum_profitable_days': 'न्यूनतम लाभदायक दिन',
  'account.prop-challenge.rule.consistency-cushion-percent':
    'कंसिस्टेंसी कुशन (प्रतिशत अंक)',
  'account.prop-challenge.rule.consistency-cushion-short': 'कुशन',
  'account.prop-challenge.rule.consistency': 'कंसिस्टेंसी',
  'account.prop-challenge.rule.max_position_size': 'अधिकतम पोज़ीशन साइज़',
  'account.prop-challenge.drawdown.static': 'स्टैटिक',
  'account.prop-challenge.drawdown.eod-trailing': 'EOD ट्रेलिंग',
  'account.prop-challenge.drawdown.intraday-trailing': 'इंट्राडे ट्रेलिंग',
  'account.prop-challenge.summary.status.active': 'सक्रिय',
  'account.prop-challenge.summary.status.passed': 'पास',
  'account.prop-challenge.summary.status.failed': 'फेल',
  'account.prop-challenge.summary.status.pending': 'लंबित',
  'account.prop-challenge.summary.status.warning': 'सीमा के निकट',
  'account.prop-challenge.summary.status.payout_ready': 'पेआउट तैयार',
  'account.prop-challenge.ribbon.passed': '{phase} पास',
  'account.prop-challenge.ribbon.failed': '{phase} फेल',
  'account.prop-challenge.ribbon.action.advance': '{phase} पर आगे बढ़ाएँ',
  'account.prop-challenge.ribbon.action.advance-short': 'आगे बढ़ाएँ',
  'account.prop-challenge.ribbon.action.mark-passed': 'पास चिह्नित करें',
  'account.prop-challenge.ribbon.action.archive': 'संग्रहित करें',
  'account.prop-challenge.ribbon.action.record-payout': 'पेआउट दर्ज करें',
  'account.prop-challenge.ribbon.action.record-payout-short': 'पेआउट',
  'account.prop-challenge.summary.phase-status.pending': 'लंबित',
  'account.prop-challenge.summary.phase-status.active': 'सक्रिय',
  'account.prop-challenge.summary.phase-status.passed': 'पास',
  'account.prop-challenge.summary.phase-status.failed': 'फेल',
  'account.prop-challenge.summary.rule.profit_target': 'लाभ लक्ष्य',
  'account.prop-challenge.summary.rule.drawdown': 'ड्रॉडाउन',
  'account.prop-challenge.summary.rule.drawdown-static': 'स्टैटिक ड्रॉडाउन',
  'account.prop-challenge.summary.rule.drawdown-eod_trailing': 'EOD ड्रॉडाउन',
  'account.prop-challenge.summary.rule.drawdown-intraday_trailing':
    'इंट्राडे ड्रॉडाउन',
  'account.prop-challenge.summary.rule.daily_loss_limit': 'दैनिक हानि',
  'account.prop-challenge.summary.rule.live_review_daily_profit': 'लाइव रिव्यू',
  'account.prop-challenge.summary.rule.daily_profit_cap': 'दैनिक लाभ क्रेडिट',
  'account.prop-challenge.summary.rule.minimum_trading_days': 'ट्रेडिंग दिन',
  'account.prop-challenge.summary.rule.minimum_profitable_days': 'लाभदायक दिन',
  'account.prop-challenge.summary.rule.consistency': 'बेस्ट-डे कंसिस्टेंसी',
  'account.prop-challenge.summary.rule.max_position_size': 'पोज़ीशन साइज़',
  'account.prop-challenge.summary.status.archived': 'संग्रहीत',
  'account.prop-challenge.summary.status.hidden': 'छिपा हुआ',
  'account.prop-challenge.payout.title': 'पेआउट तत्परता',
  'account.prop-challenge.payout.available': 'अभी उपलब्ध',
  'account.prop-challenge.payout.lifetime-qualifying-days':
    'आजीवन क्वालिफ़ाइंग दिन',
  'account.prop-challenge.payout.requirement.days': 'ट्रेडिंग दिन',
  'account.prop-challenge.payout.requirement.qualifying-days': 'क्वालिफ़ाइंग दिन',
  'account.prop-challenge.payout.requirement.minimum-balance': 'न्यूनतम अकाउंट शेष',
  'account.prop-challenge.payout.requirement.positive-cycle-profit':
    'धनात्मक चक्र लाभ',
  'account.prop-challenge.payout.requirement.cycle-profit': 'चक्र लाभ',
  'account.prop-challenge.payout.requirement.consistency': 'कंसिस्टेंसी',
  'account.prop-challenge.payout.requirement.minimum': 'न्यूनतम उपलब्ध',
  'account.prop-challenge.payout.requirement.payouts': 'पेआउट अनुमति',
  'account.prop-challenge.payout.requirement.request-window': 'अनुरोध विंडो',
  'account.prop-challenge.payout.timezone-invalid':
    'यह कोई ज्ञात समय क्षेत्र नहीं है।',
  'account.prop-challenge.payout.preview-amount': 'पेआउट प्रिव्यू',
  'account.prop-challenge.payout.you-receive': 'ट्रेडर हिस्सा',
  'account.prop-challenge.payout.balance-after': 'बाद का शेष',
  'account.prop-challenge.payout.drawdown-floor': 'ड्रॉडाउन फ्लोर',
  'account.prop-challenge.payout.buffer-after': 'उल्लंघन से पहले गुंजाइश',
  'account.prop-challenge.payout.request-not-allowed': 'इस राशि पर पात्र नहीं',
  'account.prop-challenge.payout.immediate-breach':
    'यह पेआउट अकाउंट को उसके ड्रॉडाउन फ्लोर पर या उससे नीचे छोड़ देगा।',
  'account.prop-challenge.payout.account-concludes':
    'यह पेआउट कॉन्फ़िगर सिम्युलेटेड-फंडेड पेआउट चक्र पूरा करता है।',
  'account.prop-challenge.payout.next-stage-after-payout':
    'यह पेआउट अकाउंट को उसके अगले कॉन्फ़िगर स्टेज पर आगे बढ़ाता है।',
  'account.prop-challenge.payout.live-review-after-payout':
    'यह पेआउट अकाउंट को लाइव-अकाउंट रिव्यू के लिए पात्र बनाता है।',
  'account.prop-challenge.ledger.value.of': '{target} में से {current}',
  'account.prop-challenge.ledger.section.payout': 'पेआउट आवश्यकताएँ',
  'account.prop-challenge.ledger.requirement.minimum': 'न्यून. {value}',
  'account.prop-challenge.ledger.requirement.maximum': 'अधिक. {value}',
  'account.prop-challenge.ledger.value.ratio': '{current} / {target} अनुपात',
  'account.prop-challenge.payout.met-of-total': '{total} में से {met} आवश्यकताएँ',
  'account.prop-challenge.ledger.value.of-today': 'आज {target} में से {current}',
  'account.prop-challenge.ledger.value.credited-profit':
    '{actual} वास्तविक लाभ में से {credited} क्रेडिट',
  'account.prop-challenge.ledger.value.used': '{used} उपयोग',
  'account.prop-challenge.ledger.value.consistency-goal':
    '{target} कंसिस्टेंसी लक्ष्य में से {current}',
  'account.prop-challenge.ledger.value.best-day-share':
    'लाभ का सर्वश्रेष्ठ दिन {value}',
  'account.prop-challenge.ledger.value.no-profit': 'अभी कोई लाभ नहीं',
  'account.prop-challenge.ledger.requirement.best-day':
    'सर्वश्रेष्ठ दिन कुल लाभ का ≤ {value}',
  'account.prop-challenge.ledger.state.needs-profit': 'लाभ चाहिए',
  'account.prop-challenge.ledger.tooltip.open': '{rule} समझाएँ',
  'account.prop-challenge.ledger.tooltip.consistency.description':
    'कुल फेज लाभ का कितना हिस्सा एक सबसे लाभदायक ट्रेडिंग दिन से आ सकता है, यह सीमित करता है।',
  'account.prop-challenge.ledger.tooltip.consistency.formula':
    'बेस्ट-डे लाभ ÷ कुल फेज लाभ × 100',
  'account.prop-challenge.ledger.tooltip.consistency.best-day':
    'सर्वश्रेष्ठ दिन: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.total-profit':
    'कुल लाभ: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.share':
    '{best} ÷ {total} × 100 = {share} हिस्सा',
  'account.prop-challenge.ledger.tooltip.consistency.goal':
    'कंसिस्टेंसी लक्ष्य: {best} ÷ {maximum} = {goal}',
  'account.prop-challenge.ledger.tooltip.consistency.goal-hint':
    'अन्य दिनों पर लाभ जोड़ने से हिस्सा गिरता है, और नया बड़ा सर्वश्रेष्ठ दिन लक्ष्य बढ़ाता है।',
  'account.prop-challenge.ledger.tooltip.consistency.within':
    '{share} ≤ {maximum} — नियम के भीतर',
  'account.prop-challenge.ledger.tooltip.consistency.pending':
    'कुल फेज लाभ धनात्मक होने पर गणना शुरू होती है।',
  'account.prop-challenge.ledger.tooltip.consistency.no-maximum':
    'कंसिस्टेंसी लक्ष्य के लिए 0% से अधिक अधिकतम चाहिए।',
  'account.prop-challenge.ledger.help.open': '{rule} के बारे में',
  'account.prop-challenge.ledger.help.profit_target':
    'चरण पास करने के लिए तय बैलेंस वृद्धि तक पहुँचें। गिने गए लाभ की सीमाएँ और वैकल्पिक निकासी क्रेडिट प्रगति पर असर डालते हैं; अनरियलाइज़्ड लाभ नहीं गिना जाता।',
  'account.prop-challenge.ledger.help.profit_target.example':
    'इस अकाउंट को {target} लाभ चाहिए: अभी तक {current}, {remaining} शेष।',
  'account.prop-challenge.ledger.help.profit_target.example-done':
    'लक्ष्य पहुँचा: {target} में से {current}।',
  'account.prop-challenge.ledger.help.drawdown.static':
    'शेष प्रारंभिक शेष से जितना गिर सकता है। फ्लोर कभी नहीं हटता।',
  'account.prop-challenge.ledger.help.drawdown.static.example':
    'इस अकाउंट का फ्लोर {floor} है; शेष उससे ऊपर रहना चाहिए। {buffer} बचा है।',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing':
    'फ्लोर आपके उच्चतम दिन-समाप्ति शेष का अनुसरण करता है और केवल ऊपर जाता है, जब तक फर्म के लॉक स्तर पर लॉक न हो जाए।',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing.example':
    'अभी फ्लोर {floor} है (उच्चतम क्लोज़ माइनस {limit}) और प्रत्येक ऊँचे क्लोज़ के साथ ऊपर जाता है। {buffer} बचा।',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing':
    'फ्लोर किसी भी क्षण के आपके उच्चतम शेष का अनुसरण करता है, खुला लाभ शामिल। Journalit केवल बंद ट्रेड देखता है, इसलिए यह फ्लोर प्रत्येक क्लोज़ के बाद आपके सर्वश्रेष्ठ शेष का अनुसरण करता है; खुले ट्रेड के अंदर पहुँचा पीक नहीं गिना जाता। अगर आपकी फर्म ऊँचा फ्लोर दिखाती है, तो उसे ड्रॉडाउन फ्लोर सेट करें से दर्ज करें।',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing.example':
    'अभी फ्लोर {floor} है (सर्वश्रेष्ठ बंद-ट्रेड शेष माइनस {limit})। {buffer} बचा; फर्म का लाइव आँकड़ा सख्त हो सकता है।',
  'account.prop-challenge.ledger.help.drawdown.firm-floor.example':
    'अभी फ्लोर {floor} है, जो {date} को आपकी फर्म के दिखाए फ्लोर पर आधारित है। {buffer} बचा।',
  'account.prop-challenge.ledger.help.daily_loss_limit':
    'एक ट्रेडिंग दिन में अधिकतम हानि। पहुँचने पर फेज फेल होता है या फर्म के अनुसार अगले सेशन तक ट्रेडिंग रुकती है।',
  'account.prop-challenge.ledger.help.daily_loss_limit.example':
    'आज: {limit} दैनिक सीमा में से {used} हानि, {left} बचा।',
  'account.prop-challenge.ledger.help.daily_profit_cap':
    'प्रत्येक दिन के लाभ का केवल हिस्सा लक्ष्य में क्रेडिट होता है। कैप से ऊपर का लाभ रखा जाता है लेकिन नहीं गिना जाता।',
  'account.prop-challenge.ledger.help.daily_profit_cap.example':
    'दिन के लाभ में से केवल {cap} क्रेडिट होता है; कैप से ऊपर अब तक कमाया {excluded} नहीं गिना जाता।',
  'account.prop-challenge.ledger.help.live_review_daily_profit':
    'इस लाभ पर या उससे ऊपर का एक ट्रेडिंग दिन अकाउंट को लाइव-अकाउंट रिव्यू के लिए पात्र बनाता है।',
  'account.prop-challenge.ledger.help.live_review_daily_profit.example':
    '{trigger} या अधिक का एक दिन पात्र बनाता है; अब तक का सर्वश्रेष्ठ दिन {bestDay}।',
  'account.prop-challenge.ledger.help.minimum_trading_days':
    'इस चरण में आवश्यक अलग ट्रेड प्रवेश दिनों की संख्या, अभी खुले प्रवेश सहित। तय ट्रेडिंग दिन कटऑफ इस्तेमाल होता है, कैलेंडर की आधी रात नहीं।',
  'account.prop-challenge.ledger.help.minimum_trading_days.example':
    '{target} ट्रेडिंग दिनों में से {current} पूरे, {remaining} शेष।',
  'account.prop-challenge.ledger.help.minimum_profitable_days':
    'इस चरण में न्यूनतम दैनिक रियलाइज़्ड शुद्ध लाभ पूरा करने वाले आवश्यक दिन। दर्ज निकासी इस पूरे चरण के नियम को रीसेट नहीं करती।',
  'account.prop-challenge.ledger.help.minimum_profitable_days.example':
    '{minimum} या अधिक पर बंद {target} दिनों में से {current}, {remaining} शेष।',
  'account.prop-challenge.ledger.help.consistency':
    'आपका सर्वश्रेष्ठ एक दिन कुल फेज लाभ के इस हिस्से से अधिक नहीं हो सकता। इसे अन्य दिनों पर अधिक कमाकर ठीक करें, हानि से नहीं।',
  'account.prop-challenge.ledger.help.consistency.example':
    'सर्वश्रेष्ठ दिन {bestDay} कुल {total} लाभ का {share} है; {maximum} पर बैठने के लिए कुल लाभ {goal} तक पहुँचना चाहिए।',
  'account.prop-challenge.ledger.help.consistency.example-done':
    'सर्वश्रेष्ठ दिन {bestDay} कुल लाभ का {share} है, {maximum} सीमा के भीतर।',
  'account.prop-challenge.ledger.help.consistency.example-none':
    'अभी कोई लाभ नहीं, इसलिए तुलना के लिए कोई सर्वश्रेष्ठ दिन नहीं।',
  'account.prop-challenge.ledger.help.payout.cycle_days':
    'वर्तमान पेआउट चक्र के ट्रेडिंग दिन। स्वीकृत पेआउट के बाद गिनती फिर शुरू होती है।',
  'account.prop-challenge.ledger.help.payout.cycle_days.example':
    'इस चक्र में {target} ट्रेडिंग दिनों में से {current}, {remaining} शेष।',
  'account.prop-challenge.ledger.help.payout.qualifying_days':
    'इस चक्र के वे ट्रेडिंग दिन जो फर्म के न्यूनतम दैनिक लाभ पर या उससे ऊपर बंद होते हैं।',
  'account.prop-challenge.ledger.help.payout.qualifying_days.example':
    'इस चक्र में {minimum} या अधिक पर {target} दिनों में से {current}, {remaining} शेष।',
  'account.prop-challenge.ledger.help.payout.cycle_profit':
    'चक्र शुरू होने के बाद कमाया लाभ अनुरोध से पहले इस राशि तक पहुँचना चाहिए।',
  'account.prop-challenge.ledger.help.payout.cycle_profit.example':
    'आवश्यक {target} में से इस चक्र में {current} कमाया।',
  'account.prop-challenge.ledger.help.payout.minimum_balance':
    'अनुरोध करते समय शेष इस स्तर पर या उससे ऊपर होना चाहिए।',
  'account.prop-challenge.ledger.help.payout.minimum_balance.example':
    'शेष {current}; कम से कम {target} होना चाहिए।',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit':
    'पहले पेआउट के बाद प्रत्येक नए चक्र को अगले अनुरोध से पहले लाभ में होना चाहिए।',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit.example':
    'चक्र लाभ {current} है; शून्य से ऊपर होना चाहिए।',
  'account.prop-challenge.ledger.help.payout.consistency':
    'आपका सर्वश्रेष्ठ दिन चक्र लाभ के इस हिस्से से अधिक नहीं हो सकता।',
  'account.prop-challenge.ledger.help.payout.consistency.example':
    'सर्वश्रेष्ठ दिन {bestDay} {total} चक्र लाभ का {share} है; {maximum} पर बैठने के लिए चक्र लाभ {goal} तक पहुँचना चाहिए।',
  'account.prop-challenge.ledger.help.payout.consistency.example-done':
    'सर्वश्रेष्ठ दिन {bestDay} चक्र लाभ का {share} है, {maximum} सीमा के भीतर।',
  'account.prop-challenge.ledger.help.payout.consistency.example-none':
    'अभी कोई चक्र लाभ नहीं, इसलिए तुलना के लिए कोई सर्वश्रेष्ठ दिन नहीं।',
  'account.prop-challenge.ledger.help.payout.minimum_request':
    'फर्म द्वारा स्वीकृत सबसे छोटा पेआउट। उपलब्ध राशि पहले इस तक पहुँचे।',
  'account.prop-challenge.ledger.help.payout.minimum_request.example':
    '{current} उपलब्ध; फर्म का न्यूनतम अनुरोध {target} है।',
  'account.prop-challenge.ledger.help.payout.payout_count':
    'यह स्टेज कितने पेआउट अनुमति देता है। अनुमति उपयोग करने पर स्टेज पूरा होता है।',
  'account.prop-challenge.ledger.help.payout.payout_count.example':
    'इस स्टेज में {target} पेआउट में से {current} उपयोग।',
  'account.prop-challenge.ledger.help.payout.request_window':
    'अनुरोध केवल इन सप्ताह के दिनों पर, फर्म के समय क्षेत्र में स्वीकार होते हैं।',
  'account.prop-challenge.ledger.help.payout.request_window.example':
    'आज {today} है; अनुरोध {days} पर खुलते हैं ({timeZone})।',
  'account.prop-challenge.ledger.help.payout.elapsed_hours':
    'चक्र के पहले ट्रेड के बाद का समय अनुरोध से पहले इस तक पहुँचना चाहिए।',
  'account.prop-challenge.ledger.help.payout.elapsed_hours.example':
    'चक्र के पहले ट्रेड के बाद {target} घंटों में से {current}।',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days':
    'पूरे फंडेड फेज के क्वालिफ़ाइंग दिन, केवल इस चक्र के नहीं। पहुँचने पर पेआउट अनलॉक होते हैं।',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days.example':
    'पूरे फेज में {target} क्वालिफ़ाइंग दिनों में से {current}।',
  'account.prop-challenge.ledger.requirement.target': '{value} लक्ष्य',
  'account.prop-challenge.ledger.requirement.buffer': '{value} बफर',
  'account.prop-challenge.ledger.requirement.max': '{value} अधिकतम',
  'account.prop-challenge.ledger.requirement.daily-cap':
    'प्रति ट्रेडिंग दिन {value} क्रेडिट',
  'account.prop-challenge.ledger.requirement.profitable-days':
    '{profit}+ पर {days} दिन',
  'account.prop-challenge.ledger.requirement.days': '{value} दिन',
  'account.prop-challenge.ledger.requirement.at-most': 'अधिकतम ≤ {value}',
  'account.prop-challenge.ledger.state.not-started': 'शुरू नहीं',
  'account.prop-challenge.ledger.state.in-progress': 'प्रगति पर',
  'account.prop-challenge.ledger.state.reached': 'पहुँचा',
  'account.prop-challenge.ledger.state.met': 'पूरा',
  'account.prop-challenge.ledger.state.eligible': 'पात्र',
  'account.prop-challenge.ledger.state.safe': 'सुरक्षित',
  'account.prop-challenge.ledger.state.clear': 'साफ़',
  'account.prop-challenge.ledger.state.within-rule': 'नियम के भीतर',
  'account.prop-challenge.ledger.state.near-limit': 'सीमा के निकट',
  'account.prop-challenge.ledger.state.limit-reached': 'सीमा पहुँची',
  'account.prop-challenge.ledger.state.cap-applied': 'कैप लागू',
  'account.prop-challenge.ledger.state.within-cap': 'कैप के भीतर',
  'account.prop-challenge.ledger.state.breached': 'उल्लंघन',
  'account.prop-challenge.actions.progress-to': '{phase} पर प्रगति करें',
  'account.prop-challenge.actions.progress': 'अगले फेज पर प्रगति करें',
  'account.prop-challenge.actions.mark-passed': 'चैलेंज पास चिह्नित करें',
  'account.prop-challenge.actions.mark-failed': 'फेल चिह्नित करें',
  'account.prop-challenge.actions.archive': 'चैलेंज संग्रहित करें',
  'account.prop-challenge.actions.stale':
    'यह चैलेंज कहीं और अपडेट हुआ। जाँचें और फिर प्रयास करें।',
  'account.prop-challenge.actions.reopen': 'फिर खोलें',
  'account.prop-challenge.actions.link-rules': 'फर्म के नियमों से लिंक करें…',
  'account.prop-challenge.actions.set-drawdown-floor': 'ड्रॉडाउन फ्लोर सेट करें…',
  'account.prop-challenge.floor.title': 'ड्रॉडाउन फ्लोर सेट करें',
  'account.prop-challenge.floor.field': 'आपकी फर्म का दिखाया फ्लोर',
  'account.prop-challenge.floor.room': 'उल्लंघन से पहले की गुंजाइश',
  'account.prop-challenge.floor.error-at-balance':
    'फ्लोर आपके {balance} के शेष से नीचे होना चाहिए।',
  'account.prop-challenge.floor.error-above-lock':
    'यह {lock} के लॉक से ऊपर नहीं हो सकता।',
  'account.prop-challenge.floor.error-too-low':
    'यह आपके शेष से {amount} से अधिक नीचे नहीं हो सकता।',
  'account.prop-challenge.floor.error-below-start':
    'यह {floor} के शुरुआती फ्लोर से नीचे नहीं हो सकता।',
  'account.prop-challenge.floor.existing': '{date} को {floor} सेट किया गया।',
  'account.prop-challenge.floor.remove-breach':
    'इस फ्लोर के बिना, {date} को ड्रॉडाउन का उल्लंघन हुआ होता। इसे हटाने से यह चरण फेल हो जाएगा।',
  'account.prop-challenge.floor.save': 'फ्लोर सहेजें',
  'account.prop-challenge.view-trades': '{phase} के ट्रेड्स देखें',
  'account.prop-challenge.actions.manual': 'मैन्युअल क्रियाएँ',
  'account.prop-challenge.notice.failed-title': '{phase} फेल',
  'account.prop-challenge.notice.failed-description':
    '{date} को {rule} का उल्लंघन',
  'account.prop-challenge.notice.failed-manual': 'फेल चिह्नित',
  'account.prop-challenge.notice.keep-open': 'खुला रखें',
  'account.prop-challenge.notice.target-title': '{phase} लक्ष्य पहुँचा',
  'account.prop-challenge.notice.target-description':
    'सभी पास आवश्यकताएँ पूरी हैं। {next} पर जाएँ?',
  'account.prop-challenge.notice.breach-after-reached':
    'लक्ष्य {time} पर पहुँचने के बाद नियम टूटे। उन ट्रेड्स को इस फेज से बाहर रखने के लिए ट्रांज़िशन समय सेट करें।',
  'account.prop-challenge.notice.not-yet': 'अभी नहीं',
  'account.prop-challenge.notice.passed-title': 'इवैल्यूएशन पास',
  'account.prop-challenge.notice.passed-description':
    'सभी आवश्यकताएँ पूरी हैं। चैलेंज पास चिह्नित करें?',
  'account.prop-challenge.notice.payout-title': 'पेआउट उपलब्ध: {amount}',
  'account.prop-challenge.notice.payout-plan': 'आपका प्लान: {amount} निकालें',
  'account.prop-challenge.notice.record-payout': 'पेआउट दर्ज करें',
  'account.prop-challenge.notice.skip-cycle': 'यह चक्र छोड़ें',
  'account.prop-challenge.notice.payout-description': 'पेआउट',
  'account.prop-challenge.notice.lost-title': 'पेआउट अब उपलब्ध नहीं',
  'account.prop-challenge.notice.lost-description': 'अधूरी: {requirements}',
  'account.prop-challenge.notice.dismiss': 'खारिज करें',
  'account.prop-challenge.notice.unknown-title': 'नया अकाउंट {label}',
  'account.prop-challenge.notice.unknown-description':
    '{date} के बाद {count} ट्रेड्स किसी फेज को असाइन नहीं हैं।',
  'account.prop-challenge.notice.unknown-description-one':
    '{date} के बाद 1 ट्रेड किसी फेज को असाइन नहीं है।',
  'account.prop-challenge.notice.same-phase': 'वही फेज',
  'account.prop-challenge.notice.not-now': 'अभी नहीं',
  'account.prop-challenge.notice.error': 'नोटिस अपडेट नहीं हो सका।',
  'account.prop-challenge.notice.type-changed':
    'अकाउंट प्रकार {accountType} पर सेट',
  'account.prop-challenge.payout.plan.title': 'पेआउट प्लान',
  'account.prop-challenge.payout.plan.notify-minimum':
    'कम से कम होने पर सूचित करें ({currency})',
  'account.prop-challenge.payout.plan.withdrawal': 'सुझाई निकासी',
  'account.prop-challenge.payout.plan.full': 'पूरी राशि',
  'account.prop-challenge.payout.plan.percent': 'उपलब्ध का प्रतिशत',
  'account.prop-challenge.payout.plan.amount': 'निश्चित राशि',
  'account.prop-challenge.payout.plan.percent-invalid':
    '1 से 100 के बीच प्रतिशत दर्ज करें।',
  'account.prop-challenge.payout.plan.amount-invalid':
    'शून्य से अधिक राशि दर्ज करें।',
  'account.prop-challenge.payout.plan.percent-value': 'प्रतिशत',
  'account.prop-challenge.payout.plan.amount-value': 'राशि ({currency})',
  'account.prop-challenge.payout.plan.save': 'प्लान सहेजें',
  'account.prop-challenge.payout.plan.saved': 'पेआउट प्लान सहेजा गया।',
  'account.prop-challenge.payout.plan.summary-notify': 'सूचित करें ≥ {amount}',
  'account.prop-challenge.payout.plan.summary-percent': '{percent}% सुझाएँ',
  'account.prop-challenge.payout.plan.summary-amount': '{amount} सुझाएँ',
  'account.prop-challenge.payout.plan.summary-full': 'पूरी राशि',
  'account.prop-challenge.actions.error': 'प्रॉप चैलेंज अपडेट नहीं हो सका।',
  'account.prop-challenge.confirm.advance':
    'इस फेज परिणाम की पुष्टि करें और चैलेंज जारी रखें?',
  'account.prop-challenge.confirm.advance-with-promotion':
    'यह चैलेंज आगे बढ़ाएगा और अकाउंट प्रकार {accountType} में बदल देगा।',
  'account.prop-challenge.confirm.fail':
    '{account} को फेल चिह्नित करें? चैलेंज “{challenge}” {phase} पर समाप्त होता है।',
  'account.prop-challenge.confirm.archive-failed':
    '{account} संग्रहित करें? चैलेंज “{challenge}” फेल हुआ। अकाउंट संग्रहीत में जाता है।',
  'account.prop-challenge.confirm.archive-passed':
    '{account} संग्रहित करें? चैलेंज “{challenge}” पास हुआ। अकाउंट संग्रहीत में जाता है।',
  'account.prop-challenge.transition.route': '{account} · {from} → {to} मार्ग',
  'account.prop-challenge.transition.route-passed':
    '{account} · {from} → चैलेंज पास',
  'account.prop-challenge.confirm.reopen':
    '{account} फिर खोलें? चैलेंज “{challenge}” {phase} पर लौटता है।',
  'account.prop-challenge.transition.time': 'ट्रांज़िशन समय',
  'account.prop-challenge.transition.now': 'अभी',
  'account.prop-challenge.transition.when-target-reached': 'जब लक्ष्य पहुँचा था',
  'account.prop-challenge.transition.too-early':
    'ट्रांज़िशन समय इस फेज शुरू होने से पहले नहीं हो सकता।',
  'account.prop-challenge.costs.section-title': 'लागत',
  'account.prop-challenge.costs.title': 'एकमुश्त लागत',
  'account.prop-challenge.costs.description':
    'खरीद, रीसेट और सक्रियण शुल्क अलग ट्रैक करें।',
  'account.prop-challenge.costs.kind': 'प्रकार',
  'account.prop-challenge.costs.kind.purchase': 'खरीद',
  'account.prop-challenge.costs.kind.reset': 'रीसेट',
  'account.prop-challenge.costs.kind.activation': 'सक्रियण',
  'account.prop-challenge.costs.kind.other': 'अन्य',
  'account.prop-challenge.costs.date': 'तिथि',
  'account.prop-challenge.costs.amount': 'राशि',
  'account.prop-challenge.costs.note': 'नोट (वैकल्पिक)',
  'account.prop-challenge.costs.add': 'लागत जोड़ें',
  'account.prop-challenge.prior-payouts.title': 'Journalit से पहले के पेआउट',
  'account.prop-challenge.prior-payouts.description':
    'इस खाते को यहाँ ट्रैक करने से पहले आपको मिली राशि।',
  'account.prop-challenge.prior-payouts.add': 'पेआउट जोड़ें',
  'account.prop-challenge.prior-payouts.empty': 'कोई पिछला पेआउट नहीं।',
  'account.prop-challenge.prior-payouts.amount': 'आपको मिला',
  'account.header.copies': 'कॉपी करता है',
  'account.header.copied-by-more': '+{count} और',
  'account.header.created': 'बनाया गया:',
  'account.summary.current-balance': 'वर्तमान शेष',
  'account.summary.net-cash-flow': 'नेट कैश फ्लो',
  'account.performance.title': 'प्रदर्शन',
  'account-page.guide.whats-new.cockpit.intro.title': 'आपके चैलेंज के नियम',
  'account-page.guide.whats-new.cockpit.intro.description':
    'प्रॉप फर्म अकाउंट पर, फर्म का हर नियम और आप उसके कितने करीब हैं, मेट्रिक्स के नीचे दिखता है।',
  'account-page.guide.whats-new.cockpit.cockpit.title':
    'एक फेज जाँचें और कार्रवाई करें',
  'account-page.guide.whats-new.cockpit.cockpit.description':
    'नियम देखने के लिए नियम हेडर में एक फेज चुनें। उसके पास के ⋮ मेनू से उसे पास या फेल चिह्नित करें, या दोबारा खोलें।',
  'account-page.guide.main.challenge.title': 'आपका चैलेंज एक नज़र में',
  'account-page.guide.main.challenge.description':
    'हर नियम और उसकी प्रगति देखने के लिए एक फ़ेज़ चुनें। सत्यापित पेआउट नियमों वाले फंडेड फ़ेज़ यहीं पेआउट पात्रता भी ट्रैक करते हैं।',
  'account.transaction.edit-row-label':
    'इस लेन-देन को संपादित या हटाएँ: {date}, {amount}',
  'account.deposits-withdrawals.summary':
    '{deposits} जमा · {withdrawn} निकासी · अंतिम {date}',
  'account.payouts.title': 'पेआउट्स',
  'account.payouts.prior-summary': 'Journalit से पहले {total}',
  'account.payouts.summary': '{count} पेआउट · {total} · अंतिम {date}',
  'account.payouts.summary-masked': 'मान छिपे होने तक भुगतान इतिहास छिपा है',
  'account.payouts.summary-one': '1 पेआउट · {total} · अंतिम {date}',
  'account.payouts.empty': 'अभी कोई पेआउट नहीं',
  'account.payouts.empty-sub': 'हेडर में + बटन से पेआउट दर्ज करें।',
  'account.ledger.column.date': 'तिथि',
  'account.ledger.column.type': 'प्रकार',
  'account.ledger.column.payout': 'पेआउट',
  'account.ledger.column.description': 'विवरण',
  'account.ledger.column.amount': 'राशि',
  'account.ledger.column.balance-after': 'बाद का शेष',
  'home.widget.eval-roi.title': 'इवैल आरओआई',
  'home.widget.eval-roi.unable-to-load': 'लोड करने में असमर्थ',
  'home.widget.eval-roi.no-challenges': 'कोई प्रॉप चैलेंज नहीं',
  'home.widget.eval-roi.challenge-count': '{count} इवैल',
  'home.widget.eval-roi.challenge-count-plural': '{count} इवैल',
  'home.widget.eval-roi.net': 'नेट',
  'home.widget.eval-roi.spent': 'खर्च',
  'home.widget.eval-roi.break-even': 'ब्रेक-ईवन',
  'home.widget.challenge-alerts.title': 'चैलेंज अलर्ट',
  'home.widget.challenge-alerts.unable-to-load': 'चैलेंज अलर्ट जाँचे नहीं जा सके',
  'home.widget.challenge-alerts.empty': 'कोई चैलेंज अलर्ट नहीं',
  'home.widget.challenge-alerts.count': '{count} अलर्ट',
  'home.widget.challenge-alerts.count-plural': '{count} अलर्ट',
  'home.widget.challenge-alerts.more': '+{count} और',
  'home.widget.challenge-alerts.kind.failed': 'फेल',
  'home.widget.challenge-alerts.kind.target': 'लक्ष्य पहुँचा',
  'home.widget.challenge-alerts.kind.passed': 'पास',
  'home.widget.challenge-alerts.kind.payout': 'पेआउट तैयार',
  'home.widget.challenge-alerts.kind.lost': 'पेआउट अब उपलब्ध नहीं',
  'home.widget.challenge-alerts.kind.unknown-account': 'नया अकाउंट {label}',
  'home.widget.eval-roi.roi-aria': 'इवैल्यूएशन खर्च पर रिटर्न',
  'account.prop-challenge.stage': 'स्टेज प्रकार',
  'account.prop-challenge.stage.evaluation': 'इवैल्यूएशन',
  'account.prop-challenge.stage.sim-funded': 'सिम फंडेड',
  'account.prop-challenge.stage.live-funded': 'लाइव फंडेड',
  'account.prop-challenge.payout-rules.title': 'पेआउट नियम',
  'account.prop-challenge.payout-rules.cycle': 'पात्रता चक्र',
  'account.prop-challenge.payout-rules.request-window': 'अनुरोध समय',
  'account.prop-challenge.payout-rules.request-window.anytime': 'किसी भी दिन',
  'account.prop-challenge.payout-rules.request-window.weekdays':
    'निर्दिष्ट सप्ताह के दिन',
  'account.prop-challenge.payout-rules.request-window.time-zone': 'समय क्षेत्र',
  'account.prop-challenge.payout-rules.request-window.allowed-days':
    'अनुमत अनुरोध दिन',
  'account.prop-challenge.payout-rules.cycle.none': 'कोई प्रतीक्षा चक्र नहीं',
  'account.prop-challenge.payout-rules.cycle.trading-days': 'ट्रेडिंग दिन',
  'account.prop-challenge.payout-rules.cycle.qualifying-days': 'क्वालिफ़ाइंग दिन',
  'account.prop-challenge.payout-rules.cycle.calendar-days': 'कैलेंडर दिन',
  'account.prop-challenge.payout-rules.days': 'आवश्यक दिन',
  'account.prop-challenge.payout-rules.minimum-daily-profit': 'न्यूनतम दैनिक लाभ',
  'account.prop-challenge.payout-rules.anchor': 'चक्र शुरू होता है',
  'account.prop-challenge.payout-rules.anchor.phase-start': 'स्टेज शुरुआत',
  'account.prop-challenge.payout-rules.anchor.first-trade': 'पहला ट्रेड',
  'account.prop-challenge.payout-rules.minimum-balance': 'न्यूनतम अकाउंट शेष',
  'account.prop-challenge.payout-rules.minimum-cycle-profit': 'न्यूनतम चक्र लाभ',
  'account.prop-challenge.payout-rules.minimum-cycle-profit-schedule':
    'पेआउट संख्या के अनुसार न्यूनतम चक्र लाभ',
  'account.prop-challenge.payout-rules.positive-cycle-after-first':
    'पहले पेआउट के बाद धनात्मक चक्र लाभ आवश्यक',
  'account.prop-challenge.payout-rules.consistency-percent':
    'अधिकतम बेस्ट-डे हिस्सा (%)',
  'account.prop-challenge.payout-rules.consistency-percent-schedule':
    'पेआउट संख्या के अनुसार अधिकतम बेस्ट-डे हिस्सा (%)',
  'account.prop-challenge.payout-rules.availability': 'उपलब्ध लाभ',
  'account.prop-challenge.payout-rules.availability.starting-balance':
    'प्रारंभिक शेष से ऊपर',
  'account.prop-challenge.payout-rules.availability.balance-floor':
    'बैलेंस फ्लोर से ऊपर',
  'account.prop-challenge.payout-rules.balance-floor': 'बैलेंस फ्लोर',
  'account.prop-challenge.payout-rules.balance-floor-first-payouts':
    'फ्लोर पहले पेआउट पर लागू',
  'account.prop-challenge.payout-rules.below-floor-allowance':
    'फ्लोर से नीचे की छूट',
  'account.prop-challenge.payout-rules.request-percent':
    'निकासी योग्य हिस्सा (%)',
  'account.prop-challenge.payout-rules.new-profit-percent':
    'प्रत्येक अनुरोध से आवश्यक नया लाभ (%)',
  'account.prop-challenge.payout-rules.new-profit-percent-help':
    'अनुरोध को सीमित करता है ताकि कॉन्फ़िगर प्रतिशत वर्तमान पेआउट चक्र में कमाए लाभ से समर्थित हो। उदाहरण के लिए, 50% वर्तमान-चक्र लाभ का दोगुना तक अनुरोध देता है।',
  'account.prop-challenge.payout-rules.minimum-request': 'न्यूनतम अनुरोध',
  'account.prop-challenge.payout-rules.maximum': 'अधिकतम अनुरोध',
  'account.prop-challenge.payout-rules.maximum.none': 'कोई अधिकतम नहीं',
  'account.prop-challenge.payout-rules.maximum.fixed': 'निश्चित अधिकतम',
  'account.prop-challenge.payout-rules.maximum.first-fixed-then-none':
    'केवल पहले पेआउट का अधिकतम',
  'account.prop-challenge.payout-rules.maximum.schedule':
    'पेआउट संख्या के अनुसार अधिकतम',
  'account.prop-challenge.payout-rules.maximum.cycle-profit-percent':
    'चक्र लाभ का प्रतिशत',
  'account.prop-challenge.payout-rules.maximum-amount': 'अधिकतम राशि',
  'account.prop-challenge.payout-rules.maximum-first-payouts':
    'अधिकतम पहले पेआउट पर लागू',
  'account.prop-challenge.payout-rules.maximum-first-amount':
    'पहले पेआउट का अधिकतम',
  'account.prop-challenge.payout-rules.maximum-cycle-profit-percent':
    'अधिकतम चक्र लाभ (%)',
  'account.prop-challenge.payout-rules.schedule-repeat-last':
    'बाद के पेआउट के लिए अंतिम राशि उपयोग करते रहें',
  'account.prop-challenge.payout-rules.schedule-repeat-value':
    'बाद के पेआउट के लिए अंतिम मान उपयोग करते रहें',
  'account.prop-challenge.payout-rules.schedule': 'पेआउट संख्या के अनुसार राशियाँ',
  'account.prop-challenge.payout-rules.profit-split': 'ट्रेडर लाभ हिस्सा (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock':
    'आजीवन क्वालिफ़ाइंग दिनों के बाद सीमाएँ बदलें',
  'account.prop-challenge.payout-rules.lifetime-unlock-help':
    'पूरे फंडेड फेज के क्वालिफ़ाइंग दिन गिनता है, भले पेआउट चक्र रीसेट हों।',
  'account.prop-challenge.payout-rules.lifetime-unlock-days':
    'आवश्यक आजीवन क्वालिफ़ाइंग दिन',
  'account.prop-challenge.payout-rules.lifetime-unlock-availability':
    'अनलॉक के बाद उपलब्धता',
  'account.prop-challenge.payout-rules.lifetime-unlock-balance-floor':
    'अनलॉक के बाद बैलेंस फ्लोर',
  'account.prop-challenge.payout-rules.lifetime-unlock-request-percent':
    'अनलॉक के बाद उपलब्ध लाभ (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum':
    'अनलॉक के बाद अधिकतम अनुरोध',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-amount':
    'अनलॉक के बाद अधिकतम राशि',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-schedule':
    'अनलॉक के बाद अधिकतम शेड्यूल',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-cycle-profit-percent':
    'अनलॉक के बाद अधिकतम चक्र-लाभ प्रतिशत',
  'account.prop-challenge.payout-rules.profit-split-model': 'प्रॉफिट स्प्लिट मॉडल',
  'account.prop-challenge.payout-rules.profit-split.fixed': 'निश्चित प्रतिशत',
  'account.prop-challenge.payout-rules.profit-split.threshold':
    'संचयी पेआउट के बाद बदलता है',
  'account.prop-challenge.payout-rules.profit-split.account-profit-threshold':
    'अकाउंट लाभ के अनुसार बदलता है',
  'account.prop-challenge.payout-rules.profit-split.initial':
    'प्रारंभिक ट्रेडर हिस्सा (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-amount':
    'संचयी पेआउट सीमा',
  'account.prop-challenge.payout-rules.profit-split.thereafter':
    'सीमा के बाद ट्रेडर हिस्सा (%)',
  'account.prop-challenge.payout-rules.profit-split.account-profit-help':
    'आजीवन अकाउंट लाभ वर्तमान शेष माइनस प्रारंभिक शेष प्लस पिछली निकासी के बराबर है। नीचे या पर/ऊपर प्रतिशत पूरे अनुरोध पर लागू होता है।',
  'account.prop-challenge.payout-rules.profit-split.marginal-help':
    'अनुरोध का जो हिस्सा इस खाता-लाभ सीमा से नीचे है, उस पर निचला हिस्सा लागू होता है; ऊपर वाले हिस्से पर ऊपरी हिस्सा लागू होता है।',
  'account.prop-challenge.payout-rules.profit-split.below':
    'सीमा से नीचे ट्रेडर हिस्सा (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-profit':
    'अकाउंट लाभ सीमा',
  'account.prop-challenge.payout-rules.profit-split.at-or-above':
    'सीमा पर या ऊपर ट्रेडर हिस्सा (%)',
  'account.prop-challenge.payout-rules.maximum-payouts': 'अधिकतम पेआउट',
  'account.prop-challenge.payout-rules.maximum-payout-outcome':
    'अंतिम पेआउट के बाद',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.continue':
    'अकाउंट जारी रखें',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.conclude':
    'अकाउंट समाप्त करें',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.promote':
    'अगले स्टेज पर आगे बढ़ाएँ',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.live-review':
    'लाइव रिव्यू के लिए पात्र',
  'account.prop-challenge.payout-rules.aftermath': 'स्वीकृत पेआउट के बाद',
  'account.prop-challenge.payout-rules.aftermath.unchanged':
    'पेआउट काटें; ड्रॉडाउन फ्लोर रखें',
  'account.prop-challenge.payout-rules.aftermath.lock':
    'पेआउट काटें; ड्रॉडाउन फ्लोर लॉक करें',
  'account.prop-challenge.payout-rules.aftermath.reset':
    'अकाउंट और ड्रॉडाउन रीसेट करें',
  'account.prop-challenge.payout-rules.drawdown-floor':
    'पेआउट के बाद ड्रॉडाउन फ्लोर',
  'account.prop-challenge.payout-rules.first-payout-exempt':
    'पहला पेआउट न्यूनतम चक्र लाभ नज़रअंदाज़ करता है',
  'account.prop-challenge.payout-rules.reset-cycle':
    'पेआउट के बाद पात्रता चक्र रीसेट करें',
  'account.prop-challenge.payout-rules.group.eligibility': 'पात्रता',
  'account.prop-challenge.payout-rules.group.availability': 'उपलब्ध पेआउट',
  'account.prop-challenge.payout-rules.group.terms': 'पेआउट शर्तें',
  'account.prop-challenge.payout-rules.group.aftermath': 'पेआउट के बाद',
  'account.prop-challenge.payout.requirement.elapsed-hours': 'बीता समय',
  'account.prop-challenge.payout-rules.minimum-elapsed-hours': 'न्यूनतम बीते घंटे',
  'account.merge.challenge.move-earlier': '{account} को पहले ले जाएँ',
  'account.merge.challenge.move-later': '{account} को बाद में ले जाएँ',
  'account.merge.warning.use-profile-balance': 'फर्म का बैलेंस उपयोग करें',
  'account.merge.warning.edit-phases': 'फेज संपादित करें',
  'account.merge.title': 'चैलेंज सेटअप',
  'account.merge.loading': 'लोड हो रहा है...',
  'account.merge.step.accounts': 'अकाउंट्स',
  'account.merge.step.phases': 'फेज',
  'account.merge.step.review': 'रिव्यू',
  'account.merge.accounts.title': 'मर्ज करने वाले अकाउंट',
  'account.merge.accounts.show-archived': 'संग्रहीत दिखाएँ',
  'account.merge.accounts.empty': 'कोई पात्र अकाउंट नहीं',
  'account.merge.target.title': 'लक्ष्य अकाउंट',
  'account.merge.target.keep': 'रखें',
  'account.merge.target.new': 'नया नाम',
  'account.merge.phase.name': 'फेज',
  'account.merge.phase.status': 'स्थिति',
  'account.merge.phase.started': 'शुरू',
  'account.merge.phase.completed': 'पूर्ण',
  'account.merge.phase.no-rules': 'कोई नहीं',
  'account.merge.review.notes': 'ट्रेड्स स्थानांतरित',
  'account.merge.review.identities': 'ब्रोकर अकाउंट्स',
  'account.merge.warning.trade-outside-window': 'अपनी फेज विंडो के बाहर ट्रेड्स',
  'account.merge.warning.identity-shared': 'पहचान कई अकाउंट ने दावा की',
  'account.merge.warning.copy-trading-dropped': 'कॉपी ट्रेडिंग अवधि हटाई गई',
  'account.merge.error.too-few-sources': 'कम से कम दो अकाउंट चुनें।',
  'account.merge.error.target-needs-balance':
    'इस खाते का शुरुआती बैलेंस 0 है, इसलिए प्रतिशत लक्ष्य मापा नहीं जा सकता। राशि वाला लक्ष्य इस्तेमाल करें, या रद्द करके पहले खाते का प्रारंभिक बैलेंस सेट करें।',
  'account.merge.error.duplicate-source': 'एक अकाउंट दो बार सूचीबद्ध है।',
  'account.merge.error.target-exists': 'वह नाम दूसरे अकाउंट का है।',
  'account.merge.error.currency-mismatch': 'अकाउंट अलग मुद्राएँ उपयोग करते हैं।',
  'account.merge.error.timeline-not-monotonic':
    'फेज शुरू समय बढ़ते क्रम में होने चाहिए।',
  'account.merge.error.invalid-override': 'इस फेज की तिथियाँ जाँचें।',
  'account.merge.error.source-missing': 'एक अकाउंट की सहेजी सेटिंग्स नहीं हैं।',
  'account.merge.error.unknown': 'मर्ज विफल।',
  'account.merge.action.merge': 'मर्ज करें',
  'account.merge.action.undo': 'पूर्ववत करें',
  'account.merge.action.looks-right': 'सही है',
  'account.merge.action.delete': 'लेगेसी अकाउंट हटाएँ',
  'account.merge.notice.converted': 'चैलेंज में कनवर्ट किया गया',
  'account.merge.summary.intro': 'जाँचें कि यह आपके चैलेंज से मेल खाता है:',
  'account.merge.summary.phases': 'फेज: {phases}',
  'account.merge.summary.current': 'अभी {phase} ({stage}) में, {date} को शुरू',
  'account.merge.summary.current-stage': 'अभी {phase} में, {date} को शुरू',
  'account.merge.summary.trades': '{total} में से {counted} ट्रेड चैलेंज में गिने जाते हैं',
  'account.merge.summary.trades-missing':
    '{total} में से {counted} ट्रेड चैलेंज में गिने जाते हैं। बाकी किसी भी फेज की तारीखों में नहीं आते।',
  'account.merge.summary.rules': '{phase} के नियम: {rules}',
  'account.merge.summary.no-rules':
    '{phase} के लिए अभी कोई नियम नहीं। अकाउंट संपादित करें में अपनी फर्म के नियम जोड़ें।',
  'account.merge.notice.title': '{accounts} से मर्ज किया गया',
  'account.merge.notice.error': 'क्रिया विफल।',
  'account.merge.undo.title': 'मर्ज पूर्ववत करें',
  'account.merge.undo.message': 'लेगेसी अकाउंट और उनके ट्रेड्स पुनर्स्थापित करता है।',
  'account.merge.delete.title': 'लेगेसी अकाउंट हटाएँ',
  'account.merge.delete.message':
    'संग्रहीत लेगेसी अकाउंट हटाता है। इसे पूर्ववत नहीं किया जा सकता।',
  'command.open-legacy-challenge-onboarding': 'प्रॉप चैलेंज सेट अप करें',
  'account.merge.step.challenge': 'चैलेंज',
  'account.merge.action.convert': 'कनवर्ट करें',
  'account.merge.profile.applied': 'लागू: {firm} · {challenge}',
  'account.merge.profile.remove': 'हटाएँ',
  'account.merge.phase.apply-profile': 'फर्म के नियम लागू करें',
  'account.merge.profile.replace-rules.title': 'हाथ से लिखे नियम बदलें?',
  'account.merge.profile.replace-rules.body':
    '{firm} की प्रोफ़ाइल हर चरण के नियम तय करती है। इस पृष्ठ पर लिखे नियम बदल दिए जाएँगे।',
  'account.merge.profile.replace-rules.confirm': 'नियम बदलें',
  'guide.legacy-setup.list.title': 'बिना चैलेंज वाला हर खाता यहाँ सूचीबद्ध है',
  'guide.legacy-setup.list.description':
    'हर खाते के लिए तय करें। “जैसा है वैसा रहने दें” उसे ठीक वैसा ही रखता है; आप इसे बाद में डैशबोर्ड सेटिंग्स से कभी भी सेट कर सकते हैं।',
  'guide.legacy-setup.assign.title': 'एक चैलेंज के चरणों को साथ रखें',
  'guide.legacy-setup.assign.description':
    'जो खाते एक ही चैलेंज के चरण थे, वे एक समूह में जाते हैं (मिलते-जुलते नामों से हम समूह सुझाते हैं)। अकेला खाता एक-चरण वाला चैलेंज बन जाता है।',
  'guide.legacy-setup.continue.title': 'हर चैलेंज के लिए एक छोटा सेटअप',
  'guide.legacy-setup.continue.description':
    'जारी रखें हर समूह के लिए बारी-बारी से चैलेंज सेटअप खोलता है। जब तक आप हर एक की पुष्टि नहीं करते, कुछ नहीं बदलता।',
  'guide.merge-wizard.target.title': 'एक खाता इतिहास रखता है',
  'guide.merge-wizard.target.description':
    'लक्ष्य खाता सभी चरणों के साथ बना रहता है। बाकी संग्रहीत होते हैं, हटाए नहीं जाते, और उनके ट्रेड लक्ष्य खाते में चले जाते हैं।',
  'guide.merge-wizard.identity.title': 'अपनी फर्म के नियम चुनें',
  'guide.merge-wizard.identity.description':
    'फेज और नियम भरने के लिए अपनी फर्म और प्लान चुनें। आपकी फर्म सूची में नहीं है? अन्य / कस्टम फर्म चुनें और अगले पेज पर नियम सेट करें।',
  'guide.merge-wizard.identity.free-title': 'अपने चैलेंज का नाम रखें',
  'guide.merge-wizard.identity.free-description':
    'इसे एक नाम दें, और चाहें तो अपनी फर्म का भी। पिछले चैलेंज के सेव किए नियम इसके फेज और नियम भर देते हैं; वरना आप उन्हें अगले पेज पर सेट करें।',
  'guide.merge-wizard.phases.title': 'हर चरण जाँचें',
  'guide.merge-wizard.phases.description':
    'स्टेज प्रकार सेट करें, पूरे किए चरणों को पास और वर्तमान को सक्रिय चिह्नित करें, और तिथियाँ पुष्टि करें।',
  'guide.merge-wizard.review.title': 'पुष्टि से पहले कुछ नहीं होता',
  'guide.merge-wizard.review.description':
    'बदलने के बाद अकाउंट पेज दिखाता है कि क्या सेट हुआ ताकि आप जाँच सकें, और आप वहीं से पूर्ववत कर सकते हैं।',
  'account.merge.challenge.accounts': 'अकाउंट्स',
  'account.merge.challenge.order-hint': 'सबसे पुराना फेज पहले',
  'account.merge.challenge.single-hint': 'यह अकाउंट स्वयं एक चैलेंज बन जाता है',
  'account.merge.phase.broker-accounts.one': '{count} ब्रोकर अकाउंट',
  'account.merge.phase.broker-accounts.few': '{count} ब्रोकर अकाउंट',
  'account.merge.phase.broker-accounts.many': '{count} ब्रोकर अकाउंट',
  'account.merge.phase.broker-accounts.other': '{count} ब्रोकर अकाउंट',
  'account.merge.review.phase-count.one': 'फेज',
  'account.merge.review.phase-count.few': 'फेज',
  'account.merge.review.phase-count.many': 'फेज',
  'account.merge.review.phase-count.other': 'फेज',
  'account.merge.phase.pending': 'लंबित',
  'account.merge.phase.starts-after': '{phase} पास होने के बाद शुरू होगा',
  'account.merge.phase.pending-rules': 'नियम: {rules}',
  'account.merge.review.archived': 'संग्रहीत',
  'account.merge.review.starts-after': '{phase} के बाद',
  'account.merge.review.since': '{date} से',
  'account.merge.sequence': 'चैलेंज {total} में से {index}',
  'account.merge.warning.balance-differs': 'शुरुआती बैलेंस फर्म के नियमों से अलग है',
  'account.merge.error.profile-phase-mismatch':
    'फर्म नियमों में फेज से ज़्यादा अकाउंट हैं',
  'account.merge.error.profile-currency-mismatch':
    'फर्म के नियम इन अकाउंट से अलग मुद्रा उपयोग करते हैं।',
  'account.merge.error.source-changed':
    'एक अकाउंट बदल गया। मर्ज की फिर से समीक्षा करें।',
  'account.merge.error.multiple-active-phases':
    'केवल अंतिम अकाउंट अभी सक्रिय रह सकता है।',
  'account.merge.error.phases-after-failed-source':
    'विफल खाता चैलेंज समाप्त कर देता है, इसलिए उसे अंत में चुना जाना चाहिए।',
  'account.merge.error.copy-trading-overlap':
    'कॉपी-ट्रेडिंग अवधियाँ ओवरलैप हो रही हैं। पहले एक को बंद करें।',
  'onboarding.legacy-challenge.legend':
    'चुनें कि हर पुराने अकाउंट का क्या होगा। क्या आपके पास हर फेज के लिए अलग अकाउंट था, जैसे फेज 1 और फंडेड? उन्हें एक ही चैलेंज में रखें ताकि वे फेज वाला एक अकाउंट बन जाएँ।',
  'onboarding.legacy-challenge.assign.leave': 'सामान्य अकाउंट रखें',
  'onboarding.legacy-challenge.assign.own': 'चैलेंज बनाएँ',
  'onboarding.legacy-challenge.assign.group': 'चैलेंज {letter} में जोड़ें',
  'onboarding.legacy-challenge.assign.new-group': 'नए चैलेंज में मिलाएँ…',
  'onboarding.legacy-challenge.action.continue': 'जारी रखें',
  'onboarding.legacy-challenge.action.continue-count': '{count} सेट अप करें',
  'guide.action-step.dismiss': 'अभी नहीं',
  'guide.legacy-challenge.title': 'इस अपडेट से पहले के अकाउंट सेट करें',
  'guide.legacy-challenge.description':
    'पुराने इवैल्यूएशन या फंडेड अकाउंट को चैलेंज में बदलें। सेटअप आपको फेज और तारीखों से गुज़ारता है और अंत में दिखाता है कि क्या सेट हुआ ताकि आप जाँच सकें।',
  'guide.legacy-challenge.action': 'मेरे अकाउंट सेट अप करें',
  'onboarding.legacy-challenge.title': 'प्रॉप चैलेंज',
  'onboarding.legacy-challenge.action.skip': 'छोड़ें',
  'onboarding.legacy-challenge.accounts.show-archived': 'संग्रहीत दिखाएँ',
  'onboarding.legacy-challenge.accounts.empty': 'सेट अप करने के लिए कोई अकाउंट नहीं',
  'onboarding.legacy-challenge.loading': 'लोड हो रहा है...',
  'onboarding.legacy-challenge.suggested': 'सुझाया गया',
  'onboarding.legacy-challenge.row.aria': '{account} के लिए क्रिया',
  'onboarding.legacy-challenge.status.combined': 'जोड़ा गया',
  'onboarding.legacy-challenge.status.converted': 'कनवर्ट किया गया',
  'onboarding.legacy-challenge.entry.name': 'प्रॉप चैलेंज',
  'onboarding.legacy-challenge.entry.desc':
    'मौजूदा अकाउंट को चैलेंज में जोड़ें या कनवर्ट करें।',
  'onboarding.legacy-challenge.entry.action': 'सेट अप करें',
  'account.prop-challenge.field.help-label': 'सहायता: {field}',
  'account.prop-challenge.payout-rules.help.cycle':
    'प्रवेश वाले दिनों, न्यूनतम शुद्ध लाभ वाले दिनों या बीते कैलेंडर दिनों से प्रतीक्षा मापता है। कोई चक्र नहीं केवल यह दिन-संबंधी शर्त बंद करता है।',
  'account.prop-challenge.payout-rules.help.days':
    'चुने चक्र के आवश्यक दिन: प्रवेश दिन, पर्याप्त वास्तविक शुद्ध लाभ वाले दिन या पूरे 24 घंटे की अवधि।',
  'account.prop-challenge.payout-rules.help.daily-profit':
    'लागत के बाद न्यूनतम दैनिक वास्तविक शुद्ध लाभ। ट्रेड आपके ट्रेडिंग-दिन की समाप्ति के अनुसार जोड़े जाते हैं। सीमा शून्य से अधिक होनी चाहिए।',
  'account.prop-challenge.payout-rules.help.qualifying-days':
    'प्रतीक्षा चक्र के साथ लाभ-योग्य दिनों की शर्त जोड़ता है। मौजूदा भुगतान चक्र में दोनों शर्तें पूरी होनी चाहिए।',
  'account.prop-challenge.payout-rules.help.profitable-days':
    'मौजूदा चक्र के अलग-अलग दिन जिनका वास्तविक शुद्ध लाभ दैनिक न्यूनतम तक पहुँचता है।',
  'account.prop-challenge.payout-rules.help.anchor':
    'कैलेंडर प्रतीक्षा चक्र की शुरुआत या पहले प्रवेश से शुरू होती है। रीसेट चालू हो तो दर्ज निकासी अगला चक्र शुरू करती है।',
  'account.prop-challenge.payout-rules.help.elapsed-hours':
    'मौजूदा चक्र के पहले प्रवेश से बीते घंटे। ट्रेड न हो तो घड़ी शुरू नहीं होती। खाली रखने से शर्त बंद होती है।',
  'account.prop-challenge.payout-rules.help.request-window':
    'हर दिन या तय समय क्षेत्र के चुने दिनों में अनुरोध की अनुमति। बाकी शर्तें लागू रहती हैं।',
  'account.prop-challenge.payout-rules.help.time-zone':
    'अनुमत अनुरोध-दिन तय करने का समय क्षेत्र, जैसे America/New_York । ट्रेडिंग-दिन की समाप्ति नहीं बदलता।',
  'account.prop-challenge.payout-rules.help.request-days':
    'चुने समय क्षेत्र में अनुमत सप्ताह के दिन। कम से कम एक दिन चुनें।',
  'account.prop-challenge.payout-rules.help.minimum-balance':
    'भुगतान से पहले आवश्यक बैलेंस; उपलब्ध लाभ की गणना वाला न्यूनतम बैलेंस नहीं। खाली रखने से यह शर्त बंद होती है।',
  'account.prop-challenge.payout-rules.help.cycle-profit':
    'मौजूदा चक्र का आवश्यक वास्तविक शुद्ध ट्रेडिंग लाभ। जमा और बैलेंस सुधार नहीं गिने जाते। खाली रखने से शर्त बंद होती है।',
  'account.prop-challenge.payout-rules.help.profit-schedule':
    'पहले, दूसरे और बाद के भुगतान के न्यूनतम लाभ कॉमा से अलग करें। यह एकल न्यूनतम चक्र-लाभ की जगह लेता है।',
  'account.prop-challenge.payout-rules.help.repeat-final':
    'सूची से आगे के भुगतान क्रमांकों पर अंतिम मान दोहराता है।',
  'account.prop-challenge.payout-rules.help.positive-cycle':
    'पहले दर्ज भुगतान के बाद चक्र का वास्तविक शुद्ध ट्रेडिंग लाभ शून्य से अधिक होना चाहिए।',
  'account.prop-challenge.payout-rules.help.consistency':
    'सबसे बड़ा दैनिक लाभ भाग वास्तविक शुद्ध चक्र-लाभ। नुकसान वाले दिन कुल घटाकर प्रतिशत बढ़ा सकते हैं। खाली रखने से सीमा बंद होती है।',
  'account.prop-challenge.payout-rules.help.consistency-schedule':
    'हर भुगतान क्रमांक के लिए सर्वोत्तम दिन की प्रतिशत सीमाएँ कॉमा से अलग करें। यह एकल स्थिरता सीमा की जगह लेता है।',
  'account.prop-challenge.payout-rules.help.availability':
    'चरण के शुरुआती बैलेंस या चुने न्यूनतम से ऊपर अनुरोध योग्य लाभ की गणना। प्रतिशत और अन्य सीमाएँ भी लागू होती हैं।',
  'account.prop-challenge.payout-rules.help.balance-floor':
    'उपलब्ध लाभ से बाहर रखा गया बैलेंस। निकासी हिस्सा केवल अतिरिक्त राशि पर लागू होता है; ड्रॉडाउन नियम नहीं बदलता।',
  'account.prop-challenge.payout-rules.help.balance-floor-first-payouts':
    'कितने पेआउट पर बैलेंस फ्लोर लागू होता है। बाद के पेआउट केवल ड्रॉडाउन फ्लोर से सीमित होते हैं। हर पेआउट पर फ्लोर लागू करने के लिए खाली छोड़ें।',
  'account.prop-challenge.payout-rules.help.below-floor-allowance':
    'बैलेंस फ्लोर तक पहुँचने के बाद, एक अनुरोध उसे फ्लोर से इतनी राशि तक नीचे ले जा सकता है। कोई छूट न देने के लिए खाली छोड़ें।',
  'account.prop-challenge.payout-rules.help.request-percent':
    'चुने न्यूनतम से ऊपर बैलेंस का अनुरोध योग्य प्रतिशत। अनुरोध तथा नए लाभ की सीमाएँ इसे कम कर सकती हैं।',
  'account.prop-challenge.payout-rules.help.minimum-request':
    'सबसे छोटा अनुमत भुगतान अनुरोध। गणना की गई उपलब्ध राशि भी इस न्यूनतम तक पहुँचना चाहिए।',
  'account.prop-challenge.payout-rules.help.maximum':
    'स्थिर सीमा, सिर्फ पहले भुगतान की सीमा, भुगतान क्रमांक के अनुसार सीमा या चक्र-लाभ का प्रतिशत। कोई अधिकतम नहीं केवल यह सीमा हटाता है।',
  'account.prop-challenge.payout-rules.help.maximum-amount':
    'लाभ बाँटने से पहले अधिकतम सकल अनुरोध। उपलब्ध लाभ और अन्य सीमाएँ राशि कम कर सकती हैं।',
  'account.prop-challenge.payout-rules.help.maximum-first-payouts':
    'यह अधिकतम कितने पेआउट को सीमित करता है। बाद के पेआउट पर इस सेटिंग से कोई सीमा नहीं होती। हर पेआउट को सीमित करने के लिए खाली छोड़ें।',
  'account.prop-challenge.payout-rules.help.first-maximum':
    'इस चरण के सिर्फ पहले भुगतान की सकल सीमा। उसके बाद यह हटती है, पर बाकी सीमाएँ लागू रहती हैं।',
  'account.prop-challenge.payout-rules.help.maximum-schedule':
    'हर भुगतान की सकल सीमा कॉमा से अलग करें। अंतिम मान न दोहराने पर आगे के असूचीबद्ध भुगतान की सीमा शून्य होती है।',
  'account.prop-challenge.payout-rules.help.maximum-percent':
    'सकल अनुरोध को वास्तविक शुद्ध चक्र-लाभ के इस प्रतिशत तक सीमित करता है। यह बैलेंस के निकासी हिस्से से अलग है।',
  'account.prop-challenge.payout-rules.help.lifetime-days':
    'नई उपलब्धता और अनुरोध सीमाओं के लिए पूरे फंडेड चरण के योग्य दिनों का कुल। चक्र रीसेट यह संख्या नहीं मिटाता।',
  'account.prop-challenge.payout-rules.help.split-model':
    'स्थिर हिस्सा या संचित सकल भुगतान अथवा खाते के कुल लाभ के अनुसार दरें। बाँटने की दर प्राप्त राशि तय करती है, अनुरोध सीमा नहीं।',
  'account.prop-challenge.payout-rules.help.trader-share':
    'इस दर पर ट्रेडर को दिया जाने वाला सकल अनुरोध का प्रतिशत। बाकी फर्म को मिलता है।',
  'account.prop-challenge.payout-rules.help.cumulative-threshold':
    'इस चरण के दर्ज सकल भुगतान जहाँ आगे वाली दर शुरू होती है। सीमा पार करने वाले अनुरोध के हिस्सों पर दोनों दरें लगती हैं।',
  'account.prop-challenge.payout-rules.help.maximum-payouts':
    'चरण में अनुमत दर्ज भुगतान की संख्या। पहुँचने पर आगे के भुगतान रोक दिए जाते हैं। खाली रखने से संख्या-सीमा हटती है।',
  'account.prop-challenge.payout-rules.help.maximum-outcome':
    'अंतिम भुगतान के बाद जारी रखें, खाता समाप्त करें, अगला चरण या लाइव समीक्षा की पात्रता। पात्रता अपने आप स्वीकृति नहीं है।',
  'account.prop-challenge.payout-rules.help.aftermath':
    'दर्ज भुगतान के बाद बैलेंस और ड्रॉडाउन: अनुरोध घटाएँ, घटाकर न्यूनतम लॉक करें या शुरुआती बैलेंस और ड्रॉडाउन रीसेट करें।',
  'account.prop-challenge.payout-rules.help.drawdown-floor':
    'संबंधित विकल्प में भुगतान के बाद लॉक होने वाला ड्रॉडाउन न्यूनतम। शेष बैलेंस इसके ऊपर रहना चाहिए।',
  'account.prop-challenge.payout-rules.help.first-exempt':
    'इस चरण के पहले भुगतान में न्यूनतम चक्र-लाभ शून्य माना जाता है: मौजूदा चक्र का वास्तविक शुद्ध लाभ नकारात्मक नहीं हो सकता। अन्य शर्तें लागू रहती हैं।',
  'account.prop-challenge.payout-rules.help.reset-cycle':
    'दर्ज भुगतान के बाद दिन, दैनिक लाभ, चक्र-लाभ और स्थिरता रीसेट करता है। पूरे चरण के योग्य दिन बने रहते हैं; पूर्वावलोकन कुछ रीसेट नहीं करता।',

  
  'actions.value.cleared': 'हटाया गया',
  'actions.trade.set.account_id': 'खाता: {value}',
  'actions.trade.set.setup_id': 'सेटअप: {value}',
  'actions.trade.set.setup_ids': 'सेटअप: {value}',
  'actions.trade.review-answer.set': 'ट्रेड रिव्यू उत्तर: {question}',
  'actions.trade.review-answer.clear': 'ट्रेड रिव्यू उत्तर हटाएँ: {question}',
  'actions.trade.set.stop_loss': 'स्टॉप लॉस: {value}',
  'actions.trade.thesis.set': 'थीसिस अपडेट करें',
  'actions.trade.thesis.clear': 'थीसिस हटाएँ',
  'actions.trade.reviewed.mark': 'समीक्षित के रूप में चिह्नित करें',
  'actions.trade.reviewed.unmark': 'असमीक्षित के रूप में चिह्नित करें',
  'actions.trade.notes.set': 'नोट्स बदलें',
  'actions.trade.rating.set': 'रेटिंग: {value}/5',
  'actions.trade.rating.clear': 'रेटिंग हटाएँ',
  'actions.trade.stop-losses': 'स्टॉप लॉस: {value}',
  'actions.trade.stop-losses.clear': 'स्टॉप लॉस हटाएँ',
  'actions.trade.take-profits': 'टेक प्रॉफिट: {value}',
  'actions.trade.take-profits.clear': 'टेक प्रॉफिट हटाएँ',
  'actions.trade.set.take_profit': 'टेक प्रॉफिट: {value}',
  'actions.trade.set.risk_amount': 'जोखिम राशि: {value}',
  'actions.trade.add-tags': 'टैग जोड़ें: {labels}',
  'actions.trade.remove-tags': 'टैग हटाएँ: {labels}',
  'actions.trade.add-mistakes': 'गलतियाँ जोड़ें: {labels}',
  'actions.trade.remove-mistakes': 'गलतियाँ हटाएँ: {labels}',
  'actions.review.summary': 'सारांश बदलें',
  'actions.review.target.day': 'दैनिक समीक्षा {date}',
  'actions.review.target.week': 'साप्ताहिक समीक्षा {date}',
  'actions.review.target.month': 'मासिक समीक्षा {date}',
  'actions.review.target.quarter': 'त्रैमासिक समीक्षा {date}',
  'actions.review.target.year': 'वार्षिक समीक्षा {date}',
  'agent-requests.deny': 'अस्वीकार करें',
  'agent-requests.approve': 'स्वीकृत करें',
  'actions.options.catalog.tags': 'टैग',
  'actions.options.catalog.mistakes': 'गलतियाँ',
  'actions.options.catalog.account_types': 'खाता प्रकार',
  'actions.options.catalog.events': 'इवेंट',
  'actions.options.create': 'बनाएँ: {labels}',
  'actions.options.set-color': '{value} का रंग सेट करें',
  'actions.options.clear-color': '{value} का रंग हटाएँ',
  'actions.options.update-style': '{value} की शैली अपडेट करें',
  'actions.options.rename.one':
    '{count} नोट में {source} का नाम बदलकर {target} करें',
  'actions.options.rename.other':
    '{count} नोट्स में {source} का नाम बदलकर {target} करें',
  'actions.options.rename-account-type.one':
    '{count} खाते के लिए {source} का नाम बदलकर {target} करें',
  'actions.options.rename-account-type.other':
    '{count} खातों के लिए {source} का नाम बदलकर {target} करें',
  'actions.options.merge.one': '{count} नोट में {source} को {target} में मर्ज करें',
  'actions.options.merge.other': '{count} नोट्स में {source} को {target} में मर्ज करें',
  'actions.options.delete.one': '{count} नोट से {value} हटाएँ',
  'actions.options.delete.other': '{count} नोट्स से {value} हटाएँ',
  'actions.options.delete-entry': '{value} हटाएँ',
  'actions.options.move': '{value} को {before} से पहले ले जाएँ',
  'actions.options.move-last': '{value} को अंत में ले जाएँ',
  'actions.configuration.target.settings': 'सेटिंग्स',
  'actions.configuration.target.dashboard_layouts': 'डैशबोर्ड लेआउट',
  'actions.configuration.target.home_layouts': 'होम लेआउट',
  'actions.configuration.target.review_templates': 'समीक्षा टेम्पलेट',
  'actions.configuration.target.session_workflows': 'सेशन वर्कफ़्लो',
  'actions.configuration.settings': '{count} सेटिंग्स बदलें',
  'actions.configuration.create': '{name} बनाएँ',
  'actions.configuration.duplicate': '{name} को प्रति के रूप में बनाएँ',
  'actions.configuration.replace': '{name} बदलें',
  'actions.configuration.rename': '{name} नाम दें',
  'actions.configuration.delete': '{name} हटाएँ',
  'actions.configuration.delete-question.one':
    '“{name}” और {workflows} में उसका {count} प्लेसमेंट हटाएँ',
  'actions.configuration.delete-question.other':
    '“{name}” और {workflows} में उसके {count} प्लेसमेंट हटाएँ',
  'actions.configuration.delete-question-workflows.one': '{count} वर्कफ़्लो',
  'actions.configuration.delete-question-workflows.other': '{count} वर्कफ़्लो',
  'actions.configuration.delete-question-unused':
    '“{name}” हटाएँ (किसी वर्कफ़्लो में उपयोग नहीं)',
  'actions.configuration.set-active': '{name} को सक्रिय लेआउट बनाएँ',
  'actions.configuration.set-goal': '{goal} सेट करें',
  'actions.configuration.set-default': 'डिफ़ॉल्ट {type} टेम्पलेट बदलें',
  'actions.configuration.reset-default':
    'डिफ़ॉल्ट रूप से बिल्ट-इन {type} टेम्पलेट उपयोग करें',
  'actions.setup.target': 'सेटअप {name}',
  'actions.setup.update': 'अपडेट करें: {fields}',
  'actions.setup.field.status': 'स्थिति',
  'actions.setup.field.direction': 'दिशा',
  'actions.setup.field.color': 'रंग',
  'actions.setup.field.tags': 'टैग',
  'actions.setup.field.preferred_sessions': 'पसंदीदा सेशन',
  'actions.setup.field.preferred_timeframes': 'पसंदीदा टाइमफ़्रेम',
  'actions.setup.field.preferred_tickers': 'पसंदीदा टिकर',
  'actions.setup.field.playbook': 'प्लेबुक',
  'actions.setup.field.rules': 'नियम',
  'actions.setup.field.linked_notes': 'लिंक किए गए नोट',
  'actions.mistake.target': 'गलती {name}',
  'actions.mistake.update': 'अपडेट करें: {fields}',
  'actions.mistake.field.status': 'स्थिति',
  'actions.mistake.field.color': 'रंग',
  'actions.mistake.field.tags': 'टैग',
  'actions.mistake.field.plan_items': 'सुधार योजना',
  'actions.mistake.field.notes': 'नोट्स',
  'actions.mistake.field.linked_notes': 'लिंक किए गए नोट',
  'actions.trade.set.direction': 'दिशा: {value}',
  'actions.trade.set.direct_pnl': 'डायरेक्ट P&L: {value}',
  'actions.trade.set.commission': 'कमीशन: {value}',
  'actions.trade.set.fees': 'शुल्क: {value}',
  'actions.trade.set.swap': 'स्वैप: {value}',
  'actions.trade.executions': 'निष्पादन बदलें: {entries}, {exits}',
  'actions.trade.set.missed_reason': 'छूटने का कारण: {value}',
  'actions.trade.set.exit_reason': 'एग्ज़िट का कारण: {value}',
  'actions.trade.set.instrument': 'इंस्ट्रूमेंट: {value}',
  'actions.trade.set.asset_type': 'एसेट टाइप: {value}',
  'actions.trade.set.option': 'ऑप्शन: {value}',
  'actions.trade.set.entry_time': 'प्रवेश समय: {value}',
  'actions.trade.set.exit_time': 'निकास समय: {value}',
  'actions.trade.set.commission_type': 'कमीशन प्रकार: {value}',
  'actions.trade.set.rebate': 'रिबेट: {value}',
  'actions.trade.set.currency': 'मुद्रा: {value}',
  'actions.trade.set.fx_rate': 'FX दर: {value}',
  'actions.trade.set.forex_conversion_rate': 'फॉरेक्स रूपांतरण दर: {value}',
  'actions.trade.set.exchange': 'एक्सचेंज: {value}',
  'actions.trade.set.dollar_per_point': 'डॉलर प्रति पॉइंट: {value}',
  'actions.trade.set.tick_size': 'टिक साइज़: {value}',
  'actions.trade.set.tick_value': 'टिक वैल्यू: {value}',
  'actions.trade.set.lot_size': 'लॉट साइज़: {value}',
  'actions.trade.set.pip_value': 'पिप वैल्यू: {value}',
  'actions.trade.set.pip_size': 'पिप साइज़: {value}',
  'actions.trade.set.contract_size': 'कॉन्ट्रैक्ट साइज़: {value}',
  'actions.trade.set.leverage_ratio': 'लेवरेज अनुपात: {value}',
  'actions.trade.set.mae': 'MAE: {value}',
  'actions.trade.set.mfe': 'MFE: {value}',
  'actions.trade.set.mae_price': 'MAE मूल्य: {value}',
  'actions.trade.set.mfe_price': 'MFE मूल्य: {value}',
  'actions.trade.set.unrealized_price_snapshot': 'अप्राप्त मूल्य: {value}',
  'actions.trade.remove-executions': 'निष्पादन हटाएँ; डायरेक्ट P&L रखें',
  'actions.trade.ideal-exits': 'आदर्श निकास: {value}',
  'actions.trade.ideal-exits.clear': 'आदर्श निकास हटाएँ',
  'actions.trade.dividends': 'लाभांश: {value}',
  'actions.trade.dividends.clear': 'लाभांश हटाएँ',
  'actions.trade.create.result-only':
    '{type} बनाएँ: {direction} {instrument}, परिणाम {pnl}',
  'actions.trade.create':
    '{type} बनाएँ: {direction} {instrument}, {entries}, {exits}',
  'actions.trade.create.new-instrument': '{instrument} को इंस्ट्रूमेंट में जोड़ें',
  'actions.trade.set-type': 'प्रकार बदलें: {source} से {target}',
  'actions.trade.delete': 'ट्रेड नोट को ट्रैश में भेजें',
  'actions.trade.repair-property': 'प्रॉपर्टी ठीक करें: {name}',
  'actions.trade.custom-fields': 'कस्टम फ़ील्ड: {labels}',
  'actions.custom-field.create': 'फ़ील्ड {label} बनाएँ ({type})',
  'actions.custom-field.field.label': 'लेबल',
  'actions.custom-field.field.options': 'विकल्प',
  'actions.custom-field.field.validation': 'सत्यापन',
  'actions.custom-field.field.placeholder': 'प्लेसहोल्डर',
  'actions.custom-field.field.helper_text': 'सहायक पाठ',
  'actions.custom-field.field.allow_create_options': 'ट्रेड से नए विकल्प',
  'actions.custom-field.order-target': 'कस्टम फ़ील्ड',
  'actions.custom-field.reorder': 'नया क्रम: {labels}',
  'actions.dashboard-comparison.create': 'तुलना {comparison} सहेजें',
  'actions.dashboard-comparison.field.name': 'नाम',
  'actions.dashboard-comparison.field.a': 'फ़िल्टर A',
  'actions.dashboard-comparison.field.b': 'फ़िल्टर B',
  'actions.verified-share.revoke': 'सार्वजनिक सत्यापन पेज को सभी के लिए वापस लें',
  'actions.dashboard-comparison.delete': 'डैशबोर्ड फ़िल्टर मेनू से हटाएँ',
  'actions.session-log-tag.create': 'टैग {short} {label} बनाएँ',
  'actions.session-log-tag.field.label': 'नाम',
  'actions.session-log-tag.field.short_label': 'छोटा लेबल',
  'actions.session-log-tag.field.color': 'रंग',
  'actions.session-log-tag.field.requires_resolution': 'वर्गीकरण आवश्यक',
  'actions.session-log-tag.field.lesson': 'सबक टैग',
  'actions.session-log-tag.delete-alert-rule':
    'सत्र लॉग अलर्ट नियम इस टैग को गिनता है',
  'actions.custom-field.delete.one':
    'फ़ील्ड हटाएँ; {count} ट्रेड अपना मान बनाए रखता है',
  'actions.custom-field.delete.other':
    'फ़ील्ड हटाएँ; {count} ट्रेड अपने मान बनाए रखते हैं',
  'actions.session-log-tag.delete.one':
    'कंपोज़र से टैग हटाएँ; सत्र लॉग का {count} दिन इसे बनाए रखता है',
  'actions.session-log-tag.delete.other':
    'कंपोज़र से टैग हटाएँ; सत्र लॉग के {count} दिन इसे बनाए रखते हैं',
  'actions.review.answers.one': '{count} प्रश्न का उत्तर दें',
  'actions.review.answers.other': '{count} प्रश्नों के उत्तर दें',
  'actions.review.goals.one': '{count} लक्ष्य तय करें',
  'actions.review.goals.other': '{count} लक्ष्य तय करें',
  'actions.review.checklist.one': '{count} चेकलिस्ट आइटम तय करें',
  'actions.review.checklist.other': '{count} चेकलिस्ट आइटम तय करें',
  'actions.review.key-levels':
    'मुख्य स्तर तय करें: {support} सपोर्ट, {resistance} रेज़िस्टेंस',
  'actions.review.key-level-groups': '{groups} के मुख्य स्तर तय करें',
  'actions.review.grade.mental': 'मानसिक ग्रेड: {value}',
  'actions.review.grade.technical': 'तकनीकी ग्रेड: {value}',
  'actions.review.reviewed': 'समीक्षित चिह्नित करें',
  'actions.review.not-reviewed': 'असमीक्षित चिह्नित करें',
  'actions.review.session-log.add.one': 'सत्र लॉग में {count} प्रविष्टि जोड़ें',
  'actions.review.session-log.add.other': 'सत्र लॉग में {count} प्रविष्टियाँ जोड़ें',
  'actions.review.session-log.update': 'सत्र लॉग प्रविष्टि अपडेट करें: {fields}',
  'actions.review.session-log.field.time': 'समय',
  'actions.review.session-log.field.tag_id': 'टैग',
  'actions.review.session-log.field.text': 'पाठ',
  'actions.review.session-log.field.resolved': 'वर्गीकरण',
  'actions.review.session-log.delete': 'सत्र लॉग प्रविष्टि हटाएँ',
  'actions.review.images.add.one': '{count} चित्र जोड़ें',
  'actions.review.images.add.other': '{count} चित्र जोड़ें',
  'actions.review.images.remove.one': '{count} चित्र हटाएँ',
  'actions.review.images.remove.other': '{count} चित्र हटाएँ',
  'actions.images.annotate.one': '{count} चित्र के टैग या नोट्स बदलें',
  'actions.images.annotate.other': '{count} चित्रों के टैग या नोट्स बदलें',
  'actions.review.key-events.add.one': '{count} मुख्य इवेंट जोड़ें',
  'actions.review.key-events.add.other': '{count} मुख्य इवेंट जोड़ें',
  'actions.review.key-events.update': 'मुख्य इवेंट {name} अपडेट करें',
  'actions.review.key-events.delete': 'मुख्य इवेंट {name} हटाएँ',
  'actions.review.day-trade-fields.set.one':
    'दिन के फ़ील्ड सेट करें और {count} ट्रेड अपडेट करें',
  'actions.review.day-trade-fields.set.other':
    'दिन के फ़ील्ड सेट करें और {count} ट्रेड अपडेट करें',
  'actions.session.unplanned.start': 'अनियोजित सेशन शुरू करें: {reason}',
  'actions.session.unplanned.stop': 'अनियोजित सेशन रोकें',
  'actions.account.create':
    '{currency} में {type} खाता बनाएँ, शुरुआती बैलेंस {balance}',
  'actions.account.field.account_type': 'प्रकार',
  'actions.account.field.currency': 'मुद्रा',
  'actions.account.field.created_date': 'शुरू होने की तारीख',
  'actions.account.field.initial_balance': 'शुरुआती बैलेंस',
  'actions.account.field.live_balance': 'लाइव बैलेंस',
  'actions.account.field.drawdown': 'ड्रॉडाउन',
  'actions.account.field.profit_target': 'लाभ लक्ष्य',
  'actions.account.field.monthly_cost': 'मासिक लागत',
  'actions.account.field.copy_trading': 'कॉपी ट्रेडिंग',
  'actions.account.rename': 'नाम बदलकर {name} करें',
  'actions.account.rename-trades.one':
    'इसका उपयोग करने वाला {count} ट्रेड अपडेट करें',
  'actions.account.rename-trades.other':
    'इसका उपयोग करने वाले {count} ट्रेड अपडेट करें',
  'actions.account.delete': 'खाता हटाएँ',
  'actions.account.transaction.deposit': '{date} को {amount} की जमा दर्ज करें',
  'actions.account.transaction.withdrawal':
    '{date} को {amount} की निकासी दर्ज करें',
  'actions.account.transaction.delete-deposit':
    '{date} की {amount} की जमा हटाएँ',
  'actions.account.transaction.delete-withdrawal':
    '{date} की {amount} की निकासी हटाएँ',
  'actions.prop-challenge.advance': '{from} पास करें और {to} शुरू करें',
  'actions.prop-challenge.conclude':
    '{phase} पास करें और चैलेंज को पास के रूप में पूरा करें',
  'actions.prop-challenge.account-type': 'खाते को {type} में बदलें',
  'actions.prop-challenge.fail': '{phase} और चैलेंज को असफल चिह्नित करें',
  'actions.prop-challenge.reopen': '{phase} फिर से खोलें',
  'actions.prop-challenge.cost.purchase': '{date} को {amount} की खरीद दर्ज करें',
  'actions.prop-challenge.cost.reset': '{date} को {amount} का रीसेट शुल्क दर्ज करें',
  'actions.prop-challenge.cost.activation':
    '{date} को {amount} का सक्रियण शुल्क दर्ज करें',
  'actions.prop-challenge.cost.other': '{date} को {amount} की लागत दर्ज करें',
  'actions.prop-challenge.cost.delete': '{date} की {amount} की लागत हटाएँ',
  'actions.prop-challenge.prior-payout.add':
    '{date} का {amount} का पिछला पेआउट दर्ज करें',
  'actions.prop-challenge.prior-payout.delete':
    '{date} का {amount} का पिछला पेआउट हटाएँ',
  'actions.prop-challenge.floor.set':
    'ड्रॉडाउन फ़्लोर {floor} पर सेट करें (उल्लंघन से पहले {remaining} की गुंजाइश)',
  'actions.prop-challenge.floor.replaces':
    'बैलेंस बदलने से पहले सेट किए गए {floor} के फ़्लोर की जगह लेता है',
  'actions.prop-challenge.floor.remove':
    '{floor} का ड्रॉडाउन फ़्लोर हटाएँ; फ़्लोर {restored} पर लौट आता है',
  'actions.prop-challenge.floor.remove-fails':
    'इससे चरण विफल हो जाता है: बैलेंस ने {date} को पिछले फ़्लोर को छुआ था',
  'actions.prop-challenge.configure.create.one':
    '{name} को {count} चरण के साथ सेट करें',
  'actions.prop-challenge.configure.create.other':
    '{name} को {count} चरणों के साथ सेट करें',
  'actions.prop-challenge.configure.update.one':
    '{name} अपडेट करें: {count} चरण और उसके नियम',
  'actions.prop-challenge.configure.update.other':
    '{name} अपडेट करें: {count} चरण और उनके नियम',
  'actions.prop-challenge.configure.remove-phase': 'लंबित चरण {phase} हटाएँ',
  'agent-history.title': 'एजेंट के हाल के बदलाव',
  'agent-history.empty': 'इस डिवाइस पर AI एजेंट के बदलाव यहाँ दिखते हैं।',
  'agent-history.undo': 'पूर्ववत करें',
  'agent-history.undone': 'पूर्ववत किया गया',
  'agent-history.undone-notice': 'एजेंट का बदलाव पूर्ववत किया गया।',
  'agent-history.undo-failed':
    'इस बदलाव का कुछ हिस्सा पूर्ववत नहीं हो सका क्योंकि बाद में उसे संपादित किया गया।',
  'agent-history.undo-in-use':
    'इस बदलाव का कुछ हिस्सा पूर्ववत नहीं हो सका क्योंकि वह आइटम अब आपके जर्नल में उपयोग हो रहा है।',
  'agent-history.partly-applied': 'इस बदलाव का केवल एक हिस्सा लागू हुआ।',
  'agent-history.not-applied': 'यह बदलाव लागू नहीं हुआ।',
  'agent-action.title.trade.create': 'ट्रेड बनाएँ',
  'agent-action.title.trade.update': 'ट्रेड अपडेट करें',
  'agent-action.title.trade.set_type': 'ट्रेड का प्रकार बदलें',
  'agent-action.title.trade.delete': 'ट्रेड हटाएँ',
  'agent-action.title.trade.repair_properties': 'ट्रेड नोट की प्रॉपर्टीज़ ठीक करें',
  'agent-action.title.review.create': 'समीक्षा बनाएँ',
  'agent-action.title.review.update': 'समीक्षा अपडेट करें',
  'agent-action.title.review.add_session_log_entries': 'सेशन लॉग में एंट्री जोड़ें',
  'agent-action.title.review.update_session_log_entry': 'सेशन लॉग एंट्री अपडेट करें',
  'agent-action.title.review.delete_session_log_entry': 'सेशन लॉग एंट्री हटाएँ',
  'agent-action.title.trade.add_images': 'ट्रेड में इमेज जोड़ें',
  'agent-action.title.trade.remove_images': 'ट्रेड से इमेज हटाएँ',
  'agent-action.title.review.add_images': 'समीक्षा में इमेज जोड़ें',
  'agent-action.title.review.set_image_annotations':
    'समीक्षा इमेज के टैग और नोट्स सेट करें',
  'agent-action.title.trade.set_image_annotations':
    'ट्रेड इमेज के टैग और नोट्स सेट करें',
  'agent-action.title.review.add_key_events': 'मुख्य इवेंट जोड़ें',
  'agent-action.title.review.update_key_event': 'मुख्य इवेंट अपडेट करें',
  'agent-action.title.review.delete_key_event': 'मुख्य इवेंट हटाएँ',
  'agent-action.title.review.set_day_trade_fields': 'दिन के ट्रेड फ़ील्ड सेट करें',
  'agent-action.title.session.start_unplanned': 'अनियोजित सेशन शुरू करें',
  'agent-action.title.session.stop_unplanned': 'अनियोजित सेशन रोकें',
  'agent-action.title.review.remove_images': 'समीक्षा से इमेज हटाएँ',
  'agent-action.title.tag.create': 'टैग बनाएँ',
  'agent-action.title.tag.set_color': 'टैग का रंग सेट करें',
  'agent-action.title.tag.clear_color': 'टैग का रंग हटाएँ',
  'agent-action.title.tag.rename': 'टैग का नाम बदलें',
  'agent-action.title.tag.merge': 'टैग मर्ज करें',
  'agent-action.title.tag.delete': 'टैग हटाएँ',
  'agent-action.title.mistake.create': 'गलतियाँ बनाएँ',
  'agent-action.title.mistake.rename': 'गलती का नाम बदलें',
  'agent-action.title.mistake.merge': 'गलतियाँ मर्ज करें',
  'agent-action.title.mistake.delete': 'गलती हटाएँ',
  'agent-action.title.mistake.update': 'गलती का पेज अपडेट करें',
  'agent-action.title.account_type.create': 'खाता प्रकार बनाएँ',
  'agent-action.title.account_type.rename': 'खाता प्रकार का नाम बदलें',
  'agent-action.title.account_type.move': 'खाता प्रकार खिसकाएँ',
  'agent-action.title.account_type.delete': 'खाता प्रकार हटाएँ',
  'agent-action.title.event.create': 'इवेंट बनाएँ',
  'agent-action.title.event.update_style': 'इवेंट की स्टाइल अपडेट करें',
  'agent-action.title.event.rename': 'इवेंट का नाम बदलें',
  'agent-action.title.event.merge': 'इवेंट मर्ज करें',
  'agent-action.title.event.delete': 'इवेंट हटाएँ',
  'agent-action.title.settings.set_analytics_calculation':
    'एनालिटिक्स गणना सेट करें',
  'agent-action.title.settings.set_date_time_display':
    'तारीख और समय का प्रदर्शन सेट करें',
  'agent-action.title.settings.set_display_preferences':
    'डिस्प्ले प्राथमिकताएँ सेट करें',
  'agent-action.title.settings.set_trading_day': 'ट्रेडिंग दिवस सेट करें',
  'agent-action.title.settings.set_risk_display': 'जोखिम और डिस्प्ले सेट करें',
  'agent-action.title.settings.set_break_even': 'ब्रेक-ईवन सीमा सेट करें',
  'agent-action.title.settings.set_trade_entry': 'ट्रेड प्रविष्टि प्राथमिकताएँ सेट करें',
  'agent-action.title.settings.set_review_automation': 'समीक्षा स्वचालन सेट करें',
  'agent-action.title.settings.set_economic_calendar': 'आर्थिक कैलेंडर आयात सेट करें',
  'agent-action.title.settings.set_session_schedule': 'सत्र समय-सारणी सेट करें',
  'agent-action.title.dashboard_layout.create': 'डैशबोर्ड लेआउट बनाएँ',
  'agent-action.title.dashboard_layout.duplicate': 'डैशबोर्ड लेआउट की कॉपी बनाएँ',
  'agent-action.title.dashboard_layout.update': 'डैशबोर्ड लेआउट बदलें',
  'agent-action.title.dashboard_layout.rename': 'डैशबोर्ड लेआउट का नाम बदलें',
  'agent-action.title.dashboard_layout.delete': 'डैशबोर्ड लेआउट हटाएँ',
  'agent-action.title.dashboard_layout.set_active': 'सक्रिय डैशबोर्ड लेआउट सेट करें',
  'agent-action.title.home_layout.create': 'होम लेआउट बनाएँ',
  'agent-action.title.home_layout.duplicate': 'होम लेआउट की कॉपी बनाएँ',
  'agent-action.title.home_layout.update': 'होम लेआउट बदलें',
  'agent-action.title.home_layout.rename': 'होम लेआउट का नाम बदलें',
  'agent-action.title.home_layout.delete': 'होम लेआउट हटाएँ',
  'agent-action.title.home_layout.set_active': 'सक्रिय होम लेआउट सेट करें',
  'agent-action.title.home_goal.set': 'होम लक्ष्य सेट करें',
  'agent-action.title.review_template.create': 'समीक्षा टेम्पलेट बनाएँ',
  'agent-action.title.review_template.duplicate': 'समीक्षा टेम्पलेट की कॉपी बनाएँ',
  'agent-action.title.review_template.update': 'समीक्षा टेम्पलेट बदलें',
  'agent-action.title.review_template.delete': 'समीक्षा टेम्पलेट हटाएँ',
  'agent-action.title.review_template.set_default': 'डिफ़ॉल्ट समीक्षा टेम्पलेट सेट करें',
  'agent-action.title.session_workflow.create': 'सेशन वर्कफ़्लो बनाएँ',
  'agent-action.title.session_workflow.update': 'सेशन वर्कफ़्लो बदलें',
  'agent-action.title.session_workflow.delete': 'सेशन वर्कफ़्लो हटाएँ',
  'agent-action.title.session_workflow.delete_question':
    'लाइब्रेरी से सेशन प्रश्न हटाएँ',
  'agent-action.title.setup.create': 'सेटअप बनाएँ',
  'agent-action.title.setup.update': 'सेटअप अपडेट करें',
  'agent-action.title.setup.rename': 'सेटअप का नाम बदलें',
  'agent-action.title.setup.delete': 'सेटअप हटाएँ',
  'agent-action.title.custom_field.create': 'कस्टम फ़ील्ड बनाएँ',
  'agent-action.title.custom_field.update': 'कस्टम फ़ील्ड अपडेट करें',
  'agent-action.title.custom_field.delete': 'कस्टम फ़ील्ड हटाएँ',
  'agent-action.title.custom_field.reorder': 'कस्टम फ़ील्ड का क्रम बदलें',
  'agent-action.title.dashboard_comparison.create': 'डैशबोर्ड तुलना सहेजें',
  'agent-action.title.dashboard_comparison.update': 'डैशबोर्ड तुलना अपडेट करें',
  'agent-action.title.verified_share.revoke': 'सत्यापित लिंक रद्द करें',
  'agent-action.title.dashboard_comparison.delete': 'डैशबोर्ड तुलना हटाएँ',
  'agent-action.title.session_log_tag.create': 'सेशन लॉग टैग बनाएँ',
  'agent-action.title.session_log_tag.update': 'सेशन लॉग टैग अपडेट करें',
  'agent-action.title.session_log_tag.delete': 'सेशन लॉग टैग हटाएँ',
  'agent-action.title.account.create': 'खाता बनाएँ',
  'agent-action.title.account.update': 'खाता अपडेट करें',
  'agent-action.title.account.rename': 'खाते का नाम बदलें',
  'agent-action.title.account.delete': 'खाता हटाएँ',
  'agent-action.title.account.add_transaction': 'जमा या निकासी दर्ज करें',
  'agent-action.title.account.delete_transaction': 'जमा या निकासी हटाएँ',
  'agent-action.title.prop_challenge.advance': 'चैलेंज का अगला चरण शुरू करें',
  'agent-action.title.prop_challenge.fail': 'चैलेंज को असफल चिह्नित करें',
  'agent-action.title.prop_challenge.reopen': 'चैलेंज फिर से खोलें',
  'agent-action.title.prop_challenge.add_cost': 'चैलेंज की लागत दर्ज करें',
  'agent-action.title.prop_challenge.delete_cost': 'चैलेंज की लागत हटाएँ',
  'agent-action.title.prop_challenge.add_prior_payout': 'पिछला पेआउट दर्ज करें',
  'agent-action.title.prop_challenge.delete_prior_payout': 'पिछला पेआउट हटाएँ',
  'agent-action.title.prop_challenge.set_drawdown_floor': 'ड्रॉडाउन फ़्लोर सेट करें',
  'agent-action.title.prop_challenge.remove_drawdown_floor':
    'ड्रॉडाउन फ़्लोर हटाएँ',
  'agent-action.title.prop_challenge.configure': 'चैलेंज सेट करें',
  'agent-history.undo-confirm.title': 'एजेंट का बदलाव पूर्ववत करें?',
  'agent-history.undo-confirm.message':
    'Journalit इस बदलाव को वापस लेता है। बाद में संपादित चीज़ें वैसी ही रहती हैं।',
  'agent-approval.eyebrow': 'AI एजेंट का अनुरोध',
  'agent-approval.position': '{total} में से {index}',
  'agent-approval.previous': 'पिछला अनुरोध',
  'agent-approval.next': 'अगला अनुरोध',
  'agent-approval.hide': 'अभी के लिए छिपाएँ',
  'agent-approval.details': 'विवरण',
  'agent-approval.hide-details': 'विवरण छिपाएँ',
  'agent-approval.applying': 'स्वीकृत। लागू किया जा रहा है…',
  'agent-approval.applied': 'स्वीकृत और लागू किया गया।',
  'agent-approval.partially-applied':
    'स्वीकृत, लेकिन कुछ बदलाव नहीं हो सके। एजेंट देख सकता है कौन से।',
  'agent-approval.failed': 'स्वीकृत, लेकिन बदलाव नहीं हो सके। एजेंट देख सकता है क्यों।',
  'agent-approval.denied': 'अस्वीकृत। एजेंट ये बदलाव नहीं करेगा।',
  'agent-approval.expired':
    'वह अनुरोध समाप्त हो गया। एजेंट से फिर से प्रयास करने को कहें।',
  'agent-activity.title': 'AI एजेंट गतिविधि',
  'agent-activity.waiting': 'आपकी प्रतीक्षा में',
  'command.open-agent-activity': 'AI एजेंट गतिविधि खोलें',
  'settings.mcp-access.title': 'MCP',
  'settings.mcp-access.description':
    'अपने Journalit खाते से जोड़े गए AI ऐप, जैसे Claude या ChatGPT, को MCP के ज़रिए यह वॉल्ट पढ़ने और अपडेट करने दें।',
  'settings.mcp-access.loading': 'MCP एक्सेस लोड हो रहा है…',
  'settings.mcp-access.unavailable':
    'MCP एक्सेस अभी उपलब्ध नहीं है। फिर से कोशिश करने के लिए सेटिंग्स दोबारा खोलें।',
  'settings.mcp-access.toggle.label': 'MCP एक्सेस चालू करें',
  'settings.mcp-access.toggle.description':
    'इस वॉल्ट को उन AI ऐप के लिए उपलब्ध करें जिन्हें आप journalit.co पर मंज़ूरी देते हैं।',
  'settings.mcp-access.status.label': 'स्थिति',
  'settings.mcp-access.status.off': 'बंद',
  'settings.mcp-access.status.off-detail':
    'कोई भी AI ऐप इस वॉल्ट का उपयोग नहीं कर सकता। इसे चालू करें ताकि Claude और ChatGPT जैसे ऐप इसे पढ़ और अपडेट कर सकें; फिर यहीं दिखेगा कि ऐप कैसे जोड़ें।',
  'settings.mcp-access.status.connecting': 'कनेक्ट हो रहा है',
  'settings.mcp-access.status.connecting-detail':
    'यह वॉल्ट आपके Journalit खाते में रजिस्टर हो रहा है।',
  'settings.mcp-access.status.connected': 'कनेक्टेड',
  'settings.mcp-access.status.connected-detail':
    'आपके मंज़ूर किए गए AI ऐप इस वॉल्ट का उपयोग कर सकते हैं।',
  'settings.mcp-access.status.failed': 'कनेक्ट नहीं है',
  'settings.mcp-access.status.lost-detail':
    'Journalit अब इस वॉल्ट के कनेक्शन को नहीं पहचानता, इसलिए आपके AI ऐप इसका उपयोग नहीं कर सकते। उन्हें फिर से अनुमति देने के लिए दोबारा कनेक्ट करें।',
  'settings.mcp-access.status.update-detail':
    'आपके AI ऐप Journalit के इस संस्करण के साथ इस वॉल्ट का उपयोग नहीं कर सकते। उन्हें फिर से अनुमति देने के लिए Journalit अपडेट जांचें।',
  'settings.mcp-access.failed.account-unavailable':
    'आपका Journalit खाता अभी MCP एक्सेस का उपयोग नहीं कर सकता।',
  'settings.mcp-access.failed.vault-limit-reached':
    'आपके प्लान में किसी और वॉल्ट के लिए MCP एक्सेस नहीं बचा है।',
  'settings.mcp-access.failed.vault-limit-move':
    'AI ऐप किसी दूसरे वॉल्ट "{vault}" से कनेक्ट हैं (आख़िरी बार उपयोग: {lastUsed}), और आपके प्लान की वॉल्ट सीमा पूरी हो चुकी है।',
  'settings.mcp-access.failed.vault-limit-move-never-used':
    'AI ऐप किसी दूसरे वॉल्ट "{vault}" से कनेक्ट हैं (कभी उपयोग नहीं हुआ), और आपके प्लान की वॉल्ट सीमा पूरी हो चुकी है।',
  'settings.mcp-access.action.move-here': 'AI एक्सेस इस वॉल्ट में ले आएँ',
  'settings.mcp-access.move.confirm-title': 'AI एक्सेस इस वॉल्ट में ले आएँ?',
  'settings.mcp-access.move.confirm-message':
    '"{vault}" से कनेक्ट AI ऐप वहाँ काम करना बंद कर देंगे। आपको उन्हें इस वॉल्ट से फिर से कनेक्ट करना होगा।',
  'settings.mcp-access.move.confirm': 'AI एक्सेस ले आएँ',
  'settings.mcp-access.failed.temporarily-unavailable':
    'MCP एक्सेस अस्थायी रूप से उपलब्ध नहीं है। थोड़ी देर में फिर कोशिश करें।',
  'settings.mcp-access.failed.settings-unavailable':
    'आपकी MCP एक्सेस सेटिंग इस वॉल्ट में सहेजी नहीं जा सकी। फिर कोशिश करें।',
  'settings.mcp-access.activity.description':
    'प्रतीक्षारत अनुरोधों को मंज़ूरी दें और एजेंट के हाल के बदलाव देखें या पूर्ववत करें।',
  'settings.mcp-access.activity.open': 'खोलें',
  'settings.mcp-access.action.retry': 'पुनः प्रयास करें',
  'settings.mcp-access.action.reconnect': 'दोबारा कनेक्ट करें',
  'settings.mcp-access.action.check-updates': 'अपडेट जांचें',
  'settings.mcp-access.failed.sign-in-required':
    'अपने Journalit अकाउंट में साइन इन करें, फिर से प्रयास करें।',
  'settings.mcp-access.failed.vault-identity':
    'इस वॉल्ट की पहचान नहीं हो सकी। Obsidian को रीस्टार्ट करें, फिर से प्रयास करें।',
  'settings.mcp-access.failed.request-rejected':
    'इस वॉल्ट को पंजीकृत नहीं किया जा सका। अपना अकाउंट जाँचें और फिर से प्रयास करें।',
  'settings.mcp-access.failed.unexpected-response':
    'Journalit ने अप्रत्याशित जवाब भेजा। थोड़ी देर बाद फिर से प्रयास करें।',
  'settings.mcp-access.failed.rate-limited':
    'बहुत अधिक प्रयास। फिर से प्रयास करने से पहले थोड़ा रुकें।',
  'settings.mcp-access.failed.connection':
    'Journalit तक नहीं पहुँच सके। अपना कनेक्शन जाँचें, फिर से प्रयास करें।',
  'settings.mcp-access.full-access.label': 'पूरी पहुँच',
  'settings.mcp-access.full-access.description':
    'AI एजेंट को बिना पूछे हर बदलाव करने दें। बंद होने पर हटाना, मिलाना और बड़े बदलाव आपकी मंज़ूरी का इंतज़ार करते हैं।',
  'settings.mcp-access.full-access.warning':
    'पूरी पहुँच के साथ एजेंट आपकी मंज़ूरी के बिना ट्रेड, खाते, समीक्षाएँ और सेटिंग्स हटा व बदल सकता है और कई नोट्स दोबारा लिख सकता है। केवल भरोसेमंद एजेंट के लिए चालू करें।',
  'settings.mcp-access.usage.label': 'मासिक उपयोग',
  'settings.mcp-access.usage.loading': 'उपयोग लोड हो रहा है…',
  'settings.mcp-access.usage.unavailable': 'उपयोग अभी उपलब्ध नहीं है।',
  'settings.mcp-access.usage.limited':
    'इस महीने {limit} में से {consumed} AI टूल कॉल उपयोग हुए। {date} रीसेट होगा।',
  'settings.mcp-access.usage.unlimited':
    'इस महीने {consumed} AI टूल कॉल। {date} रीसेट होगा।',
  'settings.mcp-access.usage.reached':
    'इस महीने के सभी {limit} AI टूल कॉल उपयोग हो चुके हैं। {date} रीसेट होगा।',
  'settings.mcp-access.usage.upgrade': 'अपग्रेड करें',
  'settings.mcp-access.usage.not-counted':
    'जाँच, प्रीव्यू, नेविगेशन, इमेज देखना और दस्तावेज़ देखना गिने नहीं जाते।',
  'settings.mcp-access.usage.pro-offer':
    'ज़्यादा AI टूल कॉल के लिए Pro पर अपग्रेड करें',
  'settings.mcp-access.connect.title': 'AI ऐप जोड़ें',
  'settings.mcp-access.connect.url-label': 'MCP सर्वर URL',
  'settings.mcp-access.connect.copy': 'कॉपी करें',
  'settings.mcp-access.connect.copied': 'कॉपी हो गया',
  'settings.mcp-access.connect.copy-failed': 'कॉपी नहीं हो सका',
  'settings.mcp-access.connect.copy-url': 'MCP सर्वर URL कॉपी करें',
  'settings.mcp-access.connect.copy-command': 'कमांड कॉपी करें',
  'settings.mcp-access.connect.copy-config': 'कॉन्फ़िगरेशन कॉपी करें',
  'settings.mcp-access.connect.opencode.add':
    'इसे अपने OpenCode V2 कॉन्फ़िगरेशन (opencode.json) में जोड़ें:',
  'settings.mcp-access.connect.opencode.protocol':
    '"protocol": "auto" का उपयोग करें; OpenCode डिफ़ॉल्ट रूप से पुराने MCP प्रोटोकॉल का उपयोग करता है।',
  'settings.mcp-access.connect.opencode.sign-in':
    'opencode mcp auth journalit चलाएँ, फिर अपने ब्राउज़र में Journalit में साइन इन करें।',
  'settings.mcp-access.connect.app-label': 'AI ऐप',
  'settings.mcp-access.connect.claude.open':
    'Claude (वेब या डेस्कटॉप) में Customize → Connectors खोलें।',
  'settings.mcp-access.connect.claude.add':
    '+ Add → Add custom connector चुनें और MCP सर्वर URL पेस्ट करें।',
  'settings.mcp-access.connect.chatgpt.open':
    'वेब पर ChatGPT में Plugins (chatgpt.com/plugins) खोलें।',
  'settings.mcp-access.connect.chatgpt.add':
    '+ → Add custom MCP server चुनें, MCP सर्वर URL पेस्ट करें और OAuth चुनें।',
  'settings.mcp-access.connect.step.approve':
    'Journalit में साइन इन करें और एक्सेस स्वीकृत करें।',
  'settings.mcp-access.connect.claude-code.run': 'अपने टर्मिनल में यह कमांड चलाएँ:',
  'settings.mcp-access.connect.claude-code.sign-in':
    'Claude Code में /mcp चलाएँ और Journalit में साइन इन करें।',
  'settings.mcp-access.connect.sign-in-note':
    'आपका AI ऐप journalit.co खोलेगा ताकि आप साइन इन करके यह वॉल्ट चुन सकें।',
  'settings.mcp-access.connect.manage': 'जुड़े हुए ऐप्स प्रबंधित करें',
  'actions.options.rename-none': '{source} का नाम बदलकर {target} करें',
  'actions.options.merge-none': '{source} को {target} में मर्ज करें',
  'actions.custom-field.delete-unused': 'फ़ील्ड हटाएँ; किसी ट्रेड में इसका मान नहीं है',
  'actions.session-log-tag.delete-unused':
    'कंपोज़र से टैग हटाएँ; कोई सत्र लॉग इसका उपयोग नहीं करता',
  'actions.trade.entries.one': '{count} एंट्री',
  'actions.trade.entries.other': '{count} एंट्री',
  'actions.trade.exits.one': '{count} एग्ज़िट',
  'actions.trade.exits.other': '{count} एग्ज़िट',
  'agent-requests.changes.one': '{count} बदलाव',
  'agent-requests.changes.other': '{count} बदलाव',
  'agent-requests.kind-count': '{title} ×{count}',
  'widget.rollingBiasWinRate.name': 'बायस के अनुसार रोलिंग विन रेट',
  'widget.rollingBiasWinRate.description':
    'आपके मार्केट बायस के साथ और उसके विरुद्ध लिए गए ट्रेड्स का रोलिंग विन रेट',
  'dashboard.rolling_bias.title': 'बायस के अनुसार रोलिंग विन रेट',
  'dashboard.rolling_bias.last_trades': 'पिछले {count} ट्रेड्स',
  'dashboard.rolling_bias.empty':
    'आपके बायस के साथ या विरुद्ध {count} बंद ट्रेड्स चाहिए। अपने DRC या साप्ताहिक समीक्षा में बायस सेट करें।',
  'dashboard.rolling_bias.window_filling': 'अभी पर्याप्त ट्रेड्स नहीं हैं',
  'dashboard.rolling_bias.tooltip_label': '{label} · पिछले {count} ट्रेड्स',
  'dashboard.rolling_bias.before_period': 'इस अवधि से पहले का ट्रेड',
  'dashboard.rolling_bias.with_value': 'बायस के साथ: {value}',
  'dashboard.rolling_bias.against_value': 'बायस के विरुद्ध: {value}',
  'dashboard.rolling_bias.with_bias': 'बायस के साथ',
  'dashboard.rolling_bias.against_bias': 'बायस के विरुद्ध',
  'dashboard.rolling_bias.before_period_legend': 'डैश्ड: पहले के ट्रेड्स',
  'widget.biasPnl.name': 'बायस के साथ बनाम विरुद्ध P&L',
  'widget.biasPnl.description':
    'आपके बायस के साथ लिए गए ट्रेडों और उसके विरुद्ध लिए गए ट्रेडों का कुल P&L',
  'dashboard.bias_pnl.tooltip.trades': 'ट्रेड्स: {count} · औसत {average}',
  'dashboard.bias_pnl.empty':
    'अभी तक लॉन्ग या शॉर्ट बायस वाले कोई ट्रेड नहीं। अपनी दैनिक समीक्षा के दैनिक बायस विजेट में अपना बायस सेट करें।',
  'widget.bias-check.question': 'क्या आपका बायस सही निकला?',
  'widget.bias-check.outcome.played-out': 'सही निकला',
  'widget.bias-check.outcome.mixed': 'आंशिक',
  'widget.bias-check.outcome.not-played-out': 'नहीं',
  'widget.bias-check.row-aria': '{row} के बायस का परिणाम',
  'widget.bias-check.save-failed': 'आपका जवाब सहेजा नहीं जा सका। फिर से कोशिश करें।',
  'templateEditor.widget.option.bias-check': 'पूछें कि बायस सही निकला या नहीं',
  'widget.rolling-bias-win-rate.name': 'बायस के अनुसार रोलिंग विन रेट',
  'widget.rolling-bias-win-rate.description':
    'आपके मार्केट बायस के साथ और उसके विरुद्ध लिए गए ट्रेड्स का रोलिंग विन रेट',
  'widget.rolling-bias-win-rate.empty':
    'इस अवधि में आपके बायस के साथ या विरुद्ध कोई ट्रेड नहीं',
  'widget.rolling-bias-win-rate.week-starts': 'सप्ताह शुरू',
  'widget.rolling-bias-win-rate.month-starts': 'महीना शुरू',
  'widget.rolling-bias-win-rate.quarter-starts': 'तिमाही शुरू',
  'widget.rolling-bias-win-rate.year-starts': 'वर्ष शुरू',
  'templateEditor.widget.rolling-bias-win-rate.window': 'विंडो',
  'tradelog.column.marketBias': 'बायस',
  'tradelog.bias.with': 'साथ · {bias}',
  'tradelog.bias.against': 'विरुद्ध · {bias}',
  'tradelog.bias.neutral-day': 'न्यूट्रल दिन',
  'tradelog.bias.neutral-week': 'न्यूट्रल सप्ताह',
  'tradelog.bias.from-week': '{label} (सप्ताह)',
  'tradelog.bias.tooltip.daily': 'दैनिक बायस: {bias}',
  'tradelog.bias.tooltip.weekly': 'साप्ताहिक बायस: {bias}',
  'tradelog.bias.cell.with': 'साथ',
  'tradelog.bias.cell.against': 'विरुद्ध',
  'tradelog.bias.tooltip.with-daily': 'दैनिक बायस के साथ: {bias}',
  'tradelog.bias.tooltip.with-weekly': 'साप्ताहिक बायस के साथ: {bias}',
  'tradelog.bias.tooltip.against-daily': 'दैनिक बायस के विरुद्ध: {bias}',
  'tradelog.bias.tooltip.against-weekly': 'साप्ताहिक बायस के विरुद्ध: {bias}',
  'tradelog.bias.filter.with': 'बायस के साथ',
  'tradelog.bias.filter.against': 'बायस के विरुद्ध',
  'tradelog.bias.filter.neutral': 'न्यूट्रल बायस',
  'tradelog.bias.filter.none': 'कोई बायस नहीं',
  'filter.menu.market-bias': 'बायस',
  'form.trade-type.planned': 'योजनाबद्ध ट्रेड',
  'form.trade-type.planned-desc':
    'ऐसा ट्रेड जिसे आप लेने की योजना बनाते हैं। कोई एग्ज़िट या P&L नहीं, और आपके आँकड़ों से बाहर',
  'planned-trade.badge': 'योजना',
  'planned-trade.form.section': 'योजना विवरण',
  'planned-trade.form.planned-on': 'योजना की तारीख',
  'planned-trade.form.entry': 'योजनाबद्ध एंट्री',
  'planned-trade.form.entry-placeholder': 'एंट्री मूल्य',
  'planned-trade.form.size': 'योजनाबद्ध आकार',
  'planned-trade.form.size-placeholder': 'वैकल्पिक',
  'planned-trade.form.trigger-placeholder': 'यह ट्रेड लेने के लिए क्या होना चाहिए?',
  'planned-trade.trigger': 'ट्रिगर',
  'planned-trade.metric.entry': 'एंट्री',
  'planned-trade.metric.size': 'आकार {size}',
  'planned-trade.metric.stop': 'स्टॉप',
  'planned-trade.metric.targets': 'लक्ष्य',
  'planned-trade.metric.r': 'योजनाबद्ध R',
  'planned-trade.metric.r-subtitle': 'लक्ष्यों तक',
  'planned-trade.metric.reward': 'रिवॉर्ड',
  'planned-trade.metric.risking': '{amount} जोखिम पर',
  'planned-trade.no-outcome': 'अभी कोई परिणाम नहीं',
  'planned-trade.reopen': 'फिर से खोलें',
  'planned-trade.pick-in-trade-log': 'ट्रेड लॉग में ट्रेड चुनें',
  'planned-trade.unlink-trade': '{trade} का लिंक हटाएँ',
  'planned-trade.pick.banner':
    '{plan} के लिए ट्रेड चुनें। लिंक करने के लिए उसकी पंक्ति चुनें।',
  'planned-trade.pick.back': 'योजना पर वापस जाएँ',
  'planned-trade.pick.back-to-review': 'समीक्षा पर वापस जाएँ',
  'planned-trade.pick.empty': 'अभी कोई मिलता-जुलता ट्रेड नहीं',
  'planned-trade.pick.empty-hint':
    'केवल इस योजना के टिकर और दिशा वाले, उसकी तारीख के बाद के बिना लिंक वाले ट्रेड दिखाए गए हैं। नीचे ट्रेड जोड़ें और वह इस योजना से लिंक हो जाएगा।',
  'planned-trade.pick.add-trade': 'ट्रेड जोड़ें',
  'planned-trade.pick.show-all-unlinked': 'सभी बिना लिंक वाले ट्रेड दिखाएँ',
  'planned-trade.pick.link-failed': 'ट्रेड लिंक नहीं हो सका।',
  'planned-trade.pick.plan-missing':
    'योजना हटा दी गई थी, इसलिए ट्रेड लिंक नहीं हुआ।',
  'planned-trade.pick.empty-all-hint':
    'आपके पास कोई अनलिंक्ड ट्रेड नहीं है। नीचे ट्रेड जोड़ें और वह इस प्लान से लिंक हो जाएगा।',
  'planned-trade.pick.already-linked':
    '{trade} पहले से किसी दूसरे प्लान से लिंक है। पहले उस प्लान को खोलें और उसके प्लान बार से लिंक हटाएँ।',
  'planned-trade.notice.linked': '{trade} योजना से लिंक हो गया',
  'planned-trade.linked.missed': 'छूटा हुआ ट्रेड',
  'planned-trade.status.open': 'खुला',
  'planned-trade.status.taken': 'लिया गया',
  'planned-trade.status.missed': 'छूटा',
  'planned-trade.status.not-triggered': 'ट्रिगर नहीं हुआ',
  'planned-trade.status.cancelled': 'रद्द',
  'planned-trade.status.not-triggered-short': 'ट्रिगर नहीं',
  'tradelog.planned-pnl': 'नियोजित रिवॉर्ड',
  'planned-trade.notice.created': 'योजना बनाई गई',
  'planned-trade.notice.updated': 'योजना अपडेट की गई',
  'planned-trade.notice.updated-unlinked':
    'योजना अपडेट की गई, लेकिन {count} लिंक किए गए ट्रेड अभी भी पुराने नोट से जुड़े हैं। उन्हें ट्रेड से फिर से लिंक करें।',
  'planned-trade.notice.outcome-failed': 'परिणाम सेट नहीं हो सका।',
  'planned-trade.validation.date-required': 'वह दिन चुनें जब यह योजना लिखी गई थी',
  'planned-trade.validation.size-needed':
    'आकार के अनुसार स्टॉप या लक्ष्य बंद करने के लिए योजनाबद्ध आकार दर्ज करें',
  'planned-trade.validation.stop-below-entry':
    'लॉन्ग के लिए स्टॉप को नियोजित एंट्री से नीचे रखें',
  'planned-trade.validation.stop-above-entry':
    'शॉर्ट के लिए स्टॉप को नियोजित एंट्री से ऊपर रखें',
  'planned-trade.validation.target-above-entry':
    'लॉन्ग के लिए टारगेट को नियोजित एंट्री से ऊपर रखें',
  'planned-trade.validation.target-below-entry':
    'शॉर्ट के लिए टारगेट को नियोजित एंट्री से नीचे रखें',
  'planned-trade.button.add': 'योजना जोड़ें',
  'planned-trade.button.update': 'योजना अपडेट करें',
  'tradelog.type.planned': 'नियोजित',
  'filter.plan.linked': 'योजना से जुड़े',
  'filter.menu.plan-outcome': 'योजना का परिणाम',
  'planned-trade.plan': 'योजना',
  'planned-trade.plan-field-desc':
    'ट्रेड को उस नियोजित ट्रेड से जोड़ें जिसे वह पूरा करता है।',
  'planned-trade.no-plan': 'कोई योजना नहीं',
  'planned-trade.deleted-plan-option': '{name} (हटाई गई)',
  'planned-trade.notice.link-failed': 'सहेजा गया, लेकिन योजना नहीं जोड़ी जा सकी।',
  'planned-trade.vs.title': 'योजना बनाम निष्पादन',
  'planned-trade.vs.desc': 'जुड़ी हुई योजना, ट्रेड ने जो किया उसके साथ।',
  'planned-trade.vs.actual': 'वास्तविक',
  'planned-trade.vs.difference': 'अंतर',
  'planned-trade.vs.plan-charts': 'योजना चार्ट · {count}',
  'planned-trade.vs.plan-chart-alt': 'योजना चार्ट {n}',
  'planned-trade.vs.charts': 'चार्ट',
  'planned-trade.vs.more-charts': 'योजना के {count} और चार्ट दिखाएँ',
  'planned-trade.vs.plan-deleted':
    'लिंक की गई योजना हटा दी गई है, इसलिए उसके चार्ट और योजना तुलना अब यहाँ नहीं दिखते।',
  'planned-trade.vs.remove-link': 'लिंक हटाएँ',
  'planned-trade.notice.unlink-failed': 'योजना का लिंक नहीं हटाया जा सका।',
  'planned-trade.vs.as-planned': 'योजना के अनुसार',
  'planned-trade.vs.different': 'अलग',
  'planned-trade.vs.target': 'लक्ष्य',
  'planned-trade.vs.target-n': 'लक्ष्य {n}',
  'planned-trade.vs.size': 'आकार',
  'planned-trade.vs.result': 'परिणाम',
  'planned-trade.vs.above-plan': 'योजना से {amount} ऊपर',
  'planned-trade.vs.below-plan': 'योजना से {amount} नीचे',
  'agent-action.title.trade.create_plan': 'नियोजित ट्रेड बनाएं',
  'agent-action.title.trade.set_plan_outcome': 'नियोजित ट्रेड का परिणाम सेट करें',
  'agent-action.title.trade.update-plan': 'नियोजित ट्रेड अपडेट करें',
  'agent-action.title.trade.delete-plan': 'नियोजित ट्रेड हटाएँ',
  'actions.trade.create-plan': '{date} के लिए {direction} {instrument} की योजना',
  'actions.trade.plan-outcome': 'परिणाम: {outcome}',
  'actions.trade.delete-plan': 'योजना नोट को ट्रैश में ले जाएं',
  'actions.trade.set.plan_date': 'योजना तिथि: {value}',
  'actions.trade.set.trigger': 'ट्रिगर: {value}',
  'actions.trade.set.planned_entry': 'नियोजित एंट्री: {value}',
  'actions.trade.set.planned_size': 'नियोजित आकार: {value}',
  'actions.trade.set.plan_trade_id': 'योजना: {value}',
  'navigation.items.nav-mistakes': 'गलतियाँ',
  'home.quick-links.mistakes': 'गलतियाँ',
  'command.open-mistakes': 'गलतियाँ खोलें',
  'mistakes.view.title': 'गलतियाँ',
  'mistakes.guide.intro.title': 'गलतियाँ में आपका स्वागत है',
  'mistakes.guide.intro.description':
    'गलती वह है जिसे आप किसी ट्रेड पर टैग करते हैं, जैसे स्टॉप खिसकाना। यह पेज दिखाता है कि हर गलती आपको कितनी महंगी पड़ती है और क्या वह कम हो रही है।',
  'mistakes.guide.switcher.title': 'सेटअप्स और गलतियाँ',
  'mistakes.guide.switcher.description':
    'यहाँ सेटअप्स और गलतियों के बीच बदलें। दोनों इसी टैब में खुलते हैं।',
  'mistakes.guide.create.title': 'अपनी पहली गलती बनाएँ',
  'mistakes.guide.create.description':
    'एक गलती जोड़ें, फिर उसे उन ट्रेड्स पर टैग करें जहाँ वह हुई। यह पेज उन्हीं ट्रेड्स से भरता है।',
  'mistakes.guide.filter.title': 'ट्रेड्स चुनें',
  'mistakes.guide.filter.description':
    'अपने सभी ट्रेड्स, सिर्फ़ पिछले 25, 50 या 100, या कोई तारीख सीमा देखें, और गलती टैग, दिशा या सेटअप से फ़िल्टर करें।',
  'mistakes.guide.tiles.title': 'सारांश',
  'mistakes.guide.tiles.description':
    'गलती वाले ट्रेड्स से क्या मिला, आप कितनी बार गलती करते हैं, और कौन सी गलतियाँ दोहराई जा रही हैं।',
  'mistakes.guide.chart.title': 'गलतियाँ आपको कितनी महंगी पड़ती हैं',
  'mistakes.guide.chart.description':
    'आपका P&L उन्हीं ट्रेड्स के मुकाबले, बिना गलती वाले ट्रेड्स के। दोनों रेखाओं के बीच का अंतर ही कीमत है।',
  'mistakes.guide.cost-list.title': 'कीमत के हिसाब से आपकी गलतियाँ',
  'mistakes.guide.cost-list.description':
    'हर गलती उसके ट्रेड्स की कीमत के हिसाब से क्रम में है। किसी एक को खोलें और उसका पेज देखें, सुधार योजना और वह कब होती है सहित।',
  'mistakes.view.open-as-markdown': 'Markdown के रूप में खोलें',
  'mistakes.view.open-as-mistake': 'Journalit गलती के रूप में खोलें',
  'mistakes.view.loading': 'गलतियाँ लोड हो रही हैं…',
  'mistakes.view.error.title': 'गलतियाँ लोड नहीं हो सकीं',
  'mistakes.view.error.load-failed': 'गलतियों का डेटा लोड नहीं हो सका।',
  'mistakes.view.error.not-found': 'यह गलती अब मौजूद नहीं है।',
  'mistakes.view.action.retry': 'फिर से कोशिश करें',
  'entity.switcher.aria': 'सेटअप और गलतियों के बीच बदलें',
  'mistakes.view.action.new': 'नई गलती',
  'mistakes.view.empty.title': 'अभी कोई गलती नहीं',
  'mistakes.view.empty.detail':
    'ट्रेड दर्ज या समीक्षा करते समय गलती जोड़ें, या सुधार योजना शुरू करने के लिए यहाँ एक बनाएँ।',
  'mistakes.view.empty.open-trade-log': 'ट्रेड लॉग खोलें',
  'mistakes.view.overview.filtered-empty.title':
    'इन फ़िल्टरों से कोई ट्रेड मेल नहीं खाता',
  'mistakes.view.overview.filtered-empty.detail':
    'अपनी गलतियों की लागत देखने के लिए फ़िल्टर बदलें या रीसेट करें।',
  'mistakes.view.status.active': 'सक्रिय',
  'mistakes.view.status.archived': 'संग्रहीत',
  'mistakes.view.plan.title': 'सुधार योजना',
  'mistakes.view.plan.progress': '{total} में से {done} पूरे',
  'mistakes.view.plan.edit': 'योजना संपादित करें',
  'mistakes.view.plan.empty.title': 'अभी कोई सुधार योजना नहीं',
  'mistakes.view.plan.example.pause': 'ऐसा होने पर रुकें',
  'mistakes.view.plan.example.check': 'अगली एंट्री को अपने नियमों से जांचें',
  'mistakes.view.plan.example.note': 'लिखें कि इसकी वजह क्या थी',
  'mistakes.view.plan.empty.action': 'योजना लिखें',
  'mistakes.view.plan.hint': 'हर पंक्ति में एक संकल्प। खाली पंक्तियाँ हटा दी जाती हैं।',
  'mistakes.view.plan.placeholder': 'जैसे: प्रति सत्र अधिकतम 3 ट्रेड',
  'mistakes.view.plan.add': 'आइटम जोड़ें',
  'mistakes.view.plan.remove': 'आइटम हटाएँ',
  'mistakes.view.plan.error.save': 'सुधार योजना सहेजी नहीं जा सकी।',
  'mistakes.view.detail.back': 'वापस',
  'mistakes.view.detail.action.view-trades': 'इस गलती वाले ट्रेड देखें',
  'mistakes.view.detail.action.edit': 'गलती संपादित करें',
  'mistakes.view.ago.trades.zero': 'सबसे हाल के ट्रेड पर',
  'mistakes.view.ago.trades.one': '1 ट्रेड पहले',
  'mistakes.view.ago.trades.other': '{count} ट्रेड पहले',
  'mistakes.view.ago.days.zero': 'सबसे हाल के ट्रेडिंग दिन पर',
  'mistakes.view.ago.days.one': '1 ट्रेडिंग दिन पहले',
  'mistakes.view.ago.days.other': '{count} ट्रेडिंग दिन पहले',
  'mistakes.create.title': 'गलती बनाएँ',
  'mistakes.edit.title': 'गलती संपादित करें',
  'mistakes.create.field.name': 'नाम',
  'mistakes.create.placeholder.name': 'ज़रूरत से ज़्यादा ट्रेडिंग',
  'mistakes.create.field.status': 'स्थिति',
  'mistakes.create.field.color': 'रंग',
  'mistakes.create.field.tags': 'टैग',
  'mistakes.create.placeholder.tags': 'अनुशासन, भावनाएँ',
  'mistakes.create.field.linked-notes': 'जुड़े नोट्स',
  'mistakes.create.field.linked-notes-desc':
    'ऐसे नोट्स जोड़ें जो इस गलती या उससे निपटने के तरीके का वर्णन करें।',
  'mistakes.create.linked-notes.add': '+ नोट जोड़ें',
  'mistakes.create.linked-notes.remove': 'जुड़ा नोट हटाएँ',
  'mistakes.create.linked-notes.picker-title': 'एक नोट चुनें',
  'mistakes.create.linked-notes.no-notes': 'कोई Markdown नोट नहीं मिला।',
  'mistakes.create.button.create': 'गलती बनाएँ',
  'mistakes.create.success': 'गलती "{name}" बन गई',
  'mistakes.create.error.name-required': 'गलती का नाम ज़रूरी है',
  'mistakes.create.error.save': 'गलती सहेजी नहीं जा सकी।',
  'mistakes.create.error.tag-save-failed':
    'टैग को आपकी वैश्विक टैग सूची में सहेजा नहीं जा सका.',
  'mistakes.edit.button.save': 'बदलाव सहेजें',
  'mistakes.edit.success': 'गलती "{name}" अपडेट हो गई',
  'mistakes.edit.delete.button': 'गलती हटाएँ',
  'mistakes.edit.delete.title': 'गलती हटाएँ',
  'mistakes.edit.delete.message':
    '"{name}" हटाएँ? यह लेबल आपके ट्रेडों और दैनिक समीक्षाओं से हट जाएगा। इसे पूर्ववत नहीं किया जा सकता।',
  'mistakes.edit.delete.confirm': 'हटाएँ',
  'mistakes.edit.delete.success': 'गलती "{name}" हटा दी गई',
  'mistakes.edit.delete.error': 'गलती हटाई नहीं जा सकी।',
  'mistakes.view.detail.calendar.legend.clean': 'साफ़',
  'mistakes.view.detail.calendar.legend.none': 'कोई ट्रेड नहीं',
  'mistakes.view.detail.calendar.range.half': 'पिछले 6 महीने',
  'mistakes.view.detail.calendar.range.quarter': 'पिछले 3 महीने',
  'mistakes.view.detail.calendar.range.weeks': 'पिछले {count} हफ़्ते',
  'mistakes.view.detail.calendar.range.year': 'पिछले 12 महीने',
  'mistakes.view.detail.calendar.summary': '{traded} में से {hit} ट्रेडिंग दिनों पर',
  'mistakes.view.detail.calendar.tip.clean.one': '1 ट्रेड, इसके बिना',
  'mistakes.view.detail.calendar.tip.clean.other':
    '{trades} ट्रेड, किसी में यह नहीं',
  'mistakes.view.detail.calendar.tip.hit': '{trades} में से {times} ट्रेड में यह था',
  'mistakes.view.detail.calendar.tip.none': 'कोई ट्रेड नहीं',
  'mistakes.view.detail.calendar.tip.missed.one': '1 छूटे ट्रेड में यह था',
  'mistakes.view.detail.calendar.tip.missed.other': '{count} छूटे ट्रेड में यह था',
  'mistakes.view.detail.calendar.tip.review': 'आपकी दैनिक समीक्षा में दर्ज',
  'mistakes.view.detail.calendar.title': 'आपके कैलेंडर पर',
  'mistakes.view.detail.calendar.weekday':
    'सबसे ज़्यादा {weekday} को: {trades} में से {times} ट्रेड',
  'mistakes.view.detail.calendar.weekday.mon': 'सोमवार',
  'mistakes.view.detail.calendar.weekday.tue': 'मंगलवार',
  'mistakes.view.detail.calendar.weekday.wed': 'बुधवार',
  'mistakes.view.detail.calendar.weekday.thu': 'गुरुवार',
  'mistakes.view.detail.calendar.weekday.fri': 'शुक्रवार',
  'mistakes.view.detail.calendar.weekday.sat': 'शनिवार',
  'mistakes.view.detail.calendar.weekday.sun': 'रविवार',
  'mistakes.view.detail.calendar.weekday.none': 'कोई दिन अलग नहीं दिखता',
  'mistakes.view.detail.chart.repeats': 'हर 10 ट्रेड में कितनी बार',
  'mistakes.view.detail.chart.empty.title': 'अभी पर्याप्त ट्रेड नहीं',
  'mistakes.view.detail.chart.empty.detail':
    'चार्ट {needed} ट्रेड से शुरू होता है। आपके पास {count} हैं।',
  'mistakes.view.detail.chart.in-window.one': 'आपके पिछले {count} ट्रेड में',
  'mistakes.view.detail.chart.in-window.few': 'आपके पिछले {count} ट्रेड में',
  'mistakes.view.detail.chart.in-window.many': 'आपके पिछले {count} ट्रेड में',
  'mistakes.view.detail.chart.in-window.other': 'आपके पिछले {count} ट्रेड में',
  'mistakes.view.detail.chart.in-all.one': 'आपके {count} ट्रेड में',
  'mistakes.view.detail.chart.in-all.few': 'आपके सभी {count} ट्रेड में',
  'mistakes.view.detail.chart.in-all.many': 'आपके सभी {count} ट्रेड में',
  'mistakes.view.detail.chart.in-all.other': 'आपके सभी {count} ट्रेड में',
  'mistakes.view.detail.chart.latest': 'नवीनतम',
  'mistakes.view.detail.chart.average': 'औसत',
  'mistakes.view.detail.chart.average-per-block': 'औसत {count}',
  'mistakes.view.detail.never.title': 'अभी किसी ट्रेड पर टैग नहीं',
  'mistakes.view.detail.never.detail':
    'किसी ट्रेड पर {name} टैग करें, उसका रिकॉर्ड यहाँ दिखेगा।',
  'mistakes.view.detail.never.detail-trades':
    'आपके {count} ट्रेड में से किसी में यह नहीं है। किसी ट्रेड पर {name} टैग करें, उसका रिकॉर्ड यहाँ दिखेगा।',
  'mistakes.view.detail.stat.clean': 'साफ़',
  'mistakes.view.detail.stat.cost': 'लागत',
  'mistakes.view.detail.stat.each-time': 'हर बार की लागत',
  'mistakes.view.detail.stat.since': 'पिछली बार से',
  'mistakes.view.detail.stat.since.value': '{count} साफ़',
  'mistakes.view.detail.stat.with': '{name} के साथ',
  'mistakes.view.detail.times.one': '1 बार',
  'mistakes.view.detail.times.other': '{count} बार',
  'mistakes.view.detail.together.title': 'इसके साथ दिखती है',
  'mistakes.view.detail.together.alone': 'हमेशा अकेली।',
  'mistakes.view.detail.trend.up': 'ज़्यादा हो रही है',
  'mistakes.view.detail.trend.down': 'कम हो रही है',
  'mistakes.view.detail.trend.flat': 'सामान्य के आसपास',
  'mistakes.view.detail.usual.about': 'आमतौर पर लगभग {count}',
  'mistakes.view.detail.usual.after': '{count} ट्रेड के बाद सामान्य स्तर',
  'mistakes.view.detail.usual.none': 'आमतौर पर एक बार भी नहीं',
  'mistakes.view.detail.usual.range': 'आमतौर पर {low}–{high}',
  'mistakes.view.detail.usual.under-one': 'आमतौर पर एक बार से कम',
  'mistakes.view.detail.action.gallery': 'इस गलती वाले स्क्रीनशॉट देखें',
  'mistakes.view.window.aria': 'विश्लेषण अवधि',
  'mistakes.view.filter.aria': 'गलतियाँ फ़िल्टर करें',
  'mistakes.view.overview.window.one': 'पिछले {count} ट्रेड',
  'mistakes.view.overview.window.few': 'पिछले {count} ट्रेड',
  'mistakes.view.overview.window.many': 'पिछले {count} ट्रेड',
  'mistakes.view.overview.window.other': 'पिछले {count} ट्रेड',
  'mistakes.view.overview.window.all': 'ऑल टाइम',
  'mistakes.view.detail.chart.in-range.one': 'सीमा के {count} ट्रेड में',
  'mistakes.view.detail.chart.in-range.few': 'सीमा के {count} ट्रेड में',
  'mistakes.view.detail.chart.in-range.many': 'सीमा के {count} ट्रेड में',
  'mistakes.view.detail.chart.in-range.other': 'सीमा के {count} ट्रेड में',
  'mistakes.view.overview.tile.pnl': 'गलती वाले ट्रेड का P&L',
  'mistakes.view.overview.tile.leaks': 'दोहराए जाने वाले नुकसान',
  'mistakes.view.overview.tile.average': 'गलती वाले ट्रेड का औसत',
  'mistakes.view.overview.tile.share': 'गलती वाले ट्रेड',
  'mistakes.view.overview.chart.title': 'गलतियाँ आपको कितनी महँगी पड़ीं',
  'mistakes.view.overview.chart.subtitle':
    'आपका P&L, उन्हीं ट्रेड की तुलना में जिनमें गलती वाले ट्रेड शामिल नहीं हैं',
  'mistakes.view.overview.chart.actual': 'आपका P&L',
  'mistakes.view.overview.chart.clean': 'गलती वाले ट्रेड के बिना',
  'mistakes.view.overview.chart.gap.lost': 'गलतियों से नुकसान',
  'mistakes.view.overview.chart.gap.made': 'गलतियों से कमाई',
  'mistakes.view.overview.chart.tooltip.trade': 'ट्रेड {index} · {date}',
  'mistakes.view.overview.chart.tooltip.this-trade':
    'यह ट्रेड: {mistakes} ({pnl})',
  'mistakes.view.overview.list.empty': 'कोई सक्रिय गलती नहीं।',
  'mistakes.view.overview.list.show-all': 'सभी {count} दिखाएँ',
  'mistakes.view.overview.list.show-fewer': 'कम दिखाएँ',
  'mistakes.view.overview.list.unseen': '{count} हाल में नहीं दिखीं',
  'mistakes.view.overview.list.archived': '{count} संग्रहीत',
  'mistakes.view.overview.column.mistake': 'गलती',
  'mistakes.view.overview.column.repeats': 'दोहराव',
  'mistakes.view.overview.column.repeats-span':
    'पिछले {count} ट्रेड · हर {size} पर',
  'mistakes.view.overview.column.repeats-span-all':
    'सभी {count} ट्रेड · हर {size} पर',
  'mistakes.view.overview.column.times': 'बार',
  'mistakes.view.overview.column.pnl': 'P&L',
  'mistakes.view.overview.column.seen': 'आख़िरी बार',
  'mistakes.view.overview.repeats.sr':
    'हर {size} ट्रेड में बार, सबसे पुराने पहले: {values}',
  'mistakes.view.overview.repeats.tip.one': '{size} ट्रेड में 1 बार',
  'mistakes.view.overview.repeats.tip.other': '{size} ट्रेड में {count} बार',
  'mistakes.view.overview.repeats.tip.latest': 'सबसे हाल के ट्रेड',
  'mistakes.view.overview.repeats.tip.ago': '{from}–{to} ट्रेड पहले',
  'mistakes.view.overview.repeats.tip.average': 'औसत {count}',
  'mistakes.view.overview.times.more': 'सामान्य से अधिक',
  'mistakes.view.overview.times.less': 'सामान्य से कम',
  'mistakes.view.overview.times.missed': '{count} छूटे',
  'mistakes.view.overview.usual.about': 'आमतौर पर लगभग {count}',
  'mistakes.view.overview.usual.under-one': 'आमतौर पर 1 से कम बार',
  'mistakes.view.overview.usual.zero': 'आमतौर पर कभी नहीं',
  'mistakes.view.overview.usual.unknown': 'अभी कोई सामान्य स्तर नहीं',
  'mistakes.view.overview.seen.never': 'कभी नहीं',
  'mistakes.view.overview.seen.latest': 'पिछला ट्रेड',
  'agent.notice.unreadable-trade-note-at':
    'Journalit AI टूल ट्रेड नोट "{note}" को छोड़ रहे हैं: इसकी प्रॉपर्टीज़ पंक्ति {line} ({field}) पर मान्य YAML नहीं हैं। ट्रेड को फिर से शामिल करने के लिए उस पंक्ति को ठीक करें। या अपने AI एजेंट से इसे ठीक करने के लिए कहें।',
  'agent.notice.unreadable-trade-note':
    'Journalit AI टूल ट्रेड नोट "{note}" को छोड़ रहे हैं: इसकी प्रॉपर्टीज़ मान्य YAML नहीं हैं। ट्रेड को फिर से शामिल करने के लिए उन्हें ठीक करें। या अपने AI एजेंट से इसे ठीक करने के लिए कहें।',
  'agent.notice.duplicate-trade-property':
    'Journalit AI टूल ट्रेड नोट "{note}" को छोड़ रहे हैं: इसकी प्रॉपर्टी "{field}" एक से अधिक बार है (पंक्ति {line})। ठीक करने के लिए अंतिम मान रखें, या अतिरिक्त पंक्ति स्वयं हटाएँ।',
  'agent.notice.trade-note-problems.title.one':
    '{count} ट्रेड नोट पढ़ा नहीं जा सकता',
  'agent.notice.trade-note-problems.title.few': '{count} ट्रेड नोट पढ़े नहीं जा सकते',
  'agent.notice.trade-note-problems.title.many':
    '{count} ट्रेड नोट पढ़े नहीं जा सकते',
  'agent.notice.trade-note-problems.title.other':
    '{count} ट्रेड नोट पढ़े नहीं जा सकते',
  'agent.notice.trade-note-problems.duplicate': '{field} एक से अधिक बार है',
  'agent.notice.trade-note-problems.unreadable': 'प्रॉपर्टीज़ पढ़ी नहीं जा सकतीं',
  'agent.notice.trade-note-problems.unreadable-at':
    'पंक्ति {line} पर अमान्य प्रॉपर्टी',
  'agent.notice.trade-note-problems.fix': 'ठीक करें',
  'agent.notice.trade-note-problems.fix-all': 'सभी ठीक करें',
  'agent.notice.trade-note-problems.open': 'खोलें',
  'agent.notice.trade-note-problems.fix-aria':
    '"{note}" को अंतिम मान रखकर ठीक करें',
  'agent.notice.trade-note-problems.open-aria': '"{note}" खोलें',
  'agent.notice.trade-note-problems.fix-failed': 'ठीक नहीं हुआ, नोट खोलें',
  'filter.modal.review-status.skipped': 'रिव्यू छोड़ा गया',
  'tradelog.batch.skip-review.label': 'रिव्यू छोड़ें',
  'tradelog.batch.skip-review.aria': 'चुने गए ट्रेड्स का रिव्यू छोड़ें',
  'tradelog.batch.skipping-review': 'छोड़ रहे हैं...',
  'tradelog.batch.mark-unreviewed.label': 'अनरिव्यूड मार्क करें',
  'tradelog.batch.mark-unreviewed.aria': 'चुने गए छोड़े गए ट्रेड्स को अनरिव्यूड मार्क करें',
  'tradelog.batch.skip-review-confirm.title.one': '{count} ट्रेड का रिव्यू छोड़ें?',
  'tradelog.batch.skip-review-confirm.title.few': '{count} ट्रेड्स का रिव्यू छोड़ें?',
  'tradelog.batch.skip-review-confirm.title.many': '{count} ट्रेड्स का रिव्यू छोड़ें?',
  'tradelog.batch.skip-review-confirm.title.other': '{count} ट्रेड्स का रिव्यू छोड़ें?',
  'tradelog.batch.skip-review-confirm.message':
    'ये अनरिव्यूड सूची और रिव्यू गिनती से हट जाते हैं। ये Trade Log, आँकड़ों और डैशबोर्ड में बने रहते हैं।',
  'notice.undo': 'पूर्ववत करें',
  'notice.skip-review.one': '{count} ट्रेड का रिव्यू छोड़ा गया।',
  'notice.skip-review.few': '{count} ट्रेड्स का रिव्यू छोड़ा गया।',
  'notice.skip-review.many': '{count} ट्रेड्स का रिव्यू छोड़ा गया।',
  'notice.skip-review.other': '{count} ट्रेड्स का रिव्यू छोड़ा गया।',
  'notice.mark-unreviewed.one': '{count} ट्रेड अनरिव्यूड मार्क किया गया।',
  'notice.mark-unreviewed.few': '{count} ट्रेड्स अनरिव्यूड मार्क किए गए।',
  'notice.mark-unreviewed.many': '{count} ट्रेड्स अनरिव्यूड मार्क किए गए।',
  'notice.mark-unreviewed.other': '{count} ट्रेड्स अनरिव्यूड मार्क किए गए।',
  'notice.error.skip-review': 'रिव्यू छोड़ने में त्रुटि।',
  'notice.error.mark-unreviewed': 'ट्रेड्स को अनरिव्यूड मार्क करने में त्रुटि।',
  'actions.trade.review-skipped.skip': 'रिव्यू छोड़ें',
  'actions.trade.review-skipped.unskip': 'अनरिव्यूड मार्क करें (अब छोड़ा नहीं गया)',
  'plan-feature.unlimited-trades-accounts': 'असीमित ट्रेड और खाते',
  'plan-feature.analytics': 'विश्लेषण डैशबोर्ड',
  'plan-feature.trade-sync': 'समर्थित ब्रोकरों के लिए स्वचालित ट्रेड सिंक',
  'plan-feature.trade-import': 'ब्रोकर एक्सपोर्ट और स्टेटमेंट से ट्रेड आयात',
  'plan-feature.economic-calendar': 'साप्ताहिक ईवेंट आयात वाला आर्थिक कैलेंडर',
  'plan-feature.multi-account-sync': 'कई खातों को सिंक करने की सुविधा',
  'plan-feature.mcp-free': 'प्रति माह 100 MCP टूल कॉल',
  'plan-feature.mcp-pro': 'प्रति माह 1,000 MCP टूल कॉल',
  'plan-feature.manual-entry': 'मैनुअल ट्रेड एंट्री',
  'plan-feature.ai-csv-mapping': 'एआई CSV मैपिंग',
  'plan-feature.priority-support': 'प्राथमिकता समर्थन',
  'plan-feature.verified-pnl': 'सत्यापित P&L बैज और शेयर लिंक',
  'onboarding.awaiting.first-import.signed-out-body':
    'बिना अकाउंट के अपने ट्रेड का पूर्वावलोकन करें। आपका पहला इम्पोर्ट मुफ़्त है, और साइन इन केवल सेव करते समय करना होगा।',
};

export default hi;
