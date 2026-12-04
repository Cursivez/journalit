

import type { Lang } from './en';

const ar: Lang = {
  'share.download': 'تنزيل الصورة',
  'share.download-failed': 'تعذّر تنزيل الصورة',
  'share.saved-to-vault': 'تم حفظ الصورة في الخزنة: {filename}',
  'tradelog.export.button': 'تصدير',
  'tradelog.export.title': 'تصدير الصفقات',
  'tradelog.export.format': 'التنسيق',
  'tradelog.export.scope':
    '{count} من الصفقات المطابقة · {columns} من الأعمدة الظاهرة',
  'tradelog.export.raw':
    'القيم غير مخفية، حتى في وضع الخصوصية. الربح والخسارة مبلغ نقدي وليس R؛ الصور مسارات فقط.',
  'tradelog.export.mobile': 'على الهاتف، يُحفظ الملف في المجلد الرئيسي للخزنة.',
  'tradelog.export.saved': 'تم حفظ التصدير في الخزنة: {filename}',
  'tradelog.export.failed': 'تعذر تصدير الصفقات.',
  'tradelog.export.empty':
    'لا توجد صفقات مطابقة أو أعمدة بيانات ظاهرة لتصديرها.',
  'tradelog.export.guide':
    'استخدم التصدير لحفظ جميع الصفقات المطابقة بصيغة CSV أو JSON أو Markdown بالأعمدة الظاهرة وترتيبها. تحتوي الملفات على بيانات غير مخفية، حتى في وضع الخصوصية.',
  'expectancy-gap.benchmark-help':
    'متوسط النموذج/الاختبار. مشترك بين المرشحات؛ اتركه فارغًا للمسح.',
  'expectancy-gap.formula': 'الفجوة = المحقق − المتوقع',
  'expectancy-gap.realized-help':
    'المحقق = متوسط صافي R للصفقات المغلقة ذات بيانات مخاطرة صالحة.',
  'expectancy-gap.interpretation':
    'السالب = أقل من النموذج؛ الموجب = أعلى. هذا لا يفسر السبب.',
  'trade-import.recovery.bybit-header.columns':
    'الأعمدة المطلوبة المفقودة: {columns}.',
  'trade-import.recovery.bybit-header.title':
    'تحقق من عناوين Bybit أو ملف التصدير',
  'trade-import.recovery.bybit-header.message':
    'العناوين المحددة لا تطابق سجل تداول Bybit. تحقق من صف العناوين أو صدّر صفقات بأسعار وكميات التنفيذ، وليس أسعار الأوامر فقط. لربط صيغة أخرى، اختر {manualSource} صراحةً.',
  'update.installed.title': 'ما الجديد',
  'settings.general.announcements': 'إظهار الإعلانات',
  'settings.general.announcements-desc':
    'أخبار متفرقة من Journalit، مثل العروض والميزات الجديدة، في بطاقة صغيرة. عند الإيقاف، لا ينزّل Journalit أي إعلانات.',
  'announcements.card.aria-label': 'إعلان Journalit',
  'announcements.card.hide': 'إخفاء هذا الإعلان',
  'settings.general.available-update-notifications': 'عرض تذكيرات التحديث',
  'settings.general.available-update-notifications-desc':
    'التحقق من الإصدارات الجديدة يوميًا وعرض تذكير. عطّل هذا الخيار لعرض أبرز التغييرات بعد التحديث فقط.',
  'account.edit.field.unscoped-live-balance-desc':
    'تعذّر تحديد المرحلة التي يخصّها تصحيح سابق للرصيد. يبقى التصحيح محفوظًا؛ أدخل الرصيد الحالي لدى الوسيط لتسوية المرحلة النشطة.',
  'account.edit.error.inactive-phase':
    'لا يمكن تغيير الرصيد المباشر إلا في مرحلة نشطة.',
  'account.edit.error.phase-changed':
    'تغيّرت تفاصيل الحساب أثناء التحرير. أعد فتح محرر الحساب قبل الحفظ.',
  'account.profiles.profitable-days-conflict':
    'احتفظ بسياسة دفعات الأرباح الحالية أو عدّل شرط الأيام الرابحة قبل تطبيق هذه الشروط.',
  'account.prop-challenge.rule.manual_review':
    'مراجعة الشركة / شروط غير مدعومة',
  'account.prop-challenge.summary.rule.manual_review': 'مراجعة الشركة',
  'account.prop-challenge.ledger.state.needs-review': 'يلزم مراجعة الشركة',
  'account.prop-challenge.payout.estimated-net': 'صافي المتداول التقديري',
  'account.prop-challenge.payout.gross-withdrawals':
    'إجمالي السحوبات من الحساب',
  'account.prop-challenge.payout.lifetime-gross':
    'ربح المرحلة الحالي + جميع السحوبات الإجمالية السابقة للمرحلة (وليس دورة الدفع فقط)',
  'account.prop-challenge.payout.unresolved-cap': 'تأكيد الحد مع الشركة',
  'account.prop-challenge.payout.marginal-split': 'التقسيم حسب شريحة الربح',
  'account.prop-challenge.payout-rules.profit-split.above':
    'حصة المتداول فوق الحد (%)',
  'account.prop-challenge.payout.not-calculated': 'غير محسوب',
  'account.prop-challenge.payout.manual-only':
    'حسابات السحب غير متاحة لهذه الشروط. لا يزال بإمكانك تسجيل السحوبات الفعلية.',
  'account.prop-challenge.payout.raise-floor':
    'رفع الحد الأدنى إلى الرصيد الابتدائي دون خفضه',
  'account.prop-challenge.rule.comparison': 'المقارنة',
  'command.share-note-as-image': 'مشاركة الملاحظة الحالية كصورة',
  'trade.share.copied': 'تم نسخ لقطة شاشة الصفقة إلى الحافظة',
  'trade.share.failed': 'تعذّر نسخ لقطة شاشة الصفقة',
  'trade.share.not-ready':
    'لا تزال ملاحظة الصفقة قيد التحميل. حاول مرة أخرى بعد قليل.',
  'share.review.action': 'مشاركة بطاقة المراجعة',
  'share.trade.modal-title': 'مشاركة الصفقة',
  'share.trade.mode-label': 'تنسيق المشاركة',
  'share.trade.mode-note': 'ملاحظة الصفقة',
  'share.trade.mode-video-card': 'بطاقة فيديو',
  'share.motion.preview-label': 'معاينة بطاقة فيديو الصفقة',
  'share.motion.background': 'الخلفية',
  'share.motion.choose-file': 'اختر صورة أو GIF أو فيديو',
  'share.motion.remove-background': 'إزالة',
  'share.motion.error-unsupported':
    'تعذرت قراءة هذا الملف. جرّب MP4 أو WebM أو GIF أو PNG أو JPEG.',
  'share.motion.return': 'العائد',
  'share.motion.format': 'تنسيق البطاقة',
  'share.motion.format-landscape': 'أفقي',
  'share.motion.format-square': 'مربع',
  'share.motion.format-portrait': 'عمودي',
  'share.motion.verified': 'موثّق',
  'share.motion.self-reported': 'مُبلَّغ ذاتيًا',
  'share.motion.imported': 'مستورد من ملف',
  'share.motion.sim': 'محاكاة',
  'share.motion.prop-firm': 'شركة تمويل',
  'share.motion.live': 'حقيقي',
  'share.motion.length': 'المدة',
  'share.motion.length-auto': 'مثل الخلفية',
  'share.motion.length-seconds': '{seconds} ثانية',
  'share.motion.dim': 'تعتيم الخلفية',
  'share.motion.sound': 'تضمين الصوت',
  'share.motion.sound-opus-hint':
    'يحفظ هذا الكمبيوتر الصوت بصيغة Opus التي لا تشغّلها بعض التطبيقات وأجهزة iPhone. أوقف الصوت إذا فشل النشر.',
  'share.motion.video-unavailable':
    'لا يمكن لهذا الجهاز إنشاء مقاطع فيديو. لا يزال بإمكانك نسخ البطاقة كصورة.',
  'share.motion.copy-image': 'نسخ الصورة',
  'share.motion.copied': 'تم نسخ صورة البطاقة إلى الحافظة',
  'share.motion.copy-failed': 'تعذر نسخ صورة البطاقة',
  'share.motion.save-video': 'حفظ الفيديو',
  'share.motion.save-gif': 'حفظ GIF',
  'share.motion.gif-saved': 'تم حفظ GIF باسم {filename}',
  'share.motion.gif-failed': 'تعذّر إنشاء GIF',
  'share.motion.exporting': 'جارٍ الإنشاء {percent}%. انقر للإلغاء',
  'share.motion.saved': 'تم حفظ الفيديو باسم {filename}',
  'share.motion.export-failed': 'تعذر إنشاء الفيديو',
  'share.trade.position-return': 'عائد المركز % (قبل التكاليف)',
  'share.trade.account-return': 'عائد الحساب % (الرصيد الحالي)',
  'share.trade.hide-dollar-hint':
    'اختر R أو % لإخفاء المبالغ النقدية. تُعرض القيم غير المتاحة بشرطة.',
  'share.review.modal-title': 'مشاركة المراجعة',
  'share.review.section.top': 'أعلى الملاحظة',
  'share.review.select-all': 'تحديد الكل',
  'share.review.clear': 'مسح',
  'share.review.legend.widget': 'أداة',
  'share.review.legend.heading': 'عنوان ونصّه',
  'share.review.legend.media': 'وسائط',
  'share.review.legend.text': 'نص',
  'share.review.copy': 'نسخ الصورة',
  'settings.general.hide-dollar-amounts-in-shares':
    'إخفاء المبالغ بالدولار في الصور المشتركة',
  'settings.general.hide-dollar-amounts-in-shares-desc':
    'عند تفعيل مضاعفات R، تستبعد لقطات الصفقات وبطاقات المراجعة المخاطرة والرسوم والعمولات وMAE/MFE بالدولار.',
  'settings.general.verified-share-marks': 'توثيق الصفقات المشاركة',
  'settings.general.verified-share-marks-desc':
    'يضيف رمز QR إلى صور الصفقات المتزامنة من الوسيط. يفتح صفحة على journalit.co يمكن لأي شخص فيها مطابقة الصفقة مع سجل الوسيط. يتطلب Journalit Pro.',
  'settings.general.public-alias': 'اسم مستعار عام',
  'settings.general.public-alias-desc':
    'الاسم بعد @ على الصفقات والقوالب التي تشاركها.',
  'settings.general.public-alias-hint': 'من 3 إلى 30 حرفًا: حروف وأرقام و _ و .',
  'settings.general.public-alias-signed-out': 'سجّل الدخول لتعيين اسم مستعار.',
  'settings.general.verified-links': 'الروابط الموثقة',
  'settings.general.verified-links-desc':
    'روابط صورك المشاركة. ألغِ رابطًا لسحبه.',
  'settings.general.verified-links-empty': 'لا توجد روابط موثقة بعد.',
  'settings.general.verified-links-error': 'تعذر تحميل روابطك الموثقة.',
  'settings.general.verified-links-signed-out':
    'سجّل الدخول لعرض روابطك الموثقة.',
  'settings.general.verified-links-retry': 'إعادة المحاولة',
  'settings.general.verified-links-open': 'فتح',
  'settings.general.verified-links-revoke': 'إلغاء',
  'settings.general.verified-links-confirm': 'تأكيد',
  'settings.general.verified-links-revoked': 'مُلغى',
  'settings.general.verified-links-more': 'عرض الأقدم',
  'settings.general.verified-links-amount-hidden': 'المبلغ مخفي',
  'settings.general.verified-links-revoke-failed':
    'تعذر إلغاء الرابط. حاول مرة أخرى.',
  'share.verified.qr': 'رمز QR للتحقق',
  'share.verified.qr-hint':
    'يفتح صفحة على journalit.co تعرض هذه الصفقة من سجل الوسيط.',
  'share.verified.qr-hint-note':
    'يفتح صفحة على journalit.co تعرض هذه الصفقة من سجل الوسيط. تُحذف القيم التي لا يستطيع سجل الوسيط تأكيدها، مثل R والمخاطرة والتكاليف والحساب.',
  'share.verified.qr-unavailable':
    'تعذر على Journalit تأكيد هذه القيم الآن، لذا لا تحتوي الصورة على رمز QR.',
  'share.verified.show-alias': 'إظهار اسمي المستعار',
  'share.verified.alias-loading': 'جارٍ التحقق من اسمك المستعار',
  'share.verified.alias-unavailable':
    'تعذّر التحقق من اسمك المستعار. حاول مرة أخرى عند الاتصال بالإنترنت.',
  'share.verified.alias-missing':
    'أضف اسمًا مستعارًا لإظهار من شارك هذا. لا يُعرض بريدك الإلكتروني أبدًا.',
  'share.verified.alias-shown': 'يُعرض بوصفه {alias}',
  'share.verified.alias-set': 'تعيين الاسم المستعار',
  'share.verified.alias-change': 'تغيير الاسم المستعار',
  'share.verified.alias-save': 'حفظ الاسم المستعار',
  'share.verified.alias-error-length': 'استخدم من 3 إلى 30 حرفًا.',
  'share.verified.alias-error-characters':
    'استخدم حروفًا لاتينية وأرقامًا وشرطات سفلية ونقاطًا. لا يمكن أن تكون النقطة في البداية أو النهاية أو بجوار نقطة أخرى.',
  'share.verified.alias-error-reserved':
    'هذا الاسم المستعار محجوز. اختر اسمًا لا يذكر Journalit أو التحقق أو فريق العمل.',
  'share.verified.alias-error-taken':
    'يستخدم شخص آخر هذا الاسم المستعار أو اسمًا قريبًا جدًا منه.',
  'share.verified.alias-error-failed': 'تعذّر حفظ اسمك المستعار. حاول مرة أخرى.',
  'share.verified.review.partial': 'تم التحقق من {verified} من {total}',
  'share.verified.review.firms.one': '{count} شركة تمويل',
  'share.verified.review.firms.few': '{count} شركات تمويل',
  'share.verified.review.firms.many': '{count} شركات تمويل',
  'share.verified.review.firms.other': '{count} شركات تمويل',
  'share.verified.review.accounts.one': '{count} حساب',
  'share.verified.review.accounts.few': '{count} حسابات',
  'share.verified.review.accounts.many': '{count} حسابات',
  'share.verified.review.accounts.other': '{count} حسابات',
  'share.verified.review.trades.one': '{count} صفقة',
  'share.verified.review.trades.few': '{count} صفقات',
  'share.verified.review.trades.many': '{count} صفقات',
  'share.verified.review.trades.other': '{count} صفقات',
  'share.verified.review.account-unnamed': 'حساب الوسيط',
  'share.verified.review.qr-hint':
    'يفتح صفحة على journalit.co تحصي صفقات هذه الفترة المزامنة مع الوسيط من سجلّه. لا يتم التحقق من ملاحظات المراجعة وأدواتها.',
  'share.verified.review.qr-none':
    'لا توجد صفقات مزامنة مع الوسيط في هذه الفترة، لذلك لا تحتوي الصورة على رمز QR.',
  'share.verified.review.qr-not-started':
    'لم تبدأ هذه الفترة بعد، لذلك لا توجد صفقات للتحقق منها ولا تحتوي الصورة على رمز QR.',
  'share.verified.review.qr-invalid-period':
    'تعذّر على Journalit التحقق من تواريخ هذه المراجعة، لذلك لا تحتوي الصورة على رمز QR.',
  'share.verified.review.qr-differs':
    'سجل الوسيط لهذه الفترة لا يطابق الصفقات في هذه الخزنة، لذلك لا تحتوي الصورة على رمز QR.',
  'share.verified.review.qr-missing-trades':
    'تستبعد هذه المراجعة {trades} من سجل الوسيط لهذه الفترة، لذلك لا تحتوي الصورة على رمز QR.',
  'share.verified.review.qr-extra-trades':
    'سجل الوسيط لهذه الفترة لا يتضمن {trades} محسوبة في هذه المراجعة، لذلك لا تحتوي الصورة على رمز QR.',
  'settings.general.verified-links-review-day': 'مراجعة يومية',
  'settings.general.verified-links-review-week': 'مراجعة أسبوعية',
  'settings.general.verified-links-review-month': 'مراجعة شهرية',
  'settings.general.verified-links-review-quarter': 'مراجعة ربع سنوية',
  'settings.general.verified-links-review-year': 'مراجعة سنوية',
  'settings.general.verified-links-review-trades':
    'تم التحقق من {verified} من {total} صفقة',
  'share.review.hide-dollar-amounts': 'إخفاء المبالغ بالدولار',
  'share.review.hide-dollar-amounts-hint':
    'يستبعد المخاطرة والرسوم والقيم الأخرى بالدولار.',
  'share.review.hide-dollar-amounts-needs-r':
    'فعّل مضاعفات R في الإعدادات للمشاركة دون مبالغ بالدولار.',
  'share.review.copied': 'تم نسخ بطاقة المشاركة إلى الحافظة',
  'share.review.failed': 'تعذّر نسخ بطاقة المشاركة',
  'account.profiles.no-matching-phase':
    'لا توجد مرحلة مطابقة في قواعد الشركة هذه.',
  'account.profiles.history-unchanged': 'السجل السابق لم يتغير',
  'account.profiles.notice-title': 'تتوفر قواعد شركة محدّثة',
  'account.profiles.notice-description':
    'تختلف قواعد الشركة المنشورة عن القواعد المحفوظة في هذا الحساب. لم تتغير قواعد حسابك.',
  'account.profiles.review-changes': 'مراجعة التغييرات',
  'account.profiles.check-failed': 'لم يكن بالإمكان التحقق من تحديثات القواعد.',
  'account.profiles.retry': 'إعادة المحاولة',
  'account.profiles.source-changed':
    'تغيّرت قواعد الشركة أثناء فتح هذه المراجعة. أعد فتح المراجعة قبل التطبيق.',
  'account.profiles.retain': 'الاحتفاظ بالقواعد الحالية',
  'account.profiles.not-configured': 'غير مهيأ',
  'account.profiles.no-rule-changes':
    'لا توجد اختلافات في القواعد أو سياسة دفعات الأرباح لهذه المرحلة.',
  'account.profiles.accept': 'تطبيق التحديث',
  'account.profiles.cached':
    'تُستخدم قواعد الشركة المخزنة مؤقتًا؛ تعذّر التحقق من أحدث القواعد.',
  'account.profiles.account-phase': 'مرحلة الحساب',
  'account.profiles.choose': 'اختيار قواعد محفوظة',
  'account.profiles.completed': 'المراحل المكتملة تحتفظ بقواعدها الأصلية.',
  'account.profiles.confirm': 'تنطبق هذه القواعد على حسابي.',
  'account.profiles.currency': 'اختر عملة حساب تطابق هذه القواعد قبل تطبيقها.',
  'account.profiles.current': 'قواعد الحساب الحالية',
  'account.profiles.custom-transition': 'شروط انتقال مخصصة',
  'account.profiles.cycle-start': 'بداية دورة دفعات الأرباح (بالتوقيت المحلي)',
  'account.profiles.delete-help':
    'حذف هذه القواعد المحفوظة؟ لن تتغير الحسابات التي تستخدمها بالفعل.',
  'account.profiles.effective': 'ساري المفعول من (التوقيت المحلي)',
  'account.profiles.correction-title': 'تصحيح دليل الشركات',
  'account.profiles.correction-source': 'مصدر القاعدة',
  'account.profiles.correction-period': 'السجل المتأثر',
  'account.profiles.correction-history': 'تصحيحات القواعد',
  'account.profiles.correction-before': 'قبل',
  'account.profiles.correction-after': 'بعد',
  'account.profiles.correction-stale':
    'تغيّر سجل الحساب. أعد فتح هذه المراجعة قبل تطبيق التصحيح.',
  'account.profiles.correction-effect': 'التأثير على هذا الحساب',
  'account.profiles.not-failed': 'لم يفشل',
  'account.profiles.correction-consent': 'إعادة حساب السجل',
  'account.profiles.correction-consent-help':
    'يستبدل قواعد هذه المرحلة للسجل المتأثر ويعيد التحقق من نتيجتها. لا تتغير الصفقات والمدفوعات.',
  'account.profiles.correction-period-open': 'من {date}',
  'account.profiles.correction-details': 'تفاصيل',
  'account.profiles.correction-apply': 'تطبيق التصحيح',
  'account.profiles.purchase-date': 'تاريخ الشراء الأصلي',
  'account.profiles.save-purchase': 'حفظ تاريخ الشراء',
  'account.profiles.purchase-needed':
    'أدخل تاريخ الشراء الأصلي للتحقق من هذه الشروط.',
  'account.profiles.purchase-excluded': 'يحتفظ هذا الشراء بشروطه الحالية.',
  'account.profiles.purchase-uncertain':
    'قابلية التطبيق تحتاج إلى تأكيد من الشركة. تبقى القواعد دون تغيير.',
  'account.profiles.initial-terms':
    'تنطبق هذه الشروط منذ الشراء أو قبل هذه المرحلة. راجع الإعداد الأولي بصورة منفصلة؛ ولن يتغير السجل السابق.',
  'account.profiles.announcement': 'إعلان الشركة',
  'account.profiles.firm-effective': 'تاريخ التفعيل المؤكد من قبل الشركة',
  'account.profiles.published-date': 'تاريخ السريان المنشور',
  'account.profiles.applicability-checking': 'جارٍ التحقق من قابلية التطبيق…',
  'account.profiles.error': 'تعذّر حفظ القواعد. تحقّق من القيم وحاول مجددًا.',
  'account.profiles.floor': 'حد التراجع الأدنى عند الانتقال',
  'account.profiles.history': 'سجل القواعد',
  'account.profiles.history-help':
    'تُحفَظ القواعد السابقة. استخدم «مراجعة تحديث القواعد» لتغيير مرحلة ذات إصدارات؛ التحرير المباشر مقفل لحماية السجل.',
  'account.profiles.incoming': 'قواعد الشركة الواردة',
  'account.profiles.independent':
    'القواعد المحفوظة محلية في هذا المخزن. يؤدي تطبيقها إلى إنشاء نسخة مستقلة في الحساب؛ ولا يغيّر حفظ إصدار جديد الحسابات الحالية.',
  'account.profiles.keep-local': 'الاحتفاظ بقيمي:',
  'account.profiles.keep-payout': 'الاحتفاظ بسياسة دفعات الأرباح الحالية',
  'account.profiles.library': 'قواعدي المحفوظة',
  'account.profiles.locked': 'حد التراجع الأدنى مثبّت بالفعل',
  'account.profiles.missing': 'لم تعد هذه القواعد المحفوظة موجودة.',
  'account.profiles.peak': 'أعلى رصيد مُرحَّل',
  'account.profiles.review': 'مراجعة تحديث القواعد',
  'account.profiles.save-new': 'حفظ هذه القواعد',
  'account.profiles.saved': 'تم الحفظ في «قواعدي المحفوظة».',
  'account.profiles.update-saved': 'تحديث القواعد المحفوظة',
  'account.profiles.delete-saved': 'حذف القواعد المحفوظة',
  'account.profiles.save-revision': 'الحفظ كإصدار جديد من القواعد المحددة',
  'account.profiles.source-phase': 'مرحلة قواعد الشركة',
  'account.profiles.transition-help':
    'لم تُحدَّد شروط انتقال مؤكّدة. أدخل شروط الشركة المؤكدة: حد التراجع الأدنى، وأعلى رصيد، وبداية دورة الدفعات. ستُعلَّم بأنها مخصصة. تُحفَظ أرباح المرحلة وعدد الدفعات طوال عمر الحساب، وتبقى الصفقات القديمة خاضعة لقواعدها الأصلية.',
  'account.profiles.transition-source': 'تأكيد أو مرجع من الشركة',
  'account.profiles.link-intro':
    'اربط هذا التحدي بقواعد الشركة، وسيخبرك Journalit عندما تغيّرها الشركة. راجع أولًا أوجه اختلافها عن قواعد هذا الحساب؛ لن يتغير شيء حتى تطبّق التحديث.',
  'account.profiles.link-title': 'الربط بقواعد الشركة',
  'account.profiles.choose-source': 'اختيار قواعد الشركة',
  'trade-sync.tradovate.status.setup-required': 'يلزم إعداد الحساب',
  'trade-sync.tradovate.status.connecting': 'جارٍ الاتصال',
  'trade-sync.tradovate.status.paused': 'متوقف مؤقتًا',
  'trade-sync.tradovate.status.reauthorization-required': 'يلزم إعادة التفويض',
  'trade-sync.tradovate.status.deleting': 'جارٍ حذف البيانات السحابية',
  'trade-sync.tradovate.status.error': 'خطأ في الاتصال',
  'trade-sync.tradovate.sync-complete-connection':
    'اكتملت مزامنة {connection}.',
  'trade-sync.tradovate.sync-partial-connection':
    'اكتملت مزامنة {connection} مع وجود مشكلات.',
  'trade-sync.tradovate.sync-all': 'مزامنة الكل',
  'trade-sync.tradovate.sync-all-complete':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Tradovate.',
  'trade-sync.tradovate.sync-all-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Tradovate. راجع الاتصالات التي بها مشكلات.',
  'trade-sync.tradovate.sync-all-provider-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Tradovate · اكتملت المزامنة جزئيًا',
  'trade-sync.tradovate.connect-another': 'اربط حسابا Tradovate آخر',
  'trade-sync.tradovate.no-connections':
    'اربط حساب Tradovate على Journalit.co لإعداده ومزامنته هنا.',
  'trade-sync.tradovate.claimed-by-connection':
    'المزامنة مفعّلة عبر {connection}. عطّلها هناك قبل تبديل هذا الحساب.',
  'trade-sync.tradovate.claim-conflict':
    'ربط اتصال Tradovate آخر هذا الحساب به. راجع بطاقات الاتصال المحدّثة قبل المحاولة مجددًا.',
  'trade-sync.tradovate.reconciliation-issues': 'عدد مشكلات المطابقة: {count}',
  'trade-sync.tradovate.website-connection-description':
    'اربط Tradovate أو أعد تفويضه بأمان على Journalit.co، ثم عد إلى هنا لاختيار الحسابات ومزامنة مخزنك.',
  'trade-sync.tradovate.paused-website-description':
    'اتصال Tradovate هذا متوقف مؤقتًا. أدره على Journalit.co لمراجعته أو استئنافه.',
  'trade-sync.tradovate.plugin-sync-description':
    'تجلب المزامنة أحدث نشاط Tradovate وتكتب الصفقات الناتجة في هذا المخزن.',
  'trade-sync.tradovate.connect': 'الاتصال',
  'trade-sync.tradovate.manage-connection': 'إدارة الاتصال',
  'trade-sync.tradovate.setup-guide': 'دليل الإعداد',
  'trade-sync.tradovate.setup-and-sync': 'إنهاء الإعداد والمزامنة',
  'trade-sync.tradovate.sync-to-vault': 'مزامنة',
  'trade-sync.tradovate.discovery-description':
    'يحتاج Journalit إلى اكتشاف الحسابات التجريبية والحقيقية المتاحة من خلال اتصال Tradovate.',
  'trade-sync.tradovate.discover-accounts': 'اكتشاف حسابات Tradovate',
  'trade-sync.tradovate.discovering': 'جارٍ اكتشاف الحسابات…',
  'trade-sync.tradovate.discovery-failed':
    'تعذّر اكتشاف حسابات Tradovate. حاول مجددًا أو أدر الاتصال على Journalit.co.',
  'trade-sync.tradovate.sync-account': 'تضمين في المزامنة',
  'trade-sync.tradovate.history-label': 'السجل الأولي',
  'trade-sync.tradovate.history-all': 'كل السجل المتاح',
  'trade-sync.tradovate.history-recent': 'آخر 90 يومًا',
  'trade-sync.tradovate.history-custom': 'من تاريخ محدد',
  'trade-sync.tradovate.history-new': 'الصفقات الجديدة فقط',
  'trade-sync.tradovate.start-date': 'تاريخ البدء',
  'trade-sync.tradovate.mapping-required':
    'اختر حسابًا محليًا في المخزن لكل حساب Tradovate مُفعّل.',
  'trade-sync.tradovate.custom-date-required':
    'اختر تاريخ بدء لكل نطاق سجل مخصص.',
  'trade-sync.tradovate.recovery-title': 'استعادة ملاحظات الصفقات المفقودة',
  'trade-sync.tradovate.recovery-count': 'استعادة {count} من ملاحظات الصفقات',
  'trade-sync.tradovate.recovery-select-account':
    'اختر حسابا محليا قبل استعادة ملاحظات الصفقات.',
  'trade-sync.tradovate.recovery-confirm':
    'هل تريد استعادة {count} من ملاحظات الصفقات إلى {account}؟',
  'trade-sync.ctrader.status.setup-required': 'يلزم إعداد الحساب',
  'trade-sync.ctrader.status.connecting': 'جارٍ الاتصال',
  'trade-sync.ctrader.status.paused': 'متوقف مؤقتًا',
  'trade-sync.ctrader.status.reauthorization-required': 'يلزم إعادة التفويض',
  'trade-sync.ctrader.status.deleting': 'جارٍ حذف البيانات السحابية',
  'trade-sync.ctrader.status.error': 'خطأ في الاتصال',
  'trade-sync.ctrader.sync-complete-connection': 'اكتملت مزامنة {connection}.',
  'trade-sync.ctrader.sync-partial-connection':
    'اكتملت مزامنة {connection} مع وجود مشكلات.',
  'trade-sync.ctrader.sync-all': 'مزامنة الكل',
  'trade-sync.ctrader.sync-all-complete':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات cTrader.',
  'trade-sync.ctrader.sync-all-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات cTrader. راجع الاتصالات التي بها مشكلات.',
  'trade-sync.ctrader.sync-all-provider-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات cTrader · اكتملت المزامنة جزئيًا',
  'trade-sync.ctrader.connect-another': 'اربط حسابا cTrader آخر',
  'trade-sync.ctrader.no-connections':
    'اربط حساب cTrader على Journalit.co لإعداده ومزامنته هنا.',
  'trade-sync.ctrader.claimed-by-connection':
    'المزامنة مفعّلة عبر {connection}. عطّلها هناك قبل تبديل هذا الحساب.',
  'trade-sync.ctrader.claim-conflict':
    'ربط اتصال cTrader آخر هذا الحساب به. راجع بطاقات الاتصال المحدّثة قبل المحاولة مجددًا.',
  'trade-sync.ctrader.reconciliation-issues': 'عدد مشكلات المطابقة: {count}',
  'trade-sync.ctrader.website-connection-description':
    'اربط cTrader أو أعد تفويضه بأمان على Journalit.co، ثم عد إلى هنا لاختيار الحسابات ومزامنة مخزنك.',
  'trade-sync.ctrader.plugin-sync-description':
    'تجلب المزامنة أحدث نشاط cTrader وتكتب الصفقات الناتجة في هذا المخزن.',
  'trade-sync.ctrader.connect': 'الاتصال',
  'trade-sync.ctrader.manage-connection': 'إدارة الاتصال',
  'trade-sync.ctrader.setup-guide': 'دليل الإعداد',
  'trade-sync.ctrader.setup-and-sync': 'إنهاء الإعداد والمزامنة',
  'trade-sync.ctrader.sync-to-vault': 'مزامنة',
  'trade-sync.ctrader.discovery-description':
    'يحتاج Journalit إلى اكتشاف الحسابات التجريبية والحقيقية المتاحة من خلال اتصال cTrader.',
  'trade-sync.ctrader.discover-accounts': 'اكتشاف حسابات cTrader',
  'trade-sync.ctrader.discovering': 'جارٍ اكتشاف الحسابات…',
  'trade-sync.ctrader.discovery-failed':
    'تعذّر اكتشاف حسابات cTrader. حاول مجددًا أو أدر الاتصال على Journalit.co.',
  'trade-sync.ctrader.sync-account': 'تضمين في المزامنة',
  'trade-sync.ctrader.history-label': 'السجل الأولي',
  'trade-sync.ctrader.history-all': 'كل السجل المتاح',
  'trade-sync.ctrader.history-recent': 'آخر 90 يومًا',
  'trade-sync.ctrader.history-custom': 'من تاريخ محدد',
  'trade-sync.ctrader.history-new': 'الصفقات الجديدة فقط',
  'trade-sync.ctrader.start-date': 'تاريخ البدء',
  'trade-sync.ctrader.mapping-required':
    'اختر حسابًا محليًا في المخزن لكل حساب cTrader مفعّل.',
  'trade-sync.ctrader.custom-date-required': 'اختر تاريخ بدء لكل تاريخ مخصص.',
  'trade-sync.ctrader.recovery-title': 'استعادة ملاحظات الصفقات المفقودة',
  'trade-sync.ctrader.recovery-count': 'استعادة {count} من ملاحظات الصفقات',
  'trade-sync.ctrader.recovery-select-account':
    'اختر حسابا محليا قبل استعادة ملاحظات الصفقات.',
  'trade-sync.ctrader.recovery-confirm':
    'هل تريد استعادة {count} من ملاحظات الصفقات إلى {account}؟',
  'trade-sync.oauth.remap.title': 'تغيير الحساب',
  'trade-sync.oauth.remap.message':
    'هل تريد استخدام {newAccount} للملاحظات الحالية أيضًا؟ وإلا فسيُستخدم لتحديثات الوسيط المستقبلية فقط.',
  'trade-sync.oauth.remap.update-notes': 'تحديث الملاحظات',
  'trade-sync.oauth.remap.future-only': 'التحديثات المستقبلية فقط',
  'trade-sync.oauth.remap.unavailable':
    'إعادة ربط الحسابات غير متاحة. حدّث خادم Journalit وحاول مرة أخرى.',
  'trade-sync.oauth.remap.restore-in-progress':
    'انتظر حتى تكتمل الاستعادة، ثم حاول مرة أخرى.',
  'trade-sync.oauth.remap.operation-conflict':
    'تعارض طلب إعادة ربط الحسابات هذا مع محاولة سابقة. حاول مجددًا.',
  'trade-sync.oauth.remap.account-busy':
    'هذا الحساب قيد المزامنة. حاول مجددًا بعد قليل.',
  'trade-sync.oauth.remap.account-unavailable':
    'لم يعد هذا الحساب متاحًا. حدّث القائمة وحاول مجددًا.',
  'trade-sync.oauth.remap.preserved-conflicts':
    'تُرك {count} من التعارضات الموجودة دون تغيير.',
  'trade-sync.oauth.remap.notes-pending':
    'لا يزال تحديث {count} من الملاحظات الموجودة معلقًا. زامن مرة أخرى لإعادة المحاولة.',
  'trade-sync.source.ctrader': 'cTrader',
  'trade-sync.source.hyperliquid': 'Hyperliquid',
  'trade-sync.source.hyperliquid.description':
    'مزامنة للمراقبة فقط لعقود Hyperliquid الدائمة بعملة USDC، تُعدّ على Journalit.co وتُكتب في هذه الخزنة.',
  'onboarding.broker.option.hyperliquid-sync.label':
    'Hyperliquid (عقود USDC الدائمة)',
  'trade-sync.hyperliquid.recovery-title': 'استعادة ملاحظات الصفقات المفقودة',
  'trade-sync.hyperliquid.recovery-count': 'استعادة {count} من ملاحظات الصفقات',
  'trade-sync.hyperliquid.recovery-select-account':
    'اختر حسابا محليا قبل استعادة ملاحظات الصفقات.',
  'trade-sync.hyperliquid.recovery-confirm':
    'هل تريد استعادة {count} من ملاحظات الصفقات إلى {account}؟',
  'trade-sync.hyperliquid.scope-description':
    'تغطي المزامنة العقود الدائمة المسوّاة بـ USDC فقط، وقد يكون السجل الذي يتيحه Hyperliquid عبر واجهته البرمجية غير مكتمل. يبقى استيراد CSV متاحًا، لكن الصفقات المتداخلة بين CSV والمزامنة لا تُزال تكراراتها تلقائيًا.',
  'trade-sync.hyperliquid.description':
    'للمراقبة فقط: اربط عنوان محفظة واختر الحسابات والسجل على Journalit.co. هنا تربط كل حساب بحساب في Journalit وتزامن الصفقات إلى هذه الخزنة.',
  'trade-sync.hyperliquid.manage-on-website': 'الإدارة على Journalit.co',
  'trade-sync.hyperliquid.connect-on-website': 'الربط على Journalit.co',
  'trade-sync.hyperliquid.manage-connection': 'الإدارة على الموقع',
  'trade-sync.hyperliquid.pending-acks':
    '{count} من تحديثات الخزنة بانتظار التأكيد.',
  'trade-sync.hyperliquid.disabled': 'مزامنة Hyperliquid غير متاحة بعد.',
  'trade-sync.hyperliquid.status-failed': 'تعذّر تحميل حالة Hyperliquid.',
  'trade-sync.hyperliquid.no-connections':
    'لا توجد اتصالات Hyperliquid بعد. اربط عنوان محفظة على Journalit.co ثم عد إلى هنا.',
  'trade-sync.hyperliquid.never': 'أبدًا',
  'trade-sync.hyperliquid.last-sync': 'آخر مزامنة',
  'trade-sync.hyperliquid.reconciliation-issues': '{count} من مشكلات المطابقة',
  'trade-sync.hyperliquid.status.pending': 'جارٍ اكتشاف الحسابات',
  'trade-sync.hyperliquid.status.setup-required': 'يلزم الإعداد',
  'trade-sync.hyperliquid.status.paused': 'متوقفة مؤقتًا',
  'trade-sync.hyperliquid.status.attention': 'تحتاج إلى مراجعة',
  'trade-sync.hyperliquid.status.error': 'خطأ في الاتصال',
  'trade-sync.hyperliquid.status.deleting': 'جارٍ حذف البيانات السحابية',
  'trade-sync.hyperliquid.notice.setup-required':
    'اختر الحسابات والسجل المراد مزامنتها على Journalit.co.',
  'trade-sync.hyperliquid.notice.paused':
    'المزامنة متوقفة مؤقتًا. تُحفظ الملاحظات الموجودة. استأنفها على Journalit.co.',
  'trade-sync.hyperliquid.notice.attention':
    'يحتاج هذا الاتصال إلى مراجعة. راجعه على Journalit.co أو تواصل مع الدعم.',
  'trade-sync.hyperliquid.account.selected': 'محدد للمزامنة',
  'trade-sync.hyperliquid.account.not-selected': 'غير محدد',
  'trade-sync.hyperliquid.claimed-by-connection':
    'تتم مزامنته عبر {connection}.',
  'trade-sync.hyperliquid.mapping-required':
    'اختر أولًا حسابًا في Journalit لكل حساب محدد.',
  'trade-sync.hyperliquid.sync-to-vault': 'مزامنة',
  'trade-sync.hyperliquid.sync-all': 'مزامنة الكل',
  'trade-sync.hyperliquid.sync-complete': 'اكتملت مزامنة {connection}.',
  'trade-sync.hyperliquid.sync-partial':
    'اكتملت مزامنة {connection} مع وجود مشكلات.',
  'trade-sync.hyperliquid.sync-all-complete':
    'تمت مزامنة {succeeded} من {total} من اتصالات Hyperliquid.',
  'trade-sync.hyperliquid.sync-all-partial':
    'تمت مزامنة {succeeded} من {total} من اتصالات Hyperliquid. راجع الاتصالات التي بها مشكلات.',
  'trade-sync.hyperliquid.sync-all-provider-partial':
    'تمت مزامنة {succeeded} من {total} من اتصالات Hyperliquid · اكتملت المزامنة جزئيًا',
  'trade-sync.source.ctrader.description':
    'زامن صفقات cTrader في السحابة ثم اعرضها في هذا المخزن.',
  'trade-sync.ctrader.status-failed': 'تعذّر تحميل حالة cTrader.',
  'trade-sync.ctrader.last-sync': 'آخر مزامنة',
  'trade-sync.ctrader.pending-acks': '{count} إقرار محلي معلّق',
  'trade-sync.ctrader.never': 'أبدًا',
  'command.add-trade': 'إضافة صفقة جديدة',
  'command.import-trades-csv': 'افتح استيراد الصفقات',
  'command.create-drc': 'افتح DRC (المراجعة اليومية)',
  'command.create-weekly-review': 'افتح المراجعة الأسبوعية',
  'command.create-monthly-review': 'افتح المراجعة الشهرية',
  'command.create-quarterly-review': 'افتح المراجعة ربع السنوية',
  'command.create-yearly-review': 'افتح المراجعة السنوية',
  'command.open-dashboard': 'افتح لوحة المعلومات',
  'command.open-account-dashboard': 'افتح الحسابات',
  'command.open-trade-log': 'افتح سجل الصفقات',
  'command.open-home': 'افتح الصفحة الرئيسية',
  'command.open-settings': 'افتح الإعدادات',
  'command.open-position-size-calculator': 'افتح حاسبة حجم الصفقة',
  'command.replay-onboarding': 'إعادة تشغيل الإعداد الأولي',
  'command.replay-current-view-guide': 'إعادة تشغيل دليل العرض الحالي',
  'command.open-release-notes': 'عرض ملاحظات الإصدار',
  'command.open-layout-builder': 'افتح منشئ التخطيط',
  'notice.guide.replay-unavailable': 'نظام الأدلة غير جاهز بعد. حاول مجددًا.',
  'notice.guide.no-active-view':
    'افتح أولًا أحد عروض Journalit المدعومة، ثم شغّل هذا الأمر.',
  'notice.guide.no-guide-for-view':
    'لا يوجد دليل مسجّل لهذا العرض بعد ({viewType}).',
  'notice.guide.unavailable-in-current-state':
    'لا يتوفر دليل هذا العرض في حالته الحالية.',
  'notice.guide.replay-failed': 'تعذّر بدء الدليل.',
  'notice.guide.replay-started': 'أُعيد تشغيل دليل هذا العرض.',
  'template.switch-title': 'تبديل التخطيط',
  'template.switch-review-title': 'تبديل تخطيط {type}',
  'template.review-type.drc': 'DRC',
  'template.review-type.weekly': 'أسبوعيا',
  'template.review-type.monthly': 'شهري',
  'template.review-type.quarterly': 'ربع سنوية',
  'template.review-type.yearly': 'سنويا',
  'template.review-type.review': 'مراجعة',
  'template.builder.select-template': 'اختر تخطيطا للتحرير',
  'template.builder.loading': 'جارٍ تحميل منشئ التخطيط...',
  'template.builder.empty-subtitle':
    'اختر تخطيطًا أدناه، أو أنشئ تخطيطًا جديدًا من القائمة المجاورة له.',
  'builder.picker.placeholder': 'اختر تخطيطًا',
  'builder.picker.actions': 'إجراءات التخطيط',
  'template.builder.snippet-coming-soon': 'محرر المقتطفات قادم قريبا',
  'template.preview.empty': 'لا توجد أدوات في هذا التخطيط',
  'template.preview.summary': 'تخطيط {type} - عدد الأدوات: {count}',
  'template.preview.mode': 'وضع المعاينة',
  'template.preview.markdown-zone-placeholder':
    'منطقة Markdown — يكتب المستخدمون هنا',
  'template.preview.markdown-zone-placeholder-with-id':
    'منطقة Markdown ‏({id}) — يكتب المستخدمون هنا',
  'template.preview.widget.game-performance-desc':
    'توزيع الدرجات الذهنية/التقنية',
  'template.preview.widget.unknown-desc': 'نوع الأداة غير المعروف',
  'template.preview.widget.unpicked-desc': 'اختر أداة لعرضها هنا',
  'template.section.forecast': 'التوقعات',
  'template.section.performance': 'الأداء',
  'template.section.review': 'مراجعة',
  'template.question.drc.q1': 'ما الذي أحسنت تنفيذه اليوم؟',
  'template.question.drc.q2': 'ما الذي يمكنني تحسينه؟',
  'template.question.drc.q3': 'على ماذا سأركز في الجلسة القادمة؟',
  'template.question.weekly.q1': 'ما الذي نجح هذا الأسبوع؟',
  'template.question.weekly.q2': 'ما الذي لم ينجح هذا الأسبوع؟',
  'template.question.weekly.q3': 'ما أنماط التداول التي حققت أعلى ربح؟',
  'template.question.weekly.q4': 'ما الأخطاء التي كلّفتني أكبر خسارة؟',
  'template.question.weekly.q5': 'ما الذي يمكنني تحسينه في الأسبوع القادم؟',
  'template.question.monthly.q1': 'ما أهم الدروس المستفادة من هذا الشهر؟',
  'template.question.monthly.q2': 'ما الاستراتيجيات التي حققت أفضل أداء؟',
  'template.question.monthly.q3': 'ما الأنماط التي ألاحظها في تداولي؟',
  'template.question.monthly.q4': 'ما هي أهدافي للشهر القادم؟',
  'template.question.monthly.q5': 'كيف يمكنني تحسين إدارة المخاطر لدي؟',
  'template-picker.empty': 'لا توجد تصاميم متوفرة.',
  'template-picker.close': 'إغلاق',
  'template-picker.built-in': '(مدمج)',
  'template-picker.badge.default': 'الافتراضي',
  'template-picker.badge.current': 'الحالي',
  'template-picker.cancel': 'إلغاء',
  'form.modal.unsaved-changes.title': 'التغييرات غير المحفوظة',
  'form.modal.unsaved-changes.body1':
    'لديك تغييرات غير محفوظة في نموذج الصفقة.',
  'form.modal.unsaved-changes.body2': 'هل تريد بالتأكيد الإغلاق دون حفظ؟',
  'form.modal.unsaved-changes.continue': 'تابع التحرير',
  'form.modal.unsaved-changes.discard': 'تجاهل التغييرات',
  'template-builder.modal.unsaved-changes.title': 'التغييرات غير المحفوظة',
  'template-builder.modal.unsaved-changes.body1':
    'لديك تغييرات غير محفوظة في هذا التخطيط.',
  'template-builder.modal.unsaved-changes.body2':
    'هل أنت متأكد أنك تريد التبديل بدون حفظ؟',
  'template-builder.modal.unsaved-changes.continue': 'تابع التحرير',
  'template-builder.modal.unsaved-changes.discard': 'تجاهل التغييرات',
  'template-builder.modal.delete.title': 'حذف التخطيط',
  'template-builder.modal.delete.body': 'هل أنت متأكد أنك تريد حذف "{name}"؟',
  'template-builder.modal.delete.warning': 'لا يمكن التراجع عن هذا الفعل.',
  'template-builder.modal.delete.cancel': 'إلغاء',
  'template-builder.modal.delete.confirm': 'حذف',
  'tradelog.settings.modal.unsaved-changes.body1': 'لديك تغييرات غير محفوظة.',
  'tradelog.settings.modal.unsaved-changes.body2':
    'هل تريد بالتأكيد الإغلاق دون حفظ؟',
  'notice.trade-updated': 'حُدّث {type}: {path}',
  'notice.trade-created': 'أُنشئ {type}: {path}',
  'notice.new-trade-created': 'تم إنشاء صفقة جديدة: {instrument} {direction}',
  'notice.error.trade-update-failed': 'فشل في تحديث {type}.',
  'notice.error.trade-create-failed': 'فشل في إنشاء {type}.',
  'form.section.trade-details': 'تفاصيل الصفقة',
  'form.section.trading-costs': 'تكاليف التداول',
  'form.section.risk-management': 'إدارة المخاطر',
  'form.section.take-profits': 'أهداف جني الأرباح',
  'form.section.analysis-thesis': 'مبررات الصفقة',
  'form.section.custom-fields': 'الحقول المخصصة',
  'form.section.custom-fields-empty-title': 'لا توجد حقول متقدمة بعد.',
  'form.section.custom-fields-empty-desc':
    'سجّل ما لا تغطيه الحقول المدمجة، مثل الجلسة والإطار الزمني وتقييم نمط التداول. تُحفظ الحقول المخصصة مع كل صفقة ويمكن عرضها كأعمدة قابلة للفرز في سجل الصفقات.',
  'form.section.attachments': 'المرفقات',
  'form.tab.basic': 'أساسي',
  'form.tab.details': 'تفاصيل',
  'form.tab.advanced': 'متقدم',
  'form.import-shortcut.open': 'استيراد الصفقات',
  'form.manual-import-nudge.title.one':
    'عدد الصفقات التي أدخلتها يدويًا: {count}',
  'form.manual-import-nudge.title.few':
    'عدد الصفقات التي أدخلتها يدويًا: {count}',
  'form.manual-import-nudge.title.many':
    'عدد الصفقات التي أدخلتها يدويًا: {count}',
  'form.manual-import-nudge.title.other':
    'عدد الصفقات التي أدخلتها يدويًا: {count}',
  'form.manual-import-nudge.body':
    'استوردها من وسيطك أو من جدول بيانات بدلًا من ذلك. عاين صفقاتك مجانًا قبل أن تقرر.',
  'form.manual-import-nudge.cta': 'معاينة صفقاتي',
  'form.manual-import-nudge.dismiss': 'ليس الآن',
  'form.layout.customize': 'تخصيص النموذج',
  'form.layout.modal-title': 'تخصيص نموذج الصفقة',
  'form.layout.back-to-trade': 'العودة إلى الصفقة',
  'form.layout.save-layout': 'حفظ التخطيط',
  'form.layout.discard-changes.body':
    'هل تريد تجاهل التخصيص غير المحفوظ؟ سيتم الاحتفاظ بمسودة الصفقة.',
  'form.layout.input-mode': 'وضع الإدخال',
  'form.layout.input-mode-prices': 'الأسعار',
  'form.layout.input-mode-pnl-risk': 'الربح والخسارة + المخاطرة',
  'form.layout.input-mode-prices-desc':
    'أسعار الدخول والخروج؛ يحسب Journalit الربح والخسارة.',
  'form.layout.input-mode-pnl-risk-desc':
    'أدخل الربح والخسارة والمخاطرة مباشرة؛ يعرض Journalit مضاعف R.',
  'form.layout.asset-type-mode': 'نوع الأصل',
  'form.layout.asset-type-mode-show': 'السؤال في النموذج',
  'form.layout.asset-type-mode-fixed': 'ثابت',
  'form.layout.default-asset-type': 'نوع الأصل الافتراضي',
  'form.layout.active-fields': 'الكتل المرئية',
  'form.layout.available-fields': 'الكتل المخفية',
  'form.layout.active-fields-desc': 'اسحب لإعادة الترتيب.',
  'form.layout.available-fields-desc': 'أعد إضافة الكتل المخفية.',
  'form.layout.empty-active': 'لا توجد كتل اختيارية مرئية.',
  'form.layout.all-active': 'جميع الكتل الاختيارية مرئية.',
  'form.layout.add-field-aria': 'إظهار {field} في نموذج الصفقة',
  'form.layout.remove-field-aria': 'إخفاء {field} من نموذج الصفقة',
  'form.layout.saved': 'تم حفظ تخطيط نموذج الصفقة',
  'form.layout.item.trading-costs.commission': 'العمولة',
  'form.layout.item.import-shortcut': 'زر الاستيراد',
  'form.layout.item.import-shortcut-desc':
    'إظهار زر في تذييل النموذج يفتح استيراد الصفقات.',
  'form.layout.item.core-details': 'تفاصيل الصفقة الأساسية',
  'form.layout.item.core-details-desc':
    'تبقى حقول الحساب والأداة المالية والاتجاه والدخول والخروج في المقدمة.',
  'form.layout.item.asset-specific': 'حقول خاصة بنوع الأصل',
  'form.layout.item.pnl-preview': 'معاينة الربح والخسارة',
  'form.layout.item.trade-currency': 'عملة الصفقة / سعر الصرف',
  'form.layout.item.trade-currency-desc':
    'أدخل صفقة بعملة أخرى مع سعر صرف يدوي اختياري.',
  'form.layout.item.exchange-desc':
    'حقل سوق التنفيذ لصفقات الأسهم والعملات الرقمية.',
  'form.layout.item.direct-pnl-toggle-desc':
    'أدخل إجمالي الربح والخسارة لصفقة واحدة بدلًا من أسعار الخروج.',
  'form.layout.item.trade-status': 'حالة مفتوحة/مغلقة',
  'form.layout.item.trade-status-desc':
    'ضع علامة على صفقة مُدخلة بالنتيجة على أنها لا تزال مفتوحة. عند الإخفاء، تُحفظ الصفقات كمغلقة.',
  'form.layout.manual-fx-rate': 'تجاوز سعر الصرف',
  'form.layout.take-profit-unit': 'وحدة كمية الإغلاق عند جني الأرباح',
  'form.layout.take-profit-unit-percent': 'نسبة الإغلاق',
  'form.layout.take-profit-unit-size': 'الحجم',
  'form.layout.result-r': 'النتيجة بمضاعف R',
  'form.layout.mae-mfe-entry': 'إدخال MAE / MFE كـ',
  'form.layout.position-size-quantity': 'الكمية',
  'form.layout.position-size-home-widget':
    'تستخدمه أيضًا أداة حجم المركز في الصفحة الرئيسية.',
  'form.layout.trade-times': 'أوقات الصفقات',
  'form.layout.trade-times-minutes': 'HH:MM',
  'form.layout.trade-times-seconds': 'HH:MM:SS',
  'form.layout.entry-time': 'وقت الصفقة',
  'form.field.account': 'الحساب',
  'form.field.prop-challenge-phase': 'المرحلة: {name}',
  'form.field.prop-challenge-phase.none': 'لا توجد مرحلة في الوقت الحالي',
  'form.field.asset-type': 'نوع الأصل',
  'form.field.asset-type.stock': 'الأسهم',
  'form.field.asset-type.options': 'عقود الخيارات',
  'form.field.asset-type.futures': 'العقود الآجلة',
  'form.field.asset-type.forex': 'الفوركس',
  'form.field.asset-type.crypto': 'العملات الرقمية',
  'form.field.asset-type.cfd': 'CFD',
  'form.field.direction': 'الاتجاه',
  'form.field.direction.long': 'شراء',
  'form.field.direction.short': 'بيع',
  'form.field.commission': 'العمولة',
  'form.field.commission-type': 'النوع',
  'form.field.rebate': 'استرداد العمولة',
  'form.field.swap': 'السواب (رسوم التبييت)',
  'form.field.other-fees': 'رسوم أخرى',
  'form.field.stop-loss': 'وقف الخسارة',
  'form.field.take-profit': 'جني الأرباح',
  'form.field.take-profit-short': 'TP',
  'form.field.target-price': 'السعر المستهدف',
  'form.field.close-percent': 'نسبة الإغلاق',
  'form.field.close-size': 'حجم الإغلاق',
  'form.risk.unit': 'وحدة مبلغ المخاطرة',
  'form.risk.amount-percent': 'مبلغ المخاطرة (نسبة مئوية)',
  'form.risk.based-on': 'أساس المخاطرة',
  'form.risk.choose-account-balance': 'اختر رصيد حساب',
  'form.risk.choose-balance': 'اختر رصيدًا واحدًا لحساب المخاطرة.',
  'form.risk.select-account': 'اختر حسابًا لحساب المخاطرة.',
  'form.risk.loading-balances': 'جارٍ تحميل أرصدة الحسابات…',
  'form.risk.balance-unavailable':
    'لا يوجد رصيد موجب في هذا الحساب لحساب المخاطرة.',
  'form.risk.currency-mismatch': 'استخدم رصيد حساب بعملة الصفقة.',
  'form.risk.invalid-amount': 'أدخل نسبة تعطي مبلغ مخاطرة صالحًا.',
  'form.risk.one-risk-amount': 'مبلغ مخاطرة واحد للصفقة.',
  'form.risk.account-balance': 'رصيد الحساب: {balance}',
  'form.field.risk-amount': 'مبلغ المخاطرة',
  'form.field.profit-loss': 'الربح والخسارة',
  'form.field.total-pnl': 'ربح وخسارة الصفقة',
  'form.field.total-pnl-r': 'ربح وخسارة الصفقة (R)',
  'form.field.direct-pnl-r-placeholder': 'مثل 2 أو -1',
  'form.field.trade-status': 'الحالة',
  'form.field.trade-status.closed': 'مغلقة',
  'form.field.trade-status.open': 'مفتوحة',
  'form.field.mae-placeholder-r': 'أقصى تراجع بوحدة R',
  'form.field.mfe-placeholder-r': 'أقصى ربح بوحدة R',
  'form.r-entry.one-r': '1R يعادل {amount}',
  'form.r-entry.saved-without-risk':
    'محفوظ بقيمة {amount}. أضف مبلغ مخاطرة أو وقف خسارة لعرضه بوحدة R.',
  'form.r-entry.stop-unpriced':
    'أضف حجم العقد أو قيمة التيك حتى يتمكن وقف الخسارة من حساب 1R.',
  'form.r-entry.set-risk-amount': 'تعيين مبلغ المخاطرة',
  'form.r-entry.set-default-risk': 'تعيين المخاطرة الافتراضية',
  'form.r-entry.needs-risk':
    'أضف مبلغ مخاطرة أو وقف خسارة لإدخال القيم بوحدة R.',
  'trade.validation.r-entry-needs-risk':
    'أضف مبلغ مخاطرة أو وقف خسارة حتى يمكن حفظ قيمة R هذه.',
  'form.field.realized-pnl': 'الربح والخسارة المحققان',
  'form.field.floating-pnl': 'الربح والخسارة غير المحقّقان',
  'form.field.total-costs': 'التكاليف الإجمالية:',
  'form.field.setup': 'نمط تداول',
  'form.field.mistake': 'خطأ',
  'form.field.tags': 'الوسوم',
  'form.field.trade-thesis': 'مبررات الصفقة',
  'form.field.time': 'الوقت',
  'form.field.price': 'السعر',
  'form.field.entries': 'عمليات الدخول',
  'form.field.exits': 'عمليات الخروج',
  'form.field.dividends': 'توزيعات الأرباح',
  'form.field.dividend-amount': 'مبلغ توزيع الأرباح',
  'form.field.optional': '(اختياري)',
  'form.field.closed': 'مغلق',
  'form.field.incl-costs': '(شامل التكاليف)',
  'form.field.commission-type.fixed': 'ثابت',
  'form.field.commission-type.percentage': 'النسبة المئوية (٪)',
  'form.calculated': 'محسوب',
  'form.account-empty-state.title': 'أنشئ حسابك الأول',
  'form.account-empty-state.description':
    'تتتبع الحسابات رصيدك ليتمكّن Journalit من حساب العوائد والمخاطرة والتراجع. لا يتطلب إنشاء حساب سوى الاسم.',
  'form.account-empty-state.create-account': 'إنشاء حساب',
  'form.account-empty-state.submit-disabled': 'أنشئ حسابًا أولًا لحفظ هذه الصفقة.',
  'form.empty.take-profits': 'لا توجد أهداف لجني الربح بعد',
  'form.action.remove-take-profit': 'إزالة هدف جني الربح',
  'form.field.position-size': 'حجم المركز',
  'form.field.position-size.shares': 'أسهم',
  'form.field.position-size.contracts': 'العقود',
  'form.field.position-size.lots': 'لوت',
  'form.field.position-size.amount': 'المبلغ',
  'form.field.position-size.cfd-units': 'وحدات CFD',
  'form.field.instrument': 'الأداة المالية',
  'form.field.instrument.ticker': 'رمز التداول',
  'form.field.instrument.option-symbol': 'رمز عقد الخيار',
  'form.field.instrument.future-symbol': 'رمز العقد الآجل',
  'form.field.instrument.forex-pair': 'زوج الفوركس',
  'form.field.instrument.crypto-symbol': 'رمز العملة المشفرة',
  'form.field.instrument.cfd-symbol': 'رمز CFD',
  'form.field.exchange': 'البورصة',
  'form.field.expiration-date': 'تاريخ الانتهاء',
  'form.field.strike-price': 'سعر التنفيذ',
  'form.field.contract-size': 'حجم العقد',
  'form.field.option-type': 'نوع عقد الخيار',
  'form.field.option-type.call': 'خيار شراء',
  'form.field.option-type.put': 'خيار بيع',
  'form.field.dollars-per-point': 'قيمة الدولار لكل نقطة',
  'form.field.tick-size': 'حجم التيك',
  'form.field.tick-value': 'قيمة التيك',
  'form.field.lot-size': 'حجم اللوت',
  'form.field.custom-lot-size': 'حجم اللوت المخصص',
  'form.field.pip-value': 'قيمة النقطة',
  'form.field.leverage-ratio': 'نسبة الرافعة المالية',
  'form.field.trade-currency': 'عملة الصفقة',
  'form.field.fx-rate': 'سعر الصرف إلى {base}',
  'form.field.fx-rate-override': 'تجاوز سعر الصرف ({quote} → {base})',
  'form.forex.using-manual-rate': 'استخدام سعر صرف يدوي',
  'form.field.lot-size.standard': 'قياسي (100,000)',
  'form.field.lot-size.mini': 'مصغر (10,000)',
  'form.field.lot-size.micro': 'متناهي الصغر (1,000)',
  'form.field.lot-size.custom': 'مخصص',
  'form.field.image-url-placeholder': 'الصق رابط الوسائط أو مسار الملف...',
  'form.field.image-duplicate-error': 'أُضيفت هذه الصورة بالفعل.',
  'form.field.trade-image-alt': 'صورة الصفقة',
  'form.field.value-dollar': 'القيمة ($)',
  'form.field.dollar-amount-placeholder': 'المبلغ بالدولار',
  'form.field.direct-pnl-placeholder': 'أدخل مبلغ الربح أو الخسارة',
  'form.field.mae-placeholder-currency': 'أقصى تراجع في {currency}',
  'form.field.mfe-placeholder-currency': 'أقصى ربح في {currency}',
  'form.placeholder.select-accounts': 'اختر الحسابات',
  'form.placeholder.commission': '0.15',
  'form.placeholder.commission-alt': '5.50',
  'form.placeholder.rebate': 'استرداد/رصيد العمولة',
  'form.placeholder.swap': 'التمويل الليلي',
  'form.placeholder.other-fees': 'رسوم المنصة أو الرسوم التنظيمية',
  'form.placeholder.dividend-amount': 'المبلغ النقدي، موجب أو سالب',
  'form.placeholder.stop-loss': 'سعر الإيقاف',
  'form.layout.stop-loss-unit': 'وحدة كمية وقف الخسارة',
  'form.layout.stop-loss-unit-percent': 'نسبة من المركز',
  'form.layout.stop-loss-unit-size': 'الحجم',
  'form.field.stop-loss-short': 'SL',
  'form.field.stop-price': 'سعر الإيقاف',
  'form.field.stop-loss-percent': 'نسبة من المركز',
  'form.field.stop-loss-size': 'الحجم',
  'form.action.remove-stop-loss': 'إزالة وقف الخسارة',
  'form.stop-loss.coverage': 'تغطي أوامر الإيقاف {percent} من المركز.',
  'form.stop-loss.coverage-partial':
    'تُستخدم قيمة مبلغ المخاطرة إلى أن يكون لكل وحدة أمر إيقاف.',
  'form.placeholder.stop-loss-rest': 'الباقي',
  'form.empty.stop-losses': 'لا توجد أوامر وقف خسارة بعد',
  'tradelog.tooltip.stop-losses': 'أوامر وقف الخسارة',
  'form.placeholder.stop-loss-size-amount': '{size} وحدة',
  'trade.validation.stop-loss-price-required': 'سعر وقف الخسارة مطلوب.',
  'trade.validation.stop-loss-close-percent-number':
    'يجب أن تكون نسبة وقف الخسارة رقمًا صالحًا.',
  'trade.validation.stop-loss-close-percent-range':
    'يجب أن تكون نسبة وقف الخسارة بين 1 و100.',
  'trade.validation.stop-loss-size-number':
    'يجب أن يكون حجم وقف الخسارة رقمًا صالحًا.',
  'trade.validation.stop-loss-size-positive':
    'يجب أن يكون حجم وقف الخسارة أكبر من 0.',
  'trade.validation.stop-loss-single-blank-amount':
    'يمكن ترك كمية وقف خسارة واحد فقط فارغة.',
  'trade.validation.stop-loss-total-over-position':
    'أوامر وقف الخسارة تغطي أكثر من المركز.',
  'trade.details.stop-loss-count': 'أوامر الإيقاف: {count}',
  'form.placeholder.target-price': 'السعر المستهدف',
  'form.placeholder.close-percent': '50%',
  'form.placeholder.close-size': '0.5',
  'form.placeholder.risk-amount': 'المخاطرة المخططة بالقيمة النقدية',
  'form.placeholder.fx-rate':
    '1 {currency} = ? {base} (إذا تُرك فارغًا يُستخدم السعر اليومي)',
  'form.placeholder.custom-tag': 'اكتب وسمًا مخصصًا واضغط Enter',
  'form.placeholder.thesis': 'اكتب مبررات الصفقة...',
  'form.placeholder.exchange-stock': 'مثل بورصة نيويورك، ناسداك',
  'form.placeholder.exchange-crypto': 'مثل: Binance أو Coinbase',
  'form.placeholder.futures-point-value': 'مثال: 50 لعقد ES1',
  'form.placeholder.leverage': 'مثلًا: 100 للرافعة 1:100',
  'form.entry-exit.add-entry': '+ إضافة دخول',
  'form.entry-exit.backtest-day': 'بتاريخ {date}، يوم آخر صفقة اختبار رجعي لك.',
  'form.entry-exit.use-today': 'استخدم اليوم',
  'form.entry-exit.add-exit': '+ إضافة عملية خروج',
  'form.entry-exit.remove-entry': 'إزالة عملية الدخول',
  'form.entry-exit.remove-exit': 'إزالة عملية الخروج',
  'form.dividends.add-dividend': '+ إضافة توزيع أرباح',
  'form.dividends.remove-dividend': 'إزالة توزيع الأرباح',
  'form.dividends.total-dividends': 'إجمالي توزيعات الأرباح:',
  'form.entry-exit.total-entry-size': 'إجمالي حجم الدخول:',
  'form.entry-exit.remaining-position': 'المركز المتبقي:',
  'form.entry-exit.open': '(مفتوح)',
  'form.entry-exit.closed': '(مغلقة)',
  'form.entry-exit.direct-pnl':
    'أدخل الربح والخسارة للصفقة مباشرةً بدلًا من الأسعار',
  'form.ideal-exit.title': 'عمليات الخروج المثالية',
  'form.ideal-exit.price': 'السعر المثالي',
  'form.ideal-exit.size': 'الحجم',
  'form.ideal-exit.remove': 'إزالة عملية الخروج المثالية',
  'form.ideal-exit.copy-actual': 'نسخ عمليات الخروج الفعلية',
  'form.ideal-exit.tooltip':
    'سجّل خطة الخروج التي تمنيت تنفيذها بعد مراجعة الصفقة. يدعم الخروج الجزئي على مراحل لتقييم نسبة الربح المقتنص.',
  'form.ideal-exit.empty': 'لا توجد عمليات خروج مثالية بعد',
  'form.unrealized.title': 'لقطة مركز مفتوح',
  'form.unrealized.tooltip':
    'سجّل سعر السوق الحالي لمركزك المفتوح لتتبع الربح والخسارة غير المحقّقين. تُمسح اللقطة تلقائيًا عند إغلاق الصفقة.',
  'form.unrealized.price': 'سعر اللقطة',
  'form.unrealized.time': 'وقت اللقطة',
  'form.unrealized.preview': 'الربح والخسارة غير المحقّقان',
  'form.unrealized.captured': 'التُقطت في {time}',
  'form.layout.item.unrealized-snapshot-desc':
    'تتبّع الربح والخسارة غير المحققين للمراكز المفتوحة.',
  'trade.validation.unrealized-snapshot-price-non-negative':
    'يجب أن يكون سعر اللقطة صفرا أو أكثر',
  'trade.validation.unrealized-snapshot-open-position-required':
    'يجب أن يقع وقت اللقطة خلال فترة يكون فيها المركز مفتوحًا.',
  'form.trade-type.title': 'نوع الصفقة',
  'form.trade-type.subtitle': 'اختر نوع الصفقة التي تريد إنشاءها',
  'form.trade-type.regular': 'صفقة عادية',
  'form.trade-type.regular-desc': 'صفقة عادية تتضمن جميع بيانات الدخول والخروج',
  'form.trade-type.missed': 'الصفقة الفائتة',
  'form.trade-type.missed-desc':
    'فرصة تداول فاتتك؛ حقلا الربح والخسارة والحساب اختياريان',
  'form.trade-type.backtest': 'صفقة الاختبار التاريخي',
  'form.trade-type.backtest-desc': 'سيناريو اختبار تاريخي لأغراض التحليل',
  'form.trade-type.missed-reason': 'لماذا فاتتك هذه الصفقة؟',
  'form.trade-type.missed-reason-placeholder':
    'صف لماذا فاتتك فرصة الصفقة هذه...',
  'form.trade-type.exit-reason': 'كيف كانت الصفقة ستُغلق؟',
  'form.trade-type.exit-reason-placeholder': 'صف كيف كانت هذه الصفقة ستتطور...',
  'button.save': 'حفظ',
  'button.cancel': 'إلغاء',
  'button.close': 'إغلاق',
  'button.done': 'تم',
  'button.edit': 'تعديل',
  'button.delete': 'حذف',
  'button.update': 'تحديث',
  'button.open': 'فتح',
  'button.add': 'إضافة',
  'button.create': 'إنشاء',
  'button.reset': 'إعادة التعيين',
  'button.reset-to-defaults': 'إعادة التعيين إلى الإعدادات الافتراضية',
  'button.confirm': 'تأكيد',
  'button.back': 'العودة',
  'button.add-trade': 'إضافة صفقة',
  'button.update-trade': 'تحديث الصفقة',
  'button.save-changes': 'حفظ التغييرات',
  'button.delete-all': 'حذف الكل',
  'button.clear-all': 'مسح الكل',
  'button.cancel-reset': 'إلغاء إعادة التعيين',
  'button.proceed-anyway': 'تابع على أي حال',
  'button.mark-reviewed': 'وضع علامة «تمت المراجعة»',
  'button.maybe-later': 'ربما لاحقًا',
  'button.upgrade-now': 'الترقية الآن',
  'button.learn-more': 'تعرف على المزيد',
  'button.upload-image': 'رفع الوسائط',
  'button.discord': 'ديسكورد',
  'form.error.image-upload-unavailable': 'رفع الصور غير متاح',
  'trade.header.unknown-instrument': 'أداة مالية غير معروفة',
  'validation.edit': 'تعديل',
  'validation.fix-errors': 'يرجى تصحيح الأخطاء التالية:',
  'validation.setup-resolution-failed':
    'لم أتمكن من تجهيز أنماط التداول المحددة. تحقق منها وحاول مرة أخرى.',
  'validation.basic-tab-errors.one': 'عدد الأخطاء في التبويب الأساسي: {count}',
  'validation.basic-tab-errors.few': 'عدد الأخطاء في التبويب الأساسي: {count}',
  'validation.basic-tab-errors.many': 'عدد الأخطاء في التبويب الأساسي: {count}',
  'validation.basic-tab-errors.other': 'عدد الأخطاء في التبويب الأساسي: {count}',
  'validation.details-tab-errors.one': 'عدد الأخطاء في تبويب التفاصيل: {count}',
  'validation.details-tab-errors.few': 'عدد الأخطاء في تبويب التفاصيل: {count}',
  'validation.details-tab-errors.many': 'عدد الأخطاء في تبويب التفاصيل: {count}',
  'validation.details-tab-errors.other':
    'عدد الأخطاء في تبويب التفاصيل: {count}',
  'validation.advanced-tab-errors.one':
    'عدد الأخطاء في التبويب المتقدم: {count}',
  'validation.advanced-tab-errors.few':
    'عدد الأخطاء في التبويب المتقدم: {count}',
  'validation.advanced-tab-errors.many':
    'عدد الأخطاء في التبويب المتقدم: {count}',
  'validation.advanced-tab-errors.other':
    'عدد الأخطاء في التبويب المتقدم: {count}',
  'validation.complete-required': 'يرجى إكمال جميع الحقول المطلوبة',
  'validation.missed-trade-requires-exit':
    'يجب أن تحتوي الصفقات الفائتة على بيانات خروج بأسعار غير صفرية. تمثل فرصا قد مرت بالفعل، لذا يجب أن تحدد ما كان سيكون عليه سعر الخروج.',
  'trade.validation.entry-required': 'مطلوبة عملية دخول واحدة على الأقل.',
  'trade.validation.entry-time-required': 'وقت الدخول مطلوب.',
  'trade.validation.entry-price-required': 'سعر الدخول مطلوب.',
  'trade.validation.entry-size-positive': 'يجب أن يكون حجم الدخول أكبر من صفر.',
  'trade.validation.exit-required-closed':
    'تتطلب الصفقة المغلقة عملية خروج واحدة على الأقل.',
  'trade.validation.exit-time-required': 'وقت الخروج مطلوب.',
  'trade.validation.exit-price-required': 'مطلوب سعر الخروج.',
  'trade.validation.exit-size-positive': 'يجب أن يكون حجم الخروج أكبر من صفر.',
  'trade.validation.exit-size-exceeds-entry':
    'لا يمكن أن يتجاوز إجمالي حجم الخروج إجمالي حجم الدخول.',
  'trade.validation.exit-before-entry':
    'لا يمكن أن تحدث عمليات الخروج قبل عملية الدخول الأولى.',
  'trade.validation.dividend-time-required': 'وقت توزيع الأرباح مطلوب.',
  'trade.validation.dividend-amount-nonzero':
    'يجب أن يكون مبلغ توزيع الأرباح غير صفري.',
  'trade.validation.direct-pnl-required': 'يرجى إدخال قيمة الربح/الخسارة.',
  'trade.validation.entry-time-select': 'يرجى اختيار وقت الدخول.',
  'trade.validation.direction-required': 'يرجى اختيار الاتجاه.',
  'trade.validation.asset-type-required': 'يرجى اختيار نوع الأصل.',
  'trade.validation.ticker-required': 'يرجى اختيار رمز تداول.',
  'trade.validation.ticker-invalid':
    'أدخل رمز تداول صالحًا (حروف وأرقام ونقاط فقط).',
  'trade.validation.account-required': 'يرجى اختيار حساب واحد على الأقل.',
  'trade.validation.exit-time-select': 'يرجى اختيار وقت الخروج.',
  'trade.validation.entry-price-invalid': 'يرجى إدخال سعر دخول صالح.',
  'trade.validation.exit-price-invalid': 'يرجى إدخال سعر خروج صالح.',
  'trade.validation.position-size-invalid': 'يرجى إدخال حجم مركز صالح.',
  'trade.validation.exit-time-after-entry':
    'يجب أن يكون وقت الخروج بعد وقت الدخول.',
  'trade.validation.expiration-date-required':
    'يرجى اختيار تاريخ انتهاء صلاحية.',
  'trade.validation.strike-price-required': 'يرجى إدخال سعر التنفيذ.',
  'trade.validation.option-type-required':
    'يرجى اختيار نوع عقد الخيار (خيار شراء أو خيار بيع).',
  'trade.validation.contract-size-positive':
    'يجب أن يكون حجم العقد أكبر من الصفر.',
  'trade.validation.dollars-per-point-min':
    'يرجى إدخال الدولارات لكل نقطة (الحد الأدنى 0.01).',
  'trade.validation.lot-size-nonnegative':
    'يجب أن يكون حجم اللوت أكبر من الصفر.',
  'trade.validation.leverage-positive':
    'يجب أن تكون نسبة الرافعة المالية أكبر من الصفر.',
  'trade.validation.commission-type-invalid':
    'يجب أن يكون نوع العمولة إما "ثابتا" أو "نسبة مئوية".',
  'trade.validation.commission-number': 'يجب أن تكون العمولة رقما.',
  'trade.validation.commission-percentage-range':
    'يجب أن تكون نسبة العمولة بين 0 و100.',
  'trade.validation.rebate-options-only':
    'يسمح باسترداد العمولة لصفقات الخيارات فقط.',
  'trade.validation.rebate-number': 'يجب أن يكون مبلغ استرداد العمولة رقمًا.',
  'trade.validation.rebate-positive': 'يجب أن يكون استرداد العمولة قيمة موجبة.',
  'trade.validation.swap-invalid': 'مبلغ المبادلة غير صالح.',
  'trade.validation.fees-number': 'يجب أن تكون الرسوم رقما.',
  'trade.validation.risk-number': 'يجب أن يكون مبلغ المخاطرة رقمًا.',
  'trade.validation.risk-valid-number': 'يجب أن يكون مبلغ المخاطرة رقمًا صالحًا.',
  'trade.validation.risk-positive': 'يجب أن يكون مقدار المخاطرة أكبر من الصفر.',
  'trade.validation.fx-rate-number': 'يجب أن يكون سعر الصرف رقما صالحا.',
  'trade.validation.fx-rate-positive': 'يجب أن يكون سعر الصرف أكبر من الصفر.',
  'trade.validation.stop-loss-number': 'يجب أن يكون وقف الخسارة رقما.',
  'trade.validation.stop-loss-valid-number':
    'يجب أن يكون وقف الخسارة رقما صالحا.',
  'trade.validation.take-profit-price-required': 'سعر جني الربح مطلوب.',
  'trade.validation.take-profit-price-number':
    'يجب أن يكون سعر جني الأرباح رقما.',
  'trade.validation.take-profit-price-valid-number':
    'يجب أن يكون سعر جني الربح رقما صالحا.',
  'trade.validation.take-profit-close-percent-number':
    'يجب أن تكون نسبة الإغلاق عند جني الربح رقمًا.',
  'trade.validation.take-profit-close-percent-valid-number':
    'يجب أن تكون نسبة الإغلاق عند جني الربح رقمًا صالحًا.',
  'trade.validation.take-profit-close-percent-range':
    'يجب أن تتراوح نسبة الإغلاق عند جني الربح بين 1 و100.',
  'trade.validation.take-profit-total-close-percent-range':
    'لا يمكن أن يتجاوز مجموع نسب الإغلاق عند جني الربح 100.',
  'trade.validation.take-profit-size-number':
    'يجب أن يكون حجم الإغلاق عند جني الربح رقمًا صالحًا.',
  'trade.validation.take-profit-size-positive':
    'يجب أن يكون حجم الإغلاق عند جني الربح أكبر من الصفر.',
  'trade.validation.take-profit-total-size-range':
    'لا يمكن أن يتجاوز مجموع أحجام الإغلاق عند جني الربح حجم المركز.',
  'validation.custom-field.key-empty': 'لا يمكن أن يكون مفتاح الحقل فارغا',
  'validation.custom-field.key-conflict':
    'يتعارض اسم هذا الحقل مع حقول الصفقات المدمجة',
  'validation.custom-field.key-format':
    'يجب أن يبدأ مفتاح الحقل بحرف ويحتوي فقط على الحروف والأرقام والخطوط السفلية',
  'validation.custom-field.required': '{label} مطلوب',
  'validation.custom-field.text': 'يجب أن تكون قيمة {label} نصًا',
  'validation.custom-field.min-length':
    'يجب ألا يقل عدد أحرف {label} عن {minLength}',
  'validation.custom-field.max-length':
    'يجب ألا يزيد عدد أحرف {label} عن {maxLength}',
  'validation.custom-field.pattern-invalid': 'تنسيق {label} غير صالح',
  'validation.custom-field.pattern-invalid-pattern':
    'يحتوي {label} على نمط تحقق غير صالح',
  'validation.custom-field.number': 'يجب أن يكون {label} رقما',
  'validation.custom-field.min': 'يجب ألا تقل قيمة {label} عن {min}',
  'validation.custom-field.max': 'يجب ألا تزيد قيمة {label} عن {max}',
  'validation.custom-field.selection': 'يجب أن يكون {label} اختيارا صالحا',
  'validation.custom-field.option': 'يجب أن تكون قيمة {label} خيارًا صالحًا',
  'validation.custom-field.array': 'يجب أن يكون {label} قائمة من الاختيارات',
  'validation.custom-field.invalid-option':
    '{label} يحتوي على خيار غير صالح: {item}',
  'validation.custom-field.date': 'يجب أن يكون {label} تاريخا صالحا',
  'validation.custom-field.time': 'يجب أن يكون {label} وقتًا صالحًا',
  'validation.custom-field.time-format':
    'يجب أن يتبع {label} تنسيق وقت صالحًا (HH:MM أو HH:MM:SS أو تنسيق 12 ساعة مع AM/PM)',
  'validation.custom-field.time-values':
    'يحتوي {label} على قيم زمنية غير صالحة',
  'notice.login-success': 'سجلت الدخول بنجاح!',
  'notice.pro-access-ready': 'أصبح اشتراك PRO جاهزًا.',
  'notice.logout-success': 'تم تسجيل الخروج بنجاح',
  'notice.ftp-created': 'تم إنشاء بيانات اعتماد FTP بنجاح',
  'notice.ftp-reset':
    'تمت إعادة تعيين كلمة مرور FTP بنجاح! احفظ كلمة المرور الجديدة.',
  'notice.ftp-password-rotated':
    'تم إنشاء بيانات اعتماد FTP جديدة لهذا الجهاز. يجب تحديث مزامنة FTP المهيأة على أجهزة أخرى (مثل MetaTrader EA الخاص بك) بكلمة المرور الجديدة.',
  'notice.ftp-reused':
    'حُمّلت بيانات اعتماد FTP الموجودة من هذا الجهاز. إذا لم تعد تعمل، استخدم «إعادة تعيين كلمة المرور».',
  'notice.template-saved': 'حُفظ التخطيط',
  'notice.template-created': 'أُنشئ التخطيط',
  'notice.template-duplicated': 'كُرر التخطيط',
  'notice.template-applied': 'طُبّق التخطيط: {name}',
  'notice.template-deleted': 'حُذف التخطيط',
  'notice.default-template-updated': 'تم تحديث التخطيط الافتراضي',
  'notice.tradelog-saved': 'تم حفظ إعدادات سجل الصفقات بنجاح',
  'notice.settings-exported': 'تم تصدير الإعدادات إلى {filename}',
  'notice.settings-imported':
    'تم استيراد الإعدادات بنجاح من v{version}. أعد تشغيل Obsidian لتطبيق جميع التغييرات.',
  'notice.template-switched': 'تم التحويل إلى: {name}',
  'notice.auto-sync-toggled': '{status} المزامنة التلقائية',
  'notice.auto-sync-enabled': 'مفعّلة',
  'notice.auto-sync-disabled': 'معطّل',
  'notice.reset-items': 'إعادة ضبط العناصر إلى الإعدادات الافتراضية',
  'notice.custom-fields-imported': 'تم استيراد حقول {count} المخصصة بنجاح',
  'notice.csv-template-deleted': 'حُذف القالب «{name}»',
  'notice.csv-template-delete-failed': 'تعذّر حذف القالب.',
  'notice.csv-template-imported': 'استُورد القالب «{name}» بنجاح',
  'notice.csv-missing-fields': 'اربط جميع الحقول المطلوبة قبل إنشاء المعاينة.',
  'notice.setups-added': 'أُضيفت أنماط تداول إلى {count} صفقة',
  'notice.tags-added': 'أُضيفت وسوم إلى {count} صفقة',
  'notice.mistakes-added': 'أُضيفت أخطاء إلى {count} صفقة',
  'notice.trades-duplicated.one': 'عدد الصفقات التي نُسخت: {count}',
  'notice.trades-duplicated.few': 'عدد الصفقات التي نُسخت: {count}',
  'notice.trades-duplicated.many': 'عدد الصفقات التي نُسخت: {count}',
  'notice.trades-duplicated.other': 'عدد الصفقات التي نُسخت: {count}',
  'notice.trades-deleted.one': 'عدد الصفقات التي حُذفت: {count}',
  'notice.trades-deleted.few': 'عدد الصفقات التي حُذفت: {count}',
  'notice.trades-deleted.many': 'عدد الصفقات التي حُذفت: {count}',
  'notice.trades-deleted.other': 'عدد الصفقات التي حُذفت: {count}',
  'notice.mark-reviewed.one':
    'عدد الصفقات التي وُضعت عليها علامة المراجعة: {count}',
  'notice.mark-reviewed.few':
    'عدد الصفقات التي وُضعت عليها علامة المراجعة: {count}',
  'notice.mark-reviewed.many':
    'عدد الصفقات التي وُضعت عليها علامة المراجعة: {count}',
  'notice.mark-reviewed.other':
    'عدد الصفقات التي وُضعت عليها علامة المراجعة: {count}',
  'notice.error.open-journalit':
    'فشل فتح Journalit. يرجى محاولة إعادة تحميل Obsidian.',
  'notice.error.open-drc': 'فشل في فتح DRC.',
  'notice.error.open-trade-log': 'فشل فتح سجل الصفقات.',
  'notice.error.open-csv-import': 'فشل في فتح استيراد الصفقات.',
  'notice.error.open-account-dashboard': 'فشل في فتح الحسابات.',
  'notice.error.open-trade-form-edit': 'فشل فتح نموذج التداول في وضع التعديل.',
  'notice.error.open-weekly-review': 'فشل في فتح المراجعة الأسبوعية.',
  'notice.error.open-monthly-review': 'فشل في فتح المراجعة الشهرية.',
  'notice.error.open-quarterly-review': 'فشل في فتح المراجعة ربع السنوية.',
  'notice.error.open-yearly-review': 'فشل في فتح المراجعة السنوية.',
  'notice.error.open-onboarding': 'فشل فتح تدفق الانضمام.',
  'notice.error.open-layout-builder': 'تعذّر فتح منشئ التخطيط.',
  'notice.error.switch-template': 'فشل في تغيير التخطيط.',
  'notice.error.no-template-support': 'هذا النوع من الملاحظات لا يدعم التخطيطات.',
  'notice.error.no-templates': 'لا توجد تخطيطات متاحة لنوع الملاحظة هذا.',
  'notice.error.asset-type-required': 'نوع الأصل مطلوب عند إضافة أداة',
  'notice.error.column-required': 'يجب إبقاء عمود واحد ظاهرًا على الأقل',
  'notice.error.save-settings': 'خطأ أثناء حفظ الإعدادات.',
  'notice.error.sign-in-vault': 'يرجى تسجيل الدخول لتسجيل مخزنك.',
  'notice.error.sign-in-sync': 'يرجى تسجيل الدخول لاستخدام المزامنة التلقائية.',
  'notice.error.restore-auth':
    'تعذّرت استعادة المصادقة. سجّل الدخول مجددًا من الإعدادات ← المصادقة.',
  'notice.error.export-settings': 'فشل في تصدير الإعدادات.',
  'notice.error.import-settings': 'فشل في استيراد الإعدادات.',
  'notice.error.reset-settings': 'فشل في إعادة ضبط الإعدادات.',
  'notice.error.cannot-change-folder-during-sync':
    'لا يمكن تغيير مسار المجلد أثناء تنفيذ المزامنة. يرجى الانتظار حتى تكتمل المزامنة.',
  'notice.error.file-not-found': 'لم يُعثر على الملف: {path}',
  'notice.error.mark-reviewed': 'خطأ أثناء وضع علامة المراجعة على الصفقات.',
  'notice.error.add-setups': 'خطأ في إضافة أنماط التداول.',
  'notice.error.add-tags': 'خطأ في إضافة الوسوم.',
  'notice.error.add-mistakes': 'خطأ في إضافة الأخطاء.',
  'notice.error.delete-trades': 'خطأ في حذف الصفقات.',
  'notice.error.duplicate-trades': 'خطأ في تكرار الصفقات.',
  'notice.error.cannot-delete-builtin': 'لا يمكن حذف التخطيطات المدمجة',
  'notice.error.duplicate-to-customize': 'كرّر هذا التخطيط لتخصيصه',
  'notice.error.sign-out': 'فشل تسجيل الخروج.',
  'notice.error.open-upgrade-modal':
    'طُلبت ميزة مدفوعة، لكن تعذّر تحميل نافذة الترقية.',
  'notice.plugin-updated': 'تم تحديث Journalit إلى الإصدار v{version}!',
  'notice.info.settings-recovered':
    'استُعيدت الإعدادات من نسخة احتياطية. قد تُفقد بعض التغييرات الحديثة.',
  'notice.info.cannot-remove-locked': 'لا يمكن إزالة الأدوات المقفلة',
  'notice.sync-mapping.updating':
    'جار تحديث ربط مزامنة الصفقات بمسار المجلد الجديد...',
  'notice.sync-mapping.updated': 'تم تحديث ربط مزامنة الصفقات بنجاح',
  'notice.error.sync-mapping-update-failed':
    'تعذّر تحديث ربط مزامنة الصفقات. أعد تشغيل الإضافة.',
  'tradelog.title': 'سجل الصفقات',
  'tradelog.root.all-trades': 'جميع الصفقات',
  'tradelog.view.selector.label': 'العرض',
  'trade-form.guide.customization-page.title': 'خصص النموذج ليناسب سير عملك',
  'trade-form.guide.customization-page.description':
    'يمكنك هنا إظهار الكتل الاختيارية أو إخفاءها أو إعادة ترتيبها. أبقِ النموذج مقتصرًا على الحقول التي تستخدمها فعلًا.',
  'trade-form.guide.finish.title': 'هذه هي ميزة التخصيص',
  'trade-form.guide.finish.description':
    'يمكنك العودة إلى هذا الزر متى احتاج نموذج الصفقة إلى التوافق مع أسلوب مختلف لتوثيق التداول.',
  'tradelog.guide.empty.intro.title': 'مرحبًا بك في سجل الصفقات',
  'tradelog.guide.empty.intro.description':
    'ستصبح هذه الصفحة المكان الرئيسي لتصفح الصفقات وفرزها ومراجعتها. وبعد إضافة صفقات، سيظهر لك الدليل الكامل لسجل الصفقات.',
  'tradelog.guide.empty.state.title': 'لا توجد بيانات تداول متاحة',
  'tradelog.guide.empty.state.description':
    'استورد صفقاتك السابقة لاستكشاف أدائك، أو سجّل صفقة جديدة يدويًا.',
  'tradelog.guide.intro.title': 'هذا سجل صفقاتك',
  'tradelog.guide.intro.description':
    'استخدم هذه الصفحة لمراجعة الصفقات واحدة تلو الأخرى، وفرزها، وتصفيتها، وإجراء تغييرات على العديد من الصفقات في نفس الوقت.',
  'tradelog.guide.view-selector.title': 'اختر كيف تريد مراجعة تاريخك',
  'tradelog.guide.view-selector.description':
    'استخدم هذه القائمة للتبديل بين جدول الصفقات الكامل والعروض المجمعة زمنيًا حسب الشهر أو الأسبوع أو اليوم. «الصفقات» هو العرض الافتراضي، بينما تفيد العروض المجمعة عند المراجعة حسب الفترة.',
  'tradelog.guide.filters.title': 'استخدم المرشحات لتضييق نتائج سجل الصفقات',
  'tradelog.guide.filters.description':
    'افتح المرشحات عندما تريد مراجعة حسابات أو أنماط تداول أو وسوم أو أنواع صفقات أو حالات أو تواريخ محددة فقط. يمكنك أيضاً استبعاد أي قيمة لإخراج تلك الصفقات.',
  'tradelog.guide.sorting.title': 'انقر رؤوس الأعمدة لفرز الجدول',
  'tradelog.guide.sorting.description':
    'في عرض الصفقات، انقر رأس عمود قابلًا للترتيب لإعادة ترتيب الجدول. على سبيل المثال، انقر «صافي الربح والخسارة» للترتيب حسب أكبر ربح أو خسارة.',
  'tradelog.guide.gallery-mode.title': 'هناك أيضا معرض صور',
  'tradelog.guide.gallery-mode.description':
    'بدّل العرض هنا لتصفح صور صفقاتك في معرض. سيظهر لك دليل قصير عند فتح المعرض للمرة الأولى.',
  'tradelog.guide.open-trades.title': 'انقر على صفقة لفتح ملاحظتها',
  'tradelog.guide.open-trades.description':
    'في الوضع العادي، يؤدي النقر على الصفقة إلى فتحها. وفي وضع التحديد المتعدد، يؤدي إلى تحديدها بدلًا من ذلك. بدّل بين السلوكين حسب الإجراء المطلوب.',
  'dashboard.guide.empty.intro.title': 'مرحبًا بك في لوحة المعلومات',
  'dashboard.guide.empty.intro.description':
    'تصبح لوحة المعلومات مفيدة بمجرد توفر سجل تداول يستطيع Journalit تحليله.',
  'dashboard.guide.empty.state.title': 'استورد سجل تداولك',
  'dashboard.guide.empty.state.description':
    'استورد صفقاتك السابقة لتبدأ ببيانات أداء مفيدة، أو أضف صفقة يدويًا إذا كنت تسجل صفقاتك الأولى.',
  'dashboard.guide.main.intro.title': 'هذه لوحة معلوماتك',
  'dashboard.guide.main.intro.description':
    'استخدم هذه الصفحة لتتبّع أدائك ومراجعة إحصاءاتك وجمع أهم مخططاتك في مكان واحد.',
  'dashboard.guide.main.filters.title':
    'تؤثر المرشحات في لوحة المعلومات بأكملها',
  'dashboard.guide.main.filters.description':
    'استخدم المرشحات لتحديث جميع الإحصاءات والمخططات في الصفحة وفق نطاق تاريخ أو حساب أو نمط تداول أو وسم أو نوع صفقة مختلف. يمكنك أيضاً استبعاد أي قيمة لإخراج تلك الصفقات.',
  'dashboard.guide.main.edit-layout.title': 'فعّل وضع التحرير لتخصيص هذه الصفحة',
  'dashboard.guide.main.edit-layout.description':
    'انقر «تعديل التخطيط» للسماح بنقل أدوات لوحة المعلومات وتغيير أحجامها وإزالتها وإضافة أدوات جديدة.',
  'dashboard.guide.main.open-widget-selector.title': 'افتح إضافة أداة',
  'dashboard.guide.main.open-widget-selector.description':
    'انقر على «إضافة أداة» لإضافة مزيد من المخططات واستعادة الأدوات التي أزلتها سابقًا.',
  'dashboard.guide.main.widget-picker.title': 'اختر ما تريد عرضه',
  'dashboard.guide.main.widget-picker.description':
    'يتيح هذا الدرج معاينة كل مخطط ومقياس. انقر على عنصر لإضافته؛ وتظهر العناصر الموجودة بالفعل في لوحة المعلومات ضمن «قيد الاستخدام».',
  'dashboard.guide.main.metrics.title': 'هذه البطاقات الرئيسية هي ملخصك السريع',
  'dashboard.guide.main.metrics.description':
    'يعرض الصف العلوي لمحة سريعة عن الربح ونسبة الصفقات الرابحة وإجمالي الصفقات. في وضع التحرير، يمكنك تغيير البطاقات الظاهرة وإعادة ترتيبها.',
  'dashboard.guide.main.bottom.title': 'هنا يمكنك نقل العناصر وتغيير أحجامها',
  'dashboard.guide.main.bottom.description':
    'أثناء تفعيل تعديل التخطيط، اسحب الأداة لنقلها. ولتغيير حجمها، اسحب زاويتها السفلية اليمنى. كثير من المستخدمين لا يلاحظون إمكانية تغيير الحجم أولًا.',
  'dashboard.guide.main.save-layout.title': 'احفظ التخطيط عند الانتهاء',
  'dashboard.guide.main.save-layout.description':
    'عند الانتهاء من التخصيص، انقر «حفظ التخطيط» للاحتفاظ بتغييراتك. يمكنك العودة إلى تعديل هذه الصفحة في أي وقت.',
  'home.guide.intro.title': 'مرحبًا بك في صفحتك الرئيسية',
  'home.guide.intro.description':
    'هذه صفحتك الرئيسية. تعرض إحصاءات تداولك والإجراءات السريعة والاختصارات المؤدية إلى بقية Journalit.',
  'home.guide.filters.title': 'تغيّر هذه الأزرار البيانات التي تعرضها أدواتك',
  'home.guide.filters.description':
    'صفِّ حسب الفترة أو نوع الصفقة أو الحساب. اختر الأسبوع أو حدّد تاريخَي من/إلى شاملين باستخدام النطاق المخصص. تتبع الأدوات المرتبطة بالفترة اختيارك؛ وتبقى الأدوات المباشرة مباشرة.',
  'home.guide.customize.title': 'فعّل وضع التحرير لتخصيص الصفحة الرئيسية',
  'home.guide.customize.description':
    'انقر هذا الزر لبدء التخصيص. يتيح وضع التحرير نقل الأدوات وتغيير أحجامها وإزالتها وإضافة أدوات جديدة.',
  'home.guide.quick-links-position.title':
    'نقل الروابط السريعة فوق الأدوات أو تحتها',
  'home.guide.quick-links-position.description':
    'استخدم هذا الزر لاختيار موضع صف الروابط السريعة أعلى منطقة الأدوات الرئيسية أو أسفلها.',
  'home.guide.quick-links.title': 'الروابط السريعة لاختصار الوصول',
  'home.guide.quick-links.description':
    'توفر الروابط السريعة اختصارات بنقرة واحدة للإجراءات والصفحات الشائعة. وفي وضع التحرير، يمكنك إخفاء الروابط التي لا تريد ظهورها هنا.',
  'home.guide.move-and-resize.title': 'نقل الأدوات وتغيير أحجامها',
  'home.guide.widget-picker.title': 'أضف الأدوات هنا',
  'home.guide.widget-picker.description':
    'عاين الأدوات وأضفها، أو استعد الروابط السريعة المخفية، أو أضف اختصارات للحسابات وأنماط التداول. كل ما هو موجود بالفعل في الصفحة الرئيسية يظهر ضمن «قيد الاستخدام»، حيث يمكنك إزالته.',
  'home.guide.move-and-resize.description':
    'هذه هي المنطقة الرئيسية التي يمكنك إعادة ترتيبها في وضع التحرير. اسحب الأدوات لتحريكها، أو اسحب أداة من ركنها السفلي الأيمن لتغيير حجمها.',
  'home.guide.add-widget.title': 'أضف العناصر إلى الصفحة الرئيسية',
  'home.guide.add-widget.description':
    'افتح «إضافة أداة» لإضافة أدوات أو روابط سريعة أو اختصارات للحسابات وأنماط التداول.',
  'home.guide.save-layout.title': 'احفظ التخطيط عند الانتهاء',
  'home.guide.save-layout.description':
    'عندما يصبح التخطيط كما تريد، انقر هذا الزر لحفظ تغييراتك والخروج من وضع التحرير.',
  'layoutBuilder.guide.intro.title': 'هذا هو منشئ التخطيط الخاص بك',
  'layoutBuilder.guide.intro.description':
    'تتحكم هذه الصفحة في بنية تخطيطات المراجعة. وأسهل طريقة للبدء هي تكرار تخطيط مدمج ثم تخصيص نسختك.',
  'layoutBuilder.guide.create-own-layout.title': 'أنشئ تخطيطك الخاص',
  'layoutBuilder.guide.create-own-layout.description':
    'التخطيطات المدمجة للقراءة فقط. انقر على أيقونة النسخ في تخطيط DRC مدمج لتكراره، أو اضغط + لبدء تخطيط جديد. اضغط التالي لتكرار DRC القياسي.',
  'layoutBuilder.guide.editor-overview.title': 'هنا تعدّل التخطيط',
  'layoutBuilder.guide.editor-overview.description':
    'أعد تسمية التخطيط هنا، وراجع قائمة الأدوات، واسحب المقبض الأيسر لإعادة ترتيبها، وانقر على أي أداة لتعديلها، وأزل ما لا تحتاج إليه.',
  'layoutBuilder.guide.add-widget.title': 'أضف أداة',
  'layoutBuilder.guide.add-widget.description':
    'استخدم إضافة الأداة لإضافة كتلة في نهاية تخطيطك، أو مرّر المؤشر بين أداتين وانقر على + لإدراجها في المكان الذي تريده تمامًا.',
  'layoutBuilder.guide.choose-widget.title': 'اختر أداة',
  'layoutBuilder.guide.choose-widget.description':
    'اكتب في مربع البحث للعثور على أداة بالاسم أو الوصف أو الفئة، ثم اخترها. يمكنك أيضا الضغط على التالي وسيختار Journalit النتيجة الأولى لك.',
  'layoutBuilder.guide.save-template.title': 'احفظ تخطيطك',
  'layoutBuilder.guide.save-template.description':
    'بمجرد أن تبدو نسختك صحيحة، احفظها. يمكنك الاستمرار في تحسينها لاحقا مع تحسن عملية المراجعة.',
  'layoutBuilder.guide.set-default-template.title': 'اجعله تخطيطك الافتراضي',
  'layoutBuilder.guide.set-default-template.description':
    'انقر على النجمة في تخطيطك الجديد إذا أردت استخدامه تلقائيًا في ملاحظات المراجعة الجديدة.',
  'layoutBuilder.guide.whats-new.insert-slot.title': 'أضف أداة في أي مكان',
  'layoutBuilder.guide.whats-new.insert-slot.description':
    'مرّر المؤشر بين أداتين واضغط + لإضافة أداة في ذلك الموضع تمامًا بدلًا من الأسفل.',
  'layoutBuilder.guide.whats-new.add-widget-button.title':
    'أو أضفها في النهاية',
  'layoutBuilder.guide.whats-new.add-widget-button.description':
    'لا يزال زر إضافة أداة يضيف إلى أسفل التخطيط، وأصبح الآن ينتقل إلى الأداة الجديدة ويفتح البحث الخاص بها.',
  'tradelog.empty': 'لم يُعثر على صفقات',
  'tradelog.processing': 'جارٍ معالجة بيانات الصفقات...',
  'tradelog.node.file-not-found': 'ملف الصفقة غير موجود: {path}',
  'tradelog.node.expand': 'توسيع',
  'tradelog.node.collapse': 'طي',
  'tradelog.node.navigate-to-review': 'الانتقال إلى مراجعة {type}',
  'tradelog.node.performance.year': 'سنة الأداء {indicator}',
  'tradelog.node.performance.quarter': 'ربع السنة {indicator} أداءً في {year}',
  'tradelog.node.performance.month':
    'شهر الأداء {indicator} في {quarter} {year}',
  'tradelog.node.performance.week': 'أسبوع الأداء {indicator} في {month} {year}',
  'tradelog.node.performance.day': 'يوم الأداء {indicator} في {week} {year}',
  'tradelog.node.performance.period': 'فترة الأداء {indicator}',
  'tradelog.filter.winners': 'الرابحة',
  'tradelog.filter.losers': 'الخاسرة',
  'tradelog.filter.breakeven': 'نقطة التعادل',
  'tradelog.filter.open': 'مفتوحة',
  'tradelog.filter.closed': 'مغلقة',
  'tradelog.type.regular': 'عادية',
  'tradelog.type.missed': 'فائتة',
  'tradelog.type.backtest': 'اختبار تاريخي',
  'tradelog.status.win': 'ربح',
  'tradelog.status.loss': 'خسارة',
  'tradelog.status.open': 'مفتوحة',
  'tradelog.status.cancelled': 'ملغاة',
  'tradelog.status.breakeven': 'تعادل',
  'tradelog.status.missed': 'فائتة',
  'tradelog.status.backtest': 'اختبار تاريخي',
  'tradelog.status.expired': 'منتهية الصلاحية',
  'tradelog.no-columns': 'لا توجد أعمدة مهيأة',
  'tradelog.duration.ongoing': '(مستمر)',
  'tradelog.tooltip.mistakes': 'الأخطاء:',
  'tradelog.tooltip.setups': 'أنماط التداول:',
  'tradelog.tooltip.tags': 'الوسوم:',
  'tradelog.tooltip.thesis': 'فرضية الصفقة:',
  'tradelog.tooltip.mtComment': 'تعليق MT:',
  'tradelog.tooltip.accounts': 'الحسابات:',
  'tradelog.copy-trade.tooltip': 'منسوخة من {account} بمضاعف {multiplier}x',
  'tradelog.tooltip.partial-exits': 'عمليات الخروج الجزئي:',
  'tradelog.copy-trade.base-tooltip-title': 'نتائج حساب النسخ',
  'tradelog.copy-trade.adjustment-action': 'تعديل ربح وخسارة الصفقة المنسوخة',
  'tradelog.copy-trade.adjustment-title': 'تعديل ربح وخسارة الصفقة المنسوخة',
  'tradelog.copy-trade.adjustment-description-primary':
    'أدخل تعديل الربح والخسارة اليدوي لهذه الصفقة المنسوخة.',
  'tradelog.copy-trade.adjustment-description-secondary':
    'استخدم رقمًا سالبًا لأسعار تنفيذ أو تكاليف أسوأ.',
  'tradelog.copy-trade.adjustment-preview': 'معاينة صافي الربح والخسارة:',
  'tradelog.copy-trade.adjustment-invalid': 'أدخل تعديلًا صالحًا للربح والخسارة.',
  'tradelog.copy-trade.adjustment-saved':
    'تم حفظ تعديل الربح والخسارة للصفقة المنسوخة.',
  'tradelog.tooltip.still-open': 'لا يزال مفتوحا',
  'tradelog.alt.trade-image': 'صورة {instrument}',
  'tradelog.alt.trade-image-n': '{instrument} صورة {n}',
  'tradelog.batch.delete-confirm.title': 'تأكيد الحذف',
  'tradelog.batch.delete-confirm.message.one':
    'هل تريد حذف الصفقات المحددة وعددها {count}؟',
  'tradelog.batch.delete-confirm.message.few':
    'هل تريد حذف الصفقات المحددة وعددها {count}؟',
  'tradelog.batch.delete-confirm.message.many':
    'هل تريد حذف الصفقات المحددة وعددها {count}؟',
  'tradelog.batch.delete-confirm.message.other':
    'هل تريد حذف الصفقات المحددة وعددها {count}؟',
  'tradelog.batch.delete-confirm.warning': 'لا يمكن التراجع عن هذا الإجراء.',
  'tradelog.batch.setups.title': 'إضافة أنماط تداول إلى الصفقات',
  'tradelog.batch.setups.placeholder': 'اختر أنماط تداول أو أنشئها...',
  'tradelog.batch.tags.title': 'إضافة الوسوم إلى الصفقات',
  'tradelog.batch.tags.placeholder': 'اختر أو أنشئ الوسوم...',
  'tradelog.batch.mistakes.title': 'إضافة الأخطاء إلى الصفقات',
  'tradelog.batch.mistakes.placeholder': 'اختر أخطاء أو أنشئ أخطاء جديدة...',
  'tradelog.batch.none-selected': 'لم يُحدَّد شيء',
  'tradelog.batch.selected-count': 'المحدد: {count}',
  'tradelog.batch.select-all.title': 'اختر جميع الصفقات الظاهرة',
  'tradelog.batch.select-all.label': 'تحديد الكل',
  'tradelog.batch.already-reviewed':
    'جميع الصفقات المحددة وعددها {total} مُراجعة بالفعل',
  'tradelog.batch.already-reviewed-single':
    'الصفقة المختارة تمت مراجعتها بالفعل',
  'tradelog.batch.already-reviewed-plain': 'تمت المراجعة بالفعل',
  'tradelog.batch.no-updates-needed':
    'لا تحتاج أي صفقة إلى تحديث؛ فجميع الصفقات المحددة وعددها {total} تحتوي بالفعل على {type}',
  'tradelog.batch.already-had-all':
    'كانت جميع {type} موجودة بالفعل في {count} من الصفقات',
  'tradelog.batch.errors-count.one': 'عدد الأخطاء التي حدثت: {count}',
  'tradelog.batch.errors-count.few': 'عدد الأخطاء التي حدثت: {count}',
  'tradelog.batch.errors-count.many': 'عدد الأخطاء التي حدثت: {count}',
  'tradelog.batch.errors-count.other': 'عدد الأخطاء التي حدثت: {count}',
  'tradelog.batch.enable-multi-select': 'تمكين الاختيار المتعدد',
  'tradelog.batch.disable-multi-select': 'تعطيل الاختيار المتعدد',
  'tradelog.batch.column-settings': 'إعدادات الأعمدة',
  'tradelog.batch.marking-reviewed': 'جارٍ وضع علامة المراجعة...',
  'tradelog.batch.add-setups.aria': 'إضافة أنماط التداول',
  'tradelog.batch.add-setups.label': 'إضافة أنماط تداول',
  'tradelog.batch.add-tags.aria': 'إضافة وسوم',
  'tradelog.batch.add-tags.label': 'إضافة الوسوم',
  'tradelog.batch.add-mistakes.aria': 'إضافة أخطاء',
  'tradelog.batch.add-mistakes.label': 'إضافة الأخطاء',
  'tradelog.batch.adding': 'جارٍ الإضافة...',
  'tradelog.batch.add-count': 'إضافة ({count})',
  'tradelog.batch.duplicate.aria': 'تكرار الصفقات',
  'tradelog.batch.duplicate.label': 'تكرار',
  'tradelog.batch.duplicating': 'جارٍ التكرار...',
  'tradelog.batch.duplicate-skipped.one':
    'عدد الملاحظات المحددة التي تعذّر نسخها: {count}',
  'tradelog.batch.duplicate-skipped.few':
    'عدد الملاحظات المحددة التي تعذّر نسخها: {count}',
  'tradelog.batch.duplicate-skipped.many':
    'عدد الملاحظات المحددة التي تعذّر نسخها: {count}',
  'tradelog.batch.duplicate-skipped.other':
    'عدد الملاحظات المحددة التي تعذّر نسخها: {count}',
  'tradelog.batch.delete.aria': 'حذف الصفقات',
  'tradelog.batch.deleting': 'جارٍ الحذف...',
  'tradelog.batch.clear.aria': 'مسح التحديد',
  'tradelog.batch.clear.label': 'مسح',
  'tradelog.settings.tab-active': 'النشطة',
  'tradelog.settings.tab-hidden': 'المخفية',
  'tradelog.settings.active-desc': 'اسحب لإعادة الترتيب. انقر على العين للإخفاء.',
  'tradelog.settings.available-desc': 'انقر على عنصر لإظهاره في جدولك.',
  'tradelog.settings.no-active':
    'لا يوجد شيء نشط. أظهر بعضها من تبويب «المخفية».',
  'tradelog.settings.all-active': 'لا يوجد شيء مخفي.',
  'tradelog.settings.expanded-view': 'العرض الموسّع',
  'tradelog.settings.expanded-view-desc':
    'عرض الوسوم وأنماط التداول والأخطاء في شارات',
  'tradelog.settings.expanded-view-aria': 'تبديل وضع العرض الموسع',
  'tradelog.settings.saving': 'جارٍ الحفظ...',
  'tradelog.settings.reset': 'إعادة التعيين إلى الإعدادات الافتراضية',
  'tradelog.category.basic': 'معلومات أساسية',
  'tradelog.category.timing': 'التوقيت',
  'tradelog.category.prices': 'الأسعار',
  'tradelog.category.risk': 'إدارة المخاطر',
  'tradelog.category.position': 'المركز والربح والخسارة',
  'tradelog.category.review': 'مراجعة',
  'tradelog.column.image': 'صورة',
  'tradelog.column.account': 'الحساب',
  'tradelog.column.ticker': 'رمز التداول',
  'tradelog.column.exchange': 'البورصة',
  'tradelog.column.status': 'الحالة',
  'tradelog.column.direction': 'الاتجاه',
  'tradelog.column.date': 'تاريخ الفتح',
  'tradelog.column.entryTime': 'وقت الدخول',
  'tradelog.column.exitDate': 'تاريخ الإغلاق',
  'tradelog.column.exitTime': 'وقت الخروج',
  'tradelog.column.duration': 'المدة',
  'tradelog.column.expirationDate': 'انتهاء الصلاحية',
  'tradelog.column.daysToExpiry': 'DTE',
  'tradelog.column.entryPrice': 'سعر الدخول',
  'tradelog.column.exitPrice': 'سعر الخروج',
  'tradelog.column.priceMove': 'حركة السعر',
  'tradelog.column.stopLoss': 'وقف الخسارة',
  'tradelog.column.slDistanceDollar': 'المسافة إلى وقف الخسارة $',
  'tradelog.column.slDistancePercent': 'المسافة إلى وقف الخسارة %',
  'tradelog.column.riskAmount': 'المبلغ المعرّض للمخاطرة',
  'tradelog.column.rMultiple': 'R:R',
  'tradelog.column.maxR': 'أقصى مضاعف R',
  'tradelog.column.maePrice': 'سعر MAE',
  'tradelog.column.mfePrice': 'سعر MFE',
  'tradelog.column.mae': 'MAE',
  'tradelog.column.mfe': 'MFE',
  'tradelog.column.mae-with-currency': 'MAE ({currency})',
  'tradelog.column.mfe-with-currency': 'MFE ({currency})',
  'tradelog.column.maePercent': 'MAE ٪',
  'tradelog.column.mfePercent': 'MFE ٪',
  'tradelog.column.positionSize': 'حجم الصفقة #',
  'tradelog.column.positionValue': 'قيمة الصفقة $',
  'tradelog.column.fees': 'الرسوم',
  'tradelog.column.dividends': 'توزيعات الأرباح',
  'tradelog.column.pnl': 'صافي الربح والخسارة',
  'tradelog.column.returnPercent': 'العائد %',
  'tradelog.column.setups': 'أنماط التداول',
  'tradelog.column.mistakes': 'الأخطاء',
  'tradelog.column.tags': 'الوسوم',
  'tradelog.column.reviewed': 'تمت المراجعة',
  'tradelog.column.tradeRating': 'التقييم',
  'tradelog.column.thesis': 'مبررات الصفقة',
  'tradelog.column.mtComment': 'تعليق MT',
  'dashboard.title': 'لوحة المعلومات',
  'dashboard.empty.message': 'لا توجد بيانات تداول متاحة',
  'dashboard.empty.submessage':
    'استورد الصفقات السابقة لاستكشاف أدائك الآن، أو سجل صفقة جديدة يدويا.',
  'dashboard.empty.import-action': 'استيراد الصفقات القائمة',
  'dashboard.empty.manual-action': 'إضافة صفقة يدويًا',
  'dashboard.empty.filter-hint': 'جرّب تعديل إعدادات المرشحات',
  'dashboard.error.load-failed': 'تعذّر تحميل البيانات',
  'dashboard.no-data': 'لا توجد بيانات تداول متاحة',
  'dashboard.button.add-widget': 'إضافة أداة',
  'dashboard.button.save-layout': 'حفظ التخطيط',
  'dashboard.button.edit-layout': 'تعديل التخطيط',
  'dashboard.metrics.netPnL': 'صافي الربح والخسارة',
  'dashboard.metrics.incl-unrealized': 'يشمل {value} غير محقق',
  'dashboard.metrics.winRate': 'نسبة الصفقات الرابحة',
  'dashboard.metrics.profitFactor': 'معامل الربحية',
  'dashboard.metrics.sharpeRatio': 'نسبة شارب',
  'dashboard.metrics.expectancy': 'القيمة المتوقعة للصفقة',
  'dashboard.metrics.numTrades': 'إجمالي الصفقات',
  'dashboard.metrics.numWinTrades': 'الصفقات الرابحة',
  'dashboard.metrics.numLossTrades': 'الصفقات الخاسرة',
  'dashboard.metrics.avgWin': 'متوسط الربح',
  'dashboard.metrics.avgLoss': 'متوسط الخسارة',
  'dashboard.metrics.totalCommission': 'إجمالي العمولات',
  'dashboard.metrics.totalFees': 'إجمالي الرسوم',
  'dashboard.metrics.maxDrawdown': 'أقصى تراجع',
  'dashboard.metrics.bestDay': 'أفضل يوم',
  'dashboard.metrics.largestWin': 'أكبر ربح',
  'dashboard.metrics.largestLoss': 'أكبر خسارة',
  'dashboard.metrics.commissionAndFees': 'العمولات والرسوم',
  'dashboard.metrics.avgTradesPerDay': 'متوسط الصفقات / يوم',
  'dashboard.metrics.longestWinStreak': 'أفضل سلسلة أرباح',
  'dashboard.metrics.longestLossStreak': 'أسوأ سلسلة خسائر',
  'dashboard.metrics.avgHoldTime': 'متوسط مدة الاحتفاظ',
  'dashboard.metrics.avgWinHoldTime': 'متوسط مدة الاحتفاظ بالصفقات الرابحة',
  'dashboard.metrics.avgLossHoldTime': 'متوسط مدة الاحتفاظ بالصفقات الخاسرة',
  'dashboard.metrics.avgWinnerHeat': 'متوسط الحركة العكسية للصفقات الرابحة',
  'dashboard.metrics.winnerMaeP90':
    'المئين 90 للحركة العكسية للصفقات الرابحة (MAE)',
  'dashboard.metrics.winnerMaeMedian':
    'وسيط الحركة العكسية للصفقات الرابحة (MAE)',
  'dashboard.metrics.avgLossHeat': 'متوسط الحركة العكسية للصفقات الخاسرة',
  'dashboard.metrics.winnerAvgMfe':
    'متوسط الحركة المواتية للصفقات الرابحة (MFE)',
  'dashboard.metrics.loserAvgMfe':
    'متوسط الحركة المواتية للصفقات الخاسرة (MFE)',
  'dashboard.metrics.winnerMfeP90':
    'المئين 90 للحركة المواتية للصفقات الرابحة (MFE)',
  'dashboard.metrics.loserMfeP90':
    'المئين 90 للحركة المواتية للصفقات الخاسرة (MFE)',
  'dashboard.metrics.avgRR': 'متوسط نسبة العائد إلى المخاطرة',
  'dashboard.metrics.avgRRRiskBased': 'متوسط مضاعف المخاطرة (R)',
  'dashboard.avgRR.tooltip.formula': 'الصيغة: متوسط الربح ÷ متوسط الخسارة',
  'dashboard.avgRR.tooltip.no-conversion':
    'تعتمد نسبة العائد إلى المخاطرة هذه على عملات مختلفة دون تحويل أسعار الصرف، وقد تكون مضللة.',
  'dashboard.sharpeRatio.tooltip.title': 'نسبة شارب',
  'dashboard.sharpeRatio.tooltip.formula':
    'الصيغة: متوسط صافي ربح وخسارة الصفقات المغلقة ÷ الانحراف المعياري لعينة صافي ربح وخسارة الصفقات المغلقة. معدل العائد الخالي من المخاطر 0، والقيمة غير محسوبة على أساس سنوي.',
  'dashboard.sharpeRatio.tooltip.coverage':
    'حُسبت من {valid} من أصل {total} صفقات مغلقة.',
  'dashboard.sharpeRatio.tooltip.partial-coverage':
    'تغطية جزئية: تحتوي {valid} من أصل {total} صفقة مغلقة على قيمة محدودة لصافي الربح والخسارة.',
  'dashboard.sharpeRatio.tooltip.no-data':
    'تتطلب صفقتين مغلقتين على الأقل مع تباين غير صفري في الربح والخسارة.',
  'dashboard.sharpeRatio.tooltip.no-conversion':
    'تعتمد نسبة شارب هذه على عملات مختلفة دون تحويل أسعار الصرف، وقد تكون مضللة.',
  'dashboard.avgRRRiskBased.tooltip.title': 'متوسط مضاعف المخاطرة (R)',
  'dashboard.avgRRRiskBased.tooltip.formula':
    'الصيغة: متوسط مضاعف R للصفقات الرابحة ÷ متوسط مضاعف R للصفقات الخاسرة',
  'dashboard.avgRRRiskBased.tooltip.coverage':
    'حُسبت من {valid} من أصل {total} صفقات مغلقة تتوفر لها بيانات المخاطرة.',
  'dashboard.avgRRRiskBased.tooltip.breakdown':
    'الصفقات الرابحة ذات بيانات مخاطرة صالحة: {wins}، والخاسرة: {losses}',
  'dashboard.avgRRRiskBased.tooltip.partial-coverage':
    'تغطية جزئية لبيانات المخاطرة: لدى {valid} من أصل {total} صفقة مغلقة بيانات مخاطرة صالحة.',
  'dashboard.avgRRRiskBased.tooltip.no-data':
    'البيانات غير كافية لحساب نسبة العائد إلى المخاطرة بوحدة R. أضف بيانات وقف الخسارة أو المخاطرة، وتأكد من وجود صفقات رابحة وخاسرة صالحة.',
  'dashboard.conversion.title': 'محول إلى {currency}',
  'dashboard.conversion.converted-total': 'إجمالي محول',
  'dashboard.conversion.base': 'العملة الأساسية: {currency}',
  'dashboard.conversion.using-ecb':
    'باستخدام أسعار المصرف المركزي الأوروبي ({date})',
  'dashboard.conversion.using-broker-pnl':
    'استخدام الربح والخسارة بعملة الأساس المقدّمين من الوسيط لـ {count} {tradeLabel}',
  'dashboard.conversion.using-manual-rate':
    'استخدام سعر صرف يدوي لـ {count} {tradeLabel}',
  'dashboard.conversion.partial-warning':
    '⚠ تعذّر تحويل التكاليف أو المخاطر بعملات {currencies}، ولذلك استُبعدت',
  'dashboard.conversion.trade-singular': 'الصفقة',
  'dashboard.conversion.trade-plural': 'صفقات',
  'dashboard.conversion.excluded-warning':
    '⚠ {converted} من أصل {total} صفقة ({excluded} مستبعدة: {currencies})',
  'dashboard.conversion.original-pnl': 'الربح والخسارة الأصليان',
  'dashboard.conversion.converted-pnl': 'الربح والخسارة بعد التحويل',
  'dashboard.conversion.details-label': 'تفاصيل تحويل العملة',
  'dashboard.top-section.remove-metric': 'إزالة المقياس',
  'dashboard.top-section.failed-load': 'تعذّر تحميل المقاييس',
  'dashboard.filter.date.today': 'اليوم',
  'dashboard.filter.date.yesterday': 'أمس',
  'dashboard.filter.date.this-week': 'هذا الأسبوع',
  'dashboard.filter.date.this-month': 'هذا الشهر',
  'dashboard.filter.date.this-quarter': 'هذا الربع',
  'dashboard.filter.date.this-year': 'هذا العام',
  'dashboard.filter.date.all-time': 'منذ البداية',
  'dashboard.filter.date.custom': 'مخصص',
  'dashboard.filter.date.tab.label': 'نوع الفترة المخصصة',
  'dashboard.filter.date.tab.dates': 'التواريخ',
  'dashboard.filter.date.tab.recent': 'الأخيرة',
  'dashboard.filter.date.recent.last.sessions': 'آخر',
  'dashboard.filter.date.recent.last.trades': 'آخر',
  'dashboard.filter.date.recent.last.days': 'آخر',
  'dashboard.filter.date.recent.label.sessions.one': 'الجلسات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.sessions.few': 'الجلسات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.sessions.many':
    'الجلسات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.sessions.other':
    'الجلسات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.trades.one': 'الصفقات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.trades.few': 'الصفقات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.trades.many': 'الصفقات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.trades.other': 'الصفقات الأخيرة ({count})',
  'dashboard.filter.date.recent.label.days.one': 'الأيام الأخيرة ({count})',
  'dashboard.filter.date.recent.label.days.few': 'الأيام الأخيرة ({count})',
  'dashboard.filter.date.recent.label.days.many': 'الأيام الأخيرة ({count})',
  'dashboard.filter.date.recent.label.days.other': 'الأيام الأخيرة ({count})',
  'dashboard.filter.date.recent.count': 'العدد',
  'dashboard.filter.date.recent.unit': 'الوحدة',
  'dashboard.filter.date.recent.unit.sessions': 'جلسات',
  'dashboard.filter.date.recent.unit.trades': 'صفقات',
  'dashboard.filter.date.recent.unit.days': 'أيام',
  'dashboard.filter.date.recent.hint.sessions':
    'الأيام التي تداولت فيها؛ تتخطى أيام الراحة',
  'dashboard.filter.date.recent.hint.trades': 'أحدث صفقاتك المغلقة',
  'dashboard.filter.date.recent.hint.days': 'أيام التقويم، سواء تداولت أم لا',
  'dashboard.filter.date.from': 'من',
  'dashboard.filter.date.to': 'إلى',
  'dashboard.filter.accounts.none-found': 'لم يُعثر على حسابات',
  'dashboard.filter.accounts.phase-now': 'الآن',
  'dashboard.filter.tickers.none-found': 'لم يُعثر على رموز تداول',
  'dashboard.widgets.daily-performance.title': 'الأداء اليومي',
  'dashboard.widgets.daily-performance.period-aria': 'الفترة',
  'dashboard.widgets.daily-performance.period-days': 'عدد الأيام: {count}',
  'dashboard.widgets.weekday-performance.title': 'أداء أيام الأسبوع',
  'dashboard.widgets.weekday-performance.metric-aria': 'المقياس',
  'dashboard.widgets.weekday-performance.metric.net': 'الصافي',
  'dashboard.widgets.weekday-performance.metric.win-rate':
    'نسبة الصفقات الرابحة',
  'dashboard.widgets.weekday-performance.metric.trades': 'الصفقات',
  'dashboard.widgets.weekday-performance.tooltip.win-rate':
    'نسبة الصفقات الرابحة: {rate} ({wins}فوز / {losses}خسارة)',
  'dashboard.widgets.weekday-performance.tooltip.trades': 'الصفقات: {count}',
  'dashboard.widgets.weekday-performance.tooltip.no-trades': 'لا صفقات',
  'dashboard.widgets.hourly-performance.title': 'الأداء بالساعة',
  'dashboard.widgets.hourly-performance.tooltip.trades': 'الصفقات: {count}',
  'dashboard.widgets.hourly-performance.tooltip.win-rate-label':
    'نسبة الصفقات الرابحة',
  'dashboard.widgets.hourly-performance.tooltip.win-rate':
    'نسبة الصفقات الرابحة: {rate} ({wins}فوز / {losses}خسارة)',
  'dashboard.widgets.hourly-performance.bucket-aria': 'حجم الفاصل الزمني',
  'dashboard.widgets.hourly-performance.bucket-option': '{minutes}د',
  'dashboard.widgets.hourly-performance.metric-aria': 'المقياس',
  'dashboard.widgets.hourly-performance.metric.total': 'المجموع',
  'dashboard.widgets.hourly-performance.metric.average': 'المتوسط',
  'dashboard.widgets.hourly-performance.metric.total-r': 'إجمالي R',
  'dashboard.widgets.setup-performance.title': 'أداء أنماط التداول',
  'dashboard.widgets.setup-performance.description':
    'أشرطة مرتّبة تقارن الأداء حسب نمط التداول',
  'dashboard.widgets.setup-performance.empty': 'لا توجد بيانات أداء نمط التداول',
  'dashboard.widgets.setup-performance.masked-label': 'نمط تداول',
  'dashboard.widgets.tag-performance.title': 'أداء الوسوم',
  'dashboard.widgets.tag-performance.description':
    'أشرطة مرتّبة تقارن الأداء حسب الوسم',
  'dashboard.widgets.tag-performance.empty': 'لا توجد بيانات أداء للوسم',
  'dashboard.widgets.tag-performance.masked-label': 'الوسم',
  'dashboard.widgets.rating-performance.title': 'الأداء حسب التقييم',
  'dashboard.widgets.rating-performance.description':
    'صافي الربح والخسارة أو نسبة الربح لكل تقييم بالنجوم منحته لصفقاتك',
  'dashboard.widgets.rating-performance.empty':
    'لا توجد صفقات مقيّمة بعد. قيّم الصفقات من ملاحظة الصفقة لمقارنتها هنا.',
  'dashboard.widgets.rating-performance.masked-label': 'التقييم',
  'dashboard.widgets.ticker-performance.title': 'أداء رموز التداول',
  'dashboard.widgets.ticker-performance.metric-aria': 'المقياس',
  'dashboard.widgets.ticker-performance.view-aria': 'عرض',
  'dashboard.widgets.ticker-performance.view.best-and-worst': 'الأفضل والأسوأ',
  'dashboard.widgets.ticker-performance.view.best': 'أفضل 10',
  'dashboard.widgets.ticker-performance.view.worst': 'أسوأ 10',
  'dashboard.widgets.ticker-performance.metric.total-pnl':
    'إجمالي الربح والخسارة',
  'dashboard.widgets.ticker-performance.metric.total-r': 'إجمالي R',
  'dashboard.widgets.ticker-performance.metric.win-rate':
    'نسبة الصفقات الرابحة',
  'dashboard.widgets.ticker-performance.tooltip.trades': 'الصفقات: {count}',
  'dashboard.widgets.ticker-performance.tooltip.win-rate':
    'نسبة الصفقات الرابحة: {rate} ({wins}فوز / {losses}خسارة)',
  'dashboard.widgets.ticker-performance.empty':
    'لا توجد بيانات أداء لرموز التداول',
  'dashboard.widgets.ticker-performance.masked-ticker': 'رمز التداول',
  'dashboard.widgets.ticker-performance.omitted-count': '{count} غير معروضة',
  'dashboard.widgets.rollingStats.title': 'المتوسط المتحرك للأرباح والخسائر',
  'dashboard.widgets.rollingStats.period': 'الفترة',
  'dashboard.widgets.rollingStats.trades': '{count} الصفقات',
  'dashboard.widgets.rollingStats.avgWin': 'متوسط ربح الصفقة الرابحة',
  'dashboard.widgets.rollingStats.avgLoss': 'متوسط الخسارة',
  'dashboard.widgets.rollingStats.tooltip.trade': 'الصفقة {label}',
  'dashboard.compare.all-trades': 'جميع الصفقات',
  'dashboard.compare.a-vs-b': 'مقابل B',
  'dashboard.compare.calendar-switch': 'فلتر التقويم',
  'dashboard.compare.control-label': 'مقارنة الفلاتر',
  'dashboard.compare.delete-saved': 'حذف {name}',
  'dashboard.compare.filtered': 'الصفقات المفلترة',
  'dashboard.compare.filter-side': 'الفلتر {side}',
  'dashboard.compare.in-filters': 'ضمن الفلاتر',
  'dashboard.compare.latest-trade': 'الأحدث',
  'dashboard.compare.menu': 'مقارنة',
  'dashboard.compare.name-suggestion': '{a} مقابل {b}',
  'dashboard.compare.new': 'مقارنة جديدة',
  'dashboard.compare.no-trades': 'لا توجد صفقات',
  'dashboard.compare.not-value': 'ليس {value}',
  'dashboard.compare.save': 'حفظ المقارنة',
  'dashboard.compare.saved': 'المحفوظة',
  'dashboard.compare.saved-notice': 'تم حفظ المقارنة "{name}"',
  'dashboard.compare.save-name-label': 'اسم المقارنة',
  'dashboard.compare.side-label': 'الفلتر {side}: {description}',
  'dashboard.compare.stop': 'إيقاف المقارنة',
  'dashboard.compare.low-sample.one': 'عينة صغيرة: صفقات بعدد {count}',
  'dashboard.compare.low-sample.few': 'عينة صغيرة: صفقات بعدد {count}',
  'dashboard.compare.low-sample.many': 'عينة صغيرة: صفقات بعدد {count}',
  'dashboard.compare.low-sample.other': 'عينة صغيرة: صفقات بعدد {count}',
  'dashboard.compare.trade-count.one': 'صفقات بعدد {count}',
  'dashboard.compare.trade-count.few': 'صفقات بعدد {count}',
  'dashboard.compare.trade-count.many': 'صفقات بعدد {count}',
  'dashboard.compare.trade-count.other': 'صفقات بعدد {count}',
  'dashboard.compare.sessions-back.one': 'قبل جلسات بعدد {count}',
  'dashboard.compare.sessions-back.few': 'قبل جلسات بعدد {count}',
  'dashboard.compare.sessions-back.many': 'قبل جلسات بعدد {count}',
  'dashboard.compare.sessions-back.other': 'قبل جلسات بعدد {count}',
  'dashboard.compare.trades-back.one': 'قبل صفقات بعدد {count}',
  'dashboard.compare.trades-back.few': 'قبل صفقات بعدد {count}',
  'dashboard.compare.trades-back.many': 'قبل صفقات بعدد {count}',
  'dashboard.compare.trades-back.other': 'قبل صفقات بعدد {count}',
  'dashboard.widgets.rollingStats.avgSessionPnL':
    'متوسط الربح والخسارة لكل جلسة',
  'dashboard.widgets.rollingStats.sessions': '{count} جلسات',
  'dashboard.widgets.rollingStats.group.trades': 'الصفقات',
  'dashboard.widgets.rollingStats.group.sessions': 'الجلسات',
  'dashboard.rolling_win_loss.title':
    'النسبة المتحركة للصفقات الرابحة والخاسرة',
  'dashboard.rolling_win_loss.period_aria': 'الفترة',
  'dashboard.rolling_win_loss.trades_count': 'عدد الصفقات: {count}',
  'dashboard.rolling_win_loss.trade_label': 'الصفقة {label}',
  'dashboard.rolling_win_loss.ratio_label': 'النسبة: {ratio}',
  'dashboard.rolling_win_loss.ratio_undefined':
    'النسبة: لا توجد خسائر في الفترة',
  'dashboard.rolling_win_loss.avg_win_label':
    'متوسط ربح الصفقة الرابحة: {value}',
  'dashboard.rolling_win_loss.no_losses_band': 'لا خسائر',
  'dashboard.rolling_win_loss.window_not_filled':
    'يتطلب {count} صفقة مغلقة على الأقل',
  'dashboard.rolling_win_loss.avg_loss_label': 'متوسط الخسارة: {value}',
  'home.widget.recent-items.name': 'العناصر الأخيرة',
  'home.widget.recent-items.description': 'يعرض الملفات والعروض المفتوحة مؤخرًا',
  'home.widget.year-heatmap.name': 'خريطة نشاط التداول',
  'home.widget.year-heatmap.description':
    'تقويم يوضح نشاطك في التداول خلال السنة',
  'home.widget.getting-started.name': 'البدء',
  'home.widget.getting-started.description':
    'قائمة تحقق لإعداد Journalit وصفقاتك',
  'home.widget.getting-started.progress': 'المكتمل: {completed}/{total}',
  'home.widget.getting-started.progress.loading': 'جارٍ التحقق من التقدم...',
  'home.widget.getting-started.item.account.title':
    'أنشئ حساب التداول الخاص بك',
  'home.widget.getting-started.item.account.description':
    'تُسجَّل الصفقات في حساب يتتبع رصيدك. من دون حساب، لا يمكن حساب العائد والتراجع.',
  'home.widget.getting-started.item.account.time': '15 ث',
  'home.widget.getting-started.item.account.cta': 'إنشاء حساب',
  'home.widget.getting-started.item.create.title': 'استورد سجل تداولك',
  'home.widget.getting-started.item.create.description':
    'استورد صفقاتك الحالية أو اربط مزامنة الصفقات أو أضف أول صفقة يدويًا.',
  'home.widget.getting-started.item.create.time': '30 ث',
  'home.widget.getting-started.item.create.cta': 'افتح استيراد الصفقات',
  'home.widget.getting-started.item.tradelog.title': 'افتح سجل الصفقات',
  'home.widget.getting-started.item.tradelog.description':
    'سجلّك لتحليل كل صفقاتك في مكان واحد.',
  'home.widget.getting-started.item.tradelog.time': '10 ث',
  'home.widget.getting-started.item.tradelog.cta': 'افتح سجل الصفقات',
  'home.widget.getting-started.item.layouts.title': 'افتح منشئ التخطيط',
  'home.widget.getting-started.item.layouts.description':
    'صمّم تخطيطات المراجعة بالطريقة التي تناسبك.',
  'home.widget.getting-started.item.layouts.time': 'دقيقة واحدة',
  'home.widget.getting-started.item.layouts.cta': 'افتح منشئ التخطيط',
  'home.widget.getting-started.item.sidebar.title': 'فتح الشريط الجانبي للتنقل',
  'home.widget.getting-started.item.sidebar.description':
    'اجعل صفحات Journalit ومراجعاته وأدواته والبحث فيه في متناولك.',
  'home.widget.getting-started.item.sidebar.time': '10 ث',
  'home.widget.getting-started.item.sidebar.cta': 'افتح الشريط الجانبي',
  'home.widget.getting-started.item.pro.title': 'تفعيل PRO',
  'home.widget.getting-started.item.pro.description':
    'فعّل استيراد الصفقات ومزامنة الصفقات والتقويم الاقتصادي، واحصل على مزيد من استدعاءات أدوات الذكاء الاصطناعي شهريًا.',
  'home.widget.getting-started.item.pro.time': 'دقيقة واحدة',
  'home.widget.getting-started.item.pro.cta': 'تفعيل',
  'home.widget.weekly-summary.name': 'الملخص الأسبوعي',
  'home.widget.weekly-summary.description':
    'مقاييس الأسبوع الحالي مع مخطط مصغر يومي للربح والخسارة',
  'home.widget.key-events.name': 'الأحداث الرئيسية',
  'home.widget.key-events.description':
    'أخبار وأحداث السوق من مراجعة هذا الأسبوع',
  'home.widget.key-events.empty-title': 'لا توجد أحداث رئيسية حتى الآن',
  'home.widget.key-events.open-aria': 'افتح المراجعة الأسبوعية لهذا الأسبوع',
  'home.widget.position-size.name': 'حاسبة حجم الصفقة',
  'home.widget.position-size.description':
    'تحديد حجم المراكز من نسبة مخاطرة حسابك',
  'home.widget.embedded-note.name': 'ملاحظة مدمجة',
  'home.widget.embedded-note.description':
    'اعرض أي ملاحظة بتنسيق Markdown من مخزنك',
  'home.widget.current-streak.name': 'السلسلة الحالية',
  'home.widget.current-streak.description': 'تتبّع سلاسل الصفقات والمراجعات',
  'home.widget.best-hours.name': 'أفضل الساعات',
  'home.widget.best-hours.description':
    'اكتشف ساعات اليوم التي تحقق فيها أفضل أداء في التداول',
  'home.widget.setup-leaderboard.name': 'تحليل الأفضل أداءً',
  'home.widget.setup-leaderboard.description':
    'قارن أبرز أنماط التداول والوسوم وأنواع الأصول ورموز التداول',
  'home.widget.unreviewed-trades.name': 'الصفقات غير المراجعة',
  'home.widget.unreviewed-trades.description': 'الصفقات التي تحتاج إلى مراجعتك',
  'home.widget.goals-progress.name': 'التقدم نحو الهدف',
  'home.widget.goals-progress.description':
    'تتبع التقدم نحو هدف التداول الخاص بك',
  'home.widget.trading-score.name': 'درجة التداول',
  'home.widget.trading-score.description': 'درجة واحدة لأداء تداولك الإجمالي',
  'home.widget.aum.name': 'AUM',
  'home.widget.aum.description': 'أرصدة الحسابات الحالية مع اتجاه لمدة 30 يومًا',
  'home.widget.drawdown-monitor.name': 'مراقبة التراجع',
  'home.widget.drawdown-monitor.description': 'استخدام حد التراجع لكل حساب',
  'home.widget.profit-target-widget.name': 'هدف الربح',
  'home.widget.profit-target-widget.description':
    'تتبع تقدم أهداف الأرباح عبر الحسابات',
  'home.widget.eval-roi.name': 'عائد الاستثمار في التقييم',
  'home.widget.mistakes-clean.name': 'صفقات نظيفة',
  'home.widget.mistakes-clean.description':
    'نسبة آخر 25 صفقة بلا أخطاء، وأكثر خطأ تكرارًا لديك',
  'home.widget.mistakes-clean.title': 'صفقات نظيفة',
  'home.widget.mistakes-clean.window': 'آخر {count} صفقة',
  'home.widget.mistakes-clean.clean': 'نظيفة',
  'home.widget.mistakes-clean.change': '{change}%',
  'home.widget.mistakes-clean.most-frequent': 'الخطأ الأكثر تكرارًا:',
  'home.widget.mistakes-clean.strip-label':
    '{clean} من آخر {total} صفقة بلا أخطاء، من الأقدم',
  'home.widget.mistakes-clean.empty-trades': 'لا توجد صفقات بعد',
  'home.widget.mistakes-clean.empty-mistakes':
    'ضع وسوم الأخطاء على صفقاتك لتتبع الصفقات النظيفة',
  'home.widget.mistakes-clean.unable-to-load': 'تعذّر تحميل الأخطاء',
  'home.widget.challenge-alerts.name': 'تنبيهات التحدي',
  'home.widget.challenge-alerts.description':
    'حسابات شركات التداول المموّل التي فشلت أو نجحت أو يمكن طلب دفعة أرباح منها',
  'home.widget.eval-roi.description':
    'رسوم تحديات شركات التداول المموّل مقابل دفعات الأرباح المستلمة',
  'account.header.back-to-dashboard': 'العودة إلى لوحة التحكم',
  'account.header.add-event.aria': 'إضافة إيداع أو سحب',
  'account.header.edit-account.aria': 'تعديل الحساب',
  'account.header.view-trades.aria': 'عرض الصفقات في سجل الصفقات',
  'account.header.type': 'النوع:',
  'account.header.initial-balance': 'الرصيد الأولي:',
  'account.header.account-id': 'معرف الحساب:',
  'account.header.warning.trades-before-creation.one':
    'عدد الصفقات التي سبقت تاريخ إنشاء الحساب: {count}',
  'account.header.warning.trades-before-creation.few':
    'عدد الصفقات التي سبقت تاريخ إنشاء الحساب: {count}',
  'account.header.warning.trades-before-creation.many':
    'عدد الصفقات التي سبقت تاريخ إنشاء الحساب: {count}',
  'account.header.warning.trades-before-creation.other':
    'عدد الصفقات التي سبقت تاريخ إنشاء الحساب: {count}',
  'account.header.warning.trades-before-phase.one':
    'عدد الصفقات التي سبقت بدء المرحلة الأولى: {count}',
  'account.header.warning.trades-before-phase.few':
    'عدد الصفقات التي سبقت بدء المرحلة الأولى: {count}',
  'account.header.warning.trades-before-phase.many':
    'عدد الصفقات التي سبقت بدء المرحلة الأولى: {count}',
  'account.header.warning.trades-before-phase.other':
    'عدد الصفقات التي سبقت بدء المرحلة الأولى: {count}',
  'account.header.warning.earliest-trade-phase':
    'أقدم صفقة: {date}. الصفقات قبل بدء المرحلة لا تحتسب ضمن التحدي.',
  'account.header.notice.phase-start-updated':
    'نُقل بدء المرحلة الأولى إلى {date}',
  'account.header.warning.earliest-trade':
    'تاريخ أقدم صفقة: {date}. قد يؤدي ذلك إلى حساب الرصيد بصورة غير صحيحة.',
  'account.header.warning.fix-phase-start.aria': 'إصلاح بداية المرحلة الأولى',
  'account.header.warning.fix-date.aria': 'إصلاح تاريخ إنشاء الحساب',
  'account.header.warning.fixing': 'جارٍ الإصلاح...',
  'account.header.warning.fix-date': 'إصلاح التاريخ',
  'account.header.notice.date-updated':
    'تم تحديث تاريخ إنشاء الحساب إلى {date}',
  'account.header.notice.update-failed-log': 'فشل تحديث تاريخ إنشاء الحساب:',
  'account.header.notice.update-failed': 'فشل في تحديث التاريخ.',
  'ribbon.open-journalit': 'افتح Journalit',
  'view.dashboard': 'لوحة المعلومات',
  'view.trade-log': 'سجل الصفقات',
  'view.account-dashboard': 'الحسابات',
  'view.account-page.title': 'الحساب: {name}',
  'view.account-page.title-default': 'صفحة الحساب',
  'view.account-page.no-account-selected': 'لم يُحدد حساب',
  'view.account-page.no-account-instructions':
    'يرجى التوجه إلى هذه الصفحة من قسم الحسابات.',
  'view.account-page.service-loading': 'جارٍ تحميل خدمة صفحة الحساب...',
  'view.account-page.balance-chart-title': 'مخطط رصيد الحساب',
  'view.account-page.balance-chart-loading': 'جارٍ تحميل مخطط الرصيد...',
  'view.layout-builder': 'منشئ التخطيط',
  'view.csv-import': 'استيراد الصفقات',
  'view.economic-calendar.title': 'التقويم الاقتصادي',
  'view.economic-calendar.this-week': 'هذا الأسبوع',
  'view.economic-calendar.sync.aria': 'افتح إعدادات التقويم الاقتصادي',
  'view.economic-calendar.import-count.one': 'استيراد أحداث بعدد {count}',
  'view.economic-calendar.import-count.few': 'استيراد أحداث بعدد {count}',
  'view.economic-calendar.import-count.many': 'استيراد أحداث بعدد {count}',
  'view.economic-calendar.import-count.other': 'استيراد أحداث بعدد {count}',
  'view.economic-calendar.imported': 'تم الاستيراد',
  'view.economic-calendar.update-available': 'تحديث متوفر',
  'view.economic-calendar.filter.currency': 'العملة',
  'view.economic-calendar.filter.impact': 'التأثير',
  'view.economic-calendar.impact.high': 'مرتفع',
  'view.economic-calendar.impact.medium': 'متوسط',
  'view.economic-calendar.impact.low': 'منخفض',
  'view.economic-calendar.impact.none': 'لا شيء',
  'view.economic-calendar.pro-required':
    'يتطلب التقويم الاقتصادي اشتراك Journalit Pro',
  'view.economic-calendar.error.offline':
    'تعذّر تحميل التقويم الاقتصادي في وضع عدم الاتصال.',
  'view.economic-calendar.error.generic': 'تعذّر تحميل التقويم الاقتصادي.',
  'view.economic-calendar.empty': 'لا توجد أحداث اقتصادية لهذا الأسبوع.',
  'view.economic-calendar.refresh': 'تحديث الأحداث',
  'view.economic-calendar.retry': 'إعادة المحاولة',
  'view.economic-calendar.select-all': 'اختر الجميع',
  'view.economic-calendar.select-aria': 'اختر {event}',
  'view.economic-calendar.impact-change-aria': 'تأثير {impact}. انقر للتغيير.',
  'view.economic-calendar.impact-changed-aria':
    'تأثير {impact}، حددته أنت (التقويم: {calendarImpact}). انقر للتغيير.',
  'view.economic-calendar.impact-calendar-default': 'افتراضي التقويم',
  'view.economic-calendar.impact-save-failed': 'تعذر حفظ التأثير.',
  'view.economic-calendar.all-day': 'طوال اليوم',
  'view.economic-calendar.holiday-aria': 'العطلة',
  'view.economic-calendar.forecast': 'التوقعات',
  'view.economic-calendar.previous': 'السابق',
  'view.economic-calendar.actual': 'الفعلي',
  'view.economic-calendar.import-success': 'استُورد {imported} وحُدّث {updated}',
  'view.economic-calendar.import-failed': 'تعذّر استيراد الأحداث.',
  'view.economic-calendar.restore-missing-events':
    'استعادة الأحداث المفقودة ({count})',
  'economicCalendar.guide.main.intro.description':
    'تصفح الأسبوع الكامل هنا. يمكنك أيضا Journalit الحفاظ على تحديث مراجعتك الأسبوعية تلقائيا، لذا فإن الاستيراد اليدوي اختياري.',
  'economicCalendar.guide.main.filters.title':
    'لا تؤثر هذه المرشحات إلا في هذا التقويم',
  'economicCalendar.guide.main.filters.description':
    'تحد مرشحات العملة والتأثير من الأحداث التي تراها وتحددها هنا، ولا تغيّر قواعد الاستيراد التلقائي.',
  'economicCalendar.guide.impact.title': 'حدد التأثير بنفسك',
  'economicCalendar.guide.impact.description':
    'انقر على نقطة التأثير لأي حدث لتغييرها. يتذكر Journalit ذلك لكل الإصدارات القادمة لهذا الحدث.',
  'economicCalendar.guide.main.settings.title':
    'تكوين الاستيراد التلقائي في الإعدادات',
  'economicCalendar.guide.main.settings.description':
    'استخدم هذا الزر لاختيار العملات، ومستويات التأثير، والعطلات، ثم تفعيل الاستيراد التلقائي. Journalit يزامن الأسبوع الحالي مع مراجعتك الأسبوعية ويحدث القراءات المستوردة دون إعادة إضافة أحداث أزلتها عمدا.',
  'economicCalendar.guide.main.manual-import.title': 'الاستيراد اليدوي اختياري',
  'economicCalendar.guide.main.manual-import.description':
    'حدّد الصفوف الظاهرة واستخدم «استيراد الأحداث» لاستيرادها مرة واحدة. لا تحتاج إلى تكرار ذلك أسبوعيًا عند تفعيل الاستيراد التلقائي.',
  'economicCalendar.guide.main.restore.title': 'استعادة الأحداث المُعدّة الناقصة',
  'economicCalendar.guide.main.restore.description':
    'يصبح هذا الزر متاحا عندما تفقد الأحداث من نطاق الاستيراد التلقائي المحفوظ الخاص بك. يبقى مرئيا لكنه معطل بمجرد انتهاء الأسبوع مرة أخرى.',
  'economicCalendar.guide.main.summary.title': 'ضبطها مرة واحدة، ثم راجعها',
  'economicCalendar.guide.main.summary.description':
    'بعد إعداد الاستيراد التلقائي، تبقى مراجعتك الأسبوعية مليئة بالأحداث. ارجع إلى هنا لتصفحها أو استيراد أحداث لمرة واحدة أو استعادة الأحداث الناقصة.',
  'view.economic-calendar.pro-benefit':
    'أحداث عالية التأثير في مراجعتك الأسبوعية.',
  'view.economic-calendar.pro-benefit-trial':
    'ابدأ بتجربة مجانية لمدة 14 يوما.',
  'view.economic-calendar.sign-in': 'مشترك في Pro بالفعل؟ سجّل الدخول',
  'settings.economic-calendar.title': 'التقويم الاقتصادي',
  'settings.economic-calendar.description':
    'يستورد الأحداث الاقتصادية لهذا الأسبوع تلقائيًا إلى الأحداث الرئيسية في ملاحظتك الأسبوعية.',
  'settings.economic-calendar.auto-import': 'استيراد أحداث الأسبوع تلقائيًا',
  'settings.economic-calendar.auto-import-desc':
    'حافظ على مزامنة المراجعة الأسبوعية الحالية مع بيانات التقويم.',
  'settings.economic-calendar.currencies': 'العملات',
  'settings.economic-calendar.currencies-desc':
    'استورد أحداث هذه العملات. اترك التحديد فارغًا لتضمين جميع العملات.',
  'settings.economic-calendar.impacts': 'مستويات التأثير',
  'settings.economic-calendar.impacts-desc':
    'استيراد الأحداث التي تنتمي إلى مستويات التأثير المحددة.',
  'settings.economic-calendar.impacts-empty':
    'لم تُحدَّد إصدارات اقتصادية. يظل استيراد العطلات ممكنًا عند تفعيله.',
  'settings.economic-calendar.include-holidays': 'تضمين العطلات',
  'settings.economic-calendar.include-holidays-desc':
    'استورد العطلات المصرفية ومحاضر البنوك المركزية كإدخالات ليوم كامل.',
  'settings.economic-calendar.impact-overrides': 'مستويات التأثير الخاصة بك',
  'settings.economic-calendar.impact-overrides-desc':
    'الأحداث التي غيرت تأثيرها في التقويم. أعد تعيين أي منها لاستخدام تأثير التقويم مجددًا.',
  'settings.economic-calendar.impact-overrides-reset-all': 'إعادة تعيين الكل',
  'settings.economic-calendar.impact-overrides-reset': 'إعادة تعيين',
  'settings.economic-calendar.impact-overrides-reset-aria':
    'إعادة تعيين تأثير {event}',
  'settings.economic-calendar.open-view': 'افتح التقويم الاقتصادي',
  'settings.economic-calendar.open-view-desc':
    'راجع أحداث هذا الأسبوع واستوردها يدويًا.',
  'settings.economic-calendar.pro-required':
    'يتطلب التقويم الاقتصادي اشتراك PRO.',
  'status-bar.update-available-branded': 'تحديث Journalit',
  'status-bar.update-aria-label': 'Journalit {version} - انقر للعرض',
  'update.available.ready': 'نسخة جديدة جاهزة',
  'template.transformation.orphaned-content.header':
    'المحتوى من التخطيط السابق',
  'template.transformation.orphaned-content.desc1':
    'لم يتناسب المحتوى التالي مع التخطيط الجديد.',
  'template.transformation.orphaned-content.desc2':
    'راجعه وادمجه أعلاه، أو احذفه إن لم تعد بحاجة إليه.',
  'template.editor.built-in': 'مدمج',
  'template.editor.unsaved-changes': 'تغييرات غير محفوظة',
  'template.editor.built-in-notice':
    'لا يمكن تعديل التخطيطات المدمجة. كرّر هذا التخطيط أو أنشئ تخطيطًا جديدًا لتخصيصه.',
  'template.editor.section-visibility': 'ظهور الأقسام',
  'template.editor.trade-note-layout': 'تخطيط ملاحظة الصفقة',
  'template.editor.other-asset-types': 'أخرى',
  'template.editor.asset-type-add': 'نوع الأصل',
  'template.editor.remove-asset-layout': 'إزالة تخطيط الأصول',
  'template.editor.nav-bar': 'شريط التنقل',
  'template.editor.nav-bar-desc': 'عرض الجدول الزمني للصفقة وروابط المراجعة',
  'template.editor.images': 'الصور',
  'template.editor.images-desc': 'عرض صور الرسم البياني للصفقة',
  'template.editor.image-layout': 'تخطيط الصور',
  'template.editor.image-layout-desc':
    'عرض الصور واحدة تلو الأخرى أو جميعها معًا',
  'template.editor.image-layout-carousel': 'عرض دوّار',
  'template.editor.image-layout-stacked': 'مكدّس',
  'template.editor.metrics': 'المقاييس',
  'template.editor.metrics-desc':
    'عرض بطاقات مقاييس الدخول والخروج والمدة والخطة',
  'template.editor.thesis': 'مبررات الصفقة',
  'template.editor.thesis-desc': 'عرض قسم مبررات الصفقة',
  'template.editor.missed-reason': 'سبب تفويت الصفقة',
  'template.editor.missed-reason-desc': 'أظهر لماذا لم يتم أخذ الصفقة الفائتة',
  'template.editor.metadata': 'البيانات الوصفية',
  'template.editor.metadata-desc': 'عرض الحسابات وأنماط التداول والأخطاء',
  'template.editor.metric-cards': 'بطاقات المقاييس',
  'template.editor.metadata-rows': 'صفوف البيانات الوصفية',
  'template.editor.note-sections': 'أقسام الملاحظة',
  'template.editor.note-sections-desc':
    'عناوين ونصوص تُكتب أسفل الصفقة في ملاحظات الصفقات الجديدة، لكل أنواع الأصول. يمكنك تعديلها في الملاحظة لاحقًا.',
  'template.editor.note-sections-zone-placeholder':
    'نص يُكتب في ملاحظات الصفقات الجديدة...',
  'template.editor.accounts': 'الحسابات',
  'template.editor.setups': 'أنماط التداول',
  'template.editor.mistakes': 'الأخطاء',
  'template.editor.tags': 'الوسوم',
  'template.editor.custom-fields': 'الحقول المخصصة',
  'template.editor.custom-fields-desc': 'الحقول المخصصة المُعدّة: {count}',
  'template.editor.metric.position-size': 'حجم المركز',
  'template.editor.metric.execution-breakdown': 'تفصيل التنفيذ',
  'template.editor.metric.pnl': 'P&L',
  'template.editor.metric.r-multiple': 'مضاعف R',
  'template.editor.metric.costs': 'التكاليف',
  'template.editor.review-button': 'زر وضع علامة «تمت المراجعة»',
  'template.editor.review-button-desc':
    'إظهار زر لوضع علامة «تمت المراجعة» على الصفقة',
  'template.editor.rating': 'التقييم',
  'template.editor.rating-desc': 'عرض التقييم بالنجوم الذي تمنحه للصفقة',
  'csv.mapper.title': 'ربط الأعمدة بحقول الصفقة',
  'csv.mapper.subtitle': 'طابق أعمدتك مع حقول الصفقة التي تمثلها.',
  'csv.mapper.do-not-import': 'لا تستورد',
  'csv.mapper.required-badge': 'مطلوب',
  'csv.mapper.required-label': 'مطلوب',
  'csv.mapper.example': 'مثال:',
  'csv.mapper.mode.title': 'ماذا يمثل كل صف؟',
  'csv.mapper.mode.help':
    'تحتوي جداول اليوميات عادةً على صفقة مغلقة واحدة في كل صف مع عمود للربح والخسارة. أما سجلات أوامر الوسطاء فتُدرج كل عملية شراء وبيع في صف مستقل.',
  'csv.mapper.tip.title': 'نصيحة: اربط حقولًا إضافية',
  'csv.mapper.tip.desc':
    'يساعد ربط الحقول الاختيارية مثل العمولة والربح/الخسارة على تحسين جودة الاستيراد. ويمكنك أيضًا ربط عدة أعمدة بحقول القوائم مثل الوسوم والصور وأنماط التداول والأخطاء.',
  'csv.mapper.missing-fields': 'الحقول المطلوبة المفقودة ل {assetType}:',
  'csv.mapper.summary.title': 'الملخص:',
  'csv.mapper.summary.of': 'من',
  'csv.mapper.summary.columns-mapped': 'أعمدة مرتبطة',
  'csv.mapper.summary.all-mapped': 'جميع الحقول المطلوبة تم تعيينها',
  'csv.mapper.available-fields.title': 'حقول الصفقات المتاحة',
  'csv.mapper.available-fields.desc':
    'منظمة حسب الفئة مع أوصاف للحقول الخاصة بالأصول',
  'csv.template-import.label.share-code': 'رمز المشاركة',
  'csv.template-import.placeholder.share-code': 'JTT-v2-...',
  'csv.template-import.button.import': 'استيراد القالب',
  'csv.template-import.error.import-failed': 'فشل في استيراد القالب',
  'csv.export-template.label.share-code': 'رمز المشاركة',
  'csv.export-template.button.copied': 'تم النسخ!',
  'csv.export-template.button.copy': 'نسخ إلى الحافظة',
  'csv.mapper.field.symbol': 'الرمز',
  'csv.mapper.field.direction': 'الاتجاه (شراء/بيع، Call/Put)',
  'csv.mapper.field.entry-time': 'وقت الدخول',
  'csv.mapper.field.exit-time': 'وقت الخروج',
  'csv.mapper.field.entry-date': 'تاريخ الدخول',
  'csv.mapper.field.exit-date': 'تاريخ الخروج',
  'csv.mapper.field.entry-price': 'سعر الدخول',
  'csv.mapper.field.exit-price': 'سعر الخروج',
  'csv.mapper.field.quantity': 'الكمية',
  'csv.mapper.field.notes': 'ملاحظات',
  'csv.mapper.field.order-id': 'معرّف الأمر',
  'csv.mapper.field.account-id': 'معرف الحساب',
  'csv.mapper.help.options-required': 'مطلوب لصفقات عقود الخيارات',
  'csv.mapper.help.option-type-required':
    'مطلوب للخيارات (خيار شراء Call أو خيار بيع Put)',
  'csv.mapper.help.contract-size':
    'المضاعف للخيارات (عادة 100) أو العقود الآجلة أو الفوركس (الوحدات لكل لوت، عادة 100,000)',
  'csv.mapper.help.order-id': 'يُستخدم لتجميع عمليات التنفيذ الجزئية',
  'csv.mapper.help.asset-types':
    'أسهم، عقود خيارات، عقود آجلة، فوركس، عملات رقمية',
  'csv.mapper.help.status': 'حالة الصفقة: OPEN أو CLOSED',
  'csv.mapper.help.entry-date':
    'عمود التاريخ عندما يكون الوقت في عمود منفصل؛ عيّن ذلك العمود كوقت الدخول',
  'csv.mapper.help.exit-date':
    'تاريخ الخروج عندما يكون منفصلاً عن وقت الخروج؛ إذا لم يُعيَّن يُستخدم تاريخ الدخول',
  'csv.mapper.category.required': 'الحقول المطلوبة',
  'csv.mapper.category.optional-core': 'الحقول الأساسية الاختيارية',
  'csv.mapper.category.identifiers': 'المعرفات',
  'csv.mapper.category.other': 'أخرى',
  'csv.mapper.category.options': 'حقول عقود الخيارات',
  'csv.mapper.category.futures': 'حقول العقود الآجلة',
  'csv.broker.remove-favorite-aria': 'إزالة من المفضلات',
  'csv.broker.set-favorite-aria': 'تعيين كمفضّل',
  'csv.account-selector.favorite.remove': 'إزالة من المفضلات',
  'csv.account-selector.favorite.set': 'تعيين كمفضّل',
  'csv.results.failed-to-import-prefix': 'تعذّر استيراد ',
  'csv.results.failed-to-import-suffix': ' من الصفوف (انظر التفاصيل أدناه)',
  'csv.results.pending-local-writes':
    'لا تزال كتابة {count} من ملاحظات الصفقات قيد الانتظار. سيطابق Journalit عمليات الكتابة المكتملة، ويُبقي ما لم يكتمل منها متاحًا للاستعادة.',
  'csv.results.pending-title': 'لا تزال مزامنة الاستيراد جارية',
  'image.uploader.paste-title': 'لصق الوسائط من الحافظة (Ctrl+V)',
  'image.uploader.pasting': 'ألصق...',
  'image.uploader.paste': 'لصق',
  'image.uploader.drop-or': 'أفلت صورة أو',
  'image.uploader.drop-release': 'أفلت للإضافة',
  'image.uploader.upload': 'رفع',
  'image.uploader.paste-link': 'ألصق رابط صورة أو رسم بياني',
  'image.uploader.url-placeholder': 'الصق رابط الوسائط أو مسار الملف...',
  'image.uploader.url-input-aria': 'إدخال رابط الوسائط',
  'image.uploader.file-upload-aria': 'رفع الملف',
  'image.uploader.paste-clipboard-aria': 'لصق من الحافظة',
  'image.uploader.error-invalid-url':
    'رابط الوسائط أو مسار الملف غير صالح. أدخل رابط صورة أو فيديو مدعومًا، أو مسار وسائط في المخزن، أو رابط Excalidraw.',
  'image.uploader.error-save-failed':
    'تعذّر حفظ {name}. يُرجى المحاولة مرة أخرى.',
  'image.uploader.error-unsupported-file':
    '{name} ليس ملف صورة أو فيديو مدعومًا.',
  'image.uploader.error-add-failed':
    'تعذّرت إضافة الوسائط إلى هذه الملاحظة. يُرجى المحاولة مرة أخرى.',
  'image.viewer.alt-default': 'صورة',
  'image.viewer.description-default': 'معاينة الوسائط',
  'image.viewer.title-fullscreen': 'انقر لعرض ملء الشاشة',
  'image.viewer.delete-button': 'حذف الوسائط',
  'image.viewer.nav-prev': 'الصورة السابقة',
  'image.viewer.nav-next': 'الصورة التالية',
  'image.viewer.zoom-in-hint': 'اضغط أو انقر للتكبير',
  'image.viewer.zoom-out-hint': '{scale}x (اضغط أو انقر للتكبير)',
  'image.youtube.unavailable-title': 'فيديو YouTube',
  'image.youtube.unavailable-description': 'خاص أو غير متاح',
  'image.youtube.open': 'فتح على YouTube',
  'image.viewer.close-aria': 'إغلاق ملء الشاشة',
  'image.viewer.copy-image': 'نسخ الصورة',
  'image.viewer.copied': 'تم النسخ',
  'image.viewer.copy-failed': 'تعذّر نسخ الصورة إلى الحافظة',
  'image.viewer.copy-unsupported':
    'نسخ الصورة إلى الحافظة غير مدعوم في هذه البيئة',
  'media.viewer.video-controls': 'ضوابط الفيديو',
  'media.viewer.play-video': 'شغل الفيديو',
  'media.viewer.pause-video': 'إيقاف الفيديو مؤقتا',
  'media.viewer.mute-video': 'فيديو كاتم',
  'media.viewer.unmute-video': 'فك كتم الفيديو',
  'media.viewer.volume': 'مستوى الصوت',
  'media.viewer.back-5': '5 ثوان للخلف',
  'media.viewer.forward-5': 'الأمام 5 ثوان',
  'media.viewer.timeline': 'الجدول الزمني للفيديو',
  'image.carousel.no-images': 'لا توجد صور للعرض',
  'image.carousel.prev': 'الصورة السابقة',
  'image.carousel.next': 'الصورة التالية',
  'image.carousel.image-alt': '{prefix} {index}',
  'image.carousel.thumbnail-alt': 'صورة مصغرة {index}',
  'paste.notice.image-pasted': 'تم لصق الصورة بنجاح',
  'paste.notice.images-pasted': 'لُصقت {count} صورة بنجاح',
  'paste.error.clipboard-not-supported':
    'واجهة برمجة تطبيقات الحافظة غير مدعومة',
  'paste.error.clipboard-empty': 'لم أجد أي شيء في الحافظة للصقها',
  'paste.error.file-size-exceeds': 'حجم الملف {size}ميجابايت يتجاوز الحد الأقصى',
  'paste.error.no-images-found':
    'لم يُعثر على صور في الحافظة. انسخ صورة أولًا ثم حاول مجددًا.',
  'paste.error.permission-denied': 'تم رفض الإذن',
  'datepicker.button.clear': 'مسح',
  'datepicker.button.today': 'اليوم',
  'datepicker.button.now': 'الآن',
  'datepicker.aria.hour': 'ساعة',
  'datepicker.aria.minute': 'دقيقة',
  'datepicker.aria.second': 'ثانية',
  'datepicker.aria.previous-month': 'الشهر السابق',
  'datepicker.aria.next-month': 'الشهر التالي',
  'datepicker.placeholder.day': 'DD',
  'datepicker.placeholder.month': 'MM',
  'datepicker.placeholder.year': 'YY',
  'datepicker.placeholder.hour': 'HH',
  'datepicker.placeholder.minute': 'MM',
  'datepicker.placeholder.second': 'SS',
  'common.loading': 'جار التحميل...',
  'common.error': 'خطأ',
  'common.section-error': 'حدث خطأ في هذا القسم.',
  'common.retry': 'إعادة المحاولة',
  'common.warning': 'تحذير',
  'common.info': 'معلومات',
  'common.yes': 'نعم',
  'common.no': 'لا',
  'common.select-option': 'اختر خيارًا',
  'common.none': 'لا شيء',
  'common.other': 'أخرى',
  'common.breakdown': 'التفصيل',
  'common.na': 'لا يوجد',
  'common.unknown': 'غير معروف',
  'common.unknown-error': 'خطأ غير معروف',
  'common.all': 'الكل',
  'common.select-all': 'تحديد الكل',
  'common.n-types': 'عدد الأنواع: {count}',
  'common.select-item': 'اختر {item}',
  'common.header': 'العنوان',
  'common.days': 'الأيام',
  'common.week': 'الأسبوع',
  'common.weeks': 'أسابيع',
  'common.month': 'الشهر',
  'common.months': 'الأشهر',
  'common.year': 'السنة',
  'common.years': 'السنوات',
  'common.quarter': 'ربع سنة',
  'common.quarters': 'أرباع',
  'common.best': 'الأفضل',
  'common.worst': 'الأسوأ',
  'common.trade': 'صفقة',
  'common.trades': 'صفقات',
  'common.enabled': 'مفعل',
  'common.disabled': 'معطّل',
  'common.color.gray': 'الرمادي',
  'common.color.red': 'الأحمر',
  'common.color.orange': 'برتقالي',
  'common.color.yellow': 'الأصفر',
  'common.color.label': 'اللون',
  'common.color.default': 'الافتراضي',
  'common.day.monday': 'الاثنين',
  'common.day.tuesday': 'الثلاثاء',
  'common.day.wednesday': 'الأربعاء',
  'common.day.thursday': 'الخميس',
  'common.day.friday': 'الجمعة',
  'common.day.saturday': 'السبت',
  'common.day.sunday': 'الأحد',
  'common.day.all-week': 'طوال الأسبوع',
  'common.month.january': 'يناير',
  'common.month.february': 'فبراير',
  'common.month.march': 'مارس',
  'common.month.april': 'أبريل',
  'common.month.may': 'مايو',
  'common.month.june': 'يونيو',
  'common.month.july': 'يوليو',
  'common.month.august': 'أغسطس',
  'common.month.september': 'سبتمبر',
  'common.month.october': 'أكتوبر',
  'common.month.november': 'نوفمبر',
  'common.month.december': 'ديسمبر',
  'common.score.poor': 'ضعيف',
  'common.score.below-average': 'دون المتوسط',
  'common.score.average': 'المتوسط',
  'common.score.strong': 'قوي',
  'common.score.excellent': 'ممتاز',
  'chart.tooltip.pnl': 'P&L',
  'chart.tooltip.peak-equity': 'أعلى ربح وخسارة محقّقين',
  'chart.tooltip.episode-start': 'بداية الحلقة',
  'chart.tooltip.underwater-days': 'مدة البقاء دون القمة السابقة',
  'chart.tooltip.underwater-trades': 'الصفقات تحت الماء',
  'chart.tooltip.drawdown-amount': 'المبلغ',
  'chart.tooltip.drawdown-percent': 'نسبة التراجع من {basis}',
  'chart.tooltip.percent-basis': 'أساس النسبة المئوية',
  'chart.tooltip.trade-pnl': 'ربح وخسارة الصفقة',
  'chart.tooltip.accounts-list': '{accounts}',
  'chart.tooltip.more-accounts': '+{count} أكثر',
  'chart.loading': 'جارٍ تحميل المخطط...',
  'chart.label.pnl': 'P&L',
  'chart.legend.entry': 'الدخول',
  'chart.legend.exit': 'الخروج',
  'chart.legend.trade': 'الصفقة',
  'calendar.day.mon': 'اثن',
  'calendar.day.tue': 'ثلا',
  'calendar.day.wed': 'أرب',
  'calendar.day.thu': 'خمس',
  'calendar.day.fri': 'جمع',
  'calendar.day.sat': 'سبت',
  'calendar.day.sun': 'أحد',
  'calendar.month.jan': 'يناير',
  'calendar.month.feb': 'فبراير',
  'calendar.month.mar': 'مارس',
  'calendar.month.apr': 'أبريل',
  'calendar.month.may': 'مايو',
  'calendar.month.jun': 'يونيو',
  'calendar.month.jul': 'يوليو',
  'calendar.month.aug': 'أغسطس',
  'calendar.month.sep': 'سبتمبر',
  'calendar.month.oct': 'أكتوبر',
  'calendar.month.nov': 'نوفمبر',
  'calendar.month.dec': 'ديسمبر',
  'calendar.legend.less': 'أقل',
  'calendar.legend.more': 'المزيد',
  'settings.ftp.title': 'بيانات اعتماد FTP',
  'settings.ftp.title-metatrader': 'بيانات اعتماد FTP لـ MetaTrader',
  'settings.ftp.loading': 'جارٍ تحميل بيانات اعتماد FTP...',
  'settings.ftp.info-message':
    'استخدم بيانات الاعتماد هذه لضبط إعدادات النشر عبر FTP في MetaTrader:',
  'settings.ftp.label.server': 'خادم FTP:',
  'settings.ftp.label.login': 'اسم دخول FTP:',
  'settings.ftp.label.password': 'كلمة مرور FTP:',
  'settings.ftp.aria.copy-server': 'نسخ خادم FTP',
  'settings.ftp.aria.copy-login': 'نسخ تسجيل الدخول إلى FTP',
  'settings.ftp.aria.copy-password': 'نسخ كلمة المرور',
  'settings.ftp.aria.password-unavailable': 'كلمة المرور غير متاحة للنسخ',
  'settings.ftp.aria.password-hidden': 'كلمة المرور مخفية',
  'settings.ftp.aria.hide-password': 'إخفاء كلمة المرور',
  'settings.ftp.aria.show-password': 'عرض كلمة المرور',
  'settings.ftp.notice.password-masked':
    'كلمة المرور مخزنة، لكنها غير متاحة للعرض أو النسخ. أعد تعيينها للحصول على كلمة مرور جديدة.',
  'settings.ftp.notice.password-save':
    'احفظ كلمة المرور هذه بأمان؛ فلن يمكنك استعادتها لاحقًا.',
  'settings.ftp.button.reset': 'إعادة تعيين كلمة مرور FTP',
  'settings.ftp.button.resetting': 'جارٍ إعادة تعيين كلمة المرور...',
  'settings.ftp.reset-hint': 'انقر على هذا الزر لإنشاء كلمة مرور FTP جديدة.',
  'settings.ftp.instructions.title': 'تعليمات إعداد MetaTrader 4:',
  'settings.ftp.instructions.step1': 'افتح MetaTrader 4 (MT4)',
  'settings.ftp.instructions.step2': 'انقر على قائمة "الأدوات" في الأعلى',
  'settings.ftp.instructions.step3': 'اختر "الخيارات"',
  'settings.ftp.instructions.step4':
    'انتقل إلى تبويب «FTP»، ثم أدخل خادم FTP واسم الدخول وكلمة المرور الموضحة أعلاه',
  'settings.ftp.instructions.step5': 'فعّل «الوضع السلبي»',
  'settings.ftp.instructions.step6':
    'فعّل النشر التلقائي للتقارير عبر FTP واضبط فترة التحديث على 60 دقيقة',
  'settings.ftp.no-credentials':
    'لم يُعثر على بيانات اعتماد FTP. انقر «إنشاء بيانات اعتماد FTP» في القسم أعلاه لإنشائها.',
  'settings.ftp.error.reset-failed': 'تعذّرت إعادة تعيين كلمة المرور',
  'settings.auth.sign-in-up': 'تسجيل الدخول / التسجيل',
  'settings.auth.sign-out': 'تسجيل الخروج',
  'settings.auth.your-plan': 'خطتك',
  'settings.auth.status-signed-in': 'تم تسجيل الدخول',
  'settings.auth.not-signed-in': 'لم يتم تسجيل الدخول',
  'settings.auth.signed-out-desc':
    'سجّل الدخول لاستخدام Trade Sync وTrade Import وEconomic Calendar وMCP.',
  'settings.auth.plan-includes-pro': 'مضمّن في Pro',
  'settings.auth.plan-includes-free': 'مضمّن في Free',
  'settings.auth.first-trade-import':
    '{tradeImport} · الاستيراد الأول مجاني، وبعده يلزم Pro',
  'settings.auth.plan-includes-enterprise': 'مضمّن في Enterprise',
  'settings.auth.manage-subscription': 'إدارة الاشتراك',
  'payment-recovery.grace':
    'فشل الدفع. يظل Pro نشطًا حتى {date}. حدّث طريقة الدفع للاحتفاظ بـ Pro.',
  'payment-recovery.no-access': 'فشل الدفع. حدّث بطاقتك لاستعادة Pro.',
  'payment-recovery.paused':
    'اشتراكك متوقف مؤقتًا لأن الدفع لم يكتمل. حدّث طريقة الدفع لاستئناف Pro.',
  'payment-recovery.action': 'تحديث طريقة الدفع',
  'payment-recovery.home-notice': 'فشل الدفع. ينتهي Pro في {date}.',
  'payment-recovery.home-notice-action': 'إصلاح الدفع',
  'settings.tab.journal-setup': 'دفتر التداول',
  'settings.page.reviews.title': 'تخطيطات المراجعة والأهداف وقوائم التحقق',
  'settings.page.reviews.desc':
    'افتح إعدادات المراجعة كاملة للتخطيطات والأهداف المتكررة وقوائم التحقق.',
  'settings.page.trade-sync.desc':
    'افتح مزودي مزامنة الوسطاء وبيانات اعتماد FTP وإدارة الحسابات والتشخيصات وتفضيلات إشعارات المزامنة.',
  'settings.page.advanced.desc':
    'مجلد دفتر التداول وصيانة مسارات الصور والنسخ الاحتياطي للإعدادات والاستيراد والتصدير وإعادة التعيين.',
  'settings.page.mcp-access.desc':
    'اسمح لتطبيقات الذكاء الاصطناعي التي تربطها عبر MCP باستخدام هذا المخزن، واختر ما يحتاج إلى موافقتك، وراجع نشاط الوكلاء.',
  'settings.reviews.template-builder': 'منشئ التخطيط',
  'settings.reviews.template-builder-desc':
    'أنشئ تخطيطاتك وعدّلها وأدرها بصريًا. يتيح لك عرض منشئ التخطيط سحب الأقسام وإفلاتها، وضبط الخيارات، ومعاينة التخطيط مباشرةً.',
  'settings.reviews.open-builder': 'افتح منشئ التخطيط',
  'settings.reviews.open-location': 'فتح ملاحظات المراجعة في',
  'settings.reviews.open-location-desc':
    'تُبقي اللوحة على اليمين عرضك الحالي ظاهرًا بجانب المراجعة.',
  'settings.reviews.open-location.tab': 'علامة تبويب جديدة',
  'settings.reviews.open-location.right-pane': 'لوحة على اليمين',
  'settings.general.review-links-new-tab':
    'فتح روابط أداة المراجعة في تبويبات جديدة',
  'settings.general.review-links-new-tab-desc':
    'عند إيقاف التشغيل، تحل الروابط محل التبويب الحالي.',
  'settings.reviews.recurring-goals': 'الأهداف المتكررة',
  'settings.reviews.recurring-goals-desc':
    'حدّد أهدافًا تظهر تلقائيًا في كل مراجعة جديدة. تُنسخ عند إنشاء المراجعة ويمكن تعديلها في كل مراجعة على حدة.',
  'settings.reviews.daily-goals': 'الأهداف اليومية',
  'settings.reviews.daily-goal-placeholder': 'أضف هدفا يوميا متكررا...',
  'settings.reviews.weekly-goals': 'الأهداف الأسبوعية',
  'settings.reviews.weekly-goal-placeholder': 'أضف هدفا أسبوعيا متكررا...',
  'settings.reviews.checklist': 'قائمة تحقق DRC',
  'settings.reviews.checklist-desc':
    'حدّد عناصر قائمة التحقق التي تظهر تلقائيًا في كل بطاقة تقرير يومية جديدة. تُنسخ إلى كل DRC عند إنشائها، ويمكن تعديلها لكل يوم على حدة.',
  'settings.reviews.checklist-placeholder': 'أضف عنصر قائمة تحقق...',
  'settings.reviews.weekly-checklist': 'قائمة التحقق الأسبوعية',
  'settings.reviews.weekly-checklist-desc':
    'حدّد عناصر قائمة تحقق تظهر تلقائيًا في كل مراجعة أسبوعية جديدة. تُنسخ عند إنشاء كل مراجعة ويمكن تعديلها لكل أسبوع.',
  'settings.reviews.weekly-checklist-placeholder':
    'إضافة عنصر إلى قائمة التحقق الأسبوعية...',
  'settings.reviews.auto-create': 'إنشاء المراجعات تلقائيًا',
  'settings.reviews.global-auto-create': 'الإنشاء التلقائي العام للمراجعات',
  'settings.reviews.global-auto-create-desc':
    'إنشاء المراجعة تلقائيًا عند تسجيل أول صفقة في الفترة المقابلة. ينطبق ذلك على المراجعات اليومية والأسبوعية والشهرية وربع السنوية والسنوية.',
  'settings.reviews.auto-create-drc-nav-desc':
    'إنشاء بطاقة تقرير يومية جديدة تلقائيًا عند الانتقال إلى يوم لا توجد له بطاقة',
  'settings.reviews.auto-create-weekly-nav-desc':
    'إنشاء مراجعة أسبوعية جديدة تلقائيًا عند الانتقال إلى أسبوع لا توجد له مراجعة',
  'settings.reviews.auto-create-monthly-nav-desc':
    'إنشاء مراجعة شهرية جديدة تلقائيًا عند الانتقال إلى شهر لا توجد له مراجعة',
  'settings.reviews.auto-create-quarterly-nav-desc':
    'إنشاء مراجعة ربع سنوية جديدة تلقائيًا عند الانتقال إلى ربع سنة لا توجد له مراجعة',
  'settings.reviews.auto-create-yearly-nav-desc':
    'إنشاء مراجعة سنوية جديدة تلقائيًا عند الانتقال إلى سنة لا توجد لها مراجعة',
  'settings.reviews.notice.builder-not-found':
    'تعذّر العثور على أمر منشئ التخطيط',
  'library.type.drc': 'DRC',
  'library.type.weekly': 'الأسبوعي',
  'library.type.monthly': 'شهريا',
  'library.type.quarterly': 'الربع سنوي',
  'library.type.yearly': 'سنويا',
  'library.type.trade': 'الصفقة',
  'library.error.invalid-share-code': 'رمز المشاركة غير الصحيح',
  'library.notice.import-success': 'تم استيراد التخطيط "{name}" بنجاح!',
  'library.error.import-failed': 'فشل في استيراد التخطيط',
  'library.notice.select-template': 'يرجى اختيار تخطيط للتصدير',
  'library.notice.template-not-found': 'التخطيط غير موجود',
  'library.notice.code-generated': 'تم إنشاء رمز المشاركة!',
  'library.error.export-failed': 'فشل تصدير التخطيط',
  'library.error.export-too-large':
    'هذا التخطيط كبير جدا بحيث لا يمكن تصديره كرمز مشاركة.',
  'library.notice.copied': 'تم نسخ رمز المشاركة إلى الحافظة!',
  'library.error.copy-failed': 'فشل في النسخ إلى الحافظة',
  'library.title.import': 'استيراد تخطيط',
  'library.desc.import': 'الصق رمز مشاركة JRT لاستيراد تخطيط من مستخدم آخر.',
  'library.label.share-code': 'رمز المشاركة',
  'library.placeholder.import-code': 'الصق رمز مشاركة JRT-... هنا',
  'library.button.validating': 'جارٍ التحقق...',
  'library.button.validate': 'تحقق',
  'library.button.import': 'استيراد التخطيط',
  'library.preview.valid': 'التخطيط الصحيح',
  'library.preview.invalid': 'رمز مشاركة غير صالح',
  'library.title.export': 'تصدير تخطيط',
  'library.desc.export': 'اختر تخطيطا لإنشاء رمز مشاركة يمكن للآخرين استيراده.',
  'library.empty.title': 'لا توجد تخطيطات مخصصة للتصدير.',
  'library.empty.hint':
    'أنشئ تخطيطا مخصصا في تبويب المراجعة أو الصفقة أولا، ثم عد هنا لمشاركته.',
  'library.label.select-template': 'اختيار التخطيط',
  'library.option.select-template': '-- اختر تخطيطا --',
  'library.button.generate-code': 'توليد كود المشاركة',
  'library.button.copy-code': 'نسخ إلى الحافظة',
  'shared.empty-state.message': 'لا توجد بيانات متاحة',
  'account.settings.modal.title': 'إعدادات لوحة تحكم الحساب',
  'account.settings.notice.name-empty': 'لا يمكن أن يكون اسم نوع الحساب فارغا',
  'account.settings.notice.type-exists': 'نوع الحساب «{name}» موجود بالفعل',
  'account.settings.notice.reserved-name': '«{name}» اسم محجوز لنوع حساب',
  'account.settings.notice.type-added': 'أُضيف نوع الحساب «{name}» بنجاح',
  'account.settings.notice.add-error': 'خطأ أثناء إضافة نوع الحساب.',
  'account.settings.notice.cannot-delete-archived':
    'لا يمكن حذف نوع الحساب «مؤرشف»، لأنه محجوز لأرشفة الحسابات',
  'account.settings.notice.analyze-error': 'خطأ أثناء تحليل استخدام نوع الحساب',
  'account.settings.notice.cannot-delete-has-accounts':
    'لا يمكن حذف «{name}» لارتباط {count} حساب به. ستتوفر ميزة الترحيل قريبًا.',
  'account.settings.notice.saved': 'حُفظت إعدادات لوحة معلومات الحسابات بنجاح',
  'account.settings.notice.save-error': 'خطأ في حفظ الإعدادات.',
  'account.settings.notice.migration-target-required':
    'يرجى اختيار نوع الحساب المستهدف لإعادة التعيين',
  'account.settings.notice.migration-failed': 'فشل الترحيل.',
  'account.settings.notice.type-deleted': 'حُذف نوع الحساب «{name}» بنجاح',
  'account.settings.notice.type-deleted-with-cleanup':
    'حُذف نوع الحساب «{name}» بنجاح (العناصر المنظفة: {actions})',
  'account.settings.notice.migration-error': 'خطأ أثناء الترحيل.',
  'account.settings.notice.delete-error': 'خطأ أثناء حذف نوع الحساب.',
  'account.settings.notice.migration-no-targets':
    'لا يمكن ترحيل الحسابات لعدم توفر نوع حساب آخر. أنشئ نوع حساب جديدًا أولًا.',
  'account.settings.notice.type-deleted-migrated':
    'تم حذف نوع الحساب "{name}" بنجاح. الحسابات ({count}): {action}',
  'account.settings.operation.type-deletion': 'حذف نوع الحساب',
  'account.settings.migration.error.target-required':
    'نوع الحساب الهدف مطلوب لإعادة التعيين',
  'account.settings.migration.error.invalid-option': 'خيار ترحيل غير صالح',
  'account.settings.unnamed-account': 'حساب بلا اسم',
  'account.settings.migration.title': 'ترحيل الحسابات قبل الحذف',
  'account.settings.migration.warning':
    'أنت على وشك حذف "{name}" المرتبط به {count} من الحسابات.',
  'account.settings.migration.instruction':
    'يجب التعامل مع هذه الحسابات قبل حذف نوع الحساب:',
  'account.settings.migration.more-accounts': '... و{count} أخرى',
  'account.settings.migration.choose-option':
    'اختر كيفية التعامل مع هذه الحسابات:',
  'account.settings.migration.option.reassign.title':
    'إعادة التعيين إلى نوع مختلف',
  'account.settings.migration.option.reassign.desc':
    'نقل جميع الحسابات إلى نوع حساب آخر',
  'account.settings.migration.target-type.label': 'نوع الحساب المستهدف:',
  'account.settings.migration.option.archive.title': 'أرشفة الحسابات',
  'account.settings.migration.option.archive.desc':
    'نقل جميع الحسابات إلى حالة «مؤرشف»',
  'account.settings.migration.option.delete.title': 'وضع علامة للحذف',
  'account.settings.migration.option.delete.desc':
    'ضع علامة على جميع الحسابات كمحذوفة',
  'account.settings.migration.button.migrate': 'ترحيل الحسابات وحذف النوع',
  'account.settings.migration.button.migrating': 'جارٍ الترحيل...',
  'account.settings.migration.action.reassigned': 'أُعيد تعيينها إلى "{target}"',
  'account.settings.migration.action.archived': 'نُقلت إلى حالة الأرشفة',
  'account.settings.migration.action.deleted': 'تم وضع علامة للحذف',
  'account.settings.delete.title': 'حذف نوع الحساب',
  'account.settings.delete.confirm-question':
    'هل تريد بالتأكيد حذف نوع الحساب «{name}»؟',
  'account.settings.delete.impact-analysis': 'تحليل التأثير:',
  'account.settings.delete.affected-accounts':
    '⚠️ الحسابات المتأثرة ({count}):',
  'account.settings.delete.migration-notice':
    'ملاحظة: يجب إعادة تعيين هذه الحسابات إلى نوع حساب آخر قبل متابعة الحذف.',
  'account.settings.delete.no-affected':
    '✅ لا توجد حسابات تستخدم هذا النوع من الحسابات',
  'account.settings.delete.cleanup-title': 'الإعدادات التي سيتم تنظيفها:',
  'account.settings.delete.cleanup.excluded':
    '✓ أُزيل من أنواع الحسابات المستبعدة',
  'account.settings.delete.cleanup.order': '✓ أُزيل من ترتيب العرض',
  'account.settings.delete.cleanup.withdrawals': '✓ أُزيل من إعدادات السحب',
  'account.settings.delete.cleanup.none': 'لا حاجة لتنظيف الإعدادات',
  'account.settings.delete.button.setup-migration': 'إعداد الترحيل',
  'account.settings.delete.button.delete': 'حذف نوع الحساب',
  'account.settings.delete.button.deleting': 'جارٍ الحذف...',
  'account.settings.section.available-types.title': 'أنواع الحسابات المتاحة',
  'account.settings.section.available-types.desc':
    'أنواع الحسابات الموجودة حاليًا في نظامك.',
  'account.settings.section.available-types.placeholder':
    'أدخل اسم نوع الحساب...',
  'account.settings.section.available-types.add-aria': 'إضافة نوع حساب جديد',
  'account.settings.section.available-types.delete-aria': 'حذف {name}',
  'account.settings.section.available-types.empty':
    'لم تُعرّف أنواع حسابات مخصصة.',
  'account.settings.section.challenge-stages.title': 'مراحل التحدي',
  'account.settings.section.challenge-stages.desc':
    'نوع الحساب الذي يُطبّق عند وصول التحدي إلى هذه المرحلة.',
  'account.settings.section.challenge-stages.no-change': 'لا تغيير',
  'account.settings.section.challenge-stages.aria': 'نوع الحساب لـ {stage}',
  'account.settings.section.inclusion.title': 'أنواع حسابات لوحة المعلومات',
  'account.settings.section.inclusion.desc':
    'اختر أنواع الحسابات التي تظهر في إحصاءات لوحة المعلومات، وما إذا كانت السحوبات تُحتسب، وترتيب عرض الأنواع.',
  'account.settings.section.inclusion.include-dashboard':
    'ضمن إحصائيات لوحة المعلومات',
  'account.settings.section.inclusion.include-withdrawals': 'السحوبات',
  'account.settings.section.inclusion.empty': 'لا تتوفر أنواع حسابات لضبطها.',
  'account.settings.section.order.move-up': 'نقل لأعلى',
  'account.settings.section.order.move-down': 'نقل لأسفل',
  'account.settings.button.save': 'حفظ الإعدادات',
  'account.settings.button.saving': 'جارٍ الحفظ...',
  'backend.title': 'مزامنة الصفقات',
  'backend.description':
    'أعدّ مزامنة الصفقات للوسطاء المدعومين لتحديث مخزنك تلقائيًا.',
  'trade-sync.gate.pro.description':
    'مزامنة الصفقات ميزة ضمن Pro. رقِّ حسابك للمتابعة.',
  'trade-sync.quick.started': 'جارٍ مزامنة مصادر الصفقات المفعّلة…',
  'trade-sync.quick.running': 'جارٍ المزامنة…',
  'trade-sync.quick.offline':
    'مزامنة الصفقات تتطلب اتصالا بالإنترنت. حاول مرة أخرى عندما تكون متصلا.',
  'trade-sync.quick.no-sources':
    'لم يُعثر على مصادر مفعّلة لمزامنة الصفقات. اضبط مزامنة الصفقات في الإعدادات.',
  'trade-sync.quick.not-ready':
    'لا توجد مصادر مفعّلة لمزامنة الصفقات جاهزة الآن. انتظر انتهاء المزامنة الجارية أو تحقّق من إعدادات مزامنة الصفقات.',
  'trade-sync.quick.mapping-required':
    'استُوردت أو حُدّثت {imported} صفقة. أكمل ربط الحسابات لـ {providers} في الإعدادات → مزامنة الصفقات، ثم حاول مجددًا.',
  'trade-sync.quick.complete':
    'اكتملت مزامنة الصفقات: تمت مزامنة {sources} من المصادر، واستُوردت أو حُدّثت {imported} صفقة.',
  'trade-sync.quick.partial':
    'انتهت مزامنة الصفقات مع وجود مشكلات: اكتمل {completed} من أصل {total} من المصادر، وتم استيراد أو تحديث {imported} صفقة.',
  'trade-sync.quick.failed':
    'تعذّر إكمال مزامنة الصفقات لـ {sources} من المصادر. راجع إعدادات مزامنة الصفقات وحاول مرة أخرى.',
  'trade-sync.gate.feature-unavailable.title': 'ميزة غير متاحة',
  'trade-sync.gate.feature-unavailable.description':
    'ميزة المزامنة هذه غير مفعّلة لحسابك في Pro. حدّث حالة الحساب أو تواصل مع الدعم إذا استمرت المشكلة.',
  'trade-sync.trial.title': 'أتمتة دفتر تداولك',
  'trade-sync.trial.description': 'وفّر حتى 7 ساعات أسبوعيًا مع Journalit Pro.',
  'trade-sync.trial.cta': 'ابدأ تجربة مجانية لمدة 14 يوما',
  'trade-sync.trial.existing-subscriber': 'مشترك بالفعل؟ سجّل الدخول',
  'trade-sync.trial.eligibility': 'التجربة المجانية متاحة للمشتركين الجدد فقط.',
  'premium.gate.cta.continue-pro': 'تابع إلى PRO',
  'premium.gate.cta.refresh': 'تحديث الحالة',
  'premium.gate.offline': 'يبدو أنك غير متصل. التفعيل يتطلب الإنترنت.',
  'premium.gate.not-pro-yet':
    'لقد سجّلت الدخول، لكن حسابك ليس على خطة PRO بعد. رقِّ حسابك ثم حدّث الحالة.',
  'backend.status.connected': 'متصل',
  'backend.status.disconnected': 'غير متصل',
  'backend.status.checking': 'أتحقق...',
  'backend.register.title': 'تسجيل المخزن',
  'backend.register.description':
    'تسجيل هذا المخزن في خادم Journalit لإتاحة المزامنة',
  'backend.register.button': 'تسجيل المخزن',
  'backend.register.registering': 'التسجيل...',
  'backend.ftp.title': 'اعتمادات FTP',
  'backend.ftp.description':
    'إنشاء بيانات اعتماد FTP لرفع تقارير MetaTrader . سيتم إنشاء اسم مستخدم فريد تلقائيا.',
  'backend.ftp.create-button': 'إنشاء بيانات اعتماد FTP',
  'backend.ftp.creating': 'جارٍ الإنشاء...',
  'backend.sync.auto-sync': 'تفعيل المزامنة التلقائية',
  'backend.sync.auto-sync-desc': 'مزامنة الصفقات تلقائيًا من خادم Journalit',
  'backend.sync.auto-sync-info':
    'تتحقق المزامنة التلقائية من وجود صفقات جديدة كل ساعة',
  'backend.sync.auto-sync-aria': 'تفعيل المزامنة التلقائية',
  'backend.sync.syncing': 'جارٍ المزامنة...',
  'backend.sync.last-result': 'آخر نتيجة مزامنة',
  'backend.sync.synced-trades':
    'تمت مزامنة {trades} الصفقات ({files} ملفات جديدة)',
  'backend.sync.no-new-trades': 'لا توجد صفقات جديدة للمزامنة',
  'backend.sync.status': 'حالة المزامنة',
  'backend.sync.last-sync': 'آخر مزامنة',
  'backend.sync.total-syncs': 'إجمالي عمليات المزامنة',
  'backend.sync.never': 'أبدًا',
  'backend.sync.invalid-date': 'تاريخ غير صالح',
  'backend.notice.vault-registered': 'المخزن مسجل في خادم التداول',
  'backend.notice.sync-cancelled': '⏹️ أُلغيت المزامنة',
  'backend.notice.sync-in-progress': 'المزامنة جارية بالفعل',
  'backend.notice.account-info-failed': 'فشل في الحصول على معلومات الحساب',
  'backend.notice.sync-batch-progress':
    '⏳ جارٍ مزامنة الدفعة: {count} صفقة (اكتمل {progress}٪، والمتبقي {remaining})',
  'backend.notice.all-trades-synced': 'جميع {count} الصفقات متزامنة بالفعل',
  'backend.notice.account-created': 'تم إنشاء حساب: {name}',
  'backend.notice.batch-complete':
    '⏳ اكتملت الدفعة: {processed}/{total} صفقات ({progress}٪). متابع...',
  'backend.notice.sync-complete':
    'اكتملت المزامنة: تمت معالجة {total} صفقة ({newFiles} جديدة، {updated} محدّثة) عبر {accounts} حساب',
  'backend.notice.sync-complete-no-trades':
    'اكتملت المزامنة؛ لم يُعثر على صفقات جديدة',
  'backend.notice.sync-failed': 'فشلت المزامنة.',
  'backend.accounts.linked': 'حسابات MT المرتبطة',
  'backend.accounts.linked-desc':
    'MetaTrader الحسابات التي تم اكتشافها من خلال التقارير المتزامنة',
  'backend.accounts.server-disconnected':
    'الخادم غير متصل. تحقّق من حالة الاتصال.',
  'backend.accounts.loading': 'جارٍ تحميل الحسابات...',
  'backend.accounts.no-accounts': 'لم يتم العثور على أي حسابات.',
  'backend.accounts.sync-to-detect': 'زامن بعض الصفقات لاكتشاف الحسابات.',
  'backend.accounts.connect-to-see':
    'اتصل بالخادم ومزامنة الصفقات لرؤية الحسابات.',
  'backend.accounts.account-id': 'معرف الحساب',
  'backend.accounts.broker': 'وسيط',
  'backend.accounts.first-seen': 'أول ظهور',
  'backend.accounts.last-seen': 'آخر ظهور',
  'backend.accounts.refresh': 'تحديث الحسابات',
  'backend.accounts.unlink-title': 'فك ربط حساب MetaTrader',
  'backend.accounts.unlink': 'فك الربط',
  'backend.accounts.unlink-confirm':
    'هل تريد فك ارتباط حساب MetaTrader ‏{accountId}؟ سيختفي من مزامنة الصفقات، وستُتخطّى عمليات استيراده المستقبلية حتى تعيد ربطه.',
  'backend.accounts.unlink-success': 'تم فك ربط حساب MetaTrader',
  'backend.accounts.relink': 'إعادة الربط',
  'backend.accounts.relink-success': 'تمت إعادة ربط حساب MetaTrader',
  'backend.accounts.ignored.title': 'الحسابات غير المرتبطة',
  'backend.accounts.ignored.empty': 'لا توجد حسابات غير مرتبطة.',
  'backend.accounts.ignored-at': 'غير مرتبط',
  'backend.cards.connection.title': 'الاتصال',
  'backend.cards.connection.refresh': 'تحديث',
  'backend.cards.sync.title': 'حالة المزامنة',
  'backend.cards.sync.last-sync': 'آخر مزامنة',
  'backend.cards.sync.total': 'إجمالي عمليات المزامنة',
  'backend.cards.sync.button': 'زامن الآن',
  'backend.cards.sync.cancel': 'إلغاء المزامنة',
  'backend.cards.accounts.title': 'الحسابات',
  'backend.cards.accounts.linked': 'الحسابات المرتبطة',
  'backend.cards.accounts.manage': 'الإدارة',
  'backend.section.setup.title': 'الإعداد والتكوين',
  'backend.section.sync.title': 'إعدادات المزامنة',
  'backend.section.accounts.title': 'إدارة الحسابات',
  'backend.sync.just-now': 'الآن',
  'backend.sync.minutes-ago': 'منذ {count} دقيقة',
  'backend.sync.hours-ago': 'منذ {count} ساعة',
  'backend.sync.days-ago': 'منذ {count} أيام',
  'csv.button.export-template': 'تصدير القالب',
  'csv.button.delete-template': 'حذف القالب',
  'csv.button.import-another': 'استيراد ملف آخر',
  'csv.results.history-ready': 'تاريخ تداولك جاهز',
  'csv.results.completed-with-issues': 'اكتمل الاستيراد مع وجود مشكلات',
  'csv.results.failed': 'فشل الاستيراد',
  'csv.results.success.one':
    'الصفقات المستوردة بنجاح إلى الحساب {account}: {count}',
  'csv.results.success.few':
    'الصفقات المستوردة بنجاح إلى الحساب {account}: {count}',
  'csv.results.success.many':
    'الصفقات المستوردة بنجاح إلى الحساب {account}: {count}',
  'csv.results.success.other':
    'الصفقات المستوردة بنجاح إلى الحساب {account}: {count}',
  'csv.results.skipped.one':
    'الصفقات المكررة التي تم تخطيها (موجودة في المخزن): {count}',
  'csv.results.skipped.few':
    'الصفقات المكررة التي تم تخطيها (موجودة في المخزن): {count}',
  'csv.results.skipped.many':
    'الصفقات المكررة التي تم تخطيها (موجودة في المخزن): {count}',
  'csv.results.skipped.other':
    'الصفقات المكررة التي تم تخطيها (موجودة في المخزن): {count}',
  'csv.results.broker': 'وسيط: {broker}',
  'csv.results.errors-title': 'الأخطاء',
  'csv.results.discord-note':
    'اختياري: إذا احتجت إلى مساعدة، انقر «نسخ التقرير» والصقه في Discord.',
  'csv.errors.copy-report': 'نسخ التقرير',
  'csv.errors.copied': 'تم النسخ',
  'csv.errors.rows': 'الصفوف: {rows}',
  'csv.errors.raw-errors-limit': 'عرض أول {shown} من {total} الأخطاء',
  'csv.report.top-issues': 'أهم القضايا:',
  'csv.date-format.auto-detect': 'الكشف التلقائي (موصى به لصيغ ISO/القياسية)',
  'csv.date-format.us-date':
    'تاريخ أمريكي: 12/25/2024 (Schwab وFidelity وE*TRADE)',
  'csv.date-format.us-datetime':
    'تاريخ ووقت أمريكيان: 12/25/2024 14:30:00 (Webull)',
  'csv.date-format.us-short': 'تاريخ أمريكي مختصر: 1/5/2024 (TradeZero)',
  'csv.date-format.us-short-datetime':
    'تاريخ ووقت أمريكي مختصران: 1/5/2024 14:30:00',
  'csv.date-format.iso-datetime':
    'تاريخ ووقت ISO: 2024-12-25 14:30:00 (Tradovate)',
  'csv.date-format.iso-date': 'تاريخ ISO: 2024-12-25 (Interactive Brokers)',
  'csv.date-format.eu-date':
    'تاريخ الاتحاد الأوروبي: 25/12/2024 (اليوم/الشهر/السنة)',
  'csv.date-format.eu-datetime': 'تاريخ ووقت أوروبيان: 25/12/2024 14:30:00',
  'csv.date-format.eu-dash': 'تنسيق أوروبي بشرطات: 25-12-2024',
  'csv.date-format.eu-dash-datetime':
    'تاريخ ووقت أوروبيان بشرطات: 25-12-2024 14:30:00',
  'upgrade.title': 'الترقية إلى Pro',
  'upgrade.plan-message': 'افتح جميع ميزات Pro في Journalit.',
  'upgrade.feature-message':
    'ميزة {featureName} متاحة ضمن Pro. رقِّ حسابك لفتح الميزات والأتمتة المتقدمة.',
  'upgrade.benefits-title': 'تشمل ميزات Pro:',
  'upgrade.prop-profiles.message-firms':
    'يحتفظ Journalit بقواعد {count} من شركات التداول المموّل جاهزةً لملء بيانات التحدي مسبقًا.',
  'upgrade.prop-profiles.message-firm':
    'قواعد تحديات {firm} جاهزة في Journalit لملء البيانات مسبقًا.',
  'upgrade.prop-profiles.message':
    'يحتفظ Journalit بقواعد شركات التداول المموّل جاهزةً لملء بيانات التحدي مسبقًا.',
  'upgrade.prop-profiles.message-updates':
    'اربط تحديك بقواعد الشركة المنشورة، وسيخبرك Journalit عندما تغيّرها الشركة.',
  'upgrade.prop-profiles.message-updates-firm':
    'اربط تحديك بقواعد {firm} المنشورة، وسيخبرك Journalit عندما تغيّرها {firm}.',
  'upgrade.prop-profiles.benefits-title': 'ما الذي يملؤه اشتراك Pro لك:',
  'upgrade.benefit.prop.rules':
    'حدود التراجع والخسائر اليومية، مباشرة من قواعد شركتك',
  'upgrade.benefit.prop.payout': 'حدود صرف الأرباح وشروط الأهلية',
  'upgrade.benefit.prop.phases': 'أهداف المرحلة والتقدم في التحدي الذي تختاره',
  'upgrade.benefit.prop.updates': 'تحديث القواعد عندما تغيرها شركتك',
  'upgrade.trial-notice':
    'احصل على تجربة مجانية لمدة أسبوعين لاستيراد جميع صفقاتك التاريخية وجرب جميع ميزات Pro بدون مخاطر.',
  'settings.account-linking.title': 'تغيير ربط الحساب',
  'settings.account-linking.description':
    'نقل جميع الصفقات من حساب MT إلى حساب مختلف في Obsidian',
  'settings.account-linking.source.title': 'حساب MT المصدر',
  'settings.account-linking.source.description':
    'اختر حساب MT الذي ترغب في نقل صفقاته',
  'settings.account-linking.source.placeholder': 'اختر حساب المصدر...',
  'settings.account-linking.target.title': 'حساب Obsidian المستهدف',
  'settings.account-linking.target.description':
    'اختر حساب Obsidian الذي تريد ربط الصفقات به',
  'settings.account-linking.target.placeholder': 'اختر الحساب المستهدف...',
  'settings.account-linking.button.processing': 'جارٍ التنفيذ...',
  'settings.account-linking.button.relink': 'إعادة ربط الحساب',
  'settings.account-linking.warning':
    'سيؤدي ذلك إلى تحديث جميع الصفقات المتزامنة من الحساب المصدر وربطها بالحساب المستهدف. لا يمكن التراجع عن هذه العملية.',
  'settings.account-linking.success.relinked':
    'أُعيد ربط {count} صفقة من {source} إلى {target} بنجاح',
  'settings.account-linking.error.select-both':
    'اختر حساب المصدر والحساب المستهدف.',
  'settings.account-linking.error.source-not-found': 'الحساب المصدر غير موجود',
  'settings.account-linking.error.target-not-found':
    'الحساب المستهدف غير موجود',
  'settings.account-linking.error.already-linked':
    'حساب MT هذا مرتبط بالفعل بحساب Obsidian المحدد',
  'settings.account-linking.error.service-manager': 'مدير الخدمات غير متاح',
  'settings.account-linking.error.backend-service': 'خدمة الخادم غير متاحة',
  'settings.account-linking.error.relink-failed': 'تعذّر إعادة ربط الحساب.',
  'account.type.demo': 'تجريبي',
  'account.type.evaluation': 'تقييم',
  'account.type.funded': 'مموّل',
  'account.type.archived': 'مؤرشف',
  'account-page.error.title': 'خطأ في تحميل الحساب',
  'account-page.error.not-found':
    'لم أتمكن من العثور على بيانات الحساب ل "{accountName}"',
  'account-page.error.not-found-sub':
    'يرجى التحقق مما إذا كان الحساب موجودا أو محاولة تحديث الصفحة.',
  'account-page.guide.empty.intro.title':
    'تعرض هذه الصفحة حسابًا واحدًا بالتفصيل',
  'account-page.guide.empty.intro.description':
    'استخدم صفحة الحساب لإدارة حساب واحد، وتسجيل أحداث الحساب، وفتح سجل الصفقات المصفى عندما ترغب في مراجعة الصفقات.',
  'account-page.guide.empty.edit-account.title':
    'تعديل الحساب يفتح إعدادات الحساب الكاملة',
  'account-page.guide.empty.edit-account.description':
    'استخدم هذا الزر لتغيير اسم الحساب، ونوعه، والعملة، وقواعد التراجع، وهدف الربح، والتكلفة الشهرية، والمزيد.',
  'account-page.guide.empty.add-event.title':
    'يسجّل «إضافة حدث» الإيداعات والسحوبات',
  'account-page.guide.empty.add-event.description':
    'استخدم هذا الزر كلما دخلت أو خرجت الأموال من الحساب خارج الصفقات العادية.',
  'account-page.guide.empty.transactions.title': 'تُسجّل الحركات النقدية هنا',
  'account-page.guide.empty.transactions.description':
    'يحتفظ هذا القسم بسجل لكل إيداع وسحب يدوي. في حساب تحدي شركة تداول مموّل، تُعرض هذه الحركات ضمن الدفعات. إذا كان السجل فارغًا، استخدم إضافة حدث لإنشاء أول إدخال.',
  'account-page.guide.empty.trade-log.title': 'افتح هذا الحساب في سجل الصفقات',
  'account-page.guide.empty.trade-log.description':
    'يفتح زر الترويسة هذا سجل الصفقات مع تحديد الحساب مسبقًا، لتبقى مراجعة الصفقات في عرض سجل الصفقات المخصص.',
  'account-page.guide.main.intro.title': 'هذه الصفحة هي تفصيل حسابك',
  'account-page.guide.main.intro.description':
    'استخدم صفحة الحساب لفهم حساب واحد بوضوح: تاريخ الرصيد، الأداء، حدود المخاطر، وحركات النقد.',
  'account-page.guide.main.balance-chart.title':
    'يعرض مخطط الرصيد أكثر من الرصيد وحده',
  'account-page.guide.main.balance-chart.description':
    'يعرض هذا المخطط تغيّرات الحساب بمرور الوقت، بما فيها الإيداعات والسحوبات، إضافة إلى حدود التراجع وأهداف الربح التي حددتها للحساب.',
  'account-page.guide.main.metrics.title': 'أداء هذا الحساب فقط',
  'account-page.guide.main.metrics.description':
    'الرصيد والربح والخسارة ونسبة الصفقات الرابحة وكل التكاليف لهذا الحساب وحده. تعرض حسابات التداول الممولة دفعات الأرباح بدلاً من صافي التدفق النقدي.',
  'account-page.guide.main.risk.title': 'يتم تتبع تقدم المخاطر بشكل منفصل هنا',
  'account-page.guide.main.risk.description':
    'مقدار ما استُخدم من حد التراجع، ومدى قربك من هدف الربح.',
  'account-page.guide.main.transactions.title':
    'تبقى حركات النقود في قسمها الخاص',
  'account-page.guide.main.transactions.description':
    'الإيداعات والسحوبات مع الرصيد بعد كل منها، منفصلة عن نتائج التداول. وتعرض حسابات التداول الممولة دفعات الأرباح هنا.',
  'account.monthly-returns.title': 'العوائد الشهرية',
  'account.monthly-returns.total': 'الإجمالي',
  'account.monthly-returns.view-trades': 'عرض صفقات {period}',
  'account.monthly-returns.unconverted':
    'غير مشمولة: حسابات {currencies} (لا يتوفر سعر صرف).',
  'account.monthly-returns.empty': 'لا توجد عوائد شهرية بعد.',
  'account.monthly-returns.empty-sub':
    'تظهر عندما يكون للحساب رأس مال وتُغلق صفقة.',
  'account.monthly-returns.error': 'تعذّر تحميل العوائد الشهرية.',
  'account-page.guide.main.monthly-returns.title': 'العوائد الشهرية',
  'account-page.guide.main.monthly-returns.description':
    'عائد كل شهر على رأس مال هذا الحساب. تُستبعد الإيداعات والسحوبات فلا تُحسب ربحًا أبدًا، ويجمع عمود الإجمالي الأشهر بشكل مركب. اختر شهرًا أو سنة لفتح صفقاتهما.',
  'account-dashboard.guide.main.monthly-returns.title': 'العوائد الشهرية',
  'account-dashboard.guide.main.monthly-returns.description':
    'العائد الشهري المجمّع للحسابات المحتسبة أعلاه، مرجّحًا برأس مال كل حساب. تُحوَّل الحسابات بعملات أخرى بسعر صرف اليوم. اختر شهرًا أو سنة لفتح صفقاتهما.',
  'account-page.guide.main.actions.title': 'الصفقات والأموال والإعدادات',
  'account-page.guide.main.actions.description':
    'افتح صفقات هذا الحساب في Trade Log، أو سجّل إيداعًا أو سحبًا بزر +، أو عدّل الحساب وقواعده.',
  'account-dashboard.title': 'الحسابات',
  'account-dashboard.copy-badge.base': 'الأساسي',
  'account-dashboard.copy-badge.copy': 'ناسخ',
  'account-dashboard.copy-badge.copied-by': 'تم النسخ بواسطة',
  'account-dashboard.copy-badge.copies-tooltip-masked': 'ينسخ {account}',
  'account-dashboard.copy-badge.copies-tooltip':
    'ينسخ {account} بمضاعف {multiplier}x',
  'account-dashboard.error.init':
    'لم يتم تهيئة AccountPageService بعد محاولات متعددة',
  'account-dashboard.error.loading': 'خطأ في تحميل الحسابات: {error}',
  'account-dashboard.error.retry':
    'خدمة AccountPageService غير جاهزة، أحاول بعد {delay}مللي ثانية (محاولة {attempt}/{max})',
  'account-dashboard.challenges.empty.title': 'لا توجد تحديات حتى الآن',
  'account-dashboard.challenges.empty.message':
    'تابع تحدي شركة التداول المموّل كحساب واحد بمراحله وقواعده ودفعاته.',
  'account-dashboard.challenges.empty.create': 'تحدي جديد',
  'account-dashboard.challenges.empty.setup': 'إعداد الحسابات الموجودة',
  'account-dashboard.empty.title': 'لم يُعثر على حسابات',
  'account-dashboard.empty.message': 'أنشئ حسابا لبدء تتبع أداء تداولك',
  'account-dashboard.section.empty': 'لا توجد حسابات {type}',
  'account-dashboard.section.empty-sub': 'أنشئ حسابا لرؤيته هنا',
  'account-dashboard.button.create-first': 'أنشئ حسابك الأول',
  'account-dashboard.action.create': 'أنشئ حسابا جديدا',
  'account-dashboard.action.settings': 'إعدادات الحسابات',
  'account-dashboard.weight-bar.aria': 'توزيع AUM حسب نوع الحساب',
  'account-dashboard.weight-bar.segment-aria':
    '{name}: {percent}٪ من إجمالي AUM',
  'account-dashboard.guide.empty.intro.title':
    'هذه الصفحة تحتفظ بجميع حساباتك في مكان واحد',
  'account-dashboard.guide.empty.intro.description':
    'استخدم الحسابات لرؤية جميع حساباتك معا. بمجرد وجود الحسابات، تصبح هذه الصفحة أسرع طريقة لمقارنتها.',
  'account-dashboard.guide.empty.state.title':
    'لا يوجد شيء هنا حتى الآن لأنه لا توجد حسابات',
  'account-dashboard.guide.empty.state.description':
    'تبقى لوحة المعلومات فارغة حتى تنشئ حسابك الأول. بعد ذلك، ستعرض إجماليات الحسابات وأقسامها واختصارات إلى صفحة كل حساب.',
  'account-dashboard.guide.empty.create.title': 'أنشئ حسابك الأول هنا',
  'account-dashboard.guide.empty.create.description':
    'انقر على هذا الزر لإنشاء أول حساب تريد Journalit تتبعه.',
  'account-dashboard.guide.main.intro.title': 'هذه حساباتك',
  'account-dashboard.guide.main.intro.description':
    'استخدم هذه الصفحة لمقارنة جميع حساباتك في مكان واحد. تبقى تحديات شركات التداول المموّل ضمن مجموعات الحسابات نفسها، مع عرض تقدّم المرحلة والقواعد مباشرة على كل بطاقة.',
  'account-dashboard.guide.main.aum-chart.title': 'AUM تعني الأصول تحت الإدارة',
  'account-dashboard.guide.main.aum-chart.description':
    'يعرض هذا المخطط القيمة المجمّعة لحساباتك بمرور الوقت. وإذا كانت لديك حسابات تحدٍ لشركات التداول المموّل، يظهر بجانبه سجل يوضح نسبة النجاح والتكاليف والدفعات والنتيجة الصافية.',
  'account-dashboard.guide.main.metrics.title':
    'تلخص هذه المقاييس جميع الحسابات الظاهرة',
  'account-dashboard.guide.main.metrics.description':
    'استخدم هذه الإحصائيات للحصول على لمحة سريعة على مستوى الحساب قبل التعمق في أنواع الحسابات أو الحسابات المحددة.',
  'account-dashboard.guide.main.mode-switch.title':
    'نظرة عامة والتحديات عرضان للحسابات نفسها',
  'account-dashboard.guide.main.mode-switch.description':
    'تحتفظ «نظرة عامة» بمخطط AUM وإجماليات المحفظة. انتقل إلى «التحديات» لعرض البيانات المالية لتحديات شركات التداول المموّل: نسبة النجاح والتكاليف ودفعات الأرباح ومواطن التعثر في المراحل لجميع حسابات التحديات.',
  'account-dashboard.guide.main.create-account.title':
    'يمكنك إنشاء حساب آخر من هنا في أي وقت',
  'account-dashboard.guide.main.create-account.description':
    'استخدم هذا الزر كلما أردت إضافة حساب جديد إلى لوحة التحكم.',
  'account-dashboard.guide.main.settings-types.title':
    'يمكنك إدارة أنواع الحسابات المتاحة من الإعدادات',
  'account-dashboard.guide.main.settings-types.description':
    'داخل الإعدادات، يمكنك إضافة أنواع حسابات مخصصة وإزالة القديمة إذا تغير سير عملك.',
  'account-dashboard.guide.main.settings-stages.title':
    'يمكن لمراحل التحدي تحديد نوع الحساب',
  'account-dashboard.guide.main.settings-stages.description':
    'اختر نوع الحساب الذي ينتقل إليه التحدي عند بلوغ التقييم أو التمويل التجريبي أو التمويل المباشر. اترك المرحلة دون تغيير للإبقاء على نوع الحساب الحالي.',
  'account-dashboard.guide.main.settings-inclusion.title':
    'الإعدادات يمكن أن تغير ما يحتسب في المجموع',
  'account-dashboard.guide.main.settings-inclusion.description':
    'يمكنك إخفاء أنواع الحسابات من إجماليات لوحة المعلومات دون حذفها، ويمكنك بشكل منفصل تحديد ما إذا كانت سحوباتهم لا تزال تحتسب.',
  'account-dashboard.guide.main.settings-order.title':
    'يتحكم هذا القسم في ترتيب مجموعات الحسابات',
  'account-dashboard.guide.main.settings-order.description':
    'استخدم هذه الأزرار لتحديد أنواع الحسابات التي تظهر أولا على لوحة التحكم.',
  'account-dashboard.guide.main.open-account.title':
    'افتح أي بطاقة حساب للاطلاع على التفاصيل',
  'account-dashboard.guide.main.open-account.description':
    'تُجمع الحسابات حسب النوع لتتمكن من مقارنة الحسابات المتشابهة. افتح أي بطاقة لعرض التفاصيل الكاملة؛ ومن هناك يتابع دليل صفحة الحساب.',
  'account-dashboard.guide.whats-new.prop-challenges.intro.title':
    'الجديد: تحديات شركات التداول المموّل',
  'account-dashboard.guide.whats-new.prop-challenges.intro.description':
    'يمكن للحساب الآن تتبع تحدي شركة تداول مموّل، بما في ذلك مراحله وقواعد الشركة ودفعات أرباحك.',
  'account-dashboard.guide.whats-new.prop-challenges.enable.title':
    'بدء تحدٍ جديد',
  'account-dashboard.guide.whats-new.prop-challenges.enable.description':
    'عند إنشاء حساب، فعّل «تحدي شركة تداول مموّل» واختر شركتك. ستُملأ قواعدها تلقائيًا.',
  'account-dashboard.guide.whats-new.prop-challenges.mode.title':
    'عرض جميع تحدياتك',
  'account-dashboard.guide.whats-new.prop-challenges.mode.description':
    'انتقل إلى «التحديات» لعرض التقدم ومعدل النجاح والتكاليف ودفعات الأرباح عبر جميع التحديات.',
  'account-dashboard.metrics.total-accounts': 'إجمالي الحسابات',
  'account-dashboard.metrics.total-aum': 'إجمالي AUM',
  'account-dashboard.metrics.total-growth': 'النمو الكلي',
  'account-dashboard.metrics.growth-percent': 'نسبة النمو',
  'account-dashboard.metrics.total-withdrawals': 'إجمالي السحوبات',
  'account-dashboard.metrics.no-withdrawals': 'لا توجد عمليات سحب',
  'account-dashboard.metrics.total-trades': 'إجمالي الصفقات',
  'account-dashboard.prop.metrics.pass-rate': 'معدل النجاح',
  'account-dashboard.prop.metrics.costs': 'تكاليف التحدي',
  'account-dashboard.prop.metrics.net': 'الصافي',
  'account-dashboard.mode.selector': 'وضع لوحة تحكم الحساب',
  'account-dashboard.mode.account-overview': 'نظرة عامة',
  'account-dashboard.mode.challenges': 'التحديات',
  'account-dashboard.prop.metrics.active': 'التحديات النشطة',
  'account-dashboard.prop.economics.title': 'البيانات المالية',
  'account-dashboard.prop.economics.roi': 'عائد على الاستثمار',
  'account-dashboard.prop.economics.roi-no-cost': 'بدون تكلفة',
  'account-dashboard.prop.economics.average-cost-per-attempt':
    'متوسط تكلفة المحاولة',
  'account-dashboard.prop.economics.cost-per-funded-account':
    'تكلفة الحساب الممول',
  'account-dashboard.prop.economics.payout-conversion':
    'معدل التحويل إلى دفعات أرباح',
  'account-dashboard.prop.insights.title': 'رؤى التحدي',
  'account-dashboard.prop.phases.title': 'رؤى المراحل',
  'account-dashboard.prop.phases.phase': 'المرحلة',
  'account-dashboard.prop.phases.average-duration': 'متوسط المدة',
  'account-dashboard.prop.phases.show-more': 'عرض {count} المزيد',
  'account-dashboard.prop.phases.show-fewer': 'عرض عدد أقل',
  'account-dashboard.prop.tooltip.open-explanation': 'شرح {metric}',
  'account-dashboard.prop.tooltip.calculation-unavailable':
    'لا توجد بيانات مكتملة بما يكفي بعد',
  'account-dashboard.prop.tooltip.pass-rate.description':
    'نسبة التحديات المكتملة التي تم اجتيازها. تُستبعد التحديات النشطة والتحديات المؤرشفة التي ليس لها نتيجة.',
  'account-dashboard.prop.tooltip.pass-rate.formula':
    'التحديات المجتازة ÷ التحديات المكتملة × 100',
  'account-dashboard.prop.tooltip.roi.description':
    'صافي عائد دفعات الأرباح (الدفعات مطروحًا منها تكاليف التحديات) نسبةً إلى تكاليف التحديات. ولا يُحسب العائد على الاستثمار إلا عندما تستخدم جميع التحديات المشمولة عملة واحدة.',
  'account-dashboard.prop.tooltip.roi.formula':
    '(الدفعات − تكاليف التحديات) ÷ تكاليف التحديات × 100',
  'account-dashboard.prop.tooltip.roi.no-cost':
    'لم تتكبد هذه التحديات أي تكلفة، فلا توجد تكلفة أساس للقسمة عليها. صافي العائد هو دفعات الأرباح البالغة {payouts}.',
  'account-dashboard.prop.tooltip.average-cost.description':
    'متوسط تكلفة التحدي لكل محاولة، ويُحسب لكل عملة على حدة.',
  'account-dashboard.prop.tooltip.average-cost.formula':
    'تكاليف التحديات ÷ إجمالي محاولات التحدي',
  'account-dashboard.prop.tooltip.funded-cost.description':
    'متوسط تكلفة التحديات اللازمة لكل تحدٍّ تم اجتيازه، ويُحسب لكل عملة على حدة.',
  'account-dashboard.prop.tooltip.funded-cost.formula':
    'تكاليف التحديات ÷ التحديات المجتازة',
  'account-dashboard.prop.tooltip.payout-conversion.description':
    'نسبة التحديات التي تم اجتيازها ونتجت عنها دفعة أرباح واحدة على الأقل.',
  'account-dashboard.prop.tooltip.payout-conversion.formula':
    'التحديات المجتازة التي صُرفت منها دفعة ÷ التحديات المجتازة × 100',
  'account-dashboard.prop.tabs.phases': 'المراحل',
  'account-dashboard.prop.tabs.firms': 'الشركات',
  'account-dashboard.prop.firms.firm': 'الشركة',
  'account-dashboard.prop.firms.attempts': 'المحاولات',
  'account-dashboard.prop.phases.most-failed': 'الأكثر إخفاقًا',
  'account-dashboard.prop.phases.days': '{count} أيام',
  'account-dashboard.prop.phases.empty': 'لا توجد مراحل مكتملة بعد',
  'account-dashboard.type-header.excluded': 'مستبعد',
  'account-dashboard.type-header.from-stats': 'من الإحصائيات',
  'account-dashboard.type-header.of-total-aum': 'من إجمالي AUM',
  'account-dashboard.type-header.aum': 'AUM',
  'account-dashboard.type-header.withdrawals': 'السحوبات',
  'account-dashboard.type-header.account': 'الحساب',
  'account-dashboard.type-header.accounts': 'الحسابات',
  'account-dashboard.type-header.trade': 'الصفقة',
  'account-dashboard.type-header.trades': 'الصفقات',
  'account-dashboard.type-header.growth': 'النمو ({percent})',
  'account-card.metric.trades': 'الصفقات',
  'account-card.metric.withdrawals': 'السحوبات',
  'account-card.metric.age': 'المدة',
  'account-card.progress.not-set': 'غير محدد',
  'account-card.footer.monthly': 'شهريًا:',
  'account-card.footer.total-costs': 'التكاليف الإجمالية:',
  'account.metrics.total-account-costs': 'التكاليف الإجمالية المقدرة',
  'account.metrics.total-costs': 'التكاليف الإجمالية',
  'account.metrics.one-time-costs': 'التكاليف لمرة واحدة',
  'account.metrics.recurring-costs-to-date': 'التكاليف المتكررة حتى الآن',
  'account.metrics.monthly-cost': 'التكلفة الشهرية',
  'account.chart.event.added': 'تمت إضافة الحساب',
  'account.chart.event.archived': 'تم أرشفة الحساب',
  'account.balance-chart.drawdown-floor-off-scale':
    'حد التراجع الأدنى {value} (أدنى بمقدار {distance})',
  'account.balance-chart.profit-target-off-scale':
    'هدف الربح {value} (أعلى بمقدار {distance})',
  'account.balance-chart.empty': 'لم يتم العثور على صفقات',
  'account.balance-chart.empty-sub': 'لا توجد أنشطة تداول متاحة لهذا الحساب',
  'account.aum-chart.empty': 'لا توجد بيانات حسابات',
  'account.aum-chart.empty-sub': 'أضف حسابات لعرض تاريخ AUM',
  'chart.shared.empty': 'لا توجد صفقات متاحة',
  'chart.shared.empty-sub': 'حاول اختيار فترة زمنية مختلفة',
  'account.link-modal.title': 'اكتُشف حساب تداول جديد',
  'account.link-modal.account-id': 'معرف الحساب:',
  'account.link-modal.broker': 'الوسيط:',
  'account.link-modal.first-seen': 'أول رصد:',
  'account.link-modal.question': 'كيف تريد التعامل مع هذا الحساب؟',
  'account.link-modal.option.new': 'إنشاء حساب جديد باسم مخصص',
  'account.link-modal.placeholder.custom-name': 'على سبيل المثال، تحدي FTMO',
  'account.link-modal.account-type': 'نوع الحساب:',
  'account.link-modal.option.existing': 'ربط بحساب موجود',
  'account.link-modal.no-accounts-available': '(لا توجد حسابات متاحة)',
  'account.link-modal.select-account': 'اختر حسابا...',
  'account.link-modal.option.default': 'استخدم الاسم الافتراضي: حساب-{id}',
  'account.link-modal.default-name': 'حساب-{id}',
  'account.link-modal.button.linking': 'جارٍ الربط...',
  'account.link-modal.notice.select-existing': 'يرجى اختيار حساب قائم',
  'account.link-modal.notice.failed': 'تعذّر ربط الحساب: {error}',
  'trade.details.entry': 'الدخول',
  'trade.details.exit': 'الخروج',
  'trade.details.duration': 'المدة',
  'trade.details.thesis': 'مبررات الصفقة',
  'trade.details.entries-summary': 'عمليات الدخول: {count}',
  'trade.details.exits-summary': 'عمليات الخروج: {count}',
  'trade.details.take-profit-count': 'الأهداف: {count}',
  'trade.metadata.account': 'الحساب:',
  'trade.metadata.setups': 'أنماط التداول',
  'trade.metadata.mistakes': 'الأخطاء',
  'trade.metadata.exit-reason': 'سبب الخروج',
  'trade.image.no-images': 'لا توجد صور لهذه الصفقة',
  'trade.image.click-edit': 'إضافة صورة',
  'trade.image.alt-prefix': 'صورة الصفقة',
  'trade.review.reviewed': 'تمت المراجعة',
  'trade.review.reviewed-on': 'تمت المراجعة في {date}',
  'trade.rating.label': 'التقييم',
  'trade.rating.hint':
    'انقر على نجمة للتقييم، وانقر عليها مرة أخرى لنصف نجمة، ومرة أخرى لمسح التقييم',
  'timeline.aria.session-navigation': 'التنقل بين الصفقات في نفس اليوم',
  'timeline.aria.previous-trade': 'الصفقة السابقة: {trade}',
  'timeline.aria.next-trade': 'الصفقة التالية: {trade}',
  'timeline.aria.no-previous-trade': 'لم يكن هناك أي صفقة سابقة في هذا اليوم',
  'timeline.aria.no-next-trade': 'لا توجد صفقة قادمة في هذا اليوم',
  'drc.missed-trades.label.reason': 'السبب:',
  'missed-trade.reason-title': 'لماذا فاتتني هذه الصفقة',
  'settings.general.docs': 'وثائق',
  'settings.general.discord': 'ديسكورد',
  'settings.general.github': 'GitHub',
  'settings.general.currency': 'العملة',
  'settings.general.currency-desc':
    'اختر العملة المستخدمة لعرض جميع القيم النقدية في الإضافة',
  'settings.general.path-change.title': 'تغيّر موقع مجلد دفتر التداول',
  'settings.general.path-change.new-trades-title':
    'ستُنشأ الصفقات الجديدة في موقع المجلد الجديد',
  'settings.general.path-change.new-trades-desc':
    'ستستخدم جميع ملاحظات التداول المستقبلية الموقع التالي:',
  'settings.general.path-change.manual-title': 'يلزم إجراء يدوي:',
  'settings.general.path-change.manual-desc':
    'لديك صفقات موجودة في مجلدك الحالي. لنقلها:',
  'settings.general.path-change.step.open-explorer': 'افتح مستكشف ملفات المخزن',
  'settings.general.path-change.step.find-folder-prefix': 'ابحث عن',
  'settings.general.path-change.step.find-folder-suffix': 'المجلد',
  'settings.general.path-change.step.drag-drop':
    'اسحبه وأفلته في الموقع الجديد عندما يناسبك',
  'settings.general.path-change.manual-note':
    'يمنحك ذلك تحكمًا كاملًا في موعد نقل ملفاتك وطريقته.',
  'settings.general.path-change.sync-title': 'تحديث تعيين المزامنة:',
  'settings.general.path-change.sync-desc':
    'ستحدّث الإضافة تلقائيًا تعيينات مزامنة الصفقات لتعكس مسار المجلد الجديد، حتى تبقى صفقاتك المتزامنة مرتبطة بسجلاتها على الخادم.',
  'settings.general.path-change.button.cancel': 'إلغاء',
  'settings.general.path-change.button.confirm': 'فهمت',
  'settings.general.display-name': 'اسم العرض',
  'settings.general.display-name-desc':
    'اسم اختياري يظهر في رسالة الترحيب في عرض Journalit، مثل «صباح الخير، أليكس»',
  'settings.general.display-name-placeholder': 'أضف اسم عرض جديد...',
  'settings.general.display-name-aria': 'اسم العرض لرسالة الترحيب',
  'settings.general.display-name-save-failed': 'تعذّر حفظ اسم العرض.',
  'settings.general.privacy-mode': 'وضع الخصوصية',
  'settings.general.privacy-mode-desc':
    'إخفاء قيم التداول والحسابات والأسعار والأداء الحساسة في واجهة المستخدم دون تغيير البيانات المحفوظة.',
  'settings.general.appearance': 'المظهر',
  'settings.general.accent-color': 'لون التمييز',
  'settings.general.accent-color-desc':
    'لون أزرار Journalit ومفاتيح التبديل والتمييزات. يُستخدم لون تمييز Journalit فقط عندما يكون Obsidian على لون التمييز الافتراضي؛ ولون التمييز الذي تختاره في إعدادات المظهر في Obsidian أو من سمة يأخذ الأولوية دائمًا.',
  'settings.general.accent-color-journalit': 'لون تمييز Journalit (افتراضي)',
  'settings.general.accent-color-obsidian': 'اتباع لون التمييز في Obsidian',
  'settings.general.home-auto-open': 'فتح الصفحة الرئيسية تلقائيًا',
  'settings.general.home-auto-open-desc':
    'اختر متى تُفتح الصفحة الرئيسية تلقائيًا',
  'settings.general.home-auto-open-always':
    'الفتح دائمًا مع نقل التركيز إليها (افتراضي)',
  'settings.general.home-auto-open-ifnone': 'فقط إذا لم يكن هناك ملف نشط',
  'settings.general.home-auto-open-never': 'أبدًا (يدوي فقط)',
  'settings.general.filter-recent': 'قصر العناصر الحديثة على ملفات Journalit',
  'settings.general.filter-recent-desc':
    'اعرض في أداة العناصر الأخيرة الملفات التابعة لـ Journalit فقط (داخل مجلد .journalit). أَخفِ الملفات الأخرى في المخزن من قائمة العناصر الأخيرة.',
  'settings.general.home-background': 'صورة خلفية الصفحة الرئيسية',
  'settings.general.home-widget-opacity': 'عتامة الأداة',
  'settings.general.home-widget-opacity-desc':
    'خلفيات الأدوات عند استخدام صورة: 0٪ شفافة، و100٪ معتمة. ينطبق ذلك على السمة الحالية؛ وتُحفظ قيم الوضعين الفاتح والداكن بشكل منفصل.',
  'settings.general.home-widget-opacity-save-failed': 'تعذّر حفظ شفافية الأداة.',
  'settings.general.home-background-desc': 'تظهر خلف أدوات الصفحة الرئيسية.',
  'settings.general.home-background-dashboard': 'عرض الخلفية في لوحة المعلومات',
  'settings.general.home-background-dashboard-desc':
    'استخدام صورة الخلفية نفسها في وضع لوحة المعلومات.',
  'settings.general.home-background-choose': 'اختر الصورة',
  'settings.general.home-background-clear': 'مسح',
  'settings.general.home-background-invalid-file': 'اختر ملف صورة مدعومًا.',
  'settings.general.home-background-saved': 'حُفظت صورة خلفية الصفحة الرئيسية.',
  'settings.general.home-background-cleared':
    'مُسحت صورة خلفية الصفحة الرئيسية.',
  'settings.general.home-background-save-failed':
    'تعذّر حفظ صورة خلفية الصفحة الرئيسية.',
  'settings.general.folder-section': 'موقع المجلد ومسارات الصور',
  'settings.general.journal-folder': 'موقع مجلد دفتر التداول',
  'settings.general.journal-folder-desc':
    'اختر مكان تخزين دفاتر التداول داخل مخزنك.',
  'settings.general.journal-folder-desc-2':
    'اتركه فارغًا لاستخدام مجلد الجذر الافتراضي.',
  'settings.general.journal-folder-placeholder': 'اختر مجلدًا مخصصًا...',
  'settings.general.journal-folder-default':
    'الافتراضي: مجلد الجذر (!Journalit)',
  'settings.general.update-image-paths': 'تحديث مسارات الصور',
  'settings.general.update-image-paths-desc':
    'يحدّث مسارات الصور في جميع الصفقات لتطابق موقع المجلد الحالي. استخدمه بعد نقل مجلد !Journalit يدويًا.',
  'settings.general.update-image-paths-updating': 'جارٍ التحديث...',
  'settings.general.update-image-paths-match':
    'تتطابق جميع مسارات الصور بالفعل مع موقع المجلد الحالي',
  'settings.general.folder-updated':
    'تم تحديث مسار مجلد الدفتر. سيتم إنشاء الصفقات الجديدة في: {path}',
  'settings.general.folder-update-failed': 'تعذّر تحديث المسار.',
  'settings.general.update-image-paths-success':
    'حُدّثت مسارات الصور بنجاح في {count} صفقة',
  'settings.general.update-image-paths-no-update':
    'لا توجد مسارات صور تحتاج إلى تحديث',
  'settings.general.update-image-paths-errors':
    'حُدّثت {updated} صفقة مع وقوع {failed} خطأ.',
  'settings.general.update-image-paths-failed': 'تعذّر تحديث مسارات الصور.',
  'settings.general.auto-open-trades': 'فتح ملاحظات الصفقات الجديدة تلقائيًا',
  'settings.general.auto-open-trades-desc':
    'افتح ملاحظات الصفقات تلقائيًا في تبويب جديد بعد إنشائها.',
  'settings.general.trade-form': 'نموذج الصفقة',
  'settings.general.trade-form-desc':
    'الحقول التي تظهر في نموذج الصفقة وكيفية إدخال الصفقات: حجم المركز وMAE/MFE وأوقات الصفقات.',
  'settings.hub.value.on': 'تشغيل',
  'settings.hub.value.off': 'إيقاف',
  'settings.hub.connections': 'الاتصالات',
  'settings.hub.connections.desc':
    'حساب Journalit وTrade Sync وTrade Import والتقويم الاقتصادي وMCP',
  'settings.hub.journal.desc':
    'نموذج الصفقة والمراجعات وSession Mode والرموز والوسوم والحقول المخصصة',
  'settings.hub.calculations': 'الحسابات',
  'settings.hub.calculations.desc':
    'يوم التداول والتحليلات والمخاطرة وقواعد التعادل.',
  'settings.hub.calculations.value': 'ينتهي اليوم عند {time}',
  'settings.hub.preferences': 'التفضيلات',
  'settings.hub.preferences.desc':
    'العملة والتواريخ والمظهر والخصوصية والإشعارات',
  'settings.hub.files': 'الملفات والنسخ الاحتياطية',
  'settings.hub.custom-fields': 'الحقول المخصصة',
  'settings.hub.custom-fields.desc': 'أضف حقولك الخاصة إلى الصفقات والمراجعات.',
  'settings.hub.symbols-and-tags': 'الرموز والوسوم',
  'settings.hub.symbols.desc': 'الرموز التي تتداولها مع نوع الأصل لكل منها.',
  'settings.hub.tags.desc': 'وسوم يمكنك إضافتها إلى الصفقات.',
  'settings.hub.mistakes.desc': 'أخطاء يمكنك تسجيلها على الصفقات.',
  'settings.hub.events.desc': 'أحداث يمكنك تسجيلها على الصفقات.',
  'settings.hub.checklists': 'قوائم التحقق',
  'settings.hub.create-on-open': 'الإنشاء عند فتح فترة فارغة',
  'settings.hub.period.day': 'اليوم',
  'settings.hub.trading-day': 'يوم التداول',
  'settings.hub.analytics': 'التحليلات',
  'settings.hub.risk': 'المخاطرة',
  'settings.hub.break-even': 'التعادل',
  'settings.hub.currency-and-dates': 'العملة والتواريخ',
  'settings.hub.currency-and-dates.desc':
    'العملة ومضاعفات R ووحدات MAE/MFE وتنسيقات التاريخ والوقت.',
  'settings.hub.numbers': 'الأرقام',
  'settings.hub.dates-and-times': 'التواريخ والأوقات',
  'settings.hub.appearance': 'المظهر والتنقل',
  'settings.hub.appearance.desc':
    'لون التمييز والصفحة الرئيسية والأشرطة الجانبية وكيفية فتح الروابط والصفقات الجديدة.',
  'settings.hub.privacy': 'الخصوصية',
  'settings.hub.privacy.desc':
    'إخفاء القيم الحساسة على الشاشة وفي الصور المشاركة.',
  'settings.hub.notifications': 'الإشعارات',
  'settings.hub.notifications.desc': 'إشعارات التحديث التي تراها.',
  'settings.hub.home': 'الرئيسية',
  'settings.hub.sidebars': 'الأشرطة الجانبية',
  'settings.hub.opening-links': 'فتح الروابط',
  'settings.hub.updates': 'التحديثات',
  'settings.general.date-format': 'تنسيق التاريخ',
  'settings.general.date-format-desc':
    'تنسيق عرض التواريخ في جميع أنحاء الإضافة',
  'settings.general.use-24-hour-time': 'استخدم تنسيق الوقت على مدار 24 ساعة',
  'settings.general.use-24-hour-time-desc':
    'عرض الوقت بتنسيق 24 ساعة (14:30) بدلًا من تنسيق 12 ساعة مع AM/PM ‏(2:30 PM)',
  'settings.general.show-seconds-desc':
    'إظهار الثواني عند إدخال أوقات الدخول والخروج.',
  'settings.general.skip-weekends': 'استبعاد عطلات نهاية الأسبوع',
  'settings.general.skip-weekends-desc':
    'عند التفعيل، يتعامل Journalit مع عطلات نهاية الأسبوع بوصفها أيامًا خارج التداول في جميع أنحاء الإضافة. عطّل هذا الخيار إذا كنت تتداول أو تراجع نشاطك يومَي السبت والأحد.',
  'settings.general.week-start': 'يوم بدء الأسبوع',
  'settings.general.week-start-desc':
    'اختر اليوم الذي يبدأ فيه أسبوع تداولك. يؤثر ذلك في المراجعات والتقارير الأسبوعية.',
  'settings.general.analytics-date-basis': 'أساس تاريخ التحليلات',
  'settings.general.analytics-date-basis-desc':
    'الأنسب لمتداولي السوينغ. يستخدم تاريخ الدخول أو تاريخ الخروج النهائي للتحليلات. لا يحتسب وضع تاريخ الخروج سوى الصفقات المغلقة، ويتطلب تاريخ خروج للصفقات ذات الربح والخسارة المُدخلين مباشرة.',
  'settings.general.analytics-date-basis-entry': 'تاريخ الدخول',
  'settings.general.analytics-date-basis-exit': 'تاريخ الخروج',
  'settings.general.dollar-value-input-desc':
    'عند التفعيل، أدخل حجم المركز بقيمته النقدية (مثل ‎$10,000) بدلًا من الكمية (أسهم/لوتات/عقود). تُحسب الكمية تلقائيًا من السعر. يناسب ذلك الأسهم أكثر؛ إذ لا تُؤخذ مضاعفات عقود العقود الآجلة والفوركس في الحسبان.',
  'settings.general.dollar-value': 'القيمة بالدولار',
  'settings.general.mae-mfe-input-mode-price': 'مستويات الأسعار',
  'settings.general.mae-mfe-input-mode-dollar': 'قيم نقدية',
  'settings.general.mae-mfe-display-unit': 'وحدة عرض MAE/MFE',
  'settings.general.mae-mfe-display-unit-desc':
    'اعرض MAE/MFE بالعملة أو بوحدات التيك للعقود الآجلة في التحليلات وسجل الصفقات. يعيد وضع التيك حساب الصفقات المؤهلة تلقائيًا دون تغيير بيانات الصفقات المحفوظة.',
  'settings.general.mae-mfe-display-dollar': 'العملة',
  'settings.general.mae-mfe-display-ticks': 'تيكات',
  'common.ticks': 'تيكات',
  'dashboard.mae-mfe-ticks.partial-coverage':
    'تتوفر بيانات تيك العقود الآجلة لـ {eligible} فقط من أصل {total} صفقة. يستثني هذا المقياس الصفقات غير المؤهلة.',
  'settings.general.cutoff-time': 'وقت نهاية يوم التداول',
  'settings.general.cutoff-time-desc':
    'الوقت الذي يحدد نهاية يوم التداول. تُجمع الصفقات المنفذة بعده مع اليوم التالي. (بتنسيق 24 ساعة، مثل 23:30 بدلًا من 11:30 PM)',
  'settings.general.break-even-threshold-mode': 'نوع عتبة التعادل',
  'settings.general.break-even-threshold-mode-desc':
    'تحتفظ الصفقات التي تُغلق من الآن فصاعدًا بهذا النطاق. وتظل الصفقات المغلقة سابقًا دون نطاق محفوظ تستخدم هذه الإعدادات.',
  'settings.general.break-even-mode-fixed': 'نطاق مبلغ ثابت',
  'settings.general.break-even-mode-percent': 'نسبة من الرصيد الحالي للحساب',
  'settings.general.break-even-percent': 'نسبة التعادل',
  'settings.general.break-even-percent-desc':
    'عتبة متماثلة حول الصفر (±X٪ من الرصيد الحالي للحساب). تُستثنى الصفقات التي يتعذّر تحديد رصيد حسابها من إحصائيات الربح والخسارة.',
  'settings.general.break-even-range': 'مدى التعادل',
  'settings.general.break-even-range-desc':
    'حدّد نطاق ربح وخسارة تُعدّ الصفقات ضمنه عند نقطة التعادل. مثلًا: إذا كان الحد الأدنى -20 والأقصى 20، تُعدّ الصفقات بين ‎-$20 و‎+$20 عند نقطة التعادل. اضبط الحدين على 0 لقصر ذلك على ‎$0.00 بالضبط. يجب أن يكون الحد الأدنى أقل من الحد الأقصى أو مساويًا له.',
  'settings.general.break-even-min-aria': 'الحد الأدنى لنطاق نقطة التعادل',
  'settings.general.break-even-max-aria': 'الحد الأقصى لنطاق نقطة التعادل',
  'settings.general.default-risk': 'مبلغ المخاطرة الافتراضي',
  'settings.general.default-risk-desc': 'مبلغ ثابت بعملة الحساب.',
  'settings.general.default-risk-percent-desc':
    'نسبة من رصيد الحساب. عند استخدام عدة حسابات، اختر رصيدًا في الصفقة.',
  'settings.general.default-risk-percent': 'المخاطرة الافتراضية (نسبة مئوية)',
  'settings.general.default-risk-rule': 'قاعدة المخاطرة الافتراضية',
  'settings.general.default-risk-rule-desc':
    'تنطبق على الصفقات الجديدة. يُثبّت مبلغ المخاطرة عند الحفظ.',
  'settings.general.default-risk-fixed': 'مبلغ ثابت',
  'settings.general.default-risk-percent-option': 'نسبة من الرصيد',
  'settings.general.default-risk-account-preview': 'معاينة الحساب',
  'settings.general.default-risk-account-preview-desc':
    'لن يُحفظ الحساب الذي تعاينه.',
  'settings.general.default-risk-choose-account': 'اختر حسابًا',
  'settings.general.display-r-multiples': 'عرض مضاعفات R',
  'settings.general.display-r-multiples-desc':
    'اعرض قيم مضاعف المخاطرة (R) بدلًا من المبالغ النقدية في الإضافة',
  'settings.general.hide-dollar-amounts-in-r-mode':
    'إخفاء المبالغ النقدية في وضع R',
  'settings.general.hide-dollar-amounts-in-r-mode-desc':
    'عند عرض النتائج كمضاعفات R، يعرض نموذج الصفقة النتيجة وMAE وMFE بوحدة R فقط. تظل الصفقات محفوظة بعملتك، ويظل مبلغ المخاطرة والرسوم يعرضانها.',
  'settings.general.include-copy-accounts-analytics':
    'تضمين حسابات النسخ في تحليلات الحسابات الشاملة',
  'settings.general.include-copy-accounts-analytics-desc':
    'عند تفعيله، تتضمن تحليلات التداول لجميع الحسابات نتائج حسابات النسخ المشتقة وتحتسبها كصفقات على مستوى الحساب.',
  'settings.general.include-unrealized-pnl':
    'تضمين الربح والخسارة غير المحقّقين في التحليلات',
  'settings.general.include-unrealized-pnl-desc':
    'عند التفعيل، يتضمن إجمالي صافي الربح والخسارة الربح والخسارة غير المحقّقين للمراكز المفتوحة التي لها لقطة سعر، ويعرضهما منفصلين عن النتائج المحققة. تظل إحصاءات نتائج الصفقات، مثل نسبة الصفقات الرابحة والسلاسل، مقتصرة على النتائج المحققة.',
  'settings.general.notification-settings': 'إعدادات الإشعارات',
  'settings.general.sync-notifications': 'إشعارات المزامنة',
  'settings.general.sync-notifications-desc':
    'إظهار إشعارات عند اكتمال عمليات المزامنة',
  'settings.general.sync-notifications-aria': 'تفعيل إشعارات المزامنة',
  'settings.general.sync-notifications-toggled': 'إشعارات المزامنة {status}',
  'settings.general.new-trade-notifications': 'إشعارات الصفقات الجديدة',
  'settings.general.new-trade-notifications-desc':
    'إظهار إشعارات عند اكتشاف ملفات صفقات جديدة',
  'settings.general.new-trade-notifications-aria':
    'تمكين إشعارات الصفقة الجديدة',
  'settings.general.new-trade-notifications-toggled':
    'إشعارات الصفقة الجديدة {status}',
  'settings.general.update-notifications': 'عرض إشعارات التحديث',
  'settings.general.update-notifications-desc':
    'عرض تذكيرات التحديث وأبرز التغييرات بعد التحديث.',
  'settings.general.backup-restore-section':
    'النسخ الاحتياطي، الاستعادة، وإعادة الضبط',
  'settings.general.export-settings': 'تصدير الإعدادات',
  'settings.general.export-settings-desc':
    'نزّل جميع إعدادات الإضافة في ملف JSON لنسخها احتياطيًا أو نقلها إلى مخزن آخر.',
  'settings.general.export-settings-exporting': 'جارٍ التصدير...',
  'settings.general.import-settings': 'استيراد الإعدادات',
  'settings.general.import-settings-desc':
    'استعد الإعدادات من ملف JSON سبق تصديره. ستُدمج الإعدادات مع القيم الحالية.',
  'settings.general.import-settings-importing': 'جارٍ الاستيراد...',
  'settings.general.reset-to-defaults': 'إعادة التعيين إلى الإعدادات الافتراضية',
  'settings.general.reset-to-defaults-desc':
    'إعادة جميع إعدادات الإضافة إلى قيمها الافتراضية. ستُنشأ نسخة احتياطية تلقائيًا.',
  'settings.general.reset-to-defaults-warning':
    'تحذير: سيزيل هذا جميع الخيارات المخصصة وإعدادات الحساب والتخطيطات.',
  'settings.general.reset-to-defaults-resetting': 'جارٍ إعادة الضبط...',
  'settings.general.enabled': 'مفعّل',
  'settings.general.disabled': 'معطّل',
  'settings.customization.trade-form-layout.button': 'تخصيص التخطيط',
  'settings.customization.tickers-symbols': 'رموز التداول',
  'settings.customization.symbol-mappings': 'تعيينات الرموز',
  'settings.customization.setups': 'أنماط التداول',
  'settings.customization.mistakes': 'الأخطاء',
  'settings.customization.tags': 'الوسوم',
  'settings.customization.events': 'الأحداث',
  'settings.customization.options.confirm.update-notes':
    'موافق (تحديث الملاحظات)',
  'settings.customization.options.confirm.save-name': 'حفظ الاسم فقط',
  'settings.customization.options.confirm.cancel': 'إلغاء الإجراء',
  'settings.customization.options.type.tickers': 'رموز التداول',
  'settings.customization.options.type.accounts': 'الحسابات',
  'settings.customization.options.type.account-types': 'أنواع الحسابات',
  'settings.customization.options.type.mistakes': 'الأخطاء',
  'settings.customization.options.type.tags': 'الوسوم',
  'settings.customization.options.type.events': 'الأحداث',
  'settings.customization.options.asset-type.cfd': 'CFD',
  'settings.customization.options.notice.empty-name':
    'لا يمكن ترك اسم الخيار فارغًا',
  'settings.customization.options.notice.invalid-ticker':
    'تنسيق رمز التداول غير صالح. يُسمح بالحروف والأرقام والنقاط فقط.',
  'settings.customization.options.notice.added':
    'أُضيف الخيار «{newValue}» إلى {type}',
  'settings.customization.options.notice.duplicate':
    'خيار مكرر: {newValue} موجود بالفعل',
  'settings.customization.options.notice.asset-type-required':
    'نوع الأصل مطلوب للأدوات المالية',
  'settings.customization.options.notice.updated-with-notes':
    'تغيّر الخيار من «{oldValue}» إلى «{newValue}»، وحُدّثت {count} ملاحظات',
  'settings.customization.options.notice.updated':
    'تغيّر الخيار من «{oldValue}» إلى «{newValue}»',
  'settings.customization.options.confirm.rename-message':
    'هل تريد تغيير «{oldValue}» إلى «{newValue}» في جميع الملاحظات الموجودة؟ سيبحث هذا في جميع الملاحظات ويحدّث قيمة الخيار حيثما وُجدت.',
  'settings.customization.options.notice.cannot-delete-archived':
    'لا يمكن حذف نوع الحساب «مؤرشف»، لأنه محجوز لأرشفة الحسابات',
  'settings.customization.options.confirm.remove-message':
    'هل تريد بالتأكيد إزالة «{option}»؟ لا يمكن التراجع عن ذلك.',
  'settings.customization.options.confirm.remove-tag-message':
    'هل تريد حذف الوسم العام "{option}"؟ سيؤدي ذلك إلى إزالته من جميع ملاحظات الصفقات وأنماط التداول في Journalit.',
  'settings.customization.options.notice.removed': 'أُزيل الخيار «{option}»',
  'settings.customization.options.notice.remove-failed': 'تعذّرت إزالة الخيار',
  'settings.customization.options.confirm.reset-message':
    'هل تريد بالتأكيد إعادة جميع عناصر {type} إلى الخيارات الافتراضية؟ لا يمكن التراجع عن ذلك.',
  'settings.customization.options.confirm.reset-tag-message':
    'هل تريد إعادة قائمة الوسوم العامة وألوانها إلى إعداداتها الافتراضية؟ ستبقى الوسوم المسندة إلى ملاحظات الصفقات وأنماط التداول فيها.',
  'settings.customization.options.notice.reset-success':
    'تمت إعادة {type} إلى الخيارات الافتراضية',
  'settings.customization.options.notice.no-options-to-reset':
    'خيارات {type} الافتراضية مستخدمة بالفعل',
  'settings.customization.options.notice.mapping-symbols-required':
    'كلا الرمزين مطلوبان',
  'settings.customization.options.notice.mapping-added':
    'تمت إضافة التعيين: {imported} → {base}',
  'settings.customization.options.notice.mapping-add-failed':
    'تعذّرت إضافة التعيين',
  'settings.customization.options.notice.mapping-deleted':
    'حُذف التعيين: {symbol}',
  'settings.customization.options.notice.mapping-delete-failed':
    'تعذّر حذف التعيين',
  'settings.customization.options.empty-state':
    'لم تُضف أي خيارات مخصصة لـ {type} بعد.',
  'settings.customization.options.label.save-changes': 'حفظ التغييرات',
  'settings.customization.options.label.cancel-editing': 'إلغاء التحرير',
  'settings.customization.options.label.edit-option': 'تعديل {option}',
  'settings.customization.options.label.remove-option': 'إزالة {option}',
  'settings.customization.options.field.pip-size': 'حجم البيب',
  'settings.customization.options.field.priority': 'الأولوية:',
  'settings.customization.options.field.default-event-notes':
    'ملاحظات الحدث الافتراضية:',
  'settings.customization.options.placeholder.default-event-notes':
    'الملاحظات التي تُعبّأ تلقائيًا عند اختيار هذا الحدث',
  'settings.customization.options.aria.confirm-add': 'تأكيد إضافة {type}',
  'settings.customization.options.label.locked': 'مقفل',
  'settings.customization.options.reset.name': 'إعادة الضبط إلى الافتراضي',
  'settings.customization.options.reset.desc':
    'يستبدل هذه القائمة بالقائمة الافتراضية. تحتفظ الصفقات بالقيم المسجلة فيها.',
  'settings.customization.options.placeholder.new-name': 'اسم {type} الجديد',
  'settings.customization.options.placeholder.dollar-per-point': '$/نقطة',
  'settings.customization.options.placeholder.tick-size': 'حجم التيك',
  'settings.customization.options.placeholder.tick-value': 'قيمة التيك',
  'settings.customization.options.placeholder.lot-size': 'حجم اللوت',
  'settings.customization.options.placeholder.pip-value': 'قيمة النقطة',
  'settings.customization.options.placeholder.pip-size': 'حجم النقطة',
  'settings.customization.options.field.optional': '(اختياري)',
  'settings.customization.options.mapping.description':
    'ربط الرموز الخاصة بالعقود (مثل NQZ5) بالرموز الأساسية (مثل NQ) للبحث التلقائي عن مواصفات العقد',
  'settings.customization.options.mapping.auto-detected': 'مكتشف تلقائيًا',
  'settings.customization.options.mapping.manual': 'يدوي',
  'settings.customization.options.mapping.created-at': 'أُنشئ في {date}',
  'settings.customization.options.mapping.no-mappings':
    'لا توجد تعيينات للرموز حتى الآن. تُنشأ التعيينات تلقائيًا أثناء استيراد CSV عند اكتشاف رموز العقود.',
  'settings.customization.options.mapping.placeholder-imported':
    'الرمز المستورد (مثل NQZ5)',
  'settings.customization.options.mapping.placeholder-base':
    'الرمز الأساسي (مثل NQ)',
  'settings.customization.options.mapping.button-add': 'إضافة تعيين',
  'settings.customization.options.placeholder.add-new':
    'إضافة عنصر جديد إلى {type}',
  'settings.customization.options.aria.delete-mapping': 'حذف التعيين',
  'settings.customization.options.instrument.specs-futures':
    '${dollar}/نقطة، حجم التيك {tick}، قيمة التيك ${value}',
  'settings.customization.options.instrument.specs-forex':
    '{lot} لوت، وقيمة النقطة ${pip}، وحجم النقطة {size}',
  'settings.customization.options.instrument.built-in': '(مدمج)',
  'settings.customization.options.instrument.mapped-to':
    'مُعيّن إلى {base} (يستخدم مواصفات {base})',
  'settings.customization.options.instrument.no-specs':
    '(لا توجد مواصفات محددة)',
  'settings.customization.options.commission.costs': 'التكاليف',
  'settings.customization.options.commission.add-rule': '+ إضافة قاعدة تكلفة',
  'settings.customization.options.commission.applies-to': 'ينطبق على',
  'settings.customization.options.commission.method': 'الطريقة',
  'settings.customization.options.commission.entry': 'الدخول',
  'settings.customization.options.commission.exit': 'الخروج',
  'settings.customization.options.commission.round-trip':
    'ذهابًا وإيابًا (دخول وخروج)',
  'settings.customization.options.commission.all-accounts': 'جميع الحسابات',
  'settings.customization.options.commission.per-side': 'لكل جهة تنفيذ',
  'settings.customization.options.commission.remove-rule':
    'إزالة قاعدة التكلفة',
  'button.remove': 'إزالة',
  'button.move-up': 'نقل للأعلى',
  'button.move-down': 'نقل للأسفل',
  'settings.customization.trade-fields': 'حقول الصفقة المخصصة',
  'settings.customization.custom-fields.description':
    'أضف حقولك الخاصة إلى كل صفقة، مثل الجلسة والإطار الزمني وتقييم نمط التداول. تظهر في تبويب المتقدم في نموذج الصفقة، وتُحفظ في بيانات ملاحظتها، ويمكن عرضها كأعمدة قابلة للفرز والتصفية في سجل الصفقات.',
  'settings.customization.custom-fields.title': 'الحقول المخصصة ({count})',
  'settings.customization.custom-fields.manage-desc':
    'إدارة الحقول المخصصة في نموذج الصفقة',
  'settings.customization.custom-fields.type-dropdown': 'القائمة المنسدلة',
  'settings.customization.custom-fields.type-multiselect': 'الاختيار المتعدد',
  'settings.customization.custom-fields.type-suffix': 'الحقل',
  'settings.customization.custom-fields.option-count.one':
    'عدد الخيارات: {count}',
  'settings.customization.custom-fields.option-count.few':
    'عدد الخيارات: {count}',
  'settings.customization.custom-fields.option-count.many':
    'عدد الخيارات: {count}',
  'settings.customization.custom-fields.option-count.other':
    'عدد الخيارات: {count}',
  'settings.customization.custom-fields.no-fields': 'لم تُعرّف حقول مخصصة بعد',
  'settings.customization.custom-fields.no-fields-desc':
    'ابدأ بحقل ستراجعه لاحقًا، مثل جلسة التداول أو مدى توافق نمط التداول مع خطتك.',
  'settings.customization.custom-fields.add-new': 'إضافة حقل جديد',
  'settings.customization.custom-fields.edit-field-with-name':
    'تعديل «{fieldLabel}»',
  'settings.customization.custom-fields.configure-desc':
    'اضبط إعدادات الحقول المخصصة أدناه',
  'settings.customization.custom-fields.actions': 'الإجراءات',
  'settings.customization.custom-fields.actions-desc': 'إدارة حقولك المخصصة',
  'settings.customization.custom-fields.add-button': 'إضافة حقل مخصص',
  'settings.customization.custom-fields.delete-all-button': 'حذف جميع الحقول',
  'settings.customization.custom-fields.editor.title': 'إعدادات الحقل',
  'settings.customization.custom-fields.editor.label': 'تسمية الحقل',
  'settings.customization.custom-fields.editor.label-desc':
    'اسم العرض لهذا الحقل',
  'settings.customization.custom-fields.editor.label-placeholder':
    'أدخل تسمية الحقل',
  'settings.customization.custom-fields.editor.key':
    'مفتاح الخصائص (Frontmatter)',
  'settings.customization.custom-fields.editor.key-desc':
    'سيظهر هذا المفتاح في بيانات الخصائص لملاحظات الصفقات:',
  'settings.customization.custom-fields.editor.key-placeholder': 'field_name',
  'settings.customization.custom-fields.editor.key-reserved':
    '⚠️ اسم حقل محجوز',
  'settings.customization.custom-fields.editor.type': 'نوع الحقل',
  'settings.customization.custom-fields.editor.type-desc': 'نوع حقل الإدخال',
  'settings.customization.custom-fields.editor.placeholder': 'النص الإرشادي',
  'settings.customization.custom-fields.editor.placeholder-desc':
    'نص إرشادي اختياري يظهر عندما يكون الحقل فارغًا',
  'settings.customization.custom-fields.editor.placeholder-input':
    'أدخل نصًا إرشاديًا',
  'settings.customization.custom-fields.editor.trade-log': 'سجل الصفقات',
  'settings.customization.custom-fields.editor.trade-log-desc':
    'التحكم في طريقة ظهور هذا الحقل عند إضافته عمودًا في سجل الصفقات',
  'settings.customization.custom-fields.editor.column-label':
    'تسمية عمود سجل الصفقات',
  'settings.customization.custom-fields.editor.column-label-desc':
    'تسمية اختيارية أقصر تُستخدم في ترويسة سجل الصفقات فقط',
  'settings.customization.custom-fields.editor.column-label-placeholder':
    'استخدام تسمية الحقل افتراضيًا',
  'settings.customization.custom-fields.editor.display-as-currency':
    'العرض كعملة',
  'settings.customization.custom-fields.editor.display-as-currency-desc':
    'تنسيق هذا الحقل الرقمي كقيمة نقدية في سجل الصفقات فقط',
  'settings.customization.custom-fields.editor.dropdown-sort':
    'وضع فرز القائمة المنسدلة',
  'settings.customization.custom-fields.editor.dropdown-sort-desc':
    'الفرز معطّل افتراضيًا. فعّله فقط عندما يكون لترتيب خيارات هذه القائمة معنى.',
  'settings.customization.custom-fields.editor.dropdown-sort.disabled': 'معطّل',
  'settings.customization.custom-fields.editor.dropdown-sort.alphabetical':
    'أبجدي',
  'settings.customization.custom-fields.editor.dropdown-sort.numeric': 'رقمي',
  'settings.customization.custom-fields.editor.dropdown-sort.option-order':
    'ترتيب الخيارات المُحدد',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display':
    'العرض عند الطي',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display-desc':
    'اختر طريقة عرض قيم الاختيار المتعدد عندما يكون العرض الموسع لسجل الصفقات متوقفًا',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.count':
    'شارة العدد',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.values':
    'قائمة القيم',
  'settings.customization.custom-fields.editor.validation': 'قواعد التحقق',
  'settings.customization.custom-fields.editor.validation-desc':
    'قواعد التحقق من صحة الحقول',
  'settings.customization.custom-fields.editor.validation.required':
    'حقل إلزامي',
  'settings.customization.custom-fields.editor.validation.required-desc':
    'جعل هذا الحقل إلزاميًا',
  'settings.customization.custom-fields.editor.validation.min-length':
    'الحد الأدنى للطول',
  'settings.customization.custom-fields.editor.validation.min-length-desc':
    'الحد الأدنى لعدد الأحرف',
  'settings.customization.custom-fields.editor.validation.no-min':
    'لا يوجد حد أدنى',
  'settings.customization.custom-fields.editor.validation.max-length':
    'أقصى طول',
  'settings.customization.custom-fields.editor.validation.max-length-desc':
    'الحد الأقصى لعدد الأحرف',
  'settings.customization.custom-fields.editor.validation.no-max':
    'لا يوجد حد أقصى',
  'settings.customization.custom-fields.editor.validation.min-value':
    'القيمة الدنيا',
  'settings.customization.custom-fields.editor.validation.min-value-desc':
    'الحد الأدنى المسموح به',
  'settings.customization.custom-fields.editor.validation.max-value':
    'القيمة القصوى',
  'settings.customization.custom-fields.editor.validation.max-value-desc':
    'الحد الأقصى المسموح به',
  'settings.customization.custom-fields.editor.options': 'الخيارات',
  'settings.customization.custom-fields.editor.options-desc':
    'الاختيارات المتاحة لهذا الحقل',
  'settings.customization.custom-fields.editor.add-option': 'إضافة خيار جديد',
  'settings.customization.custom-fields.editor.add-option-desc':
    'أدخل اختيارًا جديدًا',
  'settings.customization.custom-fields.editor.add-option-placeholder':
    'أدخل خيارًا جديدًا',
  'settings.customization.custom-fields.editor.allow-create':
    'السماح بإنشاء خيارات جديدة',
  'settings.customization.custom-fields.editor.allow-create-desc':
    'يمكن للمستخدمين إنشاء خيارات جديدة عند استخدام هذا الحقل في نماذج التداول',
  'settings.customization.custom-fields.editor.save': 'حفظ الحقل',
  'settings.customization.custom-fields.editor.delete': 'حذف الحقل',
  'settings.customization.custom-fields.type.text': 'النص',
  'settings.customization.custom-fields.type.number': 'الرقم',
  'settings.customization.custom-fields.type.date': 'التاريخ',
  'settings.customization.custom-fields.type.datetime': 'التاريخ والوقت',
  'settings.customization.custom-fields.type.time': 'الوقت',
  'settings.customization.custom-fields.error.cannot-save':
    'تعذّر حفظ الحقل: {error}',
  'settings.customization.custom-fields.error.duplicate-key':
    'يوجد حقل آخر بمفتاح الخصائص (frontmatter) هذا',
  'settings.customization.custom-fields.error.save-failed': 'تعذّر حفظ الحقل.',
  'settings.customization.custom-fields.notice.import-summary':
    'استُورد {validCount} حقلًا صالحًا من أصل {totalCount}',
  'settings.customization.custom-fields.delete.confirm-message':
    'هل تريد بالتأكيد حذف الحقل المخصص «{fieldLabel}»؟',
  'settings.customization.custom-fields.delete.cannot-undo':
    'لا يمكن التراجع عن هذا الإجراء.',
  'settings.customization.custom-fields.convert.action':
    'تحويل {fieldLabel} إلى تقييم',
  'settings.customization.custom-fields.convert.title':
    'تحويل {fieldLabel} إلى تقييم',
  'settings.customization.custom-fields.convert.editor-name': 'التقييم المدمج',
  'settings.customization.custom-fields.convert.editor-desc':
    'يوفّر Journalit تقييمًا بالنجوم لكل صفقة. انقل قيمة {fieldLabel} لكل صفقة إليه.',
  'settings.customization.custom-fields.convert.intro':
    'تصبح قيمة {fieldLabel} لكل صفقة تقييمها بالنجوم. تبقى قيم {fieldLabel} حتى تزيل الحقل.',
  'settings.customization.custom-fields.convert.empty':
    'لا توجد صفقات لها قيمة {fieldLabel}.',
  'settings.customization.custom-fields.convert.scale-label':
    'مقياس {fieldLabel}',
  'settings.customization.custom-fields.convert.scale-out-of': 'من {max}',
  'settings.customization.custom-fields.convert.scale-custom': 'مخصص',
  'settings.customization.custom-fields.convert.scale-custom-max': 'أعلى قيمة',
  'settings.customization.custom-fields.convert.table':
    'قيم {fieldLabel} وتقييماتها',
  'settings.customization.custom-fields.convert.col-trades': 'الصفقات',
  'settings.customization.custom-fields.convert.value-rating': 'تقييم {value}',
  'settings.customization.custom-fields.convert.skip': 'لن يُحوَّل',
  'settings.customization.custom-fields.convert.unreadable.one':
    '{count} صفقة لها قيمة لا يمكن قراءتها كتقييم ولن تُحوَّل.',
  'settings.customization.custom-fields.convert.unreadable.other':
    '{count} صفقات لها قيمة لا يمكن قراءتها كتقييم ولن تُحوَّل.',
  'settings.customization.custom-fields.convert.conflict.one':
    '{count} صفقة لها تقييم مختلف بالفعل',
  'settings.customization.custom-fields.convert.conflict.other':
    '{count} صفقات لها تقييم مختلف بالفعل',
  'settings.customization.custom-fields.convert.conflict-keep':
    'الإبقاء على تقييمها',
  'settings.customization.custom-fields.convert.conflict-overwrite':
    'استخدام {fieldLabel}',
  'settings.customization.custom-fields.convert.summary-rate.one':
    'سيُقيِّم {count} صفقة',
  'settings.customization.custom-fields.convert.summary-rate.other':
    'سيُقيِّم {count} صفقات',
  'settings.customization.custom-fields.convert.summary-done.one':
    '{count} محوَّلة بالفعل',
  'settings.customization.custom-fields.convert.summary-done.other':
    '{count} محوَّلة بالفعل',
  'settings.customization.custom-fields.convert.summary-skip.one':
    '{count} لن تُحوَّل',
  'settings.customization.custom-fields.convert.summary-skip.other':
    '{count} لن تُحوَّل',
  'settings.customization.custom-fields.convert.submit.one':
    'تقييم {count} صفقة',
  'settings.customization.custom-fields.convert.submit.other':
    'تقييم {count} صفقات',
  'settings.customization.custom-fields.convert.continue': 'متابعة',
  'settings.customization.custom-fields.convert.progress':
    'جارٍ تقييم الصفقات: {done} من {total}',
  'settings.customization.custom-fields.convert.done.one':
    'تم تقييم {count} صفقة.',
  'settings.customization.custom-fields.convert.done.other':
    'تم تقييم {count} صفقات.',
  'settings.customization.custom-fields.convert.changed.one':
    'تغيّرت {count} صفقة بعد فتح هذه النافذة ولم تُعدَّل. افتحها مرة أخرى لتضمينها.',
  'settings.customization.custom-fields.convert.changed.other':
    'تغيّرت {count} صفقات بعد فتح هذه النافذة ولم تُعدَّل. افتحها مرة أخرى لتضمينها.',
  'settings.customization.custom-fields.convert.failed.one':
    'تعذّر تحديث {count} صفقة:',
  'settings.customization.custom-fields.convert.failed.other':
    'تعذّر تحديث {count} صفقات:',
  'settings.customization.custom-fields.convert.remove-title':
    'إزالة {fieldLabel}؟',
  'settings.customization.custom-fields.convert.remove-desc.one':
    'يحذف {fieldLabel} من {count} صفقة أصبح تقييمها يحمل القيمة، ثم يحذف الحقل.',
  'settings.customization.custom-fields.convert.remove-desc.other':
    'يحذف {fieldLabel} من {count} صفقات أصبح تقييمها يحمل القيمة، ثم يحذف الحقل.',
  'settings.customization.custom-fields.convert.remove-keeps.one':
    'تحتفظ {count} صفقة بقيمة {fieldLabel} لأنها لم تُحوَّل.',
  'settings.customization.custom-fields.convert.remove-keeps.other':
    'تحتفظ {count} صفقات بقيمة {fieldLabel} لأنها لم تُحوَّل.',
  'settings.customization.custom-fields.convert.remove-confirm.one':
    'حذف {fieldLabel} من {count} صفقة وحذف الحقل؟',
  'settings.customization.custom-fields.convert.remove-confirm.other':
    'حذف {fieldLabel} من {count} صفقات وحذف الحقل؟',
  'settings.customization.custom-fields.convert.remove-views':
    'ستتوقف أعمدة سجل الصفقات والفلاتر وكتل التخطيط التي تستخدم {fieldLabel} عن عرضه.',
  'settings.customization.custom-fields.convert.remove': 'إزالة {fieldLabel}',
  'settings.customization.custom-fields.convert.remove-progress':
    'جارٍ إزالة {fieldLabel}: {done} من {total}',
  'settings.customization.custom-fields.convert.removed':
    'تمت إزالة {fieldLabel}. تم الاحتفاظ بتقييماتك.',
  'settings.customization.custom-fields.convert.remove-incomplete':
    'لم يتم تحديث بعض الصفقات، لذلك تم الإبقاء على {fieldLabel}. افتح هذه النافذة مرة أخرى لإكمال الإزالة.',
  'settings.customization.custom-fields.convert.remove-field-failed':
    'تمت إزالة {fieldLabel} من كل الصفقات، لكن تعذّر حذف الحقل. احذفه من حقول الصفقات المخصصة.',
  'settings.customization.custom-fields.convert.field-changed':
    'تم تغيير {fieldLabel} أو حذفه في مكان آخر، لذا لم يتم تحديث الصفقات المتبقية. افتح هذه النافذة مرة أخرى للمتابعة.',
  'settings.customization.custom-fields.reset.confirm-message':
    'هل تريد بالتأكيد حذف جميع الحقول المخصصة؟',
  'settings.customization.custom-fields.saved-options.title':
    'خيارات مخصصة محفوظة',
  'settings.customization.custom-fields.saved-options.description':
    'إدارة الخيارات التي أنشأها المستخدمون للحقول المخصصة',
  'settings.customization.custom-fields.saved-options.delete-error':
    'تعذّر حذف الخيار.',
  'settings.customization.custom-fields.saved-options.clear-error':
    'تعذّر مسح الخيارات.',
  'settings.customization.custom-fields.option.delete-confirm':
    'هل تريد بالتأكيد حذف الخيار «{optionName}»؟',
  'settings.customization.custom-fields.option.clear-confirm':
    'هل تريد بالتأكيد حذف جميع الخيارات المحفوظة للحقل «{fieldLabel}»؟',
  'settings.customization.review-fields': 'حقول المراجعة المخصصة',
  'settings.customization.review-fields.description':
    'أنشئ حقولًا مخصصة لملاحظات المراجعة. تُحفظ هذه الحقول ضمن reviewCustomFields ويمكن توريثها لاحقًا بين المراجعات الشهرية والأسبوعية واليومية.',
  'settings.customization.review-fields.title': 'حقول المراجعة ({count})',
  'settings.customization.review-fields.manage-desc':
    'إدارة الحقول المخصصة لملاحظات المراجعة',
  'settings.customization.review-fields.no-fields':
    'لم تُعرّف حقول مراجعة مخصصة بعد',
  'settings.customization.review-fields.no-fields-desc':
    'تستخدم أدوات ملاحظات المراجعة هذه الحقول، ولا تظهر في نموذج الصفقة أو سجل الصفقات.',
  'settings.customization.review-fields.add-button': 'إضافة حقل مراجعة',
  'settings.customization.review-fields.delete-all-button':
    'حذف جميع حقول المراجعة',
  'settings.customization.review-fields.add-new': 'إضافة حقل مراجعة جديد',
  'settings.customization.review-fields.edit-field-with-name':
    'تعديل «{fieldLabel}»',
  'settings.customization.review-fields.configure-desc':
    'اضبط إعدادات حقول المراجعة أدناه',
  'settings.customization.review-fields.actions-desc':
    'إدارة حقول المراجعة المخصصة',
  'settings.customization.review-fields.default-label': 'حقل مراجعة جديد',
  'settings.customization.review-fields.unknown-field': 'حقل مراجعة غير معروف',
  'settings.customization.review-fields.field-summary':
    'النوع: {type} • المراجعات: {reviews}',
  'settings.customization.review-fields.error.save-failed':
    'تعذّر حفظ حقل المراجعة.',
  'settings.customization.review-fields.delete.confirm-message':
    'هل تريد بالتأكيد حذف حقل المراجعة المخصص «{fieldLabel}»؟',
  'settings.customization.review-fields.reset.confirm-message':
    'هل تريد بالتأكيد حذف جميع حقول المراجعة المخصصة؟',
  'settings.customization.review-fields.editor.title': 'إعدادات حقل المراجعة',
  'settings.customization.review-fields.editor.label-desc':
    'اسم العرض لحقل المراجعة هذا',
  'settings.customization.review-fields.editor.label-placeholder':
    'أدخل تسمية حقل المراجعة',
  'settings.customization.review-fields.editor.key': 'مفتاح المراجعة',
  'settings.customization.review-fields.editor.key-desc':
    'سيُحفظ هذا المفتاح في بيانات الخصائص لملاحظة المراجعة ضمن',
  'settings.customization.review-fields.editor.type-desc':
    'نوع الإدخال لحقل المراجعة',
  'settings.customization.review-fields.editor.description': 'الوصف',
  'settings.customization.review-fields.editor.description-desc':
    'نص مساعدة اختياري لحقل المراجعة هذا',
  'settings.customization.review-fields.editor.description-placeholder':
    'اشرح كيفية استخدام هذا الحقل',
  'settings.customization.review-fields.editor.placeholder-desc':
    'نص إرشادي اختياري يظهر عند إدخال قيمة مراجعة محلية',
  'settings.customization.review-fields.editor.placeholder-input':
    'أدخل نصًا إرشاديًا لحقل المراجعة',
  'settings.customization.review-fields.editor.group': 'مجموعة الحقل',
  'settings.customization.review-fields.editor.group-desc':
    'اختر مجموعة حقل المراجعة التي ينتمي إليها هذا الحقل.',
  'settings.customization.review-fields.groups.add-button': 'إضافة مجموعة',
  'settings.customization.review-fields.groups.default-name': 'مجموعة جديدة',
  'settings.customization.review-fields.groups.untitled': 'مجموعة بلا عنوان',
  'settings.customization.review-fields.groups.ungrouped': 'بلا مجموعة',
  'settings.customization.review-fields.groups.field-count':
    'عدد الحقول: {count}',
  'settings.customization.review-fields.groups.empty':
    'لا توجد حقول في هذه المجموعة حتى الآن.',
  'settings.customization.review-fields.groups.rename-prompt': 'اسم المجموعة',
  'settings.customization.review-fields.groups.delete-message':
    'هل تريد حذف مجموعة حقول المراجعة «{groupName}»؟',
  'settings.customization.review-fields.groups.delete-note':
    'ستصبح حقول هذه المجموعة بلا مجموعة، ولن تُحذف قيم المراجعة المحفوظة.',
  'settings.customization.review-fields.groups.error.duplicate':
    'توجد بالفعل مجموعة حقل مراجعة بهذا الاسم.',
  'settings.customization.review-fields.groups.error.save-failed':
    'تعذّر حفظ مجموعة حقول المراجعة.',
  'settings.customization.review-fields.editor.compact': 'عرض مضغوط',
  'settings.customization.review-fields.editor.compact-desc':
    'تفضيل العرض المدمج عند ظهور هذا الحقل في أدوات المراجعة',
  'settings.customization.review-fields.editor.appears-on': 'يظهر في',
  'settings.customization.review-fields.editor.appears-on-desc':
    'أنواع ملاحظات المراجعة التي يمكن أن يظهر فيها هذا الحقل',
  'settings.customization.review-fields.editor.editable-on': 'قابل للتحرير في',
  'settings.customization.review-fields.editor.editable-on-desc':
    'أنواع ملاحظات المراجعة التي يمكن إدخال قيمة محلية فيها',
  'settings.customization.review-fields.editor.inherit-to': 'يُورّث إلى',
  'settings.customization.review-fields.editor.inherit-to-desc':
    'أنواع ملاحظات المراجعة ذات الإطار الزمني الأدنى التي يمكنها عرض القيم الموروثة من هذا الحقل',
  'settings.customization.review-fields.editor.inheritance': 'تفعيل التوريث',
  'settings.customization.review-fields.editor.inheritance-desc':
    'السماح بقراءة هذا الحقل من ملاحظات مراجعة ذات إطار زمني أعلى',
  'settings.customization.review-fields.editor.inheritance-mode': 'وضع الوراثة',
  'settings.customization.review-fields.editor.inheritance-mode-desc':
    'تُورَّث القيم من المراجعات الفرعية وفق وضع الوراثة المحدد.',
  'settings.customization.review-fields.editor.sources': 'مصادر التوريث',
  'settings.customization.review-fields.editor.sources-desc':
    'أنواع المراجعة ذات الإطار الزمني الأعلى التي يمكن لهذا الحقل أن يرث منها',
  'settings.customization.review-fields.editor.options-desc':
    'الاختيارات المتاحة لحقل المراجعة هذا',
  'settings.customization.review-fields.editor.allow-create-desc':
    'يمكن للمستخدمين إنشاء خيارات جديدة عند استخدام هذا الحقل في ملاحظات المراجعة',
  'settings.customization.review-fields.editor.save': 'حفظ حقل المراجعة',
  'settings.customization.review-fields.editor.delete': 'حذف حقل المراجعة',
  'settings.customization.review-fields.inheritance-mode.inherit-only':
    'موروث فقط',
  'settings.customization.review-fields.inheritance-mode.local-only':
    'محلي فقط',
  'settings.customization.review-fields.inheritance-mode.inherit-and-local':
    'الموروثة والمحلية',
  'onboarding.welcome.title': 'مرحبا بك في Journalit',
  'onboarding.welcome.subtitle': 'دفتر تداول موجود على جهازك.',
  'onboarding.welcome.cta': 'إعداد دفتر التداول الخاص بي',
  'onboarding.welcome.chart.week': 'الأسبوع {count}',
  'onboarding.view.title': 'إعداد Journalit',
  'onboarding.common.continue': 'تابع',
  'onboarding.common.close': 'إغلاق',
  'onboarding.features.badge.pro': 'PRO',
  'onboarding.features.graphic.syncing': 'جارٍ مزامنة الصفقات...',
  'onboarding.features.graphic.complete': 'اكتملت المزامنة',
  'onboarding.features.graphic.direction.long': 'شراء',
  'onboarding.features.graphic.direction.short': 'بيع',
  'onboarding.features.graphic.status.win': 'رابحة',
  'onboarding.features.graphic.status.loss': 'خاسرة',
  'onboarding.activation.title': 'تسجيل الدخول إلى Journalit',
  'onboarding.activation.status.initializing': 'جارٍ إنشاء رمز المصادقة...',
  'onboarding.activation.status.error': 'فشل تسجيل الدخول',
  'onboarding.activation.error.init':
    'تعذّر بدء تسجيل الدخول. تحقّق من اتصالك بالإنترنت وحاول مجددًا.',
  'onboarding.activation.error.denied':
    'تم رفض تسجيل الدخول. يمكنك تسجيل الدخول لاحقا من الإعدادات.',
  'onboarding.activation.error.expired':
    'انتهت صلاحية رمز المصادقة. أعد بدء تسجيل الدخول.',
  'onboarding.activation.error.generic': 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
  'onboarding.activation.error.save':
    'تم تسجيل الدخول بنجاح لكن فشل في الحفظ. يرجى إعادة تشغيل الإضافة والمحاولة مرة أخرى.',
  'onboarding.activation.error.connection':
    'انقطع الاتصال. يرجى فحص الإنترنت والمحاولة مرة أخرى.',
  'onboarding.activation.notice.invalid-url':
    'رابط التفعيل غير صالح. يرجى التواصل مع الدعم.',
  'onboarding.activation.notice.popup-blocked-manual':
    'يرجى فتح هذا الرابط في متصفحك: {url}',
  'onboarding.activation.notice.copy-code-failed':
    'فشل في نسخ الكود. يرجى النسخ يدويا.',
  'onboarding.activation.label.code': 'رمز المصادقة الخاص بك',
  'onboarding.activation.button.copy': 'نسخ الرمز',
  'onboarding.activation.button.copy-link': 'نسخ الرابط',
  'onboarding.activation.button.copied': 'تم النسخ!',
  'onboarding.activation.step.open-browser': 'انقر أدناه لفتح متصفحك',
  'onboarding.activation.step.enter-code': 'أدخل رمز المصادقة الخاص بك',
  'onboarding.activation.step.complete-signin': 'إكمال تسجيل الدخول',
  'onboarding.activation.step.return-here': 'ارجع هنا للإكمال التلقائي',
  'onboarding.activation.button.open-browser': 'افتح المتصفح لتسجيل الدخول',
  'onboarding.activation.waiting.title': 'بانتظار تسجيل الدخول...',
  'onboarding.activation.waiting.hint': 'يستغرق ذلك عادةً أقل من دقيقة',
  'onboarding.activation.success.title': 'تسجيل الدخول اكتمل!',
  'onboarding.notice.complete-failed': 'تعذّر حفظ اكتمال الإعداد الأولي.',
  'onboarding.notice.completed': 'أصبح دفتر تداولك جاهزًا. اكتمل الإعداد الأولي.',
  'onboarding.familiarity.title': 'هل استخدمت Obsidian من قبل؟',
  'onboarding.familiarity.subtitle':
    'يعمل Journalit داخل Obsidian. إذا كان Obsidian جديدًا عليك، فسنعرض لك ما تحتاج إليه فقط.',
  'onboarding.familiarity.option.yes.label': 'نعم، أعرف طريقي',
  'onboarding.familiarity.option.yes.description': 'تجاوز التوجيه.',
  'onboarding.familiarity.option.no.label': 'لا، أنا مستخدم جديد لـ Obsidian',
  'onboarding.familiarity.option.no.description':
    'شاشة موجزة واحدة دون جولة إرشادية.',
  'onboarding.orientation.title': 'أربعة أشياء يجب معرفتها',
  'onboarding.orientation.subtitle':
    'هذا كل ما تحتاج إلى معرفته لاستخدام Journalit.',
  'onboarding.orientation.inside.title': 'يعمل Journalit داخل Obsidian',
  'onboarding.orientation.inside.body':
    'لا تحتاج إلى تعلم Obsidian أولًا. هذه الشاشة جزء من Journalit.',
  'onboarding.orientation.sidebar.title': 'الشريط الجانبي هو طريقة تحركك',
  'onboarding.orientation.sidebar.body':
    'الصفحة الرئيسية ولوحة المعلومات وسجل الصفقات ومراجعاتك كلها هناك.',
  'onboarding.orientation.sidebar.action': 'أرني الشريط الجانبي',
  'onboarding.orientation.sidebar.action-mobile': 'افتح الشريط الجانبي',
  'onboarding.orientation.sidebar.hint':
    'ستجده على اليسار. ستبقى هذه الشاشة مفتوحة.',
  'onboarding.orientation.sidebar.hint-mobile':
    'يفتح فوق هذه الشاشة. اسحب أو اضغط خارجها للعودة.',
  'onboarding.orientation.tabs.title': 'العروض مفتوحة كعلامات تبويب',
  'onboarding.orientation.tabs.body': 'مثل هذا التبويب. تنقّل بينها من الأعلى.',
  'onboarding.orientation.privacy.title': 'يبقى دفتر تداولك على جهازك',
  'onboarding.orientation.privacy.body':
    'الملاحظات ولقطات الشاشة والمراجعات ملفات خاصة بك. ولا تمر عبر خوادم Journalit إلا الصفقات التي تستوردها أو تزامنها.',
  'onboarding.orientation.continue': 'فهمت',
  'onboarding.data-source.title': 'أين توجد صفقاتك الآن؟',
  'onboarding.data-source.subtitle':
    'انقل سجلك لتصبح إحصاءاتك ذات معنى منذ اليوم الأول.',
  'onboarding.data-source.option.broker.label': 'على وسيطي أو منصتي',
  'onboarding.data-source.option.broker.description':
    'قم بتوصيله، أو استورد ما يصدره.',
  'onboarding.data-source.option.file.label': 'في جدول بياناتي الخاص',
  'onboarding.data-source.option.file.description':
    'يومية تحتفظ بها في Excel أو Google Sheets أو CSV.',
  'onboarding.data-source.option.fresh.label':
    'لا يوجد مكان بعد، أنا أبدأ من جديد',
  'onboarding.data-source.option.fresh.description': 'أضف الصفقات عند تنفيذها.',
  'onboarding.data-source.option.sample.label':
    'ليس لدي صفقات بعد، أريد استكشاف عينة',
  'onboarding.data-source.option.sample.description':
    'تصفّح دفتر تداول جاهزًا قبل إضافة صفقاتك.',
  'onboarding.broker.title': 'أي وسيط أو منصة؟',
  'onboarding.awaiting.sign-in.action': 'سجل الدخول للمتابعة',
  'onboarding.awaiting.sign-in.body':
    'سجّل الدخول أو أنشئ حساب Journalit مجانيًا أولًا. بعد ذلك تُضاف صفقاتك إلى دفتر تداولك.',
  'onboarding.broker.badge.sync': 'مزامنة تلقائية',
  'onboarding.broker.search': 'البحث عن الوسطاء والمنصات',
  'onboarding.broker.subtitle': 'سنختار أفضل طريقة لجلب صفقاتك.',
  'onboarding.broker.option.unlisted.label': 'غير مدرج',
  'onboarding.broker.option.metatrader4.label': 'MetaTrader 4',
  'onboarding.broker.option.metatrader5.label': 'MetaTrader 5',
  'onboarding.broker.request.title': 'وسيطك غير مدرج؟ أخبرنا باسمه',
  'onboarding.broker.request.body':
    'نضيف وسطاء جددًا بناءً على الطلبات. أخبرنا باسم الوسيط (وتساعدنا عينة من ملف تصديره)؛ وحتى يُضاف، يمكنك ربط أعمدة ملف التصدير يدويًا.',
  'onboarding.broker.request.discord': 'اطلبها على ديسكورد',
  'onboarding.broker.request.continue': 'المتابعة بالاستيراد اليدوي',
  'onboarding.broker.loading': 'جارٍ التحقق من الوسطاء المدعومين...',
  'onboarding.broker.offline':
    'لم أتمكن من تحميل القائمة كاملة. لا يزال بإمكانك الاتصال بوسيط مدعوم أو استيراد ملف.',
  'onboarding.personalise.title': 'بعض الخيارات السريعة',
  'onboarding.personalise.subtitle': 'نخصّص Journalit بناءً على إجاباتك.',
  'onboarding.personalise.style.question': 'كيف تتداول؟',
  'onboarding.personalise.style.scalping': 'العديد من الصفقات يوميا',
  'onboarding.personalise.style.intraday':
    'بضع صفقات في اليوم، من دون الاحتفاظ بمراكز مفتوحة لليوم التالي',
  'onboarding.personalise.style.swing': 'صفقات أحتفظ بها لأيام أو أسابيع',
  'onboarding.personalise.style.position': 'صفقات أحتفظ بها لأسابيع أو أشهر',
  'onboarding.personalise.account.question': 'أي نوع من الحساب؟',
  'onboarding.personalise.account.personal': 'شخصي',
  'onboarding.personalise.account.practice': 'حساب تجريبي أو للتدريب',
  'onboarding.personalise.account.prop': 'تحدي شركة تداول مموّل أو حساب مموّل',
  'onboarding.personalise.asset.question': 'ما الأصول التي تتداولها غالبًا؟',
  'onboarding.personalise.asset.stock': 'الأسهم',
  'onboarding.personalise.asset.futures': 'العقود الآجلة',
  'onboarding.personalise.asset.forex': 'الفوركس',
  'onboarding.personalise.asset.crypto': 'العملات الرقمية',
  'onboarding.personalise.asset.options': 'عقود الخيارات',
  'onboarding.personalise.asset.mixed': 'مزيج',
  'onboarding.first-trade.title': 'أضف أول صفقة لك',
  'onboarding.first-trade.subtitle':
    'دفتر تداولك جاهز. سجّل صفقة ليبدأ Journalit العمل ببياناتها.',
  'onboarding.first-trade.cta': 'أضيف أول صفقة لي',
  'onboarding.first-trade.sample': 'استكشاف باستخدام بيانات عينة',
  'onboarding.preparing-sample.title': 'تجهيز دفتر التداول التجريبي',
  'onboarding.preparing-sample.body':
    'لن يستغرق ذلك سوى ثوانٍ قليلة. قد يصبح Obsidian أبطأ قليلًا أثناء كتابة الملاحظات.',
  'onboarding.preparing-sample.starting': 'جارٍ البدء…',
  'onboarding.preparing-sample.hint':
    'يمكنك إزالة دفتر التداول التجريبي في أي وقت من شارته الموجودة في الزاوية.',
  'onboarding.preparing-sample.failed.title':
    'تعذّر إنشاء دفتر التداول التجريبي',
  'onboarding.preparing-sample.failed.body':
    'يمكنك المحاولة مرة أخرى، أو اختيار طريقة أخرى للبدء.',
  'onboarding.preparing-sample.retry': 'المحاولة مجددًا',
  'onboarding.sample-exploring.title': 'أنت تستكشف دفتر التداول التجريبي',
  'onboarding.sample-exploring.body':
    'خذ وقتك في الاستكشاف. عند الخروج من العينة، ستعود إلى هنا لتخصيص دفتر تداولك وإضافة صفقتك الأولى.',
  'onboarding.sample-exploring.exit': 'اخرج من العينة واستمر',
  'onboarding.sample-exploring.failed.title':
    'تعذّرت استعادة دفتر التداول التجريبي',
  'onboarding.sample-exploring.failed.body':
    'اخرج من العينة لإزالة ما تبقى منها، ثم تابع إعداد دفتر تداولك.',
  'onboarding.awaiting.first-sync.title': 'أكمل الاتصال بوسيطك',
  'onboarding.awaiting.first-sync.body':
    'أكمل الربط في الإعدادات > مزامنة الصفقات. عند مزامنة صفقاتك الأولى، تُغلق شاشة الإعداد تلقائيًا.',
  'onboarding.awaiting.first-sync.action': 'افتح مزامنة الصفقات',
  'onboarding.awaiting.first-import.title': 'استورد ملفك',
  'onboarding.awaiting.first-import.body':
    'أكمل الاستيراد في تبويب استيراد الصفقات. بمجرد استيراد صفقاتك الأولى، تُغلق شاشة الإعداد تلقائيًا.',
  'onboarding.awaiting.first-import.action': 'افتح استيراد الصفقات',
  'onboarding.awaiting.first-trade.title': 'احفظ أول صفقة لك',
  'onboarding.awaiting.first-trade.body':
    'عند حفظ صفقتك الأولى، تُغلق شاشة الإعداد تلقائيًا.',
  'onboarding.awaiting.first-trade.action': 'أضف صفقة',
  'onboarding.awaiting.change-route': 'اختر طريقة مختلفة',
  'onboarding.notice.personalise-failed':
    'تعذّر تطبيق اختيارات الإعداد. يمكنك تعديلها لاحقًا من الإعدادات.',
  'onboarding.notice.trade-sync-open-failed': 'تعذّر فتح مزامنة الصفقات.',
  'onboarding.notice.skip-failed': 'تعذّر حفظ تخطي الإعداد الأولي.',
  'widget.goals.title.daily': 'الأهداف اليومية',
  'widget.goals.title.weekly': 'الأهداف الأسبوعية',
  'widget.goals.title.monthly': 'الأهداف الشهرية',
  'widget.goals.title.quarterly': 'الأهداف ربع السنوية',
  'widget.goals.title.yearly': 'الأهداف السنوية',
  'widget.goals.title.default': 'الأهداف',
  'widget.goals.tooltip.daily':
    'العناصر المضافة هنا تنطبق على هذا اليوم فقط. للعناصر المتكررة في جميع مراجعات DRC الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.goals.tooltip.weekly':
    'تنطبق العناصر المضافة هنا على هذا الأسبوع فقط. ولإضافة عناصر متكررة إلى جميع المراجعات الأسبوعية الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.goals.tooltip.monthly':
    'تنطبق العناصر المضافة هنا على هذا الشهر فقط. ولإضافة عناصر متكررة إلى جميع المراجعات الشهرية الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.goals.tooltip.quarterly':
    'تنطبق العناصر المضافة هنا على ربع السنة هذا فقط. ولإضافة عناصر متكررة إلى جميع المراجعات ربع السنوية الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.goals.tooltip.yearly':
    'تنطبق العناصر المضافة هنا على هذا العام فقط. ولإضافة عناصر متكررة إلى جميع المراجعات السنوية الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.goals.completed': 'المكتمل: {completed}/{total}',
  'widget.goals.placeholder': 'إضافة هدف جديد...',
  'widget.goals.empty.preview': 'لا توجد أهداف محددة',
  'widget.goals.empty.default': 'لا توجد أهداف. أضف هدفًا أدناه.',
  'widget.goals.invalid-context':
    'تتطلب أداة الأهداف ملاحظة مراجعة من نوع DRC أو أسبوعية أو شهرية أو ربع سنوية أو سنوية',
  'widget.goals.aria.edit': 'تعديل الهدف',
  'widget.goals.aria.delete': 'حذف الهدف',
  'review.header.guide.intro.title': 'تبدأ مراجعتك هنا',
  'review.header.guide.intro.description':
    'كل ما تحتاجه للتنقل وإدارة هذه المراجعة موجود في الترويسة.',
  'review.header.guide.reviewed.title': 'وضع علامة تمت المراجعة',
  'review.header.guide.reviewed.description':
    'انقر على الدائرة لوضع علامة تمت المراجعة على هذه الملاحظة. انقر مرة أخرى للتراجع.',
  'review.header.guide.dates.title': 'التنقل بين المراجعات',
  'review.header.guide.dates.description':
    'انقر على تاريخ مثل يونيو أو 2026 لفتح ملاحظة المراجعة المقابلة.',
  'review.header.guide.controls.title': 'التصفية والتخطيط والتنقل',
  'review.header.guide.controls.description':
    'استخدم رمز القمع لتصفية الصفقات، و«تبديل التخطيط» لتغيير تخطيط الملاحظة، و«السابق» / «القادم» للتنقل بين فترات المراجعة.',
  'widget.header.name': 'الترويسة',
  'widget.header.invalid-context':
    'بيانات مقدمة الملاحظة غير صالحة: يلزم حقل "type" (drc/weekly-review/monthly-review/quarterly-review/trade) وحقل التاريخ ("date" للمراجعات أو "entryTime" للصفقات).',
  'widget.header.aria.mark-reviewed': 'انقر لوضع علامة «تمت المراجعة»',
  'widget.header.aria.mark-not-reviewed': 'انقر لوضع علامة «غير مُراجَعة»',
  'widget.header.unknown-instrument': 'غير معروف',
  'widget.header.week': 'الأسبوع {number}',
  'widget.header.quarter': 'ر{number}',
  'widget.header.drc': 'DRC',
  'widget.header.nav.prev': 'السابق',
  'widget.header.nav.next': 'القادم',
  'widget.header.month.0': 'يناير',
  'widget.header.month.1': 'فبراير',
  'widget.header.month.2': 'مارس',
  'widget.header.month.3': 'أبريل',
  'widget.header.month.4': 'مايو',
  'widget.header.month.5': 'يونيو',
  'widget.header.month.6': 'يوليو',
  'widget.header.month.7': 'أغسطس',
  'widget.header.month.8': 'سبتمبر',
  'widget.header.month.9': 'أكتوبر',
  'widget.header.month.10': 'نوفمبر',
  'widget.header.month.11': 'ديسمبر',
  'widget.header.month-short.0': 'يناير',
  'widget.header.month-short.1': 'فبراير',
  'widget.header.month-short.2': 'مارس',
  'widget.header.month-short.3': 'أبريل',
  'widget.header.month-short.4': 'مايو',
  'widget.header.month-short.5': 'يونيو',
  'widget.header.month-short.6': 'يوليو',
  'widget.header.month-short.7': 'أغسطس',
  'widget.header.month-short.8': 'سبتمبر',
  'widget.header.month-short.9': 'أكتوبر',
  'widget.header.month-short.10': 'نوفمبر',
  'widget.header.month-short.11': 'ديسمبر',
  'widget.picker.placeholder': 'اختر أداة...',
  'widget.picker.search-placeholder': 'ابحث في الأدوات...',
  'widget.picker.search-label': 'ابحث في الأدوات...',
  'widget.picker.clear-search': 'مسح البحث عن الأداة',
  'widget.picker.results-label': 'الأدوات المتاحة',
  'widget.picker.no-results': 'لا توجد أدوات تطابق بحثك',
  'widget.category.charts': 'الرسوم البيانية',
  'widget.category.statistics': 'الإحصائيات',
  'widget.category.content': 'المحتوى',
  'widget.category.tables': 'الجداول',
  'widget.category.layout': 'التخطيط',
  'widget.goals.name': 'الأهداف',
  'widget.goals.description': 'الأهداف اليومية مع خانات اختيار الإنجاز',
  'widget.review.name': 'مراجعة',
  'widget.review.description': 'درجات الأداء الذهني والتقني',
  'widget.review-context-fields.name': 'حقول سياق المراجعة',
  'widget.review-context-fields.description':
    'حقول سياق مخصصة قابلة للتعديل لملاحظات المراجعة',
  'widget.review-context-fields.group.default': 'سياق المراجعة',
  'widget.review-context-fields.empty-title':
    'لا توجد حقول سياق مراجعة معدة لهذا النوع من المراجعة.',
  'widget.review-context-fields.empty-desc':
    'أنشئ حقول مراجعة مخصصة في الإعدادات لتسجيل التوجه والتركيز والنية وغيرها من سياقات التخطيط.',
  'widget.review-context-fields.configure': 'إعداد حقول المراجعة',
  'widget.review-context-fields.service-unavailable':
    'حقول المراجعة المخصصة غير متوفرة بعد.',
  'widget.review-context-fields.unsupported-type': 'نوع حقل مراجعة غير مدعوم.',
  'widget.review-context-fields.source-missing':
    'المراجعة الأم هذه غير موجودة بعد.',
  'widget.review-context-fields.source-invalid':
    'المراجعة الأم هذه موجودة لكنها ليست ملاحظة مراجعة صالحة.',
  'widget.review-context-fields.source-empty':
    'لم تُعبّأ قيم موروثة في المراجعة الأصلية بعد.',
  'widget.review-context-fields.input-placeholder': 'إضافة {field}',
  'widget.review-context-fields.expand-all': 'توسيع كل الأطر الزمنية',
  'widget.review-context-fields.collapse-all': 'طي الأطر الزمنية',
  'widget.review-context-fields.show-all': 'عرض الكل ({count})',
  'widget.review-context-fields.show-less': 'عرض أقل',
  'widget.review-context-fields.show-source': 'إظهار {source}',
  'widget.review-context-fields.hide-source': 'إخفاء {source}',
  'widget.review.title': 'مراجعة الأداء',
  'widget.review.mental-game': 'الأداء الذهني',
  'widget.review.technical-game': 'التقييم الفني للتداول',
  'widget.review.star-hint': 'انقر لنجمة كاملة، وانقر مرة أخرى لنصف نجمة',
  'widget.review.invalid-context':
    "تتطلب أداة المراجعة ملاحظة DRC أو مراجعة أسبوعية (نوع بيانات المقدمة: 'drc' أو 'weekly-review').",
  'widget.checklist.name': 'قائمة التحقق',
  'widget.checklist.description': 'قائمة التحقق من التحضير قبل الجلسة',
  'widget.session-mistakes.name': 'أخطاء الجلسة',
  'widget.session-mistakes.description':
    'تتبع الأخطاء السلوكية في نهاية الجلسة خلال اليوم',
  'widget.key-levels.name': 'المستويات الرئيسية',
  'widget.key-levels.description': 'مستويات أسعار مهمة يجب مراقبتها',
  'widget.market-bias.name': 'اتجاه السوق',
  'widget.market-bias.description':
    'حدد اتجاهًا شرائيًا أو محايدًا أو بيعيًا لليوم أو الأسبوع',
  'widget.market-bias.title.day': 'الاتجاه اليومي',
  'widget.market-bias.title.week': 'الاتجاه الأسبوعي',
  'widget.market-bias.tooltip':
    'بدّل بين اتجاه عام واحد واتجاه لكل رمز تداول من إعدادات هذه الأداة في منشئ التخطيط.',
  'widget.market-bias.overall.day': 'اتجاهك اليوم',
  'widget.market-bias.overall.week': 'اتجاهك هذا الأسبوع',
  'widget.market-bias.long': 'شراء',
  'widget.market-bias.neutral': 'محايد',
  'widget.market-bias.short': 'بيع',
  'widget.market-bias.row-aria': 'الاتجاه لـ {row}',
  'widget.market-bias.save-failed': 'تعذر حفظ اتجاهك.',
  'widget.market-bias.invalid-context':
    'هذه الأداة متوفرة فقط في DRC والمراجعات الأسبوعية',
  'widget.trade-plans.name': 'خطط التداول',
  'widget.trade-plans.description':
    'خطط للصفقات التي تريد تنفيذها في ذلك اليوم أو الأسبوع، وحدد نتيجة كل خطة',
  'widget.trade-plans.title.day': 'خطط التداول',
  'widget.trade-plans.title.week': 'خطط التداول لهذا الأسبوع',
  'widget.trade-plans.add': 'إضافة خطة',
  'widget.trade-plans.link-trade': 'ربط صفقة',
  'widget.trade-plans.empty.day': 'لا توجد خطط لهذا اليوم',
  'widget.trade-plans.empty.week': 'لا توجد خطط لهذا الأسبوع',
  'widget.trade-plans.more-setups': '{count} أخرى: {setups}',
  'widget.trade-plans.planned-on': 'خُطط في {day}',
  'widget.trade-plans.level.entry': 'الدخول {price}',
  'widget.trade-plans.level.stop': 'الوقف {price}',
  'widget.trade-plans.level.target': 'الهدف {price}',
  'widget.trade-plans.open-plan': 'فتح الخطة {name}',
  'widget.trade-plans.invalid-context':
    'هذه الأداة متوفرة فقط في DRC والمراجعات الأسبوعية',
  'templateEditor.widget.market-bias.bias-for': 'الاتجاه لـ',
  'templateEditor.widget.market-bias.bias-for.overall': 'اتجاه عام واحد',
  'templateEditor.widget.market-bias.bias-for.tickers': 'كل رمز تداول',
  'templateEditor.widget.market-bias.tickers': 'رموز التداول',
  'templateEditor.widget.market-bias.tickers-placeholder':
    'اكتب رمز تداول واضغط Enter',
  'templateEditor.widget.market-bias.tickers-empty':
    'أضف رمز تداول. حتى ذلك الحين تعرض الأداة اتجاهًا عامًا واحدًا.',
  'actions.review.market-bias': 'اتجاه السوق: {value}',
  'actions.review.market-bias.clear': 'مسح اتجاه السوق',
  'widget.key-events.name': 'الأحداث الرئيسية',
  'widget.key-events.description': 'الأحداث المهمة خلال تلك الفترة',
  'widget.key-events.title': 'الأحداث الرئيسية',
  'widget.key-events.tooltip':
    'تُحفظ الأحداث الرئيسية في مراجعتك الأسبوعية، ويمكن إضافتها أو تعديلها هنا في DRC.',
  'widget.key-events.placeholder': 'اختر حدثًا أو أنشئه',
  'widget.key-events.color-label': 'اللون:',
  'widget.key-events.color-aria': 'اختيار اللون {color}',
  'widget.key-events.day-label': 'اليوم:',
  'widget.key-events.currency-label': 'العملة:',
  'widget.key-events.time-label': 'الوقت:',
  'widget.key-events.field-unset': 'غير محدد',
  'widget.key-events.notes-placeholder': 'ملاحظات حول هذا الحدث (اختياري)',
  'widget.key-events.notes-label': 'ملاحظات',
  'widget.key-events.default-notes-tooltip':
    'تُدار الملاحظات الافتراضية من الإعدادات ← التخصيص ← الأحداث. يؤدي اختيار حدث هنا إلى تعبئة ملاحظاته الافتراضية المحفوظة تلقائيًا.',
  'widget.key-events.add-button': 'إضافة حدث',
  'widget.key-events.today': 'اليوم',
  'widget.key-events.day-picker-label': 'اليوم',
  'widget.key-events.show-all-days': 'عرض الأسبوع كاملًا',
  'widget.key-events.show-one-day': 'عرض يوم واحد',
  'widget.key-events.event-count.one': '{count} حدث',
  'widget.key-events.event-count.few': '{count} أحداث',
  'widget.key-events.event-count.many': '{count} حدثًا',
  'widget.key-events.event-count.other': '{count} حدث',
  'widget.key-events.mark-no-news': 'لا أخبار',
  'widget.key-events.news-question': 'هل توجد أخبار مؤثرة في السوق اليوم؟',
  'widget.key-events.no-news': 'لا توجد أخبار مهمة اليوم',
  'widget.key-events.clear-no-news': 'إزالة علامة لا أخبار',
  'widget.key-events.empty-state': 'لا توجد أحداث رئيسية اليوم',
  'widget.key-events.empty-state-sub': 'أضف الأحداث في مراجعتك الأسبوعية',
  'widget.key-events.open-calendar-aria': 'افتح التقويم الاقتصادي',
  'widget.key-events.restore-auto-import': 'استعادة الأحداث المستوردة تلقائيًا',
  'widget.key-events.restore-missing-events':
    'استعادة الأحداث المفقودة ({count})',
  'widget.missed-trades.name': 'الصفقات الفائتة',
  'widget.missed-trades.description': 'صفقات رصدتها لكنك لم تنفذها',
  'widget.images.name': 'الرسوم البيانية والوسائط',
  'widget.images.description': 'عارض وسائط دوّار مع دعم رفع الملفات',
  'widget.images.invalid-context':
    "تتطلب أداة الوسائط ملاحظة مراجعة (النوع: 'drc' أو 'weekly-review' أو 'monthly-review' أو 'quarterly-review' أو 'yearly-review').",
  'widget.images.alt-prefix': 'وسائط المراجعة',
  'widget.images.open-fullscreen': 'افتح الوسائط {index} بملء الشاشة',
  'widget.images.delete': 'حذف الوسائط',
  'widget.images.empty': 'لا توجد وسائط',
  'widget.images.placeholder': 'الصق رابط الوسائط أو مسار الملف...',
  'widget.images.placeholder-add-more': 'أضف المزيد من الوسائط...',
  'widget.images.notice-remove-failed': 'تعذّرت إزالة الوسائط من هذه الملاحظة.',
  'widget.mark-reviewed.name': 'وضع علامة «تمت المراجعة»',
  'widget.mark-reviewed.description':
    'شريط لوضع علامة اكتمال على المراجعة مع تسجيل الوقت',
  'widget.mark-reviewed.status.reviewed': 'تمت المراجعة',
  'widget.mark-reviewed.status.pending': 'بانتظار المراجعة',
  'widget.mark-reviewed.button.undo': 'إلغاء علامة المراجعة',
  'widget.mark-reviewed.button.mark': 'وضع علامة «تمت المراجعة»',
  'widget.pnl-chart.name': 'منحنى رأس المال',
  'widget.pnl-chart.description': 'الربح والخسارة التراكميان بمرور الوقت',
  'widget.drawdown-chart.name': 'التراجع',
  'widget.drawdown-chart.description':
    'مبلغ تراجع الصفقات المغلقة عن أعلى ربح وخسارة محقّقين سابقًا',
  'widget.directional-pnl.name': 'الربح والخسارة حسب الاتجاه',
  'widget.directional-pnl.description': 'مقارنة أداء صفقات الشراء والبيع',
  'widget.directional-drawdown.name': 'التراجع المحقق حسب الاتجاه',
  'widget.directional-drawdown.description':
    'منحنيات تراجع منفصلة لصفقات الشراء والبيع المغلقة',
  'widget.long-drawdown.name': 'تراجع صفقات الشراء',
  'widget.long-drawdown.description':
    'منحنى مبالغ التراجع لصفقات الشراء المغلقة فقط',
  'widget.short-drawdown.name': 'تراجع صفقات البيع',
  'widget.short-drawdown.description':
    'منحنى مبالغ التراجع لصفقات البيع المغلقة فقط',
  'widget.trades-chart.name': 'ربح وخسارة الصفقة',
  'widget.trades-chart.description': 'شريط الربح والخسارة لكل صفقة',
  'widget.trades-chart-daily.name': 'الربح والخسارة اليوميان',
  'widget.trades-chart-daily.description': 'الربح والخسارة مجمّعان حسب اليوم',
  'widget.trades-chart-weekly.name': 'الربح والخسارة الأسبوعيان',
  'widget.trades-chart-weekly.description': 'الربح والخسارة مجمّعان حسب الأسبوع',
  'widget.trades-chart-monthly.name': 'الربح والخسارة الشهريان',
  'widget.trades-chart-monthly.description': 'الربح والخسارة مجمّعان حسب الشهر',
  'widget.trades-chart-quarterly.name': 'الربح والخسارة ربع السنويان',
  'widget.trades-chart-quarterly.description':
    'الربح والخسارة مجمّعان حسب ربع السنة',
  'widget.stats.name': 'شبكة الإحصائيات',
  'widget.stats.description': 'مقاييس الأداء الرئيسية في شبكة',
  'widget.stats.no-trades': 'لا توجد صفقات مغلقة لهذه الفترة',
  'widget.stats.vs-prev': 'مقابل السابق',
  'common.r-missing.title': 'لا يوجد R لهذه الصفقة',
  'common.r-missing.trade':
    'لا تحتوي هذه الصفقة على مبلغ مخاطرة، لذا لا يمكن عرض نتيجتها بوحدة R.',
  'common.r-missing.fix':
    'أضف مبلغ مخاطرة، أو حدّد مبلغ مخاطرة افتراضيًا في الإعدادات.',
  'common.r-coverage.partial':
    'بناءً على {valid} من أصل {total} صفقة. الصفقات التي ليس لها مبلغ مخاطرة لا تُحتسب في R.',
  'common.r-coverage.none':
    'لا توجد هنا أي صفقة لها مبلغ مخاطرة، لذا لا يوجد R لعرضه.',
  'dashboard.r-coverage.no-comparison':
    'لم يُعرض أي تغيير: فترة المقارنة لا تحتوي على قيمة R لهذا المؤشر.',
  'dashboard.metrics.past-30d': 'آخر 30 يومًا',
  'widget.stats.net-pnl': 'صافي الربح والخسارة',
  'widget.stats.win-rate': 'نسبة الصفقات الرابحة',
  'widget.stats.profit-factor': 'معامل الربحية',
  'widget.stats.expectancy': 'القيمة المتوقعة للصفقة',
  'widget.stats.total-trades': 'إجمالي الصفقات',
  'widget.stats.avg-win': 'متوسط ربح الصفقة الرابحة',
  'widget.stats.avg-loss': 'متوسط الخسارة',
  'widget.stats.pl-ratio': 'نسبة الربح إلى الخسارة',
  'widget.account-breakdown.name': 'تفصيل الحسابات',
  'widget.account-breakdown.description':
    'قارن الأداء عبر الحسابات خلال فترة المراجعة هذه',
  'widget.account-breakdown.empty': 'لا توجد صفقات مغلقة لهذه الفترة',
  'widget.account-breakdown.column.account': 'الحساب',
  'widget.account-breakdown.column.trades': 'الصفقات',
  'widget.account-breakdown.column.pnl': 'صافي الربح والخسارة',
  'widget.account-breakdown.column.win-rate': 'نسبة الصفقات الرابحة',
  'widget.account-breakdown.column.profit-factor': 'معامل الربحية',
  'widget.tag-performance.name': 'أداء الوسوم',
  'widget.tag-performance.description': 'تحليل الأداء حسب وسم الصفقة',
  'widget.setup-performance.name': 'أداء نمط التداول',
  'widget.setup-performance.description': 'تحليل الأداء حسب نمط التداول',
  'widget.best-worst-trades.name': 'أفضل وأسوأ الصفقات',
  'widget.best-worst-trades.description': 'أفضل الصفقات الرابحة والخاسرة',
  'widget.best-worst.best-trade': 'أفضل صفقة',
  'widget.best-worst.worst-trade': 'أسوأ صفقة',
  'widget.best-worst.no-win-trades': 'لا توجد صفقات رابحة',
  'widget.best-worst.no-loss-trades': 'لا صفقات خاسرة',
  'widget.best-worst.best-month': 'أفضل شهر',
  'widget.best-worst.worst-month': 'أسوأ شهر',
  'widget.best-worst.no-profitable-months': 'لا توجد أشهر مربحة',
  'widget.best-worst.no-losing-months': 'لا توجد أشهر خاسرة',
  'widget.best-worst.n-trades': 'عدد الصفقات: {count}',
  'widget.best-worst.win-rate': 'نسبة الصفقات الرابحة: {rate}٪',
  'widget.best-worst-days.name': 'أفضل وأسوأ الأيام',
  'widget.best-worst-days.description': 'الأيام الأعلى والأدنى ربحًا وخسارةً',
  'widget.best-worst-days.best-day': 'أفضل يوم',
  'widget.best-worst-days.worst-day': 'أسوأ يوم',
  'widget.best-worst-days.no-profitable-days': 'لا توجد أيام مربحة',
  'widget.best-worst-days.no-losing-days': 'لا توجد أيام خاسرة',
  'widget.best-worst-days.trade-count.one': 'عدد الصفقات: {count}',
  'widget.best-worst-days.trade-count.few': 'عدد الصفقات: {count}',
  'widget.best-worst-days.trade-count.many': 'عدد الصفقات: {count}',
  'widget.best-worst-days.trade-count.other': 'عدد الصفقات: {count}',
  'widget.best-worst-days.win-rate': 'نسبة الصفقات الرابحة: {rate}٪',
  'widget.best-worst-days.invalid-context':
    'هذه الأداة متوفرة فقط في المراجعات الأسبوعية والشهرية',
  'widget.position-size.title': 'حجم المركز',
  'widget.position-size.save-defaults': 'حفظ كإعداد افتراضي',
  'widget.position-size.reset-defaults': 'إعادة التعيين إلى الإعدادات الافتراضية',
  'widget.position-size.stock-crypto': 'الأسهم/العملات الرقمية',
  'widget.position-size.futures': 'العقود الآجلة',
  'widget.position-size.forex': 'الفوركس',
  'widget.position-size.account-balance': 'رصيد الحساب',
  'widget.position-size.risk-percent': 'نسبة المخاطرة',
  'widget.position-size.entry-price': 'سعر الدخول',
  'widget.position-size.profit-target-optional': 'هدف الربح (اختياري)',
  'widget.position-size.currency-pair': 'زوج العملات',
  'widget.position-size.stop-loss-pips': 'وقف الخسارة (بالبيب)',
  'widget.position-size.target-pips-optional': 'الهدف (بالنقاط، اختياري)',
  'widget.position-size.placeholder.example': 'مثل: {value}',
  'widget.position-size.enter-values': 'أدخل القيم',
  'widget.position-size.risk': 'المخاطرة',
  'widget.position-size.reward': 'العائد',
  'widget.position-size.stop': 'الوقف',
  'widget.position-size.pts': 'نقاط',
  'widget.position-size.mini': 'ميني',
  'widget.position-size.pip-value-info':
    'قيمة النقطة: ${value} (لوت قياسي) | حجم النقطة: {size}',
  'widget.position-size.futures-info':
    '${dollar}/نقطة | حجم التيك: {size} = ${value}',
  'widget.position-size.investment-dollar': 'الاستثمار ($)',
  'widget.position-size.investment': 'الاستثمار',
  'widget.best-worst-weeks.name': 'أفضل وأسوأ الأسابيع',
  'widget.best-worst-weeks.description': 'الأسابيع الأعلى والأدنى ربحًا وخسارةً',
  'widget.best-worst-weeks.best-week': 'أفضل أسبوع',
  'widget.best-worst-weeks.worst-week': 'أسوأ أسبوع',
  'widget.best-worst-weeks.no-profitable': 'لا توجد أسابيع مربحة',
  'widget.best-worst-weeks.no-losing': 'لا توجد أسابيع خاسرة',
  'widget.best-worst-weeks.week-name': 'الأسبوع {number} ({start} - {end})',
  'widget.best-worst-weeks.trade-count': 'عدد الصفقات: {count}',
  'widget.best-worst-weeks.win-rate': 'نسبة الصفقات الرابحة: {percent}٪',
  'widget.best-worst-weeks.invalid-context':
    'تتوفر هذه الأداة في المراجعات الأسبوعية والشهرية وربع السنوية والسنوية فقط',
  'widget.best-worst-months.name': 'أفضل وأسوأ الأشهر',
  'widget.best-worst-months.description': 'الأشهر الأعلى والأدنى ربحًا وخسارة',
  'widget.best-worst-months.invalid-context':
    'تتوفر هذه الأداة في المراجعات ربع السنوية والسنوية فقط',
  'widget.best-worst-quarters.name': 'أفضل وأسوأ الأرباع',
  'widget.best-worst-quarters.description':
    'أرباع السنة الأعلى والأدنى ربحًا وخسارةً',
  'widget.best-worst-quarters.best-quarter': 'أفضل ربع',
  'widget.best-worst-quarters.worst-quarter': 'أسوأ ربع',
  'widget.best-worst-quarters.no-profitable': 'لا توجد أرباع سنة مربحة',
  'widget.best-worst-quarters.no-losing': 'لا توجد أرباع خاسرة',
  'widget.best-worst-quarters.trade-count': 'عدد الصفقات: {count}',
  'widget.best-worst-quarters.win-rate': 'نسبة الصفقات الرابحة: {percent}٪',
  'widget.best-worst-quarters.invalid-context':
    'هذه الأداة متوفرة فقط في المراجعات السنوية',
  'widget.technical-game.name': 'الأداء الفني',
  'widget.technical-game.description':
    'توزيع الدرجات الفنية أسبوعيًا من مراجعات DRC.',
  'widget.mental-game.name': 'الأداء الذهني',
  'widget.mental-game.description':
    'توزيع الدرجات الذهنية أسبوعيًا من مراجعات DRC.',
  'widget.demon-tracker.name': 'متتبّع الأخطاء المتكررة',
  'widget.demon-tracker.description': 'تتبع أخطاء التداول المتكررة',
  'widget.trading-score.title': 'درجة التداول',
  'widget.trading-score.no-data': 'لا توجد بيانات تداول',
  'widget.trading-score.breakdown-title': 'تفصيل الدرجة',
  'widget.trading-score.close-breakdown': 'إغلاق التفصيل',
  'widget.trading-score.of-weeks': 'من {count}',
  'widget.trading-score.start-trading': 'ابدأ التداول لإظهار درجتك',
  'widget.trading-score.one-week-down': 'مضى أسبوع، استمر!',
  'widget.trading-score.weeks-to-unlock.one':
    'الأسابيع المتبقية لفتح الميزة: {count}',
  'widget.trading-score.weeks-to-unlock.few':
    'الأسابيع المتبقية لفتح الميزة: {count}',
  'widget.trading-score.weeks-to-unlock.many':
    'الأسابيع المتبقية لفتح الميزة: {count}',
  'widget.trading-score.weeks-to-unlock.other':
    'الأسابيع المتبقية لفتح الميزة: {count}',
  'widget.trading-score.trades-to-unlock.one':
    'الصفقات المتبقية لفتح الميزة: {count}',
  'widget.trading-score.trades-to-unlock.few':
    'الصفقات المتبقية لفتح الميزة: {count}',
  'widget.trading-score.trades-to-unlock.many':
    'الصفقات المتبقية لفتح الميزة: {count}',
  'widget.trading-score.trades-to-unlock.other':
    'الصفقات المتبقية لفتح الميزة: {count}',
  'widget.trading-score.collect-more-data':
    'اجمع مزيدًا من البيانات لإظهار درجتك',
  'widget.trading-score.trades-logged.one': 'الصفقات المسجلة: {count}',
  'widget.trading-score.trades-logged.few': 'الصفقات المسجلة: {count}',
  'widget.trading-score.trades-logged.many': 'الصفقات المسجلة: {count}',
  'widget.trading-score.trades-logged.other': 'الصفقات المسجلة: {count}',
  'widget.trading-score.trades-count': 'عدد الصفقات: {count}',
  'widget.trading-score.weight': 'الوزن: {weight}٪',
  'widget.trading-score.weeks-suffix': '· {weeks} أسبوع',
  'widget.trading-score.axis-aria': '{axis}: {score} نقاط، {weight}٪ وزن',
  'widget.trading-score.phase.insufficient': 'بيانات غير كافية',
  'widget.trading-score.phase.developing': 'قيد التكوين',
  'widget.trading-score.phase.established': 'راسخة',
  'widget.trading-score.axis.profitability': 'الربحية',
  'widget.trading-score.axis.riskManagement': 'إدارة المخاطر',
  'widget.trading-score.axis.execution': 'التنفيذ',
  'widget.trading-score.axis.consistency': 'الاتساق',
  'widget.trading-score.axis.returnConsistency': 'اتساق العائد',
  'widget.trading-score.axis.experience': 'الخبرة',
  'widget.trading-score.axis.profitability.desc':
    'يقيس معامل الربحية والقيمة المتوقعة لكل صفقة',
  'widget.trading-score.axis.riskManagement.desc':
    'يقيس التحكم في أقصى تراجع والقدرة على التعافي منه',
  'widget.trading-score.axis.execution.desc':
    'يقيس نسبة الصفقات الرابحة ومتوسط نسبة الربح إلى الخسارة',
  'widget.trading-score.axis.consistency.desc':
    'يقيس استقرار العائد والتحكم في السلاسل',
  'widget.trading-score.axis.returnConsistency.desc':
    'يقيس مدى اتساق جني الأرباح وأوامر وقف الخسارة',
  'widget.trading-score.axis.experience.desc':
    'يقيس أسابيع التداول النشطة والاتساق',
  'widget.trades.name': 'الصفقات',
  'widget.trades.description': 'قائمة الصفقات مع التفاصيل الرئيسية',
  'widget.trade-review.name': 'مراجعة الصفقة',
  'widget.trade-review.description':
    'مراجعة كل صفقة باستخدام الصور والحقائق الأساسية والأسئلة القابلة للتخصيص',
  'widget.trade-review.question.win-what-worked': 'ما الذي نجح؟',
  'widget.trade-review.placeholder.win-what-worked':
    'ما الذي نفّذته جيدًا في هذه الصفقة؟',
  'widget.trade-review.question.win-repeatable':
    'هل كانت هذه الصفقة قابلة للتكرار؟',
  'widget.trade-review.placeholder.win-repeatable':
    'ما الذي جعل هذه الصفقة قابلة للتكرار؟',
  'widget.trade-review.question.key-lesson': 'درس رئيسي',
  'widget.trade-review.placeholder.key-lesson':
    'ما الذي يجب أن تتذكره من هذه الصفقة؟',
  'widget.trade-review.question.loss-what-went-wrong':
    'ما الذي سار على نحو خاطئ؟',
  'widget.trade-review.placeholder.loss-what-went-wrong': 'ما سبب هذه الخسارة؟',
  'widget.trade-review.question.loss-valid-or-mistake':
    'هل كانت هذه خسارة منضبطة أم خطأ في التنفيذ؟',
  'widget.trade-review.placeholder.loss-valid-or-mistake':
    'وضّح ما إذا كانت الخسارة منضبطة وفق العملية أم كان يمكن تجنبها.',
  'widget.trade-review.question.loss-avoid-next-time':
    'ما الذي سأتجنبه في المرة القادمة؟',
  'widget.trade-review.placeholder.loss-avoid-next-time':
    'ما السلوك المحدد الذي ينبغي تغييره؟',
  'widget.trade-review.question.be-managed-correctly':
    'هل أُديرت هذه الصفقة بصورة صحيحة؟',
  'widget.trade-review.placeholder.be-managed-correctly':
    'هل توافقت الإدارة مع خطتك؟',
  'widget.trade-review.status.reviewed': 'تمت المراجعة',
  'widget.trade-review.status.pending': 'بانتظار المراجعة',
  'widget.trade-review.image-alt-prefix': 'صورة مراجعة الصفقة',
  'widget.trade-review.no-image': 'لا توجد صورة للصفقة',
  'widget.trade-review.placeholder.default': 'اكتب أفكارك...',
  'widget.trade-review.step-count': 'السؤال {current} من {total}',
  'widget.trade-review.step-follow-up': 'سؤال متابعة',
  'widget.trade-review.previous-question': 'السؤال السابق',
  'widget.trade-review.next-question': 'السؤال التالي',
  'widget.trade-review.done-answering': 'إنهاء الأسئلة',
  'widget.trade-review.edit-answer': 'تعديل الإجابة: {question}',
  'widget.trade-review.no-answer': 'لا توجد إجابة',
  'widget.trade-review.summary': 'الملخص',
  'widget.trade-review.finish': 'إنهاء',
  'widget.trade-review.back-to-summary': 'العودة إلى الملخص',
  'widget.trade-review.not-answered-count': 'بلا إجابة: {count}',
  'widget.trade-review.all-answered': 'تمت الإجابة على الكل',
  'widget.trade-review.open-trade-note': 'افتح ملاحظة الصفقة',
  'widget.trade-review.field.entry': 'الدخول',
  'widget.trade-review.field.exit': 'الخروج',
  'widget.trade-review.field.duration': 'المدة',
  'widget.trade-review.field.risk': 'المخاطر',
  'widget.trade-review.field.account': 'الحساب',
  'widget.trade-review.field.setup': 'نمط تداول',
  'widget.trade-review.field.mistakes': 'الأخطاء',
  'widget.trade-review.field.tags': 'الوسوم',
  'widget.trade-review.more-context': 'مزيد من السياق',
  'widget.trade-review.field.position-size': 'الحجم',
  'widget.trade-review.field.stop-loss': 'وقف الخسارة',
  'widget.trade-review.field.take-profit': 'جني الأرباح',
  'widget.trade-review.field.fees': 'الرسوم',
  'widget.trade-review.field.commission': 'العمولة',
  'widget.trade-review.field.mae': 'MAE',
  'widget.trade-review.field.mfe': 'MFE',
  'widget.trade-review.field.thesis': 'فرضية الصفقة',
  'widget.trade-review.field.notes': 'ملاحظات',
  'widget.trade-review.field.custom-fields': 'الحقول المخصصة',
  'widget.trade-review.loading': 'جارٍ تحميل مراجعات الصفقات...',
  'widget.trade-review.no-trades': 'لا توجد صفقات للمراجعة.',
  'widget.trade-review.time.open': 'مفتوح',
  'widget.trade-review.fallback-title': 'الصفقة {index}',
  'widget.backtest-trades.name': 'صفقات الاختبار التاريخي',
  'widget.backtest-trades.description':
    'قائمة صفقات الاختبار التاريخي لهذه الفترة',
  'widget.breakdown-daily.name': 'الملخص اليومي',
  'widget.breakdown-daily.description': 'جدول أداء مجمّع حسب اليوم',
  'widget.breakdown-weekly.name': 'الملخص الأسبوعي',
  'widget.breakdown-weekly.description': 'جدول أداء مجمّع حسب الأسبوع',
  'widget.breakdown-monthly.name': 'ملخص شهري',
  'widget.breakdown-monthly.description': 'جدول أداء مجمّع حسب الشهر',
  'widget.breakdown-quarterly.name': 'تفصيل ربع سنوي',
  'widget.breakdown-quarterly.description': 'جدول أداء مجمّع حسب ربع السنة',
  'widget.breakdown.empty.days-week': 'لا توجد أيام تداول هذا الأسبوع',
  'widget.breakdown.empty.weeks-month': 'لا توجد أسابيع تداول هذا الشهر',
  'widget.breakdown.empty.months-quarter': 'لا توجد أشهر تداول هذا الربع',
  'widget.breakdown.empty.quarters-year': 'لا توجد أرباع تداول هذا العام',
  'widget.table.header.date': 'التاريخ',
  'widget.table.header.week': 'الأسبوع',
  'widget.table.header.month': 'الشهر',
  'widget.table.header.quarter': 'ربع السنة',
  'widget.table.header.trades': 'الصفقات',
  'widget.table.header.pnl': 'P&L',
  'widget.table.header.win-rate': 'نسبة الصفقات الرابحة',
  'widget.table.header.profit-factor': 'PF',
  'widget.table.header.tag': 'الوسم',
  'widget.table.header.setup': 'نمط تداول',
  'widget.table.header.a-games': 'أيام بمستوى A',
  'widget.table.header.b-games': 'أيام بمستوى B',
  'widget.table.header.c-games': 'أيام بمستوى C',
  'widget.table.header.rating': 'التقييم',
  'widget.table.header.avg-rating': 'متوسط التقييم',
  'widget.demon-tracker.column.demon': 'الخطأ',
  'widget.demon-tracker.column.occurrences': 'مرات التكرار',
  'widget.demon-tracker.column.stop-trading': 'أوقف التداول',
  'widget.demon-tracker.period.this-week': 'هذا الأسبوع',
  'widget.demon-tracker.period.this-month': 'هذا الشهر',
  'widget.demon-tracker.period.this-quarter': 'هذا الربع',
  'widget.demon-tracker.period.this-year': 'هذا العام',
  'widget.demon-tracker.empty.title': 'لم تُسجّل أخطاء {period}',
  'widget.demon-tracker.empty.description':
    'تظهر هنا الأخطاء المسجلة في صفقاتك لمساعدتك على اكتشاف الأنماط المتكررة',
  'widget.demon-tracker.summary.unique': 'الأخطاء المختلفة:',
  'widget.demon-tracker.summary.total': 'إجمالي مرات التكرار',
  'widget.demon-tracker.summary.critical': 'حرج ({threshold}+):',
  'widget.markdown-zone.name': 'منطقة Markdown',
  'widget.markdown-zone.description': 'مساحة حرة لمحتوى Markdown',
  'widget.markdown-header.name': 'عنوان القسم',
  'widget.markdown-header.description': 'عنوان Markdown (H1-H6) مع نص مخصص',
  'metric.netPnL.name': 'صافي الربح والخسارة',
  'metric.netPnL.description': 'إجمالي الأرباح والخسائر عبر جميع الصفقات',
  'metric.winRate.name': 'نسبة الصفقات الرابحة',
  'metric.winRate.description': 'نسبة الصفقات الفائزة',
  'metric.profitFactor.name': 'معامل الربحية',
  'metric.profitFactor.description': 'نسبة الربح الإجمالي إلى الخسارة الإجمالية',
  'metric.calmarRatio.name': 'نسبة كالمار',
  'metric.calmarRatio.description':
    'العائد المحقق السنوي مقارنة بأقصى تراجع نسبي',
  'dashboard.calmarRatio.tooltip.formula':
    'العائد السنوي مقسوماً على أقصى تراجع.',
  'dashboard.calmarRatio.unavailable.no-history':
    'لا يوجد سجل لنتائج محققة بعد.',
  'dashboard.calmarRatio.unavailable.capital':
    'رأس المال الأولي بعملة العرض غير متاح.',
  'dashboard.calmarRatio.unavailable.incomplete-history':
    'بعض الأرباح والخسائر المحققة مفقودة.',
  'dashboard.calmarRatio.unavailable.dates': 'بعض تواريخ الصفقات مفقودة.',
  'dashboard.calmarRatio.unavailable.short-history':
    'يتطلب يوماً واحداً على الأقل من السجل.',
  'dashboard.calmarRatio.unavailable.no-drawdown': 'لم يُسجل أي تراجع بعد.',
  'dashboard.calmarRatio.unavailable.non-positive-equity':
    'وصلت حقوق الملكية إلى الصفر أو أقل.',
  'dashboard.calmarRatio.unavailable.non-finite': 'النتيجة أكبر من أن تُحسب.',
  'dashboard.calmarRatio.unavailable.scope':
    'اختر كامل الفترة والحسابات الكاملة فقط.',
  'dashboard.calmarRatio.unavailable.conversion':
    'بعض تحويلات العملات غير متاحة.',
  'metric.sharpeRatio.name': 'نسبة شارب',
  'metric.sharpeRatio.description': 'متوسط ربح وخسارة الصفقة نسبةً إلى تقلبه',
  'metric.expectancy.name': 'القيمة المتوقعة للصفقة',
  'metric.expectancy.description': 'متوسط مبلغ الربح أو الخسارة لكل صفقة',
  'metric.maxDrawdown.name': 'أقصى تراجع',
  'metric.maxDrawdown.description':
    'أكبر انخفاض عن أعلى مستوى سابق للربح والخسارة',
  'metric.bestDay.name': 'أفضل يوم',
  'metric.bestDay.description': 'أعلى ربح وخسارة في يوم واحد',
  'metric.largestWin.name': 'أكبر صفقة رابحة',
  'metric.largestWin.description': 'أكبر صفقة رابحة',
  'metric.largestLoss.name': 'أكبر خسارة',
  'metric.largestLoss.description': 'أكبر صفقة خاسرة',
  'metric.avgTradesPerDay.name': 'متوسط الصفقات / يوم',
  'metric.avgTradesPerDay.description':
    'متوسط الصفقات المغلقة لكل يوم تداول فيه صفقات (لكل جلسة)',
  'metric.commissionAndFees.name': 'العمولات والرسوم',
  'metric.commissionAndFees.description': 'إجمالي العمولات والرسوم المدفوعة',
  'metric.longestWinStreak.name': 'أفضل سلسلة',
  'metric.longestWinStreak.description':
    'أطول سلسلة صفقات رابحة متتالية حسب تاريخ الخروج.',
  'metric.longestLossStreak.name': 'أسوأ سلسلة',
  'metric.longestLossStreak.description':
    'أطول سلسلة خسائر متتالية حسب تاريخ الخروج',
  'metric.numTrades.name': 'إجمالي الصفقات',
  'metric.numTrades.description': 'إجمالي عدد الصفقات المغلقة',
  'metric.numWinTrades.name': 'الصفقات الفائزة',
  'metric.numWinTrades.description': 'عدد الصفقات الفائزة',
  'metric.numLossTrades.name': 'صفقات خاسرة',
  'metric.numLossTrades.description': 'عدد الصفقات الخاسرة',
  'metric.avgWin.name': 'متوسط ربح الصفقة الرابحة',
  'metric.avgWin.description': 'متوسط ربح الصفقات الرابحة',
  'metric.avgLoss.name': 'متوسط الخسارة',
  'metric.avgLoss.description': 'متوسط خسائر الصفقات الخاسرة',
  'metric.avgRR.name': 'متوسط RR (نسبة العائد إلى المخاطرة)',
  'metric.avgRR.description': 'متوسط الربح مقسومًا على متوسط الخسارة',
  'metric.avgRRRiskBased.name': 'متوسط مضاعف المخاطرة (R)',
  'metric.avgRRRiskBased.description':
    'متوسط R الرابح مقارنةً بمتوسط R الخاسر (يتطلب بيانات وقف الخسارة)',
  'metric.avgHoldTime.name': 'متوسط مدة الاحتفاظ',
  'metric.avgHoldTime.description': 'متوسط الوقت في جميع الصفقات المغلقة',
  'metric.avgWinHoldTime.name': 'متوسط مدة الاحتفاظ بالصفقات الرابحة',
  'metric.avgWinHoldTime.description': 'متوسط الوقت في الصفقات المغلقة الناجحة',
  'metric.avgLossHoldTime.name': 'متوسط مدة الاحتفاظ بالصفقات الخاسرة',
  'metric.avgLossHoldTime.description':
    'متوسط الوقت في الصفقات المغلقة الخاسرة',
  'metric.avgWinnerHeat.name': 'متوسط الحركة العكسية للصفقات الرابحة',
  'metric.avgWinnerHeat.description': 'متوسط MAE في الصفقات الرابحة',
  'metric.winnerMaeP90.name': 'المئين 90 للحركة العكسية للصفقات الرابحة (MAE)',
  'metric.winnerMaeP90.description': 'المئين 90 لـ MAE في الصفقات الرابحة',
  'metric.winnerMaeMedian.name': 'وسيط الحركة العكسية للصفقات الرابحة (MAE)',
  'metric.winnerMaeMedian.description': 'وسيط MAE في الصفقات الرابحة',
  'metric.avgLossHeat.name': 'متوسط الحركة العكسية للصفقات الخاسرة',
  'metric.avgLossHeat.description': 'متوسط MAE في الصفقات الخاسرة',
  'metric.winnerAvgMfe.name': 'متوسط الحركة المواتية للصفقات الرابحة (MFE)',
  'metric.winnerAvgMfe.description': 'متوسط MFE في الصفقات الرابحة',
  'metric.loserAvgMfe.name': 'متوسط الحركة المواتية للصفقات الخاسرة (MFE)',
  'metric.loserAvgMfe.description': 'متوسط MFE في الصفقات الخاسرة',
  'metric.winnerMfeP90.name': 'المئين 90 للحركة المواتية للصفقات الرابحة (MFE)',
  'metric.winnerMfeP90.description': 'المئين 90 لـ MFE في الصفقات الرابحة',
  'metric.loserMfeP90.name': 'المئين 90 للحركة المواتية للصفقات الخاسرة (MFE)',
  'metric.loserMfeP90.description': 'المئين 90 لـ MFE في الصفقات الخاسرة',
  'metric.timeInDrawdown.name': 'المدة في التراجع',
  'metric.timeInDrawdown.description':
    'نسبة الوقت الذي قضيته دون أعلى مستوى للربح والخسارة',
  'metric.avgRecoveryTime.name': 'متوسط وقت التعافي',
  'metric.avgRecoveryTime.description': 'متوسط وقت التعافي من التراجع',
  'metric.longestDrawdown.name': 'أطول فترة تراجع',
  'metric.longestDrawdown.description': 'أطول مدة قُضيت في تراجع واحد',
  'metric.drawdownEpisodes.name': 'حلقات التراجع',
  'metric.drawdownEpisodes.description': 'عدد فترات التراجع المنفصلة',
  'onboarding.wizard.skip-aria': 'تخطي هذه الخطوة',
  'onboarding.wizard.skip-onboarding': 'تخطي الإعداد الأولي',
  'guide.skip-guide': 'تخطي الدليل',
  'guide.step-count': 'عدد الخطوات: {count}',
  'guide.step-position': 'الخطوة {current} من {total}',
  'account.create.title': 'إنشاء حساب',
  'account.form.field.name': 'اسم الحساب',
  'account.form.placeholder.name': 'حساب التداول الخاص بي',
  'account.form.field.type': 'نوع الحساب',
  'account.form.type.demo': 'تجريبي',
  'account.form.type.evaluation': 'تقييم',
  'account.form.type.funded': 'مموّل',
  'account.form.field.initial-balance': 'الرصيد الأولي',
  'account.form.field.initial-balance-desc':
    'رصيد الحساب الابتدائي (القيمة الافتراضية 0)',
  'account.form.field.live-balance': 'الرصيد الفعلي',
  'account.form.field.live-balance-desc': 'رصيد حساب الوسيط الحالي',
  'account.form.field.creation-date': 'تاريخ الإنشاء',
  'account.form.field.creation-date-desc': 'عندما تم إنشاء الحساب',
  'account.form.field.currency': 'العملة',
  'account.form.field.currency-desc': 'عملة الحساب الأصلية المستخدمة في العرض',
  'account.form.field.drawdown-type': 'نوع التراجع',
  'account.form.field.drawdown-amount': 'مبلغ التراجع',
  'account.form.field.drawdown-amount-desc': 'الحد الأقصى للتراجع',
  'account.form.field.monthly-cost': 'التكلفة الشهرية',
  'account.form.field.monthly-cost-desc': 'رسوم الاشتراك، تكاليف المنصة',
  'account.form.field.target-type': 'نوع الهدف',
  'account.form.field.target-type-desc': 'قيمة مطلقة أو نسبة مئوية',
  'account.form.field.target-percent': 'الهدف (٪)',
  'account.form.field.target-dollar': 'هدف الربح ($)',
  'account.form.field.target-percent-desc': 'نسبة الربح المستهدفة',
  'account.form.field.target-dollar-desc': 'قيمة الهدف النقدية',
  'account.form.field.target-date': 'التاريخ المستهدف',
  'account.form.field.target-date-desc': 'تاريخ تحقيق هدف الربح',
  'account.form.unsaved-changes.body': 'لديك تغييرات غير محفوظة في هذا الحساب.',
  'account.create.success': 'أُنشئ الحساب «{name}» بنجاح',
  'account.create.error.name-required': 'اسم الحساب مطلوب',
  'account.create.error.name-exists': 'يوجد حساب باسم «{name}» بالفعل',
  'account.create.error.rule-incomplete':
    'كل قاعدة مفعلة تحتاج إلى قيمة أعلى من الصفر',
  'account.create.error.balance-negative': 'لا يمكن أن يكون الرصيد الأولي سالبا',
  'account.create.error.invalid-live-balance': 'الرصيد الفعلي غير صالح',
  'account.create.error.drawdown-required':
    'مبلغ التراجع مطلوب عند تفعيل نوع التراجع',
  'account.create.error.profit-target-required':
    'مقدار الربح المستهدف مطلوب عند تفعيل هدف الربح',
  'account.create.error.profit-target-needs-balance':
    'هدف الربح بالنسبة المئوية يحتاج إلى رصيد أولي. أدخل رصيدًا أوليًا أو استخدم هدفًا بالمبلغ.',
  'account.create.error.phase-profit-target-needs-balance':
    'هدف الربح بالنسبة المئوية يحتاج إلى رصيد بداية للمرحلة. أدخل رصيدًا أو استخدم هدفًا بالمبلغ.',
  'account.create.error.invalid-date': 'تاريخ إنشاء غير صالح',
  'account.create.error.future-date': 'لا يمكن أن يكون تاريخ الإنشاء في المستقبل',
  'account.create.error.cost-negative': 'لا يمكن أن تكون التكلفة الشهرية سالبة.',
  'account.create.error.service-unavailable':
    'خدمة الحساب غير متوفرة. يرجى المحاولة مرة أخرى.',
  'account.create.error.fix-target-date':
    'يرجى إصلاح خطأ تاريخ هدف الربح قبل إنشاء الحساب',
  'account.create.error.invalid-target-date': 'تاريخ هدف الربح غير صالح',
  'account.create.error.failed': 'تعذّر إنشاء الحساب: {error}',
  'account.add-event.title': 'إضافة إيداع أو سحب',
  'account.add-event.field.type': 'نوع المعاملة',
  'account.add-event.field.type-desc': 'الإيداع أو السحب',
  'account.add-event.field.amount': 'المبلغ',
  'account.add-event.field.amount-desc': 'المبلغ في {currency}',
  'account.add-event.field.date': 'التاريخ',
  'account.add-event.field.date-desc': 'تاريخ المعاملة',
  'account.add-event.field.description': 'الوصف (اختياري)',
  'account.add-event.field.description-desc': 'ملاحظات إضافية',
  'account.add-event.type.deposit': 'الإيداع',
  'account.add-event.type.withdrawal': 'السحب',
  'account.add-event.type.prior-payout': 'دفعة قبل Journalit',
  'account.add-event.field.type-desc.prior-payout': 'لا يغيّر الرصيد',
  'account.add-event.placeholder.prior-payout': 'دفعة سابقة',
  'account.add-event.confirm.type.prior-payout': 'دفعة قبل Journalit',
  'account.add-event.placeholder.deposit': 'الإيداع اليدوي',
  'account.add-event.placeholder.withdrawal': 'سحب يدوي',
  'account.add-event.button.add': 'إضافة حركة مالية',
  'account.add-event.button.adding': 'جارٍ الإضافة...',
  'account.add-event.success': 'تمت إضافة {type} بمبلغ {amount} بنجاح',
  'account.add-event.error.amount-required': 'يجب أن يكون المبلغ أكبر من 0',
  'account.add-event.error.date-required': 'التاريخ مطلوب',
  'account.add-event.error.invalid-date': 'صيغة التاريخ غير صالحة',
  'account.add-event.error.future-date':
    'تاريخ المعاملة لا يمكن أن يكون في المستقبل',
  'account.add-event.error.failed': 'خطأ في إضافة معاملة.',
  'account.add-event.confirm.title': 'تأكيد المعاملة',
  'account.add-event.confirm.message':
    'هل تريد إضافة {type} بمبلغ {amount} إلى الحساب "{account}" بتاريخ {date}؟',
  'account.add-event.confirm.description': 'الوصف: {description}',
  'account.risk-metrics.title': 'إدارة المخاطر',
  'account.risk-metrics.drawdown-used': 'المستخدم من حد التراجع',
  'account.risk-metrics.profit-target': 'هدف الربح',
  'account.risk-metrics.profit-target-needs-balance':
    'يحتاج الهدف بالنسبة المئوية إلى رصيد أولي ليُقاس عليه. أدخله من تعديل الحساب أو استخدم هدفًا بالمبلغ.',
  'account.risk-metrics.status.breached': 'مخترَق',
  'account.risk-metrics.status.achieved': 'تم تحقيقه',
  'account.risk-metrics.status.in-progress': 'قيد التقدّم',
  'account.risk-metrics.label.used': 'المستخدم:',
  'account.risk-metrics.label.limit': 'الحد:',
  'account.risk-metrics.label.remaining': 'المتبقي:',
  'account.risk-metrics.label.progress': 'التقدم:',
  'account.risk-metrics.label.target': 'الهدف:',
  'account.risk-metrics.label.target-date': 'التاريخ المستهدف:',
  'account.edit-event.title': 'تعديل {type}',
  'account.edit-event.type.prior-payout': 'دفعة',
  'account.edit-event.field.type': 'نوع المعاملة',
  'account.edit-event.field.type-desc': 'لا يمكن تغييره عند التحرير',
  'account.edit-event.field.amount': 'المبلغ',
  'account.edit-event.field.amount-desc': 'المبلغ في {currency}',
  'account.edit-event.field.date': 'التاريخ',
  'account.edit-event.field.date-desc': 'تاريخ المعاملة',
  'account.edit-event.field.description': 'الوصف (اختياري)',
  'account.edit-event.field.description-desc': 'ملاحظات إضافية',
  'account.edit-event.button.save': 'حفظ التغييرات',
  'account.edit-event.button.saving': 'جارٍ الحفظ...',
  'account.edit-event.button.delete': 'حذف {type}',
  'account.edit-event.button.deleting': 'جارٍ الحذف...',
  'account.edit-event.success.update': 'تم تحديث {type} بنجاح',
  'account.edit-event.success.delete': 'تم حذف {type} بنجاح',
  'account.edit-event.error.update': 'خطأ في تحديث المعاملة.',
  'account.edit-event.error.delete': 'خطأ في حذف المعاملة.',
  'account.edit-event.delete-confirm.title': 'حذف {type}',
  'account.edit-event.delete-confirm.message':
    'هل أنت متأكد أنك تريد حذف {type} بمبلغ {amount} بتاريخ {date}؟',
  'account.edit-event.delete-confirm.warning': 'لا يمكن التراجع عن هذا الإجراء.',
  'account.edit.title': 'تعديل الحساب',
  'account.edit.convert.discard-title': 'تجاهل التغييرات غير المحفوظة؟',
  'account.edit.convert.discard-message':
    'يُفتح إعداد التحدي في نافذة مستقلة ويُغلق هذا النموذج. لن تُحفظ التغييرات التي أجريتها هنا.',
  'account.edit.convert.discard-confirm': 'تجاهل ومتابعة',
  'account.edit.field.manual-snapshots': 'لقطات التراجع اليدوية',
  'account.edit.field.manual-snapshots-desc':
    'سجّل حدود التراجع التي يصدرها الوسيط بمرور الوقت',
  'account.copy-trading.title': 'نسخ التداول',
  'account.copy-trading.description':
    'احسب أداء هذا الحساب انطلاقًا من حساب آخر باستخدام فترات النسخ التاريخية.',
  'account.copy-trading.enable': 'ينسخ هذا الحساب صفقات حساب آخر',
  'account.copy-trading.existing-trades-warning':
    'يحتوي هذا الحساب بالفعل على صفقات مباشرة. ستبقى كما هي، وستُضاف الصفقات المنسوخة بدءًا من تاريخ البدء المحدد.',
  'account.copy-trading.base-account': 'الحساب الأساسي',
  'account.copy-trading.base-account-desc': 'نفس العملة، وليس حساب نسخ',
  'account.copy-trading.base-account-placeholder': 'اختر الحساب الأساسي',
  'account.copy-trading.multiplier': 'المضاعف',
  'account.copy-trading.multiplier-desc': 'النطاق المسموح: من 0.1x إلى 100x',
  'account.copy-trading.all-history': 'نسخ جميع الصفقات التاريخية',
  'account.copy-trading.start-date': 'النسخ ابتداءً من التاريخ',
  'account.copy-trading.history': 'سجل النسخ',
  'account.copy-trading.error.base-required': 'اختر حسابًا أساسيًا لنسخ التداول.',
  'account.copy-trading.error.multiplier-range':
    'يجب أن يكون مضاعف نسخ التداول بين 0.1x و100x.',
  'account.copy-trading.error.start-date-required':
    'اختر تاريخ بدء نسخ التداول.',
  'account.copy-trading.error.base-account-is-copied':
    'هذا الحساب مستخدم بالفعل كحساب أساسي ولا يمكنه نسخ حساب آخر.',
  'account.copy-trading.base-account-is-copied-desc-primary':
    'هذا الحساب هو حاليًا الحساب الأساسي لحساب نسخ آخر.',
  'account.copy-trading.base-account-is-copied-desc-secondary':
    'لا يمكن أن يكون الحساب الأساسي حساب نسخ أيضًا.',
  'account.challenge.toggle.label': 'تحدي شركة التداول المموّل',
  'account.challenge.toggle.help':
    'تتبّع مراحل التقييم وقواعد الشركة ودفعات الأرباح لهذا الحساب.',
  'account.prop-challenge.title': 'تحدي شركة التداول المموّل',
  'account.prop-challenge.identity': 'هوية التحدي',
  'account.prop-challenge.prefill.heading-link': 'التعبئة المسبقة من ملف شركتك',
  'account.prop-challenge.prefill.updates-link': 'إبقاء قواعد الشركة محدّثة',
  'account.prop-challenge.prefill.updates-link-firm':
    'إبقاء قواعد {firm} محدّثة',
  'account.prop-challenge.prefill.phase-link': 'املأ القواعد مسبقًا باستخدام PRO',
  'account.prop-challenge.prefill.phase-link-firm':
    'املأ قواعد {firm} مسبقًا باستخدام PRO',
  'account.prop-challenge.prefill.heading-link-firms':
    '{firms} و{count} أخرى، قواعدها جاهزة للملء المسبق مع PRO',
  'account.prop-challenge.prefill.heading-link-firms-all':
    '{firms}، قواعدها معبأة مسبقًا ضمن PRO',
  'account.prop-challenge.prefill.match':
    'لدينا {firm}: قواعد جاهزة لـ {count} تحديات',
  'account.prop-challenge.rules.empty':
    'لم تُضف قواعد بعد. استخدم «إضافة قاعدة» لتحديد هذه المرحلة.',
  'account.prop-challenge.rules': 'القواعد',
  'account.prop-challenge.costs.empty': 'لا توجد تكاليف مضافة حتى الآن.',
  'account.prop-challenge.challenge-name': 'اسم التحدي',
  'account.prop-challenge.challenge-name-placeholder': 'مثلا: تقييم 25K',
  'account.prop-challenge.firm-name': 'اسم الشركة',
  'account.prop-challenge.firm-name-placeholder': 'مثل Apex Trader Funding',
  'account.prop-challenge.profile.title': 'تطبيق قواعد الشركة',
  'account.prop-challenge.profile.firm': 'الشركة',
  'account.prop-challenge.profile.challenge': 'التحدي',
  'account.prop-challenge.profile.choose-firm': 'اختر شركة',
  'account.prop-challenge.profile.choose-challenge': 'اختر تحديًا',
  'account.prop-challenge.profile.custom-firm': 'شركة أخرى أو مخصصة',
  'account.prop-challenge.profile.help':
    'اختر الشركة والخطة لملء قواعدها، مثل حدود التراجع والأهداف ودفعات الأرباح. ويمكنك تعديلها لاحقًا.',
  'account.prop-challenge.profile.current': 'الحالي: {identity}',
  'account.prop-challenge.profile.apply': 'تطبيق',
  'account.prop-challenge.profile.loading': 'جارٍ تحميل قواعد الشركة…',
  'account.prop-challenge.profile.refreshing': 'جارٍ البحث عن تحديثات القواعد…',
  'account.prop-challenge.profile.unavailable':
    'لا تتوفر قواعد الشركة في وضع عدم الاتصال.',
  'account.prop-challenge.profile.confirm-title': 'استبدال إعدادات التحدي؟',
  'account.prop-challenge.profile.confirm-message':
    'سيؤدي تطبيق قواعد الشركة هذه إلى استبدال المراحل والقواعد المضبوطة حاليًا.',
  'account.prop-challenge.phase-rules': 'قواعد {phase}',
  'account.prop-challenge.next-phase': 'التالي: {phase}',
  'account.prop-challenge.view-phase': 'عرض المرحلة',
  'account.prop-challenge.unnamed-phase': 'مرحلة غير مسماة',
  'account.prop-challenge.phase-name': 'اسم المرحلة',
  'account.prop-challenge.starting-balance': 'الرصيد الابتدائي',
  'account.prop-challenge.broker-account-id': 'حسابات الوسطاء',
  'account.prop-challenge.broker-accounts.assigned': 'مُسند إلى {phase}',
  'account.prop-challenge.broker-accounts.trades': '{count} صفقات',
  'account.prop-challenge.broker-accounts.trade-one': '1 صفقة',
  'account.prop-challenge.phase-started': 'بدأ',
  'account.prop-challenge.phase-completed': 'اكتمل',
  'account.prop-challenge.timeline.completed-before-started':
    'يجب أن يكون وقت اكتمال {phase} مساويًا لوقت بدئها أو لاحقًا له.',
  'account.prop-challenge.timeline.out-of-order':
    'يجب أن تكتمل {phase} عند بدء {next} أو قبله.',
  'account.prop-challenge.timeline.policy-history-conflict':
    'تبدأ {phase} بعد تغيير لاحق في القواعد. انقل تاريخ البدء إلى وقت أبكر.',
  'account.prop-challenge.default-phase-name': 'المرحلة {number}',
  'account.prop-challenge.add-phase': 'إضافة مرحلة',
  'account.prop-challenge.remove-phase': 'إزالة المرحلة',
  'account.prop-challenge.add-rule': 'إضافة قاعدة',
  'account.prop-challenge.rule.enabled': 'القاعدة مفعّلة',
  'account.prop-challenge.rule.amount': 'المبلغ',
  'account.prop-challenge.rule.target-type': 'نوع الهدف',
  'account.prop-challenge.rule.credit-withdrawals': 'احتساب السحوبات ضمن الهدف',
  'account.prop-challenge.rule.drawdown-mode': 'وضع التراجع',
  'account.prop-challenge.rule.lock-at-balance': 'تثبيت الحد عند الرصيد',
  'account.prop-challenge.rule.daily-loss-model': 'مقدار الخسارة اليومية',
  'account.prop-challenge.rule.daily-loss-model.fixed': 'مبلغ ثابت',
  'account.prop-challenge.rule.daily-loss-model.threshold':
    'يزداد عند بلوغ عتبة ربح الحساب',
  'account.prop-challenge.rule.daily-loss-model.peak-eod-profit':
    'يتدرج وفق أعلى ربح في نهاية اليوم',
  'account.prop-challenge.rule.daily-loss-peak-eod-help':
    'يُستخدم الحد الثابت حتى يُغلق يوم التداول ورصيد الحساب عند رصيد التفعيل. وابتداءً من يوم التداول التالي، يصبح الحد النسبة المحددة من أعلى ربح للحساب في نهاية اليوم، ولا ينخفض أبدًا.',
  'account.prop-challenge.rule.scale-at-balance': 'رصيد التفعيل',
  'account.prop-challenge.rule.scaled-percent-of-peak-eod-profit':
    'أعلى ربح بنهاية اليوم المستخدم حدًا (%)',
  'account.prop-challenge.rule.peak-eod-profit-percent-summary':
    '{value} من أعلى ربح في نهاية اليوم',
  'account.prop-challenge.rule.daily-loss-tiered-summary':
    'مستويات الربح من رصيد EOD السابق',
  'account.prop-challenge.rule.daily-loss-model.profit-tiers':
    'مستويات الربح حسب نهاية اليوم السابق',
  'account.prop-challenge.rule.daily-loss-tiers-help':
    'أدخل أزواج ربح:حد-خسارة مفصولة بفواصل. يحدد أساس الربح المختار عند إغلاق يوم التداول السابق حد اليوم التالي، ويمكن أن يرتفع أو ينخفض.',
  'account.prop-challenge.rule.loss-tiers': 'مستويات الربح وحدود الخسائر',
  'account.prop-challenge.rule.daily-loss-threshold-help':
    'يتفعّل الحد النقدي المعدل دائمًا عندما يبلغ ربح الصفقات المحقق المتراكم لهذه المرحلة لأول مرة النسبة المحددة من رصيدها الابتدائي.',
  'account.prop-challenge.rule.profit-threshold-percent': 'عتبة ربح الحساب (٪)',
  'account.prop-challenge.rule.amount-after-threshold':
    'مقدار الخسارة اليومية بعد بلوغ العتبة',
  'account.prop-challenge.rule.breach-action': 'سلوك الخرق',
  'account.prop-challenge.rule.breach-action.hard': 'إفشال الحساب',
  'account.prop-challenge.rule.breach-action.soft':
    'إيقاف التداول مؤقتًا حتى الجلسة القادمة',
  'account.prop-challenge.rule.days': 'أيام التداول',
  'account.prop-challenge.rule.minimum-daily-profit': 'الحد الأدنى للربح اليومي',
  'account.prop-challenge.rule.minimum-daily-profit-summary':
    '{value}+ في اليوم',
  'account.prop-challenge.rule.best-day-percent':
    'الحد الأقصى لحصة أفضل يوم (٪)',
  'account.prop-challenge.rule.strict-help':
    'يجب أن يكون صافي ربح أفضل يوم أقل تمامًا من الحد. المساواة لا تؤهل.',
  'account.prop-challenge.position-limits-not-monitored':
    'لا يراقب Journalit حدود حجم المراكز أو قواعد زيادة عدد العقود. راجع قواعد شركتك ومنصة التداول.',
  'account.prop-challenge.rule.profit-basis': 'أساس الربح لتعديل الحد',
  'account.prop-challenge.rule.profit-basis.cumulative':
    'الربح التراكمي من الصفقات (لا تُنقصه الدفعات)',
  'account.prop-challenge.rule.profit-basis.current-account':
    'ربح الحساب الحالي (تُنقصه الدفعات)',
  'account.prop-challenge.rule.profit_target': 'هدف الربح',
  'account.prop-challenge.rule.drawdown': 'التراجع',
  'account.prop-challenge.rule.daily_loss_limit': 'حد الخسارة اليومي',
  'account.prop-challenge.rule.live_review_daily_profit':
    'الربح اليومي المؤهِّل لمراجعة الحساب الحقيقي',
  'account.prop-challenge.rule.best-profitable-day': 'محفز اليوم المربح',
  'account.prop-challenge.rule.daily_profit_cap': 'سقف الربح المحتسب يوميًا',
  'account.prop-challenge.rule.per-trading-day': 'لكل يوم تداول',
  'account.prop-challenge.rule.minimum_trading_days': 'الحد الأدنى لأيام التداول',
  'account.prop-challenge.rule.minimum_profitable_days':
    'الحد الأدنى للأيام الربحية',
  'account.prop-challenge.rule.consistency-cushion-percent':
    'هامش الاتساق (نقاط مئوية)',
  'account.prop-challenge.rule.consistency-cushion-short': 'الهامش',
  'account.prop-challenge.rule.consistency': 'الاتساق',
  'account.prop-challenge.rule.max_position_size': 'الحد الأقصى لحجم المركز',
  'account.prop-challenge.drawdown.static': 'ثابت',
  'account.prop-challenge.drawdown.eod-trailing': 'تراجع متحرك عند نهاية اليوم',
  'account.prop-challenge.drawdown.intraday-trailing': 'تراجع متحرك خلال اليوم',
  'account.prop-challenge.summary.status.active': 'نشط',
  'account.prop-challenge.summary.status.passed': 'ناجح',
  'account.prop-challenge.summary.status.failed': 'فشل',
  'account.prop-challenge.summary.status.pending': 'قيد الانتظار',
  'account.prop-challenge.summary.status.warning': 'قريب من الحد',
  'account.prop-challenge.summary.status.payout_ready': 'جاهز لطلب الدفعة',
  'account.prop-challenge.ribbon.passed': 'تم اجتياز {phase}',
  'account.prop-challenge.ribbon.failed': 'فشل {phase}',
  'account.prop-challenge.ribbon.action.advance': 'التقدم إلى {phase}',
  'account.prop-challenge.ribbon.action.advance-short': 'التقدم',
  'account.prop-challenge.ribbon.action.mark-passed': 'تعيين كناجح',
  'account.prop-challenge.ribbon.action.archive': 'أرشفة',
  'account.prop-challenge.ribbon.action.record-payout': 'تسجيل دفعة',
  'account.prop-challenge.ribbon.action.record-payout-short': 'دفعة',
  'account.prop-challenge.summary.phase-status.pending': 'قيد الانتظار',
  'account.prop-challenge.summary.phase-status.active': 'نشط',
  'account.prop-challenge.summary.phase-status.passed': 'مجتازة',
  'account.prop-challenge.summary.phase-status.failed': 'فشل',
  'account.prop-challenge.summary.rule.profit_target': 'هدف الربح',
  'account.prop-challenge.summary.rule.drawdown': 'التراجع',
  'account.prop-challenge.summary.rule.drawdown-static': 'تراجع ثابت',
  'account.prop-challenge.summary.rule.drawdown-eod_trailing':
    'التراجع بنهاية اليوم',
  'account.prop-challenge.summary.rule.drawdown-intraday_trailing':
    'التراجع خلال اليوم',
  'account.prop-challenge.summary.rule.daily_loss_limit': 'الخسارة اليومية',
  'account.prop-challenge.summary.rule.live_review_daily_profit':
    'مراجعة الحساب الحقيقي',
  'account.prop-challenge.summary.rule.daily_profit_cap':
    'الربح اليومي المحتسب',
  'account.prop-challenge.summary.rule.minimum_trading_days': 'أيام التداول',
  'account.prop-challenge.summary.rule.minimum_profitable_days': 'أيام مربحة',
  'account.prop-challenge.summary.rule.consistency': 'ثبات أفضل يوم',
  'account.prop-challenge.summary.rule.max_position_size': 'حجم المركز',
  'account.prop-challenge.summary.status.archived': 'مؤرشف',
  'account.prop-challenge.summary.status.hidden': 'مخفي',
  'account.prop-challenge.payout.title': 'جاهزية طلب الدفعة',
  'account.prop-challenge.payout.available': 'متوفر الآن',
  'account.prop-challenge.payout.lifetime-qualifying-days':
    'أيام التأهل منذ بدء المرحلة المموّلة',
  'account.prop-challenge.payout.requirement.days': 'أيام التداول',
  'account.prop-challenge.payout.requirement.qualifying-days': 'أيام التأهيل',
  'account.prop-challenge.payout.requirement.minimum-balance':
    'الحد الأدنى لرصيد الحساب',
  'account.prop-challenge.payout.requirement.positive-cycle-profit':
    'ربح موجب للدورة',
  'account.prop-challenge.payout.requirement.cycle-profit': 'ربح الدورة',
  'account.prop-challenge.payout.requirement.consistency': 'الاتساق',
  'account.prop-challenge.payout.requirement.minimum': 'الحد الأدنى المتاح',
  'account.prop-challenge.payout.requirement.payouts': 'الدفعات المسموح بها',
  'account.prop-challenge.payout.requirement.request-window':
    'فترة تقديم الطلب',
  'account.prop-challenge.payout.timezone-invalid': 'منطقة زمنية غير معروفة.',
  'account.prop-challenge.payout.preview-amount': 'معاينة الدفعة',
  'account.prop-challenge.payout.you-receive': 'حصة المتداول',
  'account.prop-challenge.payout.balance-after': 'الرصيد بعد الدفعة',
  'account.prop-challenge.payout.drawdown-floor': 'حد التراجع الأدنى',
  'account.prop-challenge.payout.buffer-after': 'الهامش المتبقي قبل الخرق',
  'account.prop-challenge.payout.request-not-allowed': 'غير مؤهل بهذا المبلغ',
  'account.prop-challenge.payout.immediate-breach':
    'ستترك هذه الدفعة رصيد الحساب عند حد التراجع الأدنى أو دونه.',
  'account.prop-challenge.payout.account-concludes':
    'تُكمل هذه الدفعة دورة الدفعات المحددة لمرحلة التمويل التجريبي.',
  'account.prop-challenge.payout.next-stage-after-payout':
    'تنقل هذه الدفعة الحساب إلى المرحلة التالية المحددة.',
  'account.prop-challenge.payout.live-review-after-payout':
    'تؤهّل هذه الدفعة الحساب لمراجعة الحساب الحقيقي.',
  'account.prop-challenge.ledger.value.of': '{current} من {target}',
  'account.prop-challenge.ledger.section.payout': 'متطلبات الدفعات',
  'account.prop-challenge.ledger.requirement.minimum': 'الحد الأدنى {value}',
  'account.prop-challenge.ledger.requirement.maximum': 'الحد الأقصى {value}',
  'account.prop-challenge.ledger.value.ratio': '{current} / {target}',
  'account.prop-challenge.payout.met-of-total':
    'المتطلبات المستوفاة: {met} من أصل {total}',
  'account.prop-challenge.ledger.value.of-today': '{current} من {target} اليوم',
  'account.prop-challenge.ledger.value.credited-profit':
    'احتُسب {credited} من أصل ربح فعلي قدره {actual}',
  'account.prop-challenge.ledger.value.used': '{used} مستخدمة',
  'account.prop-challenge.ledger.value.consistency-goal':
    '{current} من هدف الاتساق {target}',
  'account.prop-challenge.ledger.value.best-day-share':
    'أفضل يوم {value} من الربح',
  'account.prop-challenge.ledger.value.no-profit': 'لا ربح حتى الآن',
  'account.prop-challenge.ledger.requirement.best-day':
    'أفضل يوم ≤ {value} من إجمالي الربح',
  'account.prop-challenge.ledger.state.needs-profit': 'يحتاج إلى ربح',
  'account.prop-challenge.ledger.tooltip.open': 'شرح {rule}',
  'account.prop-challenge.ledger.tooltip.consistency.description':
    'يحد من نسبة إجمالي ربح المرحلة التي يمكن أن تأتي من أكثر يوم تداول ربحًا.',
  'account.prop-challenge.ledger.tooltip.consistency.formula':
    'ربح أفضل يوم ÷ إجمالي ربح المرحلة × 100',
  'account.prop-challenge.ledger.tooltip.consistency.best-day':
    'أفضل يوم: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.total-profit':
    'إجمالي الربح: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.share':
    '{best} ÷ {total} × 100 = {share}',
  'account.prop-challenge.ledger.tooltip.consistency.goal':
    'هدف الثبات: {best} ÷ {maximum} = {goal}',
  'account.prop-challenge.ledger.tooltip.consistency.goal-hint':
    'تنخفض النسبة مع إضافة أرباح في أيام أخرى، بينما يؤدي تسجيل أفضل يوم جديد بربح أكبر إلى رفع الهدف.',
  'account.prop-challenge.ledger.tooltip.consistency.within':
    '{share} ≤ {maximum} — ضمن القاعدة',
  'account.prop-challenge.ledger.tooltip.consistency.pending':
    'يبدأ الحساب بمجرد أن يكون إجمالي ربح المرحلة إيجابيا.',
  'account.prop-challenge.ledger.tooltip.consistency.no-maximum':
    'يتطلب هدف الاتساق أن يكون الحد الأقصى فوق 0٪.',
  'account.prop-challenge.ledger.help.open': 'حول {rule}',
  'account.prop-challenge.rule.help.target-amount':
    'الأهداف المطلقة بعملة الحساب، والنسب من الرصيد الابتدائي لهذه المرحلة. يُحسب التقدم بزيادة الرصيد بعد سقف الربح اليومي المحتسب، دون الربح والخسارة غير المحققين.',
  'account.prop-challenge.rule.target-needs-balance':
    'يحتاج الهدف بالنسبة المئوية إلى رصيد بداية أكبر من 0.',
  'account.prop-challenge.rule.help.credit-withdrawals':
    'يضيف مبالغ السحب الإجمالية المسجلة إلى تقدم الهدف المطلق. لا يغيّر الرصيد أو أهلية السحب.',
  'account.prop-challenge.rule.help.drawdown-amount':
    'مسافة نقدية دون الرصيد الابتدائي (الثابت) أو أعلى رصيد محقق (المتحرك). ملامسة الحد الأدنى تُعد مخالفة.',
  'account.prop-challenge.rule.help.drawdown-mode':
    'الثابت يُبقي الحد الأدنى ثابتًا. تتبع نهاية اليوم يتبع أعلى رصيد عند إغلاق يوم التداول؛ والتتبع خلال اليوم يتبع معاملات الرصيد المحقق المسجلة، لا حقوق الملكية غير المحققة.',
  'account.prop-challenge.rule.help.lock-balance':
    'سقف للحد الأدنى للتراجع المتحرك، وليس رصيد تفعيل. يتوقف ارتفاع الحد الأدنى عند هذا الرصيد. تركه فارغًا يعني بلا سقف.',
  'account.prop-challenge.rule.help.daily-loss-amount':
    'حد نقدي لأسوأ خسارة صافية محققة متراكمة من الصفقات خلال يوم التداول، لا للهبوط من قمة اليوم. ملامسة الحد تُعد مخالفة.',
  'account.prop-challenge.rule.help.breach-action':
    'إفشال الحساب يُبقي المخالفة التاريخية سارية. الإيقاف حتى الجلسة التالية يخص يوم التداول الحالي فقط؛ وتبقى المخالفات السابقة في السجل.',
  'account.prop-challenge.rule.help.daily-loss-model':
    'اختر حدًا ثابتًا أو تغييرًا دائمًا عند عتبة الربح أو نسبة من أعلى ربح بنهاية اليوم أو شرائح ربح نهاية اليوم السابق. تضبط الحقول الشرطية النموذج المختار.',
  'account.prop-challenge.rule.help.profit-basis':
    'ربح الصفقات المتراكم يستبعد التدفقات النقدية. ربح الحساب الحالي يشملها، لذا تقلله السحوبات. يستخدم كلاهما إغلاقات أيام التداول السابقة.',
  'account.prop-challenge.rule.help.position-model':
    'اختر حدًا ثابتًا لكل صفقة أو عقدًا إضافيًا لكل خطوة ربح أو شرائح ربح محددة. يعتمد التدرج على إغلاقات أيام التداول السابقة.',
  'account.prop-challenge.rule.help.max-contracts':
    'الحجم الأقصى لكل صفقة بعد التحويل الاختياري للعقود المصغرة، لا مجموع التعرض عبر الصفقات. تجاوز الحد يُعد مخالفة.',
  'account.prop-challenge.rule.help.initial-contracts':
    'الحد الابتدائي للعقود لكل صفقة قبل أن تسمح أرباح نهاية اليوم المكتملة بحدود أكبر.',
  'account.prop-challenge.rule.help.maximum-contracts':
    'سقف اختياري لزيادة العقود بحسب الربح. تركه فارغًا يعني بلا سقف إضافي.',
  'account.prop-challenge.rule.help.daily-profit':
    'عتبة نقدية لصافي الربح والخسارة المحققين يوميًا من الصفقات، تشمل المكاسب والخسائر والتكاليف. لا تُحتسب الأرباح غير المحققة أو التدفقات النقدية.',
  'account.prop-challenge.rule.help.consistency-cushion':
    'يُضاف إلى الحصة القصوى لأفضل يوم بالنقاط المئوية: 30% مع 5 نقاط يسمح بـ35%. تركه فارغًا لا يضيف هامشًا.',
  'account.prop-challenge.rule.help.daily-profit-cap':
    'سقف نقدي لربح كل يوم تداول المحتسب نحو هدف المرحلة. يبقى الفائض في الرصيد، وتُحتسب الخسائر بالكامل.',
  'account.prop-challenge.rule.help.live-review':
    'صافي الربح المحقق الذي يجب أن يبلغه يوم تداول واحد لأهلية المراجعة. لا ينقل المرحلة تلقائيًا ولا يمنح حسابًا حيًا.',
  'account.prop-challenge.ledger.help.profit_target':
    'بلغ زيادة رصيد المرحلة المحددة لاجتيازها. تؤثر سقوف الربح المحتسب وإضافة السحوبات الاختيارية في التقدم؛ ولا تُحتسب الأرباح غير المحققة.',
  'account.prop-challenge.ledger.help.profit_target.example':
    'تحقق {current} من أصل {target}، والمتبقي {remaining}.',
  'account.prop-challenge.ledger.help.profit_target.example-done':
    'تم بلوغ الهدف: {current} من {target}.',
  'account.prop-challenge.ledger.help.drawdown.static':
    'أقصى انخفاض مسموح به عن الرصيد الابتدائي. لا يتحرك حد التراجع الأدنى.',
  'account.prop-challenge.ledger.help.drawdown.static.example':
    'حد التراجع الأدنى لهذا الحساب {floor}؛ يجب أن يبقى الرصيد فوقه. المتبقي {buffer}.',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing':
    'يرتفع حد التراجع الأدنى مع أعلى رصيد في نهاية اليوم فقط، حتى يُثبَّت عند المستوى الذي تحدده الشركة.',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing.example':
    'الحد الأدنى الآن {floor} (أعلى رصيد عند الإغلاق ناقص {limit})، ويرتفع مع كل إغلاق أعلى. المتبقي {buffer}.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing':
    'يتبع حد التراجع الأدنى أعلى رصيد في أي لحظة، بما فيه الربح غير المحقق. لا يرى Journalit إلا الصفقات المغلقة، لذا يتبع الحد أعلى رصيد بعد إغلاق كل صفقة؛ ولا تُحتسب ذروة تحققت أثناء صفقة مفتوحة. إذا عرضت شركتك حدًا أعلى، فأدخله عبر تعيين حد التراجع الأدنى.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing.example':
    'الحد الأدنى الآن {floor} (أعلى رصيد بعد إغلاق الصفقات ناقص {limit}). المتبقي {buffer}؛ وقد يكون حد الشركة المباشر أضيق.',
  'account.prop-challenge.ledger.help.drawdown.firm-floor.example':
    'الحد الأدنى الآن {floor}، استنادًا إلى الحد الذي عرضته شركتك في {date}. المتبقي {buffer}.',
  'account.prop-challenge.ledger.help.daily_loss_limit':
    'أقصى ما يمكنك خسارته في يوم تداول واحد. بلوغه يؤدي إلى رسوب المرحلة أو إيقاف التداول حتى الجلسة التالية، حسب الشركة.',
  'account.prop-challenge.ledger.help.daily_loss_limit.example':
    'اليوم: خسارة {used} من الحد اليومي {limit}، والمتبقي {left}.',
  'account.prop-challenge.ledger.help.daily_profit_cap':
    'يُحتسب جزء فقط من ربح كل يوم ضمن الهدف. يُحتفظ بالربح الزائد عن السقف لكنه لا يُحتسب.',
  'account.prop-challenge.ledger.help.daily_profit_cap.example':
    'يُحتسب {cap} فقط من ربح اليوم؛ أما مبلغ {excluded} المحقق فوق الحد حتى الآن فلا يُحتسب.',
  'account.prop-challenge.ledger.help.live_review_daily_profit':
    'الربح اليومي المطلوب لجعل الحساب مؤهلًا لمراجعة الحساب الحقيقي.',
  'account.prop-challenge.ledger.help.live_review_daily_profit.example':
    'يكفي يوم واحد بقيمة {trigger} أو أكثر؛ وأفضل يوم حتى الآن هو {bestDay}.',
  'account.prop-challenge.ledger.help.minimum_trading_days':
    'عدد أيام دخول الصفقات المختلفة المطلوبة في هذه المرحلة، بما فيها الصفقات التي ما زالت مفتوحة. يستخدم وقت الفصل المحدد ليوم التداول، لا منتصف الليل التقويمي.',
  'account.prop-challenge.ledger.help.minimum_trading_days.example':
    'اكتمل {current} من أصل {target} يوم تداول؛ المتبقي {remaining}.',
  'account.prop-challenge.ledger.help.minimum_profitable_days':
    'الأيام المطلوبة التي تحقق الحد الأدنى اليومي لصافي الربح المحقق في هذه المرحلة. لا تعيد السحوبات المسجلة ضبط هذه القاعدة الشاملة للمرحلة.',
  'account.prop-challenge.ledger.help.minimum_profitable_days.example':
    'أُغلق {current} من أصل {target} يوم بربح لا يقل عن {minimum}؛ المتبقي {remaining}.',
  'account.prop-challenge.ledger.help.consistency':
    'يجب ألا يتجاوز أفضل يوم لديك هذه النسبة من إجمالي ربح المرحلة. عالج ذلك بتحقيق ربح أكبر في أيام أخرى، لا بالخسارة.',
  'account.prop-challenge.ledger.help.consistency.example':
    'أفضل يوم {bestDay} يمثل {share} من إجمالي الربح {total}؛ يجب أن يبلغ إجمالي الربح {goal} لتصبح النسبة {maximum}.',
  'account.prop-challenge.ledger.help.consistency.example-done':
    'أفضل يوم {bestDay} يمثل {share} من إجمالي الربح، ضمن الحد {maximum}.',
  'account.prop-challenge.ledger.help.consistency.example-none':
    'لا يوجد ربح حتى الآن، لذا لا يوجد أفضل يوم للمقارنة.',
  'account.prop-challenge.ledger.help.payout.cycle_days':
    'أيام التداول في دورة دفعات الأرباح الحالية. يبدأ العد من جديد بعد اعتماد دفعة أرباح.',
  'account.prop-challenge.ledger.help.payout.cycle_days.example':
    'اكتمل {current} من أصل {target} يوم تداول في هذه الدورة؛ المتبقي {remaining}.',
  'account.prop-challenge.ledger.help.payout.qualifying_days':
    'أيام التداول في هذه الدورة التي يُغلق فيها التداول بربح لا يقل عن الحد الأدنى اليومي الذي تحدده الشركة.',
  'account.prop-challenge.ledger.help.payout.qualifying_days.example':
    '{current} من {target} أيام بربح {minimum} أو أكثر في هذه الدورة، والمتبقي {remaining}.',
  'account.prop-challenge.ledger.help.payout.cycle_profit':
    'يجب أن يصل الربح المكتسب منذ بداية الدورة إلى هذا المبلغ قبل أن تتمكن من الطلب.',
  'account.prop-challenge.ledger.help.payout.cycle_profit.example':
    'تحقق {current} في هذه الدورة من أصل {target} مطلوبة.',
  'account.prop-challenge.ledger.help.payout.minimum_balance':
    'يجب أن يكون الرصيد عند هذا المستوى أو أعلى عند الطلب.',
  'account.prop-challenge.ledger.help.payout.minimum_balance.example':
    'الرصيد {current}; يجب أن يكون على الأقل {target}.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit':
    'بعد أول دفعة أرباح، يجب أن تحقق كل دورة جديدة ربحًا قبل تقديم طلب آخر.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit.example':
    'ربح الدورة {current}؛ يجب أن يكون فوق الصفر.',
  'account.prop-challenge.ledger.help.payout.consistency':
    'يجب ألا يتجاوز أفضل يوم لديك هذه النسبة من ربح الدورة.',
  'account.prop-challenge.ledger.help.payout.consistency.example':
    'أفضل يوم {bestDay} يمثل {share} من ربح الدورة {total}؛ يجب أن يبلغ ربح الدورة {goal} لتصبح النسبة {maximum}.',
  'account.prop-challenge.ledger.help.payout.consistency.example-done':
    'أفضل يوم {bestDay} يمثل {share} من ربح الدورة، ضمن الحد {maximum}.',
  'account.prop-challenge.ledger.help.payout.consistency.example-none':
    'لا يوجد ربح للدورة حتى الآن، لذلك لا يوجد أفضل يوم للمقارنة.',
  'account.prop-challenge.ledger.help.payout.minimum_request':
    'أدنى مبلغ تقبله الشركة لطلب دفعة أرباح. يجب أن يبلغ المبلغ المتاح هذا الحد أولًا.',
  'account.prop-challenge.ledger.help.payout.minimum_request.example':
    'المتاح {current}؛ والحد الأدنى لطلب الشركة {target}.',
  'account.prop-challenge.ledger.help.payout.payout_count':
    'عدد الدفعات التي تسمح بها هذه المرحلة. استنفاد هذا العدد يُكمل المرحلة.',
  'account.prop-challenge.ledger.help.payout.payout_count.example':
    'استُخدمت {current} من {target} دفعات في هذه المرحلة.',
  'account.prop-challenge.ledger.help.payout.request_window':
    'لا تُقبل الطلبات إلا في أيام الأسبوع المحددة ووفق المنطقة الزمنية للشركة.',
  'account.prop-challenge.ledger.help.payout.request_window.example':
    'اليوم {today}؛ تُفتح الطلبات في {days} ({timeZone}).',
  'account.prop-challenge.ledger.help.payout.elapsed_hours':
    'يجب أن يمضي هذا العدد من الساعات منذ أول صفقة في الدورة قبل أن تتمكن من تقديم الطلب.',
  'account.prop-challenge.ledger.help.payout.elapsed_hours.example':
    '{current} من {target} ساعة منذ أول صفقة في الدورة.',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days':
    'أيام التداول المستوفية للشروط على امتداد المرحلة المموّلة، وليس في هذه الدورة وحدها. يصبح طلب دفعات الأرباح متاحًا عند استيفاء العدد.',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days.example':
    '{current} من {target} أيام مؤهِّلة عبر المرحلة كاملة.',
  'account.prop-challenge.ledger.requirement.target': 'الهدف {value}',
  'account.prop-challenge.ledger.requirement.buffer': 'هامش أمان بقيمة {value}',
  'account.prop-challenge.ledger.requirement.max': '{value} الحد الأقصى',
  'account.prop-challenge.ledger.requirement.daily-cap':
    'يُحتسب {value} لكل يوم تداول',
  'account.prop-challenge.ledger.requirement.profitable-days':
    '{days} أيام بربح {profit}+',
  'account.prop-challenge.ledger.requirement.days': '{value} أيام',
  'account.prop-challenge.ledger.requirement.at-most': '≤ {value}',
  'account.prop-challenge.ledger.state.not-started': 'لم يبدأ',
  'account.prop-challenge.ledger.state.in-progress': 'قيد التنفيذ',
  'account.prop-challenge.ledger.state.reached': 'تم البلوغ',
  'account.prop-challenge.ledger.state.met': 'مستوفى',
  'account.prop-challenge.ledger.state.eligible': 'مؤهل',
  'account.prop-challenge.ledger.state.safe': 'آمن',
  'account.prop-challenge.ledger.state.clear': 'لا خرق',
  'account.prop-challenge.ledger.state.within-rule': 'ضمن الحد المسموح',
  'account.prop-challenge.ledger.state.near-limit': 'قريب من الحد',
  'account.prop-challenge.ledger.state.limit-reached': 'تم بلوغ الحد',
  'account.prop-challenge.ledger.state.cap-applied': 'تم تطبيق السقف',
  'account.prop-challenge.ledger.state.within-cap': 'ضمن الحد الأقصى',
  'account.prop-challenge.ledger.state.breached': 'مخترَق',
  'account.prop-challenge.actions.progress-to': 'التقدم إلى {phase}',
  'account.prop-challenge.actions.progress': 'التقدم إلى المرحلة التالية',
  'account.prop-challenge.actions.mark-passed': 'تعيين التحدي كناجح',
  'account.prop-challenge.actions.mark-failed': 'تعيين الحساب كفاشل',
  'account.prop-challenge.actions.archive': 'أرشفة التحدي',
  'account.prop-challenge.actions.stale':
    'حُدّث هذا التحدي في مكان آخر. راجعه وحاول مجددًا.',
  'account.prop-challenge.actions.reopen': 'إعادة فتح',
  'account.prop-challenge.actions.link-rules': 'الربط بقواعد الشركة…',
  'account.prop-challenge.actions.set-drawdown-floor':
    'تعيين حد التراجع الأدنى…',
  'account.prop-challenge.floor.title': 'تعيين حد التراجع الأدنى',
  'account.prop-challenge.floor.field': 'الحد الذي تعرضه شركتك',
  'account.prop-challenge.floor.room': 'الهامش قبل المخالفة',
  'account.prop-challenge.floor.error-at-balance':
    'يجب أن يكون الحد أقل من رصيدك البالغ {balance}.',
  'account.prop-challenge.floor.error-above-lock':
    'لا يمكن أن يكون أعلى من حد التثبيت {lock}.',
  'account.prop-challenge.floor.error-too-low':
    'لا يمكن أن يكون أقل من رصيدك بأكثر من {amount}.',
  'account.prop-challenge.floor.error-below-start':
    'لا يمكن أن يكون أقل من الحد الابتدائي {floor}.',
  'account.prop-challenge.floor.existing': 'عُيّن على {floor} في {date}.',
  'account.prop-challenge.floor.remove-breach':
    'من دون هذا الحد، كان التراجع سيُخالَف في {date}. حذفه يؤدي إلى رسوب هذه المرحلة.',
  'account.prop-challenge.floor.save': 'حفظ الحد',
  'account.prop-challenge.view-trades': 'عرض صفقات {phase}',
  'account.prop-challenge.actions.manual': 'الإجراءات اليدوية',
  'account.prop-challenge.notice.failed-title': 'فشل {phase}',
  'account.prop-challenge.notice.failed-description':
    'خُرقت قاعدة {rule} في {date}',
  'account.prop-challenge.notice.failed-manual': 'عُيّن الحساب كفاشل',
  'account.prop-challenge.notice.keep-open': 'إبقاء الحساب مفتوحًا',
  'account.prop-challenge.notice.target-title': 'بلغت {phase} الهدف',
  'account.prop-challenge.notice.target-description':
    'استُوفيت جميع متطلبات الاجتياز. هل أنت مستعد للانتقال إلى {next}؟',
  'account.prop-challenge.notice.breach-after-reached':
    'خُرقت القواعد بعد بلوغ الهدف عند {time}. حدّد وقت الانتقال لاستبعاد تلك الصفقات من هذه المرحلة.',
  'account.prop-challenge.notice.not-yet': 'ليس بعد',
  'account.prop-challenge.notice.passed-title': 'تم اجتياز التقييم',
  'account.prop-challenge.notice.passed-description':
    'استُوفيت جميع المتطلبات. هل تريد تعيين التحدي كناجح؟',
  'account.prop-challenge.notice.payout-title': 'دفعة متاحة: {amount}',
  'account.prop-challenge.notice.payout-plan': 'خطتك: سحب {amount}',
  'account.prop-challenge.notice.record-payout': 'تسجيل دفعة',
  'account.prop-challenge.notice.skip-cycle': 'تخطي هذه الدورة',
  'account.prop-challenge.notice.payout-description': 'دفعة',
  'account.prop-challenge.notice.lost-title': 'الدفعة لم تعد متاحة',
  'account.prop-challenge.notice.lost-description':
    'غير مستوفاة: {requirements}',
  'account.prop-challenge.notice.dismiss': 'تجاهل',
  'account.prop-challenge.notice.unknown-title': 'حساب جديد {label}',
  'account.prop-challenge.notice.unknown-description':
    'هناك {count} صفقات منذ {date} غير مسندة إلى مرحلة.',
  'account.prop-challenge.notice.unknown-description-one':
    'صفقة واحدة منذ {date} غير مسندة إلى مرحلة.',
  'account.prop-challenge.notice.same-phase': 'نفس المرحلة',
  'account.prop-challenge.notice.not-now': 'ليس الآن',
  'account.prop-challenge.notice.error': 'تعذّر تحديث الإشعار.',
  'account.prop-challenge.notice.type-changed':
    'عُيّن نوع الحساب إلى {accountType}',
  'account.prop-challenge.payout.plan.title': 'خطة الدفعات',
  'account.prop-challenge.payout.plan.notify-minimum':
    'أشعرني عندما يبلغ المتاح على الأقل ({currency})',
  'account.prop-challenge.payout.plan.withdrawal': 'مبلغ السحب المقترح',
  'account.prop-challenge.payout.plan.full': 'المبلغ الكامل',
  'account.prop-challenge.payout.plan.percent': 'نسبة من المبلغ المتاح',
  'account.prop-challenge.payout.plan.amount': 'مبلغ ثابت',
  'account.prop-challenge.payout.plan.percent-invalid': 'أدخل نسبة بين 1 و100.',
  'account.prop-challenge.payout.plan.amount-invalid':
    'أدخل مبلغا أكبر من الصفر.',
  'account.prop-challenge.payout.plan.percent-value': 'النسبة المئوية',
  'account.prop-challenge.payout.plan.amount-value': 'المبلغ ({currency})',
  'account.prop-challenge.payout.plan.save': 'حفظ الخطة',
  'account.prop-challenge.payout.plan.saved': 'حُفظت خطة الدفعات.',
  'account.prop-challenge.payout.plan.summary-notify':
    'إشعار عند بلوغ ≥ {amount}',
  'account.prop-challenge.payout.plan.summary-percent': 'مقترح: {percent}٪',
  'account.prop-challenge.payout.plan.summary-amount': 'مقترح: {amount}',
  'account.prop-challenge.payout.plan.summary-full': 'المبلغ الكامل',
  'account.prop-challenge.actions.error':
    'تعذّر تحديث تحدي شركة التداول المموّل.',
  'account.prop-challenge.confirm.advance':
    'هل تؤكد نتيجة هذه المرحلة وتستمر في التحدي؟',
  'account.prop-challenge.confirm.advance-with-promotion':
    'سينقل هذا التحدي إلى المرحلة التالية ويغيّر نوع الحساب إلى {accountType}.',
  'account.prop-challenge.confirm.fail':
    'هل تريد تعيين الحساب {account} كفاشل؟ سينتهي التحدي «{challenge}» عند {phase}.',
  'account.prop-challenge.confirm.archive-failed':
    'أرشفة {account}؟ فشل التحدي «{challenge}». سينتقل الحساب إلى المؤرشفة.',
  'account.prop-challenge.confirm.archive-passed':
    'أرشفة {account}؟ نجح التحدي «{challenge}». سينتقل الحساب إلى المؤرشفة.',
  'account.prop-challenge.transition.route': '{account} · {from} → {to}',
  'account.prop-challenge.transition.route-passed':
    '{account} · {from} → نجاح التحدي',
  'account.prop-challenge.confirm.reopen':
    'هل تريد إعادة فتح {account}؟ سيعود التحدي «{challenge}» إلى {phase}.',
  'account.prop-challenge.transition.time': 'وقت الانتقال',
  'account.prop-challenge.transition.now': 'الآن',
  'account.prop-challenge.transition.when-target-reached': 'عند بلوغ الهدف',
  'account.prop-challenge.transition.too-early':
    'لا يمكن أن يكون وقت الانتقال قبل بدء هذه المرحلة.',
  'account.prop-challenge.costs.section-title': 'التكاليف',
  'account.prop-challenge.costs.title': 'التكاليف لمرة واحدة',
  'account.prop-challenge.costs.description':
    'تتبّع رسوم الشراء وإعادة الضبط والتفعيل كلًا على حدة.',
  'account.prop-challenge.costs.kind': 'النوع',
  'account.prop-challenge.costs.kind.purchase': 'الشراء',
  'account.prop-challenge.costs.kind.reset': 'إعادة الضبط',
  'account.prop-challenge.costs.kind.activation': 'التفعيل',
  'account.prop-challenge.costs.kind.other': 'أخرى',
  'account.prop-challenge.costs.date': 'التاريخ',
  'account.prop-challenge.costs.amount': 'المبلغ',
  'account.prop-challenge.costs.note': 'ملاحظة (اختياري)',
  'account.prop-challenge.costs.add': 'إضافة تكلفة',
  'account.prop-challenge.prior-payouts.title': 'المدفوعات قبل Journalit',
  'account.prop-challenge.prior-payouts.description':
    'ما دُفع لك قبل أن تتابع هذا الحساب هنا.',
  'account.prop-challenge.prior-payouts.add': 'إضافة دفعة',
  'account.prop-challenge.prior-payouts.empty': 'لا توجد مدفوعات سابقة.',
  'account.prop-challenge.prior-payouts.amount': 'المبلغ المستلم',
  'account.header.copies': 'ينسخ من',
  'account.header.copied-by-more': 'و{count} آخرين',
  'account.header.created': 'تاريخ الإنشاء:',
  'account.summary.current-balance': 'الرصيد الحالي',
  'account.summary.net-cash-flow': 'صافي التدفق النقدي',
  'account.performance.title': 'الأداء',
  'account-page.guide.whats-new.cockpit.intro.title': 'قواعد تحديك',
  'account-page.guide.whats-new.cockpit.intro.description':
    'في حساب شركة تداول مموّل، تظهر كل قواعد الشركة ومدى اقترابك منها أسفل المقاييس.',
  'account-page.guide.whats-new.cockpit.cockpit.title':
    'فحص مرحلة واتخاذ إجراء بشأنها',
  'account-page.guide.whats-new.cockpit.cockpit.description':
    'اختر مرحلة من ترويسة القواعد لعرض قواعدها. ومن قائمة ⋮ المجاورة، حدّد أنها ناجحة أو فاشلة أو أعد فتحها.',
  'account-page.guide.main.challenge.title': 'ملخص تحديك',
  'account-page.guide.main.challenge.description':
    'اختر مرحلة لعرض كل قاعدة مع تقدّمها. وتتتبّع المراحل المموّلة ذات قواعد دفعات الأرباح الموثّقة جاهزية طلب الدفعة هنا أيضًا.',
  'account.edit.button.show-snapshots': 'إظهار مدير اللقطات ({count} مسجلة)',
  'account.edit.button.hide-snapshots': 'إخفاء مدير اللقطات (المسجّل: {count})',
  'account.edit.delete-warning': 'هذا إجراء دائم لا يمكن التراجع عنه!',
  'account.drawdown.none': 'لا شيء',
  'account.drawdown.fixed': 'ثابت',
  'account.drawdown.eod-trailing': 'تراجع متحرك عند نهاية اليوم',
  'account.drawdown.manual': 'يدوي',
  'account.profit-target.title': 'هدف الربح',
  'account.profit-target.type.absolute': 'مبلغ مطلق',
  'account.profit-target.type.percentage': 'النسبة المئوية',
  'account.create.button.creating': 'جارٍ الإنشاء...',
  'account.create.button.create': 'إنشاء حساب',
  'account.edit.button.saving': 'جارٍ الحفظ...',
  'account.edit.button.save': 'حفظ التغييرات',
  'account.edit.button.delete': 'حذف الحساب',
  'account.edit.button.delete-name': 'حذف «{name}»',
  'account.edit.modal.update-notes.title': 'تحديث الملاحظات المرتبطة؟',
  'account.edit.modal.update-notes.message':
    'سيؤدي تغيير الاسم إلى تحديث جميع الملاحظات التي تشير إلى «{oldName}» لتستخدم «{newName}». يلزم ذلك للحفاظ على اتساق البيانات.',
  'account.edit.modal.update-notes.yes': 'موافق (تحديث الملاحظات)',
  'account.edit.modal.update-notes.no': 'الإبقاء على الاسم القديم',
  'account.edit.modal.update-notes.cancel': 'إلغاء الإجراء',
  'account.edit.modal.change-date.title': 'تغيير تاريخ الإنشاء',
  'account.edit.modal.change-date.message':
    'أنت على وشك تغيير تاريخ إنشاء الحساب «{account}» من {oldDate} إلى {newDate}.',
  'account.edit.modal.change-date.warning':
    'سيؤدي ذلك إلى تحديث تاريخ معاملة الإيداع الأولي، وقد يؤثر في حساب عمر الحساب ودورات الفوترة الشهرية والمقاييس الأخرى التي تعتمد على التاريخ.',
  'account.edit.modal.change-date.confirm': 'تحديث تاريخ الإنشاء',
  'account.edit.modal.change-balance.title': 'تغيير الرصيد الأولي',
  'account.edit.modal.change-balance.message':
    'أنت على وشك تغيير الرصيد الابتدائي من {oldBalance} إلى {newBalance}.',
  'account.edit.modal.change-balance.info':
    'سيؤثر هذا في جميع حسابات الرصيد، ونسب الربح والخسارة، وحسابات التراجع، وسجل المعاملات.',
  'account.edit.modal.change-balance.info2':
    'سيُعاد حساب الرصيد الحالي بناءً على الرصيد الابتدائي الجديد مضافًا إليه إجمالي الربح والخسارة لجميع الصفقات.',
  'account.edit.modal.change-balance.info3':
    'قد يؤثر هذا التغيير بدرجة كبيرة في مقاييس الحساب ودقة بياناته التاريخية.',
  'account.edit.modal.change-balance.confirm': 'تحديث الرصيد الأولي',
  'account.edit.modal.delete.title': 'حذف الحساب',
  'account.edit.modal.delete.question':
    'هل تريد بالتأكيد حذف الحساب «{name}» نهائيًا؟',
  'account.edit.modal.delete.will': 'سيؤدي هذا الإجراء إلى:',
  'account.edit.modal.delete.item1':
    'إزالة جميع بيانات الحساب الوصفية وإعداداته',
  'account.edit.modal.delete.item2':
    'إزالة مراجع الحساب من جميع الصفقات المرتبطة',
  'account.edit.modal.delete.item3':
    'إزالة وسوم الحساب المنشأة تلقائيًا من الملاحظات',
  'account.edit.modal.delete.delete-associated-trades':
    'حذف جميع الصفقات المرتبطة بهذا الحساب من مخزني أيضًا',
  'common.note-label': 'ملاحظة:',
  'account.edit.error.name-required': 'اسم الحساب مطلوب',
  'account.edit.error.name-exists': 'الحساب "{name}" موجود بالفعل',
  'account.edit.error.creation-date-required': 'يجب تحديد تاريخ الإنشاء',
  'account.edit.error.balance-required': 'لا يمكن أن يكون الرصيد الأولي سالبا',
  'account.edit.error.invalid-live-balance': 'الرصيد الفعلي غير صالح',
  'account.edit.error.drawdown-required': 'يجب أن يكون مبلغ التراجع أكبر من 0',
  'account.edit.error.future-date': 'تاريخ الإنشاء لا يمكن أن يكون في المستقبل',
  'account.edit.error.update-failed': 'خطأ في تحديث الحساب.',
  'account.edit.error.service-unavailable': 'خدمة الحساب غير متوفرة',
  'account.edit.error.delete-failed': 'خطأ في حذف الحساب.',
  'account.edit.success.updated': 'حُدّث الحساب «{name}» بنجاح',
  'account.edit.success.updated-with-references':
    'تغيّر اسم الحساب من «{oldName}» إلى «{newName}»، وحُدّثت جميع مراجع الملاحظات',
  'account.edit.success.deleted': 'حُذف الحساب «{name}» بنجاح',
  'button.next': 'التالي',
  'button.discard': 'تجاهل',
  'guide.scroll-to-target.title': 'مرّر لمتابعة الدليل',
  'guide.scroll-to-target.description':
    'الخطوة التالية خارج الشاشة. مرّر للمتابعة، أو دع Journalit ينقلك إليها.',
  'guide.scroll-to-target.description-up':
    'الخطوة التالية أعلى الصفحة. مرّر إلى الأعلى للمتابعة، أو دع Journalit ينقلك إليها.',
  'guide.scroll-to-target.description-down':
    'الخطوة التالية هي أسفل الصفحة. انزل للأسفل للاستمرار، أو دع Journalit يأخذك إلى هناك.',
  'guide.scroll-to-target.button': 'إظهار',
  'templateEditor.loading': 'ترتيب التحميل...',
  'templateEditor.mode.preview': 'معاينة',
  'templateEditor.mode.editor': 'محرر',
  'templateEditor.built-in-badge': '(مدمج)',
  'templateEditor.built-in-notice':
    'لا يمكن تعديل التخطيطات المدمجة. كرّر هذا التخطيط أو أنشئ تخطيطًا جديدًا لتخصيصه.',
  'templateEditor.unsaved-changes': 'تغييرات غير محفوظة',
  'templateEditor.split.resize': 'تغيير حجم المحرر والمعاينة',
  'templateEditor.field.template-name': 'اسم التخطيط',
  'templateEditor.field.widgets': 'الأدوات ({count})',
  'templateEditor.button.add-widget': '+ إضافة أداة',
  'templateEditor.button.insert-widget-here': 'إضافة أداة هنا',
  'templateEditor.button.widget-library-docs': 'مستندات مكتبة الأدوات',
  'templateEditor.widget.locked': 'مقفل',
  'templateEditor.widget.select-placeholder': 'اختر عنصرا...',
  'templateEditor.widget.header-text-placeholder': 'نص الترويسة...',
  'templateEditor.widget.markdown-zone-text-label': 'النص المسبق',
  'templateEditor.widget.markdown-zone-text-placeholder':
    'نص لإدراجه في ملاحظات المراجعة الجديدة...',
  'templateEditor.widget.page-size': 'حجم الصفحة:',
  'templateEditor.widget.show-rating-column': 'عمود التقييم',
  'image.uploader.too-many-files':
    'يمكنك إضافة {count} ملفات إضافية كحد أقصى في المرة الواحدة.',
  'template.transformation.editor-busy':
    'كانت هذه الملاحظة لا تزال قيد التحرير، لذلك لم يتم تغيير التخطيط. حاول مرة أخرى.',
  'templateEditor.widget.option.max-images': 'الحد الأقصى للصور',
  'templateEditor.widget.option.no-limit': 'بلا حد',
  'templateEditor.widget.option.layout': 'التخطيط',
  'templateEditor.widget.option.layout.carousel': 'عرض دوّار',
  'templateEditor.widget.option.layout.stacked': 'متراص',
  'templateEditor.widget.option.layout.side-by-side': 'جنبًا إلى جنب',
  'templateEditor.widget.option.show-uploader': 'منطقة الرفع',
  'templateEditor.widget.option.trades-per-page': 'صفقات لكل صفحة',
  'templateEditor.widget.option.show-open-trades': 'تضمين الصفقات المفتوحة',
  'templateEditor.widget.option.columns': 'الأعمدة',
  'templateEditor.widget.option.rows': 'الصفوف',
  'templateEditor.widget.option.sort-by': 'الترتيب حسب',
  'templateEditor.widget.option.show': 'إظهار',
  'templateEditor.widget.option.long-and-short': 'شراء وبيع',
  'templateEditor.widget.option.long-only': 'شراء فقط',
  'templateEditor.widget.option.short-only': 'بيع فقط',
  'templateEditor.widget.option.chart-and-table': 'الرسم البياني والجدول',
  'templateEditor.widget.option.chart-only': 'الرسم البياني فقط',
  'templateEditor.widget.option.table-only': 'الجدول فقط',
  'templateEditor.widget.option.best-and-worst': 'الأفضل والأسوأ',
  'templateEditor.widget.option.best-only': 'الأفضل فقط',
  'templateEditor.widget.option.worst-only': 'الأسوأ فقط',
  'templateEditor.widget.option.show-duration': 'إظهار المدة',
  'templateEditor.widget.option.show-setups': 'إظهار أنماط التداول',
  'templateEditor.widget.option.show-mistakes': 'إظهار الأخطاء',
  'templateEditor.widget.demon-tracker.tracking-method': 'احتساب الأخطاء حسب:',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences':
    'عدد مرات ظهور الصفقات',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences-desc':
    'كل صفقة تحمل الخطأ تحتسب، بالإضافة إلى كل يوم يُسجَّل فيه في المراجعة اليومية فقط.',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days':
    'أيام التداول',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days-desc':
    'تُدمج أخطاء الصفقات والمراجعة اليومية وتُحتسب مرة واحدة لكل يوم تداول.',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries':
    'مراجعات يومية',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries-desc':
    'فقط الأخطاء المسجلة في المراجعات اليومية تحتسب.',
  'templateEditor.widget.demon-tracker.stop-after': 'توقف عن التداول بعد:',
  'notice.error.template-save-failed': 'فشل في حفظ التخطيط',
  'builder.sidebar.title': 'منشئ التخطيط',
  'builder.sidebar.section.trade': 'الصفقة',
  'builder.sidebar.section.drc': 'DRC',
  'builder.sidebar.section.weekly': 'الأسبوعي',
  'builder.sidebar.section.monthly': 'شهريا',
  'builder.sidebar.section.quarterly': 'الربع سنوي',
  'builder.sidebar.section.yearly': 'سنوي',
  'builder.sidebar.section.library': 'المكتبة',
  'builder.sidebar.new-item': '{title} جديد',
  'builder.sidebar.coming-soon': 'قريبًا',
  'builder.sidebar.built-in': 'مدمج',
  'builder.sidebar.default-template': 'التخطيط الافتراضي',
  'builder.sidebar.set-as-default': 'تعيين كافتراضي',
  'builder.sidebar.duplicate': 'تكرار',
  'builder.sidebar.delete': 'حذف',
  'builder.sidebar.no-templates': 'لا توجد تخطيطات بعد',
  'builder.sidebar.share-template': 'مشاركة التخطيط',
  'builder.sidebar.new-template-name': 'تخطيط {type} جديد',
  'builder.sidebar.copy-suffix': '(نسخة)',
  'notice.default-trade-template-updated': 'تم تحديث تخطيط التداول الافتراضي',
  'notice.trade-template-duplicated': 'كُرر تخطيط الصفقة',
  'notice.trade-template-deleted': 'حُذف تخطيط الصفقة',
  'notice.error.create-template': 'فشل في إنشاء التخطيط',
  'notice.error.duplicate-template': 'فشل في تكرار التخطيط',
  'notice.error.delete-template': 'فشل في حذف التخطيط',
  'account.weight-legend.aria-label': 'توزيع أنواع الحسابات',
  'account.weight-legend.item-aria-label': '{name}: {percent}',
  'account.transaction.deposit': 'الإيداع',
  'account.transaction.withdrawal': 'السحب',
  'account.transaction.edit-row-label':
    'تعديل أو حذف هذه المعاملة: {date}، {amount}',
  'account.deposits-withdrawals.title': 'الإيداعات والسحوبات',
  'account.deposits-withdrawals.empty': 'لم تُسجّل إيداعات أو سحوبات يدوية.',
  'account.deposits-withdrawals.empty-sub':
    'انقر زر + في الترويسة لإضافة أول معاملة.',
  'account.deposits-withdrawals.summary':
    'المُودَع {deposits} · المسحوب {withdrawn} · آخرها {date}',
  'account.payouts.title': 'دفعات الأرباح',
  'account.payouts.prior-summary': '{total} قبل Journalit',
  'account.payouts.summary': 'عدد الدفعات: {count} · {total} · آخرها {date}',
  'account.payouts.summary-masked':
    'يُخفى سجل دفعات الأرباح أثناء إخفاء القيم الحساسة',
  'account.payouts.summary-one': 'دفعة أرباح واحدة · {total} · آخرها {date}',
  'account.payouts.empty': 'لا توجد دفعات أرباح بعد',
  'account.payouts.empty-sub': 'سجّل دفعة أرباح باستخدام زر + في الترويسة.',
  'account.ledger.column.date': 'التاريخ',
  'account.ledger.column.type': 'النوع',
  'account.ledger.column.payout': 'دفعة',
  'account.ledger.column.description': 'الوصف',
  'account.ledger.column.amount': 'المبلغ',
  'account.ledger.column.balance-after': 'الرصيد بعدها',
  'settings.reset.modal.title': 'إعادة الإعدادات إلى الإعدادات الافتراضية؟',
  'settings.reset.modal.explanation':
    'سيؤدي ذلك إلى إعادة جميع إعدادات الإضافة إلى قيمها الافتراضية، بما فيها:',
  'settings.reset.modal.item-custom-options':
    'جميع الخيارات المخصصة (رموز التداول وأنماط التداول والأخطاء)',
  'settings.reset.modal.item-account-settings':
    'إعدادات الحساب والبيانات الوصفية',
  'settings.reset.modal.item-dashboard-layouts': 'تخطيطات لوحة التحكم',
  'settings.reset.modal.item-symbol-mappings': 'تعيينات الرموز',
  'settings.reset.modal.item-csv-templates': 'قوالب CSV',
  'settings.reset.modal.item-other': 'جميع التخصيصات الأخرى',
  'settings.reset.modal.backup-note':
    'سيتم إنشاء نسخة احتياطية قبل إعادة الضبط.',
  'settings.reset.modal.warning':
    'لا يمكن التراجع عن هذا الإجراء (إلا عن طريق الاستعادة من النسخ الاحتياطي).',
  'settings.reset.backup-failed.title': 'فشل النسخ الاحتياطي',
  'settings.reset.backup-failed.message':
    'تعذّر إنشاء نسخة احتياطية من إعداداتك الحالية.',
  'settings.reset.backup-failed.warning':
    'إذا تابعت إعادة الضبط، فلن تتمكن من استعادة إعداداتك الحالية.',
  'notice.settings-reset-with-backup':
    'أُعيدت الإعدادات إلى قيمها الافتراضية، وأُنشئت نسخة احتياطية. أعد تشغيل Obsidian لتطبيق جميع التغييرات.',
  'notice.settings-reset-no-backup':
    'أُعيدت الإعدادات إلى قيمها الافتراضية. لم تُنشأ نسخة احتياطية. أعد تشغيل Obsidian لتطبيق جميع التغييرات.',
  'home.quick-links.hide': 'إخفاء الرابط السريع',
  'home.quick-links.add-trade': 'إضافة صفقة',
  'home.quick-links.trade-log': 'سجل الصفقات',
  'home.quick-links.trading-dashboard': 'لوحة المعلومات',
  'home.quick-links.account-dashboard': 'الحسابات',
  'home.quick-links.todays-drc': 'DRC اليوم',
  'home.quick-links.weekly-review': 'مراجعة هذا الأسبوع',
  'home.quick-links.monthly-review': 'مراجعة هذا الشهر',
  'home.quick-links.quarterly-review': 'مراجعة هذا الربع',
  'home.quick-links.yearly-review': 'مراجعة هذا العام',
  'home.quick-links.csv-import': 'استيراد الصفقات',
  'home.quick-links.layout-builder': 'منشئ التخطيط',
  'home.quick-links.navigation-sidebar': 'الشريط الجانبي للتنقل',
  'home.quick-links.session-mode': 'وضع الجلسة',
  'home.quick-links.economic-calendar': 'التقويم الاقتصادي',
  'home.quick-links.move-above': 'نقل الروابط السريعة فوق الأدوات',
  'home.quick-links.move-below': 'نقل الروابط السريعة أسفل الأدوات',
  'home.widget-selector.title': 'أضف إلى الصفحة الرئيسية',
  'home.widget-selector.subtitle':
    'تصفّح معاينات الأدوات، ثم انقر على أداة لإضافتها إلى الصفحة الرئيسية.',
  'home.widget-selector.sample-note.title': 'خطة التداول',
  'home.widget-selector.sample-note.intro':
    'تداول فقط أنماط A+ عند المستويات المهمة، وبحد أقصى 3 صفقات يوميًا.',
  'home.widget-selector.sample-note.checklist': 'قائمة التحقق',
  'home.widget-selector.sample-note.task.calendar': 'راجع التقويم الاقتصادي',
  'home.widget-selector.sample-note.task.levels':
    'حدد المستويات الرئيسية على المخطط',
  'home.widget-selector.sample-note.task.max-loss':
    'حدد الحد الأقصى للخسارة اليومية',
  'home.widget-selector.sample-note.task.journal': 'سجل أول صفقة',
  'home.widget-selector.tab.performance': 'الأداء',
  'home.widget-selector.tab.accounts': 'الحسابات',
  'home.widget-selector.tab.workflow': 'سير العمل',
  'home.widget-selector.section.quick-links': 'روابط سريعة',
  'home.widget-selector.restore': 'استعادة',
  'home.widget-selector.add-shortcut': 'إضافة اختصار للحساب/نمط التداول',
  'home.period.month': 'الشهر',
  'home.period.week': 'أسبوع',
  'home.period.custom': 'نطاق مخصص',
  'home.period.invalid-range':
    'يجب أن يكون تاريخ النهاية في تاريخ البداية أو بعده.',
  'date-input.error.day': 'يجب أن يكون اليوم بين 1 و{max}.',
  'date-input.error.invalid': 'يرجى إدخال تاريخ صحيح',
  'date-input.error.month': 'يجب أن يكون الشهر بين 1 و12.',
  'date-input.error.year': 'استخدم YY ‏(2000–2099) أو YYYY ‏(1000–9999).',
  'home.period.quarter': 'ربع السنة',
  'home.period.year': 'السنة',
  'home.period.lifetime': 'منذ البداية',
  'home.aria.filter-trade-types': 'تصفية أنواع الصفقات',
  'home.aria.open-settings': 'افتح إعدادات Journalit',
  'home.aria.save-layout': 'حفظ التخطيط',
  'home.aria.customize': 'التخصيص',
  'home.button.add-widget': 'إضافة أداة',
  'home.greeting.welcome': 'مرحبا بك في Journalit!',
  'home.greeting.hey': 'مرحبًا',
  'home.greeting.nightowl': 'مرحبًا يا ساهر الليل',
  'home.greeting.still-up': 'أما زلت مستيقظًا؟',
  'home.greeting.late-night': 'جلسة ليلية متأخرة؟',
  'home.greeting.midnight-oil': 'أما زلت تعمل حتى ساعة متأخرة؟',
  'home.greeting.good-morning': 'صباح الخير',
  'home.greeting.rise-and-shine': 'صباح النشاط',
  'home.greeting.morning-trader': 'متداول صباحي',
  'home.greeting.ready-conquer': 'هل أنت مستعد ليوم ناجح؟',
  'home.greeting.fresh-start': 'بداية جديدة',
  'home.greeting.good-afternoon': 'مساء الخير',
  'home.greeting.day-going-well': 'أتمنى أن يسير يومك على ما يرام',
  'home.greeting.afternoon-checkin': 'متابعة بعد الظهر',
  'home.greeting.midday-momentum': 'زخم منتصف النهار',
  'home.greeting.hows-it-going': 'كيف الحال؟',
  'home.greeting.good-evening': 'مساء الخير',
  'home.greeting.winding-down': 'هل تستعد لإنهاء يومك؟',
  'home.greeting.evening-review': 'مراجعة مسائية',
  'home.greeting.how-did-today-go': 'كيف كان اليوم؟',
  'home.greeting.time-to-reflect': 'حان وقت التأمل',
  'home.greeting.welcome-back': 'مرحبا بعودتك',
  'home.greeting.name-placeholder': 'اسمك',
  'home.greeting.edit-name-aria': '{name}. تعديل اسم العرض',
  'home.greeting.hey-there': 'مرحبا',
  'home.greeting.good-to-see-you': 'سعيد برؤيتك',
  'home.subtitle.first-time': 'لنبدأ رحلتك في التداول',
  'home.subtitle.see-how-doing': 'لنرَ مستوى تقدمك',
  'home.subtitle.elevate-trading': 'حان الوقت لرفع مستوى تداولك',
  'home.subtitle.journey-continues': 'رحلتك في التداول مستمرة',
  'home.subtitle.check-progress': 'لنراجع تقدمك',
  'home.subtitle.ready-elevate': 'هل أنت مستعد للارتقاء بمستوى تداولك؟',
  'home.subtitle.agenda-today': 'ما خطتك لليوم؟',
  'home.subtitle.trading-going': 'كيف يسير تداولك؟',
  'home.grid.error.title': 'خطأ في تخطيط الشبكة',
  'home.grid.error.message': 'خطأ: {error}',
  'home.grid.error.retry': 'إعادة المحاولة',
  'home.grid.widget.remove-aria': 'إزالة الأداة',
  'home.grid.widget.unknown-type': 'نوع الأداة غير معروف: {widgetId}',
  'home.widget.unreviewed.all-reviewed': 'تمت مراجعة جميع الصفقات',
  'home.widget.unreviewed.title-review': 'افتح سجل الصفقات للمراجعة',
  'home.widget.unreviewed.need-review.one':
    'الصفقات التي تحتاج إلى مراجعة: {count}',
  'home.widget.unreviewed.need-review.few':
    'الصفقات التي تحتاج إلى مراجعة: {count}',
  'home.widget.unreviewed.need-review.many':
    'الصفقات التي تحتاج إلى مراجعة: {count}',
  'home.widget.unreviewed.need-review.other':
    'الصفقات التي تحتاج إلى مراجعة: {count}',
  'home.widget.unreviewed.today': '{count} اليوم',
  'home.widget.unreviewed.this-week': '{count} هذا الأسبوع',
  'home.widget.embedded-note.title': 'ملاحظة مدمجة',
  'home.widget.embedded-note.select-note': 'اختر ملاحظة',
  'home.widget.embedded-note.search-placeholder': 'ابحث في الملاحظات...',
  'home.widget.embedded-note.no-notes': 'لم يُعثر على ملاحظات',
  'home.widget.embedded-note.open-note': 'انقر لفتح الملاحظة',
  'home.widget.embedded-note.change-note': 'تغيير الملاحظة',
  'home.widget.embedded-note.error.not-found': 'لم يُعثر على الملف: {path}',
  'home.widget.embedded-note.error.load-failed': 'تعذّر تحميل محتوى الملاحظة',
  'home.widget.embedded-note.error.deleted': 'تم حذف ملف المصدر',
  'home.widget.goals-progress.type.pnl': 'هدف الربح والخسارة',
  'home.widget.goals-progress.type.trades-logged': 'عدد الصفقات',
  'home.widget.goals-progress.type.win-rate': 'نسبة الصفقات الرابحة',
  'home.widget.goals-progress.period.daily': 'يومي',
  'home.widget.goals-progress.period.weekly': 'أسبوعي',
  'home.widget.goals-progress.period.monthly': 'شهري',
  'home.widget.goals-progress.period-label.today': 'اليوم',
  'home.widget.goals-progress.period-label.this-week': 'هذا الأسبوع',
  'home.widget.goals-progress.period-label.this-month': 'هذا الشهر',
  'home.widget.goals-progress.period-label.total': 'الإجمالي',
  'home.widget.goals-progress.trades-count': '{count} صفقة',
  'home.widget.goals-progress.set-goal': 'تحديد هدف',
  'home.widget.goals-progress.target': 'الهدف',
  'home.widget.goals-progress.use-r-multiples': 'استخدم مضاعفات R',
  'home.widget.goals-progress.account-aware': 'أهداف حسب الحساب',
  'home.widget.goals-progress.no-target-selected': 'لا يوجد هدف للحساب المحدد',
  'home.widget.goals-progress.configured-for': 'مُعدّ لـ {accounts}',
  'home.widget.goals-progress.add-account': 'إضافة حساب',
  'home.widget.goals-progress.click-to-set': 'انقر لتحديد هدف',
  'home.widget.goals-progress.header.pnl': 'هدف الربح والخسارة',
  'home.widget.goals-progress.header.trades': 'هدف الصفقات',
  'home.widget.goals-progress.header.win-rate': 'هدف نسبة الصفقات الرابحة',
  'home.widget.goals-progress.of-target': 'من {target} {period}',
  'home.widget.goals-progress.complete-100': 'اكتمل 100٪',
  'home.widget.goals-progress.complete-percent': '{percent}٪ مكتمل',
  'home.widget.goals-progress.goal-reached': 'تم تحقيق الهدف',
  'home.widget.goals-progress.aria.save-goal': 'حفظ الهدف',
  'home.widget.goals-progress.aria.set-goal': 'تحديد هدف',
  'home.widget.goals-progress.aria.change-goal': 'انقر لتغيير الهدف',
  'home.widget.goals-progress.type.profit-factor': 'معامل الربحية',
  'home.widget.goals-progress.type.expectancy': 'القيمة المتوقعة للصفقة',
  'home.widget.goals-progress.type.max-drawdown': 'أقصى تراجع',
  'home.widget.goals-progress.period.sessions': 'الجلسات',
  'home.widget.goals-progress.period.lifetime': 'كل الوقت',
  'home.widget.goals-progress.period-label.sessions.one':
    'خلال آخر {count} جلسة',
  'home.widget.goals-progress.period-label.sessions.few':
    'خلال آخر {count} جلسات',
  'home.widget.goals-progress.period-label.sessions.many':
    'خلال آخر {count} جلسة',
  'home.widget.goals-progress.period-label.sessions.other':
    'خلال آخر {count} جلسة',
  'home.widget.goals-progress.field.metric': 'المقياس',
  'home.widget.goals-progress.field.rule': 'القاعدة',
  'home.widget.goals-progress.field.limit': 'الحد',
  'home.widget.goals-progress.field.targets': 'الأهداف',
  'home.widget.goals-progress.field.limits': 'الحدود',
  'home.widget.goals-progress.field.period': 'الفترة',
  'home.widget.goals-progress.field.last': 'آخر',
  'home.widget.goals-progress.field.sessions-unit': 'جلسات',
  'home.widget.goals-progress.direction.at-least': 'على الأقل',
  'home.widget.goals-progress.direction.at-most': 'على الأكثر',
  'home.widget.goals-progress.aria.account-target': 'هدف {account}',
  'home.widget.goals-progress.aria.remove-account': 'إزالة {account}',
  'home.widget.goals-progress.header.profit-factor': 'هدف معامل الربحية',
  'home.widget.goals-progress.header.expectancy': 'هدف القيمة المتوقعة',
  'home.widget.goals-progress.header.max-drawdown': 'هدف التراجع',
  'home.widget.goals-progress.header.limit.pnl': 'حد الربح والخسارة',
  'home.widget.goals-progress.header.limit.trades': 'حد الصفقات',
  'home.widget.goals-progress.header.limit.win-rate': 'حد نسبة الصفقات الرابحة',
  'home.widget.goals-progress.header.limit.profit-factor': 'حد معامل الربحية',
  'home.widget.goals-progress.header.limit.expectancy': 'حد القيمة المتوقعة',
  'home.widget.goals-progress.header.limit.max-drawdown': 'حد التراجع',
  'home.widget.goals-progress.of-limit': 'من حد {target} {period}',
  'home.widget.goals-progress.limit-used': 'تم استخدام {percent}٪ من الحد',
  'home.widget.goals-progress.over-limit': 'فوق الحد',
  'home.widget.goals-progress.limit-exceeded': 'تم تجاوز الحد',
  'home.widget.best-hours.title': 'أفضل الساعات',
  'home.widget.best-hours.no-data': 'لا توجد بيانات تداول',
  'home.widget.best-hours.trades-count': 'عدد الصفقات: {count}',
  'home.widget.best-hours.win-rate': 'نسبة الصفقات الرابحة {rate}٪',
  'home.widget.best-hours.win-rate-na': 'نسبة الصفقات الرابحة غير متاحة',
  'home.widget.best-hours.days-count': '{count} أيام',
  'home.widget.best-hours.avg-per-trade': 'متوسط الربح لكل صفقة',
  'home.widget.best-hours.hidden': 'مخفي',
  'home.widget.best-hours.hidden-detail': 'وضع الخصوصية',
  'home.widget.best-hours.no-positive-window':
    'لا توجد فترة زمنية ذات أداء موجب',
  'home.widget.best-hours.insufficient-history': 'بحاجة إلى مزيد من البيانات',
  'home.widget.best-hours.sample-requirement':
    '{count} من أصل فترتين زمنيتين في العينة',
  'home.widget.best-hours.developing': 'قيد التكوين',
  'home.widget.best-hours.no-positive-detail':
    'جميع الفترات الزمنية في العينة خاسرة',
  'home.widget.aum.title': 'AUM',
  'home.widget.aum.current-trend': 'الحالي · اتجاه 30 يومًا',
  'home.widget.aum.period.month': 'هذا الشهر',
  'home.widget.aum.period.quarter': 'هذا الربع',
  'home.widget.aum.period.year': 'هذا العام',
  'home.widget.aum.period.all': 'منذ البداية',
  'home.widget.aum.unable-to-load': 'تعذّر التحميل',
  'home.widget.aum.no-accounts': 'لا توجد حسابات',
  'home.widget.aum.account-count': 'عدد الحسابات: {count}',
  'home.widget.aum.account-count-plural': '{count} حسابات',
  'home.widget.streak.title': 'السلسلة',
  'home.widget.streak.period.ever': 'على الإطلاق',
  'home.widget.streak.win': 'فوز',
  'home.widget.streak.wins': 'صفقات رابحة',
  'home.widget.streak.loss': 'الخسارة',
  'home.widget.streak.losses': 'الخسائر',
  'home.widget.streak.in-a-row': 'على التوالي',
  'home.widget.streak.no-active': 'لا توجد سلسلة نشطة',
  'home.widget.streak.start-trading': 'ابدأ التداول لبناء سلسلة',
  'home.widget.streak.best-streak': 'أفضل سلسلة من أدائك {period}',
  'home.widget.streak.above-average': 'فوق متوسطك {period}',
  'home.widget.streak.stay-focused': 'حافظ على تركيزك واستمر',
  'home.widget.streak.keep-going': 'استمر',
  'home.widget.streak.good-start': 'بداية جيدة',
  'home.widget.streak.pause': 'توقف قبل صفقتك التالية',
  'home.widget.streak.review': 'راجع قبل صفقتك التالية',
  'home.widget.streak.losses-process': 'الخسائر جزء من العملية',
  'home.widget.streak.best': 'الأفضل',
  'home.widget.streak.avg': 'متوسط',
  'home.widget.drawdown.title': 'حد التراجع',
  'home.widget.drawdown.breached': 'مخترَق',
  'home.widget.drawdown.remaining': 'متبقٍ',
  'home.widget.drawdown.unable-to-load': 'تعذّر التحميل',
  'home.widget.drawdown.no-accounts': 'لا توجد حسابات ذات حدود',
  'home.widget.profit-target.title': 'هدف الربح',
  'home.widget.profit-target.achieved': 'تم بلوغه',
  'home.widget.profit-target.remaining': 'متبقٍ',
  'home.widget.profit-target.unable-to-load': 'تعذّر التحميل',
  'home.widget.profit-target.no-accounts': 'لا توجد حسابات لها أهداف',
  'home.widget.account-progress.configure-aria': 'اختر حسابات {widget}',
  'home.widget.account-progress.config-title': 'الحسابات المعروضة',
  'home.widget.account-progress.mode.automatic': 'تلقائي',
  'home.widget.account-progress.mode.selected': 'اختر الحسابات',
  'home.widget.account-progress.automatic-drawdown': 'الأعلى تراجعًا أولًا.',
  'home.widget.account-progress.automatic-profit-target':
    'الأقرب إلى الهدف أولا.',
  'home.widget.account-progress.max-label': 'عرض حتى',
  'home.widget.account-progress.max-all': 'الجميع',
  'home.widget.account-progress.select-hint': 'اختر ما تشاء.',
  'home.widget.account-progress.no-eligible': 'لا توجد حسابات للاختيار منها بعد.',
  'home.widget.account-progress.none-selected':
    'لا توجد حسابات محددة. انقر للاختيار.',
  'home.widget.account-progress.search': 'البحث في الحسابات',
  'home.widget.account-progress.select-all': 'الجميع',
  'home.widget.account-progress.select-none': 'لا شيء',
  'home.widget.account-progress.select-all-aria': 'اختر جميع الحسابات المدرجة',
  'home.widget.account-progress.select-none-aria': 'مسح الحسابات المدرجة',
  'home.widget.account-progress.no-match': 'لا توجد حسابات متطابقة.',
  'home.widget.account-progress.none-available':
    'لا يمكن عرض أي من الحسابات المختارة. انقر لاختيار الحسابات الأخرى.',
  'home.widget.eval-roi.title': 'عائد التقييم',
  'home.widget.eval-roi.unable-to-load': 'تعذّر التحميل',
  'home.widget.eval-roi.no-challenges': 'لا توجد تحديات تمويل حتى الآن.',
  'home.widget.eval-roi.challenge-count': 'عدد التقييمات: {count}',
  'home.widget.eval-roi.challenge-count-plural': 'عدد التقييمات: {count}',
  'home.widget.eval-roi.net': 'الصافي',
  'home.widget.eval-roi.spent': 'المنفق',
  'home.widget.eval-roi.break-even': 'نقطة التعادل',
  'home.widget.challenge-alerts.title': 'تنبيهات التحدي',
  'home.widget.challenge-alerts.unable-to-load':
    'تعذّر التحقق من تنبيهات التحديات',
  'home.widget.challenge-alerts.empty': 'لا توجد تنبيهات للتحدي',
  'home.widget.challenge-alerts.count': '{count} تنبيه',
  'home.widget.challenge-alerts.count-plural': 'تنبيهات {count}',
  'home.widget.challenge-alerts.more': '+{count} أكثر',
  'home.widget.challenge-alerts.kind.failed': 'فاشل',
  'home.widget.challenge-alerts.kind.target': 'بلغ الهدف',
  'home.widget.challenge-alerts.kind.passed': 'ناجح',
  'home.widget.challenge-alerts.kind.payout': 'جاهز لطلب دفعة أرباح',
  'home.widget.challenge-alerts.kind.lost': 'الدفعة لم تعد متاحة',
  'home.widget.challenge-alerts.kind.unknown-account': 'حساب جديد {label}',
  'home.widget.eval-roi.roi-aria': 'عائد الإنفاق على التقييم',
  'home.widget.recent.title': 'الأخيرة',
  'home.widget.recent.unknown': 'غير معروف',
  'home.widget.recent.just-now': 'الآن',
  'home.widget.recent.minutes-ago': 'منذ {minutes} د',
  'home.widget.recent.hours-ago': 'منذ {hours} س',
  'home.widget.recent.days-ago': 'منذ {days} ي',
  'home.widget.recent.no-items': 'لا توجد عناصر حديثة بعد',
  'home.widget.recent.hint': 'افتح الملفات أو العروض لرؤيتها هنا',
  'home.widget.top-breakdown.title': 'أفضل {dimension}',
  'home.widget.top-breakdown.configure-title': 'تخصيص أفضل {dimension}',
  'home.widget.top-breakdown.aria.customize': 'انقر لتخصيص أفضل {dimension}',
  'home.widget.setups.trades-count': 'عدد الصفقات: {count}',
  'home.widget.setups.win-rate': 'نسبة الصفقات الرابحة: {rate}٪',
  'home.widget.weekly.title': 'هذا الأسبوع',
  'home.widget.weekly.no-trades': 'لا توجد صفقات هذا الأسبوع بعد',
  'home.widget.weekly.breakeven': 'عند نقطة التعادل حتى الآن هذا الأسبوع',
  'home.widget.weekly.losing-days': '{count} أيام خاسرة متتالية',
  'home.widget.weekly.winning-days': '{count} أيام رابحة متتالية',
  'home.widget.weekly.above-average': 'فوق متوسطك الأسبوعي',
  'home.widget.weekly.below-average': 'دون متوسطك الأسبوعي',
  'home.widget.weekly.better-than-last': 'أفضل من الأسبوع الماضي',
  'home.widget.weekly.slower-than-last': 'أبطأ من الأسبوع الماضي',
  'home.widget.weekly.on-track': 'على المسار الصحيح هذا الأسبوع',
  'home.widget.weekly.room-to-recover': 'مجال للتعافي',
  'home.widget.weekly.solid-start': 'بداية قوية للأسبوع',
  'home.widget.weekly.early-in-week': 'في بداية الأسبوع',
  'home.widget.weekly.no-trade-data': 'لا توجد بيانات تداول',
  'home.widget.weekly.trade': 'صفقة',
  'home.widget.weekly.trades': 'صفقات',
  'home.widget.weekly.no-trades-tooltip': 'لا صفقات',
  'home.widget.heatmap.last-3-months': 'آخر 3 أشهر',
  'home.widget.heatmap.last-6-months': 'آخر 6 أشهر',
  'home.widget.heatmap.year-activity': 'نشاط {year}',
  'home.widget.heatmap.select-year': 'اختر السنة',
  'home.widget.heatmap.close-selector': 'إغلاق محدد السنة',
  'calendar.weekday.mon': 'الاثنين',
  'calendar.weekday.tue': 'الثلاثاء',
  'calendar.weekday.wed': 'الأربعاء',
  'calendar.weekday.thu': 'الخميس',
  'calendar.weekday.fri': 'الجمعة',
  'calendar.weekday.sat': 'السبت',
  'calendar.weekday.sun': 'الأحد',
  'calendar.pnl': 'P&L',
  'calendar.week': 'الأسبوع',
  'calendar.trade': '{count} صفقة',
  'calendar.trades': '{count} صفقة',
  'calendar.missed': '{count} فائتة',
  'calendar.trades-short': '{count} ص',
  'calendar.missed-short': '{count} ف',
  'calendar.reviewed': 'تمت المراجعة',
  'calendar.month.january': 'يناير',
  'calendar.month.february': 'فبراير',
  'calendar.month.march': 'مارس',
  'calendar.month.april': 'أبريل',
  'calendar.month.june': 'يونيو',
  'calendar.month.july': 'يوليو',
  'calendar.month.august': 'أغسطس',
  'calendar.month.september': 'سبتمبر',
  'calendar.month.october': 'أكتوبر',
  'calendar.month.november': 'نوفمبر',
  'calendar.month.december': 'ديسمبر',
  'filter.modal.no-setup': 'لا يوجد نمط تداول',
  'filter.modal.no-tags': 'لا توجد وسوم',
  'filter.modal.no-mistakes': 'لا أخطاء',
  'filter.modal.type.regular': 'منتظم',
  'filter.modal.type.backtest': 'اختبار تاريخي',
  'filter.summary.regular-trades': 'الصفقات المنتظمة',
  'filter.modal.review-status.reviewed': 'مراجعة',
  'filter.modal.review-status.unreviewed': 'غير مراجع',
  'filter.modal.direction.long-call': 'شراء / خيار شراء',
  'filter.modal.direction.short-put': 'بيع / خيار بيع',
  'filter.modal.section.custom-fields': 'الحقول المخصصة',
  'filter.modal.custom-field.none-available': 'لا توجد قيم متاحة',
  'widget.checklist.title': 'قائمة تحقق DRC',
  'widget.checklist.weekly-title': 'قائمة التحقق الأسبوعية',
  'widget.checklist.tooltip.day-only': 'تنطبق على هذا اليوم فقط',
  'widget.checklist.tooltip.weekly':
    'العناصر المضافة هنا تنطبق فقط على هذا الأسبوع.',
  'widget.checklist.tooltip.settings-link':
    'لإضافة عناصر متكررة إلى جميع ملاحظات DRC الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.checklist.tooltip.weekly-settings-link':
    'لإضافة عناصر متكررة إلى جميع المراجعات الأسبوعية الجديدة، انتقل إلى الإعدادات > المراجعات.',
  'widget.checklist.completed': 'مكتمل',
  'widget.checklist.edit-item': 'تعديل العنصر',
  'widget.checklist.delete-item': 'حذف العنصر',
  'widget.checklist.empty.preview': 'لا توجد عناصر قائمة تحقق مهيأة',
  'widget.checklist.empty.add-one':
    'لا توجد عناصر في قائمة التحقق. أضف عنصرًا أدناه.',
  'widget.checklist.placeholder': 'أضف عنصر قائمة تحقق جديد...',
  'widget.checklist.invalid-context':
    "تتطلب أداة القائمة ملاحظة DRC أو مراجعة أسبوعية (نوع بيانات المقدمة: 'drc' أو 'weekly-review').",
  'widget.session-mistakes.title': 'أخطاء الجلسة',
  'widget.session-mistakes.subtitle':
    'سجّل أخطاء الجلسة مرة واحدة بدلًا من تكرارها في كل صفقة.',
  'widget.session-mistakes.placeholder': 'اختر أو أنشئ أخطاء',
  'widget.session-mistakes.empty': 'لم تُسجّل أخطاء للجلسة',
  'widget.day-trade-fields.name': 'حقول صفقات اليوم',
  'widget.day-trade-fields.description': 'حقول تُطبَّق على كل صفقات اليوم',
  'widget.day-trade-fields.title': 'حقول صفقات اليوم',
  'widget.day-trade-fields.mistakes': 'الأخطاء',
  'widget.day-trade-fields.tags': 'الوسوم',
  'widget.day-trade-fields.not-set': 'غير محدد',
  'widget.day-trade-fields.apply.one': 'تطبيق على {count} صفقة',
  'widget.day-trade-fields.apply.few': 'تطبيق على {count} صفقات',
  'widget.day-trade-fields.apply.many': 'تطبيق على {count} صفقة',
  'widget.day-trade-fields.apply.other': 'تطبيق على {count} صفقة',
  'widget.day-trade-fields.add-field': 'إضافة حقل',
  'widget.day-trade-fields.empty':
    'حدد حقلاً مرة واحدة ليُطبَّق على كل صفقات هذا اليوم، بما فيها الصفقات اللاحقة.',
  'widget.day-trade-fields.invalid-context':
    "تتطلب أداة حقول صفقات اليوم ملاحظة DRC (frontmatter type: 'drc')",
  'widget.day-trade-fields.notice-updated.one': 'تم تحديث {count} صفقة',
  'widget.day-trade-fields.notice-updated.few': 'تم تحديث {count} صفقات',
  'widget.day-trade-fields.notice-updated.many': 'تم تحديث {count} صفقة',
  'widget.day-trade-fields.notice-updated.other': 'تم تحديث {count} صفقة',
  'widget.day-trade-fields.notice-failed.one': 'تعذر تحديث {count} صفقة',
  'widget.day-trade-fields.notice-failed.few': 'تعذر تحديث {count} صفقات',
  'widget.day-trade-fields.notice-failed.many': 'تعذر تحديث {count} صفقة',
  'widget.day-trade-fields.notice-failed.other': 'تعذر تحديث {count} صفقة',
  'widget.day-trade-fields.notice-save-failed': 'تعذر حفظ حقل اليوم',
  'widget.day-trade-fields.notice-conflict':
    'تم تغيير حقول صفقات اليوم في عرض آخر. راجعها وطبّقها مرة أخرى.',
  'widget.day-trade-fields.retry': 'إعادة المحاولة',
  'widget.session-mistakes.invalid-context':
    'تتطلب أداة أخطاء الجلسة ملاحظة DRC (نوع بيانات المقدمة: drc)',
  'widget.directional-pnl.title.long': 'ربح وخسارة صفقات الشراء',
  'widget.directional-pnl.title.short': 'ربح وخسارة صفقات البيع',
  'widget.directional-pnl.empty.not-enough':
    'لا توجد صفقات كافية للتحليل حسب الاتجاه',
  'widget.directional-pnl.empty.no-closed': 'لا توجد صفقات مغلقة لهذه الفترة',
  'widget.directional-pnl.empty.no-long': 'لا توجد صفقات شراء في هذه الفترة',
  'widget.directional-pnl.empty.no-short': 'لا توجد صفقات بيع في هذه الفترة',
  'widget.directional-drawdown.title.long': 'تراجع صفقات الشراء',
  'widget.directional-drawdown.title.short': 'تراجع صفقات البيع',
  'widget.directional-drawdown.empty.not-enough':
    'لا يوجد عدد كاف من الصفقات المغلقة للتحليل الاتجاهي',
  'widget.directional-drawdown.empty.no-closed':
    'لا توجد صفقات اتجاهية مغلقة في هذه الفترة',
  'widget.directional-drawdown.empty.no-long':
    'لا توجد صفقات شراء مغلقة في هذه الفترة',
  'widget.directional-drawdown.empty.no-short':
    'لا توجد صفقات مغلقة على البيع خلال هذه الفترة',
  'widget.missed-trades.title': 'الصفقات الفائتة',
  'widget.missed-trades.add-button': 'إضافة',
  'widget.missed-trades.add-aria': 'إضافة صفقة فائتة',
  'widget.missed-trades.additional-setups': 'أنماط تداول إضافية',
  'widget.missed-trades.no-trades-today': 'لا توجد اليوم',
  'widget.missed-trades.no-trades-week': 'لا توجد صفقات فائتة هذا الأسبوع',
  'widget.missed-trades.invalid-context':
    'تتوفر أداة الصفقات الفائتة في ملاحظات DRC والمراجعة الأسبوعية فقط.',
  'widget.missed-trades.error-no-date':
    'تعذّر تحديد تاريخ الصفقة الفائتة الجديدة',
  'widget.missed-trades.error-open-form': 'تعذّر فتح نموذج الصفقة الفائتة',
  'widget.backtest-trades.empty': 'لا توجد صفقات اختبار تاريخي',
  'widget.trade-table.column.images': 'الصور',
  'widget.trade-table.column.date': 'التاريخ',
  'widget.trade-table.column.entry': 'الدخول',
  'widget.trade-table.column.ticker': 'رمز التداول',
  'widget.trade-table.column.account': 'الحساب',
  'widget.trade-table.column.pnl': 'الربح والخسارة',
  'widget.trade-table.column.direction': 'الاتجاه',
  'widget.trade-table.column.setups': 'أنماط التداول',
  'widget.trade-table.column.mistakes': 'الأخطاء',
  'widget.trade-table.empty': 'لا توجد صفقات لهذه الفترة',
  'widget.trade-table.status.open': 'مفتوحة',
  'widget.trade-table.na': 'غير متاح',
  'widget.trade-table.unknown': 'غير معروف',
  'widget.trade-table.image-alt': 'معاينة الصفقة {id}',
  'widget.trade-table.fullscreen-title': 'صورة الصفقة {id}',
  'widget.trade-table.fullscreen-alt': 'صورة {index} للصفقة {id}',
  'widget.trade-table.duration.days-hours': '{days}ي {hours}س',
  'widget.trade-table.duration.hours-mins': '{hours}س {mins}د',
  'widget.trade-table.duration.mins': '{mins}د',
  'widget.trade-table.pagination.showing': 'عرض {start}–{end} من {total} صفقات',
  'widget.trade-table.pagination.prev': '← السابق',
  'widget.trade-table.pagination.next': '→ القادم',
  'widget.trade-table.pagination.page': 'صفحة {current} من {total}',
  'widget.pagination.showing': 'عرض {start}–{end} من {total} {items}',
  'widget.pagination.prev': 'السابق',
  'widget.pagination.next': 'التالي',
  'widget.pagination.page': 'صفحة {current} من {total}',
  'widget.empty.no-data': 'لا توجد بيانات متاحة',
  'widget.empty.no-trades': 'لا توجد صفقات لهذه الفترة',
  'widget.empty.no-closed-trades': 'لا توجد صفقات مغلقة لهذه الفترة',
  'widget.empty.no-daily-data': 'لا توجد بيانات يومية لهذه الفترة',
  'widget.empty.no-weekly-data': 'لا توجد بيانات أسبوعية لهذه الفترة',
  'widget.empty.no-monthly-data': 'لا توجد بيانات شهرية لهذه الفترة',
  'widget.empty.no-quarterly-data': 'لا توجد بيانات ربع سنوية لهذه الفترة',
  'widget.empty.no-tag-data': 'لا تتوفر بيانات وسوم لهذه الفترة',
  'widget.empty.no-setup-data': 'لا تتوفر بيانات لأنماط التداول في هذه الفترة',
  'widget.empty.no-mental-game-data':
    'لا تتوفر بيانات عن الأداء الذهني خلال {period}',
  'widget.empty.no-technical-game-data':
    'لا تتوفر بيانات للتقييم الفني خلال {period}',
  'widget.invalid-context.title': 'سياق غير صالح',
  'widget.invalid-context.default':
    'تتطلب هذه الأداة من نوع {widgetType} ملاحظة مراجعة أو صفقة',
  'widget.invalid-context.monthly-quarterly-yearly':
    'تتوفر هذه الأداة في المراجعات الشهرية وربع السنوية والسنوية فقط',
  'widget.invalid-context.weekly-monthly-quarterly-yearly':
    'تتوفر هذه الأداة في المراجعات الأسبوعية والشهرية وربع السنوية والسنوية فقط',
  'widget.invalid-context.quarterly-yearly':
    'تتوفر هذه الأداة في المراجعات ربع السنوية والسنوية فقط',
  'widget.invalid-context.yearly-only':
    'هذه الأداة متوفرة فقط في المراجعات السنوية',
  'widget.invalid-context.monthly-only':
    'تتوفر هذه الأداة في المراجعات الشهرية فقط',
  'widget.invalid-context.weekly-monthly':
    'هذه الأداة متوفرة فقط في المراجعات الأسبوعية والشهرية',
  'widget.invalid-context.review-note':
    'تتطلب هذه الأداة ملاحظة DRC أو مراجعة أسبوعية أو مراجعة شهرية أو مراجعة ربع سنوية أو مراجعة سنوية',
  'widget.key-levels.title': 'المستويات الرئيسية',
  'widget.key-levels.support': 'الدعم',
  'widget.key-levels.resistance': 'المقاومة',
  'widget.key-levels.no-levels': 'لا توجد مستويات محددة',
  'widget.key-levels.price-placeholder': 'السعر...',
  'widget.key-levels.select-importance': 'اختر الأهمية',
  'widget.key-levels.remove-level': 'إزالة المستوى',
  'widget.key-levels.invalid-context':
    'تتطلب أداة المستويات الرئيسية ملاحظة DRC أو مراجعة أسبوعية أو شهرية.',
  'widget.key-levels.source.weekly': 'أسبوعي',
  'widget.key-levels.source.monthly': 'شهري',
  'widget.key-levels.open-source-review': 'افتح مراجعة {label}',
  'widget.key-levels.importance.none': 'لا شيء',
  'widget.key-levels.importance.high': 'مرتفع',
  'widget.key-levels.importance.medium': 'متوسطة',
  'widget.key-levels.importance.low': 'منخفض',
  'widget.key-levels.no-group': 'بدون مجموعة',
  'widget.key-levels.groups.add': 'مجموعة',
  'widget.key-levels.groups.new': 'مجموعة جديدة',
  'widget.key-levels.groups.name': 'اسم المجموعة',
  'widget.key-levels.groups.options': 'خيارات {name}',
  'widget.key-levels.groups.rename': 'إعادة تسمية',
  'widget.key-levels.groups.move-left': 'نقل لليسار',
  'widget.key-levels.groups.move-right': 'نقل لليمين',
  'widget.key-levels.groups.delete': 'حذف المجموعة',
  'widget.key-levels.groups.delete-title': 'حذف «{name}»؟',
  'widget.key-levels.groups.delete-message':
    'سيتم حذف مستوياتها في هذه الملاحظة ({count}).',
  'widget.key-levels.groups.all': 'الكل {count}',
  'widget.key-levels.groups.name-taken': 'توجد مجموعة باسم «{name}» بالفعل.',
  'widget.key-levels.groups.changed':
    'تغيرت أداة المستويات الرئيسية هذه في الملاحظة. حاول مرة أخرى.',
  'manual-drawdown.notice.deleted': 'تم حذف اللقطة',
  'manual-drawdown.notice.updated': 'تم تحديث اللقطة',
  'manual-drawdown.notice.added': 'لقطة أضيفت',
  'manual-drawdown.validation.date-required': 'التاريخ مطلوب',
  'manual-drawdown.validation.invalid-date': 'يرجى إدخال تاريخ صحيح',
  'manual-drawdown.validation.future-date':
    'لا يمكن أن يكون التاريخ في المستقبل',
  'manual-drawdown.validation.limit-required': 'حد التراجع مطلوب',
  'manual-drawdown.validation.limit-positive':
    'يجب أن يكون حد التراجع رقمًا موجبًا',
  'manual-drawdown.validation.duplicate-date':
    'هناك لقطة لهذا التاريخ موجودة بالفعل. يرجى اختيار تاريخ مختلف أو تعديل التاريخ الحالي.',
  'manual-drawdown.section.recorded': 'لقطات مسجلة',
  'manual-drawdown.table.date': 'التاريخ',
  'manual-drawdown.table.limit': 'حد التراجع',
  'manual-drawdown.table.note': 'ملاحظة',
  'manual-drawdown.table.actions': 'الإجراءات',
  'manual-drawdown.button.editing': 'قيد التعديل',
  'manual-drawdown.button.edit': 'تعديل',
  'manual-drawdown.button.delete': 'حذف',
  'manual-drawdown.header.edit': 'تحرير لقطة',
  'manual-drawdown.header.add': 'إضافة لقطة جديدة',
  'manual-drawdown.field.date': 'تاريخ التراجع',
  'manual-drawdown.field.date-desc': 'عندما أصدر الوسيط هذا الحد',
  'manual-drawdown.field.limit': 'الحد الأدنى للرصيد ($)',
  'manual-drawdown.field.limit-desc': 'أقل رصيد مسموح به',
  'manual-drawdown.field.note': 'ملاحظة',
  'manual-drawdown.field.note-desc': 'سياق إضافي لهذه اللقطة',
  'manual-drawdown.placeholder.note': 'مثلا، بيان نهاية الشهر',
  'manual-drawdown.button.update': 'تحديث اللقطة',
  'manual-drawdown.button.add': 'إضافة لقطة',
  'manual-drawdown.button.cancel-edit': 'إلغاء تعديل',
  'manual-drawdown.modal.delete-title': 'حذف اللقطة؟',
  'manual-drawdown.modal.delete-confirm': 'حذف لقطة التراجع من {date}؟',
  'manual-drawdown.modal.delete-limit': 'حد التراجع: {limit}',
  'manual-drawdown.modal.delete-warning': 'لا يمكن التراجع عن هذا الفعل.',
  'dashboard.selector.title': 'إضافة إلى لوحة المعلومات',
  'dashboard.selector.subtitle':
    'تصفّح معاينات المخططات والمقاييس، ثم انقر على عنصر لإضافته إلى لوحة المعلومات.',
  'dashboard.selector.tab.performance': 'الأداء',
  'dashboard.selector.tab.breakdowns': 'التفصيلات',
  'dashboard.selector.tab.risk': 'المخاطر والتحليل',
  'widget-drawer.tab.all': 'الجميع',
  'widget-drawer.search.placeholder': 'البحث في الأدوات',
  'widget-drawer.section.available': 'متوفر',
  'widget-drawer.section.in-use': 'قيد الاستخدام',
  'widget-drawer.empty-search': 'لا توجد أدوات تطابق بحثك',
  'widget-drawer.added-count': 'أضيف {count}',
  'widget-drawer.add-aria': 'أضف {name}',
  'widget-drawer.remove': 'إزالة',
  'widget-drawer.remove-aria': 'إزالة {name}',
  'dashboard.selector.metrics': 'المقاييس',
  'metric.expectancyGap.name': 'فجوة التوقع',
  'metric.expectancyGap.description': 'R المحقق مقابل المتوقع لكل صفقة.',
  'expectancy-gap.expected': 'المتوقع (R/صفقة)',
  'expectancy-gap.realized': 'المحقق (R/صفقة)',
  'expectancy-gap.sample':
    'تتوفر قيمة صافي R صالحة في {included} من أصل {total} صفقة مغلقة.',
  'expectancy-gap.method-title': 'طريقة الحساب',
  'expectancy-gap.method':
    'الفجوة = المحقق − المتوقع. المحقق هو متوسط صافي R للصفقات الفعلية المغلقة بالكامل، بما فيها صفقات التعادل. تُستبعد الصفقات المفتوحة والفائتة وصفقات الاختبار التاريخي. تُستبعد بيانات الربح أو المخاطرة المفقودة ولا تُحسب كصفر. يُستخدم R المسجل أو مخاطرة الصفقة، وليس المخاطرة الافتراضية الحالية. تحسب مرشحات تاريخ الخروج كل صفقة مرة واحدة عند إغلاقها النهائي. استخدم نموذجًا مستقلًا أو معيارًا تاريخيًا بتكاليف متطابقة. الفجوة السلبية تعني أداءً أقل، وليست دليلًا على سوء التنفيذ. أفرغ الحقل لإزالة المعيار.',
  'expectancy-gap.invalid': 'أدخل عددًا محدودًا أو اترك الحقل فارغًا للمسح.',
  'expectancy-gap.save-failed': 'تعذر حفظ المعيار. حاول مجددًا.',
  'widget.pnlChart.name': 'الربح والخسارة التراكميان',
  'widget.pnlChart.description': 'الأرباح والخسائر التراكمية على مدى الزمن',
  'widget.longPnLChart.name': 'ربح وخسارة صفقات الشراء',
  'widget.longPnLChart.description':
    'منحنى الربح والخسارة التراكمي لصفقات الشراء المغلقة فقط',
  'widget.shortPnLChart.name': 'ربح وخسارة صفقات البيع',
  'widget.shortPnLChart.description':
    'منحنى الربح والخسارة التراكمي لصفقات البيع المغلقة فقط',
  'widget.performanceCalendar.name': 'تقويم الأداء',
  'widget.performanceCalendar.description': 'تقويم أرباحك وخسائرك اليومية',
  'widget.dailyPerformance.name': 'الأداء اليومي',
  'widget.dailyPerformance.description': 'الأرباح والخسائر لكل يوم تداول',
  'widget.tradesChart.name': 'مخطط الصفقات',
  'widget.tradesChart.description': 'الأرباح والخسائر لكل صفقة فردية',
  'widget.mfeScatter.name':
    'الحركة المواتية القصوى مقابل الربح والخسارة المحققين',
  'widget.mfeScatter.description':
    'أفضل ربح مفتوح مقابل الربح والخسارة النهائيين لكل صفقة',
  'widget.excursionScatter.y': 'الربح والخسارة المحققان ({unit})',
  'widget.excursionScatter.winners': 'الرابحة',
  'widget.excursionScatter.losers': 'الخاسرة',
  'widget.excursionScatter.breakeven': 'نقطة التعادل',
  'widget.mfeScatter.empty':
    'لا توجد صفقات مغلقة ذات قيمة MFE صالحة بهذه الوحدة.',
  'widget.maeScatter.name':
    'الحركة المعاكسة القصوى مقابل الربح والخسارة المحققين',
  'widget.maeScatter.description':
    'أسوأ خسارة مفتوحة مقابل الربح والخسارة النهائيين لكل صفقة',
  'widget.maeScatter.empty':
    'لا توجد صفقات مغلقة ذات قيمة MAE صالحة بهذه الوحدة.',
  'widget.mfeBars.name': 'MFE تُرك على الطاولة',
  'widget.mfeBars.description':
    'ما نسبة أفضل ربح مفتوح لكل صفقة تم الاحتفاظ بها',
  'widget.mfeBars.empty': 'لا توجد صفقات كافية بقيمة MFE بعد',
  'widget.idealExitBars.name': 'الخروج المثالي الذي تُرك على الطاولة',
  'widget.idealExitBars.description':
    'ما نسبة الخروج المثالي لكل صفقة تم الاحتفاظ بها',
  'widget.idealExitBars.empty': 'لا توجد صفقات كافية بخروج مثالي بعد',
  'widget.leftOnTable.realized': 'المحقق',
  'widget.leftOnTable.left': 'تُرك على الطاولة',
  'widget.leftOnTable.reference.mfe': 'MFE {amount}',
  'widget.leftOnTable.reference.ideal': 'الخروج المثالي {amount}',
  'widget.leftOnTable.loss.mfe': 'كانت رابحة، أُغلقت بخسارة',
  'widget.leftOnTable.loss.ideal': 'الخروج المثالي كان رابحًا، أُغلقت بخسارة',
  'widget.leftOnTable.beat': 'تجاوزته بمقدار {amount}',
  'widget.leftOnTable.kept': 'تم الاحتفاظ بـ {percent}، وتُرك {amount}',
  'widget.setupExitBars.name': 'المتروك على الطاولة حسب النمط',
  'widget.setupExitBars.description': 'ما تركه كل نمط، وعدد مرات خروجك مبكرًا.',
  'widget.setupExitBars.empty': 'يلزم {count} صفقات لها نمط وقيمة MFE',
  'widget.setupExits.left': 'تُرك على الطاولة {amount}',
  'widget.setupExits.mfe': 'MFE',
  'widget.setupExits.ideal': 'الخروج المثالي',
  'widget.setupExits.shown': '{shown} من {total} أنماط',
  'widget.setupExits.trades': 'الصفقات: {count}',
  'widget.setupExits.ideal-coverage': 'خروج مثالي في {count} من {total} صفقات',
  'widget.setupExits.early': 'خروج مبكر {percent} ({early} من {total})',
  'widget.setupExits.no-ideal': 'لا توجد بيانات خروج مثالي',
  'widget.setupExits.no-mfe': 'لا توجد بيانات MFE',
  'widget.setupExits.kept': 'حصلت على {percent} من MFE',
  'widget.weekdayPerformance.name': 'أداء أيام الأسبوع',
  'widget.weekdayPerformance.description':
    'الأرباح والخسائر لكل يوم من أيام الأسبوع',
  'widget.hourlyPerformance.name': 'الأداء بالساعة',
  'widget.hourlyPerformance.description': 'الأرباح والخسائر لكل ساعة من اليوم',
  'widget.tickerPerformance.name': 'أداء رمز التداول',
  'widget.tickerPerformance.description':
    'أشرطة مرتّبة تقارن الأداء حسب رمز التداول',
  'widget.tradesChart.limit': 'عدد الصفقات: {count}',
  'widget.drawdownChart.name': 'مخطط التراجع',
  'widget.drawdownChart.description':
    'الانخفاض عن أعلى مستوى سابق للربح والخسارة المحققة',
  'widget.directionalDrawdownChart.name': 'التراجع المحقق حسب الاتجاه',
  'widget.longDrawdownChart.name': 'تراجع صفقات الشراء',
  'widget.longDrawdownChart.description': 'تراجع صفقات الشراء فقط',
  'widget.shortDrawdownChart.name': 'تراجع صفقات البيع',
  'widget.shortDrawdownChart.description': 'تراجع صفقات البيع فقط',
  'widget.drawdownStats.no-conversion':
    'لا تتوفر إحصاءات التراجع للعملات المختلطة دون تحويل أسعار الصرف.',
  'widget.recentTrades.name': 'الصفقات الحديثة',
  'widget.recentTrades.description': 'يعرض أحدث 10 صفقات مع التفاصيل',
  'widget.recentTrades.date': 'التاريخ',
  'widget.recentTrades.ticker': 'رمز التداول',
  'widget.recentTrades.direction': 'الاتجاه',
  'widget.recentTrades.pnl': 'P&L',
  'widget.recentTrades.no-trades': 'لم يُعثر على صفقات',
  'widget.recentTrades.empty-submessage':
    'وسّع نطاق التواريخ لعرض مزيد من الصفقات.',
  'widget.recentTrades.unknown': 'غير معروف',
  'widget.rollingWinRate.name':
    'النسبة المتحركة لمتوسط الربح إلى متوسط الخسارة',
  'widget.rollingWinRate.description':
    'متوسط نسبة الأرباح إلى الخسائر خلال الصفقات الأخيرة',
  'widget.rollingStats.name': 'الإحصاءات المتحركة',
  'widget.rollingStats.description': 'متوسط الفوز والخسارة في الصفقات الأخيرة',
  'widget.rollingStatsWinRate.name': 'نسبة الصفقات الرابحة المتحركة',
  'widget.rollingStatsWinRate.description':
    'نسبة الصفقات الرابحة في الصفقات الأخيرة',
  'widget.rollingStatsProfitFactor.name': 'معامل الربحية المتحرك',
  'widget.rollingStatsProfitFactor.description':
    'معامل الربحية في الصفقات الأخيرة',
  'widget.rollingStatsExpectancy.name': 'القيمة المتوقعة المتحركة',
  'widget.rollingStatsExpectancy.description':
    'القيمة المتوقعة في الصفقات الأخيرة',
  'widget.rollingStatsAvgSessionPnL.name':
    'متوسط الربح والخسارة لكل جلسة (متحرك)',
  'widget.rollingStatsAvgSessionPnL.description':
    'متوسط الربح والخسارة لكل جلسة تداول',
  'shared.filter.disabled-preview': 'المرشحات معطّلة في المعاينة',
  'shared.filter.open': 'افتح المرشحات',
  'shared.filter.active-count': '{count} المرشحات النشطة',
  'ui.toggle-switch.aria-label': 'مفتاح التبديل',
  'ui.folder-browser.placeholder': 'اختر مجلدا...',
  'ui.folder-browser.root': 'الجذر',
  'ui.folder-browser.clear-aria': 'مسح التحديد لاستخدام الموقع الافتراضي',
  'combobox.placeholder.default': 'اختر أو اكتب...',
  'combobox.placeholder.creatable': 'اختر أو اكتب لإضافة جديد...',
  'combobox.aria.remove-item': 'إزالة {item}',
  'combobox.add-option': 'أضف "{value}"',
  'trade-form.instrument.your-symbols': 'رموزك',
  'trade-form.instrument.library': 'مكتبة Journalit',
  'trade-form.instrument.tick-value': '{value} لكل تيك',
  'trade-form.instrument.pip-size': 'النقطة {value}',
  'trade-form.instrument.cfd-broker-size': 'حجم العقد من وسيطك',
  'error.render-component': 'خطأ في عرض {component}: {error}',
  'error.session-expired':
    'انتهت صلاحية جلستك. يرجى تسجيل الدخول مرة أخرى في إعدادات الإضافات.',
  'error.ftp-not-found':
    'لم يتم العثور على حساب FTP. النظام سينشئ لك واحدا تلقائيا.',
  'error.no-trading-data':
    'لم يتم العثور على بيانات تداول. يرجى التأكد من أن حسابك MetaTrader متصل بشكل صحيح وله سجل تداول.',
  'error.unable-connect-service':
    'تعذّر الاتصال بخدمة بيانات التداول. تحقّق من اتصالك بالإنترنت.',
  'error.invalid-verification-code':
    'رمز التحقق غير صالح. يرجى التحقق من الرمز والمحاولة مرة أخرى.',
  'error.invalid-registration-data':
    'بيانات التسجيل غير صالحة. يرجى التحقق من إعداداتك والمحاولة مرة أخرى.',
  'error.invalid-request':
    'طلب غير صالح. يرجى مراجعة مدخلاتك والمحاولة مرة أخرى.',
  'error.access-denied':
    'تم رفض الوصول. يرجى التحقق من صلاحيات حسابك أو التواصل مع الدعم.',
  'error.too-many-requests':
    'طلبات كثيرة جدا. يرجى الانتظار لحظة قبل المحاولة مرة أخرى.',
  'error.service-unavailable':
    'خدمة بيانات التداول غير متاحة مؤقتًا. حاول مجددًا بعد بضع دقائق.',
  'error.server-error':
    'حدث خطأ في الخادم. حاول مجددًا لاحقًا أو تواصل مع الدعم إذا استمرت المشكلة.',
  'error.network-error':
    'لا يمكن الاتصال بخدمة بيانات التداول. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.',
  'error.unknown': 'حدث خطأ غير معروف',
  'error.unexpected':
    'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى أو التواصل مع الدعم إذا استمرت المشكلة.',
  'error.settings.invalid-pattern':
    'نمط التحقق غير صالح. تحقق من التعبير النمطي (regex) وحاول مرة أخرى.',
  'error.settings.field-name-conflict':
    'اسم الحقل هذا يتعارض مع حقل موجود. يرجى اختيار اسم مختلف.',
  'error.settings.invalid-field-name':
    'اسم الحقل غير صالح. يمكن أن تحتوي أسماء الحقول فقط على الحروف والأرقام والخطوط السفلية.',
  'error.settings.save-failed': 'تعذّر حفظ تغييراتك.',
  'error.settings.load-failed':
    'تعذّر تحميل إعدادات الحقول المخصصة. قد لا تظهر حقولك المخصصة بصورة صحيحة.',
  'error.settings.import-failed':
    'تعذّر استيراد إعدادات الحقول. تحقّق من تنسيق الملف وحاول مجددًا.',
  'error.settings.create-failed':
    'تعذّر إنشاء الحقل المخصص. تحقّق من المدخلات وحاول مجددًا.',
  'error.settings.remove-failed': 'تعذّر إزالة الحقل المخصص. حاول مجددًا.',
  'error.settings.generic':
    'حدث خطأ أثناء إدارة الحقول المخصصة. يرجى التحقق من إعداداتك والمحاولة مرة أخرى.',
  'error.options.duplicate': 'هذا الخيار موجود بالفعل. يرجى اختيار اسم مختلف.',
  'error.options.invalid-ticker':
    'رمز التداول غير صالح. استخدم الحروف والأرقام والنقاط فقط (مثل AAPL وSPX).',
  'error.options.add-ticker-failed':
    'تعذّرت إضافة رمز التداول. تحقق من الصيغة ثم حاول مرة أخرى.',
  'error.options.add-failed':
    'تعذّرت إضافة الخيار. قد يكون موجودًا بالفعل أو غير صالح.',
  'error.options.update-failed':
    'لا يمكن تحديث الخيار. قد يكون موجودا بالفعل أو غير صالح.',
  'error.options.remove-failed': 'لا يمكن إزالة الخيار. يرجى المحاولة مرة أخرى.',
  'error.options.no-options-reset':
    'لا توجد خيارات لإعادة ضبطها. الفئة فارغة بالفعل.',
  'error.options.reset-failed':
    'لا يمكن إعادة ضبط الخيارات. يرجى المحاولة مرة أخرى.',
  'error.options.save-failed': 'تعذّر حفظ تغييرات الخيارات.',
  'error.options.generic':
    'حدث خطأ أثناء إدارة الخيارات. يرجى المحاولة مرة أخرى.',
  'error.clipboard.permission-denied':
    'تم رفض الوصول إلى الحافظة. يرجى السماح بأذونات الحافظة في متصفحك لوظيفة اللصق.',
  'error.clipboard.not-supported':
    'اللصق غير مدعوم في متصفحك. جرب استخدام Ctrl+V أو Cmd+V بدلا من ذلك.',
  'error.clipboard.image-too-large':
    'الصورة كبيرة جدا بحيث لا يمكن لصقها. يرجى استخدام صور أصغر من 10 ميجابايت.',
  'error.clipboard.no-content':
    'لم يُعثر في الحافظة على شيء يمكن لصقه. انسخ صورة أولًا.',
  'error.clipboard.no-images':
    'لم يُعثر على صور في الحافظة. تأكد من نسخ صورة لا نصًا أو محتوى آخر.',
  'error.clipboard.network-error':
    'حدث خطأ في الشبكة أثناء معالجة اللصق. تحقّق من اتصالك وحاول مجددًا.',
  'error.clipboard.paste-failed':
    'تعذّر إكمال اللصق. انسخ الصورة مجددًا ثم حاول لصقها.',
  'error.clipboard.generic':
    'فشلت عملية الحافظة. حاول نسخ المحتوى مرة أخرى ثم الصقه.',
  'datetime.aria.open-picker': 'افتح منتقي التاريخ',
  'modal.template-switch.title': 'تبديل التخطيط؟',
  'modal.template-switch.switching-from': 'أنت تنتقل من',
  'modal.template-switch.switching-to': 'إلى',
  'modal.template-switch.has-content-title': 'هذه الملاحظة تحتوي على محتوى',
  'modal.template-switch.has-content-desc':
    'سيُعاد تنظيم المحتوى ليتناسب مع التخطيط الجديد. وسيُحفظ أي محتوى لا يتناسب في أسفل الملاحظة لمراجعته.',
  'modal.template-switch.cannot-undo':
    'لا يمكن التراجع عن هذا (لكن يمكنك العودة إليه).',
  'modal.template-switch.button.switch': 'تبديل التخطيط',
  'skeleton.tradelog.loading': 'جارٍ تحميل بيانات الصفقات',
  'skeleton.dashboard-widget.loading': 'تحميل بيانات الأداة',
  'skeleton.account-page.loading': 'تحميل صفحة الحساب',
  'grid.aria.remove-widget': 'إزالة الأداة',
  'trade.metadata.broker-comment': 'تعليق الوسيط',
  'navigation.title': 'Journalit',
  'calendar.sidebar.title': 'تقويم الأداء',
  'navigation.section.overview': 'نظرة عامة',
  'navigation.section.reviews': 'المراجعات',
  'navigation.section.tools': 'الأدوات',
  'navigation.edit-mode.toggle': 'تخصيص التنقل',
  'navigation.edit-mode.hide-item': 'إخفاء عنصر التنقل',
  'navigation.edit-mode.restore-section': 'العناصر المخفية',
  'navigation.edit-mode.restore': 'استعادة',
  'navigation.items.nav-settings': 'الإعدادات',
  'navigation.shortcuts.add': 'إضافة اختصار',
  'navigation.shortcuts.remove': 'إزالة الاختصار',
  'navigation.shortcuts.close': 'إغلاق منتقي الاختصارات',
  'navigation.shortcuts.search': 'البحث عن الحسابات وأنماط التداول',
  'navigation.shortcuts.accounts': 'الحسابات',
  'navigation.shortcuts.setups': 'أنماط التداول',
  'navigation.shortcuts.empty': 'لا توجد حسابات أو أنماط تداول متاحة',
  'navigation.shortcuts.unavailable': 'غير متوفر',
  'navigation.shortcuts.added': 'تمت الإضافة',
  'navigation.shortcuts.parent-required':
    'أزل اختصاراته قبل إخفاء عنصر التنقل هذا.',
  'navigation.items.nav-home': 'الصفحة الرئيسية',
  'navigation.items.nav-dashboard': 'لوحة المعلومات',
  'navigation.items.nav-trade-log': 'سجل الصفقات',
  'navigation.items.nav-account-dashboard': 'الحسابات',
  'navigation.items.nav-drc': 'DRC اليوم',
  'navigation.items.nav-weekly': 'مراجعة هذا الأسبوع',
  'navigation.items.nav-monthly': 'مراجعة هذا الشهر',
  'navigation.items.nav-quarterly': 'المراجعة ربع السنوية',
  'navigation.items.nav-yearly': 'مراجعة هذا العام',
  'navigation.items.nav-add-trade': 'إضافة صفقة',
  'navigation.items.nav-layout-builder': 'منشئ التخطيط',
  'navigation.items.nav-quick-import': 'استيراد سريع',
  'navigation.items.nav-sync-trades': 'مزامنة الصفقات',
  'navigation.items.nav-csv-import': 'استيراد الصفقات',
  'navigation.items.nav-session-mode': 'وضع الجلسة',
  'navigation.items.nav-economic-calendar': 'التقويم الاقتصادي',
  'navigation.items.nav-position-size': 'حاسبة حجم المركز',
  'notice.error.open-navigation-sidebar': 'فشل في فتح شريط التنقل الجانبي.',
  'navigation.setting.open': 'افتح الشريط الجانبي للتنقل',
  'navigation.setting.open.desc':
    'أظهره الآن ووسّع شريط Obsidian الجانبي إذا كان مطويًا.',
  'navigation.setting.open.button': 'افتح الشريط الجانبي',
  'calendar.setting.open': 'افتح التقويم',
  'calendar.setting.open.button': 'افتح التقويم',
  'notice.error.open-calendar-sidebar': 'فشل في فتح التقويم.',
  'navigation.setting.tab-behavior': 'سلوك تبويب التنقل',
  'navigation.setting.tab-behavior.desc':
    'طريقة فتح العروض والمراجعات من الأشرطة الجانبية في Journalit',
  'navigation.setting.tab-behavior.new-tab': 'فتح في تبويب جديد',
  'navigation.setting.tab-behavior.replace': 'استبدال التبويب النشط',
  'navigation.search.placeholder': 'البحث عن الصفقات والمراجعات...',
  'navigation.search.clear': 'مسح البحث',
  'navigation.search.section.trades': 'الصفقات',
  'navigation.search.section.reviews': 'المراجعات',
  'navigation.search.empty': 'لم يتم العثور على نتائج',
  'navigation.search.trade-open': 'فتح',
  'command.open-navigation-sidebar': 'افتح الشريط الجانبي للتنقل',
  'command.open-calendar-sidebar': 'فتح الشريط الجانبي للتقويم',
  'command.open-economic-calendar': 'افتح التقويم الاقتصادي',
  'widget.previous-trading-day-context.name': 'سياق يوم التداول السابق',
  'widget.previous-trading-day-context.description':
    'سياق للقراءة فقط مستخرج من عناوين مراجعة يوم التداول السابق (DRC)',
  'widget.previous-trading-day-context.reference-label': 'DRC السابقة',
  'widget.previous-trading-day-context.open-source': 'فتح',
  'widget.previous-trading-day-context.image-alt-prefix': 'صورة DRC السابقة',
  'widget.previous-trading-day-context.no-sections-configured':
    'اختر قسمًا واحدًا على الأقل في إعدادات التخطيط.',
  'widget.previous-trading-day-context.preview-note':
    'أمس، اخترق السعر منطقة السيولة ثم ارتد من المستوى الأسبوعي وأغلق مجددًا داخل النطاق المخطط.',
  'widget.previous-trading-day-context.preview-bullet-two':
    'الانحراف الأهم: دخول الصفقة قبل التأكيد عند أول تراجع للسعر.',
  'widget.previous-trading-day-context.preview-source':
    'معاينة: DRC سابقة من يوم التداول السابق',
  'widget.previous-trading-day-context.preview-bullet-one':
    'توافق اتجاه اليوم المتوقع مع الخطة بعد حركة الافتتاح.',
  'widget.weekly-drc-context.name': 'المراجعات اليومية حسب يوم الأسبوع',
  'widget.weekly-drc-context.description':
    'عرض أقسام DRC المحددة لكل يوم في المراجعة الأسبوعية',
  'widget.weekly-drc-context.no-activity': 'لا يوجد نشاط لهذا اليوم.',
  'widget.weekly-drc-context.no-sections-configured':
    'اختر قسم DRC واحدًا على الأقل في إعدادات التخطيط.',
  'widget.weekly-drc-context.current-week-not-found':
    'لم يُعثر على المراجعة الأسبوعية الحالية.',
  'widget.weekly-drc-context.current-week-date-not-found':
    'لم يُعثر على تاريخ المراجعة الأسبوعية الحالية.',
  'widget.weekly-drc-context.load-error': 'تعذّر تحميل مراجعة DRC الأسبوعية.',
  'widget.weekly-drc-context.invalid-context':
    'هذه الأداة متاحة فقط في ملاحظات المراجعة الأسبوعية',
  'templateEditor.widget.weekly-drc-day-label': 'اليوم',
  'templateEditor.widget.weekly-drc-start-collapsed': 'بدء العرض مطويًا',
  'templateEditor.widget.weekly-drc-day-all': 'كل الأيام',
  'templateEditor.widget.previous-context-sections-label':
    'الأقسام المطلوب تضمينها',
  'templateEditor.widget.previous-context-heading-label':
    'عنوان القسم DRC السابق',
  'templateEditor.widget.previous-context-heading-placeholder': 'اختر عنوانا',
  'templateEditor.widget.review-context-fields.selection':
    'الحقول التي يجب عرضها',
  'templateEditor.widget.review-context-fields.selection.all': 'جميع الحقول',
  'templateEditor.widget.review-context-fields.selection.group': 'مجموعة الحقل',
  'templateEditor.widget.review-context-fields.selection.fields': 'حقول محددة',
  'templateEditor.widget.review-context-fields.group': 'المجموعة',
  'templateEditor.widget.review-context-fields.group-placeholder':
    'اختر مجموعة',
  'templateEditor.widget.review-context-fields.fields': 'الحقول',
  'templateEditor.widget.review-context-fields.fields-placeholder': 'اختر حقولًا',
  'templateEditor.widget.review-context-fields.no-fields':
    'أنشئ حقول المراجعة في الإعدادات أولا.',
  'templateEditor.widget.review-context-fields.context': 'السياق',
  'templateEditor.widget.review-context-fields.context.both': 'كلاهما',
  'templateEditor.widget.review-context-fields.inherited': 'الموروثة',
  'templateEditor.widget.review-context-fields.current': 'الحالي',
  'templateEditor.widget.review-context-fields.empty-values': 'القيم الفارغة',
  'templateEditor.widget.review-context-fields.hide-empty':
    'إخفاء القيم الفارغة',
  'templateEditor.widget.session-log.hide-empty-outside':
    'إخفاء سجل الجلسة الخارجية عندما يكون فارغا',
  'templateEditor.widget.key-levels.inherited': 'المستويات الأسبوعية والشهرية',
  'templateEditor.widget.key-levels.inherited-show': 'إظهار',
  'templateEditor.widget.key-levels.inherited-hide': 'إخفاء',
  'templateEditor.widget.trade-review.more-context': 'مزيد من السياق',
  'templateEditor.widget.trade-review.notes-sections': 'أقسام الملاحظات',
  'templateEditor.widget.trade-review.notes-all': 'كل الملاحظات',
  'templateEditor.widget.trade-review.notes-sections-empty':
    'أضف عناوين أقسام ضمن أقسام الملاحظة في تخطيط الصفقة',
  'templateEditor.widget.trade-review.placement.cards': 'بطاقات الإحصاءات',
  'templateEditor.widget.trade-review.placement.visible': 'ظاهر دائمًا',
  'templateEditor.widget.trade-review.future-custom-fields':
    'الحقول المخصصة المضافة لاحقًا',
  'templateEditor.widget.trade-review.display': 'العرض',
  'templateEditor.widget.trade-review.show-images': 'عرض الصور',
  'templateEditor.widget.trade-review.fields-none': 'لا توجد حقول',
  'templateEditor.widget.trade-review.questions': 'أسئلة المراجعة',
  'templateEditor.widget.trade-review.questions-help':
    'اختر الأسئلة الإرشادية المعروضة لكل نتيجة صفقة. تبقى معرّفات الأسئلة ثابتة كي تظل الإجابات المحفوظة مرتبطة بها عند تعديل الأسئلة أو إعادة ترتيبها.',
  'templateEditor.widget.trade-review.outcome.win': 'صفقات رابحة',
  'templateEditor.widget.trade-review.outcome.loss': 'الخسائر',
  'templateEditor.widget.trade-review.outcome.breakeven': 'نقطة التعادل',
  'templateEditor.widget.trade-review.outcome.open': 'مفتوح',
  'templateEditor.widget.trade-review.questions-empty':
    'لا توجد أسئلة لهذه النتيجة.',
  'templateEditor.widget.trade-review.question-label': 'سؤال',
  'templateEditor.widget.trade-review.question-placeholder': 'اكتب سؤال مراجعة',
  'templateEditor.widget.trade-review.answer-placeholder-label':
    'الإجابة المؤقتة',
  'templateEditor.widget.trade-review.answer-placeholder':
    'التعليمات الاختيارية تظهر في حقل الإجابة',
  'templateEditor.widget.trade-review.add-question': '+ إضافة سؤال',
  'templateEditor.widget.trade-review.answer-type-label': 'نوع الإجابة',
  'templateEditor.widget.trade-review.answer-type-text': 'النص',
  'templateEditor.widget.trade-review.answer-type-choice': 'الاختيار',
  'templateEditor.widget.trade-review.option-placeholder': 'تسمية الخيار',
  'templateEditor.widget.trade-review.add-option': '+ إضافة خيار',
  'templateEditor.widget.trade-review.condition-label': 'عرض متى',
  'templateEditor.widget.trade-review.condition-always': 'تظهر دائمًا',
  'templateEditor.widget.trade-review.condition-option-label':
    'عندما يكون Q{questionNumber} = {option}',
  'templateEditor.widget.previous-context-add-section': '+ قسم الإضافة',
  'templateEditor.widget.previous-context-fallback-label':
    'الخيار الاحتياطي لـ DRC السابق',
  'templateEditor.widget.previous-context-fallback-nearest': 'أقرب DRC سابق',
  'templateEditor.widget.previous-context-fallback-expected':
    'يوم التداول السابق المتوقع فقط',
  'calendar.aria.open-daily-review': 'افتح المراجعة اليومية لـ {date}',
  'calendar.aria.open-weekly-review': 'افتح المراجعة الأسبوعية لـ {date}',
  'calendar.aria.open-monthly-review': 'افتح المراجعة الشهرية لـ {date}',
  'calendar.aria.open-quarterly-review': 'افتح المراجعة ربع السنوية لـ {date}',
  'csv.mapper.aria.map-column': 'ربط العمود {header}',
  'command.quick-import-trades': 'استيراد الصفقات سريعًا',
  'command.sync-trades-now': 'مزامنة الصفقات',
  'trade-import.error.file-empty':
    'هذا الملف فارغ. صدّره مجددًا ثم أعد المحاولة.',
  'trade-import.error.file-too-large':
    'الملف المحدد يتجاوز حد حجم استيراد الصفقات',
  'trade-import.error.file-type-unsupported':
    'نوع الملف المحدد غير مدعوم من قبل استيراد الصفقات',
  'trade-import.error.broker-file-type-unsupported':
    'لا يدعم الوسيط المحدد هذا النوع من الملفات',
  'quick-import.title': 'استيراد سريع',
  'quick-import.subtitle':
    'استخدم إعداد استيراد الصفقات المفضل لديك لمعاينة واستيراد ملف بشكل أسرع.',
  'quick-import.gate.sign-in':
    'سجل الدخول أو أنشئ حساب Journalit مجاني لمعاينة الملفات في استيراد الصفقات. Pro مطلوب فقط عند استيراد الصفقات.',
  'quick-import.gate.sign-in-cta': 'سجل الدخول للمعاينة مجانا',
  'quick-import.gate.pro': 'الاستيراد السريع متاح ضمن استيراد الصفقات Pro.',
  'quick-import.gate.preview-free': 'معاينة ملفك مجانا',
  'quick-import.message.needs-setup':
    'اختر وسيطًا أو قالبًا مفضّلًا في استيراد الصفقات قبل استخدام الاستيراد السريع.',
  'quick-import.message.capabilities-failed':
    'لم يكن بالإمكان تحميل إعداد الاستيراد السريع.',
  'quick-import.message.mapping-required':
    'يحتاج هذا الملف إلى ربط الأعمدة. افتح مسار استيراد الصفقات الكامل لمراجعة الربط.',
  'quick-import.message.preview-failed':
    'يحتاج هذا الملف إلى مراجعة في تدفق استيراد الصفقات الكامل.',
  'quick-import.message.no-importable':
    'لم يتم العثور على صفقات قابلة للاستيراد. راجع هذا الملف في استيراد الصفقات لمعرفة التفاصيل.',
  'quick-import.privacy-note':
    'يُرفع الملف المحدد وخيارات الاستيراد إلى Journalit. تنتهي صلاحية سجلات التشخيص المشفرة بعد يوم واحد (مجاني) أو 14 يوماً (Pro)، والمعاينات بعد 7 أيام. ترسل المطابقة الاختيارية بالذكاء الاصطناعي العناوين وصفوفاً نموذجية إلى نموذج ذكاء اصطناعي. لا يرسل Trade Import بيانات قياس عن بُعد منفصلة من العميل أو تقارير أخطاء في الخلفية.',
  'quick-import.dropzone.title': 'أفلت ملف تصدير الوسيط هنا',
  'quick-import.dropzone.subtitle': 'أو انقر لاختيار ملف',
  'quick-import.status.checking-subscription': 'أتحقق من حالة الاشتراك...',
  'quick-import.status.analysing': 'جارٍ التحليل وتجهيز المعاينة...',
  'quick-import.status.importing': 'جارٍ الاستيراد...',
  'quick-import.processing.sent-to-server':
    'تم رفعه إلى Journalit لمعالجته بسرية',
  'quick-import.file.selected': 'ملف محدد',
  'quick-import.file.processed': 'تمت معالجته وجاهز للكتابة إلى مخزنك',
  'quick-import.summary.title': 'جاهز للاستيراد',
  'quick-import.summary.to-import': 'للاستيراد',
  'quick-import.summary.duplicates': 'النسخ المكررة',
  'quick-import.summary.failed': 'يحتاج إلى مراجعة',
  'quick-import.summary.failed-rows': 'الصفوف غير المستوردة',
  'quick-import.summary.incomplete-rows': 'الصفوف غير المكتملة التي تم تخطيها',
  'quick-import.complete.title': 'اكتمل الاستيراد',
  'quick-import.complete.message':
    'كُتبت {written}، والمكررة {duplicates}، وتحتاج {failed} إلى مراجعة.',
  'quick-import.action.open-full': 'افتح استيراد الصفقات الكامل',
  'quick-import.action.review-in-trade-import': 'مراجعة في استيراد الصفقات',
  'quick-import.action.setup-in-trade-import': 'الإعداد في استيراد الصفقات',
  'quick-import.action.replace-file': 'استبدال الملف',
  'quick-import.action.import-count.one': 'استيراد الصفقات ({count})',
  'quick-import.action.import-count.few': 'استيراد الصفقات ({count})',
  'quick-import.action.import-count.many': 'استيراد الصفقات ({count})',
  'quick-import.action.import-count.other': 'استيراد الصفقات ({count})',
  'quick-import.preview.more': '+ {count} المزيد من الصفقات المعالجة',
  'trade-import.notice.capabilities-failed':
    'تعذّر تحميل إمكانات استيراد الصفقات',
  'trade-import.notice.open-failed': 'تعذّر فتح استيراد الصفقات',
  'trade-import.notice.template-exists':
    'يوجد بالفعل قالب استيراد الصفقات بهذا الاسم',
  'trade-import.notice.template-saved': 'تم حفظ قالب استيراد الصفقات',
  'trade-import.notice.analyse-failed': 'فشل تحليل استيراد الصفقات',
  'trade-import.notice.preview-failed': 'فشل معاينة استيراد الصفقات',
  'trade-import.notice.free-preview-rate-limited':
    'تم الوصول إلى حد المعاينة المجانية. ابدأ PRO أو حاول مرة أخرى بعد حوالي {minutes} دقيقة.',
  'trade-import.notice.free-preview-storage-limit-reached':
    'تتسع مساحة تخزين المعاينة المجانية لما يصل إلى {limit} صفقة. لديك {storedItems} صفقة مخزّنة، وسيضيف هذا الملف {requestedItems}. انتظر حتى تنتهي صلاحية معاينة سابقة أو ابدأ PRO.',
  'trade-import.preview-error.guidance':
    'تحقق من أن كل الحقول المطلوبة مرتبطة، وأن تنسيق التاريخ المحدد يطابق ملفك، وأن الأعمدة الرقمية تحتوي على قيم تداول صالحة.',
  'trade-import.notice.complete':
    'اكتمل استيراد الصفقات: أُضيفت أو حُدّثت {written}، وتكررت {duplicateCount}، وتعذّر استيراد {failedCount}.',
  'trade-import.free-offer.first-import': 'أول استيراد لك مجاني',
  'trade-import.free-offer.no-card': 'لا حاجة لبطاقة',
  'trade-import.step.select': 'رفع',
  'trade-import.step.privacy': 'ملاحظة الخصوصية',
  'trade-import.step.analyse': 'مراجعة',
  'trade-import.step.preview': 'الاستيراد',
  'trade-import.label.template': 'قالب ربط الأعمدة المحلي',
  'trade-import.label.template-actions': 'إجراءات القالب',
  'trade-import.template.none': 'لا يوجد قالب',
  'trade-import.label.account': 'الحساب',
  'trade-import.label.broker': 'مصدر التصدير / المنصة',
  'trade-import.label.asset-type': 'نوع الأصل',
  'trade-import.label.destination': 'الاستيراد كـ',
  'trade-import.destination.live': 'صفقات منتظمة',
  'trade-import.destination.backtest': 'صفقات اختبار رجعي',
  'trade-import.destination.backtest-hint':
    'تُحفظ كصفقات اختبار رجعي، منفصلة عن صفقاتك الحقيقية.',
  'trade-import.label.export-format': 'نوع التصدير',
  'trade-import.format.tradingview.paper': 'التداول الورقي',
  'trade-import.format.tradingview.strategy': 'مختبر الاستراتيجيات',
  'trade-import.format.tradingview.paper-hint':
    'تصدير Order History من لوحة التداول الورقي.',
  'trade-import.format.tradingview.strategy-hint':
    'تصدير List of Trades من مختبر الاستراتيجيات.',
  'trade-import.label.symbol': 'الرمز',
  'trade-import.symbol.hint':
    'لا يذكر هذا التصدير الرمز الذي تم اختباره. أدخله كما يعرضه TradingView، مثل CME_MINI:ES1!.',
  'trade-import.asset.stock': 'الأسهم',
  'trade-import.asset.options': 'عقود الخيارات',
  'trade-import.asset.futures': 'العقود الآجلة',
  'trade-import.asset.forex': 'الفوركس',
  'trade-import.asset.crypto': 'العملات الرقمية',
  'trade-import.manual-mode.price-based':
    'أوامر أو عمليات تنفيذ (تُجمع في صفقات)',
  'trade-import.manual-mode.direct-pnl':
    'صفقة واحدة في كل صف (يستخدم الربح/الخسارة)',
  'trade-import.label.ai-mapping': 'طلب اقتراحات ربط الأعمدة بالذكاء الاصطناعي',
  'trade-import.privacy.copy':
    'يُرفع الملف المحدد وخيارات الاستيراد إلى Journalit. تنتهي صلاحية سجلات التشخيص المشفرة بعد يوم واحد (مجاني) أو 14 يوماً (Pro)، والمعاينات بعد 7 أيام. ترسل المطابقة الاختيارية بالذكاء الاصطناعي العناوين وصفوفاً نموذجية إلى نموذج ذكاء اصطناعي. لا يرسل Trade Import بيانات قياس عن بُعد منفصلة من العميل أو تقارير أخطاء في الخلفية. قد تتضمن الملفات معرفات الحساب وسجل التداول والملاحظات والأسعار والكميات والرسوم والأرصدة والأرباح والخسائر. ترسل الطلبات أيضاً تعريفات الحقول المخصصة والخيارات المحفوظة؛ وتتضمن المعاينة اسم الحساب المستهدف. عطّل المطابقة بالذكاء الاصطناعي لتجنب هذه المعالجة.',
  'trade-import.action.analyse': 'تحليل الملف',
  'trade-import.action.choose-file': 'انقر للرفع أو السحب والإفلات',
  'trade-import.hyperliquid.export-guidance':
    'استخدم Trade History ← Export as CSV في Hyperliquid، وليس Export More (وهو تقرير منفصل من جهة خارجية). لا تستخدم Funding History أو Order History.',
  'trade-import.hyperliquid.date-us': 'أمريكي: شهر/يوم/سنة — بتوقيت 24 ساعة',
  'trade-import.hyperliquid.date-day-first':
    'اليوم أولًا: يوم/شهر/سنة، مع « - » أو بدونها قبل الوقت',
  'trade-import.hyperliquid.date-german':
    'ألماني: يوم.شهر.سنة — بتوقيت 24 ساعة',
  'trade-import.hyperliquid.invalid-time-zone':
    'لم أتمكن من اكتشاف منطقة توقيت هذا الجهاز. تحقق من إعدادات نظامك.',
  'trade-import.hyperliquid.backend-update-required':
    'استيراد Hyperliquid يحتاج إلى تحديث للخادم قبل المعاينة. يرجى المحاولة مرة أخرى لاحقا.',
  'trade-import.action.drop-file': 'أفلت الملف لرفعه',
  'trade-import.analyse.detected':
    'تمت قراءة ملف {fileType}. راجع الصفوف أدناه، ثم اربط كل عمود بحقل من حقول الصفقة.',
  'trade-import.analyse.detected-native':
    'تمت قراءة ملف {fileType}. راجع الصفوف أدناه، ثم اختر «توليد معاينة».',
  'trade-import.table.screenshots': 'لقطات الشاشة',
  'trade-import.preview.screenshot-alt':
    'لقطة شاشة لـ {symbol} من الصف {row} في جدول البيانات',
  'trade-import.preview.screenshots-more': '{count} أخرى',
  'trade-import.preview.include-screenshots':
    'إضافة لقطات الشاشة من جدول بياناتك إلى صفقاتها ({count})',
  'trade-import.completion.screenshots-added':
    'لقطات الشاشة المضافة من جدول بياناتك: {count}',
  'trade-import.completion.screenshots-failed':
    'لقطات الشاشة من جدول بياناتك التي تعذّرت إضافتها: {count}',
  'trade-import.preview.import-anyway': 'استيراد على أي حال',
  'trade-import.preview.import-anyway-aria':
    'استيراد {symbol} بتاريخ {date} على أي حال',
  'trade-import.preview.import-all-anyway':
    'استيراد جميع التكرارات المحتملة ({count}) على أي حال',
  'csv.mapper.missing-fields.pnl-or-prices':
    'أو اربط سعر الدخول وسعر الخروج والكمية لحساب الربح/الخسارة من الأسعار.',
  'trade-import.pnl-from-prices.title': 'سيتم حساب الربح/الخسارة من أسعارك',
  'trade-import.pnl-from-prices.body':
    'لا يوجد عمود للربح/الخسارة، لذا تُحسب من سعر الدخول وسعر الخروج والكمية. ولا يكون ذلك صحيحًا إلا مع نوع الأصل الصحيح، فاختر نوع هذه الصفقات.',
  'trade-import.pnl-from-prices.contract-size':
    'تحتاج صفقات الفوركس والعقود الآجلة أيضًا إلى عمود لحجم العقد لحساب الربح/الخسارة. وبدونه، اربط عمود الربح/الخسارة بدلًا من ذلك.',
  'trade-import.diagnostic.choose-date-format': 'اختيار تنسيق التاريخ',
  'trade-import.date-question.ambiguous':
    'تبدو تواريخك مثل {example}. أي تاريخ هذا؟',
  'trade-import.date-question.mixed':
    'بعض التواريخ في هذا العمود مكتوبة بترتيب مختلف، مثل {example}. ما الترتيب الذي تستخدمه معظم تواريخك؟',
  'trade-import.date-question.mixed-note':
    'ستُدرج الصفوف المكتوبة بالترتيب الآخر لتتمكن من تصحيحها في ملفك.',
  'quick-import.message.date-order':
    'يمكن قراءة تواريخك بطريقتين. افتح الاستيراد الكامل لتختار الطريقة الصحيحة.',
  'quick-import.message.symbol-required':
    'لا يذكر هذا التصدير رمزه. افتح الاستيراد الكامل لإدخاله.',
  'csv.date-format.eu-dot': 'تنسيق أوروبي بنقاط: 25.12.2024 (يوم.شهر.سنة)',
  'csv.date-format.ymd-dot': 'السنة أولًا بنقاط: 2024.12.25',
  'trade-import.unmapped.title': 'لن يتم استيرادها ({count})',
  'trade-import.unmapped.body':
    'هذه الأعمدة غير مرتبطة بأي حقل في Journalit وسيتم تجاهلها. إذا كان هناك حقل مناسب، فاربط العمود به في الأعلى.',
  'trade-import.unmapped.keep': 'الاحتفاظ كحقل مخصص',
  'trade-import.unmapped.keep-aria': 'الاحتفاظ بـ {header} كحقل مخصص',
  'trade-import.custom-field.title': 'الاحتفاظ بـ «{header}» كحقل مخصص',
  'trade-import.custom-field.hint':
    'يضيف حقلًا إلى صفقاتك ويملؤه من هذا العمود. إذا كان أحد حقول Journalit مناسبًا بالفعل، فاربط العمود به بدلًا من ذلك.',
  'trade-import.custom-field.name': 'اسم الحقل',
  'trade-import.custom-field.type': 'نوع الحقل',
  'trade-import.custom-field.type.text': 'نص',
  'trade-import.custom-field.type.number': 'رقم',
  'trade-import.custom-field.type.dropdown': 'قائمة اختيارات',
  'trade-import.custom-field.create': 'إنشاء الحقل',
  'trade-import.custom-field.error.reserved':
    'هذا الاسم مستخدم لحقل صفقة مدمج. اختر اسمًا آخر.',
  'trade-import.table.open-closed': 'مفتوحة/مغلقة',
  'trade-import.status.open': 'مفتوحة',
  'trade-import.status.partially-closed': 'مغلقة جزئيًا',
  'trade-import.status.closed': 'مغلقة',
  'trade-import.status.cancelled': 'ملغاة',
  'trade-import.diagnostic.column': 'العمود: {columns}',
  'trade-import.diagnostic.unmap-column': 'عدم استيراد هذا العمود',
  'trade-import.diagnostic.edit-mapping': 'تغيير الربط',
  'trade-import.label.sheet': 'الورقة',
  'trade-import.label.header-row': 'صف الترويسة',
  'trade-import.placeholder.auto': 'تلقائي',
  'trade-import.label.date-format': 'تنسيق التاريخ',
  'trade-import.label.save-template': 'حفظ قالب الربط',
  'trade-import.placeholder.template-name': 'اسم القالب',
  'trade-import.action.save-template': 'حفظ القالب',
  'trade-import.action.preview': 'توليد معاينة',
  'trade-import.preview.found.one': 'الصفقات التي عُثر عليها: {count}',
  'trade-import.preview.found.few': 'الصفقات التي عُثر عليها: {count}',
  'trade-import.preview.found.many': 'الصفقات التي عُثر عليها: {count}',
  'trade-import.preview.found.other': 'الصفقات التي عُثر عليها: {count}',
  'trade-import.preview.date-range': '{start}–{end}',
  'trade-import.preview.metric.symbols': 'الرموز',
  'trade-import.preview.metric.ready': 'جاهز للاستيراد',
  'trade-import.preview.metric.duplicates': 'التكرارات المحتملة',
  'trade-import.preview.metric.attention': 'بحاجة إلى مراجعة',
  'trade-import.preview.partial.message':
    'الصفقات الجاهزة: {count}. الصفوف غير المستوردة: {failed}. الصفوف غير المكتملة المتجاوزة: {incomplete}.',
  'trade-import.preview.partial.guidance':
    'فقط الصفقات الصالحة الموضحة أدناه سيتم استيرادها.',
  'trade-import.preview.failed.message':
    'لم يكن بالإمكان إعداد أي صفقات من هذا الملف.',
  'trade-import.preview.failed.guidance':
    'راجع تعيينات الأعمدة وتنسيق التاريخ والورقة المحددة وصف الترويسة وأي قيم غير صالحة أدناه.',
  'trade-import.preview.tradovate-performance.title':
    'تقرير Tradovate غير صحيح',
  'trade-import.preview.tradovate-performance.message':
    'يبدو أن هذا الملف تقرير أداء من Tradovate. يستورد Journalit تقرير Orders كي يعيد بناء عمليات التنفيذ بدقة. في Tradovate، انتقل إلى Reports > Orders ونزّل ملف CSV.',
  'trade-import.preview.tradovate-performance.guide':
    'عرض دليل التصدير من Tradovate',
  'trade-import.preview.ninjatrader-fills.title': 'تصدير NinjaTrader غير صحيح',
  'trade-import.preview.ninjatrader-fills.message':
    'يبدو أن هذا تصدير Fills من NinjaTrader. صدّر تبويب Orders بدلاً منه، أو اربط مزامنة Tradovate إذا كان حسابك مرتبطاً بـ Tradovate.',
  'trade-import.preview.ninjatrader-fills.guide':
    'عرض دليل التصدير من NinjaTrader',
  'trade-import.preview.metatrader-statement.title':
    'بيان MetaTrader غير مدعوم',
  'trade-import.preview.metatrader-statement.message':
    'على الكمبيوتر، انقر بزر الماوس الأيمن على القائمة في Account History ‏(MT4) أو Toolbox > History ‏(MT5). اختر Save as Report ‏(MT4) أو Report ‏(MT5). ارفع الملف الأصلي بصيغة .html أو .htm (أو .xlsx في MT5) دون تعديله أو تحويله. إذا رُفض الملف، غيّر لغة MetaTrader إلى الإنجليزية وصدّر التقرير مرة أخرى.',
  'trade-import.preview.metatrader-statement.guide':
    'عرض دليل التصدير من MetaTrader',
  'trade-import.preview.tradingview-export.title': 'تصدير TradingView غير صحيح',
  'trade-import.preview.tradingview-export.message':
    'يتوقع Journalit ملف CSV لسجل الأوامر / السجل في التداول الورقي من TradingView (Paper Trading Order History / History). لا تستخدم سجل الحساب أو بيانات الرسم البياني أو تصدير الاستراتيجيات أو ملفات CSV الأخرى من TradingView.',
  'trade-import.preview.tradingview-export.guide':
    'عرض دليل التصدير من TradingView',
  'trade-import.preview.tradingview-open-orders.title':
    'تصدير TradingView غير صحيح: Orders',
  'trade-import.preview.tradingview-open-orders.message':
    'هذا هو تصدير Orders من TradingView. يحتوي فقط على أوامر معلقة لم تُنفَّذ، لذا لا توجد صفقات للاستيراد. في لوحة Paper Trading افتح Export data... واختر Order History ثم ارفع ذلك الملف.',
  'trade-import.preview.tradingview-balance-history.title':
    'تصدير TradingView غير صحيح: Balance History',
  'trade-import.preview.tradingview-balance-history.message':
    'هذا هو تصدير Balance History من TradingView. يحتوي على تغيّرات الرصيد وليس الأوامر، لذا لا يستطيع Journalit إعادة بناء صفقاتك منه. في لوحة Paper Trading افتح Export data... واختر Order History ثم ارفع ذلك الملف.',
  'trade-import.source-recovery.title': 'يبدو أن هذا الملف تصدير من {source}',
  'trade-import.source-recovery.message':
    'يمكن لـ Journalit استيراد هذا الملف مباشرة باستخدام {source} بدلًا من {selected}.',
  'trade-import.source-recovery.continue': 'المتابعة باستخدام {selected}',
  'trade-import.source-recovery.switch': 'التبديل إلى {source}',
  'trade-import.source-recovery.guide': 'عرض دليل {source} التصدير',
  'trade-import.source-recovery.metatrader.message':
    'يمكن لـ Journalit استيراد كشف حساب MetaTrader هذا مباشرة، لذا لا حاجة إلى ربط الأعمدة.',
  'trade-import.source-recovery.deepcharts.rithmic-message':
    'جاء الملف من DeepCharts حتى إن كان تنفيذ الحساب عبر Rithmic. استخدم مستورد DeepCharts ليقرأ اتجاهات الشراء والبيع بصورة صحيحة من قائمة الصفقات.',
  'trade-import.source-recovery.deepcharts.manual-message':
    'استخدم مستورد DeepCharts. يقرأ اتجاه الشراء أو البيع من إشارة الكمية في قائمة الصفقات أو من عمود الاتجاه، لذا لا حاجة إلى الربط اليدوي.',
  'trade-import.source-recovery.motivewave.title':
    'يبدو هذا الملف كأنه تصدير تنفيذ MotiveWave',
  'trade-import.source-recovery.motivewave.message':
    'استخدم MotiveWave حتى تتمكن Journalit من ربط صفوف التنفيذ بالصفقات المكتملة بشكل صحيح.',
  'quick-import.message.source-mismatch':
    'تعرّف Journalit على مصدر تصدير مختلف. راجعه في استيراد الصفقات لتبديل المصدر دون رفع الملف مرة أخرى.',
  'trade-import.preview.no-eligible':
    'تم تحليل الملف بنجاح، لكن لا توجد صفقات جديدة أو محدثة مؤهلة للاستيراد. راجع تفاصيل التكرار والتصنيف أدناه.',
  'trade-import.pro-gate.title.one': 'الصفقات الجاهزة للاستيراد: {count}',
  'trade-import.pro-gate.title.few': 'الصفقات الجاهزة للاستيراد: {count}',
  'trade-import.pro-gate.title.many': 'الصفقات الجاهزة للاستيراد: {count}',
  'trade-import.pro-gate.title.other': 'الصفقات الجاهزة للاستيراد: {count}',
  'trade-import.pro-gate.subtitle':
    'فعّل PRO لإضافة الصفقات إلى مخزنك كملاحظات صفقات.',
  'trade-import.pro-gate.cta': 'تفعيل PRO',
  'trade-import.trial-gate.title.one':
    'استورد هذه الصفقة مع تجربة مجانية لمدة 14 يوما',
  'trade-import.trial-gate.title.few':
    'استورد هذه الصفقات ({count}) مع تجربة مجانية لمدة 14 يوما',
  'trade-import.trial-gate.title.many':
    'استورد هذه الصفقات ({count}) مع تجربة مجانية لمدة 14 يوما',
  'trade-import.trial-gate.title.other':
    'استورد هذه الصفقات ({count}) مع تجربة مجانية لمدة 14 يوما',
  'trade-import.trial-gate.cta': 'ابدأ تجربة مجانية لمدة 14 يوما',
  'trade-import.preview.diagnostics': 'تفاصيل المراجعة',
  'trade-import.preview.affected-rows': 'الصفوف المتأثرة: {count}',
  'trade-import.table.status': 'الحالة',
  'trade-import.table.symbol': 'الرمز',
  'trade-import.table.direction': 'الاتجاه',
  'trade-import.table.entry-time': 'وقت الدخول',
  'trade-import.table.date': 'التاريخ',
  'trade-import.table.quantity': 'الكمية',
  'trade-import.table.result': 'النتيجة',
  'trade-import.table.message': 'الرسالة',
  'trade-import.status.new': 'جديدة',
  'trade-import.status.already-imported': 'تم استيرادها بالفعل',
  'trade-import.status.other-account': 'في حساب آخر',
  'trade-import.status.other-account.detail':
    'تم استيرادها بالفعل إلى {account}',
  'trade-import.status.split-across-trades.detail':
    'صفقاتها المنفذة موجودة بالفعل في دفترك، موزعة على عدة صفقات. لإضافة الصفقات المنفذة الناقصة، استورد نفس النطاقات الزمنية كما في السابق.',
  'trade-import.status.updates-existing': 'تحدّث صفقة موجودة',
  'trade-import.status.possible-duplicate': 'احتمال تكرار',
  'trade-import.status.needs-review': 'يحتاج إلى مراجعة',
  'trade-import.status.duplicate-in-file': 'مكررة في الملف',
  'trade-import.status.invalid': 'صفقة غير صالحة',
  'trade-import.status.no-open-trade': 'لا توجد صفقة مفتوحة لإغلاقها',
  'trade-import.status.multiple-open-trades': 'توجد عدة صفقات مفتوحة مطابقة',
  'trade-import.status.quantity-mismatch': 'عدم تطابق الكمية',
  'trade-import.commit-failure.update-target-changed':
    'تم تغيير الصفقة التي يحدّثها هذا الصف أو حذفها بعد المعاينة. استورد الملف مرة أخرى.',
  'trade-import.commit-failure.tradovate-overlap':
    'يتداخل مع صفقة تمت مزامنتها بالفعل من Tradovate ولم يمكن مطابقته معها.',
  'trade-import.server-deletion.deleted':
    'تم حذف الصفقات من خادم Journalit: {count}',
  'trade-import.server-deletion.kept':
    'الصفقات التي أُبقيت لأن استيرادًا آخر يتضمنها أيضًا: {count}',
  'trade-import.server-deletion.blocked-broker-connected':
    'تتم مزامنة هذا الحساب عبر اتصال وسيط. افصل الوسيط لحذف بياناته.',
  'trade-import.server-deletion.blocked-broker-history':
    'هذا الحساب يحتفظ بسجل مزامنة الوسيط ولا يمكن حذفه هنا. احذف الاستيراد الفردي بدلا من ذلك.',
  'trade-import.server-deletion.failed':
    'لم يكن بالإمكان الحذف من خادم Journalit.',
  'trade-import.server-deletion.notice':
    'ملاحظات الصفقات المنقولة إلى سلة المهملات بعد الحذف من الخادم: {count}',
  'trade-import.server-deletion.account.title': 'حذف حساب الخادم؟',
  'trade-import.server-deletion.account.message':
    'سيؤدي هذا إلى حذف «{account}» وصفقاته المستوردة ({count} على الخادم) نهائيًا من خادم Journalit، ونقل ملاحظاتها إلى سلة المهملات في كل مخزن متزامن. ويمكنك إعادة استيراد الملفات لاحقًا.',
  'trade-import.server-deletion.account.confirm': 'حذف من الخادم',
  'trade-import.server-deletion.account.button': 'حذف من الخادم',
  'trade-import.history.title': 'سجل الاستيراد',
  'trade-import.completion.wrong-account': 'تم استيرادها إلى حساب خاطئ؟',
  'trade-import.completion.undo-import': 'التراجع عن هذا الاستيراد',
  'trade-import.action.manage-imports': 'إدارة عمليات الاستيراد السابقة',
  'trade-import.history.loading': 'جارٍ تحميل سجل الاستيراد…',
  'trade-import.history.load-failed': 'تعذّر تحميل سجل الاستيراد.',
  'trade-import.history.empty': 'لا توجد عمليات استيراد بعد.',
  'trade-import.history.trades-on-server': '{count} على الخادم',
  'trade-import.history.delete.title': 'هل أحذف هذا الاستيراد؟',
  'trade-import.history.delete.message':
    'سيؤدي هذا إلى حذف الصفقات التي أضافها هذا الاستيراد إلى «{account}» ({count} على الخادم) نهائيًا من خادم Journalit، ونقل ملاحظاتها إلى سلة المهملات في كل مخزن متزامن. ستبقى الصفقات التي يتضمنها استيراد آخر أيضًا. ويمكنك إعادة استيراد الملف لاحقًا.',
  'trade-import.history.delete.updates-kept':
    'تبقى التغييرات التي أجراها على صفقات مستوردة سابقًا، مثل إغلاقها.',
  'trade-import.history.delete.message-updates-only':
    'غيّر هذا الاستيراد صفقات مستوردة سابقًا فقط، مثل إغلاقها. يؤدي حذفه إلى إزالته من سجل الاستيراد، وتبقى تلك التغييرات.',
  'trade-import.history.delete.message-none-deleted':
    'لن تُحذف أي صفقات: كل صفقة في هذا الاستيراد موجودة أيضًا في استيراد آخر. حذفه يزيله من سجل الاستيراد فقط.',
  'trade-import.history.delete.confirm': 'حذف الاستيراد',
  'trade-import.history.load-more': 'تحميل المزيد',
  'account.edit.modal.delete.delete-server-trades':
    'احذف أيضًا صفقاته المستوردة من خادم Journalit ({count} على الخادم). ستُنقل ملاحظاتها إلى سلة المهملات في كل مخزن متزامن، حتى إذا أبقيتها هنا.',
  'trade-import.preview.other-account.message':
    'موجودة بالفعل في {account} ({count})، لذلك سيتم تخطيها.',
  'trade-import.preview.other-account.import-instead':
    'استورد إلى {account} بدلا من ذلك',
  'trade-import.preview.other-account.undo-earlier':
    'التراجع عن الاستيراد السابق',
  'trade-import.action.confirm': 'تأكيد الاستيراد',
  'trade-import.action.activate-pro.one': 'فعّل PRO لاستيراد الصفقات ({count})',
  'trade-import.action.activate-pro.few': 'فعّل PRO لاستيراد الصفقات ({count})',
  'trade-import.action.activate-pro.many': 'فعّل PRO لاستيراد الصفقات ({count})',
  'trade-import.action.activate-pro.other': 'فعّل PRO لاستيراد الصفقات ({count})',
  'trade-import.action.importing-count.one': 'جارٍ استيراد الصفقات ({count})…',
  'trade-import.action.importing-count.few': 'جارٍ استيراد الصفقات ({count})…',
  'trade-import.action.importing-count.many': 'جارٍ استيراد الصفقات ({count})…',
  'trade-import.action.importing-count.other': 'جارٍ استيراد الصفقات ({count})…',
  'trade-import.action.sign-in-to-import.one':
    'سجّل الدخول لاستيراد الصفقات ({count})',
  'trade-import.action.sign-in-to-import.few':
    'سجّل الدخول لاستيراد الصفقات ({count})',
  'trade-import.action.sign-in-to-import.many':
    'سجّل الدخول لاستيراد الصفقات ({count})',
  'trade-import.action.sign-in-to-import.other':
    'سجّل الدخول لاستيراد الصفقات ({count})',
  'trade-import.notice.signed-out-rate-limited':
    'تم بلوغ حد المعاينات لهذه الساعة. سجّل الدخول لمتابعة الاستيراد.',
  'trade-import.notice.signed-out-file-too-large':
    'الملفات الأكبر من {size} ميغابايت تحتاج إلى حساب. سجّل الدخول لمعاينة هذا الملف.',
  'trade-import.action.cancel-preview': 'إلغاء المعاينة',
  'trade-import.broker.manual': 'الربط اليدوي',
  'trade-import.source.title': 'من أين تأتي هذه الصفقات؟',
  'trade-import.source.subtitle':
    'اختر المنصة التي صدّرت منها. يقرأ Journalit تنسيق ملفها مباشرةً، ولا يلزم ربط الأعمدة.',
  'trade-import.source.search': 'البحث في الوسطاء والمنصات',
  'trade-import.source.sync-available': 'كما يدعم مزامنة الصفقات التلقائية',
  'trade-import.source.manual.tile': 'جدول بياناتي / ملف آخر',
  'trade-import.source.manual.title': 'جدول بياناتي أو ملف آخر',
  'trade-import.source.manual.hint': 'ستربط أعمدة ملفك بحقول Journalit.',
  'trade-import.source.native.hint': 'يُقرأ تنسيق الملف تلقائيًا، ولا يلزم الربط.',
  'trade-import.source.guide': 'كيفية التصدير',
  'trade-import.source.change': 'تغيير',
  'trade-import.recovery.wrong-source.title': 'لا يبدو هذا ملف {source}',
  'trade-import.recovery.wrong-source.suggested-message':
    'يبدو أنه تصدير من {source}.',
  'trade-import.recovery.wrong-source.suggested-action': 'استيراد كـ {source}',
  'trade-import.recovery.wrong-source.manual-message':
    'جرّب استيراده كجدول بيانات خاص بك وطابق الأعمدة.',
  'trade-import.recovery.wrong-source.manual-action': 'استيراد كجدول خاص',
  'trade-import.recovery.rithmic-order-history.title':
    'تنسيق Rithmic غير مدعوم',
  'trade-import.recovery.rithmic-order-history.message':
    'ارفع ملف سجل أوامر Rithmic أو اختر المنصة التي أنشأت هذا الملف.',
  'trade-import.recovery.no-trade-rows.title':
    'لا يحتوي هذا الملف على صفقات للاستيراد',
  'trade-import.recovery.no-trade-rows.message':
    'أصلِح ذلك في ملف مُصدَّر جديد، ثم اختر الملف الجديد.',
  'trade-import.action.choose-another-file': 'اختيار ملف آخر',
  'trade-import.source.change-action': 'تغيير المصدر',
  'trade-import.sync-suggestion.full.title': 'يمكن مزامنة {broker} تلقائيًا',
  'trade-import.sync-suggestion.full.body':
    'تجلب مزامنة الصفقات الصفقات الجديدة تلقائيًا من دون الحاجة إلى التصدير. ولا يزال بإمكانك استيراد ملف أدناه.',
  'trade-import.sync-suggestion.partial.title':
    'على {provider}؟ قم بمزامنته بدلا من ذلك',
  'trade-import.sync-suggestion.partial.body':
    'تجلب مزامنة الصفقات صفقات {provider} تلقائيًا. ويمكن استيراد الكشوف الأخرى أدناه.',
  'trade-import.sync-suggestion.action': 'إعداد مزامنة الصفقات',
  'trade-import.sync-suggestion.sync-only.title':
    'يتصل {broker} عبر مزامنة الصفقات',
  'trade-import.sync-suggestion.sync-only.body':
    'لا حاجة إلى التصدير؛ تجلب مزامنة الصفقات صفقات {broker} تلقائيًا. هل لديك ملف من {broker} رغم ذلك؟ اختر «غير مدرج / ملف مخصص».',
  'trade-import.sync-suggestion.action.open': 'فتح مزامنة الصفقات',
  'home.quick-links.quick-import': 'استيراد سريع',
  'home.quick-links.sync-trades': 'مزامنة الصفقات',
  'home.quick-links.setups': 'أنماط التداول',
  'command.open-setups': 'افتح أنماط التداول',
  'setups.view.loading': 'جارٍ تحميل أنماط التداول…',
  'setups.view.error.title': 'تعذّر تحميل أنماط التداول',
  'setups.view.error.load-failed': 'تعذّر تحميل بيانات أنماط التداول.',
  'setups.view.action.retry': 'إعادة المحاولة',
  'setups.view.action.create': 'إنشاء نمط تداول',
  'setups.view.action.new': 'نمط تداول جديد',
  'setups.create.title': 'إنشاء نمط تداول',
  'setups.create.field.name': 'اسم نمط التداول',
  'setups.create.placeholder.name': 'اندفاعة الافتتاح',
  'setups.create.field.status': 'الحالة',
  'setups.create.field.direction': 'الاتجاه',
  'setups.create.field.color': 'اللون',
  'setups.create.field.color-description': 'اختر لونًا لتمييز نمط التداول هذا.',
  'setups.create.field.tags': 'الوسوم',
  'setups.create.placeholder.tags': 'الزخم، الاختراق، الصباح',
  'setups.create.profile.heading': 'الحقول المفضلة',
  'setups.create.profile.optional-label': '(اختياري)',
  'setups.create.field.sessions': 'الجلسات',
  'setups.create.field.preferred-sessions-tooltip':
    'أدر هذه الجلسات في الإعدادات → دفتر التداول → وضع الجلسة.',
  'setups.create.placeholder.preferred-sessions': 'لندن، نيويورك',
  'setups.create.field.timeframes': 'الفترات الزمنية',
  'setups.create.placeholder.preferred-timeframes': '5 دقائق، 15 دقيقة، 1 ساعة',
  'setups.create.field.tickers': 'رموز التداول',
  'setups.create.placeholder.preferred-tickers': 'ES ، NQ ، EURUSD',
  'setups.create.direction.any': 'غير محدد',
  'setups.create.direction.long': 'شراء',
  'setups.create.direction.short': 'بيع',
  'setups.create.direction.both': 'كلاهما',
  'setups.create.field.linked-notes': 'ملاحظات مرتبطة',
  'setups.create.field.linked-notes-desc':
    'أرفق ملاحظات موجودة توثّق دليل الاستراتيجية لنمط التداول هذا.',
  'setups.create.linked-notes.empty': 'لا توجد ملاحظات مرتبطة حتى الآن.',
  'setups.create.linked-notes.add': '+ ربط ملاحظة',
  'setups.create.linked-notes.remove': 'إزالة الملاحظة المرتبطة',
  'setups.create.linked-notes.picker-title': 'اختيار ملاحظة دليل الاستراتيجية',
  'setups.create.linked-notes.search': 'ابحث في الملاحظات...',
  'setups.create.linked-notes.no-notes': 'لم يُعثر على ملاحظات Markdown.',
  'setups.create.button.creating': 'جارٍ الإنشاء...',
  'setups.create.button.create': 'إنشاء نمط تداول',
  'setups.create.success': 'أُنشئ نمط التداول «{name}» بنجاح',
  'setups.create.error.name-required': 'اسم نمط التداول مطلوب',
  'setups.create.error.tag-save-failed':
    'تعذّر حفظ الوسم في قائمة الوسوم العامة.',
  'setups.create.error.failed': 'تعذّر إنشاء نمط التداول',
  'setups.edit.title': 'تعديل نمط التداول',
  'setups.edit.button.saving': 'جارٍ الحفظ...',
  'setups.edit.button.save': 'حفظ نمط التداول',
  'setups.edit.button.rename-and-update': 'إعادة تسمية وتحديث الصفقات',
  'setups.edit.rename-warning.title': 'إعادة تسمية نمط التداول وتحديث الصفقات',
  'setups.edit.rename-warning.message':
    'سيؤدي تغيير اسم {oldName} إلى {newName} إلى تحديث ملاحظات الصفقات التي تستخدم الاسم القديم.',
  'setups.edit.delete.button': 'حذف نمط التداول',
  'setups.edit.delete.title': 'حذف نمط التداول',
  'setups.edit.delete.confirm': 'تأكيد حذف',
  'setups.edit.delete.warning':
    'سيؤدي حذف «{name}» إلى إزالة نمط التداول نهائيًا ومسحه من الصفقات المرتبطة. لا يمكن التراجع عن ذلك.',
  'setups.edit.delete.success': 'حُذف نمط التداول «{name}»',
  'setups.edit.delete.error': 'تعذّر حذف نمط التداول',
  'setups.edit.success': 'حُدّث نمط التداول «{name}» بنجاح',
  'setups.edit.error.failed': 'تعذّر تحديث نمط التداول',
  'setups.view.tabs.aria': 'تبويبات عرض أنماط التداول',
  'setups.view.tab.overview': 'نظرة عامة',
  'setups.view.tab.compare': 'قارن',
  'setups.view.card.select-for-compare': 'اختر نمط التداول للمقارنة',
  'setups.view.compare.title': 'قارن بين أنماط التداول',
  'setups.view.compare.empty': 'اختر نمطَي تداول للمقارنة.',
  'setups.view.compare.empty-submessage':
    'اختر بطاقتين لنمطَي تداول من صفحة النظرة العامة لإنشاء تقرير مقارنة جنبًا إلى جنب.',
  'setups.view.compare.metrics-title': 'مقاييس المقارنة',
  'setups.view.compare.metric': 'المقياس',
  'setups.view.compare.edge-column': 'الأفضلية',
  'setups.view.compare.edge-label': 'الفائز',
  'setups.view.compare.no-clear-edge': 'لا توجد أفضلية واضحة',
  'setups.view.compare.expectancy-edge': 'أفضلية القيمة المتوقعة',
  'setups.view.compare.confidence': 'درجة الثقة',
  'setups.view.compare.sample': 'عينة',
  'setups.view.compare.confidence.high': 'مرتفعة',
  'setups.view.compare.confidence.moderate': 'معتدل',
  'setups.view.compare.confidence.low': 'منخفض',
  'setups.view.compare.edge-strength.strong': 'الأفضلية القوية',
  'setups.view.compare.edge-strength.clear': 'الأفضلية الصافية',
  'setups.view.compare.edge-strength.slight': 'أفضلية طفيفة',
  'setups.view.compare.edge-reasons-privacy':
    'تفاصيل الأفضلية مخفية أثناء تفعيل وضع الخصوصية.',
  'setups.view.compare.reason.higher.net-pnl': 'صافي ربح وخسارة أعلى',
  'setups.view.compare.reason.lower.net-pnl': 'صافي ربح وخسارة أقل',
  'setups.view.compare.reason.similar.net-pnl': 'صافي الربح والخسارة متقاربان',
  'setups.view.compare.reason.higher.total-r': 'إجمالي R أعلى',
  'setups.view.compare.reason.lower.total-r': 'إجمالي R أقل',
  'setups.view.compare.reason.similar.total-r': 'إجمالي R متقارب',
  'setups.view.compare.reason.higher.win-rate': 'نسبة الصفقات الرابحة الأعلى',
  'setups.view.compare.reason.lower.win-rate': 'نسبة صفقات رابحة أقل',
  'setups.view.compare.reason.similar.win-rate': 'نسبة صفقات رابحة مماثلة',
  'setups.view.compare.reason.higher.expectancy':
    'القيمة المتوقعة للصفقة الأعلى',
  'setups.view.compare.reason.lower.expectancy': 'قيمة متوقعة أقل',
  'setups.view.compare.reason.similar.expectancy': 'قيمة متوقعة متقاربة',
  'setups.view.compare.reason.higher.profit-factor': 'معامل الربحية الأعلى',
  'setups.view.compare.reason.lower.profit-factor': 'معامل ربحية أقل',
  'setups.view.compare.reason.similar.profit-factor': 'معامل ربحية مماثل',
  'setups.view.compare.cumulative-title': 'الأداء التراكمي',
  'setups.view.compare.cumulative-privacy':
    'الأداء التراكمي مخفي أثناء تفعيل وضع الخصوصية.',
  'setups.view.compare.cumulative-empty':
    'لا تتوفر بيانات تداول تراكمية لأنماط التداول المحددة.',
  'setups.view.trade.unknown-instrument': 'أداة مالية غير معروفة',
  'setups.guide.create-new-setup.title': 'إنشاء أنماط تداول جديدة',
  'setups.guide.create-new-setup.description':
    'استخدم «نمط تداول جديد» لإضافة استراتيجية أخرى. يرشدك مربع الحوار عبر التفاصيل والوسوم والملاحظات المرتبطة والقواعد.',
  'setups.guide.detail-intro.title': 'هذه هي صفحة نمط التداول',
  'setups.guide.detail-intro.description':
    'تركّز صفحة نمط التداول هذه على دليل استراتيجية موسوم واحد، وتعرض مخطط أدائه ولوحة السياق والمواد المرجعية والإجراءات وقواعد التنفيذ.',
  'setups.guide.detail-actions.title': 'إجراءات نمط التداول',
  'setups.guide.detail-actions.description':
    'استخدم هذه الأزرار لفتح الصفقات ذات الصلة أو تعديل نمط التداول، بما في ذلك تفاصيله، والملاحظات المرتبطة، ولقطات الشاشة، وقواعد دليل الاستراتيجية.',
  'setups.guide.empty.create-setup.title': 'ابدأ بإنشاء نمط تداول جديد',
  'setups.guide.empty.create-setup.description':
    'أنشئ نمط تداول واحدًا أولًا. بعد إنشائه، يتابع هذا الدليل الشرح المعتاد لأنماط التداول.',
  'setups.guide.switcher.title': 'أنماط التداول والأخطاء',
  'setups.guide.switcher.description':
    'بدّل هنا بين أنماط التداول والأخطاء. تعرض الأخطاء العادات التي تكلفك المال.',
  'setups.guide.whats-new.mistakes.switcher.title': 'جديد: الأخطاء',
  'setups.guide.whats-new.mistakes.switcher.description':
    'استخدم هذا المبدّل للانتقال بين أنماط التداول والأخطاء. أصبح للأخطاء صفحتها الخاصة.',
  'setups.guide.whats-new.mistakes.page.title': 'ما الذي تعرضه الأخطاء',
  'setups.guide.whats-new.mistakes.page.description':
    'ترتب الأخطاء ما تضع وسمه على صفقاتك حسب تكلفته، ولكل خطأ صفحة فيها خطة للتعافي. يمكنك أيضًا فتحها من الشريط الجانبي.',
  'setups.guide.intro.title': 'مرحبًا بك في أنماط التداول',
  'setups.guide.intro.description':
    'يجمع هذا العرض أدلة الاستراتيجية والصفقات والملاحظات ولقطات الشاشة والقواعد المرتبطة بأنماط التداول في مكان واحد.',
  'setups.guide.view-tabs.title': 'التبديل بين عروض أنماط التداول',
  'setups.guide.view-tabs.description':
    'استخدم هذه التبويبات للتنقل بين النظرة العامة وأزواج أنماط التداول ومسار المقارنة عندما تتوفر أنماط تداول كافية.',
  'setups.guide.setup-cards.title': 'بطاقات نمط التداول',
  'setups.guide.setup-cards.description':
    'تلخّص البطاقات كل نمط تداول باستخدام المقاييس الرئيسية والحالة والوسوم وتاريخ آخر تداول ومخطط مصغر لاتجاه الأداء.',
  'setups.guide.open-detail.title': 'افتح صفحة نمط تداول',
  'setups.guide.open-detail.description':
    'عندما تصبح مستعدًا، افتح بطاقة نمط تداول لعرض صفحته. سيظهر هناك دليل موجز.',
  'setups.guide.detail-performance.title': 'تفاصيل الأداء',
  'setups.guide.detail-performance.description':
    'يعرض تبويب «الأداء» مخطط نمط التداول هذا ومقاييسه الرئيسية عبر الوقت، ومنها الربح والخسارة ونسبة الصفقات الرابحة والقيمة المتوقعة والتراجع.',
  'setups.guide.detail-context.title': 'سياق نمط التداول',
  'setups.guide.detail-context.description':
    'تضع هذه اللوحة حالة نمط التداول والعناصر التي تحتاج إلى اهتمام والملاحظات المرتبطة ولقطات الشاشة في متناولك.',
  'setups.guide.detail-playbook.title': 'ملاحظات دليل الاستراتيجية',
  'setups.guide.detail-playbook.description':
    'تعرض منطقة دليل الاستراتيجية الملاحظة المرتبطة بنمط التداول هذا. ويمكن أن تكون بصيغة Markdown أو صورة أو رسم Excalidraw أو أي مادة مرجعية أخرى.',
  'setups.guide.detail-rules.title': 'قواعد التنفيذ',
  'setups.guide.detail-rules.description':
    'حدّد شروط الدخول والإبطال والمخاطر والأخطاء لنمط التداول.',
  'setups.guide.compare-select.title': 'اختر نمطَي تداول',
  'setups.guide.compare-summary.title': 'هذه هي صفحة المقارنة',
  'setups.guide.compare-summary.description':
    'تقارن هذه الصفحة بين نمطَي تداول جنبًا إلى جنب. يُظهر الصف العلوي الأفضل، وميزة القيمة المتوقعة، ودرجة الثقة، وسبب تفوق أحد النمطين.',
  'setups.guide.compare-body.title': 'صف ملخص المقارنة',
  'setups.guide.compare-body.description':
    'الصف العلوي يلخص المقارنة: الفائز، الأفضلية المتوقعة، الثقة، والأسباب وراء الأفضلية.',
  'setups.guide.compare-details.title': 'تفاصيل المقارنة',
  'setups.guide.compare-details.description':
    'استخدم جدول المقاييس والمخطط التراكمي لفهم أوجه الاختلاف بين نمطَي التداول.',
  'setups.guide.detail-execution-gap.title': 'تحليل فجوة التنفيذ',
  'setups.guide.detail-execution-gap.description':
    'عند توفر بيانات الصفقات الفائتة أو الاختبار التاريخي، يقارن هذا التبويب التنفيذ الفعلي بالفرص الفائتة أو المرجعية.',
  'setups.view.title': 'أنماط التداول',
  'setups.view.open-as-markdown': 'فتح بصيغة Markdown',
  'setups.view.open-as-setup': 'افتح كنمط تداول في Journalit',
  'setups.view.summary.aria': 'ملخص نمط التداول',
  'setups.view.summary.needs-review': 'يحتاج إلى مراجعة',
  'setups.view.summary.best-performer': 'الأفضل أداءً',
  'setups.view.ranking.metric-aria': 'مقياس الأداء',
  'setups.view.overview.mode.pairs': 'الأزواج',
  'setups.view.pairs.summary-aria': 'ملخص أزواج أنماط التداول',
  'setups.view.pairs.best': 'أفضل زوج',
  'setups.view.pairs.worst': 'أسوأ زوج',
  'setups.view.pairs.worst-short': 'الأسوأ',
  'setups.view.pairs.empty':
    'لا توجد بعد أزواج لأنماط تداول لديها 5 صفقات مشتركة أو أكثر.',
  'setups.view.pairs.empty-submessage':
    'تظهر الأزواج عندما يشترك نمطان من أنماط التداول في عدد كافٍ من الصفقات المرتبطة.',
  'setups.view.pairs.privacy': 'أداء الزوج مخفي أثناء تفعيل وضع الخصوصية.',
  'setups.view.pairs.metric-aria': 'مقياس الزوج',
  'setups.view.pairs.metric.edge': 'أفضلية الزوج',
  'setups.view.pairs.metric.edge-short': 'الأفضلية',
  'setups.view.pairs.edge-label': 'الأفضلية',
  'setups.view.pairs.metric.expectancy': 'القيمة المتوقعة للزوج',
  'setups.view.pairs.together': 'معًا',
  'setups.view.pairs.table.setup-pair': 'زوج أنماط التداول',
  'setups.view.pairs.evidence': 'الأدلة',
  'setups.view.pairs.edge-comparison': 'مقارنة الأفضلية التداولية',
  'setups.view.pairs.edge-caption': 'الأفضلية المجمعة: {edge}',
  'setups.view.overview.setup-filter.all': 'أنماط التداول: الجميع',
  'setups.view.overview.setup-filter.selected':
    'أنماط التداول المحددة: {count}',
  'setups.view.overview.setup-filter.aria': 'اختيار أنماط التداول المراد عرضها',
  'setups.view.overview.setup-filter.select-all': 'تحديد الكل',
  'setups.view.overview.setup-filter.clear': 'مسح',
  'setups.view.overview.tag-filter.aria': 'تصفية أنماط التداول',
  'setups.view.overview.tag-filter.reset': 'إعادة التعيين',
  'setups.view.overview.tag-filter.untagged': 'غير موسوم',
  'setups.view.overview.tag-filter.empty':
    'لا توجد أنماط تداول تطابق هذه المرشحات',
  'setups.view.overview.tag-filter.empty-submessage':
    'عدّل المرشحات أو امسحها لعرض مزيد من أنماط التداول.',
  'setups.view.overview.pnl-chart.dropdown-label': 'منحنى الربح والخسارة',
  'setups.view.overview.pnl-chart.combined': 'جميع أنماط التداول',
  'setups.view.overview.pnl-chart.selected-combined': 'أنماط تداول مختارة',
  'setups.view.overview.pnl-chart.hidden':
    'يُخفى منحنى الربح والخسارة لأنماط التداول عند تفعيل وضع الخصوصية.',
  'setups.view.overview.pnl-chart.trade': 'الصفقة',
  'setups.view.overview.pnl-chart.start': 'البداية',
  'setups.view.ranking.privacy': 'قيم الأداء مخفية أثناء تفعيل وضع الخصوصية.',
  'setups.view.ranking.empty': 'لا توجد بيانات لأداء أنماط التداول بعد.',
  'setups.view.ranking.empty-submessage':
    'سجّل صفقات مرتبطة بأنماط تداول لبدء ترتيب الأداء.',
  'setups.view.metric.trade-count': 'عدد الصفقات',
  'setups.view.metric.share-of-trades': 'حصة الصفقات',
  'setups.view.metric.share-of-trades-value': '{share} من الصفقات',
  'setups.view.overview.outcome.largest': 'الأكبر',
  'setups.view.overview.outcome.count': '{statuses}: {count}',
  'setups.view.overview.outcome.metric': '{metric} · {statuses}',
  'setups.view.overview.outcome.share': '{share} من الصفقات المحتسبة',
  'setups.view.overview.outcome.empty':
    'لا توجد صفقات بهذه الإعدادات تطابق مرشح الحالة',
  'setups.view.overview.outcome.empty-submessage':
    'امسح مرشح الحالة لرؤية كل صفقة.',
  'setups.view.overview.outcome.privacy-submessage':
    'أوقف وضع الخصوصية لتصفية الرسم البياني حسب الحالة.',
  'setups.view.metric.times-seen': 'مرات الظهور',
  'setups.view.times-seen.taken': 'المنفذة',
  'setups.view.times-seen.missed': 'الفائتة',
  'setups.view.times-seen.seen-count': 'ظهر {count} مرة',
  'setups.view.times-seen.missed-count': '{count} فائتة',
  'setups.view.times-seen.breakdown': '{taken} منفذة · {missed} فائتة',
  'setups.view.times-seen.most-skipped': 'الأكثر تخطيًا',
  'setups.view.times-seen.not-taken': '{missed} من {seen} لم تُنفذ',
  'setups.view.times-seen.none-missed': 'لم تُسجل صفقات فائتة',
  'setups.view.times-seen.empty':
    'لا توجد صفقات أو صفقات فائتة بأنماط التداول هذه',
  'setups.view.metric.trades': 'صفقات',
  'setups.view.trade-count.one': 'عدد الصفقات: {count}',
  'setups.view.trade-count.few': 'عدد الصفقات: {count}',
  'setups.view.trade-count.many': 'عدد الصفقات: {count}',
  'setups.view.trade-count.other': 'عدد الصفقات: {count}',
  'setups.view.metric.net-pnl': 'إجمالي الربح والخسارة',
  'setups.view.metric.total-pnl': 'إجمالي الربح والخسارة',
  'setups.view.metric.win-rate': 'نسبة الصفقات الرابحة',
  'setups.view.metric.profit-factor': 'معامل الربحية',
  'setups.view.metric.last-traded': 'آخر تداول',
  'setups.view.metric.not-in-range': 'لا صفقات في هذا النطاق',
  'setups.view.metric.expected-value': 'القيمة المتوقعة',
  'setups.view.status.active': 'نشط',
  'setups.view.status.testing': 'قيد الاختبار',
  'setups.view.status.archived': 'مؤرشف',
  'setups.view.empty.no-setups':
    'لا توجد أنماط تداول بعد. أنشئ أول نمط تداول لتبدأ في تتبع استراتيجياتك.',
  'setups.view.empty.no-setups-submessage':
    'تجمع أنماط التداول ملاحظات خطتك وقواعدك وصفقاتك وأداءك في مكان واحد.',
  'setups.view.detail.back': 'العودة',
  'setups.view.detail.action.edit': 'تعديل نمط التداول',
  'setups.view.detail.action.view-trades': 'عرض في سجل الصفقات',
  'setups.view.detail.playbook': 'دليل الاستراتيجية',
  'setups.view.detail.no-playbook-note':
    'اربط ملاحظة دليل استراتيجية لمعاينتها هنا.',
  'setups.view.detail.link-playbook-note': 'ربط ملاحظة',
  'setups.view.detail.change-playbook-note': 'تغيير الملاحظة',
  'setups.view.detail.playbook-note-modal.empty': 'لم يُعثر على ملاحظات مطابقة.',
  'setups.view.detail.empty-playbook-note':
    'ملاحظة دليل الاستراتيجية المرتبطة فارغة.',
  'setups.view.detail.rules': 'القواعد',
  'setups.view.detail.rules.edit': 'تعديل القواعد',
  'setups.view.detail.rules.add': 'إضافة قاعدة',
  'setups.view.detail.rules.empty-title': 'إنشاء دليل قواعد نمط التداول',
  'setups.view.detail.rules.use-template': 'استخدم القالب',
  'setups.view.detail.rules.applying-template': 'جارٍ تطبيق القالب...',
  'setups.view.detail.rules.add-custom': 'قاعدة مخصصة',
  'setups.view.detail.rules.template-error':
    'تعذّر تطبيق قالب دليل الاستراتيجية.',
  'setups.view.detail.rules.template.best-conditions': 'أفضل الظروف',
  'setups.view.detail.rules.template.entry-criteria': 'معايير الدخول',
  'setups.view.detail.rules.template.invalidation': 'الإبطال',
  'setups.view.detail.rules.template.risk-management': 'المخاطر / الإدارة',
  'setups.view.detail.rules.template.avoid-when': 'حالات التجنب',
  'setups.view.detail.rules.template.common-mistakes': 'الأخطاء الشائعة',
  'setups.view.detail.rules.template.rule.best-conditions':
    'سياق السوق يدعم نمط التداول هذا',
  'setups.view.detail.rules.template.rule.entry-criteria':
    'محفّز الدخول محدد بوضوح',
  'setups.view.detail.rules.template.rule.invalidation':
    'شرط الإبطال واضح قبل الدخول',
  'setups.view.detail.rules.template.rule.risk-management':
    'المخاطر مقبولة والهدف محدد',
  'setups.view.detail.rules.template.rule.avoid-when': 'لا توجد شروط تجنب',
  'setups.view.detail.rules.template.rule.common-mistakes':
    'تجنّب أخطاء التنفيذ المعروفة',
  'setups.view.detail.rules.field.label': 'القاعدة',
  'setups.view.detail.rules.field.description': 'تفاصيل',
  'setups.view.detail.rules.field.group': 'المجموعة',
  'setups.view.detail.rules.move-up': 'نقل القاعدة لأعلى',
  'setups.view.detail.rules.move-down': 'نقل القاعدة لأسفل',
  'setups.view.detail.rules.delete': 'حذف القاعدة',
  'setups.view.detail.rules.save-error': 'تعذّر حفظ قواعد نمط التداول.',
  'setups.view.detail.rules.validation-label':
    'أضف اسم قاعدة أو احذف القاعدة الفارغة قبل الحفظ.',
  'setups.view.detail.rules.groups': 'المجموعات',
  'setups.view.detail.rules.add-group': 'إضافة مجموعة',
  'setups.view.detail.rules.new-group': 'مجموعة جديدة',
  'setups.view.detail.rules.validation-group':
    'أضف اسمًا للمجموعة أو أزل المجموعة الفارغة قبل الحفظ.',
  'setups.view.detail.rules.summary': '{count} قواعد · {groups} مجموعات',
  'setups.view.detail.rule.category.context': 'السياق',
  'setups.view.detail.rule.category.entry': 'الدخول',
  'setups.view.detail.rule.category.exit': 'الخروج',
  'setups.view.detail.rule.category.risk': 'المخاطر',
  'setups.view.detail.rule.category.management': 'الإدارة',
  'setups.view.detail.rule.category.invalidation': 'الإبطال',
  'setups.view.detail.rule.category.psychology': 'الحالة النفسية',
  'setups.view.detail.rule.required': 'مطلوب',
  'setups.view.detail.no-linked-notes': 'لا توجد ملاحظات مرتبطة حتى الآن.',
  'setups.view.detail.performance.cumulative-pnl': 'الربح والخسارة التراكميان',
  'setups.view.detail.performance.cumulative-r': 'مجموع مضاعفات R التراكمي',
  'setups.view.detail.performance.drawdown': 'التراجع',
  'setups.view.detail.performance.empty': 'لا توجد صفقات مرتبطة حتى الآن.',
  'setups.view.detail.performance.empty-submessage':
    'ستظهر هنا الصفقات التي تستخدم نمط التداول هذا بعد بدء تسجيلها.',
  'setups.view.detail.analysis.performance': 'الأداء',
  'setups.view.detail.analysis.execution-gap': 'فجوة التنفيذ',
  'setups.view.detail.analysis.tabs-aria': 'تبويبات أداء نمط التداول',
  'setups.view.detail.brief.linked-notes-add': 'تعديل الملاحظات المرتبطة',
  'setups.view.detail.execution-gap.live-pnl': 'الربح والخسارة الفعليان',
  'setups.view.detail.execution-gap.live-r': 'R الفعلي',
  'setups.view.detail.execution-gap.missed-edge': 'الأفضلية الفائتة',
  'setups.view.detail.execution-gap.live-plus-missed': 'الفعلية + الفائتة',
  'setups.view.detail.execution-gap.backtest': 'اختبار تاريخي',
  'setups.view.detail.execution-gap.capture-rate':
    'نسبة الاستفادة من الحركة السعرية',
  'setups.view.detail.execution-gap.capture-rate-tooltip':
    'ربح وخسارة الصفقات الحية ÷ (ربح وخسارة الصفقات الحية + ربح وخسارة الصفقات الفائتة). يوضح نسبة الفرص المتاحة التي استثمرتها.',
  'setups.view.detail.execution-gap.average-r-delta': 'متوسط الفرق في R',
  'setups.view.detail.execution-gap.live-execution': 'تنفيذ تداول فعلي',
  'setups.view.detail.execution-gap.backtest-benchmark':
    'مرجع الاختبار التاريخي',
  'setups.view.detail.execution-gap.hidden':
    'فجوة التنفيذ مخفية في وضع الخصوصية.',
  'setups.view.detail.execution-gap.empty':
    'سجّل صفقات فائتة أو صفقات اختبار تاريخي لنمط التداول هذا لتحليل فجوات التنفيذ.',
  'setups.view.detail.brief.health': 'صحة نمط التداول',
  'setups.view.detail.brief.profile': 'بيانات نمط التداول',
  'setups.view.detail.brief.linked-notes': 'ملاحظات مرتبطة ({count})',
  'setups.view.detail.brief.screenshots': 'لقطات الشاشة ({count})',
  'setups.view.detail.brief.view-all': 'عرض الكل',
  'setups.view.detail.brief.no-screenshots':
    'لا توجد لقطات شاشة مرتبطة حتى الآن.',
  'setups.view.detail.brief.screenshot-alt': 'لقطة شاشة نمط تداول {index}',
  'setups.view.detail.brief.screenshot-open': 'فتح لقطة الشاشة {index}',
  'setups.view.detail.brief.status.complete': 'اكتمل',
  'setups.view.detail.brief.status.missing': 'مفقود',
  'setups.view.detail.brief.health.playbook': 'دليل الاستراتيجية',
  'setups.view.detail.brief.health.rules': 'القواعد',
  'setups.view.detail.brief.health.notes': 'ملاحظات',
  'setups.view.detail.brief.health.screenshots': 'لقطات الشاشة',
  'setups.view.detail.brief.health.trades': 'الصفقات',
  'setups.view.detail.brief.count.rules.one': '{count} قاعدة',
  'setups.view.detail.brief.count.rules.few': '{count} قواعد',
  'setups.view.detail.brief.count.rules.many': '{count} قاعدة',
  'setups.view.detail.brief.count.rules.other': '{count} قاعدة',
  'setups.view.detail.brief.count.notes.one': '{count} ملاحظة',
  'setups.view.detail.brief.count.notes.few': '{count} ملاحظات',
  'setups.view.detail.brief.count.notes.many': '{count} ملاحظة',
  'setups.view.detail.brief.count.notes.other': '{count} ملاحظة',
  'setups.view.detail.brief.count.images.one': '{count} صورة',
  'setups.view.detail.brief.count.images.few': '{count} صور',
  'setups.view.detail.brief.count.images.many': '{count} صورة',
  'setups.view.detail.brief.count.images.other': '{count} صورة',
  'setups.view.detail.brief.more': '+{count} أكثر',
  'setups.view.detail.brief.profile.direction': 'الاتجاه',
  'setups.view.detail.brief.profile.sessions': 'الجلسات',
  'setups.view.detail.brief.profile.timeframes': 'الفترات الزمنية',
  'setups.view.detail.brief.profile.tickers': 'رموز التداول',
  'setups.view.detail.brief.direction.long': 'شراء',
  'setups.view.detail.brief.direction.short': 'بيع',
  'setups.view.detail.brief.direction.both': 'كلاهما',
  'setups.view.detail.attention.title': 'يحتاج إلى اهتمام',
  'setups.view.detail.attention.count.one': '{count} عناصر',
  'setups.view.detail.attention.count.few': '{count} عناصر',
  'setups.view.detail.attention.count.many': '{count} عناصر',
  'setups.view.detail.attention.count.other': '{count} عناصر',
  'setups.view.detail.attention.empty': 'لم تُكتشف مشكلات في نمط التداول.',
  'setups.view.detail.attention.show-more': '+{count} أكثر',
  'setups.view.detail.attention.show-less': 'عرض أقل',
  'setups.view.detail.attention.no-playbook-title': 'ربط ملاحظة دليل استراتيجية',
  'setups.view.detail.attention.no-playbook-detail':
    'اربط ملاحظة مصدر واحدة لتوفير السياق والأمثلة.',
  'setups.view.detail.attention.no-rules-title': 'إنشاء دليل قواعد التنفيذ',
  'setups.view.detail.attention.no-rules-detail':
    'أضف معايير للدخول والإبطال والمخاطر والأخطاء.',
  'setups.view.detail.attention.no-trades-title': 'لا توجد صفقات فعلية بعد',
  'setups.view.detail.attention.no-trades-detail':
    'لا يوجد سجل صفقات فعلية مرتبطة بعد.',
  'setups.view.detail.attention.no-screenshots-title': 'حفظ لقطات شاشة توضيحية',
  'setups.view.detail.attention.no-screenshots-detail':
    'أرفق لقطات شاشة بالصفقات لتكون أمثلة عند المراجعة.',
  'setups.view.detail.attention.stale-title': 'راجع مدى ملاءمته حاليًا',
  'setups.view.detail.attention.stale-detail':
    'لم تتداول وفق نمط التداول هذا منذ {count} أيام.',
  'setups.view.detail.attention.profit-factor-title': 'الأداء يحتاج إلى مراجعة',
  'setups.view.detail.attention.profit-factor-detail':
    'معامل الربحية أقل من 1.0 عبر الصفقات المرتبطة.',
  'setups.view.detail.attention.expectancy-title':
    'القيمة المتوقعة للصفقة سلبية',
  'setups.view.detail.attention.expectancy-detail':
    'متوسط نتيجة الصفقات المرتبطة دون نقطة التعادل.',
  'setups.view.completeness.incomplete-playbook': 'دليل استراتيجية غير مكتمل',
  'setups.view.completeness.no-rules': 'لا توجد قواعد',
  'setups.view.completeness.no-linked-notes': 'لا توجد ملاحظات مرتبطة',
  'setups.view.date.never': 'أبدًا',
  'setups.view.metric.expectancy-r': 'القيمة المتوقعة (R)',
  'setups.view.card.open-named': 'افتح {name}',
  'setups.view.card.sparkline-aria': 'مخطط مصغر لأداء نمط التداول',
  'setups.view.card.status.active': 'مستقر',
  'setups.view.card.status.monitor': 'تحت المراقبة',
  'setups.view.card.status.review': 'مراجعة',
  'setups.view.tags': 'الوسوم',
  'setups.view.date.today': 'اليوم',
  'setups.view.date.yesterday': 'أمس',
  'setups.view.date.days-ago': 'منذ {count} أيام',
  'trade-import.restore.complete':
    'استُعيدت {written} من الصفقات المستوردة؛ وتعذّرت استعادة {failed}.',
  'trade-import.restore.broker-label': 'استعادة من الخادم',
  'trade-sync.source.metatrader': 'MetaTrader',
  'trade-sync.providers.title': 'مزامنة الصفقات',
  'trade-sync.source.trade-import': 'استيراد الصفقات',
  'trade-sync.source.tradovate': 'Tradovate',
  'trade-sync.source.metatrader.description':
    'مزامنة الصفقات من تقارير MetaTrader التي رُفعت عبر اتصال FTP الخاص بك.',
  'trade-sync.source.trade-import.description':
    'استعد ملفات استيراد الوسطاء بين المخازن، واسترجع ملاحظات الصفقات المحلية المفقودة.',
  'trade-sync.source.tradovate.description':
    'زامن صفقات Tradovate في السحابة ثم اعرضها في هذا المخزن.',
  'trade-sync.tradovate.status-failed': 'تعذّر تحميل حالة Tradovate.',
  'trade-sync.tradovate.last-sync': 'آخر مزامنة',
  'trade-sync.tradovate.last-projection': 'آخر إسقاط',
  'trade-sync.tradovate.pending-projections': '{count} عملية إسقاط معلّقة',
  'trade-sync.tradovate.pending-acks': '{count} إقرار محلي معلّق',
  'trade-sync.source.rithmic': 'Rithmic',
  'trade-sync.sync-stopped.title': 'توقفت المزامنة',
  'trade-sync.sync-stopped.reconnect': 'إعادة الاتصال',
  'trade-sync.sync-stopped.until-reconnect':
    'لن تتم مزامنة الصفقات الجديدة من {connection} حتى تعيد الاتصال.',
  'trade-sync.sync-stopped.not-listed':
    'لم يعد هذا الحساب يظهر لدى {broker}. إذا كنت لا تزال تستخدمه، فأعد الاتصال.',
  'trade-sync.sync-stopped.tradovate.renewal-exhausted':
    'توقفت Tradovate عن السماح لـ Journalit بتجديد تسجيل الدخول.',
  'trade-sync.sync-stopped.tradovate.signed-out':
    'سجّلت Tradovate خروج Journalit من حسابك.',
  'trade-sync.sync-stopped.ctrader.approve-again':
    'يحتاج cTrader إلى موافقتك مجددًا على وصول Journalit.',
  'trade-sync.sync-stopped.rithmic.agreements':
    'يحتاج Rithmic إلى قبولك لاتفاقياته. سجّل الدخول إلى R|Trader مرة واحدة واقبلها.',
  'trade-sync.sync-stopped.rithmic.invalid-credentials':
    'رفض Rithmic اسم المستخدم أو كلمة المرور المحفوظة.',
  'trade-sync.sync-stopped.rithmic.log-in-again':
    'يحتاج Rithmic إلى تسجيل دخولك مجددًا.',
  'trade-sync.source.rithmic.description':
    'زامن صفقات Rithmic في السحابة ثم اعرضها في هذا المخزن.',
  'trade-sync.rithmic.plugin-sync-description':
    'اربط Rithmic على Journalit.co، ثم زامن الصفقات هنا لإضافة أحدث نشاط Rithmic إلى هذا المخزن.',
  'trade-sync.rithmic.status-failed': 'تعذّر تحميل حالة Rithmic.',
  'trade-sync.rithmic.status.connecting': 'جارٍ الاتصال',
  'trade-sync.rithmic.status.paused': 'متوقف مؤقتًا',
  'trade-sync.rithmic.status.waiting-for-accounts': 'بانتظار الحسابات',
  'trade-sync.rithmic.status.reauthorization-required':
    'يلزم إعادة التفويض على Journalit.co',
  'trade-sync.rithmic.status.error': 'خطأ في الاتصال',
  'trade-sync.rithmic.no-connections':
    'اربط حساب Rithmic على Journalit.co لمزامنته هنا.',
  'trade-sync.rithmic.connect': 'الاتصال',
  'trade-sync.rithmic.manage': 'الإدارة على Journalit.co',
  'trade-sync.rithmic.system': 'نظام Rithmic',
  'trade-sync.rithmic.accounts': 'الحسابات',
  'trade-sync.rithmic.last-sync': 'آخر مزامنة',
  'trade-sync.rithmic.last-provider-event': 'آخر حدث من المزوّد',
  'trade-sync.rithmic.last-durable-fill': 'آخر تنفيذ محفوظ بشكل دائم',
  'trade-sync.rithmic.last-reconciliation': 'آخر مطابقة',
  'trade-sync.rithmic.never': 'أبدًا',
  'trade-sync.rithmic.job.running': 'المزامنة قيد التنفيذ…',
  'trade-sync.rithmic.job.last': 'آخر مهمة: {status}',
  'trade-sync.job.status.queued': 'في قائمة الانتظار',
  'trade-sync.job.status.running': 'قيد التشغيل',
  'trade-sync.job.status.succeeded': 'نجح',
  'trade-sync.job.status.partial': 'جزئي',
  'trade-sync.job.status.failed': 'فشل',
  'trade-sync.job.status.cancelled': 'تم الإلغاء',
  'trade-sync.job.status.unknown': 'غير معروف',
  'trade-sync.rithmic.sync-to-vault': 'مزامنة',
  'trade-sync.rithmic.reconcile-to-vault': 'مطابقة',
  'trade-sync.rithmic.syncing': 'جارٍ المزامنة…',
  'trade-sync.rithmic.mapping-required':
    'اختر حسابًا محليًا في المخزن لكل حساب Rithmic قيد المزامنة.',
  'trade-sync.rithmic.sync-complete-connection': 'اكتملت مزامنة {connection}.',
  'trade-sync.rithmic.sync-partial-connection':
    'اكتملت مزامنة {connection} مع وجود مشكلات.',
  'trade-sync.rithmic.sync-all': 'مزامنة الكل',
  'trade-sync.rithmic.sync-all-complete':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Rithmic.',
  'trade-sync.rithmic.sync-all-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Rithmic. راجع الاتصالات التي بها مشكلات.',
  'trade-sync.rithmic.sync-all-provider-partial':
    'تمت مزامنة {succeeded} من أصل {total} من اتصالات Rithmic · اكتملت المزامنة جزئيًا',
  'trade-sync.rithmic.error.stream-attention':
    'يحتاج اتصال Rithmic الدائم إلى انتباه. حدّث حالته، ثم أعد المطابقة.',
  'trade-sync.rithmic.error.session-conflict':
    'تسجيل الدخول هذا إلى Rithmic مستخدم بالفعل من اتصال Journalit آخر أو من جلسة منصة أخرى. حدّث الحالة وأعد المحاولة بعد انتهاء تلك الجلسة.',
  'trade-sync.rithmic.error.auto-retry': 'Journalit يعيد المحاولة تلقائيا.',
  'trade-sync.rithmic.error.invalid-credentials':
    'رفض Rithmic بيانات الاعتماد المخزنة. حدّثها على Journalit.co وحاول مجددًا.',
  'trade-sync.rithmic.error.agreements-required':
    'يتطلب Rithmic توقيع اتفاقيات بيانات السوق في R|Trader. وقّعها ثم حاول مجددًا.',
  'trade-sync.rithmic.error.disabled':
    'مزامنة Rithmic معطّلة لهذا الاتصال. أدِرها على Journalit.co.',
  'trade-sync.rithmic.error.sync-failed':
    'فشلت مزامنة Rithmic. راجع الاتصال على Journalit.co وحاول مجددًا.',
  'trade-sync.rithmic.error.history-no-data':
    'لم يُرجع Rithmic أي صفقات سابقة لهذا الاتصال، لذلك لم يُستورد أي شيء أقدم. سيطلبها Journalit مجددًا في المزامنة التالية.',
  'trade-sync.broker.mapping-unsaved-hint': 'يتم حفظ التعيين عند المزامنة.',
  'trade-sync.broker.sync-all-blocked.unsaved-changes':
    'توجد تغييرات غير محفوظة على الحساب. زامِن ذلك الاتصال لحفظها.',
  'trade-sync.broker.sync-all-blocked.mapping-required':
    'اختر أولًا حساب Journalit لكل حساب تريد مزامنته.',
  'trade-sync.broker.sync-all-blocked.running-job':
    'هناك مزامنة قيد التشغيل بالفعل.',
  'trade-sync.broker.sync-all-blocked.not-ready': 'لا يوجد اتصال جاهز للمزامنة.',
  'trade-sync.rithmic.connect-another': 'اربط حسابا Rithmic آخر',
  'trade-sync.rithmic.error.sync-failed-detail':
    'فشلت مزامنة Rithmic: {message}',
  'trade-sync.tradovate.never': 'أبدًا',
  'trade-sync.import.card.inventory-summary': '{accounts} حساب · {trades} صفقة',
  'trade-sync.import.action.check': 'تحقّق',
  'trade-sync.import.more-actions': 'إجراءات إضافية',
  'trade-sync.import.action.open-import': 'افتح استيراد الصفقات',
  'trade-sync.import.action.create-local-account': 'إنشاء حساب',
  'trade-sync.import.action.restore-account': 'الاستعادة',
  'trade-sync.import.action.restoring': 'جارٍ الاستعادة…',
  'trade-sync.import.pending-acks': '{count} إجراءات التأكيد المعلقة',
  'trade-sync.import.empty-accounts':
    'لم يُعثر بعد على حسابات استيراد الصفقات المنسوخة احتياطيًا.',
  'trade-sync.import.account.restorable-count': '{count} قابلة للاستعادة',
  'trade-sync.import.account.synced-count': '{count} متزامن',
  'trade-sync.import.account.missing-count': '{count} مفقودة',
  'trade-sync.import.account.issue-count': 'المشكلات: {count}',
  'notice.error.canonical-trade-type-change':
    'لا يمكن تغيير الصفقات المتزامنة من الوسيط إلى نوع صفقة آخر.',
  'trade-sync.import.account.conflict-repair':
    'عُثر على ملاحظات مكررة تحمل canonicalTradeId نفسه. احتفظ بملاحظة واحدة، ثم احذف canonicalTradeId من الملاحظة المكررة أو احذف الملاحظة نفسها. لا تؤدي إعادة تسمية الملف إلى إصلاح التعارض.',
  'trade-sync.import.account.local-account': 'حساب Journalit',
  'trade-sync.import.notice.restored': 'استُعيدت {count} من الصفقات المستوردة.',
  'trade-sync.import.notice.sync-cloud-failed': 'تعذّر بدء المزامنة السحابية.',
  'trade-sync.import.notice.load-failed':
    'لم أتمكن من تحميل حالة مزامنة استيراد الصفقات.',
  'trade-sync.import.notice.mapping-failed':
    'تعذّر حفظ ربط حساب استيراد الصفقات.',
  'trade-sync.import.notice.create-account-failed':
    'لم أتمكن من إنشاء حساب محلي.',
  'trade-sync.import.notice.restore-failed':
    'تعذّرت استعادة حساب استيراد الصفقات.',
  'trade-sync.rate-limit.action.mapping': 'تعيين الحسابات',
  'trade-sync.import.notice.rate-limited':
    '{action}: طلبات كثيرة جدًا. حاول مرة أخرى بعد {seconds} ثانية.',
  'command.open-session-mode': 'افتح وضع الجلسة',
  'view.session-mode': 'وضع الجلسة',
  'session-mode.loading': 'جارٍ تحميل وضع الجلسة',
  'session-mode.section.timeline': 'الجدول الزمني',
  'session-mode.title.preparation': 'تحضير الجلسة',
  'session-mode.title.live': 'الجلسة المباشرة',
  'session-mode.title.break': 'استراحة الجلسة',
  'session-mode.title.ended': 'انتهت الجلسة',
  'session-mode.prep.resources': 'الموارد',
  'session-mode.action.open-drc-for-date': 'فتح DRC لتاريخ {date}',
  'session-mode.ended.helper': 'سجّل صفقاتك أو راجع يومك.',
  'session-mode.ended.action.import-trades': 'استيراد الصفقات',
  'session-mode.ended.action.add-trade-manually': 'أضف الصفقة يدويا',
  'session-mode.ended.action.open-drc': 'افتح DRC',
  'session-mode.unplanned.name': 'جلسة غير مخطط لها',
  'session-mode.unplanned.start': 'ابدأ جلسة غير مخطط لها',
  'session-mode.unplanned.stop': 'إيقاف الجلسة',
  'session-mode.unplanned.badge': 'غير مخطط له',
  'session-mode.unplanned.status.live': 'بدأ {time} · {elapsed} مضى',
  'session-mode.unplanned.ended.summary':
    'جلسة غير مخطط لها · {start}–{end} · {duration}',
  'session-mode.unplanned.modal.title': 'ابدأ جلسة غير مخطط لها',
  'session-mode.unplanned.modal.description':
    'أنت خارج نوافذ الجلسة المخطط لها. سيتم تصنيف هذه الجلسة كغير مخطط لها في مراجعتك اليومية. اكتب سبب تداولك الآن.',
  'session-mode.unplanned.modal.reason-label': 'السبب',
  'session-mode.unplanned.modal.reason-placeholder':
    'مثلا، لجنة السوق المفتوحة الفيدرالية في الساعة 14:00، فاتت جلسة الصباح',
  'session-mode.unplanned.modal.reason-required': 'أدخل سببا قبل أن تبدأ.',
  'session-mode.unplanned.notice.started': 'بدأت جلسة غير مخططة.',
  'session-mode.unplanned.notice.stopped': 'توقفت الجلسة غير المخططة.',
  'session-mode.unplanned.notice.blocked-live': 'توجد جلسة مباشرة بالفعل.',
  'session-mode.unplanned.notice.none-running':
    'لا توجد جلسة غير مخطط لها قيد التشغيل.',
  'session-mode.unplanned.notice.failed': 'تعذّر تحديث الجلسة غير المخطط لها.',
  'session-mode.ended.stat.trades': 'الصفقات',
  'session-mode.ended.stat.notes': 'ملاحظات',
  'session-mode.ended.stat.gate-checks': 'فحوصات البوابات',
  'session-mode.waiting.next-session': 'الجلسة القادمة',
  'session-mode.waiting.starts-at': 'يبدأ {session} عند {time}',
  'session-mode.waiting.preparation-opens-in': 'تبدأ التحضيرات في {remaining}',
  'session-mode.waiting.open-drc': 'افتح DRC',
  'session-mode.break.reset-before': 'أعد ضبطه قبل {session}',
  'session-mode.break.reset': 'إعادة الضبط قبل الجلسة القادمة',
  'session-mode.break.next-session-meta':
    'تبدأ الجلسة القادمة الساعة {time} · متبقٍ {remaining}',
  'session-mode.break.description':
    'ابتعد قليلًا، واشرب الماء، وصفِّ ذهنك قبل الجلسة التالية.',
  'session-mode.break.open-drc': 'افتح DRC',
  'session-mode.countdown.starts-in': 'تبدأ بعد',
  'session-mode.countdown.starts-at': 'يبدأ {session} عند {time}',
  'session-mode.countdown.hours': 'ساعات',
  'session-mode.countdown.minutes': 'دقيقة',
  'session-mode.countdown.seconds': 'ثانية',
  'session-mode.phase.preparation': 'التحضير',
  'session-mode.phase.live': 'مباشر',
  'session-mode.phase.waiting': 'بانتظار الجلسة',
  'session-mode.phase.break': 'استراحة',
  'session-mode.phase.ended': 'انتهى',
  'session-mode.phase.unconfigured': 'جدول الجلسات غير مهيأ',
  'session-mode.status.preparation':
    '{session} يبدأ من {time}. لديك {remaining} للتحضير.',
  'session-mode.status.preparation-generic':
    'استعد لجلسة التداول المباشرة القادمة.',
  'session-mode.status.waiting':
    '{session} يبدأ عند {time}. التحضير يبدأ في {remaining}.',
  'session-mode.status.waiting-generic':
    'جلستك التالية مقررة، لكن التحضير لم يبدأ بعد.',
  'session-mode.status.live': 'تبقّى {remaining} على انتهاء هذه الجلسة.',
  'session-mode.status.live-generic': 'جلسة التداول الخاصة بك مباشرة الآن.',
  'session-mode.status.break':
    'تبدأ {session} الساعة {time}. أنت في استراحة لمدة {remaining}.',
  'session-mode.status.break-generic': 'أنت بين جلسات التداول.',
  'session-mode.status.ended':
    'انتهت جلسات التداول التي أعددتها في الوقت الحالي.',
  'session-mode.status.unconfigured':
    'اضبط أوقات الجلسات لإتاحة مراحل التحضير والتداول المباشر والاستراحة والانتهاء. يبقى المخطط الزمني متاحًا لمراجعة DRC اليوم.',
  'session-mode.unconfigured.title': 'إعداد وضع الجلسة',
  'session-mode.unconfigured.description': 'أضف أوقات جلساتك للبدء.',
  'session-mode.unconfigured.step.window.title': 'إضافة نافذة جلسة',
  'session-mode.unconfigured.step.prep.title': 'راجع توقيت التحضير',
  'session-mode.unconfigured.step.gate.title': 'استخدام بوابة التداول المبدئية',
  'session-mode.unconfigured.step.log.title':
    'سجّل الملاحظات أثناء الجلسات المباشرة',
  'session-mode.unconfigured.action': 'إعداد وضع الجلسة',
  'session-mode.guide.why.title': 'تداول وفق خطتك لا وفق مزاجك',
  'session-mode.guide.why.description':
    'يساعدك وضع الجلسة على الاستعداد قبل كل جلسة، والالتزام بقواعدك عبر بوابة التداول أثناء الجلسة، والاحتفاظ بسجل موقّت لتراجع يومك. لا يستغرق إعداده سوى دقيقتين.',
  'session-mode.guide.configure.title': 'جهزه الآن',
  'session-mode.guide.configure.description':
    'أضف أوقات جلساتك وأنشئ بوابة التداول الأولى. ستقودك جولة قصيرة عبر الإعدادات.',
  'session-mode.guide.preparation.countdown.title': 'موعد جلستك يقترب',
  'session-mode.guide.preparation.countdown.description':
    'هذه مرحلة التحضير. يوضح العد التنازلي موعد بدء الجلسة المباشرة، وتنتقل الصفحة تلقائيًا إلى الوضع المباشر.',
  'session-mode.guide.preparation.goals.title': 'حدد أهداف اليوم',
  'session-mode.guide.preparation.goals.description':
    'اكتب معايير الجلسة الجيدة قبل افتتاح السوق، كي تحاسب نفسك وفقها.',
  'session-mode.guide.preparation.checklist.title': 'نفّذ قائمة التحقق',
  'session-mode.guide.preparation.checklist.description':
    'ضع علامة على روتينك قبل الجلسة هنا. كل ما تراجعه محفوظ في ملاحظة المراجعة اليوم.',
  'session-mode.guide.preparation.next.title': 'عندما تبدأ البث المباشر',
  'session-mode.guide.preparation.next.description':
    'ستظهر بوابة التداول وسجل الجلسة هنا. سنعرّفك بهما عند استخدامهما للمرة الأولى.',
  'session-mode.guide.live.trade-gate.title': 'شغّل بوابة التداول قبل كل صفقة',
  'session-mode.guide.live.trade-gate.description':
    'اضغط «ابدأ» وأجب عن الأسئلة المبنية على معاييرك. تنتهي البوابة بإشارة خضراء أو الانتظار أو عدم التداول، حتى لا تدخل إلا الصفقات التي يسمح بها نظامك.',
  'session-mode.guide.live.session-log.title': 'سجل ما تراه وتشعر به',
  'session-mode.guide.live.session-log.description':
    'دوّن أنماط التداول والمشاعر والقرارات عند حدوثها. تحمل كل ملاحظة طابعًا زمنيًا لتتمكن لاحقًا من مراجعة ما جرى بالتفصيل.',
  'session-mode.guide.live.settings.title': 'ضبطها في أي وقت',
  'session-mode.guide.live.settings.description':
    'يفتح «تعديل» إعدادات وضع الجلسة: أوقات الجلسات، وتخطيط المراحل، ومسارات بوابة التداول، ووسوم السجل.',
  'settings.session-mode.guide.setting-name': 'الجولة',
  'settings.session-mode.guide.setting-desc':
    'جولة قصيرة في هذه الإعدادات، من أوقات الجلسات إلى بوابة التداول الأولى.',
  'settings.session-mode.guide.replay': 'عرض الدليل',
  'settings.session-mode.guide.intro.title': 'إعداد وضع الجلسة',
  'settings.session-mode.guide.intro.description':
    'اضبط أربعة أشياء: مواعيد جلساتك، وما تعرضه كل مرحلة، وبوابة التداول، ووسوم سجل الجلسة.',
  'settings.session-mode.guide.lead-time.title': 'مدة التحضير',
  'settings.session-mode.guide.lead-time.description':
    'عدد الدقائق قبل الجلسة التي تبدأ فيها مرحلة التحضير.',
  'settings.session-mode.guide.windows.title': 'إضافة نوافذ جلساتك',
  'settings.session-mode.guide.windows.description':
    'نافذة واحدة لكل جلسة تتداول فيها، مع اسم ووقت بدء وانتهاء. يستخدم وضع الجلسة هذه النوافذ لمعرفة متى تستعد ومتى تكون جلستك مباشرة.',
  'settings.session-mode.guide.layout.title': 'اختر ما تعرضه كل مرحلة',
  'settings.session-mode.guide.layout.description':
    'فعّل الوحدات أو عطّلها لكل مرحلة: الموارد والأهداف وقائمة التحقق أثناء التحضير، وبوابة التداول والخط الزمني للجلسة أثناء البث المباشر.',
  'settings.session-mode.guide.trade-gate.title':
    'أنشئ بوابة التداول الخاصة بك',
  'settings.session-mode.guide.trade-gate.description':
    'ينشئ زر «إضافة» في المرة الأولى سير عمل ابتدائيًا من أسئلة شائعة، ثم ينشئ سير عمل فارغًا بعد ذلك؛ وتضم المكتبة أسئلة جاهزة. يوجّه كل سؤال إلى السؤال التالي أو إلى إحدى النتائج: ضوء أخضر، أو انتظار، أو عدم التداول.',
  'settings.session-mode.guide.editor.title': 'الأسئلة والنتائج',
  'settings.session-mode.guide.editor.description':
    'وسّع سير العمل لإضافة أسئلة وحدد الوجهة التي تقود إليها كل إجابة. يشغّله زر التشغيل تمامًا كما سيظهر لك أثناء الجلسة.',
  'settings.session-mode.guide.tags.title': 'وسوم سجل جلستك',
  'settings.session-mode.guide.tags.description':
    'أضف وسومًا إلى ملاحظاتك أثناء تسجيلها، مثل المشاعر أو نمط التداول، لتتمكن من تصفيتها عند المراجعة.',
  'settings.session-mode.guide.finish.title': 'اكتمل الإعداد',
  'settings.session-mode.guide.finish.description':
    'افتح وضع الجلسة من الشريط أو الصفحة الرئيسية. أضف أداة سجل الجلسة إلى تخطيط DRC لعرض ملاحظاتك في كل مراجعة.',
  'session-mode.layout.empty.title': 'لم يتم تفعيل أي شيء لهذه المرحلة',
  'session-mode.layout.empty.description':
    'أعد تفعيل الوحدات لتكوين هذه المرحلة من وضع الجلسة.',
  'session-mode.duration.minutes': '{minutes}د',
  'session-mode.duration.hours': '{hours}س',
  'session-mode.duration.hours-minutes': '{hours}س {minutes}د',
  'settings.session-mode.title': 'وضع الجلسة',
  'settings.session-mode.description':
    'اضبط نوافذ الجلسات والتحضير وتخطيط المراحل ومسارات بوابة التداول ووسوم سجل الجلسة.',
  'settings.session-mode.preparation-lead-time': 'مدة التحضير (دقائق)',
  'settings.session-mode.preparation-lead-time-desc':
    'المدة التي تسبق بدء الجلسة لفتح مرحلة التحضير.',
  'settings.session-mode.windows': 'نوافذ الجلسات',
  'settings.session-mode.add-window-short': 'إضافة',
  'settings.session-mode.no-windows':
    'لم تُضبط نوافذ جلسات بعد. يظل الخط الزمني المباشر عاملًا، لكن التحضير المرتبط بالمراحل يبدأ بعد إضافة نافذة.',
  'settings.session-mode.layout.title': 'تخطيط المرحلة',
  'settings.session-mode.layout.phase-desc.preparation':
    'اختر ما يظهر أثناء التحضير للجلسة وقبل بدء التداول.',
  'settings.session-mode.layout.phase-desc.live':
    'اختر ما يظهر أثناء جلسة تداول مُحددة وقيد التنفيذ.',
  'settings.session-mode.layout.phase-desc.ended':
    'اختر ما يظهر بعد انتهاء جميع جلسات التداول المُحددة.',
  'settings.session-mode.layout.reset-phase': 'إعادة التعيين',
  'settings.session-mode.layout.module.preparation-resources': 'الموارد',
  'settings.session-mode.layout.module.preparation-resources-desc':
    'يعرض ملاحظات التحضير وأدلة الاستراتيجية المرتبطة.',
  'settings.session-mode.layout.module.preparation-goals': 'الأهداف',
  'settings.session-mode.layout.module.preparation-goals-desc':
    'يعرض أداة أهداف DRC للتركيز قبل الجلسة.',
  'settings.session-mode.layout.module.preparation-checklist': 'قائمة التحقق',
  'settings.session-mode.layout.module.preparation-checklist-desc':
    'يعرض أداة قائمة تحقق DRC للتحضير قبل الجلسة.',
  'settings.session-mode.layout.module.trade-gate': 'بوابة التداول',
  'settings.session-mode.layout.module.trade-gate-desc':
    'يشغّل بوابة IF/THEN التي أعددتها أثناء الجلسة المباشرة.',
  'settings.session-mode.layout.module.timeline': 'الخط الزمني للجلسة',
  'settings.session-mode.layout.module.timeline-desc':
    'يعرض ملاحظات الجلسة الحالية وعمليات التداول في الخط الزمني.',
  'settings.session-mode.layout.module.ended-actions': 'إجراءات نهاية الجلسة',
  'settings.session-mode.layout.module.ended-actions-desc':
    'يعرض إجراءات الاستيراد وإدخال الصفقات يدويًا ومراجعة DRC بعد انتهاء الجلسات.',
  'settings.session-mode.layout.module.ended-stats': 'إحصائيات الجلسة',
  'settings.session-mode.layout.module.ended-stats-desc':
    'يعرض إجماليات الصفقات والملاحظات وفحوصات البوابة لهذا اليوم.',
  'settings.session-mode.linked-resources': 'الموارد المرتبطة',
  'settings.session-mode.linked-resources-desc':
    'إظهار روابط سريعة للملاحظات أثناء التحضير.',
  'settings.session-mode.linked-resources-count': '{count} مرتبطة',
  'settings.session-mode.linked-resources-hide': 'إخفاء الروابط',
  'settings.session-mode.session-log': 'سجل الجلسة',
  'settings.session-mode.session-log-desc':
    'اختر الأحداث التلقائية التي تظهر بجانب ملاحظات جلستك.',
  'settings.session-mode.show-trade-executions':
    'عمليات الدخول والخروج من الصفقات',
  'settings.session-mode.show-trade-executions-desc':
    'إظهار عمليات الدخول والخروج من الصفقات في سجلات وضع الجلسة والمراجعة اليومية.',
  'settings.session-mode.session-log-tags': 'وسوم سجل الجلسة',
  'settings.session-mode.session-log-tags-desc':
    'خصّص الوسوم المتاحة في محرر وضع الجلسة وسجل الجلسة في DRC.',
  'settings.session-mode.tag-label-placeholder': 'اسم الوسم',
  'settings.session-mode.tag-short-label-placeholder': 'تسمية',
  'settings.session-mode.tag-label-example': 'صفقة',
  'settings.session-mode.tag-short-label-example': 'TR',
  'settings.session-mode.tag-color': 'لون الوسم',
  'settings.session-mode.tag-requires-resolution': 'تحتاج إلى تصنيف',
  'settings.session-mode.tag-lesson': 'وسم درس',
  'settings.session-mode.tag-requires-resolution-tooltip':
    'تُعامل الإدخالات التي تحمل هذا الوسم كملاحظات غير مصنفة. استخدمه عندما لا يكون الوسم المناسب واضحًا أثناء الجلسة، ثم صنّف الإدخال لاحقًا.',
  'settings.session-mode.tag-lesson-tooltip':
    'يحدد هذا الوسم بوصفه إدخالًا تعليميًا. تبقى الملاحظات الموسومة به في سجل الجلسة ويمكن إظهارها بمرشحات الدروس وملخصات المراجعة.',
  'settings.session-mode.add-session-log-tag': 'إضافة وسم سجل الجلسة',
  'settings.session-mode.reset-session-log-tags': 'إعادة التعيين',
  'settings.session-mode.tag-color.blue': 'أزرق',
  'settings.session-mode.tag-color.indigo': 'نيلي',
  'settings.session-mode.tag-color.purple': 'بنفسجي',
  'settings.session-mode.tag-color.green': 'أخضر',
  'settings.session-mode.tag-color.pink': 'وردي',
  'settings.session-mode.tag-color.amber': 'كهرماني',
  'settings.session-mode.tag-color.red': 'أحمر',
  'settings.session-mode.tag-color.orange': 'برتقالي',
  'settings.session-mode.search-resource-placeholder':
    'ابحث في ملفات المخزن للربط…',
  'settings.session-mode.window-name': 'اسم الجلسة',
  'settings.session-mode.window-name-placeholder': 'مثل: NY AM',
  'settings.session-mode.start-time': 'وقت البدء',
  'settings.session-mode.end-time': 'وقت الانتهاء',
  'widget.session-log.name': 'سجل الجلسة',
  'widget.session-log.description':
    'سجّل ملاحظات التنفيذ وأحداث التداول مع توقيتها.',
  'session-log.title': 'سجل وضع الجلسة',
  'session-log.description': 'التقط ما حدث خلال جلسة التداول الحالية.',
  'session-log.notice.invalid-timestamp': 'أدخل ختم زمني صالح لسجل الجلسات.',
  'session-log.action.auto-time': 'وقت السيارات',
  'session-log.action.set-time': 'تعيين الوقت',
  'session-log.composer.tag-label': 'وسم سجل الجلسة',
  'session-log.placeholder.entry-short': 'أضف ملاحظة الجلسة...',
  'session-log.action.add-entry': 'أضف إدخال مسجل بوقت',
  'session-log.action.add-note': 'إضافة',
  'session-log.action.hide-composer': 'إخفاء محرر الملاحظات',
  'session-log.filter.all': 'الجميع',
  'session-log.filter.label': 'تصفية سجل الجلسة',
  'session-log.filter.clear': 'مسح التصفية',
  'session-log.timeline.most-recent': 'الأحدث',
  'session-log.timeline.start': 'بداية الجلسة',
  'session-log.empty': 'لا توجد سجلات جلسات حتى الآن.',
  'session-log.empty-filtered': 'لا توجد إدخالات تطابق هذا المرشح.',
  'session-log.loading': 'جارٍ تحميل سجل الجلسة…',
  'session-log.session-group.outside': 'خارج أوقات الجلسات',
  'session-log.session-group.unplanned': 'غير مخطط @ {time}',
  'session-log.lessons.title': 'الدروس المستفادة',
  'session-log.lessons.badge': 'LSN',
  'session-log.trade.entered': 'تم الدخول',
  'session-log.trade.exited': 'تم الخروج',
  'session-log.trade.size': 'الحجم',
  'session-log.status.unclassified': 'غير مصنف',
  'session-log.action.save': 'حفظ',
  'session-log.action.cancel': 'إلغاء',
  'session-log.action.classify': 'تصنيف',
  'session-log.action.edit': 'تعديل',
  'session-log.action.delete': 'حذف',
  'session-log.action.open-trade': 'افتح الصفقة',
  'session-log.preview':
    'معاينة سجل الجلسة: ستظهر الملاحظات وأحداث التداول المؤرخة هنا خلال وضع الجلسة.',
  'session-log.alert.tag-concentration':
    '{tag} {percentage}٪ من ملاحظات الجلسة ({count}/{total}). كان التفكير موضوعا رئيسيا في هذه الجلسة.',
  'trade-gate.workflow': 'سير العمل',
  'trade-gate.action.start-short': 'ابدأ',
  'trade-gate.action.start-another': 'ابدأ من جديد',
  'trade-gate.outcome.green-light': 'الضوء الأخضر',
  'trade-gate.outcome.green-light-description': 'تم تلبية الشروط.',
  'trade-gate.outcome.no-trade': 'لا صفقة',
  'trade-gate.outcome.no-trade-description': 'لم تتحقق الشروط.',
  'trade-gate.outcome.wait': 'انتظر',
  'trade-gate.outcome.wait-description':
    'نمط التداول غير جاهز. انتظر الفرصة التالية.',
  'settings.session-mode.trade-gate.title': 'مسارات بوابة التداول',
  'settings.session-mode.trade-gate.desc':
    'أنشئ مسارات قرار IF/THEN للتحقق من شروط الدخول أثناء الجلسة المباشرة.',
  'settings.session-mode.trade-gate.delete-workflow.title':
    'هل تريد حذف مسار بوابة التداول؟',
  'settings.session-mode.trade-gate.delete-workflow.message':
    'هل تريد حذف «{name}»؟ سيزيل هذا كل الأسئلة والفروع في مسار العمل هذا. لا يمكن التراجع عن هذا الإجراء.',
  'settings.session-mode.trade-gate.delete-workflow.confirm': 'حذف سير العمل',
  'settings.session-mode.trade-gate.name': 'اسم سير العمل',
  'settings.session-mode.trade-gate.untitled': 'سير عمل بلا عنوان',
  'settings.session-mode.trade-gate.start-node': 'سؤال البداية',
  'settings.session-mode.trade-gate.simulation.show': 'تشغيل المحاكاة',
  'settings.session-mode.trade-gate.simulation.unavailable':
    'اربط سؤال البداية بنتيجة كاملة واحدة على الأقل قبل بدء المحاكاة.',
  'settings.session-mode.trade-gate.add-question': 'إضافة سؤال',
  'settings.session-mode.trade-gate.question': 'السؤال',
  'settings.session-mode.trade-gate.new-question-title': 'سؤال جديد',
  'settings.session-mode.trade-gate.edit-question': 'تعديل السؤال',
  'settings.session-mode.trade-gate.question-title': 'عنوان السؤال',
  'settings.session-mode.trade-gate.prompt': 'نص السؤال',
  'settings.session-mode.trade-gate.options': 'الخيارات',
  'settings.session-mode.trade-gate.option': 'الخيار',
  'settings.session-mode.trade-gate.no-options':
    'أضف خيارات للإجابة على هذا السؤال.',
  'settings.session-mode.trade-gate.option-label': 'تسمية الخيار',
  'settings.session-mode.trade-gate.option-target': 'يؤدي إلى',
  'settings.session-mode.trade-gate.not-wired': 'غير مربوط بعد',
  'settings.session-mode.trade-gate.not-wired-hint': 'انقر للربط',
  'settings.session-mode.trade-gate.target-group-questions': 'أسئلة',
  'settings.session-mode.trade-gate.target-current': 'الحالي: {title}',
  'settings.session-mode.trade-gate.target-group-outcomes': 'النتائج',
  'settings.session-mode.trade-gate.new-question-target': '+ سؤال جديد',
  'settings.session-mode.trade-gate.outcome-note':
    'ملاحظة النتيجة (هذا الفرع فقط)',
  'settings.session-mode.trade-gate.remove-from-workflow':
    'إزالة من مسار العمل هذا',
  'settings.session-mode.trade-gate.used-in-workflows':
    'مستخدم في {count} من مسارات العمل',
  'settings.session-mode.trade-gate.not-used': 'لم يُستخدم بعد',
  'settings.session-mode.trade-gate.question-count': '{count} سؤال',
  'settings.session-mode.trade-gate.library-title': 'مكتبة الأسئلة',
  'settings.session-mode.trade-gate.library-search': 'ابحث في الأسئلة...',
  'settings.session-mode.trade-gate.library-empty':
    'لم يُعثر على أسئلة. أنشئ سؤالًا للبدء.',
  'settings.session-mode.trade-gate.delete-question.title': 'حذف السؤال؟',
  'settings.session-mode.trade-gate.delete-question.message':
    'هل تريد حذف «{name}» من مكتبة الأسئلة؟ لا يمكن التراجع عن هذا الإجراء.',
  'settings.session-mode.trade-gate.delete-question.message-used':
    'هل تريد حذف «{name}» من مكتبة الأسئلة؟ يُستخدم في مسارات العمل التالية: {workflows}. ستُزال فروعه من هذه المسارات. لا يمكن التراجع عن هذا الإجراء.',
  'settings.session-mode.trade-gate.delete-question.confirm': 'حذف السؤال',
  'settings.session-mode.trade-gate.unplaced-title':
    'غير متصل بعد في مسار العمل هذا',
  'settings.session-mode.trade-gate.flow-map': 'مخطط المسار',
  'settings.session-mode.trade-gate.flow-fit': 'ملاءمة العرض',
  'settings.session-mode.trade-gate.flow-click-hint':
    'انقر بطاقة أو تسمية مسار أو نتيجة لتعديلها.',
  'settings.session-mode.trade-gate.no-start': 'اختر سؤال بداية لعرض المسار.',
  'settings.session-mode.trade-gate.no-questions':
    'أضف السؤال الأول لبدء سير العمل هذا.',
  'filter.modal.image.annotation-status': 'حالة التعليق',
  'filter.modal.image.status.tagged': 'موسوم',
  'filter.modal.image.status.untagged': 'غير موسوم',
  'filter.modal.image.status.has-notes': 'له ملاحظات',
  'filter.modal.image.status.no-notes': 'لا ملاحظات',
  'filter.modal.image.tags': 'وسوم الوسائط',
  'setups.view.detail.action.gallery': 'فتح المعرض',
  'tradelog.mode.label': 'وضع سجل الصفقات',
  'tradelog.mode.trades': 'الصفقات',
  'tradelog.mode.image-gallery': 'معرض الصور',
  'imageGallery.empty.error.title': 'المعرض غير متاح',
  'imageGallery.empty.no-images.title': 'لا توجد وسائط بعد',
  'imageGallery.empty.no-images.description':
    'ستظهر هنا تلقائيًا الصور وملفات GIF ومقاطع الفيديو وروابط YouTube المرفقة بالصفقات أو ملاحظات المراجعة.',
  'imageGallery.empty.no-results.title': 'لا توجد وسائط تطابق هذه المرشحات',
  'imageGallery.empty.no-results.description':
    'جرّب مسح المرشحات النشطة أو توسيع نطاق التاريخ لإظهار مزيد من عناصر المعرض.',
  'imageGallery.empty.no-source.title': 'لا يوجد وسائط في هذا المصدر',
  'imageGallery.empty.no-source.description':
    'هذا المصدر لا يحتوي على عناصر في المعرض بعد. عد إلى جميع الوسائط أو اختر مصدرا آخر.',
  'imageGallery.empty.action.clear-filters': 'مسح المرشحات',
  'imageGallery.empty.action.show-all': 'عرض جميع الوسائط',
  'imageGallery.error.load-failed': 'لم أتمكن من تحميل المعرض.',
  'imageGallery.open-source': 'افتح المصدر',
  'imageGallery.image-alt': 'وسائط {source} بتاريخ {date}',
  'imageGallery.privacy-blurred': 'تم ضمس الصفحات للخصوصية',
  'imageGallery.sort.label': 'ترتيب:',
  'imageGallery.sort.newest': 'الأحدث',
  'imageGallery.sort.oldest': 'الأقدم',
  'imageGallery.sort.best': 'أفضل ربح وخسارة',
  'imageGallery.sort.worst': 'أسوأ ربح وخسارة',
  'imageGallery.size-aria': 'حجم وسائط المعرض',
  'imageGallery.size.small': 'صغير',
  'imageGallery.size.medium': 'الوسيط',
  'imageGallery.size.large': 'كبير',
  'imageGallery.view-mode-aria': 'تجميع بطاقات المعرض',
  'imageGallery.view-mode.grouped': 'مجمع',
  'imageGallery.view-mode.individual': 'الفردي',
  'imageGallery.group.additional-media': 'عناصر وسائط إضافية: {count}',
  'imageGallery.group.annotation-summary':
    '{annotated} من {total} الوسائط المشروحة',
  'imageGallery.group.navigation':
    'الوسائط: {mediaCurrent} من أصل {mediaTotal} · العنصر: {groupCurrent} من أصل {groupTotal}',
  'imageGallery.source.label': 'المصدر:',
  'imageGallery.source.all': 'جميع الوسائط',
  'imageGallery.source.trade': 'الصفقات',
  'imageGallery.source.folder': 'المجلدات',
  'imageGallery.source.reviews': 'المراجعات',
  'imageGallery.source.drc': 'مراجعات يومية',
  'imageGallery.source.weekly': 'مراجعات أسبوعية',
  'imageGallery.source.monthly': 'مراجعات شهرية',
  'imageGallery.source.quarterly': 'مراجعات ربع سنوية',
  'imageGallery.source.yearly': 'المراجعات السنوية',
  'imageGallery.annotation.reviewed': 'تمت المراجعة',
  'imageGallery.annotation.unreviewed': 'غير مراجع',
  'imageGallery.date.unknown': 'تاريخ غير معروف',
  'imageGallery.annotation.tag': 'الوسم',
  'imageGallery.annotation.editor-title': 'إضافة تعليقات إلى الوسائط',
  'imageGallery.annotation.editor-title-with-file': 'ملاحظة {fileName}',
  'imageGallery.annotation.tags': 'الوسوم',
  'imageGallery.annotation.tags-placeholder': 'اختراق، نمط تداول A+، خطأ',
  'imageGallery.annotation.notes': 'ملاحظات',
  'imageGallery.annotation.notes-placeholder':
    'ما الذي ينبغي أن تتعلمه لاحقًا من هذا المخطط؟',
  'imageGallery.annotation.error.save-failed':
    'لم أتمكن من حفظ تعليقات الوسائط.',
  'imageGallery.annotation.error.load-failed':
    'لم أتمكن من تحميل تعليقات الوسائط.',
  'imageGallery.annotation.saving': 'حفظ...',
  'settings.gallery-folders.section': 'معرض الوسائط',
  'settings.gallery-folders.description':
    'إظهار وسائط هذه المجلدات في معرض سجل الصفقات.',
  'settings.gallery-folders.placeholder': 'اختر مجلدًا...',
  'settings.gallery-folders.add': 'إضافة',
  'settings.gallery-folders.remove-aria': 'إزالة مجلد المعرض {path}',
  'settings.gallery-folders.not-a-folder': 'اختر مجلدًا بدلًا من ملف وسائط.',
  'settings.gallery-folders.save-failed': 'تعذّر حفظ مجلدات المعرض.',
  'tradelog.guide.gallery-grouping.title': 'تجميع الوسائط حسب ملاحظة التداول',
  'tradelog.guide.gallery-grouping.description':
    '«مجمّعة» يُبقي وسائط كل صفقة أو مراجعة أو مجلد مُهيأ معًا. «فردية» تعرض كل عنصر وسائط كبطاقة مستقلة.',
  'tradelog.guide.gallery-source-sort.title': 'اختر مصدر الوسائط والترتيب',
  'tradelog.guide.gallery-source-sort.description':
    'استخدم «المصدر» لعرض جميع الوسائط أو مرفقات الصفقات أو وسائط ملاحظات المراجعة أو مجلدات المخزن المحددة. واستخدم «الفرز» لترتيب العناصر من الأحدث إلى الأقدم أو حسب أداء الصفقة.',
  'tradelog.guide.gallery-filters.title': 'صفِّ المعرض من الزر نفسه',
  'tradelog.guide.gallery-filters.description':
    'تعمل قائمة المرشحات بالطريقة نفسها هنا. وفي وضع المعرض، تتضمن أيضًا قسم «المعرض» بمرشحات وسائط مثل حالة التعليقات ووسوم الوسائط.',
  'tradelog.guide.gallery-grid.title': 'افتح الوسائط لمراجعتها بالتفصيل',
  'tradelog.guide.gallery-grid.description':
    'تعرض كل بطاقة الوسائط بوضوح مع سياق موجز للصفقة والمراجعة. انقر أي بطاقة، أو اضغط «التالي» لفتح أول عنصر ظاهر بملء الشاشة.',
  'tradelog.guide.gallery-finish.title': 'تعرّفت الآن على وضعي سجل الصفقات',
  'tradelog.guide.gallery-finish.description':
    'استخدم عرض «الصفقات» عندما تحتاج إلى الجدول وأدوات الإجراءات المجمّعة. واستخدم «المعرض» لمراجعة الصور وملفات GIF ومقاطع الفيديو وروابط YouTube والتعليقات على الوسائط.',
  'filter.menu.whats-new.open.title': 'للمرشحات قائمة جديدة',
  'filter.menu.whats-new.open.description':
    'أصبحت كل المرشحات الآن في قائمة واحدة متعددة المستويات، مع طريقتين جديدتين لتضييق صفقاتك. افتحها لتراهما.',
  'filter.menu.whats-new.exclude.title': 'استبعد ما لا تريده',
  'filter.menu.whats-new.exclude.description':
    'لكل قيمة زر ⊘. استبعاد قيمة يُخرج كل صفقة تحملها، مهما كان ما تطابقه تلك الصفقة غير ذلك.',
  'filter.menu.whats-new.match.title': 'اختر كيف تتطابق عدة قيم',
  'filter.menu.whats-new.match.description':
    'عند اختيار عدة قيم، حدّد هل تحتاج الصفقة إلى «أي من» أو «كل القيم» أو «فقط هذه» أو «بالضبط هذه». للوسوم وأنماط التداول والأخطاء والحقول المخصصة جميعها خيار المطابقة هذا.',
  'filter.menu.whats-new.phases.title': 'التصفية حسب مرحلة التحدي',
  'filter.menu.whats-new.phases.description':
    'تفتح حسابات التمويل التي لها أكثر من مرحلة قائمة بمراحلها. اختر مراحل بعينها بدلاً من الحساب كله.',
  'filter.menu.whats-new.done.title': 'هذا هو الجديد في المرشحات',
  'filter.menu.whats-new.done.description':
    'تعمل القائمة نفسها في سجل الصفقات ولوحة المعلومات والصفحة الرئيسية وأنماط التداول والمراجعات. تُطبَّق التغييرات فور النقر.',
  'tradelog.guide.image-gallery-empty.intro.title': 'لا توجد وسائط بعد',
  'tradelog.guide.image-gallery-empty.intro.description':
    'أضف وسائط إلى الصفقات أو ملاحظات المراجعة، أو اضبط مجلدات معرض الوسائط في إعدادات التداول. بعد إضافة الوسائط، يعرض Journalit دليل المعرض الكامل للمراجعة بملء الشاشة وإضافة الوسوم والملاحظات.',
  'filter.modal.section.image-gallery': 'معرض الصور',
  'filter.modal.session-tags.placeholder': 'وسوم الجلسة',
  'filter.modal.session-tags.none-found': 'لم يُعثر على وسوم للجلسة',
  'home.mode.overview': 'نظرة عامة',
  'home.mode.dashboard': 'لوحة المعلومات',
  'home.mode.aria': 'تبديل وضع الصفحة الرئيسية',
  'home.filters.period': 'الفترة',
  'home.filters.trade-type': 'نوع الصفقة',
  'home.filters.accounts': 'الحسابات',
  'home.filters.back': 'العودة',
  'filter.reset': 'إعادة ضبط المرشحات',
  'filter.menu.title': 'التصفية بواسطة',
  'filter.menu.accounts': 'الحسابات',
  'filter.menu.tickers': 'رموز التداول',
  'filter.menu.setups': 'أنماط التداول',
  'filter.menu.tags': 'الوسوم',
  'filter.menu.mistakes': 'الأخطاء',
  'filter.menu.trade-type': 'نوع الصفقة',
  'filter.menu.status': 'الحالة',
  'filter.menu.direction': 'الاتجاه',
  'filter.menu.review-status': 'حالة المراجعة',
  'filter.menu.rating': 'التقييم',
  'filter.menu.rating.unrated': 'غير مقيّمة',
  'filter.menu.status.cancelled': 'تم الإلغاء',
  'filter.menu.included-count': '{count} مدرجة',
  'filter.menu.excluded-count': '{count} مستثنا',
  'filter.menu.search': 'البحث',
  'filter.menu.no-matches': 'لا توجد نتائج مطابقة',
  'filter.menu.no-options': 'لا توجد خيارات للتصفية بعد',
  'filter.menu.clear': 'مسح',
  'filter.menu.match.label': 'المطابقة',
  'filter.menu.match.any': 'أي من',
  'filter.menu.match.all': 'كل القيم',
  'filter.menu.match.only': 'فقط هذه',
  'filter.menu.match.exact': 'بالضبط هذه',
  'filter.menu.match.hint.any': 'الصفقات بقيمة واحدة على الأقل محددة.',
  'filter.menu.match.hint.all':
    'الصفقات التي تتضمن كل قيمة محددة. يُسمح بقيم أخرى.',
  'filter.menu.match.hint.only':
    'الصفقات التي تكون جميع قيمها ضمن الصفقات المختارة.',
  'filter.menu.match.hint.exact':
    'الصفقات التي تتضمن القيم المحددة فقط، من دون زيادة أو نقصان.',
  'filter.menu.match.no-value-any-only': 'فقط مع "أي من"',
  'filter.menu.exclude-value': 'استبعد {label}',
  'filter.menu.match.badge.all': 'الجميع',
  'filter.menu.match.badge.only': 'فقط',
  'filter.menu.match.badge.exact': 'بالضبط',
  'home.guide.modes.title': 'هناك أمر آخر: لوحة المعلومات',
  'home.guide.modes.description':
    'تجمع هذه الصفحة بين النظرة العامة ولوحة المعلومات. انتقل الآن إلى لوحة المعلومات لمتابعة جولة قصيرة في إحصائيات أدائك.',
  'home.guide.whats-new.mode.title': 'صفحة رئيسية واحدة ووضعان',
  'home.guide.whats-new.mode.description':
    'تجتمع «نظرة عامة» و«لوحة المعلومات» الآن في صفحة واحدة. بدّل بينهما دون فقدان التخطيط أو موضع التمرير.',
  'home.guide.whats-new.filters.title': 'مرشحات الصفحة الرئيسية في مكان واحد',
  'home.guide.whats-new.filters.description':
    'افتح زر المرشحات لاختيار الفترة أو نوع الصفقة أو الحسابات من قائمة مدمجة متعددة المستويات.',
  'home.guide.whats-new.done.title': 'تبقى مساحة عملك ضمن السياق نفسه',
  'home.guide.whats-new.done.description':
    'استخدم «نظرة عامة» لأدواتك الشخصية و«لوحة المعلومات» لتحليل أعمق. يحتفظ كل وضع بمرشحاته وتخطيطه.',
  'account.prop-challenge.stage': 'نوع المرحلة',
  'account.prop-challenge.stage.evaluation': 'التقييم',
  'account.prop-challenge.stage.sim-funded': 'مموّل تجريبي (محاكاة)',
  'account.prop-challenge.stage.live-funded': 'مموّل حقيقي',
  'account.prop-challenge.payout-rules.title': 'قواعد الدفعات',
  'account.prop-challenge.payout-rules.cycle': 'دورة الأهلية',
  'account.prop-challenge.payout-rules.request-window': 'توقيت الطلب',
  'account.prop-challenge.payout-rules.request-window.anytime': 'أي يوم',
  'account.prop-challenge.payout-rules.request-window.weekdays':
    'أيام الأسبوع المحددة',
  'account.prop-challenge.payout-rules.request-window.time-zone':
    'المنطقة الزمنية',
  'account.prop-challenge.payout-rules.request-window.allowed-days':
    'أيام الطلب المسموح بها',
  'account.prop-challenge.payout-rules.cycle.none': 'لا دورة انتظار',
  'account.prop-challenge.payout-rules.cycle.trading-days': 'أيام التداول',
  'account.prop-challenge.payout-rules.cycle.qualifying-days': 'أيام التأهيل',
  'account.prop-challenge.payout-rules.cycle.calendar-days': 'أيام التقويم',
  'account.prop-challenge.payout-rules.days': 'الأيام المطلوبة',
  'account.prop-challenge.payout-rules.minimum-daily-profit':
    'الحد الأدنى للربح اليومي',
  'account.prop-challenge.payout-rules.anchor': 'تبدأ الدورة من',
  'account.prop-challenge.payout-rules.anchor.phase-start': 'بداية المرحلة',
  'account.prop-challenge.payout-rules.anchor.first-trade': 'الصفقة الأولى',
  'account.prop-challenge.payout-rules.minimum-balance':
    'الحد الأدنى لرصيد الحساب',
  'account.prop-challenge.payout-rules.minimum-cycle-profit':
    'الحد الأدنى لربح الدورة',
  'account.prop-challenge.payout-rules.minimum-cycle-profit-schedule':
    'الحد الأدنى لربح الدورة حسب رقم الدفعة',
  'account.prop-challenge.payout-rules.positive-cycle-after-first':
    'اشتراط ربح موجب للدورة بعد دفعة الأرباح الأولى',
  'account.prop-challenge.payout-rules.consistency-percent':
    'الحد الأقصى لحصة أفضل يوم (٪)',
  'account.prop-challenge.payout-rules.consistency-percent-schedule':
    'الحد الأقصى لحصة أفضل يوم حسب رقم الدفعة (٪)',
  'account.prop-challenge.payout-rules.availability': 'الأرباح المتاحة',
  'account.prop-challenge.payout-rules.availability.starting-balance':
    'فوق الرصيد الابتدائي',
  'account.prop-challenge.payout-rules.availability.balance-floor':
    'فوق الحد الأدنى للرصيد',
  'account.prop-challenge.payout-rules.balance-floor': 'الحد الأدنى للرصيد',
  'account.prop-challenge.payout-rules.balance-floor-first-payouts':
    'الحد الأدنى ينطبق على أول السحوبات',
  'account.prop-challenge.payout-rules.below-floor-allowance':
    'هامش أسفل الحد الأدنى',
  'account.prop-challenge.payout-rules.request-percent':
    'الحصة القابلة للسحب (٪)',
  'account.prop-challenge.payout-rules.new-profit-percent':
    'الربح الجديد المطلوب من كل طلب (٪)',
  'account.prop-challenge.payout-rules.new-profit-percent-help':
    'يحدّد سقف الطلب بحيث تغطي أرباح دورة دفعات الأرباح الحالية النسبة المُحددة منه. مثلًا، تتيح نسبة 50٪ طلب مبلغ يصل إلى ضعف ربح الدورة الحالية.',
  'account.prop-challenge.payout-rules.minimum-request': 'الحد الأدنى للطلب',
  'account.prop-challenge.payout-rules.maximum': 'الحد الأقصى للطلب',
  'account.prop-challenge.payout-rules.maximum.none': 'دون حد أقصى',
  'account.prop-challenge.payout-rules.maximum.fixed': 'الحد الأقصى الثابت',
  'account.prop-challenge.payout-rules.maximum.first-fixed-then-none':
    'حد أقصى لدفعة الأرباح الأولى فقط',
  'account.prop-challenge.payout-rules.maximum.schedule':
    'الحد الأقصى حسب رقم الدفعة',
  'account.prop-challenge.payout-rules.maximum.cycle-profit-percent':
    'نسبة ربح الدورة',
  'account.prop-challenge.payout-rules.maximum-amount': 'الحد الأقصى للمبلغ',
  'account.prop-challenge.payout-rules.maximum-first-payouts':
    'الحد الأقصى ينطبق على أول السحوبات',
  'account.prop-challenge.payout-rules.maximum-first-amount':
    'الحد الأقصى لدفعة الأرباح الأولى',
  'account.prop-challenge.payout-rules.maximum-cycle-profit-percent':
    'الحد الأقصى للطلب كنسبة من ربح الدورة (٪)',
  'account.prop-challenge.payout-rules.schedule-repeat-last':
    'استمرار استخدام المبلغ النهائي لدفعات الأرباح اللاحقة',
  'account.prop-challenge.payout-rules.schedule-repeat-value':
    'الاستمرار في استخدام القيمة النهائية لدفعات الأرباح اللاحقة',
  'account.prop-challenge.payout-rules.schedule': 'المبالغ بحسب رقم الدفعة',
  'account.prop-challenge.payout-rules.profit-split': 'حصة أرباح المتداول (٪)',
  'account.prop-challenge.payout-rules.lifetime-unlock':
    'تغيير الحدود بعد بلوغ أيام التأهل مدى الحياة',
  'account.prop-challenge.payout-rules.lifetime-unlock-help':
    'يحتسب أيام التداول المستوفية للشروط منذ بداية المرحلة المموّلة بأكملها، حتى إذا أُعيد ضبط دورات دفعات الأرباح.',
  'account.prop-challenge.payout-rules.lifetime-unlock-days':
    'أيام التأهل المطلوبة منذ بدء المرحلة المموّلة',
  'account.prop-challenge.payout-rules.lifetime-unlock-availability':
    'التوفر بعد الفتح',
  'account.prop-challenge.payout-rules.lifetime-unlock-balance-floor':
    'الحد الأدنى للرصيد بعد إلغاء القفل',
  'account.prop-challenge.payout-rules.lifetime-unlock-request-percent':
    'الربح المتاح بعد الفتح (٪)',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum':
    'أقصى طلب بعد الفتح',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-amount':
    'الحد الأقصى بعد الفتح',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-schedule':
    'جدول الحد الأقصى بعد الفتح',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-cycle-profit-percent':
    'الحد الأقصى للطلب كنسبة من ربح الدورة بعد الفتح (٪)',
  'account.prop-challenge.payout-rules.profit-split-model':
    'نموذج تقسيم الأرباح',
  'account.prop-challenge.payout-rules.profit-split.fixed': 'النسبة الثابتة',
  'account.prop-challenge.payout-rules.profit-split.threshold':
    'تتغير بعد بلوغ عتبة إجمالي الدفعات',
  'account.prop-challenge.payout-rules.profit-split.account-profit-threshold':
    'تتغير حسب ربح الحساب',
  'account.prop-challenge.payout-rules.profit-split.initial':
    'حصة المتداول الأولية (٪)',
  'account.prop-challenge.payout-rules.profit-split.threshold-amount':
    'عتبة إجمالي الدفعات',
  'account.prop-challenge.payout-rules.profit-split.thereafter':
    'حصة المتداول بعد العتبة (٪)',
  'account.prop-challenge.payout-rules.profit-split.account-profit-help':
    'يساوي ربح الحساب مدى الحياة الرصيد الحالي ناقص الرصيد الابتدائي زائد السحوبات السابقة. تنطبق نسبة «دون العتبة» أو «عند العتبة أو فوقها» على كامل الطلب.',
  'account.prop-challenge.payout-rules.profit-split.marginal-help':
    'يستخدم جزء الطلب الواقع دون حد ربح الحساب هذه النسبة الأدنى، بينما يستخدم الجزء الذي يتجاوزه النسبة الأعلى.',
  'account.prop-challenge.payout-rules.profit-split.below':
    'حصة المتداول دون العتبة (٪)',
  'account.prop-challenge.payout-rules.profit-split.threshold-profit':
    'عتبة ربح الحساب',
  'account.prop-challenge.payout-rules.profit-split.at-or-above':
    'حصة المتداول عند العتبة أو فوقها (٪)',
  'account.prop-challenge.payout-rules.maximum-payouts':
    'الحد الأقصى لعدد الدفعات',
  'account.prop-challenge.payout-rules.maximum-payout-outcome':
    'بعد دفعة الأرباح النهائية',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.continue':
    'تابع الحساب',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.conclude':
    'إنهاء الحساب',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.promote':
    'التقدم إلى المرحلة التالية',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.live-review':
    'مؤهل لمراجعة الحساب الحقيقي',
  'account.prop-challenge.payout-rules.aftermath':
    'بعد الموافقة على دفعة الأرباح',
  'account.prop-challenge.payout-rules.aftermath.unchanged':
    'خصم الدفعة؛ الإبقاء على حد التراجع الأدنى',
  'account.prop-challenge.payout-rules.aftermath.lock':
    'خصم الدفعة؛ تثبيت حد التراجع الأدنى',
  'account.prop-challenge.payout-rules.aftermath.reset':
    'إعادة ضبط الحساب والتراجع',
  'account.prop-challenge.payout-rules.drawdown-floor':
    'حد التراجع الأدنى بعد دفعة الأرباح',
  'account.prop-challenge.payout-rules.first-payout-exempt':
    'لا تخضع دفعة الأرباح الأولى للحد الأدنى لربح الدورة',
  'account.prop-challenge.payout-rules.reset-cycle':
    'إعادة ضبط دورة الأهلية بعد دفعة الأرباح',
  'account.prop-challenge.payout-rules.group.eligibility': 'الأهلية',
  'account.prop-challenge.payout-rules.group.availability': 'الدفعة المتاحة',
  'account.prop-challenge.payout-rules.group.terms': 'شروط دفعات الأرباح',
  'account.prop-challenge.payout-rules.group.aftermath': 'بعد دفعة الأرباح',
  'account.prop-challenge.payout.requirement.elapsed-hours': 'الوقت المنقضي',
  'account.prop-challenge.payout-rules.minimum-elapsed-hours':
    'الحد الأدنى للساعات المنقضية',
  'account.merge.challenge.move-earlier': 'تقديم {account}',
  'account.merge.challenge.move-later': 'تأخير {account}',
  'account.merge.warning.use-profile-balance': 'استخدام رصيد الشركة',
  'account.merge.warning.edit-phases': 'تعديل المراحل',
  'account.merge.title': 'إعداد التحدي',
  'account.merge.loading': 'جار التحميل...',
  'account.merge.step.accounts': 'الحسابات',
  'account.merge.step.phases': 'المراحل',
  'account.merge.step.review': 'مراجعة',
  'account.merge.accounts.title': 'الحسابات المراد دمجها',
  'account.merge.accounts.show-archived': 'إظهار المؤرشفة',
  'account.merge.accounts.empty': 'لا توجد حسابات مؤهلة',
  'account.merge.target.title': 'الحساب المستهدف',
  'account.merge.target.keep': 'احتفظ',
  'account.merge.target.new': 'الاسم الجديد',
  'account.merge.phase.name': 'المرحلة',
  'account.merge.phase.status': 'الحالة',
  'account.merge.phase.started': 'بدأ',
  'account.merge.phase.completed': 'اكتمل',
  'account.merge.phase.no-rules': 'لا شيء',
  'account.merge.review.notes': 'صفقات منقولة',
  'account.merge.review.identities': 'حسابات الوسطاء',
  'account.merge.warning.trade-outside-window':
    'صفقات خارج الفترة الزمنية لمراحلها',
  'account.merge.warning.identity-shared': 'هوية تطالب بها عدة حسابات',
  'account.merge.warning.copy-trading-dropped': 'تم إلغاء فترات تداول النسخ',
  'account.merge.error.too-few-sources': 'اختر على الأقل حسابين.',
  'account.merge.error.target-needs-balance':
    'رصيد البداية لهذا الحساب هو 0، لذلك لا يمكن قياس هدف بالنسبة المئوية. استخدم هدفًا بالمبلغ، أو ألغِ وأدخل الرصيد الأولي للحساب أولًا.',
  'account.merge.error.duplicate-source': 'أُدرج الحساب مرتين.',
  'account.merge.error.target-exists': 'هذا الاسم يعود إلى حساب آخر.',
  'account.merge.error.currency-mismatch': 'تستخدم الحسابات عملات مختلفة.',
  'account.merge.error.timeline-not-monotonic':
    'يجب أن تكون أوقات بدء المراحل متصاعدة.',
  'account.merge.error.invalid-override': 'تحقق من تواريخ هذه المرحلة.',
  'account.merge.error.source-missing': 'الحساب لا يحتوي على إعدادات محفوظة.',
  'account.merge.error.unknown': 'فشل الدمج.',
  'account.merge.action.merge': 'دمج',
  'account.merge.action.undo': 'تراجع عن الدمج',
  'account.merge.action.looks-right': 'يبدو صحيحا',
  'account.merge.action.delete': 'حذف الحسابات القديمة',
  'account.merge.notice.converted': 'تحويلها إلى تحد',
  'account.merge.summary.intro': 'تحقق من أن هذا يتوافق مع تحديك:',
  'account.merge.summary.phases': 'المراحل: {phases}',
  'account.merge.summary.current':
    'المرحلة الحالية: {phase} ({stage})، بدأت في {date}',
  'account.merge.summary.current-stage':
    'المرحلة الحالية: {phase}، بدأت في {date}',
  'account.merge.summary.trades':
    '{counted} من {total} الصفقات تحتسب ضمن التحدي',
  'account.merge.summary.trades-missing':
    '{counted} من {total} الصفقات تحتسب ضمن التحدي. أما البقية فتقع خارج تواريخ كل مرحلة.',
  'account.merge.summary.rules': 'قواعد {phase}: {rules}',
  'account.merge.summary.no-rules':
    'لم تُحدَّد قواعد لـ {phase} بعد. أضف قواعد الشركة في «تعديل الحساب».',
  'account.merge.notice.title': 'تم دمجها من {accounts}',
  'account.merge.notice.error': 'فشل الإجراء.',
  'account.merge.undo.title': 'التراجع عن الدمج',
  'account.merge.undo.message': 'يستعيد الحسابات القديمة وصفقاتها.',
  'account.merge.delete.title': 'حذف الحسابات القديمة',
  'account.merge.delete.message':
    'يحذف الحسابات القديمة المؤرشفة. لا يمكن التراجع عن هذا الإجراء.',
  'command.open-legacy-challenge-onboarding':
    'إعداد تحديات شركات التداول المموّل',
  'account.merge.step.challenge': 'التحدي',
  'account.merge.action.convert': 'تحويل',
  'account.merge.profile.applied': 'المطبق: {firm} · {challenge}',
  'account.merge.profile.remove': 'إزالة',
  'account.merge.phase.apply-profile': 'تطبيق قواعد الشركة',
  'account.merge.profile.replace-rules.title':
    'استبدال القواعد المكتوبة يدويا؟',
  'account.merge.profile.replace-rules.body':
    'يحدد ملف شركة {firm} قواعد كل مرحلة. ستُستبدل القواعد التي أدخلتها في هذه الصفحة.',
  'account.merge.profile.replace-rules.confirm': 'استبدال القواعد',
  'guide.legacy-setup.list.title': 'كل حساب بدون تحدي مدرج هنا',
  'guide.legacy-setup.list.description':
    'حدد حسب الحساب. ترك الحساب كما هو يحافظ عليه كما كان تماما؛ يمكنك دائما إعداده لاحقا من إعدادات لوحة التحكم.',
  'guide.legacy-setup.assign.title': 'تجميع مراحل التحدي الواحد',
  'guide.legacy-setup.assign.description':
    'الحسابات التي كانت مراحل من نفس التحدي تذهب في مجموعة واحدة (نقترح مجموعات من أسماء متطابقة). يصبح الحساب وحده تحديا من مرحلة واحدة.',
  'guide.legacy-setup.continue.title': 'إعداد موجز لكل تحدٍ',
  'guide.legacy-setup.continue.description':
    'الاستمرار يفتح إعداد التحدي لكل مجموعة على حدة. لا يتغير شيء حتى تؤكد كل واحدة.',
  'guide.merge-wizard.target.title': 'أحد الحسابات يحتفظ بالسجل',
  'guide.merge-wizard.target.description':
    'يبقى الحساب المستهدف مع إرفاق جميع المراحل به. تُؤرشف الحسابات الأخرى ولا تُحذف، وتنتقل صفقاتها إلى الحساب المستهدف.',
  'guide.merge-wizard.identity.title': 'اختيار قواعد شركتك',
  'guide.merge-wizard.identity.description':
    'اختر الشركة والخطة لملء مراحلها وقواعدها. الشركة غير مدرجة؟ اختر «شركة أخرى أو مخصصة» واضبط القواعد في الصفحة التالية.',
  'guide.merge-wizard.identity.free-title': 'تسمية التحدي',
  'guide.merge-wizard.identity.free-description':
    'أعطه اسما، واسم شركتك إذا أردت. القواعد المحفوظة من تحدي سابق تملأ مراحلها وقواعدها؛ وإلا فتضعها في الصفحة التالية.',
  'guide.merge-wizard.phases.title': 'تحقق من كل مرحلة',
  'guide.merge-wizard.phases.description':
    'حدد نوع المرحلة، وحدد المراحل التي أنهيتها ك"ناجحة" والمراحل التي أنت فيها ك"نشطة"، وأكد التواريخ.',
  'guide.merge-wizard.review.title': 'لن يتغير شيء حتى تؤكد',
  'guide.merge-wizard.review.description':
    'بعد التحويل، تعرض صفحة الحساب ما تم إعداده لتتمكن من التحقق منه، ويمكنك التراجع عنه من هناك.',
  'account.merge.challenge.accounts': 'الحسابات',
  'account.merge.challenge.order-hint': 'المرحلة الأقدم أولًا',
  'account.merge.challenge.single-hint': 'سيصبح هذا الحساب تحديًا مستقلًا',
  'account.merge.phase.broker-accounts.one': '{count} حساب وسيط',
  'account.merge.phase.broker-accounts.few': '{count} حسابات وسطاء',
  'account.merge.phase.broker-accounts.many': '{count} حسابًا وسيطًا',
  'account.merge.phase.broker-accounts.other': '{count} حساب وسيط',
  'account.merge.review.phase-count.one': 'المرحلة',
  'account.merge.review.phase-count.few': 'المراحل',
  'account.merge.review.phase-count.many': 'المراحل',
  'account.merge.review.phase-count.other': 'المراحل',
  'account.merge.phase.pending': 'قيد الانتظار',
  'account.merge.phase.starts-after': 'يبدأ بعد تجاوز {phase}',
  'account.merge.phase.pending-rules': 'القواعد: {rules}',
  'account.merge.review.archived': 'مؤرشف',
  'account.merge.review.starts-after': 'بعد {phase}',
  'account.merge.review.since': 'منذ {date}',
  'account.merge.sequence': 'التحدي {index} من {total}',
  'account.merge.warning.balance-differs':
    'الرصيد الابتدائي يختلف عن قواعد الشركة',
  'account.merge.error.profile-phase-mismatch':
    'عدد الحسابات أكبر من عدد المراحل في قواعد الشركة',
  'account.merge.error.profile-currency-mismatch':
    'تستخدم قواعد الشركة عملة مختلفة عن هذه الحسابات.',
  'account.merge.error.source-changed': 'تم تغيير الحساب. راجع الدمج مرة أخرى.',
  'account.merge.error.multiple-active-phases':
    'يمكن أن يبقى الحساب الأخير فقط نشطًا.',
  'account.merge.error.phases-after-failed-source':
    'الحساب الفاشل ينهي التحدي، لذا يجب أن يكون آخر حساب تم اختياره.',
  'account.merge.error.copy-trading-overlap':
    'تتداخل فترات نسخ التداول. أغلق إحداها أولًا.',
  'onboarding.legacy-challenge.legend':
    'اختر ما سيحدث لكل حساب قديم. هل احتفظت بحساب منفصل لكل مرحلة، مثل المرحلة 1 والمرحلة المموّلة؟ ضعها في التحدي نفسه لتصبح حسابًا واحدًا متعدد المراحل.',
  'onboarding.legacy-challenge.assign.leave': 'الإبقاء كحساب عادي',
  'onboarding.legacy-challenge.assign.own': 'تحويله إلى تحدٍ',
  'onboarding.legacy-challenge.assign.group': 'إضافة إلى التحدي {letter}',
  'onboarding.legacy-challenge.assign.new-group': 'الدمج في تحدٍ جديد…',
  'onboarding.legacy-challenge.action.continue': 'تابع',
  'onboarding.legacy-challenge.action.continue-count': 'إعداد {count}',
  'guide.action-step.dismiss': 'ليس الآن',
  'guide.legacy-challenge.title': 'إعداد الحسابات السابقة لهذا التحديث',
  'guide.legacy-challenge.description':
    'حوّل حسابات التقييم أو الحسابات المموّلة القديمة إلى تحديات. يرشدك الإعداد عبر المراحل والتواريخ، ثم يعرض ما تم إعداده لتتمكن من التحقق منه.',
  'guide.legacy-challenge.action': 'إعداد حساباتي',
  'onboarding.legacy-challenge.title': 'تحديات شركات التداول المموّل',
  'onboarding.legacy-challenge.action.skip': 'تخطي',
  'onboarding.legacy-challenge.accounts.show-archived': 'عرض المؤرشفة',
  'onboarding.legacy-challenge.accounts.empty': 'لا حسابات يجب إعدادها',
  'onboarding.legacy-challenge.loading': 'جار التحميل...',
  'onboarding.legacy-challenge.suggested': 'المقترح',
  'onboarding.legacy-challenge.row.aria': 'إجراءات من أجل {account}',
  'onboarding.legacy-challenge.status.combined': 'مُدمج',
  'onboarding.legacy-challenge.status.converted': 'تم التحويل',
  'onboarding.legacy-challenge.entry.name': 'تحديات شركات التداول المموّل',
  'onboarding.legacy-challenge.entry.desc':
    'ادمج الحسابات الحالية في تحديات أو حوّلها إليها.',
  'onboarding.legacy-challenge.entry.action': 'إعداد',
  'dashboard.conversion.requires-conversion':
    'تتطلب مخططات الربح والخسارة متعددة العملات تحويل أسعار الصرف.',
  'home.widget.streak.kind.trade-outcome': 'نتائج الصفقات',
  'home.widget.streak.kind.trade-review': 'مراجعات الصفقات',
  'home.widget.streak.kind.drc-review': 'مراجعات DRC',
  'home.widget.streak.kind.weekly-review': 'مراجعات أسبوعية',
  'home.widget.streak.kind.monthly-review': 'مراجعات شهرية',
  'home.widget.streak.configure': 'اختر نوع السلسلة',
  'home.widget.streak.configure-aria': 'إعداد سلسلة {kind}',
  'home.widget.streak.no-review-streak': 'لا توجد سلسلة مراجعة نشطة',
  'home.widget.streak.start-reviewing': 'ابدأ المراجعة لبناء سلسلة',
  'home.widget.streak.keep-reviewing': 'واصل المراجعة للحفاظ على السلسلة',
  'home.widget.streak.reviewed-trades-in-a-row.one': 'صفقة تمت مراجعتها',
  'home.widget.streak.reviewed-trades-in-a-row.few':
    'صفقات متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-trades-in-a-row.many':
    'صفقة متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-trades-in-a-row.other':
    'صفقة متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-days-in-a-row.one': 'يوم تمت مراجعته',
  'home.widget.streak.reviewed-days-in-a-row.few': 'أيام متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-days-in-a-row.many': 'يومًا متتاليًا تمت مراجعته',
  'home.widget.streak.reviewed-days-in-a-row.other': 'يوم متتالي تمت مراجعته',
  'home.widget.streak.reviewed-weeks-in-a-row.one': 'أسبوع تمت مراجعته',
  'home.widget.streak.reviewed-weeks-in-a-row.few':
    'أسابيع متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-weeks-in-a-row.many':
    'أسبوعًا متتاليًا تمت مراجعته',
  'home.widget.streak.reviewed-weeks-in-a-row.other':
    'أسبوع متتالي تمت مراجعته',
  'home.widget.streak.reviewed-months-in-a-row.one': 'شهر تمت مراجعته',
  'home.widget.streak.reviewed-months-in-a-row.few':
    'أشهر متتالية تمت مراجعتها',
  'home.widget.streak.reviewed-months-in-a-row.many':
    'شهرًا متتاليًا تمت مراجعته',
  'home.widget.streak.reviewed-months-in-a-row.other': 'شهر متتالي تمت مراجعته',
  'home.widget.streak.missed-trades.one':
    'صفقات لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-trades.few':
    'صفقات لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-trades.many':
    'صفقات لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-trades.other':
    'صفقات لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-days.one': 'أيام لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-days.few': 'أيام لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-days.many':
    'أيام لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-days.other':
    'أيام لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-weeks.one':
    'أسابيع لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-weeks.few':
    'أسابيع لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-weeks.many':
    'أسابيع لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-weeks.other':
    'أسابيع لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-months.one':
    'أشهر لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-months.few':
    'أشهر لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-months.many':
    'أشهر لم تُراجَع منذ آخر مراجعة: {count}',
  'home.widget.streak.missed-months.other':
    'أشهر لم تُراجَع منذ آخر مراجعة: {count}',
  'trade-handoff.action.view-trades-count.one': 'عرض الصفقات ({count})',
  'trade-handoff.action.view-trades-count.few': 'عرض الصفقات ({count})',
  'trade-handoff.action.view-trades-count.many': 'عرض الصفقات ({count})',
  'trade-handoff.action.view-trades-count.other': 'عرض الصفقات ({count})',
  'trade-handoff.action.review-now': 'مراجعة الآن',
  'trade-handoff.action.open-period': 'افتح مراجعة {period}',
  'trade-handoff.review.creation-disabled':
    'تلك المراجعة غير موجودة وتم تعطيل إنشاء المراجعة تلقائيا.',
  'trade-handoff.review.open-failed': 'لم أتمكن من فتح تلك المراجعة.',
  'trade-handoff.trades.open-failed': 'لم أتمكن من فتح سجل الصفقات.',
  'trade-handoff.scope.label': 'عرض {trades} من آخر عملية على {accounts}',
  'trade-handoff.scope.exit': 'الخروج من عرض العملية',
  'trade-handoff.trade-count.one': 'عدد الصفقات: {count}',
  'trade-handoff.trade-count.few': 'عدد الصفقات: {count}',
  'trade-handoff.trade-count.many': 'عدد الصفقات: {count}',
  'trade-handoff.trade-count.other': 'عدد الصفقات: {count}',
  'trade-handoff.title.sync': 'اكتملت المزامنة',
  'trade-handoff.summary.import-complete': 'تم استيراد {trades}',
  'trade-handoff.summary.update-complete': 'تم تحديث {trades}',
  'trade-handoff.summary.update-partial': 'تم تحديث {trades} مع وجود مشكلات',
  'trade-handoff.summary.mixed-complete':
    'تم استيراد {imported} · تم تحديث {updated}',
  'trade-handoff.summary.mixed-partial':
    'تم استيراد {imported} · تم تحديث {updated}، مع وجود مشكلات',
  'trade-handoff.summary.import-partial': 'تم استيراد {trades} مع وجود مشكلات',
  'trade-handoff.summary.import-provider-partial':
    'تم استيراد {trades} · اكتملت المزامنة جزئيًا',
  'trade-handoff.summary.update-provider-partial':
    'تم تحديث {trades} · اكتملت المزامنة جزئيًا',
  'trade-handoff.summary.mixed-provider-partial':
    'تم استيراد {imported} · تم تحديث {updated} · اكتملت المزامنة جزئيًا',
  'trade-handoff.periods.choose': 'اختر فترة مراجعة أخرى',
  'trade-handoff.periods.recommended': 'موصى به',
  'trade-handoff.action.dismiss': 'إخفاء نتيجة العملية الأخيرة',
  'sample.action.try': 'تجربة دفتر التداول التجريبي',
  'sample.action.reset': 'إعادة ضبط العينة',
  'sample.popout.title': 'دفتر التداول التجريبي',
  'sample.popout.action.exit': 'الخروج من العينة',
  'sample.popout.description': 'التغييرات هنا للتدريب فقط.',
  'sample.popout.closed': 'تم حفظ دفتر الممارسة وإغلاقه.',
  'sample.popout.recovery': 'يحتاج دفتر التداول التجريبي إلى الاستعادة.',
  'sample.notice.sync-blocked':
    'أنت تعدّل بيانات العينة الخيالية، لذلك أُوقفت مزامنة الخادم مؤقتًا.',
  'sample.notice.folder-locked':
    'لا يمكن تغيير مجلد دفتر التداول أثناء تفعيل دفتر التداول التجريبي.',
  'sample.empty.description':
    'استكشف دفتر تداول خياليًا مليئًا بالأمثلة دون تغيير ملفات دفترك أو إعداداته.',
  'sample.progress.creating':
    'إنشاء دفتر التداول التجريبي: {completed} من أصل {total} عنصر',
  'sample.progress.removing':
    'إزالة نموذج دفتر التداول: {completed} من {total} العناصر',
  'sample.progress.verifying':
    'فحص دفتر التداول التجريبي: {completed} من أصل {total} عنصر',
  'sample.exit.title': 'هل تريد الخروج من دفتر التداول التجريبي؟',
  'sample.exit.remove-warning':
    'تؤدي الإزالة إلى حذف التعديلات داخل ملفات العينة التي تثبت ملكيتها في البيان. تُحفَظ الملفات التي لا يمكن إثبات تبعيتها للعينة.',
  'sample.exit.remove': 'الخروج والإزالة',
  'sample.reset.title': 'إعادة ضبط دفتر التداول التجريبي؟',
  'sample.reset.message':
    'يعيد هذا جميع ملفات العينة وإعداداتها الخاصة إلى حزمة البيانات الخيالية الأصلية.',
  'sample.reset.warning': 'ستُحذف تعديلاتك داخل دفتر التداول التجريبي.',
  'sample.collision.title': 'مجلد العينة موجود بالفعل',
  'sample.collision.message':
    'لن يكتب Journalit فوق المجلد الحالي. هل تريد إنشاء دفتر التداول التجريبي في «{path}» بدلًا من ذلك؟',
  'sample.collision.confirm': 'استخدم المجلد المتاح',
  'sample.notice.ready': 'دفتر التداول التجريبي جاهز.',
  'sample.notice.reset': 'استُعيد دفتر التداول التجريبي.',
  'sample.notice.reset-preserved':
    'استُعيد دفتر التداول التجريبي. حُفظ {count} من الملفات التي لم تثبت تبعيتها للعينة.',
  'sample.notice.removed': 'أُزيل دفتر التداول التجريبي.',
  'sample.notice.removed-preserved':
    'أُزيل دفتر التداول التجريبي. حُفظ {count} من الملفات التي لم تثبت تبعيتها للعينة.',
  'sample.notice.error': 'فشل عملية الدفتر النموذجي.',
  'command.open-sample-journal': 'افتح نموذج سجل التداول',
  'command.exit-sample-journal': 'الخروج من دفتر التداول التجريبي',
  'command.reset-sample-journal': 'إعادة ضبط دفتر التداول التجريبي',
  'sample.notice.busy':
    'هناك عملية أخرى على دفتر التداول التجريبي قيد التنفيذ بالفعل.',
  'account.prop-challenge.field.help-label': 'مساعدة: {field}',
  'account.prop-challenge.payout-rules.help.cycle':
    'يقيس الانتظار بأيام فتح الصفقات أو أيام بلوغ الحد الأدنى للربح الصافي أو الأيام التقويمية المنقضية. عدم وجود دورة يعطّل شرط الأيام هذا فقط.',
  'account.prop-challenge.payout-rules.help.days':
    'الأيام المطلوبة للدورة المختارة: أيام فتح الصفقات أو تحقيق ربح صافٍ كافٍ أو فترات كاملة من 24 ساعة.',
  'account.prop-challenge.payout-rules.help.daily-profit':
    'أدنى ربح محقق صافٍ يومي بعد التكاليف. تُجمع الصفقات وفق وقت نهاية يوم التداول. يجب أن يكون الحد أكبر من الصفر.',
  'account.prop-challenge.payout-rules.help.qualifying-days':
    'يضيف أيام بلوغ الربح إلى دورة الانتظار. يجب استيفاء الشرطين في دورة الدفع الحالية.',
  'account.prop-challenge.payout-rules.help.profitable-days':
    'عدد الأيام المختلفة التي يبلغ ربحها المحقق الصافي الحد الأدنى اليومي في الدورة الحالية.',
  'account.prop-challenge.payout-rules.help.anchor':
    'يبدأ الانتظار التقويمي من بداية الدورة أو أول فتح صفقة فيها. عند تفعيل إعادة الضبط، يبدأ السحب المسجل الدورة التالية.',
  'account.prop-challenge.payout-rules.help.elapsed-hours':
    'الساعات منذ أول فتح صفقة في الدورة الحالية. لا يبدأ المؤقت دون صفقة. اتركه فارغًا لتعطيل الشرط.',
  'account.prop-challenge.payout-rules.help.request-window':
    'يسمح بالطلبات يوميًا أو في الأيام المختارة حسب المنطقة الزمنية المحددة. تبقى الشروط الأخرى سارية.',
  'account.prop-challenge.payout-rules.help.time-zone':
    'المنطقة الزمنية لتحديد أيام الطلب المسموح بها، مثل America/New_York. لا تغيّر نهاية يوم التداول.',
  'account.prop-challenge.payout-rules.help.request-days':
    'أيام الأسبوع المسموح بها في المنطقة الزمنية المختارة. اختر يومًا واحدًا على الأقل.',
  'account.prop-challenge.payout-rules.help.minimum-balance':
    'الرصيد المطلوب قبل الدفع، وليس حد الرصيد لحساب الربح المتاح. تركه فارغًا يعطّل هذا الشرط.',
  'account.prop-challenge.payout-rules.help.cycle-profit':
    'الربح المحقق الصافي من التداول المطلوب في الدورة الحالية. لا تُحسب الإيداعات أو تعديلات الرصيد. الفراغ يعطّل الشرط.',
  'account.prop-challenge.payout-rules.help.profit-schedule':
    'أرباح دنيا تفصلها فواصل للدفعة الأولى والثانية وما يليهما. تحل محل الحد الأدنى الواحد لربح الدورة.',
  'account.prop-challenge.payout-rules.help.repeat-final':
    'يكرر آخر قيمة لأرقام الدفعات التي تتجاوز القائمة.',
  'account.prop-challenge.payout-rules.help.positive-cycle':
    'بعد أول دفعة مسجلة، يشترط ربحًا محققًا صافيًا للدورة أكبر من الصفر تمامًا.',
  'account.prop-challenge.payout-rules.help.consistency':
    'أكبر ربح يومي مقسوم على الربح المحقق الصافي للدورة. تخفض أيام الخسارة الإجمالي وقد تزيد النسبة. الفراغ يعطّل الحد.',
  'account.prop-challenge.payout-rules.help.consistency-schedule':
    'حدود نسبة أفضل يوم تفصلها فواصل لكل رقم دفعة. تحل محل حد الاتساق الواحد.',
  'account.prop-challenge.payout-rules.help.availability':
    'يحسب الربح القابل للطلب فوق رصيد بداية المرحلة أو الحد المختار. تظل النسب والحدود الأخرى سارية.',
  'account.prop-challenge.payout-rules.help.balance-floor':
    'الرصيد المستبعد من الربح المتاح. تطبق نسبة المبلغ المتاح على الزيادة فقط، ولا يغيّر ذلك قاعدة التراجع.',
  'account.prop-challenge.payout-rules.help.balance-floor-first-payouts':
    'عدد السحوبات التي ينطبق عليها الحد الأدنى للرصيد. السحوبات اللاحقة يحدها حد التراجع فقط. اتركه فارغًا لتطبيق الحد الأدنى على كل سحب.',
  'account.prop-challenge.payout-rules.help.below-floor-allowance':
    'بعد أن يبلغ الرصيد الحد الأدنى، يمكن لطلب أن ينزل به تحت الحد الأدنى بما لا يتجاوز هذا المبلغ. اتركه فارغًا لعدم السماح بأي هامش.',
  'account.prop-challenge.payout-rules.help.request-percent':
    'النسبة القابلة للطلب من الرصيد فوق الحد المختار. قد تقللها حدود الطلب والربح الجديد.',
  'account.prop-challenge.payout-rules.help.minimum-request':
    'أصغر طلب دفع مسموح. يجب أن يبلغ المبلغ المتاح المحسوب هذا الحد أيضًا.',
  'account.prop-challenge.payout-rules.help.maximum':
    'حد ثابت أو للدفعة الأولى فقط أو حسب رقم الدفعة أو نسبة من ربح الدورة. بلا حد أقصى يزيل هذا الحد فقط.',
  'account.prop-challenge.payout-rules.help.maximum-amount':
    'أكبر طلب إجمالي قبل تقسيم الأرباح. قد يقلله الربح المتاح والحدود الأخرى.',
  'account.prop-challenge.payout-rules.help.maximum-first-payouts':
    'عدد السحوبات التي يحدها هذا الحد الأقصى. السحوبات اللاحقة لا يحدها هذا الإعداد. اتركه فارغًا لتحديد كل سحب.',
  'account.prop-challenge.payout-rules.help.first-maximum':
    'حد إجمالي للدفعة الأولى في المرحلة فقط. يزول بعد ذلك، مع بقاء الحدود الأخرى.',
  'account.prop-challenge.payout-rules.help.maximum-schedule':
    'حدود إجمالية تفصلها فواصل لكل دفعة. دون تكرار القيمة الأخيرة، يكون حد الدفعات اللاحقة غير المدرجة صفرًا.',
  'account.prop-challenge.payout-rules.help.maximum-percent':
    'يحد الطلب الإجمالي بهذه النسبة من ربح التداول المحقق الصافي للدورة. يختلف عن نسبة السحب من الرصيد.',
  'account.prop-challenge.payout-rules.help.lifetime-days':
    'إجمالي الأيام المؤهلة طوال المرحلة الممولة لتفعيل إتاحة وحدود طلب جديدة. إعادة ضبط الدورة لا تمسح هذا العدد.',
  'account.prop-challenge.payout-rules.help.split-model':
    'حصة ثابتة أو نسب تتغير بحسب إجمالي الدفعات المتراكمة أو الربح الكلي للحساب. التقسيم يحدد ما تستلمه وليس حد الطلب.',
  'account.prop-challenge.payout-rules.help.trader-share':
    'نسبة الطلب الإجمالي المدفوعة للمتداول بهذا المعدل. الباقي للشركة.',
  'account.prop-challenge.payout-rules.help.cumulative-threshold':
    'إجمالي الدفعات المسجلة في المرحلة الذي يبدأ عنده المعدل اللاحق. يستخدم الطلب المتجاوز للعتبة المعدلين على الجزأين المناسبين.',
  'account.prop-challenge.payout-rules.help.maximum-payouts':
    'عدد الدفعات المسجلة المسموح بها في المرحلة. عند بلوغه تُمنع الدفعات التالية. الفراغ يزيل حد العدد.',
  'account.prop-challenge.payout-rules.help.maximum-outcome':
    'بعد آخر دفعة: متابعة أو إنهاء الحساب أو تقدم المرحلة أو أهلية مراجعة الحساب الحقيقي. الأهلية ليست موافقة تلقائية.',
  'account.prop-challenge.payout-rules.help.aftermath':
    'الرصيد والتراجع بعد دفعة مسجلة: خصم الطلب، أو خصمه وتثبيت الحد، أو إعادة الرصيد والتراجع إلى البداية.',
  'account.prop-challenge.payout-rules.help.drawdown-floor':
    'حد التراجع المثبت بعد الدفع عند اختيار هذا الإجراء. يجب أن يظل الرصيد المتبقي أعلى منه.',
  'account.prop-challenge.payout-rules.help.first-exempt':
    'في أول دفعة بالمرحلة يُعامل الحد الأدنى لربح الدورة كصفر: يجب ألا يكون الربح المحقق الصافي للدورة سالبًا. تبقى الشروط الأخرى سارية.',
  'account.prop-challenge.payout-rules.help.reset-cycle':
    'يعيد ضبط الأيام والأرباح اليومية وربح الدورة والاتساق بعد دفعة مسجلة. يحتفظ بالأيام المؤهلة لكل المرحلة؛ المعاينة لا تعيد ضبط شيء.',
  'actions.value.cleared': 'تم المسح',
  'actions.trade.set.account_id': 'الحساب: {value}',
  'actions.trade.set.setup_id': 'الإعداد: {value}',
  'actions.trade.set.setup_ids': 'الإعدادات: {value}',
  'actions.trade.review-answer.set': 'إجابة مراجعة الصفقة: {question}',
  'actions.trade.review-answer.clear': 'مسح إجابة مراجعة الصفقة: {question}',
  'actions.trade.set.stop_loss': 'وقف الخسارة: {value}',
  'actions.trade.thesis.set': 'تحديث الأطروحة',
  'actions.trade.thesis.clear': 'إزالة الأطروحة',
  'actions.trade.reviewed.mark': 'وضع علامة كمُراجَع',
  'actions.trade.reviewed.unmark': 'وضع علامة كغير مُراجَع',
  'actions.trade.notes.set': 'استبدال الملاحظات',
  'actions.trade.rating.set': 'التقييم: {value}/5',
  'actions.trade.rating.clear': 'إزالة التقييم',
  'actions.trade.stop-losses': 'أوامر وقف الخسارة: {value}',
  'actions.trade.stop-losses.clear': 'إزالة أوامر وقف الخسارة',
  'actions.trade.take-profits': 'أهداف جني الأرباح: {value}',
  'actions.trade.take-profits.clear': 'إزالة أهداف جني الأرباح',
  'actions.trade.set.take_profit': 'جني الأرباح: {value}',
  'actions.trade.set.risk_amount': 'مبلغ المخاطرة: {value}',
  'actions.trade.add-tags': 'إضافة وسوم: {labels}',
  'actions.trade.remove-tags': 'إزالة وسوم: {labels}',
  'actions.trade.add-mistakes': 'إضافة أخطاء: {labels}',
  'actions.trade.remove-mistakes': 'إزالة أخطاء: {labels}',
  'actions.review.summary': 'استبدال الملخص',
  'actions.review.target.day': 'المراجعة اليومية {date}',
  'actions.review.target.week': 'المراجعة الأسبوعية {date}',
  'actions.review.target.month': 'المراجعة الشهرية {date}',
  'actions.review.target.quarter': 'المراجعة الربعية {date}',
  'actions.review.target.year': 'المراجعة السنوية {date}',
  'agent-requests.deny': 'رفض',
  'agent-requests.approve': 'موافقة',
  'actions.options.catalog.tags': 'الوسوم',
  'actions.options.catalog.mistakes': 'الأخطاء',
  'actions.options.catalog.account_types': 'أنواع الحسابات',
  'actions.options.catalog.events': 'الأحداث',
  'actions.options.create': 'إنشاء: {labels}',
  'actions.options.set-color': 'تعيين لون {value}',
  'actions.options.clear-color': 'إزالة لون {value}',
  'actions.options.update-style': 'تحديث نمط {value}',
  'actions.options.rename.one':
    'إعادة تسمية {source} إلى {target} في {count} ملاحظة',
  'actions.options.rename.other':
    'إعادة تسمية {source} إلى {target} في {count} ملاحظة',
  'actions.options.rename-account-type.one':
    'إعادة تسمية {source} إلى {target} لـ {count} حساب',
  'actions.options.rename-account-type.other':
    'إعادة تسمية {source} إلى {target} لـ {count} حساب',
  'actions.options.merge.one': 'دمج {source} في {target} في {count} ملاحظة',
  'actions.options.merge.other': 'دمج {source} في {target} في {count} ملاحظة',
  'actions.options.delete.one': 'حذف {value} من {count} ملاحظة',
  'actions.options.delete.other': 'حذف {value} من {count} ملاحظة',
  'actions.options.delete-entry': 'حذف {value}',
  'actions.options.move': 'نقل {value} قبل {before}',
  'actions.options.move-last': 'نقل {value} إلى النهاية',
  'actions.configuration.target.settings': 'الإعدادات',
  'actions.configuration.target.dashboard_layouts': 'تخطيطات لوحة المعلومات',
  'actions.configuration.target.home_layouts': 'تخطيطات الصفحة الرئيسية',
  'actions.configuration.target.review_templates': 'قوالب المراجعة',
  'actions.configuration.target.session_workflows': 'مسارات عمل الجلسة',
  'actions.configuration.settings': 'تغيير {count} من الإعدادات',
  'actions.configuration.create': 'إنشاء {name}',
  'actions.configuration.duplicate': 'إنشاء {name} كنسخة',
  'actions.configuration.replace': 'استبدال {name}',
  'actions.configuration.rename': 'إعادة التسمية إلى {name}',
  'actions.configuration.delete': 'حذف {name}',
  'actions.configuration.delete-question.one':
    'حذف «{name}» ومواضعه ({count}) {workflows}',
  'actions.configuration.delete-question.other':
    'حذف «{name}» ومواضعه ({count}) {workflows}',
  'actions.configuration.delete-question-workflows.one':
    'في مسارات العمل ({count})',
  'actions.configuration.delete-question-workflows.other':
    'في مسارات العمل ({count})',
  'actions.configuration.delete-question-unused':
    'حذف «{name}» (غير مستخدم في أي مسار عمل)',
  'actions.configuration.set-active': 'جعل {name} التخطيط النشط',
  'actions.configuration.set-goal': 'تعيين {goal}',
  'actions.configuration.set-default': 'تغيير قالب {type} الافتراضي',
  'actions.configuration.reset-default': 'استخدام قالب {type} المدمج افتراضيًا',
  'actions.setup.target': 'الإعداد {name}',
  'actions.setup.update': 'تحديث: {fields}',
  'actions.setup.field.status': 'الحالة',
  'actions.setup.field.direction': 'الاتجاه',
  'actions.setup.field.color': 'اللون',
  'actions.setup.field.tags': 'الوسوم',
  'actions.setup.field.preferred_sessions': 'الجلسات المفضلة',
  'actions.setup.field.preferred_timeframes': 'الأطر الزمنية المفضلة',
  'actions.setup.field.preferred_tickers': 'الرموز المفضلة',
  'actions.setup.field.playbook': 'دليل التداول',
  'actions.setup.field.rules': 'القواعد',
  'actions.setup.field.linked_notes': 'الملاحظات المرتبطة',
  'actions.mistake.target': 'الخطأ {name}',
  'actions.mistake.update': 'تحديث: {fields}',
  'actions.mistake.field.status': 'الحالة',
  'actions.mistake.field.color': 'اللون',
  'actions.mistake.field.tags': 'الوسوم',
  'actions.mistake.field.plan_items': 'خطة التعافي',
  'actions.mistake.field.notes': 'الملاحظات',
  'actions.mistake.field.linked_notes': 'الملاحظات المرتبطة',
  'actions.trade.set.direction': 'الاتجاه: {value}',
  'actions.trade.set.direct_pnl': 'الربح/الخسارة المباشرة: {value}',
  'actions.trade.set.commission': 'العمولة: {value}',
  'actions.trade.set.fees': 'الرسوم: {value}',
  'actions.trade.set.swap': 'المبادلة: {value}',
  'actions.trade.executions': 'استبدال التنفيذات: {entries}، {exits}',
  'actions.trade.set.missed_reason': 'سبب تفويت الصفقة: {value}',
  'actions.trade.set.exit_reason': 'سبب الخروج: {value}',
  'actions.trade.set.instrument': 'الأداة: {value}',
  'actions.trade.set.asset_type': 'نوع الأصل: {value}',
  'actions.trade.set.option': 'الخيار: {value}',
  'actions.trade.set.entry_time': 'وقت الدخول: {value}',
  'actions.trade.set.exit_time': 'وقت الخروج: {value}',
  'actions.trade.set.commission_type': 'نوع العمولة: {value}',
  'actions.trade.set.rebate': 'استرداد العمولة: {value}',
  'actions.trade.set.currency': 'العملة: {value}',
  'actions.trade.set.fx_rate': 'سعر الصرف: {value}',
  'actions.trade.set.forex_conversion_rate': 'سعر تحويل الفوركس: {value}',
  'actions.trade.set.exchange': 'البورصة: {value}',
  'actions.trade.set.dollar_per_point': 'دولار لكل نقطة: {value}',
  'actions.trade.set.tick_size': 'حجم التيك: {value}',
  'actions.trade.set.tick_value': 'قيمة التيك: {value}',
  'actions.trade.set.lot_size': 'حجم اللوت: {value}',
  'actions.trade.set.pip_value': 'قيمة النقطة: {value}',
  'actions.trade.set.pip_size': 'حجم النقطة: {value}',
  'actions.trade.set.contract_size': 'حجم العقد: {value}',
  'actions.trade.set.leverage_ratio': 'نسبة الرافعة المالية: {value}',
  'actions.trade.set.mae': 'MAE: {value}',
  'actions.trade.set.mfe': 'MFE: {value}',
  'actions.trade.set.mae_price': 'سعر MAE: {value}',
  'actions.trade.set.mfe_price': 'سعر MFE: {value}',
  'actions.trade.set.unrealized_price_snapshot': 'السعر غير المحقق: {value}',
  'actions.trade.remove-executions':
    'إزالة التنفيذات؛ الإبقاء على الربح/الخسارة المباشرة',
  'actions.trade.ideal-exits': 'المخارج المثالية: {value}',
  'actions.trade.ideal-exits.clear': 'إزالة المخارج المثالية',
  'actions.trade.dividends': 'توزيعات الأرباح: {value}',
  'actions.trade.dividends.clear': 'إزالة توزيعات الأرباح',
  'actions.trade.create.result-only':
    'إنشاء {type}: {direction} {instrument}، النتيجة {pnl}',
  'actions.trade.create':
    'إنشاء {type}: {direction} {instrument}، {entries}، {exits}',
  'actions.trade.create.new-instrument': 'إضافة {instrument} إلى الأدوات',
  'actions.trade.set-type': 'تغيير النوع: من {source} إلى {target}',
  'actions.trade.delete': 'نقل ملاحظة الصفقة إلى سلة المهملات',
  'actions.trade.repair-property': 'إصلاح الخاصية: {name}',
  'actions.trade.custom-fields': 'الحقول المخصصة: {labels}',
  'actions.custom-field.create': 'إنشاء الحقل {label} ({type})',
  'actions.custom-field.field.label': 'التسمية',
  'actions.custom-field.field.options': 'الخيارات',
  'actions.custom-field.field.validation': 'التحقق',
  'actions.custom-field.field.placeholder': 'النص النائب',
  'actions.custom-field.field.helper_text': 'نص المساعدة',
  'actions.custom-field.field.allow_create_options': 'خيارات جديدة من الصفقات',
  'actions.custom-field.order-target': 'الحقول المخصصة',
  'actions.custom-field.reorder': 'الترتيب الجديد: {labels}',
  'actions.dashboard-comparison.create': 'حفظ المقارنة {comparison}',
  'actions.dashboard-comparison.field.name': 'الاسم',
  'actions.dashboard-comparison.field.a': 'الفلتر A',
  'actions.dashboard-comparison.field.b': 'الفلتر B',
  'actions.verified-share.revoke': 'سحب صفحة التحقق العامة من الجميع',
  'actions.dashboard-comparison.delete': 'إزالة من قائمة فلاتر لوحة المعلومات',
  'actions.session-log-tag.create': 'إنشاء الوسم {short} {label}',
  'actions.session-log-tag.field.label': 'الاسم',
  'actions.session-log-tag.field.short_label': 'التسمية المختصرة',
  'actions.session-log-tag.field.color': 'اللون',
  'actions.session-log-tag.field.requires_resolution': 'يحتاج إلى تصنيف',
  'actions.session-log-tag.field.lesson': 'وسم درس',
  'actions.session-log-tag.delete-alert-rule':
    'تحتسب قاعدة تنبيه سجل الجلسة هذا الوسم',
  'actions.custom-field.delete.one':
    'حذف الحقل؛ عدد الصفقات التي تحتفظ بقيمها: {count}',
  'actions.custom-field.delete.other':
    'حذف الحقل؛ عدد الصفقات التي تحتفظ بقيمها: {count}',
  'actions.session-log-tag.delete.one':
    'إزالة الوسم من المحرر؛ عدد أيام سجل الجلسة التي تحتفظ به: {count}',
  'actions.session-log-tag.delete.other':
    'إزالة الوسم من المحرر؛ عدد أيام سجل الجلسة التي تحتفظ به: {count}',
  'actions.review.answers.one': 'الإجابة عن الأسئلة: {count}',
  'actions.review.answers.other': 'الإجابة عن الأسئلة: {count}',
  'actions.review.goals.one': 'تعيين الأهداف: {count}',
  'actions.review.goals.other': 'تعيين الأهداف: {count}',
  'actions.review.checklist.one': 'تعيين عناصر قائمة التحقق: {count}',
  'actions.review.checklist.other': 'تعيين عناصر قائمة التحقق: {count}',
  'actions.review.key-levels':
    'تعيين المستويات الرئيسية: دعم {support}، مقاومة {resistance}',
  'actions.review.key-level-groups': 'تعيين المستويات الرئيسية لـ {groups}',
  'actions.review.grade.mental': 'التقييم الذهني: {value}',
  'actions.review.grade.technical': 'التقييم الفني: {value}',
  'actions.review.reviewed': 'وضع علامة تمت المراجعة',
  'actions.review.not-reviewed': 'وضع علامة لم تتم المراجعة',
  'actions.review.session-log.add.one': 'إضافة إدخالات إلى سجل الجلسة: {count}',
  'actions.review.session-log.add.other':
    'إضافة إدخالات إلى سجل الجلسة: {count}',
  'actions.review.session-log.update': 'تحديث إدخال في سجل الجلسة: {fields}',
  'actions.review.session-log.field.time': 'الوقت',
  'actions.review.session-log.field.tag_id': 'الوسم',
  'actions.review.session-log.field.text': 'النص',
  'actions.review.session-log.field.resolved': 'التصنيف',
  'actions.review.session-log.delete': 'حذف إدخال من سجل الجلسة',
  'actions.review.images.add.one': 'إضافة صور: {count}',
  'actions.review.images.add.other': 'إضافة صور: {count}',
  'actions.review.images.remove.one': 'إزالة صور: {count}',
  'actions.review.images.remove.other': 'إزالة صور: {count}',
  'actions.images.annotate.one': 'تغيير وسوم أو ملاحظات الصور: {count}',
  'actions.images.annotate.other': 'تغيير وسوم أو ملاحظات الصور: {count}',
  'actions.review.key-events.add.one': 'إضافة أحداث رئيسية: {count}',
  'actions.review.key-events.add.other': 'إضافة أحداث رئيسية: {count}',
  'actions.review.key-events.update': 'تحديث الحدث الرئيسي {name}',
  'actions.review.key-events.delete': 'حذف الحدث الرئيسي {name}',
  'actions.review.day-trade-fields.set.one':
    'تعيين حقول اليوم وتحديث الصفقات: {count}',
  'actions.review.day-trade-fields.set.other':
    'تعيين حقول اليوم وتحديث الصفقات: {count}',
  'actions.session.unplanned.start': 'بدء جلسة غير مخططة: {reason}',
  'actions.session.unplanned.stop': 'إيقاف الجلسة غير المخططة',
  'actions.account.create':
    'إنشاء حساب {type} بعملة {currency} برصيد افتتاحي {balance}',
  'actions.account.field.account_type': 'النوع',
  'actions.account.field.currency': 'العملة',
  'actions.account.field.created_date': 'تاريخ البدء',
  'actions.account.field.initial_balance': 'الرصيد الافتتاحي',
  'actions.account.field.live_balance': 'الرصيد الفعلي',
  'actions.account.field.drawdown': 'التراجع',
  'actions.account.field.profit_target': 'هدف الربح',
  'actions.account.field.monthly_cost': 'التكلفة الشهرية',
  'actions.account.field.copy_trading': 'نسخ التداول',
  'actions.account.rename': 'إعادة التسمية إلى {name}',
  'actions.account.rename-trades.one': 'تحديث الصفقات التي تشير إليه: {count}',
  'actions.account.rename-trades.other':
    'تحديث الصفقات التي تشير إليه: {count}',
  'actions.account.delete': 'حذف الحساب',
  'actions.account.transaction.deposit':
    'تسجيل إيداع بقيمة {amount} بتاريخ {date}',
  'actions.account.transaction.withdrawal':
    'تسجيل سحب بقيمة {amount} بتاريخ {date}',
  'actions.account.transaction.delete-deposit':
    'حذف الإيداع بقيمة {amount} بتاريخ {date}',
  'actions.account.transaction.delete-withdrawal':
    'حذف السحب بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.advance': 'اجتياز {from} وبدء {to}',
  'actions.prop-challenge.conclude': 'اجتياز {phase} وإنهاء التحدي كناجح',
  'actions.prop-challenge.account-type': 'نقل الحساب إلى {type}',
  'actions.prop-challenge.fail': 'تمييز {phase} والتحدي كفاشلين',
  'actions.prop-challenge.reopen': 'إعادة فتح {phase}',
  'actions.prop-challenge.cost.purchase':
    'تسجيل شراء بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.cost.reset':
    'تسجيل رسوم إعادة ضبط بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.cost.activation':
    'تسجيل رسوم تفعيل بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.cost.other':
    'تسجيل تكلفة بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.cost.delete':
    'حذف التكلفة بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.prior-payout.add':
    'تسجيل دفعة سابقة بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.prior-payout.delete':
    'حذف الدفعة السابقة بقيمة {amount} بتاريخ {date}',
  'actions.prop-challenge.floor.set':
    'تعيين حد التراجع إلى {floor} (هامش {remaining} قبل المخالفة)',
  'actions.prop-challenge.floor.replaces':
    'يحل محل الحد البالغ {floor} الذي عُيّن قبل تغيّر الرصيد',
  'actions.prop-challenge.floor.remove':
    'إزالة حد التراجع البالغ {floor}؛ يعود الحد إلى {restored}',
  'actions.prop-challenge.floor.remove-fails':
    'سيؤدي هذا إلى فشل المرحلة: لامس الرصيد الحد السابق في {date}',
  'actions.prop-challenge.configure.create.one':
    'إعداد {name} بعدد مراحل: {count}',
  'actions.prop-challenge.configure.create.other':
    'إعداد {name} بعدد مراحل: {count}',
  'actions.prop-challenge.configure.update.one':
    'تحديث {name}: المراحل ({count}) وقواعدها',
  'actions.prop-challenge.configure.update.other':
    'تحديث {name}: المراحل ({count}) وقواعدها',
  'actions.prop-challenge.configure.remove-phase':
    'إزالة المرحلة المعلقة {phase}',
  'agent-history.title': 'أحدث تغييرات الوكلاء',
  'agent-history.empty':
    'تظهر هنا التغييرات التي يجريها وكلاء الذكاء الاصطناعي على هذا الجهاز.',
  'agent-history.undo': 'تراجع',
  'agent-history.undone': 'تم التراجع',
  'agent-history.undone-notice': 'تم التراجع عن تغيير الوكيل.',
  'agent-history.undo-failed':
    'تعذّر التراجع عن جزء من هذا التغيير لأنه عُدّل لاحقًا.',
  'agent-history.undo-in-use':
    'تعذّر التراجع عن جزء من هذا التغيير لأن العنصر أصبح مستخدمًا في يومياتك.',
  'agent-history.partly-applied': 'طُبّق جزء فقط من هذا التغيير.',
  'agent-history.not-applied': 'لم يُطبَّق هذا التغيير.',
  'agent-action.title.trade.create': 'إنشاء صفقة',
  'agent-action.title.trade.update': 'تحديث الصفقة',
  'agent-action.title.trade.set_type': 'تغيير نوع الصفقة',
  'agent-action.title.trade.delete': 'حذف الصفقة',
  'agent-action.title.trade.repair_properties': 'إصلاح خصائص ملاحظة الصفقة',
  'agent-action.title.review.create': 'إنشاء مراجعة',
  'agent-action.title.review.update': 'تحديث المراجعة',
  'agent-action.title.review.add_session_log_entries':
    'إضافة إدخالات إلى سجل الجلسة',
  'agent-action.title.review.update_session_log_entry':
    'تحديث إدخال في سجل الجلسة',
  'agent-action.title.review.delete_session_log_entry':
    'حذف إدخال من سجل الجلسة',
  'agent-action.title.trade.add_images': 'إضافة صور إلى الصفقة',
  'agent-action.title.trade.remove_images': 'إزالة صور من الصفقة',
  'agent-action.title.review.add_images': 'إضافة صور إلى المراجعة',
  'agent-action.title.review.set_image_annotations':
    'تعيين وسوم وملاحظات صور المراجعة',
  'agent-action.title.trade.set_image_annotations':
    'تعيين وسوم وملاحظات صور الصفقة',
  'agent-action.title.review.add_key_events': 'إضافة أحداث رئيسية',
  'agent-action.title.review.update_key_event': 'تحديث حدث رئيسي',
  'agent-action.title.review.delete_key_event': 'حذف حدث رئيسي',
  'agent-action.title.review.set_day_trade_fields': 'تعيين حقول صفقات اليوم',
  'agent-action.title.session.start_unplanned': 'بدء جلسة غير مخططة',
  'agent-action.title.session.stop_unplanned': 'إيقاف جلسة غير مخططة',
  'agent-action.title.review.remove_images': 'إزالة صور من المراجعة',
  'agent-action.title.tag.create': 'إنشاء وسوم',
  'agent-action.title.tag.set_color': 'تعيين لون الوسم',
  'agent-action.title.tag.clear_color': 'مسح لون الوسم',
  'agent-action.title.tag.rename': 'إعادة تسمية الوسم',
  'agent-action.title.tag.merge': 'دمج الوسوم',
  'agent-action.title.tag.delete': 'حذف الوسم',
  'agent-action.title.mistake.create': 'إنشاء أخطاء',
  'agent-action.title.mistake.rename': 'إعادة تسمية الخطأ',
  'agent-action.title.mistake.merge': 'دمج الأخطاء',
  'agent-action.title.mistake.delete': 'حذف الخطأ',
  'agent-action.title.mistake.update': 'تحديث صفحة الخطأ',
  'agent-action.title.account_type.create': 'إنشاء أنواع حسابات',
  'agent-action.title.account_type.rename': 'إعادة تسمية نوع الحساب',
  'agent-action.title.account_type.move': 'نقل نوع الحساب',
  'agent-action.title.account_type.delete': 'حذف نوع الحساب',
  'agent-action.title.event.create': 'إنشاء أحداث',
  'agent-action.title.event.update_style': 'تحديث نمط الحدث',
  'agent-action.title.event.rename': 'إعادة تسمية الحدث',
  'agent-action.title.event.merge': 'دمج الأحداث',
  'agent-action.title.event.delete': 'حذف الحدث',
  'agent-action.title.settings.set_analytics_calculation':
    'تعيين طريقة حساب التحليلات',
  'agent-action.title.settings.set_date_time_display':
    'تعيين عرض التاريخ والوقت',
  'agent-action.title.settings.set_display_preferences': 'تعيين تفضيلات العرض',
  'agent-action.title.settings.set_trading_day': 'تعيين يوم التداول',
  'agent-action.title.settings.set_risk_display': 'تعيين المخاطرة والعرض',
  'agent-action.title.settings.set_break_even': 'تعيين حد التعادل',
  'agent-action.title.settings.set_trade_entry': 'تعيين تفضيلات إدخال الصفقات',
  'agent-action.title.settings.set_review_automation': 'تعيين أتمتة المراجعات',
  'agent-action.title.settings.set_economic_calendar':
    'تعيين استيراد التقويم الاقتصادي',
  'agent-action.title.settings.set_session_schedule': 'تعيين جدول الجلسات',
  'agent-action.title.dashboard_layout.create': 'إنشاء تخطيط للوحة المعلومات',
  'agent-action.title.dashboard_layout.duplicate': 'نسخ تخطيط لوحة المعلومات',
  'agent-action.title.dashboard_layout.update': 'استبدال تخطيط لوحة المعلومات',
  'agent-action.title.dashboard_layout.rename':
    'إعادة تسمية تخطيط لوحة المعلومات',
  'agent-action.title.dashboard_layout.delete': 'حذف تخطيط لوحة المعلومات',
  'agent-action.title.dashboard_layout.set_active':
    'تعيين تخطيط لوحة المعلومات النشط',
  'agent-action.title.home_layout.create': 'إنشاء تخطيط للصفحة الرئيسية',
  'agent-action.title.home_layout.duplicate': 'نسخ تخطيط الصفحة الرئيسية',
  'agent-action.title.home_layout.update': 'استبدال تخطيط الصفحة الرئيسية',
  'agent-action.title.home_layout.rename': 'إعادة تسمية تخطيط الصفحة الرئيسية',
  'agent-action.title.home_layout.delete': 'حذف تخطيط الصفحة الرئيسية',
  'agent-action.title.home_layout.set_active':
    'تعيين تخطيط الصفحة الرئيسية النشط',
  'agent-action.title.home_goal.set': 'تعيين هدف الصفحة الرئيسية',
  'agent-action.title.review_template.create': 'إنشاء قالب مراجعة',
  'agent-action.title.review_template.duplicate': 'نسخ قالب المراجعة',
  'agent-action.title.review_template.update': 'استبدال قالب المراجعة',
  'agent-action.title.review_template.delete': 'حذف قالب المراجعة',
  'agent-action.title.review_template.set_default':
    'تعيين قالب المراجعة الافتراضي',
  'agent-action.title.session_workflow.create': 'إنشاء مسار عمل للجلسة',
  'agent-action.title.session_workflow.update': 'استبدال مسار عمل الجلسة',
  'agent-action.title.session_workflow.delete': 'حذف مسار عمل الجلسة',
  'agent-action.title.session_workflow.delete_question':
    'حذف سؤال الجلسة من المكتبة',
  'agent-action.title.setup.create': 'إنشاء إعداد',
  'agent-action.title.setup.update': 'تحديث الإعداد',
  'agent-action.title.setup.rename': 'إعادة تسمية الإعداد',
  'agent-action.title.setup.delete': 'حذف الإعداد',
  'agent-action.title.custom_field.create': 'إنشاء حقل مخصص',
  'agent-action.title.custom_field.update': 'تحديث الحقل المخصص',
  'agent-action.title.custom_field.delete': 'حذف الحقل المخصص',
  'agent-action.title.custom_field.reorder': 'إعادة ترتيب الحقول المخصصة',
  'agent-action.title.dashboard_comparison.create': 'حفظ مقارنة لوحة المعلومات',
  'agent-action.title.dashboard_comparison.update':
    'تحديث مقارنة لوحة المعلومات',
  'agent-action.title.verified_share.revoke': 'إلغاء الرابط الموثق',
  'agent-action.title.dashboard_comparison.delete': 'حذف مقارنة لوحة المعلومات',
  'agent-action.title.session_log_tag.create': 'إنشاء وسم لسجل الجلسة',
  'agent-action.title.session_log_tag.update': 'تحديث وسم سجل الجلسة',
  'agent-action.title.session_log_tag.delete': 'حذف وسم سجل الجلسة',
  'agent-action.title.account.create': 'إنشاء حساب',
  'agent-action.title.account.update': 'تحديث الحساب',
  'agent-action.title.account.rename': 'إعادة تسمية الحساب',
  'agent-action.title.account.delete': 'حذف الحساب',
  'agent-action.title.account.add_transaction': 'تسجيل إيداع أو سحب',
  'agent-action.title.account.delete_transaction': 'حذف إيداع أو سحب',
  'agent-action.title.prop_challenge.advance':
    'الانتقال إلى مرحلة التحدي التالية',
  'agent-action.title.prop_challenge.fail': 'وضع علامة فشل على التحدي',
  'agent-action.title.prop_challenge.reopen': 'إعادة فتح التحدي',
  'agent-action.title.prop_challenge.add_cost': 'تسجيل تكلفة التحدي',
  'agent-action.title.prop_challenge.delete_cost': 'حذف تكلفة التحدي',
  'agent-action.title.prop_challenge.add_prior_payout': 'تسجيل دفعة سابقة',
  'agent-action.title.prop_challenge.delete_prior_payout': 'حذف دفعة سابقة',
  'agent-action.title.prop_challenge.set_drawdown_floor': 'تعيين حد التراجع',
  'agent-action.title.prop_challenge.remove_drawdown_floor': 'إزالة حد التراجع',
  'agent-action.title.prop_challenge.configure': 'إعداد التحدي',
  'agent-history.undo-confirm.title': 'التراجع عن تغيير الوكيل؟',
  'agent-history.undo-confirm.message':
    'يتراجع Journalit عن هذا التغيير. يبقى ما عُدّل لاحقًا كما هو.',
  'agent-approval.eyebrow': 'طلب من وكيل ذكاء اصطناعي',
  'agent-approval.position': '{index} من {total}',
  'agent-approval.previous': 'الطلب السابق',
  'agent-approval.next': 'الطلب التالي',
  'agent-approval.hide': 'إخفاء الآن',
  'agent-approval.details': 'التفاصيل',
  'agent-approval.hide-details': 'إخفاء التفاصيل',
  'agent-approval.applying': 'تمت الموافقة. جارٍ التطبيق…',
  'agent-approval.applied': 'تمت الموافقة والتطبيق.',
  'agent-approval.partially-applied':
    'تمت الموافقة، لكن تعذّر إجراء بعض التغييرات. يمكن للوكيل معرفة أيها.',
  'agent-approval.failed':
    'تمت الموافقة، لكن تعذّر إجراء التغييرات. يمكن للوكيل معرفة السبب.',
  'agent-approval.denied': 'تم الرفض. لن يُجري الوكيل هذه التغييرات.',
  'agent-approval.expired':
    'انتهت صلاحية هذا الطلب. اطلب من الوكيل المحاولة مرة أخرى.',
  'agent-activity.title': 'نشاط وكلاء الذكاء الاصطناعي',
  'agent-activity.waiting': 'بانتظارك',
  'command.open-agent-activity': 'فتح نشاط وكلاء الذكاء الاصطناعي',
  'settings.mcp-access.title': 'MCP',
  'settings.mcp-access.description':
    'اسمح لتطبيقات الذكاء الاصطناعي التي تربطها بحسابك في Journalit، مثل Claude أو ChatGPT، بقراءة هذا المخزن وتحديثه عبر MCP.',
  'settings.mcp-access.loading': 'جارٍ تحميل وصول MCP…',
  'settings.mcp-access.unavailable':
    'وصول MCP غير متاح حاليًا. أعد فتح الإعدادات للمحاولة مرة أخرى.',
  'settings.mcp-access.toggle.label': 'تفعيل وصول MCP',
  'settings.mcp-access.toggle.description':
    'اجعل هذا المخزن متاحًا لتطبيقات الذكاء الاصطناعي التي توافق عليها في journalit.co.',
  'settings.mcp-access.status.label': 'الحالة',
  'settings.mcp-access.status.off': 'متوقف',
  'settings.mcp-access.status.off-detail':
    'لا يمكن لأي تطبيق ذكاء اصطناعي استخدام هذا المخزن. فعّله لتتمكن تطبيقات مثل Claude وChatGPT من قراءته وتحديثه، وستظهر هنا طريقة ربط أحدها.',
  'settings.mcp-access.status.connecting': 'جارٍ الاتصال',
  'settings.mcp-access.status.connecting-detail':
    'جارٍ تسجيل هذا المخزن في حسابك على Journalit.',
  'settings.mcp-access.status.connected': 'متصل',
  'settings.mcp-access.status.connected-detail':
    'يمكن لتطبيقات الذكاء الاصطناعي التي وافقت عليها استخدام هذا المخزن.',
  'settings.mcp-access.status.failed': 'غير متصل',
  'settings.mcp-access.status.lost-detail':
    'لم يعد Journalit يتعرّف على اتصال هذا المخزن، لذا لا يمكن لتطبيقات الذكاء الاصطناعي استخدامه. أعد الاتصال للسماح لها مجددًا.',
  'settings.mcp-access.status.update-detail':
    'لا يمكن لتطبيقات الذكاء الاصطناعي لديك استخدام هذا المخزن مع هذا الإصدار من Journalit. تحقّق من وجود تحديث لـ Journalit للسماح لها مجددًا.',
  'settings.mcp-access.failed.account-unavailable':
    'لا يمكن لحسابك في Journalit استخدام وصول MCP حاليًا.',
  'settings.mcp-access.failed.vault-limit-reached':
    'لم يعد في خطتك وصول MCP لمخزن آخر.',
  'settings.mcp-access.failed.vault-limit-move':
    'تطبيقات الذكاء الاصطناعي متصلة بمخزن آخر، "{vault}" (آخر استخدام: {lastUsed})، وقد بلغت خطتك حد المخازن.',
  'settings.mcp-access.failed.vault-limit-move-never-used':
    'تطبيقات الذكاء الاصطناعي متصلة بمخزن آخر، "{vault}" (لم يُستخدم قط)، وقد بلغت خطتك حد المخازن.',
  'settings.mcp-access.action.move-here':
    'نقل وصول الذكاء الاصطناعي إلى هذا المخزن',
  'settings.mcp-access.move.confirm-title':
    'نقل وصول الذكاء الاصطناعي إلى هذا المخزن؟',
  'settings.mcp-access.move.confirm-message':
    'ستتوقف تطبيقات الذكاء الاصطناعي المتصلة بـ"{vault}" عن العمل هناك. ستحتاج إلى إعادة توصيلها بهذا المخزن.',
  'settings.mcp-access.move.confirm': 'نقل وصول الذكاء الاصطناعي',
  'settings.mcp-access.failed.temporarily-unavailable':
    'وصول MCP غير متاح مؤقتًا. حاول مرة أخرى بعد قليل.',
  'settings.mcp-access.failed.settings-unavailable':
    'تعذّر حفظ إعداد وصول MCP في هذا المخزن. حاول مرة أخرى.',
  'settings.mcp-access.activity.description':
    'وافق على الطلبات المعلّقة وراجع تغييرات الوكلاء الأخيرة أو تراجع عنها.',
  'settings.mcp-access.activity.open': 'فتح',
  'settings.mcp-access.action.retry': 'إعادة المحاولة',
  'settings.mcp-access.action.reconnect': 'إعادة الاتصال',
  'settings.mcp-access.action.check-updates': 'التحقق من التحديثات',
  'settings.mcp-access.failed.sign-in-required':
    'سجّل الدخول إلى حسابك في Journalit، ثم حاول مجددًا.',
  'settings.mcp-access.failed.vault-identity':
    'تعذّر تحديد هوية هذه الخزنة. أعد تشغيل Obsidian، ثم حاول مجددًا.',
  'settings.mcp-access.failed.request-rejected':
    'تعذّر تسجيل هذه الخزنة. تحقّق من حسابك وحاول مجددًا.',
  'settings.mcp-access.failed.unexpected-response':
    'أرسل Journalit استجابة غير متوقعة. حاول مجددًا بعد قليل.',
  'settings.mcp-access.failed.rate-limited':
    'محاولات كثيرة جدًا. انتظر قليلًا قبل المحاولة مجددًا.',
  'settings.mcp-access.failed.connection':
    'تعذّر الاتصال بـ Journalit. تحقّق من اتصالك، ثم حاول مجددًا.',
  'settings.mcp-access.full-access.label': 'وصول كامل',
  'settings.mcp-access.full-access.description':
    'يسمح لوكلاء الذكاء الاصطناعي بإجراء أي تغيير دون سؤالك. عند إيقافه، تنتظر عمليات الحذف والدمج والتغييرات الكبيرة موافقتك.',
  'settings.mcp-access.full-access.warning':
    'مع الوصول الكامل، يستطيع الوكيل حذف وتعديل الصفقات والحسابات والمراجعات والإعدادات وإعادة كتابة ملاحظات كثيرة دون موافقتك. فعّله فقط للوكلاء الذين تثق بهم.',
  'settings.mcp-access.usage.label': 'الاستخدام الشهري',
  'settings.mcp-access.usage.loading': 'جارٍ تحميل الاستخدام…',
  'settings.mcp-access.usage.unavailable': 'الاستخدام غير متاح حاليًا.',
  'settings.mcp-access.usage.limited':
    'تم استخدام {consumed} من {limit} استدعاءً لأدوات الذكاء الاصطناعي هذا الشهر. يُعاد التعيين في {date}.',
  'settings.mcp-access.usage.unlimited':
    '{consumed} استدعاءً لأدوات الذكاء الاصطناعي هذا الشهر. يُعاد التعيين في {date}.',
  'settings.mcp-access.usage.reached':
    'تم استخدام جميع استدعاءات أدوات الذكاء الاصطناعي البالغة {limit} هذا الشهر. يُعاد التعيين في {date}.',
  'settings.mcp-access.usage.upgrade': 'ترقية',
  'settings.mcp-access.usage.not-counted':
    'لا تُحتسب عمليات الفحص والمعاينة والتنقل وعرض الصور والبحث في الوثائق.',
  'settings.mcp-access.usage.pro-offer':
    'رقِّ إلى Pro للحصول على مزيد من استدعاءات أدوات الذكاء الاصطناعي',
  'settings.mcp-access.connect.title': 'ربط تطبيق ذكاء اصطناعي',
  'settings.mcp-access.connect.url-label': 'عنوان URL لخادم MCP',
  'settings.mcp-access.connect.copy': 'نسخ',
  'settings.mcp-access.connect.copied': 'تم النسخ',
  'settings.mcp-access.connect.copy-failed': 'تعذّر النسخ',
  'settings.mcp-access.connect.copy-url': 'نسخ عنوان URL لخادم MCP',
  'settings.mcp-access.connect.copy-command': 'نسخ الأمر',
  'settings.mcp-access.connect.copy-config': 'نسخ الإعدادات',
  'settings.mcp-access.connect.opencode.add':
    'أضف هذا إلى إعدادات OpenCode V2 ‏(opencode.json):',
  'settings.mcp-access.connect.opencode.protocol':
    'استخدم "protocol": "auto"؛ يستخدم OpenCode بروتوكول MCP أقدم افتراضيًا.',
  'settings.mcp-access.connect.opencode.sign-in':
    'شغّل opencode mcp auth journalit، ثم سجّل الدخول إلى Journalit في متصفحك.',
  'settings.mcp-access.connect.app-label': 'تطبيق الذكاء الاصطناعي',
  'settings.mcp-access.connect.claude.open':
    'في Claude (الويب أو سطح المكتب)، افتح Customize ← Connectors.',
  'settings.mcp-access.connect.claude.add':
    'اختر + Add ← Add custom connector والصق عنوان URL لخادم MCP.',
  'settings.mcp-access.connect.chatgpt.open':
    'في ChatGPT على الويب، افتح Plugins (chatgpt.com/plugins).',
  'settings.mcp-access.connect.chatgpt.add':
    'اختر + ← Add custom MCP server، والصق عنوان URL لخادم MCP، ثم اختر OAuth.',
  'settings.mcp-access.connect.step.approve':
    'سجّل الدخول إلى Journalit ووافق على الوصول.',
  'settings.mcp-access.connect.claude-code.run': 'شغّل هذا الأمر في الطرفية:',
  'settings.mcp-access.connect.claude-code.sign-in':
    'في Claude Code، شغّل /mcp وسجّل الدخول إلى Journalit.',
  'settings.mcp-access.connect.sign-in-note':
    'سيفتح تطبيق الذكاء الاصطناعي journalit.co لتسجّل الدخول وتختار هذا المخزن.',
  'settings.mcp-access.connect.manage': 'إدارة التطبيقات المتصلة',
  'actions.options.rename-none': 'إعادة تسمية {source} إلى {target}',
  'actions.options.merge-none': 'دمج {source} في {target}',
  'actions.custom-field.delete-unused': 'حذف الحقل؛ لا توجد صفقات تحمل قيمة له',
  'actions.session-log-tag.delete-unused':
    'إزالة الوسم من المحرر؛ لا يستخدمه أي سجل جلسة',
  'actions.trade.entries.one': '{count} دخول',
  'actions.trade.entries.other': '{count} دخول',
  'actions.trade.exits.one': '{count} خروج',
  'actions.trade.exits.other': '{count} خروج',
  'agent-requests.changes.one': 'التغييرات: {count}',
  'agent-requests.changes.other': 'التغييرات: {count}',
  'agent-requests.kind-count': '{title} ×{count}',
  'widget.rollingBiasWinRate.name': 'معدل الفوز المتحرك حسب الاتجاه',
  'widget.rollingBiasWinRate.description':
    'معدل الفوز المتحرك للصفقات المتوافقة مع اتجاهك في السوق والمعاكسة له',
  'dashboard.rolling_bias.title': 'معدل الفوز المتحرك حسب الاتجاه',
  'dashboard.rolling_bias.last_trades': 'آخر {count} صفقة',
  'dashboard.rolling_bias.empty':
    'يلزم {count} صفقة مغلقة متوافقة مع اتجاهك أو معاكسة له. حدد اتجاهًا في DRC أو المراجعة الأسبوعية.',
  'dashboard.rolling_bias.window_filling': 'لا توجد صفقات كافية بعد',
  'dashboard.rolling_bias.tooltip_label': '{label} · آخر {count} صفقة',
  'dashboard.rolling_bias.before_period': 'صفقة قبل هذه الفترة',
  'dashboard.rolling_bias.with_value': 'مع الاتجاه: {value}',
  'dashboard.rolling_bias.against_value': 'عكس الاتجاه: {value}',
  'dashboard.rolling_bias.with_bias': 'مع الاتجاه',
  'dashboard.rolling_bias.against_bias': 'عكس الاتجاه',
  'dashboard.rolling_bias.before_period_legend': 'متقطع: صفقات سابقة',
  'widget.biasPnl.name': 'الربح والخسارة مع الاتجاه وضده',
  'widget.biasPnl.description':
    'إجمالي الربح والخسارة للصفقات مع اتجاهك وللصفقات ضده',
  'dashboard.bias_pnl.tooltip.trades': 'الصفقات: {count} · المتوسط {average}',
  'dashboard.bias_pnl.empty':
    'لا توجد صفقات باتجاه شراء أو بيع بعد. حدد اتجاهك في أداة الاتجاه اليومي في مراجعتك اليومية.',
  'widget.bias-check.question': 'هل تحقق اتجاهك؟',
  'widget.bias-check.outcome.played-out': 'تحقق',
  'widget.bias-check.outcome.mixed': 'جزئي',
  'widget.bias-check.outcome.not-played-out': 'لا',
  'widget.bias-check.row-aria': 'نتيجة الاتجاه لـ {row}',
  'widget.bias-check.save-failed': 'تعذر حفظ إجابتك. حاول مرة أخرى.',
  'templateEditor.widget.option.bias-check': 'اسأل إن تحقق الاتجاه',
  'widget.rolling-bias-win-rate.name': 'معدل الفوز المتحرك حسب الاتجاه',
  'widget.rolling-bias-win-rate.description':
    'معدل الفوز المتحرك للصفقات المتوافقة مع اتجاهك في السوق والمعاكسة له',
  'widget.rolling-bias-win-rate.empty':
    'لا توجد صفقات مع اتجاهك أو عكسه في هذه الفترة',
  'widget.rolling-bias-win-rate.week-starts': 'بداية الأسبوع',
  'widget.rolling-bias-win-rate.month-starts': 'بداية الشهر',
  'widget.rolling-bias-win-rate.quarter-starts': 'بداية الربع',
  'widget.rolling-bias-win-rate.year-starts': 'بداية السنة',
  'templateEditor.widget.rolling-bias-win-rate.window': 'النافذة',
  'tradelog.column.marketBias': 'الاتجاه',
  'tradelog.bias.with': 'مع · {bias}',
  'tradelog.bias.against': 'عكس · {bias}',
  'tradelog.bias.neutral-day': 'يوم محايد',
  'tradelog.bias.neutral-week': 'أسبوع محايد',
  'tradelog.bias.from-week': '{label} (أسبوع)',
  'tradelog.bias.tooltip.daily': 'الاتجاه اليومي: {bias}',
  'tradelog.bias.tooltip.weekly': 'الاتجاه الأسبوعي: {bias}',
  'tradelog.bias.cell.with': 'مع',
  'tradelog.bias.cell.against': 'عكس',
  'tradelog.bias.tooltip.with-daily': 'مع الاتجاه اليومي: {bias}',
  'tradelog.bias.tooltip.with-weekly': 'مع الاتجاه الأسبوعي: {bias}',
  'tradelog.bias.tooltip.against-daily': 'عكس الاتجاه اليومي: {bias}',
  'tradelog.bias.tooltip.against-weekly': 'عكس الاتجاه الأسبوعي: {bias}',
  'tradelog.bias.filter.with': 'مع الاتجاه',
  'tradelog.bias.filter.against': 'عكس الاتجاه',
  'tradelog.bias.filter.neutral': 'اتجاه محايد',
  'tradelog.bias.filter.none': 'بلا اتجاه',
  'filter.menu.market-bias': 'الاتجاه',
  'form.trade-type.planned': 'صفقة مخططة',
  'form.trade-type.planned-desc':
    'صفقة تخطط لتنفيذها. بدون خروج أو أرباح وخسائر، ولا تُحسب في إحصاءاتك',
  'planned-trade.badge': 'خطة',
  'planned-trade.form.section': 'تفاصيل الخطة',
  'planned-trade.form.planned-on': 'تاريخ التخطيط',
  'planned-trade.form.entry': 'الدخول المخطط',
  'planned-trade.form.entry-placeholder': 'سعر الدخول',
  'planned-trade.form.size': 'الحجم المخطط',
  'planned-trade.form.size-placeholder': 'اختياري',
  'planned-trade.form.trigger-placeholder':
    'ما الذي يجب أن يحدث لتنفيذ هذه الصفقة؟',
  'planned-trade.trigger': 'المحفّز',
  'planned-trade.metric.entry': 'الدخول',
  'planned-trade.metric.size': 'الحجم {size}',
  'planned-trade.metric.stop': 'الإيقاف',
  'planned-trade.metric.targets': 'الأهداف',
  'planned-trade.metric.r': 'R المخطط',
  'planned-trade.metric.r-subtitle': 'حتى الأهداف',
  'planned-trade.metric.reward': 'العائد',
  'planned-trade.metric.risking': 'بمخاطرة {amount}',
  'planned-trade.no-outcome': 'لا توجد نتيجة بعد',
  'planned-trade.reopen': 'إعادة الفتح',
  'planned-trade.pick-in-trade-log': 'اختر الصفقة في سجل الصفقات',
  'planned-trade.unlink-trade': 'إلغاء ربط {trade}',
  'planned-trade.pick.banner': 'اختر صفقة {plan}. حدد صفها لربطها.',
  'planned-trade.pick.back': 'العودة إلى الخطة',
  'planned-trade.pick.back-to-review': 'العودة إلى المراجعة',
  'planned-trade.pick.empty': 'لا توجد صفقة مطابقة بعد',
  'planned-trade.pick.empty-hint':
    'تُعرض فقط الصفقات غير المرتبطة التي لها رمز هذه الخطة واتجاهها منذ تاريخها. أضف الصفقة أدناه وستُربط بهذه الخطة.',
  'planned-trade.pick.add-trade': 'إضافة صفقة',
  'planned-trade.pick.show-all-unlinked': 'عرض كل الصفقات غير المرتبطة',
  'planned-trade.pick.link-failed': 'تعذر ربط الصفقة.',
  'planned-trade.pick.plan-missing': 'حُذفت الخطة، لذلك لم تُربط الصفقة.',
  'planned-trade.pick.empty-all-hint':
    'ليس لديك صفقات غير مرتبطة. أضف الصفقة أدناه وسيتم ربطها بهذه الخطة.',
  'planned-trade.pick.already-linked':
    '{trade} مرتبطة بالفعل بخطة أخرى. افتح تلك الخطة وأزل الرابط من شريط الخطة أولاً.',
  'planned-trade.notice.linked': 'تم ربط {trade} بالخطة',
  'planned-trade.linked.missed': 'صفقة فائتة',
  'planned-trade.status.open': 'مفتوحة',
  'planned-trade.status.taken': 'نُفذت',
  'planned-trade.status.missed': 'فائتة',
  'planned-trade.status.not-triggered': 'لم تتفعل',
  'planned-trade.status.cancelled': 'ملغاة',
  'planned-trade.status.not-triggered-short': 'لم تتفعل',
  'tradelog.planned-pnl': 'العائد المخطط',
  'planned-trade.notice.created': 'تم إنشاء الخطة',
  'planned-trade.notice.updated': 'تم تحديث الخطة',
  'planned-trade.notice.updated-unlinked':
    'تم تحديث الخطة، لكن {count} صفقة مرتبطة لا تزال تشير إلى الملاحظة القديمة. أعد ربطها من الصفقة.',
  'planned-trade.notice.outcome-failed': 'تعذّر تعيين النتيجة.',
  'planned-trade.validation.date-required':
    'اختر اليوم الذي كُتبت فيه هذه الخطة',
  'planned-trade.validation.size-needed':
    'أدخل حجمًا مخططًا لإغلاق الإيقافات أو الأهداف حسب الحجم',
  'planned-trade.validation.stop-below-entry':
    'ضع وقف الخسارة أسفل الدخول المخطط في صفقة الشراء',
  'planned-trade.validation.stop-above-entry':
    'ضع وقف الخسارة أعلى الدخول المخطط في صفقة البيع',
  'planned-trade.validation.target-above-entry':
    'ضع الهدف أعلى الدخول المخطط في صفقة الشراء',
  'planned-trade.validation.target-below-entry':
    'ضع الهدف أسفل الدخول المخطط في صفقة البيع',
  'planned-trade.button.add': 'إضافة خطة',
  'planned-trade.button.update': 'تحديث الخطة',
  'tradelog.type.planned': 'مخططة',
  'filter.plan.linked': 'مرتبطة بخطة',
  'filter.menu.plan-outcome': 'نتيجة الخطة',
  'planned-trade.plan': 'الخطة',
  'planned-trade.plan-field-desc': 'يربط الصفقة بالصفقة المخططة التي تنفذها.',
  'planned-trade.no-plan': 'بدون خطة',
  'planned-trade.deleted-plan-option': '{name} (محذوفة)',
  'planned-trade.notice.link-failed': 'تم الحفظ، لكن تعذّر ربط الخطة.',
  'planned-trade.vs.title': 'الخطة مقابل التنفيذ',
  'planned-trade.vs.desc': 'خطة مرتبطة بجانب ما فعلته الصفقة.',
  'planned-trade.vs.actual': 'الفعلي',
  'planned-trade.vs.difference': 'الفرق',
  'planned-trade.vs.plan-charts': 'مخططات الخطة · {count}',
  'planned-trade.vs.plan-chart-alt': 'مخطط الخطة {n}',
  'planned-trade.vs.charts': 'الرسوم البيانية',
  'planned-trade.vs.more-charts': 'عرض {count} رسوم بيانية أخرى للخطة',
  'planned-trade.vs.plan-deleted':
    'حُذفت الخطة المرتبطة، لذا لم تعد مخططاتها ومقارنة الخطة تظهر هنا.',
  'planned-trade.vs.remove-link': 'إزالة الرابط',
  'planned-trade.notice.unlink-failed': 'تعذّرت إزالة رابط الخطة.',
  'planned-trade.vs.as-planned': 'كما هو مخطط',
  'planned-trade.vs.different': 'مختلف',
  'planned-trade.vs.target': 'الهدف',
  'planned-trade.vs.target-n': 'الهدف {n}',
  'planned-trade.vs.size': 'الحجم',
  'planned-trade.vs.result': 'النتيجة',
  'planned-trade.vs.above-plan': '{amount} فوق الخطة',
  'planned-trade.vs.below-plan': '{amount} دون الخطة',
  'agent-action.title.trade.create_plan': 'إنشاء صفقة مخططة',
  'agent-action.title.trade.set_plan_outcome': 'تعيين نتيجة الصفقة المخططة',
  'agent-action.title.trade.update-plan': 'تحديث الصفقة المخططة',
  'agent-action.title.trade.delete-plan': 'حذف الصفقة المخططة',
  'actions.trade.create-plan': 'تخطيط {direction} {instrument} بتاريخ {date}',
  'actions.trade.plan-outcome': 'النتيجة: {outcome}',
  'actions.trade.delete-plan': 'نقل ملاحظة الخطة إلى سلة المهملات',
  'actions.trade.set.plan_date': 'تاريخ الخطة: {value}',
  'actions.trade.set.trigger': 'المحفّز: {value}',
  'actions.trade.set.planned_entry': 'الدخول المخطط: {value}',
  'actions.trade.set.planned_size': 'الحجم المخطط: {value}',
  'actions.trade.set.plan_trade_id': 'الخطة: {value}',
  'navigation.items.nav-mistakes': 'الأخطاء',
  'home.quick-links.mistakes': 'الأخطاء',
  'command.open-mistakes': 'افتح الأخطاء',
  'mistakes.view.title': 'الأخطاء',
  'mistakes.guide.intro.title': 'مرحبًا بك في الأخطاء',
  'mistakes.guide.intro.description':
    'الخطأ هو ما تضع وسمه على صفقة، مثل تحريك وقف الخسارة. تعرض هذه الصفحة كم يكلفك كل خطأ وهل يتراجع.',
  'mistakes.guide.switcher.title': 'أنماط التداول والأخطاء',
  'mistakes.guide.switcher.description':
    'بدّل هنا بين أنماط التداول والأخطاء. كلاهما يُفتح في هذا التبويب.',
  'mistakes.guide.create.title': 'أنشئ أول خطأ',
  'mistakes.guide.create.description':
    'أضف خطأً ثم ضع وسمه على الصفقات التي حدث فيها. تمتلئ هذه الصفحة من تلك الصفقات.',
  'mistakes.guide.filter.title': 'اختر الصفقات',
  'mistakes.guide.filter.description':
    'اعرض كل صفقاتك، أو آخر 25 أو 50 أو 100 صفقة فقط، أو نطاقًا زمنيًا، وصفِّ حسب وسم الخطأ أو الاتجاه أو نمط التداول.',
  'mistakes.guide.tiles.title': 'الملخص',
  'mistakes.guide.tiles.description':
    'ما حققته الصفقات التي فيها خطأ، وكم مرة تقع في خطأ، وأي الأخطاء تتكرر.',
  'mistakes.guide.chart.title': 'كم تكلفك الأخطاء',
  'mistakes.guide.chart.description':
    'أرباحك وخسائرك مقابل الصفقات نفسها دون التي فيها خطأ. الفجوة بين الخطين هي التكلفة.',
  'mistakes.guide.cost-list.title': 'أخطاؤك حسب التكلفة',
  'mistakes.guide.cost-list.description':
    'كل خطأ مرتب حسب ما كلفته صفقاته. افتح أحدها لترى صفحته، مع خطة التعافي ومتى يحدث.',
  'mistakes.view.open-as-markdown': 'افتح كملف Markdown',
  'mistakes.view.open-as-mistake': 'افتح كخطأ في Journalit',
  'mistakes.view.loading': 'جارٍ تحميل الأخطاء…',
  'mistakes.view.error.title': 'تعذّر تحميل الأخطاء',
  'mistakes.view.error.load-failed': 'فشل تحميل بيانات الأخطاء.',
  'mistakes.view.error.not-found': 'هذا الخطأ لم يعد موجودًا.',
  'mistakes.view.action.retry': 'إعادة المحاولة',
  'entity.switcher.aria': 'التبديل بين أنماط التداول والأخطاء',
  'mistakes.view.window.aria': 'نافذة التحليل',
  'mistakes.view.filter.aria': 'تصفية الأخطاء',
  'mistakes.view.overview.window.one': 'آخر {count} صفقة',
  'mistakes.view.overview.window.few': 'آخر {count} صفقة',
  'mistakes.view.overview.window.many': 'آخر {count} صفقة',
  'mistakes.view.overview.window.other': 'آخر {count} صفقة',
  'mistakes.view.overview.window.all': 'منذ البداية',
  'mistakes.view.detail.chart.in-range.one': 'في {count} صفقة في النطاق',
  'mistakes.view.detail.chart.in-range.few': 'في {count} صفقة في النطاق',
  'mistakes.view.detail.chart.in-range.many': 'في {count} صفقة في النطاق',
  'mistakes.view.detail.chart.in-range.other': 'في {count} صفقة في النطاق',
  'mistakes.view.overview.tile.pnl': 'الربح والخسارة في صفقات الأخطاء',
  'mistakes.view.overview.tile.leaks': 'تسريبات متكررة',
  'mistakes.view.overview.tile.average': 'متوسط صفقة الخطأ',
  'mistakes.view.overview.tile.share': 'صفقات مع خطأ',
  'mistakes.view.overview.chart.title': 'كم تكلفك الأخطاء',
  'mistakes.view.overview.chart.subtitle':
    'ربحك وخسارتك مقارنة بالصفقات نفسها دون التي فيها خطأ',
  'mistakes.view.overview.chart.actual': 'ربحك وخسارتك',
  'mistakes.view.overview.chart.clean': 'دون صفقات الأخطاء',
  'mistakes.view.overview.chart.gap.lost': 'خسارة بسبب الأخطاء',
  'mistakes.view.overview.chart.gap.made': 'ربح من صفقات الأخطاء',
  'mistakes.view.overview.chart.tooltip.trade': 'الصفقة {index} · {date}',
  'mistakes.view.overview.chart.tooltip.this-trade':
    'هذه الصفقة: {mistakes} ({pnl})',
  'mistakes.view.overview.list.empty': 'لا توجد أخطاء نشطة.',
  'mistakes.view.overview.list.show-all': 'عرض الكل ({count})',
  'mistakes.view.overview.list.show-fewer': 'عرض أقل',
  'mistakes.view.overview.list.unseen': '{count} لم تظهر مؤخرًا',
  'mistakes.view.overview.list.archived': '{count} مؤرشفة',
  'mistakes.view.overview.column.mistake': 'الخطأ',
  'mistakes.view.overview.column.repeats': 'التكرارات',
  'mistakes.view.overview.column.repeats-span': 'آخر {count} صفقة · لكل {size}',
  'mistakes.view.overview.column.repeats-span-all':
    'كل الصفقات الـ{count} · لكل {size}',
  'mistakes.view.overview.column.times': 'المرات',
  'mistakes.view.overview.column.pnl': 'الربح والخسارة',
  'mistakes.view.overview.column.seen': 'آخر ظهور',
  'mistakes.view.overview.repeats.sr':
    'عدد المرات لكل {size} صفقات، الأقدم أولًا: {values}',
  'mistakes.view.overview.repeats.tip.one': 'مرة واحدة في {size} صفقات',
  'mistakes.view.overview.repeats.tip.other': '{count} مرات في {size} صفقات',
  'mistakes.view.overview.repeats.tip.latest': 'أحدث الصفقات',
  'mistakes.view.overview.repeats.tip.ago': 'قبل {from}–{to} صفقة',
  'mistakes.view.overview.repeats.tip.average': 'المتوسط {count}',
  'mistakes.view.overview.times.more': 'أكثر من المعتاد',
  'mistakes.view.overview.times.less': 'أقل من المعتاد',
  'mistakes.view.overview.times.missed': '{count} فائتة',
  'mistakes.view.overview.usual.about': 'عادةً حوالي {count}',
  'mistakes.view.overview.usual.under-one': 'عادةً أقل من مرة',
  'mistakes.view.overview.usual.zero': 'عادةً لا شيء',
  'mistakes.view.overview.usual.unknown': 'لا يوجد معدل معتاد بعد',
  'mistakes.view.overview.seen.never': 'أبدًا',
  'mistakes.view.overview.seen.latest': 'آخر صفقة',
  'mistakes.view.action.new': 'خطأ جديد',
  'mistakes.view.empty.title': 'لا توجد أخطاء بعد',
  'mistakes.view.empty.detail':
    'أضف خطأً عند تسجيل صفقة أو مراجعتها، أو أنشئ واحدًا هنا لبدء خطة تعافٍ.',
  'mistakes.view.empty.open-trade-log': 'افتح سجل الصفقات',
  'mistakes.view.overview.filtered-empty.title':
    'لا توجد صفقات تطابق هذه الفلاتر',
  'mistakes.view.overview.filtered-empty.detail':
    'غيّر الفلاتر أو أعد ضبطها لترى تكلفة أخطائك.',
  'mistakes.view.status.active': 'نشط',
  'mistakes.view.status.archived': 'مؤرشف',
  'mistakes.view.plan.title': 'خطة التعافي',
  'mistakes.view.plan.progress': 'اكتمل {done} من {total}',
  'mistakes.view.plan.edit': 'تعديل الخطة',
  'mistakes.view.plan.empty.title': 'لا توجد خطة تعافٍ بعد',
  'mistakes.view.plan.example.pause': 'خذ استراحة عندما يحدث ذلك',
  'mistakes.view.plan.example.check': 'راجع الدخول التالي وفق قواعدك',
  'mistakes.view.plan.example.note': 'دوّن ما الذي تسبب فيه',
  'mistakes.view.plan.empty.action': 'اكتب الخطة',
  'mistakes.view.plan.hint': 'التزام واحد في كل سطر. تُحذف الأسطر الفارغة.',
  'mistakes.view.plan.placeholder': 'مثال: 3 صفقات كحد أقصى في الجلسة',
  'mistakes.view.plan.add': 'إضافة بند',
  'mistakes.view.plan.remove': 'إزالة البند',
  'mistakes.view.plan.error.save': 'تعذّر حفظ خطة التعافي.',
  'mistakes.view.detail.back': 'العودة',
  'mistakes.view.detail.action.view-trades': 'عرض الصفقات التي بها هذا الخطأ',
  'mistakes.view.detail.action.edit': 'تعديل الخطأ',
  'mistakes.view.detail.calendar.legend.clean': 'نظيفة',
  'mistakes.view.detail.calendar.legend.none': 'لا صفقات',
  'mistakes.view.detail.calendar.range.half': 'آخر 6 أشهر',
  'mistakes.view.detail.calendar.range.quarter': 'آخر 3 أشهر',
  'mistakes.view.detail.calendar.range.weeks': 'آخر {count} أسابيع',
  'mistakes.view.detail.calendar.range.year': 'آخر 12 شهرًا',
  'mistakes.view.detail.calendar.summary': 'في {hit} من {traded} يوم تداول',
  'mistakes.view.detail.calendar.tip.clean.one': 'صفقة واحدة، دون هذا الخطأ',
  'mistakes.view.detail.calendar.tip.clean.other':
    '{trades} صفقات، دون هذا الخطأ',
  'mistakes.view.detail.calendar.tip.hit':
    '{times} من {trades} صفقات فيها هذا الخطأ',
  'mistakes.view.detail.calendar.tip.none': 'لا صفقات',
  'mistakes.view.detail.calendar.tip.missed.one': 'صفقة فائتة واحدة كان فيها',
  'mistakes.view.detail.calendar.tip.missed.other':
    '{count} صفقات فائتة كان فيها',
  'mistakes.view.detail.calendar.tip.review': 'مسجّل في مراجعتك اليومية',
  'mistakes.view.detail.calendar.title': 'في تقويمك',
  'mistakes.view.detail.calendar.weekday':
    'الأكثر يوم {weekday}: {times} من {trades} صفقات',
  'mistakes.view.detail.calendar.weekday.mon': 'الاثنين',
  'mistakes.view.detail.calendar.weekday.tue': 'الثلاثاء',
  'mistakes.view.detail.calendar.weekday.wed': 'الأربعاء',
  'mistakes.view.detail.calendar.weekday.thu': 'الخميس',
  'mistakes.view.detail.calendar.weekday.fri': 'الجمعة',
  'mistakes.view.detail.calendar.weekday.sat': 'السبت',
  'mistakes.view.detail.calendar.weekday.sun': 'الأحد',
  'mistakes.view.detail.calendar.weekday.none': 'لا يبرز أي يوم من الأسبوع',
  'mistakes.view.detail.chart.repeats': 'المرات لكل 10 صفقات',
  'mistakes.view.detail.chart.empty.title': 'لا توجد صفقات كافية بعد',
  'mistakes.view.detail.chart.empty.detail':
    'يبدأ الرسم البياني عند {needed} صفقة. لديك {count}.',
  'mistakes.view.detail.chart.in-window.one': 'في آخر {count} صفقة لك',
  'mistakes.view.detail.chart.in-window.few': 'في آخر {count} صفقة لك',
  'mistakes.view.detail.chart.in-window.many': 'في آخر {count} صفقة لك',
  'mistakes.view.detail.chart.in-window.other': 'في آخر {count} صفقة لك',
  'mistakes.view.detail.chart.in-all.one': 'في كل صفقاتك الـ{count}',
  'mistakes.view.detail.chart.in-all.few': 'في كل صفقاتك الـ{count}',
  'mistakes.view.detail.chart.in-all.many': 'في كل صفقاتك الـ{count}',
  'mistakes.view.detail.chart.in-all.other': 'في كل صفقاتك الـ{count}',
  'mistakes.view.detail.chart.latest': 'الأحدث',
  'mistakes.view.detail.chart.average': 'المتوسط',
  'mistakes.view.detail.chart.average-per-block': 'المتوسط {count}',
  'mistakes.view.detail.never.title': 'لم يُوسم على أي صفقة بعد',
  'mistakes.view.detail.never.detail':
    'ضع وسم {name} على صفقة وسيظهر سجله هنا.',
  'mistakes.view.detail.never.detail-trades':
    'لا توجد أي صفقة من صفقاتك الـ {count} فيها هذا الخطأ. ضع وسم {name} على صفقة وسيظهر سجله هنا.',
  'mistakes.view.detail.stat.clean': 'نظيفة',
  'mistakes.view.detail.stat.cost': 'التكلفة',
  'mistakes.view.detail.stat.each-time': 'تكلفة كل مرة',
  'mistakes.view.detail.stat.since': 'منذ آخر مرة',
  'mistakes.view.detail.stat.since.value': '{count} نظيفة',
  'mistakes.view.detail.stat.with': 'مع {name}',
  'mistakes.view.detail.times.one': 'مرة واحدة',
  'mistakes.view.detail.times.other': '{count} مرات',
  'mistakes.view.detail.together.title': 'يظهر مع',
  'mistakes.view.detail.together.alone': 'دائمًا بمفرده.',
  'mistakes.view.detail.trend.up': 'يحدث أكثر',
  'mistakes.view.detail.trend.down': 'يحدث أقل',
  'mistakes.view.detail.trend.flat': 'كالمعتاد',
  'mistakes.view.detail.usual.about': 'عادةً نحو {count}',
  'mistakes.view.detail.usual.after': 'يظهر المعتاد بعد {count} صفقة',
  'mistakes.view.detail.usual.none': 'عادةً ولا مرة',
  'mistakes.view.detail.usual.range': 'عادةً {low}–{high}',
  'mistakes.view.detail.usual.under-one': 'عادةً أقل من مرة',
  'mistakes.view.detail.action.gallery': 'عرض لقطات الشاشة التي بها هذا الخطأ',
  'mistakes.view.ago.trades.zero': 'في آخر صفقة',
  'mistakes.view.ago.trades.one': 'قبل صفقة واحدة',
  'mistakes.view.ago.trades.other': 'قبل {count} صفقة',
  'mistakes.view.ago.days.zero': 'في آخر يوم تداول',
  'mistakes.view.ago.days.one': 'قبل يوم تداول واحد',
  'mistakes.view.ago.days.other': 'قبل {count} يوم تداول',
  'mistakes.create.title': 'إنشاء خطأ',
  'mistakes.edit.title': 'تعديل الخطأ',
  'mistakes.create.field.name': 'الاسم',
  'mistakes.create.placeholder.name': 'الإفراط في التداول',
  'mistakes.create.field.status': 'الحالة',
  'mistakes.create.field.color': 'اللون',
  'mistakes.create.field.tags': 'الوسوم',
  'mistakes.create.placeholder.tags': 'الانضباط، المشاعر',
  'mistakes.create.field.linked-notes': 'الملاحظات المرتبطة',
  'mistakes.create.field.linked-notes-desc':
    'أرفق ملاحظات تصف هذا الخطأ أو كيفية تعاملك معه.',
  'mistakes.create.linked-notes.add': '+ ربط ملاحظة',
  'mistakes.create.linked-notes.remove': 'إزالة الملاحظة المرتبطة',
  'mistakes.create.linked-notes.picker-title': 'اختر ملاحظة',
  'mistakes.create.linked-notes.no-notes': 'لم يتم العثور على ملاحظات Markdown.',
  'mistakes.create.button.create': 'إنشاء خطأ',
  'mistakes.create.success': 'تم إنشاء الخطأ "{name}"',
  'mistakes.create.error.name-required': 'اسم الخطأ مطلوب',
  'mistakes.create.error.save': 'تعذّر حفظ الخطأ.',
  'mistakes.create.error.tag-save-failed':
    'تعذّر حفظ الوسم في قائمة الوسوم العامة.',
  'mistakes.edit.button.save': 'حفظ التغييرات',
  'mistakes.edit.success': 'تم تحديث الخطأ "{name}"',
  'mistakes.edit.delete.button': 'حذف الخطأ',
  'mistakes.edit.delete.title': 'حذف الخطأ',
  'mistakes.edit.delete.message':
    'هل تريد حذف "{name}"؟ ستُزال التسمية من صفقاتك ومراجعاتك اليومية. لا يمكن التراجع عن ذلك.',
  'mistakes.edit.delete.confirm': 'حذف',
  'mistakes.edit.delete.success': 'تم حذف الخطأ "{name}"',
  'mistakes.edit.delete.error': 'تعذّر حذف الخطأ.',
  'agent.notice.unreadable-trade-note-at':
    'تتخطى أدوات الذكاء الاصطناعي في Journalit ملاحظة الصفقة "{note}": خصائصها ليست YAML صالحًا في السطر {line} ({field}). أصلح هذا السطر لإعادة تضمين الصفقة. أو اطلب من وكيل الذكاء الاصطناعي إصلاحها.',
  'agent.notice.unreadable-trade-note':
    'تتخطى أدوات الذكاء الاصطناعي في Journalit ملاحظة الصفقة "{note}": خصائصها ليست YAML صالحًا. أصلحها لإعادة تضمين الصفقة. أو اطلب من وكيل الذكاء الاصطناعي إصلاحها.',
  'agent.notice.duplicate-trade-property':
    'تتخطى أدوات الذكاء الاصطناعي في Journalit ملاحظة الصفقة "{note}": الخاصية "{field}" مكررة (السطر {line}). احتفظ بالقيمة الأخيرة لإصلاحها، أو احذف السطر الزائد بنفسك.',
  'agent.notice.trade-note-problems.title.one':
    'تعذّرت قراءة {count} ملاحظة صفقة',
  'agent.notice.trade-note-problems.title.few':
    'تعذّرت قراءة {count} ملاحظات صفقات',
  'agent.notice.trade-note-problems.title.many':
    'تعذّرت قراءة {count} ملاحظات صفقات',
  'agent.notice.trade-note-problems.title.other':
    'تعذّرت قراءة {count} ملاحظات صفقات',
  'agent.notice.trade-note-problems.duplicate': '{field} مكرر',
  'agent.notice.trade-note-problems.unreadable': 'تعذّرت قراءة الخصائص',
  'agent.notice.trade-note-problems.unreadable-at':
    'خاصية غير صالحة في السطر {line}',
  'agent.notice.trade-note-problems.fix': 'إصلاح',
  'agent.notice.trade-note-problems.fix-all': 'إصلاح الكل',
  'agent.notice.trade-note-problems.open': 'فتح',
  'agent.notice.trade-note-problems.fix-aria':
    'إصلاح "{note}" بالاحتفاظ بالقيمة الأخيرة',
  'agent.notice.trade-note-problems.open-aria': 'فتح "{note}"',
  'agent.notice.trade-note-problems.fix-failed': 'تعذّر الإصلاح، افتح الملاحظة',
  'filter.modal.review-status.skipped': 'تم تخطي المراجعة',
  'tradelog.batch.skip-review.label': 'تخطي المراجعة',
  'tradelog.batch.skip-review.aria': 'تخطي مراجعة الصفقات المحددة',
  'tradelog.batch.skipping-review': 'جارٍ التخطي...',
  'tradelog.batch.mark-unreviewed.label': 'وضع علامة «غير مراجع»',
  'tradelog.batch.mark-unreviewed.aria':
    'وضع علامة «غير مراجع» على الصفقات المتخطاة المحددة',
  'tradelog.batch.skip-review-confirm.title.one':
    'تخطي مراجعة الصفقات ({count})؟',
  'tradelog.batch.skip-review-confirm.title.few':
    'تخطي مراجعة الصفقات ({count})؟',
  'tradelog.batch.skip-review-confirm.title.many':
    'تخطي مراجعة الصفقات ({count})؟',
  'tradelog.batch.skip-review-confirm.title.other':
    'تخطي مراجعة الصفقات ({count})؟',
  'tradelog.batch.skip-review-confirm.message':
    'ستخرج من قائمة غير المراجعة ومن أعداد المراجعة، وتبقى في سجل الصفقات والإحصاءات ولوحات المعلومات.',
  'notice.undo': 'تراجع',
  'notice.skip-review.one': 'عدد الصفقات التي تم تخطي مراجعتها: {count}',
  'notice.skip-review.few': 'عدد الصفقات التي تم تخطي مراجعتها: {count}',
  'notice.skip-review.many': 'عدد الصفقات التي تم تخطي مراجعتها: {count}',
  'notice.skip-review.other': 'عدد الصفقات التي تم تخطي مراجعتها: {count}',
  'notice.mark-unreviewed.one':
    'عدد الصفقات التي وُضعت عليها علامة «غير مراجع»: {count}',
  'notice.mark-unreviewed.few':
    'عدد الصفقات التي وُضعت عليها علامة «غير مراجع»: {count}',
  'notice.mark-unreviewed.many':
    'عدد الصفقات التي وُضعت عليها علامة «غير مراجع»: {count}',
  'notice.mark-unreviewed.other':
    'عدد الصفقات التي وُضعت عليها علامة «غير مراجع»: {count}',
  'notice.error.skip-review': 'خطأ في تخطي المراجعة.',
  'notice.error.mark-unreviewed': 'خطأ في وضع علامة «غير مراجع».',
  'actions.trade.review-skipped.skip': 'تخطي المراجعة',
  'actions.trade.review-skipped.unskip': 'وضع علامة «غير مراجع» (لم تعد متخطاة)',
  'plan-feature.unlimited-trades-accounts': 'صفقات وحسابات غير محدودة',
  'plan-feature.analytics': 'لوحة التحليلات',
  'plan-feature.trade-sync': 'مزامنة تلقائية للصفقات لدى الوسطاء المدعومين',
  'plan-feature.trade-import': 'استيراد الصفقات من ملفات الوسيط وكشوف الحساب',
  'plan-feature.economic-calendar':
    'التقويم الاقتصادي مع استيراد الأحداث أسبوعيًا',
  'plan-feature.multi-account-sync': 'دعم مزامنة حسابات متعددة',
  'plan-feature.mcp-free': '100 استدعاء لأدوات MCP شهريًا',
  'plan-feature.mcp-pro': '1,000 استدعاء لأدوات MCP شهريًا',
  'plan-feature.manual-entry': 'إدخال الصفقات يدويًا',
  'plan-feature.ai-csv-mapping': 'ربط أعمدة CSV بالذكاء الاصطناعي',
  'plan-feature.priority-support': 'الدعم ذو الأولوية',
  'plan-feature.verified-pnl': 'شارة الأرباح والخسائر الموثّقة وروابط المشاركة',
  'onboarding.awaiting.first-import.signed-out-body':
    'عاين صفقاتك دون حساب. استيرادك الأول مجاني، ولا تسجّل الدخول إلا عند حفظه.',
};

export default ar;
