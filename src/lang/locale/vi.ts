

import type { Lang } from './en';

const vi: Lang = {
  'share.download': 'Tải ảnh xuống',
  'share.download-failed': 'Không thể tải ảnh xuống',
  'share.saved-to-vault': 'Đã lưu ảnh vào kho: {filename}',
  'tradelog.export.button': 'Xuất',
  'tradelog.export.title': 'Xuất giao dịch',
  'tradelog.export.format': 'Định dạng',
  'tradelog.export.scope': '{count} giao dịch phù hợp · {columns} cột hiển thị',
  'tradelog.export.raw':
    'Giá trị không che, kể cả trong chế độ riêng tư. Lãi/lỗ là số tiền, không phải R; ảnh chỉ là đường dẫn.',
  'tradelog.export.mobile':
    'Trên thiết bị di động, tệp được lưu ở thư mục gốc của kho.',
  'tradelog.export.saved': 'Đã lưu bản xuất vào kho: {filename}',
  'tradelog.export.failed': 'Không thể xuất giao dịch.',
  'tradelog.export.empty':
    'Không có giao dịch phù hợp hoặc cột dữ liệu hiển thị để xuất.',
  'tradelog.export.guide':
    'Dùng Xuất để lưu mọi giao dịch phù hợp dưới dạng CSV, JSON hoặc Markdown theo các cột hiển thị và thứ tự của chúng. Tệp chứa dữ liệu không che, kể cả trong chế độ riêng tư.',
  'expectancy-gap.benchmark-help':
    'Trung bình mô hình/kiểm thử. Dùng chung bộ lọc; để trống để xóa.',
  'expectancy-gap.formula': 'Chênh lệch = thực tế − kỳ vọng',
  'expectancy-gap.realized-help':
    'Thực tế = R ròng trung bình của giao dịch đã đóng có dữ liệu rủi ro dùng được.',
  'expectancy-gap.interpretation':
    'Âm = dưới mô hình; dương = trên. Không giải thích nguyên nhân.',
  'trade-import.recovery.bybit-header.columns':
    'Thiếu các cột bắt buộc: {columns}.',
  'trade-import.recovery.bybit-header.title':
    'Kiểm tra tiêu đề hoặc bản xuất Bybit',
  'trade-import.recovery.bybit-header.message':
    'Tiêu đề đã chọn không khớp với lịch sử giao dịch Bybit. Kiểm tra hàng tiêu đề hoặc xuất giao dịch có giá và khối lượng khớp lệnh, không chỉ giá đặt lệnh. Để ánh xạ định dạng khác, hãy chọn rõ ràng {manualSource}.',
  'update.installed.title': 'Có gì mới',
  'settings.general.announcements': 'Hiển thị thông báo',
  'settings.general.announcements-desc':
    'Thỉnh thoảng có tin tức từ Journalit, như ưu đãi và tính năng mới, trong một thẻ nhỏ. Khi tắt, Journalit không tải thông báo.',
  'announcements.card.aria-label': 'Thông báo của Journalit',
  'announcements.card.hide': 'Ẩn thông báo này',
  'settings.general.available-update-notifications':
    'Hiển thị lời nhắc cập nhật',
  'settings.general.available-update-notifications-desc':
    'Kiểm tra phiên bản mới hằng ngày và hiển thị lời nhắc. Tắt để chỉ xem các điểm nổi bật sau khi cập nhật.',
  'account.edit.field.unscoped-live-balance-desc':
    'Không thể xác định giai đoạn của điều chỉnh số dư trước đây. Điều chỉnh vẫn được giữ lại; nhập số dư hiện tại tại nhà môi giới để đối chiếu giai đoạn đang hoạt động.',
  'account.edit.error.inactive-phase':
    'Chỉ có thể thay đổi số dư trực tiếp trong giai đoạn đang hoạt động.',
  'account.edit.error.phase-changed':
    'Thông tin tài khoản đã thay đổi trong khi chỉnh sửa. Hãy mở lại trình chỉnh sửa tài khoản trước khi lưu.',
  'account.profiles.profitable-days-conflict':
    'Giữ chính sách rút tiền hiện tại hoặc chỉnh sửa yêu cầu về số ngày có lãi trước khi áp dụng các điều khoản này.',
  'account.prop-challenge.rule.manual_review':
    'Công ty xem xét / điều khoản chưa hỗ trợ',
  'account.prop-challenge.summary.rule.manual_review': 'Công ty xem xét',
  'account.prop-challenge.ledger.state.needs-review': 'Cần công ty xem xét',
  'account.prop-challenge.payout.estimated-net':
    'Tiền ròng ước tính của nhà giao dịch',
  'account.prop-challenge.payout.gross-withdrawals':
    'Rút tiền gộp từ tài khoản',
  'account.prop-challenge.payout.lifetime-gross':
    'Lợi nhuận hiện tại của giai đoạn + mọi khoản rút gộp trước đó trong giai đoạn (không chỉ chu kỳ thanh toán).',
  'account.prop-challenge.payout.unresolved-cap':
    'Xác nhận mức trần với công ty',
  'account.prop-challenge.payout.marginal-split':
    'Chia theo từng phần lợi nhuận',
  'account.prop-challenge.payout-rules.profit-split.above':
    'Phần của nhà giao dịch trên ngưỡng (%)',
  'account.prop-challenge.payout.not-calculated': 'Chưa tính',
  'account.prop-challenge.payout.manual-only':
    'Không có tính toán rút tiền cho các điều kiện này. Bạn vẫn có thể ghi nhận khoản rút tiền thực tế.',
  'account.prop-challenge.payout.raise-floor':
    'Nâng mức sàn lên số dư ban đầu nếu chưa đạt',
  'account.prop-challenge.rule.comparison': 'So sánh',
  'templateEditor.widget.session-log.hide-empty-outside':
    'Ẩn nhật ký ngoài phiên khi trống',
  'templateEditor.widget.key-levels.inherited': 'Mức tuần và tháng',
  'templateEditor.widget.key-levels.inherited-show': 'Hiện',
  'templateEditor.widget.key-levels.inherited-hide': 'Ẩn',
  'account.profiles.correction-title': 'Sửa lỗi danh mục',
  'account.profiles.correction-source': 'Nguồn quy tắc',
  'account.profiles.correction-period': 'Lịch sử bị ảnh hưởng',
  'account.profiles.correction-history': 'Các sửa đổi quy tắc',
  'account.profiles.correction-before': 'Trước',
  'account.profiles.correction-after': 'Sau',
  'account.profiles.correction-stale':
    'Lịch sử tài khoản đã thay đổi. Hãy mở lại phần xem xét.',
  'account.profiles.correction-effect': 'Ảnh hưởng đến tài khoản này',
  'account.profiles.not-failed': 'Không vi phạm',
  'account.profiles.correction-consent': 'Tính lại lịch sử',
  'account.profiles.correction-consent-help':
    'Thay quy tắc của giai đoạn này cho phần lịch sử bị ảnh hưởng và kiểm tra lại kết quả. Giao dịch và thanh toán không thay đổi.',
  'account.profiles.correction-period-open': 'Từ {date}',
  'account.profiles.correction-details': 'Chi tiết',
  'account.profiles.correction-apply': 'Áp dụng bản sửa',
  'account.profiles.purchase-date': 'Ngày mua ban đầu',
  'account.profiles.save-purchase': 'Lưu ngày mua',
  'account.profiles.purchase-needed':
    'Nhập ngày mua ban đầu để kiểm tra các điều khoản này.',
  'account.profiles.purchase-excluded':
    'Giao dịch mua này giữ nguyên điều khoản hiện tại.',
  'account.profiles.purchase-uncertain':
    'Cần công ty xác nhận việc áp dụng. Quy tắc không thay đổi.',
  'account.profiles.initial-terms':
    'Các điều khoản này áp dụng từ lúc mua hoặc trước giai đoạn này. Kiểm tra riêng thiết lập ban đầu; lịch sử không thay đổi.',
  'account.profiles.announcement': 'Thông báo của công ty',
  'account.profiles.firm-effective': 'Ngày hiệu lực do công ty xác nhận',
  'account.profiles.published-date': 'Ngày hiệu lực đã công bố',
  'account.profiles.applicability-checking': 'Đang kiểm tra việc áp dụng…',
  'account.profiles.no-matching-phase':
    'Không có giai đoạn tương ứng trong các quy tắc của quỹ này.',
  'account.profiles.history-unchanged': 'Lịch sử trước đó không thay đổi.',
  'account.profiles.notice-title': 'Có quy tắc quỹ đã cập nhật',
  'account.profiles.notice-description':
    'Quy tắc quỹ đã công bố khác với quy tắc đã lưu trên tài khoản này. Quy tắc của tài khoản bạn không thay đổi.',
  'account.profiles.review-changes': 'Xem xét thay đổi',
  'account.profiles.check-failed': 'Không thể kiểm tra cập nhật quy tắc.',
  'account.profiles.retry': 'Thử lại',
  'account.profiles.source-changed':
    'Quy tắc quỹ đã thay đổi khi bản xem xét này đang mở. Hãy mở lại bản xem xét trước khi áp dụng.',
  'account.profiles.retain': 'Giữ quy tắc hiện tại',
  'account.profiles.not-configured': 'Chưa cấu hình',
  'account.profiles.no-rule-changes':
    'Không có khác biệt về quy tắc hoặc chính sách rút tiền cho giai đoạn này.',
  'account.profiles.accept': 'Áp dụng cập nhật',
  'account.profiles.cached':
    'Đang dùng quy tắc quỹ đã lưu tạm; không thể kiểm tra quy tắc mới nhất.',
  'account.profiles.account-phase': 'Giai đoạn tài khoản',
  'account.profiles.choose': 'Chọn quy tắc đã lưu',
  'account.profiles.completed':
    'Giai đoạn đã hoàn thành giữ nguyên quy tắc cũ.',
  'account.profiles.confirm': 'Các quy tắc này áp dụng cho tài khoản của tôi.',
  'account.profiles.currency':
    'Chọn đơn vị tiền tệ tài khoản khớp với các quy tắc này trước khi áp dụng.',
  'account.profiles.current': 'Quy tắc tài khoản hiện tại',
  'account.profiles.custom-transition': 'Điều khoản chuyển đổi tùy chỉnh',
  'account.profiles.cycle-start': 'Bắt đầu chu kỳ rút tiền (giờ địa phương)',
  'account.profiles.delete-help':
    'Xóa các quy tắc đã lưu này? Các tài khoản đang dùng chúng sẽ không thay đổi.',
  'account.profiles.effective': 'Có hiệu lực từ (giờ địa phương)',
  'account.profiles.error':
    'Không thể lưu quy tắc. Kiểm tra các giá trị và thử lại.',
  'account.profiles.floor': 'Mức sàn sụt giảm khi chuyển đổi',
  'account.profiles.history': 'Lịch sử quy tắc',
  'account.profiles.history-help':
    'Quy tắc cũ được giữ nguyên. Dùng Xem xét cập nhật quy tắc để thay đổi một giai đoạn có phiên bản; chỉnh sửa trực tiếp bị khóa để bảo vệ lịch sử.',
  'account.profiles.incoming': 'Quy tắc quỹ mới nhận',
  'account.profiles.independent':
    'Quy tắc đã lưu chỉ nằm trong vault này. Áp dụng sẽ tạo một bản sao độc lập trên tài khoản; lưu bản sửa đổi mới không bao giờ thay đổi các tài khoản hiện có.',
  'account.profiles.keep-local': 'Giữ quy tắc của tôi:',
  'account.profiles.keep-payout': 'Giữ chính sách rút tiền hiện tại',
  'account.profiles.library': 'Quy tắc đã lưu của tôi',
  'account.profiles.locked': 'Mức sàn sụt giảm đã được khóa',
  'account.profiles.missing': 'Các quy tắc đã lưu này không còn tồn tại.',
  'account.profiles.peak': 'Số dư đỉnh chuyển tiếp',
  'account.profiles.review': 'Xem xét cập nhật quy tắc',
  'account.profiles.save-new': 'Lưu các quy tắc này',
  'account.profiles.saved': 'Đã lưu vào Quy tắc đã lưu của tôi.',
  'account.profiles.update-saved': 'Cập nhật quy tắc đã lưu',
  'account.profiles.delete-saved': 'Xóa quy tắc đã lưu',
  'account.profiles.save-revision':
    'Lưu thành bản sửa đổi mới của quy tắc đã chọn',
  'account.profiles.source-phase': 'Giai đoạn trong quy tắc quỹ',
  'account.profiles.transition-help':
    'Chưa có điều khoản chuyển đổi đã xác minh. Nhập mức sàn, đỉnh và ngày bắt đầu chu kỳ do công ty xác nhận. Chúng được đánh dấu tùy chỉnh. Lợi nhuận giai đoạn và tổng số lần rút được giữ lại; giao dịch cũ vẫn dùng quy tắc cũ.',
  'account.profiles.transition-source':
    'Xác nhận của công ty hoặc nguồn tham chiếu',
  'account.profiles.link-intro':
    'Liên kết thử thách này với quy tắc của quỹ và Journalit sẽ báo khi quỹ thay đổi chúng. Trước tiên bạn xem chúng khác quy tắc của tài khoản này thế nào; không có gì thay đổi cho đến khi bạn áp dụng.',
  'account.profiles.link-title': 'Liên kết với quy tắc quỹ',
  'account.profiles.choose-source': 'Chọn quy tắc quỹ',
  'widget.mfeScatter.name': 'MFE và lãi/lỗ đã thực hiện',
  'widget.mfeScatter.description':
    'Lợi nhuận mở tối đa so với P&L cuối mỗi lệnh',
  'widget.excursionScatter.y': 'Lãi/lỗ đã thực hiện ({unit})',
  'widget.excursionScatter.winners': 'Lãi',
  'widget.excursionScatter.losers': 'Lỗ',
  'widget.excursionScatter.breakeven': 'Hòa vốn',
  'widget.mfeScatter.empty':
    'Không có giao dịch đã đóng với MFE khả dụng theo đơn vị này.',
  'widget.maeScatter.name': 'MAE và lãi/lỗ đã thực hiện',
  'widget.maeScatter.description': 'Lỗ mở tối đa so với P&L cuối mỗi lệnh',
  'widget.maeScatter.empty':
    'Không có giao dịch đã đóng với MAE khả dụng theo đơn vị này.',
  'widget.mfeBars.name': 'MFE bỏ lỡ',
  'widget.mfeBars.description':
    'Phần lợi nhuận mở tốt nhất của mỗi giao dịch đã được giữ lại',
  'widget.mfeBars.empty': 'Chưa đủ giao dịch có MFE',
  'widget.idealExitBars.name': 'Thoát lệnh lý tưởng bỏ lỡ',
  'widget.idealExitBars.description':
    'Phần thoát lệnh lý tưởng của mỗi giao dịch đã được giữ lại',
  'widget.idealExitBars.empty': 'Chưa đủ giao dịch có thoát lệnh lý tưởng',
  'widget.leftOnTable.realized': 'Đã thực hiện',
  'widget.leftOnTable.left': 'Bỏ lỡ',
  'widget.leftOnTable.reference.mfe': 'MFE {amount}',
  'widget.leftOnTable.reference.ideal': 'Thoát lệnh lý tưởng {amount}',
  'widget.leftOnTable.loss.mfe': 'Từng có lãi, đóng với khoản lỗ',
  'widget.leftOnTable.loss.ideal':
    'Thoát lệnh lý tưởng có lãi, đóng với khoản lỗ',
  'widget.leftOnTable.beat': 'Vượt {amount}',
  'widget.leftOnTable.kept': 'Giữ {percent}, bỏ lỡ {amount}',
  'widget.setupExitBars.name': 'Bỏ lỡ theo setup',
  'widget.setupExitBars.description':
    'Số tiền mỗi setup bỏ lỡ và tần suất bạn thoát sớm.',
  'widget.setupExitBars.empty': 'Cần {count} giao dịch có setup và MFE',
  'widget.setupExits.left': 'Bỏ lỡ {amount}',
  'widget.setupExits.mfe': 'MFE',
  'widget.setupExits.ideal': 'Thoát lý tưởng',
  'widget.setupExits.shown': '{shown}/{total} setup',
  'widget.setupExits.trades': 'Giao dịch: {count}',
  'widget.setupExits.ideal-coverage':
    'Có điểm thoát lý tưởng ở {count}/{total} giao dịch',
  'widget.setupExits.early': 'Thoát sớm {percent} ({early}/{total})',
  'widget.setupExits.no-ideal': 'Không có dữ liệu thoát lý tưởng',
  'widget.setupExits.no-mfe': 'Không có dữ liệu MFE',
  'widget.setupExits.kept': 'Giữ được {percent} MFE',

  'trade-sync.tradovate.status.connecting': 'Đang kết nối',
  'trade-sync.tradovate.status.setup-required': 'Cần thiết lập tài khoản',
  'trade-sync.tradovate.status.paused': 'Đã tạm dừng',
  'trade-sync.tradovate.status.reauthorization-required': 'Cần ủy quyền lại',
  'trade-sync.tradovate.status.deleting': 'Đang xóa dữ liệu đám mây',
  'trade-sync.tradovate.status.error': 'Lỗi kết nối',

  'trade-sync.tradovate.sync-complete-connection':
    'Đã đồng bộ xong {connection}.',
  'trade-sync.tradovate.sync-partial-connection':
    'Đã đồng bộ {connection} nhưng có sự cố.',
  'trade-sync.tradovate.sync-all': 'Đồng bộ tất cả',
  'trade-sync.tradovate.sync-all-complete':
    'Đã đồng bộ {succeeded}/{total} kết nối Tradovate.',
  'trade-sync.tradovate.sync-all-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Tradovate. Hãy kiểm tra các kết nối gặp sự cố.',
  'trade-sync.tradovate.sync-all-provider-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Tradovate · đồng bộ hoàn tất một phần',
  'trade-sync.tradovate.connect-another': 'Kết nối thêm tài khoản Tradovate',
  'trade-sync.tradovate.no-connections':
    'Kết nối tài khoản Tradovate trên Journalit.co để cấu hình và đồng bộ tại đây.',
  'trade-sync.tradovate.claimed-by-connection':
    'Đồng bộ đang được bật qua {connection}. Hãy tắt tại đó trước khi chuyển tài khoản này.',
  'trade-sync.tradovate.claim-conflict':
    'Một kết nối Tradovate khác đã giữ quyền đồng bộ tài khoản này. Hãy xem lại các thẻ kết nối đã làm mới trước khi thử lại.',
  'trade-sync.tradovate.reconciliation-issues': '{count} sự cố đối soát',
  'trade-sync.tradovate.website-connection-description':
    'Kết nối hoặc ủy quyền lại Tradovate an toàn trên Journalit.co, sau đó quay lại đây để chọn tài khoản và đồng bộ vault.',
  'trade-sync.tradovate.paused-website-description':
    'Kết nối Tradovate này đang tạm dừng. Hãy quản lý kết nối trên Journalit.co để xem lại hoặc tiếp tục.',
  'trade-sync.tradovate.plugin-sync-description':
    'Mỗi lần đồng bộ sẽ lấy hoạt động Tradovate mới nhất và ghi các giao dịch tương ứng vào vault này.',
  'trade-sync.tradovate.connect': 'Kết nối',
  'trade-sync.tradovate.manage-connection': 'Quản lý kết nối',
  'trade-sync.tradovate.setup-guide': 'Hướng dẫn thiết lập',
  'trade-sync.tradovate.setup-and-sync': 'Hoàn tất thiết lập và đồng bộ',
  'trade-sync.tradovate.sync-to-vault': 'Đồng bộ',
  'trade-sync.tradovate.discovery-description':
    'Journalit cần tìm các tài khoản Demo và Live có sẵn qua kết nối Tradovate của bạn.',
  'trade-sync.tradovate.discover-accounts': 'Tìm tài khoản Tradovate',
  'trade-sync.tradovate.discovering': 'Đang tìm tài khoản…',
  'trade-sync.tradovate.discovery-failed':
    'Không thể tìm tài khoản Tradovate. Hãy thử lại hoặc quản lý kết nối trên Journalit.co.',
  'trade-sync.tradovate.sync-account': 'Đưa vào đồng bộ',
  'trade-sync.tradovate.history-label': 'Lịch sử ban đầu',
  'trade-sync.tradovate.history-all': 'Toàn bộ lịch sử hiện có',
  'trade-sync.tradovate.history-recent': '90 ngày gần đây',
  'trade-sync.tradovate.history-custom': 'Từ một ngày cụ thể',
  'trade-sync.tradovate.history-new': 'Chỉ giao dịch mới',
  'trade-sync.tradovate.start-date': 'Ngày bắt đầu',

  'trade-sync.tradovate.mapping-required':
    'Chọn tài khoản cục bộ trong vault cho mỗi tài khoản Tradovate đã bật.',
  'trade-sync.tradovate.custom-date-required':
    'Chọn ngày bắt đầu cho mỗi lựa chọn lịch sử tùy chỉnh.',
  'trade-sync.tradovate.recovery-title': 'Khôi phục ghi chú giao dịch bị thiếu',
  'trade-sync.tradovate.recovery-count':
    '{count} ghi chú giao dịch cần khôi phục',
  'trade-sync.tradovate.recovery-select-account':
    'Chọn tài khoản cục bộ trước khi khôi phục ghi chú giao dịch.',
  'trade-sync.tradovate.recovery-confirm':
    'Khôi phục {count} ghi chú giao dịch vào {account}?',

  'trade-sync.ctrader.status.setup-required': 'Cần thiết lập tài khoản',
  'trade-sync.ctrader.status.connecting': 'Đang kết nối',
  'trade-sync.ctrader.status.paused': 'Đã tạm dừng',
  'trade-sync.ctrader.status.reauthorization-required': 'Cần ủy quyền lại',
  'trade-sync.ctrader.status.deleting': 'Đang xóa dữ liệu đám mây',
  'trade-sync.ctrader.status.error': 'Lỗi kết nối',
  'trade-sync.ctrader.sync-complete-connection':
    'Đã đồng bộ xong {connection}.',
  'trade-sync.ctrader.sync-partial-connection':
    'Đã đồng bộ {connection} nhưng có sự cố.',
  'trade-sync.ctrader.sync-all': 'Đồng bộ tất cả',
  'trade-sync.ctrader.sync-all-complete':
    'Đã đồng bộ {succeeded}/{total} kết nối cTrader.',
  'trade-sync.ctrader.sync-all-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối cTrader. Hãy kiểm tra các kết nối gặp sự cố.',
  'trade-sync.ctrader.sync-all-provider-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối cTrader · đồng bộ hoàn tất một phần',
  'trade-sync.ctrader.connect-another': 'Kết nối thêm tài khoản cTrader',
  'trade-sync.ctrader.no-connections':
    'Kết nối tài khoản cTrader trên Journalit.co để cấu hình và đồng bộ tại đây.',
  'trade-sync.ctrader.claimed-by-connection':
    'Đồng bộ đang được bật qua {connection}. Hãy tắt tại đó trước khi chuyển tài khoản này.',
  'trade-sync.ctrader.claim-conflict':
    'Một kết nối cTrader khác đã giữ quyền đồng bộ tài khoản này. Hãy xem lại các thẻ kết nối đã làm mới trước khi thử lại.',
  'trade-sync.ctrader.reconciliation-issues': '{count} sự cố đối soát',
  'trade-sync.ctrader.website-connection-description':
    'Kết nối hoặc ủy quyền lại cTrader an toàn trên Journalit.co, sau đó quay lại đây để chọn tài khoản và đồng bộ vault.',
  'trade-sync.ctrader.plugin-sync-description':
    'Mỗi lần đồng bộ sẽ lấy hoạt động cTrader mới nhất và ghi các giao dịch tương ứng vào vault này.',
  'trade-sync.ctrader.connect': 'Kết nối',
  'trade-sync.ctrader.manage-connection': 'Quản lý kết nối',
  'trade-sync.ctrader.setup-guide': 'Hướng dẫn thiết lập',
  'trade-sync.ctrader.setup-and-sync': 'Hoàn tất thiết lập và đồng bộ',
  'trade-sync.ctrader.sync-to-vault': 'Đồng bộ',
  'trade-sync.ctrader.discovery-description':
    'Journalit cần tìm các tài khoản Demo và Live có sẵn qua kết nối cTrader của bạn.',
  'trade-sync.ctrader.discover-accounts': 'Tìm tài khoản cTrader',
  'trade-sync.ctrader.discovering': 'Đang tìm tài khoản…',
  'trade-sync.ctrader.discovery-failed':
    'Không thể tìm tài khoản cTrader. Hãy thử lại hoặc quản lý kết nối trên Journalit.co.',
  'trade-sync.ctrader.sync-account': 'Đưa vào đồng bộ',
  'trade-sync.ctrader.history-label': 'Lịch sử ban đầu',
  'trade-sync.ctrader.history-all': 'Toàn bộ lịch sử hiện có',
  'trade-sync.ctrader.history-recent': '90 ngày gần đây',
  'trade-sync.ctrader.history-custom': 'Từ một ngày cụ thể',
  'trade-sync.ctrader.history-new': 'Chỉ giao dịch mới',
  'trade-sync.ctrader.start-date': 'Ngày bắt đầu',
  'trade-sync.ctrader.mapping-required':
    'Chọn tài khoản cục bộ trong vault cho mỗi tài khoản cTrader đã bật.',
  'trade-sync.ctrader.custom-date-required':
    'Chọn ngày bắt đầu cho mỗi lựa chọn lịch sử tùy chỉnh.',
  'trade-sync.ctrader.recovery-title': 'Khôi phục ghi chú giao dịch bị thiếu',
  'trade-sync.ctrader.recovery-count':
    '{count} ghi chú giao dịch cần khôi phục',
  'trade-sync.ctrader.recovery-select-account':
    'Chọn tài khoản cục bộ trước khi khôi phục ghi chú giao dịch.',
  'trade-sync.ctrader.recovery-confirm':
    'Khôi phục {count} ghi chú giao dịch vào {account}?',
  'trade-sync.oauth.remap.title': 'Đổi tài khoản',
  'trade-sync.oauth.remap.message':
    'Dùng {newAccount} cho cả các ghi chú hiện có? Nếu không, chỉ các cập nhật sau này từ nhà môi giới mới dùng tài khoản này.',
  'trade-sync.oauth.remap.update-notes': 'Cập nhật ghi chú',
  'trade-sync.oauth.remap.future-only': 'Chỉ cập nhật sau này',
  'trade-sync.oauth.remap.unavailable':
    'Không thể ghép lại tài khoản. Hãy cập nhật máy chủ Journalit rồi thử lại.',
  'trade-sync.oauth.remap.restore-in-progress':
    'Hãy đợi quá trình khôi phục hoàn tất rồi thử lại.',
  'trade-sync.oauth.remap.operation-conflict':
    'Yêu cầu ghép lại này xung đột với một lần thử trước đó. Hãy thử lại.',
  'trade-sync.oauth.remap.account-busy':
    'Tài khoản này đang đồng bộ. Hãy thử lại sau ít phút.',
  'trade-sync.oauth.remap.account-unavailable':
    'Tài khoản này không còn khả dụng. Hãy làm mới rồi thử lại.',
  'trade-sync.oauth.remap.preserved-conflicts':
    '{count} xung đột hiện có được giữ nguyên.',
  'trade-sync.oauth.remap.notes-pending':
    '{count} cập nhật ghi chú hiện có vẫn đang chờ. Hãy đồng bộ lại để thử lại.',
  'trade-sync.source.ctrader': 'cTrader',
  'trade-sync.source.hyperliquid': 'Hyperliquid',
  'trade-sync.source.hyperliquid.description':
    'Đồng bộ chỉ xem cho hợp đồng vĩnh cửu USDC trên Hyperliquid, được thiết lập trên Journalit.co và ghi vào kho này.',
  'onboarding.broker.option.hyperliquid-sync.label':
    'Hyperliquid (hợp đồng vĩnh cửu USDC)',
  'trade-sync.hyperliquid.recovery-title':
    'Khôi phục ghi chú giao dịch bị thiếu',
  'trade-sync.hyperliquid.recovery-count':
    '{count} ghi chú giao dịch cần khôi phục',
  'trade-sync.hyperliquid.recovery-select-account':
    'Chọn tài khoản cục bộ trước khi khôi phục ghi chú giao dịch.',
  'trade-sync.hyperliquid.recovery-confirm':
    'Khôi phục {count} ghi chú giao dịch vào {account}?',
  'trade-sync.hyperliquid.scope-description':
    'Đồng bộ chỉ bao gồm hợp đồng vĩnh cửu thanh toán bằng USDC, và lịch sử mà Hyperliquid cung cấp qua API có thể không đầy đủ. Nhập CSV vẫn khả dụng, nhưng các giao dịch trùng giữa CSV và đồng bộ sẽ không được tự động loại bỏ trùng lặp.',
  'trade-sync.hyperliquid.description':
    'Chỉ xem: kết nối địa chỉ ví và chọn tài khoản cùng lịch sử trên Journalit.co. Tại đây bạn ghép mỗi tài khoản với một tài khoản Journalit và đồng bộ giao dịch vào kho này.',
  'trade-sync.hyperliquid.manage-on-website': 'Quản lý trên Journalit.co',
  'trade-sync.hyperliquid.connect-on-website': 'Kết nối trên Journalit.co',
  'trade-sync.hyperliquid.manage-connection': 'Quản lý trên trang web',
  'trade-sync.hyperliquid.pending-acks':
    '{count} cập nhật kho đang chờ xác nhận.',
  'trade-sync.hyperliquid.disabled': 'Đồng bộ Hyperliquid hiện chưa khả dụng.',
  'trade-sync.hyperliquid.status-failed':
    'Không thể tải trạng thái Hyperliquid.',
  'trade-sync.hyperliquid.no-connections':
    'Chưa có kết nối Hyperliquid nào. Hãy kết nối địa chỉ ví trên Journalit.co rồi quay lại đây.',
  'trade-sync.hyperliquid.never': 'Chưa bao giờ',
  'trade-sync.hyperliquid.last-sync': 'Lần đồng bộ gần nhất',
  'trade-sync.hyperliquid.reconciliation-issues': '{count} vấn đề đối soát',
  'trade-sync.hyperliquid.status.pending': 'Đang tìm tài khoản',
  'trade-sync.hyperliquid.status.setup-required': 'Cần thiết lập',
  'trade-sync.hyperliquid.status.paused': 'Đã tạm dừng',
  'trade-sync.hyperliquid.status.attention': 'Cần chú ý',
  'trade-sync.hyperliquid.status.error': 'Lỗi kết nối',
  'trade-sync.hyperliquid.status.deleting': 'Đang xóa dữ liệu đám mây',
  'trade-sync.hyperliquid.notice.setup-required':
    'Chọn tài khoản và lịch sử cần đồng bộ trên Journalit.co.',
  'trade-sync.hyperliquid.notice.paused':
    'Đồng bộ đang tạm dừng. Các ghi chú hiện có vẫn được giữ. Hãy tiếp tục trên Journalit.co.',
  'trade-sync.hyperliquid.notice.attention':
    'Kết nối này cần chú ý. Hãy kiểm tra trên Journalit.co hoặc liên hệ bộ phận hỗ trợ.',
  'trade-sync.hyperliquid.account.selected': 'Đã chọn để đồng bộ',
  'trade-sync.hyperliquid.account.not-selected': 'Chưa chọn',
  'trade-sync.hyperliquid.claimed-by-connection':
    'Được đồng bộ qua {connection}.',
  'trade-sync.hyperliquid.mapping-required':
    'Hãy chọn một tài khoản Journalit cho mỗi tài khoản đã chọn trước.',
  'trade-sync.hyperliquid.sync-to-vault': 'Đồng bộ',
  'trade-sync.hyperliquid.sync-all': 'Đồng bộ tất cả',
  'trade-sync.hyperliquid.sync-complete': 'Đã hoàn tất đồng bộ {connection}.',
  'trade-sync.hyperliquid.sync-partial':
    'Đã hoàn tất đồng bộ {connection} nhưng có vấn đề.',
  'trade-sync.hyperliquid.sync-all-complete':
    'Đã đồng bộ {succeeded}/{total} kết nối Hyperliquid.',
  'trade-sync.hyperliquid.sync-all-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Hyperliquid. Hãy kiểm tra các kết nối có vấn đề.',
  'trade-sync.hyperliquid.sync-all-provider-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Hyperliquid · đồng bộ hoàn tất một phần',
  'trade-sync.source.ctrader.description':
    'Đồng bộ giao dịch cTrader trên đám mây và ghi chúng vào kho này.',
  'trade-sync.ctrader.status-failed': 'Không thể tải trạng thái cTrader.',
  'trade-sync.ctrader.last-sync': 'Lần đồng bộ gần nhất',
  'trade-sync.ctrader.pending-acks': '{count} ACK cục bộ đang chờ',
  'trade-sync.ctrader.never': 'Chưa bao giờ',

  'command.add-trade': 'Thêm giao dịch mới',
  'command.import-trades-csv': 'Mở Trade Import',
  'command.create-drc': 'Mở DRC (thẻ báo cáo hàng ngày)',
  'command.create-weekly-review': 'Mở đánh giá hàng tuần',
  'command.create-monthly-review': 'Mở đánh giá hàng tháng',
  'command.create-quarterly-review': 'Mở đánh giá hàng quý',
  'command.create-yearly-review': 'Mở đánh giá hàng năm',
  'command.open-dashboard': 'Mở bảng điều khiển',
  'command.open-account-dashboard': 'Mở tài khoản',
  'command.open-trade-log': 'Mở nhật ký giao dịch',
  'command.open-economic-calendar': 'Mở lịch kinh tế',
  'command.open-home': 'Mở Trang chủ',
  'command.open-settings': 'Mở cài đặt',
  'command.open-position-size-calculator': 'Mở máy tính kích thước vị thế',
  'command.replay-onboarding': 'Phát lại quy trình giới thiệu',
  'command.replay-current-view-guide':
    'Hướng dẫn phát lại cho chế độ xem hiện tại',
  'command.open-release-notes': 'Xem ghi chú phát hành',
  'command.open-layout-builder': 'Mở trình tạo bố cục',
  'notice.guide.replay-unavailable':
    'Hệ thống hướng dẫn chưa sẵn sàng. Vui lòng thử lại.',
  'notice.guide.no-active-view':
    'Trước tiên, hãy mở chế độ xem Journalit được hỗ trợ, sau đó chạy lệnh này.',
  'notice.guide.no-guide-for-view':
    'Chưa có hướng dẫn nào được đăng ký cho chế độ xem này ({viewType}).',
  'notice.guide.unavailable-in-current-state':
    'Hướng dẫn của chế độ xem này không khả dụng ở trạng thái hiện tại.',
  'notice.guide.replay-failed': 'Không thể bắt đầu hướng dẫn.',
  'notice.guide.replay-started':
    'Hướng dẫn đã khởi động lại cho chế độ xem này.',
  'template.switch-title': 'Chuyển đổi bố cục',
  'template.switch-review-title': 'Chuyển đổi bố cục {type}',

  'template.review-type.drc': 'DRC',
  'template.review-type.weekly': 'hàng tuần',
  'template.review-type.monthly': 'hàng tháng',
  'template.review-type.quarterly': 'hàng quý',
  'template.review-type.yearly': 'hàng năm',
  'template.review-type.review': 'ôn tập',
  'template.builder.select-template': 'Chọn bố cục để chỉnh sửa',
  'template.builder.loading': 'Đang tải trình tạo bố cục...',
  'template.builder.empty-subtitle':
    'Chọn một bố cục bên dưới, hoặc tạo bố cục mới từ menu bên cạnh.',
  'builder.picker.placeholder': 'Chọn bố cục',
  'builder.picker.actions': 'Thao tác bố cục',
  'template.builder.snippet-coming-soon': 'Sắp có trình chỉnh sửa đoạn trích',
  'template.preview.empty': 'Không có tiện ích nào trong bố cục này',
  'template.preview.summary': 'Bố cục {type} - Tiện ích {count}',
  'template.preview.mode': 'Chế độ xem trước',
  'template.preview.markdown-zone-placeholder':
    'Vùng Markdown - người dùng viết ở đây',
  'template.preview.markdown-zone-placeholder-with-id':
    'Vùng Markdown ({id}) - người dùng viết ở đây',
  'template.preview.widget.game-performance-desc':
    'Phân phối điểm tinh thần/kỹ thuật',
  'template.preview.widget.unknown-desc': 'Loại tiện ích không xác định',
  'template.preview.widget.unpicked-desc': 'Chọn một tiện ích để xem tại đây',
  'template.section.forecast': 'Dự báo',
  'template.section.performance': 'Hiệu suất',
  'template.section.review': 'Đánh giá',
  'template.question.drc.q1': 'Hôm nay tôi đã làm gì tốt?',
  'template.question.drc.q2': 'Tôi có thể cải thiện điều gì?',
  'template.question.drc.q3':
    'Tôi sẽ tập trung vào điều gì trong buổi học tiếp theo?',
  'template.question.weekly.q1': 'Điều gì đã làm tốt trong tuần này?',
  'template.question.weekly.q2': 'Điều gì không hiệu quả trong tuần này?',
  'template.question.weekly.q3':
    'Những thiết lập nào mang lại lợi nhuận cao nhất?',
  'template.question.weekly.q4':
    'Những sai lầm nào khiến tôi tốn nhiều tiền nhất?',
  'template.question.weekly.q5': 'Tôi có thể cải thiện điều gì cho tuần tới?',
  'template.question.monthly.q1':
    'Những bài học quan trọng trong tháng này là gì?',
  'template.question.monthly.q2': 'Những chiến lược nào thực hiện tốt nhất?',
  'template.question.monthly.q3':
    'Tôi nhận thấy những mô hình nào trong giao dịch của mình?',
  'template.question.monthly.q4': 'Mục tiêu của tôi trong tháng tới là gì?',
  'template.question.monthly.q5':
    'Làm cách nào tôi có thể cải thiện việc quản lý rủi ro của mình?',
  'template-picker.empty': 'Không có bố cục nào có sẵn.',
  'template-picker.close': 'Đóng',
  'template-picker.built-in': '(tích hợp sẵn)',
  'template-picker.badge.default': 'Mặc định',
  'template-picker.badge.current': 'Hiện hành',
  'template-picker.cancel': 'Hủy bỏ',

  'form.modal.unsaved-changes.title': 'Những thay đổi chưa được lưu',
  'form.modal.unsaved-changes.body1':
    'Bạn có những thay đổi chưa được lưu trong biểu mẫu giao dịch.',
  'form.modal.unsaved-changes.body2':
    'Bạn có chắc chắn muốn đóng mà không lưu không?',
  'form.modal.unsaved-changes.continue': 'Tiếp tục chỉnh sửa',
  'form.modal.unsaved-changes.discard': 'Hủy thay đổi',
  'template-builder.modal.unsaved-changes.title':
    'Những thay đổi chưa được lưu',
  'template-builder.modal.unsaved-changes.body1':
    'Bạn có những thay đổi chưa được lưu trong bố cục này.',
  'template-builder.modal.unsaved-changes.body2':
    'Bạn có chắc chắn muốn chuyển đổi mà không lưu không?',
  'template-builder.modal.unsaved-changes.continue': 'Tiếp tục chỉnh sửa',
  'template-builder.modal.unsaved-changes.discard': 'Hủy thay đổi',
  'template-builder.modal.delete.title': 'Xóa bố cục',
  'template-builder.modal.delete.body':
    'Bạn có chắc chắn muốn xóa "{name}" không?',
  'template-builder.modal.delete.warning': 'Không thể hoàn tác hành động này.',
  'template-builder.modal.delete.cancel': 'Hủy bỏ',
  'template-builder.modal.delete.confirm': 'Xóa bỏ',
  'tradelog.settings.modal.unsaved-changes.body1':
    'Bạn có những thay đổi chưa được lưu.',
  'tradelog.settings.modal.unsaved-changes.body2':
    'Bạn có chắc chắn muốn đóng mà không lưu không?',
  'notice.trade-updated': '{type} đã cập nhật: {path}',
  'notice.trade-created': '{type} đã tạo: {path}',
  'notice.new-trade-created':
    'Giao dịch mới được tạo: {instrument} {direction}',
  'notice.error.trade-update-failed': 'Không thể cập nhật {type}.',
  'notice.error.trade-create-failed': 'Không tạo được {type}.',
  'form.section.trade-details': 'Chi tiết giao dịch',
  'form.section.trading-costs': 'Chi phí giao dịch',
  'form.section.risk-management': 'Quản lý rủi ro',
  'form.section.analysis-thesis': 'Phân tích & Luận điểm giao dịch',
  'form.section.custom-fields': 'Trường tùy chỉnh',

  'form.section.custom-fields-empty-title': 'Chưa có trường nâng cao nào.',
  'form.section.custom-fields-empty-desc':
    'Ghi lại mọi thứ mà các trường có sẵn bỏ sót, như phiên, khung thời gian hay chất lượng setup. Trường tùy chỉnh được lưu cùng mọi lệnh và có thể trở thành cột sắp xếp được trong nhật ký giao dịch.',
  'form.section.take-profits': 'Chốt lời',
  'form.section.attachments': 'Tệp đính kèm',
  'form.tab.basic': 'Cơ bản',
  'form.tab.details': 'Chi tiết',
  'form.tab.advanced': 'Nâng cao',

  
  
  
  'form.import-shortcut.open': 'Mở Nhập giao dịch',
  'form.manual-import-nudge.title.one': 'Bạn đã nhập tay {count} giao dịch',
  'form.manual-import-nudge.title.few': 'Bạn đã nhập tay {count} giao dịch',
  'form.manual-import-nudge.title.many': 'Bạn đã nhập tay {count} giao dịch',
  'form.manual-import-nudge.title.other': 'Bạn đã nhập tay {count} giao dịch',
  'form.manual-import-nudge.body':
    'Hãy nhập chúng từ sàn môi giới hoặc bảng tính. Xem trước giao dịch miễn phí trước khi quyết định.',
  'form.manual-import-nudge.cta': 'Xem trước giao dịch của tôi',
  'form.manual-import-nudge.dismiss': 'Để sau',
  'form.layout.customize': 'Tùy chỉnh biểu mẫu',
  'form.layout.modal-title': 'Tùy chỉnh biểu mẫu giao dịch',
  'form.layout.back-to-trade': 'Quay lại giao dịch',
  'form.layout.save-layout': 'Lưu bố cục',
  'form.layout.discard-changes.body':
    'Bỏ tùy chỉnh chưa lưu? Bản nháp giao dịch của bạn sẽ được giữ lại.',

  'form.layout.input-mode': 'Chế độ nhập',
  'form.layout.input-mode-prices': 'Giá',
  'form.layout.input-mode-pnl-risk': 'P&L + Rủi ro',
  'form.layout.input-mode-prices-desc':
    'Ghi giá vào và giá ra, rồi để Journalit tính P&L.',
  'form.layout.input-mode-pnl-risk-desc':
    'Nhập trực tiếp P&L giao dịch và số tiền rủi ro. Journalit tự động tính bội số R.',
  'form.layout.asset-type-mode': 'Loại tài sản',
  'form.layout.asset-type-mode-show': 'Hỏi',
  'form.layout.asset-type-mode-fixed': 'Cố định',
  'form.layout.default-asset-type': 'Loại tài sản mặc định',
  'form.layout.active-fields': 'Khối hiển thị',
  'form.layout.available-fields': 'Khối đã ẩn',
  'form.layout.active-fields-desc':
    'Kéo các khối để sắp xếp lại. Xóa những phần bạn không dùng.',
  'form.layout.available-fields-desc':
    'Thêm lại các khối đã ẩn vào biểu mẫu khi bạn cần.',
  'form.layout.empty-active': 'Không có khối tùy chọn nào đang hiển thị.',
  'form.layout.all-active': 'Tất cả khối tùy chọn đang hiển thị.',
  'form.layout.add-field-aria': 'Hiện {field} trong biểu mẫu giao dịch',
  'form.layout.remove-field-aria': 'Ẩn {field} trong biểu mẫu giao dịch',
  'form.layout.saved': 'Đã lưu bố cục biểu mẫu giao dịch',
  'form.layout.item.trading-costs.commission': 'Hoa hồng',
  'form.layout.item.import-shortcut': 'Lối tắt nhập',
  'form.layout.item.import-shortcut-desc':
    'Hiển thị nút ở chân biểu mẫu để mở Nhập giao dịch.',
  'form.layout.item.core-details': 'Chi tiết giao dịch cốt lõi',
  'form.layout.item.core-details-desc':
    'Tài khoản, công cụ, hướng và nhập vào/thoát luôn ở đầu.',
  'form.layout.item.asset-specific': 'Trường riêng theo tài sản',
  'form.layout.item.pnl-preview': 'Xem trước P&L',

  'form.layout.item.trade-currency': 'Tiền tệ giao dịch / Tỷ giá',
  'form.layout.item.trade-currency-desc':
    'Nhập giao dịch bằng loại tiền tệ khác với tỷ giá thủ công tùy chọn.',
  'form.layout.item.exchange-desc':
    'Trường sàn giao dịch cho lệnh cổ phiếu và crypto.',
  'form.layout.item.direct-pnl-toggle-desc':
    'Chuyển một lệnh sang nhập tổng P&L thay vì giá thoát.',
  'form.layout.item.trade-status': 'Trạng thái mở/đóng',
  'form.layout.item.trade-status-desc':
    'Đánh dấu giao dịch nhập theo kết quả là vẫn đang mở. Khi ẩn, giao dịch được lưu là đã đóng.',
  'form.layout.manual-fx-rate': 'Ghi đè tỷ giá',
  'form.layout.result-r': 'Kết quả theo R',
  'form.layout.mae-mfe-entry': 'Nhập MAE / MFE dưới dạng',
  'form.layout.position-size-quantity': 'Số lượng',
  'form.layout.position-size-home-widget':
    'Cũng được dùng bởi widget Quy mô vị thế trên Trang chủ.',
  'form.layout.trade-times': 'Thời gian giao dịch',
  'form.layout.trade-times-minutes': 'HH:MM',
  'form.layout.trade-times-seconds': 'HH:MM:SS',
  'form.layout.entry-time': 'Thời gian giao dịch',
  'form.field.account': 'Tài khoản',
  'form.field.prop-challenge-phase': 'Giai đoạn: {name}',
  'form.field.prop-challenge-phase.none':
    'Không có giai đoạn tại thời điểm này',
  'form.field.asset-type': 'Loại tài sản',
  'form.field.asset-type.stock': 'Cổ phiếu',
  'form.field.asset-type.options': 'Quyền chọn',
  'form.field.asset-type.futures': 'Hợp đồng tương lai',
  'form.field.asset-type.forex': 'Ngoại hối',
  'form.field.asset-type.crypto': 'tiền điện tử',
  'form.field.asset-type.cfd': 'CFD',
  'form.field.direction': 'Hướng',
  'form.field.direction.long': 'Long',
  'form.field.direction.short': 'Short',
  'form.field.commission': 'Hoa hồng',
  'form.field.commission-type': 'Kiểu',
  'form.field.rebate': 'Hoàn phí',
  'form.field.swap': 'Swap',

  'form.field.other-fees': 'Các khoản phí khác',
  'form.field.stop-loss': 'Dừng lỗ',
  'form.field.take-profit': 'Chốt lời',
  'form.field.take-profit-short': 'TP',
  'form.field.target-price': 'Giá mục tiêu',
  'form.field.close-percent': '% đóng',
  'form.field.close-size': 'Khối lượng đóng',
  'form.placeholder.close-size': '0.5',
  'form.layout.take-profit-unit': 'Lượng đóng chốt lời theo',
  'form.layout.take-profit-unit-percent': '% đóng',
  'form.layout.take-profit-unit-size': 'Khối lượng',
  'trade.validation.take-profit-size-number':
    'Khối lượng chốt lời phải là số hợp lệ.',
  'trade.validation.take-profit-size-positive':
    'Khối lượng chốt lời phải lớn hơn 0.',
  'trade.validation.take-profit-total-size-range':
    'Tổng khối lượng chốt lời không được vượt quá kích thước vị thế.',
  'form.risk.unit': 'Đơn vị số tiền rủi ro',
  'form.risk.amount-percent': 'Số tiền rủi ro (phần trăm)',
  'form.risk.based-on': 'Cơ sở tính rủi ro',
  'form.risk.choose-account-balance': 'Chọn số dư tài khoản',
  'form.risk.choose-balance': 'Chọn một số dư để tính rủi ro.',
  'form.risk.select-account': 'Chọn tài khoản để tính rủi ro.',
  'form.risk.loading-balances': 'Đang tải số dư tài khoản…',
  'form.risk.balance-unavailable':
    'Tài khoản này không có số dư dương để tính rủi ro.',
  'form.risk.currency-mismatch': 'Dùng số dư bằng đồng tiền của giao dịch.',
  'form.risk.invalid-amount': 'Nhập tỷ lệ cho ra số tiền rủi ro hợp lệ.',
  'form.risk.one-risk-amount': 'Một số tiền rủi ro cho giao dịch.',
  'form.risk.account-balance': 'Số dư tài khoản: {balance}',
  'form.field.risk-amount': 'Số tiền rủi ro',
  'form.field.profit-loss': 'Lãi/Lỗ',
  'form.field.total-pnl': 'P&L giao dịch gốc',
  'form.field.total-pnl-r': 'P&L giao dịch gốc (R)',
  'form.field.direct-pnl-r-placeholder': 'ví dụ 2 hoặc -1',
  'form.field.trade-status': 'Trạng thái',
  'form.field.trade-status.closed': 'Đã đóng',
  'form.field.trade-status.open': 'Đang mở',
  'form.field.mae-placeholder-r': 'Mức sụt giảm tối đa theo R',
  'form.field.mfe-placeholder-r': 'Lợi nhuận tối đa theo R',
  'form.r-entry.one-r': '1R tương ứng {amount}',
  'form.r-entry.saved-without-risk':
    'Đã lưu là {amount}. Thêm số tiền rủi ro hoặc stop loss để hiển thị theo R.',
  'form.r-entry.stop-unpriced':
    'Thêm quy mô hợp đồng hoặc giá trị tick để stop loss có thể tính 1R.',
  'form.r-entry.set-risk-amount': 'Đặt số tiền rủi ro',
  'form.r-entry.set-default-risk': 'Đặt rủi ro mặc định',
  'form.r-entry.needs-risk':
    'Thêm số tiền rủi ro hoặc stop loss để nhập giá trị theo R.',
  'trade.validation.r-entry-needs-risk':
    'Thêm số tiền rủi ro hoặc stop loss để có thể lưu giá trị R này.',
  'form.field.realized-pnl': 'Lãi & lỗ đã thực hiện',
  'form.field.floating-pnl': 'Lãi/Lỗ thả nổi',
  'form.field.total-costs': 'Tổng chi phí:',
  'form.field.setup': 'Setup',
  'form.field.mistake': 'Sai lầm',
  'form.field.tags': 'Thẻ',
  'form.field.trade-thesis': 'Luận điểm giao dịch',
  'form.field.time': 'Thời gian',
  'form.field.price': 'Giá',

  'form.field.entries': 'Lệnh vào',
  'form.field.exits': 'Thoát',
  'form.field.dividends': 'Cổ tức',
  'form.field.dividend-amount': 'Số tiền cổ tức',
  'form.field.optional': '(không bắt buộc)',
  'form.field.closed': 'đã đóng',
  'form.field.incl-costs': '(bao gồm chi phí)',
  'form.field.commission-type.fixed': 'Cố định',
  'form.field.commission-type.percentage': 'Tỷ lệ phần trăm (%)',
  'form.calculated': 'Đã tính toán',
  'form.account-empty-state.title': 'Thiết lập tài khoản đầu tiên của bạn',
  'form.account-empty-state.description':
    'Tài khoản theo dõi số dư để Journalit tính được lợi nhuận, rủi ro và mức sụt giảm. Tạo một tài khoản chỉ cần một cái tên.',
  'form.account-empty-state.create-account': 'Tạo tài khoản',
  'form.account-empty-state.submit-disabled':
    'Trước tiên hãy tạo một tài khoản để lưu giao dịch này.',
  'form.empty.take-profits': 'Chưa có mục tiêu chốt lời',
  'form.action.remove-take-profit': 'Xóa chốt lời',
  'form.field.position-size': 'Kích thước vị thế',
  'form.field.position-size.shares': 'Cổ phiếu',
  'form.field.position-size.contracts': 'Hợp đồng',
  'form.field.position-size.lots': 'Lô',
  'form.field.position-size.amount': 'Số lượng',
  'form.field.position-size.cfd-units': 'Đơn vị CFD',
  'form.field.instrument': 'Mã giao dịch',
  'form.field.instrument.ticker': 'Mã CK',
  'form.field.instrument.option-symbol': 'Mã quyền chọn',
  'form.field.instrument.future-symbol': 'Mã hợp đồng tương lai',
  'form.field.instrument.forex-pair': 'Cặp ngoại hối',
  'form.field.instrument.crypto-symbol': 'Mã tiền điện tử',
  'form.field.instrument.cfd-symbol': 'Mã CFD',
  'form.field.exchange': 'Sàn giao dịch',
  'form.field.expiration-date': 'Ngày hết hạn',
  'form.field.strike-price': 'Giá thực hiện',
  'form.field.contract-size': 'Quy mô hợp đồng',
  'form.field.option-type': 'Loại quyền chọn',
  'form.field.option-type.call': 'CALL',
  'form.field.option-type.put': 'PUT',
  'form.field.dollars-per-point': 'Đô la mỗi điểm',
  'form.field.tick-size': 'Bước giá',
  'form.field.tick-value': 'Giá trị tick',
  'form.field.lot-size': 'Kích thước lô',
  'form.field.custom-lot-size': 'Kích thước lô tùy chỉnh',
  'form.field.pip-value': 'Giá trị Pip',
  'form.field.leverage-ratio': 'Tỷ lệ đòn bẩy',
  'form.field.trade-currency': 'Tiền tệ giao dịch',
  'form.field.fx-rate': 'Tỷ giá sang {base}',
  'form.field.fx-rate-override': 'Ghi đè tỷ giá ({quote} → {base})',
  'form.forex.using-manual-rate': 'Đang dùng tỷ giá thủ công',
  'form.field.lot-size.standard': 'Tiêu chuẩn (100.000)',
  'form.field.lot-size.mini': 'Nhỏ (10.000)',
  'form.field.lot-size.micro': 'Vi mô (1.000)',
  'form.field.lot-size.custom': 'Tùy chỉnh',
  'form.field.image-url-placeholder':
    'Dán URL hoặc đường dẫn tệp phương tiện...',
  'form.field.image-duplicate-error': 'Hình ảnh này đã được thêm vào.',
  'form.field.trade-image-alt': 'Hình ảnh giao dịch',

  'form.field.value-dollar': 'Giá trị ($)',
  'form.field.dollar-amount-placeholder': 'Số tiền đô la',
  'form.field.direct-pnl-placeholder': 'Nhập số tiền lãi hoặc lỗ',

  'form.field.mae-placeholder-currency': 'MAE tối đa trong {currency}',
  'form.field.mfe-placeholder-currency': 'Lợi nhuận tối đa trong {currency}',
  'form.placeholder.select-accounts': 'Chọn tài khoản',
  'form.placeholder.commission': '0,15',
  'form.placeholder.commission-alt': '5,50',
  'form.placeholder.rebate': 'Giảm giá hoa hồng/tín dụng',
  'form.placeholder.swap': 'Tài trợ qua đêm',
  'form.placeholder.other-fees': 'Nền tảng/phí quy định',
  'form.placeholder.dividend-amount': 'Số tiền mặt, dương hoặc âm',
  'form.placeholder.stop-loss': 'Giá dừng',
  'form.layout.stop-loss-unit': 'Lượng dừng lỗ theo',
  'form.layout.stop-loss-unit-percent': '% vị thế',
  'form.layout.stop-loss-unit-size': 'Khối lượng',
  'form.field.stop-loss-short': 'SL',
  'form.field.stop-price': 'Giá dừng',
  'form.field.stop-loss-percent': '% vị thế',
  'form.field.stop-loss-size': 'Khối lượng',
  'form.action.remove-stop-loss': 'Xóa dừng lỗ',
  'form.stop-loss.coverage': 'Các mức dừng bao phủ {percent} vị thế.',
  'form.stop-loss.coverage-partial':
    'Rủi ro dùng Số tiền rủi ro cho đến khi mọi đơn vị đều có mức dừng.',
  'form.placeholder.stop-loss-rest': 'Phần còn lại',
  'form.empty.stop-losses': 'Chưa có mức cắt lỗ nào',
  'tradelog.tooltip.stop-losses': 'Các mức cắt lỗ',
  'form.placeholder.stop-loss-size-amount': '{size} đơn vị',
  'trade.validation.stop-loss-price-required': 'Cần nhập giá dừng lỗ.',
  'trade.validation.stop-loss-close-percent-number':
    'Phần trăm dừng lỗ phải là số hợp lệ.',
  'trade.validation.stop-loss-close-percent-range':
    'Phần trăm dừng lỗ phải từ 1 đến 100.',
  'trade.validation.stop-loss-size-number':
    'Khối lượng dừng lỗ phải là số hợp lệ.',
  'trade.validation.stop-loss-size-positive':
    'Khối lượng dừng lỗ phải lớn hơn 0.',
  'trade.validation.stop-loss-single-blank-amount':
    'Chỉ một mức dừng lỗ được để trống lượng.',
  'trade.validation.stop-loss-total-over-position':
    'Các mức dừng lỗ bao phủ nhiều hơn vị thế.',
  'trade.details.stop-loss-count': '{count} mức dừng',
  'form.placeholder.target-price': 'Giá mục tiêu',
  'form.placeholder.close-percent': '50%',
  'form.placeholder.risk-amount': 'Rủi ro dự kiến ​​bằng tiền tệ',
  'form.placeholder.fx-rate':
    '1 {currency} = ? {base} (trống: tỷ giá hằng ngày)',
  'form.placeholder.custom-tag': 'Nhập thẻ tùy chỉnh và nhấn Enter',
  'form.placeholder.thesis': 'Nhập luận điểm của bạn cho giao dịch này...',

  'form.placeholder.exchange-stock': 'ví dụ: NYSE, NASDAQ',
  'form.placeholder.exchange-crypto': 'ví dụ: Binance, Coinbase',
  'form.placeholder.futures-point-value': 'ví dụ: 50 cho ES1',
  'form.placeholder.leverage': 'ví dụ: 100 cho 1:100',
  'form.entry-exit.add-entry': '+ Thêm vào lệnh',
  'form.entry-exit.backtest-day':
    'Ngày {date}, ngày của giao dịch backtest gần nhất của bạn.',
  'form.entry-exit.use-today': 'Dùng hôm nay',
  'form.entry-exit.add-exit': '+ Thêm thoát lệnh',
  'form.entry-exit.remove-entry': 'Xóa vào lệnh',
  'form.entry-exit.remove-exit': 'Xóa thoát lệnh',
  'form.dividends.add-dividend': '+ Thêm cổ tức',
  'form.dividends.remove-dividend': 'Xóa cổ tức',
  'form.dividends.total-dividends': 'Tổng cổ tức:',
  'form.entry-exit.total-entry-size': 'Tổng kích thước vào lệnh:',
  'form.entry-exit.remaining-position': 'Vị thế còn lại:',
  'form.entry-exit.open': '(Mở)',
  'form.entry-exit.closed': '(Đã đóng)',
  'form.entry-exit.direct-pnl': 'Nhập trực tiếp PnL giao dịch thay vì giá',
  'form.trade-type.title': 'Loại giao dịch',
  'form.trade-type.subtitle': 'Chọn loại giao dịch bạn đang tạo',
  'form.trade-type.regular': 'Giao dịch thông thường',
  'form.trade-type.regular-desc':
    'Giao dịch bình thường với đầy đủ dữ liệu vào và ra',
  'form.trade-type.missed': 'Giao dịch bị lỡ',
  'form.trade-type.missed-desc':
    'Cơ hội giao dịch mà bạn đã bỏ lỡ - Các trường PnL và Tài khoản là tùy chọn',
  'form.trade-type.backtest': 'Giao dịch backtest',
  'form.trade-type.backtest-desc':
    'Kịch bản backtesting cho mục đích phân tích',
  'form.trade-type.missed-reason': 'Tại sao bạn bỏ lỡ giao dịch này?',
  'form.trade-type.missed-reason-placeholder':
    'Hãy mô tả lý do tại sao bạn bỏ lỡ cơ hội giao dịch này...',
  'form.trade-type.exit-reason': 'Giao dịch sẽ thoát lệnh như thế nào?',
  'form.trade-type.exit-reason-placeholder':
    'Hãy mô tả giao dịch này sẽ diễn ra như thế nào...',
  'button.save': 'Lưu',
  'button.cancel': 'Hủy bỏ',
  'button.close': 'Đóng',
  'button.done': 'Xong',
  'button.edit': 'Chỉnh sửa',
  'button.delete': 'Xóa bỏ',
  'button.update': 'Cập nhật',
  'button.open': 'Mở',
  'button.add': 'Thêm vào',
  'button.create': 'Tạo nên',
  'button.reset': 'Đặt lại',
  'button.reset-to-defaults': 'Đặt lại về mặc định',

  'button.confirm': 'Xác nhận',

  'button.back': 'Quay lại',
  'button.add-trade': 'Thêm giao dịch',
  'button.update-trade': 'Cập nhật giao dịch',
  'button.save-changes': 'Lưu thay đổi',
  'button.delete-all': 'Xóa tất cả',
  'button.clear-all': 'Xóa tất cả',

  'button.cancel-reset': 'Hủy Đặt lại',
  'button.proceed-anyway': 'Vẫn tiếp tục',
  'button.mark-reviewed': 'Đánh dấu đã đánh giá',
  'button.maybe-later': 'Có lẽ sau này',
  'button.upgrade-now': 'Nâng cấp ngay bây giờ',

  'button.learn-more': 'Tìm hiểu thêm',
  'button.upload-image': 'Tải phương tiện lên',
  'button.discord': 'Discord',
  'form.error.image-upload-unavailable': 'Tải lên hình ảnh không có sẵn',
  'trade.header.unknown-instrument': 'Mã không xác định',
  'validation.edit': 'BIÊN TẬP',
  'validation.fix-errors': 'Vui lòng sửa các lỗi sau:',
  'validation.basic-tab-errors.one': 'Tab cơ bản có lỗi {count}',
  'validation.basic-tab-errors.few': 'Tab cơ bản có lỗi {count}',
  'validation.basic-tab-errors.many': 'Tab cơ bản có lỗi {count}',
  'validation.basic-tab-errors.other': 'Tab cơ bản có lỗi {count}',
  'validation.details-tab-errors.one': 'Tab chi tiết có lỗi {count}',
  'validation.details-tab-errors.few': 'Tab chi tiết có lỗi {count}',
  'validation.details-tab-errors.many': 'Tab chi tiết có lỗi {count}',
  'validation.details-tab-errors.other': 'Tab chi tiết có lỗi {count}',
  'validation.advanced-tab-errors.one': 'Tab nâng cao có lỗi {count}',
  'validation.advanced-tab-errors.few': 'Tab nâng cao có lỗi {count}',
  'validation.advanced-tab-errors.many': 'Tab nâng cao có lỗi {count}',
  'validation.advanced-tab-errors.other': 'Tab nâng cao có lỗi {count}',
  'validation.complete-required':
    'Vui lòng hoàn thành tất cả các trường bắt buộc',

  'validation.missed-trade-requires-exit':
    'Các giao dịch bị bỏ lỡ phải có dữ liệu thoát với giá khác 0. Chúng đại diện cho những cơ hội đã trôi qua, do đó bạn phải xác định rõ giá thoát sẽ là bao nhiêu.',
  'trade.validation.entry-required': 'Ít nhất một mục là bắt buộc.',
  'trade.validation.entry-time-required': 'Thời gian vào lệnh là bắt buộc.',
  'trade.validation.entry-price-required': 'Giá đầu vào là bắt buộc.',
  'trade.validation.entry-size-positive': 'Kích thước vào lệnh phải lớn hơn 0.',
  'trade.validation.exit-required-closed':
    'Cần có ít nhất một lần thoát cho các giao dịch đã đóng.',
  'trade.validation.exit-time-required': 'Thời gian thoát là cần thiết.',
  'trade.validation.exit-price-required': 'Giá thoát là bắt buộc.',
  'trade.validation.exit-size-positive': 'Kích thước thoát phải lớn hơn 0.',
  'trade.validation.exit-size-exceeds-entry':
    'Tổng kích thước thoát không thể vượt quá tổng kích thước nhập.',
  'trade.validation.exit-before-entry':
    'Việc thoát không thể xảy ra trước lần nhập đầu tiên.',
  'trade.validation.dividend-time-required':
    'Thời gian chia cổ tức là cần thiết.',
  'trade.validation.dividend-amount-nonzero':
    'Số tiền cổ tức phải là số khác 0.',
  'trade.validation.direct-pnl-required': 'Vui lòng nhập giá trị lãi/lỗ.',
  'trade.validation.entry-time-select': 'Vui lòng chọn thời gian vào.',
  'trade.validation.direction-required': 'Hãy chọn một hướng.',
  'trade.validation.asset-type-required': 'Vui lòng chọn một loại tài sản.',
  'trade.validation.ticker-required': 'Vui lòng chọn một Mã.',
  'trade.validation.ticker-invalid':
    'Nhập mã giao dịch hợp lệ (chỉ chữ cái, số và dấu chấm).',
  'trade.validation.account-required': 'Vui lòng chọn ít nhất một tài khoản.',
  'trade.validation.exit-time-select': 'Vui lòng chọn thời gian thoát.',
  'trade.validation.entry-price-invalid': 'Vui lòng nhập giá vào hợp lệ.',
  'trade.validation.exit-price-invalid': 'Vui lòng nhập giá thoát hợp lệ.',
  'trade.validation.position-size-invalid':
    'Vui lòng nhập kích thước vị thế hợp lệ.',
  'trade.validation.exit-time-after-entry':
    'Thời gian thoát lệnh phải sau thời gian vào lệnh.',
  'trade.validation.expiration-date-required': 'Vui lòng chọn ngày hết hạn.',
  'trade.validation.strike-price-required': 'Vui lòng nhập giá thực hiện.',
  'trade.validation.option-type-required':
    'Vui lòng chọn loại quyền chọn (CALL hoặc PUT).',
  'trade.validation.contract-size-positive':
    'Kích thước hợp đồng phải lớn hơn 0.',
  'trade.validation.dollars-per-point-min':
    'Vui lòng nhập Đô la mỗi điểm (tối thiểu 0,01).',
  'trade.validation.lot-size-nonnegative': 'Kích thước lô phải lớn hơn 0.',
  'trade.validation.leverage-positive': 'Tỷ lệ đòn bẩy phải lớn hơn 0.',
  'trade.validation.commission-type-invalid':
    'Loại hoa hồng phải là "fixed" hoặc "percentage".',
  'trade.validation.commission-number': 'Hoa hồng phải là một con số.',
  'trade.validation.commission-percentage-range':
    'Phần trăm hoa hồng phải nằm trong khoảng từ 0 đến 100.',
  'trade.validation.rebate-options-only':
    'Giảm giá chỉ được phép cho các giao dịch quyền chọn.',
  'trade.validation.rebate-number': 'Giảm giá phải là một con số.',
  'trade.validation.rebate-positive': 'Giảm giá phải là một giá trị tích cực.',
  'trade.validation.swap-invalid': 'Số tiền hoán đổi không hợp lệ.',
  'trade.validation.fees-number': 'Lệ phí phải là một con số.',
  'trade.validation.risk-number': 'Mức độ rủi ro phải là một con số.',
  'trade.validation.risk-valid-number':
    'Số tiền rủi ro phải là một con số hợp lệ.',
  'trade.validation.risk-positive': 'Số tiền rủi ro phải lớn hơn 0.',
  'trade.validation.fx-rate-number': 'Tỷ giá phải là một số hợp lệ.',
  'trade.validation.fx-rate-positive': 'Tỷ giá phải lớn hơn 0.',
  'trade.validation.stop-loss-number': 'Điểm dừng lỗ phải là một con số.',
  'trade.validation.stop-loss-valid-number': 'Điểm dừng lỗ phải là số hợp lệ.',
  'trade.validation.take-profit-price-required': 'Giá chốt lời là bắt buộc.',
  'trade.validation.take-profit-price-number': 'Giá chốt lời phải là một số.',
  'trade.validation.take-profit-price-valid-number':
    'Giá chốt lời phải là một số hợp lệ.',
  'trade.validation.take-profit-close-percent-number':
    'Phần trăm đóng chốt lời phải là một số.',
  'trade.validation.take-profit-close-percent-valid-number':
    'Phần trăm đóng chốt lời phải là một số hợp lệ.',
  'trade.validation.take-profit-close-percent-range':
    'Phần trăm đóng chốt lời phải nằm trong khoảng từ 1 đến 100.',
  'trade.validation.take-profit-total-close-percent-range':
    'Tổng phần trăm đóng chốt lời không được vượt quá 100.',
  'validation.custom-field.key-empty': 'Khóa trường không được để trống',
  'validation.custom-field.key-conflict':
    'Tên trường này xung đột với các trường giao dịch tích hợp',
  'validation.custom-field.key-format':
    'Khóa trường phải bắt đầu bằng một chữ cái và chỉ chứa các chữ cái, số và dấu gạch dưới',
  'validation.custom-field.required': '{label} là bắt buộc',
  'validation.custom-field.text': '{label} phải là văn bản',
  'validation.custom-field.min-length':
    '{label} phải có ít nhất {minLength} ký tự',
  'validation.custom-field.max-length':
    '{label} không được nhiều hơn ký tự {maxLength}',
  'validation.custom-field.pattern-invalid': 'Định dạng {label} không hợp lệ',
  'validation.custom-field.pattern-invalid-pattern':
    '{label} có mẫu xác thực không hợp lệ',
  'validation.custom-field.number': '{label} phải là một số',
  'validation.custom-field.min': '{label} ít nhất phải là {min}',
  'validation.custom-field.max': '{label} không được lớn hơn {max}',
  'validation.custom-field.selection': '{label} phải là lựa chọn hợp lệ',
  'validation.custom-field.option': '{label} phải là một tùy chọn hợp lệ',
  'validation.custom-field.array': '{label} phải là một mảng các lựa chọn',
  'validation.custom-field.invalid-option':
    '{label} chứa tùy chọn không hợp lệ: {item}',
  'validation.custom-field.date': '{label} phải là ngày hợp lệ',
  'validation.custom-field.time': '{label} phải là thời gian hợp lệ',
  'validation.custom-field.time-format':
    '{label} phải là định dạng thời gian hợp lệ (HH:MM, HH:MM:SS hoặc 12 giờ với AM/PM)',
  'validation.custom-field.time-values':
    '{label} chứa các giá trị thời gian không hợp lệ',

  'notice.login-success': 'Đăng nhập thành công!',
  'notice.pro-access-ready': 'Quyền truy cập PRO đã sẵn sàng.',

  'notice.logout-success': 'Đã đăng xuất thành công',
  'notice.ftp-created': 'Thông tin đăng nhập FTP được tạo thành công',
  'notice.ftp-password-rotated':
    'Thông tin đăng nhập FTP mới đã được tạo cho thiết bị này. Đồng bộ FTP trên các thiết bị khác (ví dụ: EA MetaTrader của bạn) phải được cập nhật với mật khẩu mới.',
  'notice.ftp-reused':
    'Đã tải thông tin đăng nhập FTP hiện có từ thiết bị này. Nếu chúng không còn hoạt động, hãy dùng Đặt lại mật khẩu.',
  'notice.ftp-reset': 'Đặt lại mật khẩu FTP thành công! Lưu mật khẩu mới.',
  'notice.template-saved': 'Đã lưu bố cục',
  'notice.template-created': 'Đã tạo bố cục',
  'notice.template-duplicated': 'Bố cục trùng lặp',
  'notice.template-applied': 'Bố cục được áp dụng: {name}',
  'notice.template-deleted': 'Đã xóa bố cục',
  'notice.default-template-updated': 'Đã cập nhật bố cục mặc định',
  'notice.tradelog-saved': 'Đã lưu thành công cài đặt TradeLog',
  'notice.settings-exported': 'Cài đặt được xuất sang {filename}',
  'notice.settings-imported':
    'Cài đặt được nhập thành công từ v{version}. Khởi động lại Obsidian để áp dụng tất cả các thay đổi.',
  'notice.template-switched': 'Đã chuyển sang: {name}',
  'notice.auto-sync-toggled': 'Tự động đồng bộ hóa {status}',
  'notice.auto-sync-enabled': 'đã bật',
  'notice.auto-sync-disabled': 'đã tắt',
  'notice.reset-items': 'Đặt lại các mục về mặc định',

  'notice.custom-fields-imported':
    'Đã nhập thành công các trường tùy chỉnh {count}',

  'notice.csv-template-deleted': 'Đã xóa mẫu "{name}"',
  'notice.csv-template-delete-failed': 'Không xóa được mẫu.',
  'notice.csv-template-imported': 'Mẫu "{name}" được nhập thành công',
  'notice.csv-missing-fields':
    'Hãy ánh xạ tất cả các trường bắt buộc trước khi tạo bản xem trước.',
  'notice.setups-added': 'Đã thêm thiết lập cho giao dịch {count}',
  'notice.tags-added': 'Đã thêm thẻ vào giao dịch {count}',
  'notice.mistakes-added': 'Đã thêm lỗi vào giao dịch {count}',
  'notice.trades-duplicated.one': 'Đã nhân bản {count} giao dịch',
  'notice.trades-duplicated.few': 'Đã nhân bản {count} giao dịch',
  'notice.trades-duplicated.many': 'Đã nhân bản {count} giao dịch',
  'notice.trades-duplicated.other': 'Đã nhân bản {count} giao dịch',
  'notice.trades-deleted.one': 'Đã xóa giao dịch {count}',
  'notice.trades-deleted.few': 'Đã xóa giao dịch {count}',
  'notice.trades-deleted.many': 'Đã xóa giao dịch {count}',
  'notice.trades-deleted.other': 'Đã xóa giao dịch {count}',
  'notice.mark-reviewed.one':
    'Đã đánh dấu giao dịch {count} là đã được xem xét',
  'notice.mark-reviewed.few':
    'Các giao dịch {count} được đánh dấu là đã được xem xét',
  'notice.mark-reviewed.many':
    'Các giao dịch {count} được đánh dấu là đã được xem xét',
  'notice.mark-reviewed.other':
    'Các giao dịch {count} được đánh dấu là đã được xem xét',

  'notice.error.open-journalit':
    'Không thể mở Journalit. Vui lòng thử tải lại Obsidian.',
  'notice.error.open-drc': 'Không mở được DRC.',
  'notice.error.open-trade-log': 'Không thể mở Nhật ký giao dịch.',
  'notice.error.open-csv-import': 'Không thể mở Nhập giao dịch.',
  'notice.error.open-account-dashboard': 'Không thể mở Tài khoản.',
  'notice.error.open-trade-form-edit':
    'Không thể mở biểu mẫu giao dịch ở chế độ chỉnh sửa.',
  'notice.error.open-weekly-review': 'Không thể mở Đánh giá hàng tuần.',
  'notice.error.open-monthly-review': 'Không thể mở Đánh giá hàng tháng.',
  'notice.error.open-quarterly-review': 'Không thể mở Đánh giá hàng quý.',
  'notice.error.open-yearly-review': 'Không thể mở Đánh giá hàng năm.',
  'notice.error.open-onboarding': 'Không mở được quy trình giới thiệu.',

  'notice.error.open-layout-builder': 'Không thể mở Trình tạo bố cục.',
  'notice.error.switch-template': 'Không thể chuyển đổi bố cục.',

  'notice.error.no-template-support': 'Loại ghi chú này không hỗ trợ bố cục.',
  'notice.error.no-templates': 'Không có sẵn bố cục cho loại ghi chú này.',
  'notice.error.asset-type-required':
    'Loại tài sản là bắt buộc khi thêm một công cụ',
  'notice.error.column-required': 'Ít nhất một cột phải vẫn hiển thị',
  'notice.error.save-settings': 'Lỗi lưu cài đặt.',
  'notice.error.sign-in-vault': 'Vui lòng đăng nhập để đăng ký vault của bạn.',
  'notice.error.sign-in-sync':
    'Vui lòng đăng nhập để sử dụng đồng bộ hóa tự động.',
  'notice.error.restore-auth':
    'Không thể khôi phục xác thực. Vui lòng đăng nhập lại từ Cài đặt → Xác thực.',
  'notice.error.export-settings': 'Không xuất được cài đặt.',
  'notice.error.import-settings': 'Không thể nhập cài đặt.',
  'notice.error.reset-settings': 'Không thể đặt lại cài đặt.',

  'notice.error.cannot-change-folder-during-sync':
    'Không thể thay đổi đường dẫn thư mục trong khi đang tiến hành đồng bộ hóa. Vui lòng đợi quá trình đồng bộ hóa hoàn tất.',
  'notice.error.file-not-found': 'Không tìm thấy tệp: {path}',

  'notice.error.mark-reviewed': 'Lỗi đánh dấu giao dịch là đã xem xét.',
  'notice.error.add-setups': 'Lỗi khi thêm thiết lập.',
  'notice.error.add-tags': 'Lỗi khi thêm thẻ.',
  'notice.error.add-mistakes': 'Lỗi thêm lỗi.',
  'notice.error.duplicate-trades': 'Lỗi nhân bản giao dịch.',
  'notice.error.delete-trades': 'Lỗi xóa giao dịch.',
  'notice.error.cannot-delete-builtin': 'Không thể xóa bố cục tích hợp',
  'notice.error.duplicate-to-customize': 'Sao chép bố cục này để tùy chỉnh nó',
  'notice.error.sign-out': 'Không đăng xuất được.',
  'notice.error.open-upgrade-modal':
    'Một tính năng cao cấp đã được yêu cầu nhưng hộp thoại nâng cấp không tải được.',

  'notice.plugin-updated': 'Journalit đã được cập nhật lên v{version}!',
  'notice.info.settings-recovered':
    'Cài đặt đã được khôi phục từ bản sao lưu. Một số thay đổi gần đây có thể bị mất.',
  'notice.info.cannot-remove-locked': 'Không thể xóa các widget bị khóa',
  'notice.sync-mapping.updating':
    'Đang cập nhật ánh xạ đồng bộ hóa giao dịch cho đường dẫn thư mục mới...',
  'notice.sync-mapping.updated':
    'Đã cập nhật thành công ánh xạ đồng bộ hóa giao dịch',
  'notice.error.sync-mapping-update-failed':
    'Không thể cập nhật ánh xạ đồng bộ hóa giao dịch. Vui lòng khởi động lại plugin.',
  'tradelog.title': 'Nhật ký giao dịch',
  'tradelog.root.all-trades': 'Tất cả giao dịch',
  'tradelog.view.selector.label': 'Xem',

  'trade-form.guide.customization-page.title':
    'Điều chỉnh biểu mẫu theo quy trình của bạn',
  'trade-form.guide.customization-page.description':
    'Tại đây bạn có thể hiển thị, ẩn và sắp xếp lại các khối tùy chọn. Giữ biểu mẫu tập trung vào những trường bạn thực sự dùng.',
  'trade-form.guide.finish.title': 'Đó là tính năng tùy chỉnh',
  'trade-form.guide.finish.description':
    'Bạn có thể quay lại nút này bất cứ lúc nào biểu mẫu giao dịch cần phù hợp với một quy trình ghi nhật ký khác.',
  'tradelog.guide.empty.intro.title': 'Chào mừng đến với Nhật ký giao dịch',
  'tradelog.guide.empty.intro.description':
    'Trang này trở thành nơi chính để bạn duyệt, sắp xếp và xem xét các giao dịch. Sau khi thêm giao dịch, bạn cũng sẽ có được chuyến tham quan Nhật ký giao dịch đầy đủ.',
  'tradelog.guide.empty.state.title': 'Không có dữ liệu giao dịch',
  'tradelog.guide.empty.state.description':
    'Nhập các giao dịch trước đây để khám phá hiệu suất ngay, hoặc ghi lại một giao dịch mới theo cách thủ công.',
  'tradelog.guide.intro.title': 'Đây là Nhật ký giao dịch của bạn',
  'tradelog.guide.intro.description':
    'Sử dụng trang này để xem xét từng giao dịch một, sắp xếp, lọc chúng và thực hiện thay đổi cho nhiều giao dịch cùng một lúc.',
  'tradelog.guide.view-selector.title':
    'Chọn cách bạn muốn xem lại lịch sử của mình',
  'tradelog.guide.view-selector.description':
    'Sử dụng menu này để chuyển đổi giữa bảng giao dịch đầy đủ và các chế độ xem theo thời gian được nhóm lại như tháng, tuần hoặc ngày. Giao dịch là mặc định nhưng các chế độ xem được nhóm rất hữu ích khi bạn muốn xem lại theo thời gian.',
  'tradelog.guide.filters.title':
    'Sử dụng các bộ lọc để thu hẹp Nhật ký giao dịch',
  'tradelog.guide.filters.description':
    'Mở bộ lọc khi bạn chỉ muốn xem xét một số tài khoản, thiết lập, thẻ, loại giao dịch, trạng thái hoặc ngày nhất định. Bạn cũng có thể loại trừ bất kỳ giá trị nào để bỏ các giao dịch đó ra.',
  'tradelog.guide.sorting.title': 'Nhấp vào tiêu đề cột để sắp xếp bảng',
  'tradelog.guide.sorting.description':
    'Trong chế độ xem Giao dịch, hãy nhấp vào tiêu đề cột có thể sắp xếp để sắp xếp lại bảng. Ví dụ: nhấp vào P&L ròng để sắp xếp theo số tiền thắng lớn nhất và khoản lỗ lớn nhất của bạn.',
  'tradelog.guide.gallery-mode.title': 'Còn có thư viện ảnh',
  'tradelog.guide.gallery-mode.description':
    'Chuyển chế độ tại đây để duyệt ảnh chụp giao dịch dưới dạng thư viện. Một hướng dẫn ngắn sẽ giới thiệu khi bạn mở lần đầu.',
  'tradelog.guide.open-trades.title':
    'Nhấp vào giao dịch khi bạn muốn mở ghi chú của giao dịch đó',
  'tradelog.guide.open-trades.description':
    'Ở chế độ bình thường, nhấp vào giao dịch sẽ mở giao dịch đó. Trong chế độ chọn nhiều mục, thay vào đó, nhấp vào sẽ chọn nó. Chuyển đổi giữa hai hành vi đó tùy thuộc vào những gì bạn muốn làm.',
  'dashboard.guide.empty.intro.title':
    'Chào mừng bạn đến với Bảng điều khiển của bạn',
  'dashboard.guide.empty.intro.description':
    'Dashboard của bạn sẽ trở nên hữu ích ngay khi Journalit có lịch sử giao dịch để phân tích.',
  'dashboard.guide.empty.state.title': 'Mang theo lịch sử giao dịch của bạn',
  'dashboard.guide.empty.state.description':
    'Nhập các giao dịch trước đây để bắt đầu với dữ liệu hiệu suất có ý nghĩa, hoặc thêm giao dịch thủ công nếu bạn đang ghi lại những giao dịch đầu tiên.',
  'dashboard.guide.main.intro.title': 'Đây là bảng điều khiển của bạn',
  'dashboard.guide.main.intro.description':
    'Sử dụng trang này để theo dõi hiệu suất của bạn, xem lại số liệu thống kê và giữ các biểu đồ hữu ích nhất của bạn ở một nơi.',
  'dashboard.guide.main.filters.title':
    'Bộ lọc thay đổi toàn bộ Bảng điều khiển',
  'dashboard.guide.main.filters.description':
    'Sử dụng bộ lọc khi bạn muốn mọi thống kê và biểu đồ trên trang này cập nhật theo phạm vi ngày, tài khoản, thiết lập, thẻ hoặc loại giao dịch khác. Bạn cũng có thể loại trừ bất kỳ giá trị nào để bỏ các giao dịch đó ra.',
  'dashboard.guide.main.edit-layout.title':
    'Bật chế độ chỉnh sửa để tùy chỉnh trang này',
  'dashboard.guide.main.edit-layout.description':
    'Nhấp vào Chỉnh sửa bố cục để mở khóa việc di chuyển, thay đổi kích thước, xóa và thêm tiện ích Bảng điều khiển.',
  'dashboard.guide.main.open-widget-selector.title': 'Mở Thêm tiện ích',
  'dashboard.guide.main.open-widget-selector.description':
    'Nhấp vào Thêm tiện ích để thêm nhiều biểu đồ hơn và khôi phục các tiện ích bạn đã xóa trước đó.',
  'dashboard.guide.main.widget-picker.title': 'Chọn nội dung bạn muốn hiển thị',
  'dashboard.guide.main.widget-picker.description':
    'Ngăn này hiển thị bản xem trước của mọi biểu đồ và chỉ số. Nhấp vào một mục để thêm; những mục đã có trên Bảng điều khiển nằm trong mục Đang dùng.',
  'dashboard.guide.main.metrics.title':
    'Những thẻ hàng đầu này là bản tóm tắt nhanh của bạn',
  'dashboard.guide.main.metrics.description':
    'Hàng trên cùng cung cấp cho bạn các câu trả lời nhanh như lợi nhuận, tỷ lệ thắng và tổng số giao dịch. Trong chế độ chỉnh sửa, bạn có thể thay đổi thẻ nào xuất hiện và sắp xếp lại chúng.',
  'dashboard.guide.main.bottom.title':
    'Đây là nơi diễn ra việc di chuyển và thay đổi kích thước',
  'dashboard.guide.main.bottom.description':
    'Khi Chỉnh sửa bố cục đang bật, hãy kéo tiện ích để di chuyển tiện ích đó. Để thay đổi kích thước tiện ích, hãy kéo góc dưới bên phải của tiện ích đó. Đây là bước nhiều người dùng bỏ qua.',
  'dashboard.guide.main.save-layout.title':
    'Lưu bố cục của bạn khi bạn hoàn tất',
  'dashboard.guide.main.save-layout.description':
    'Khi bạn tùy chỉnh xong, hãy nhấp vào Lưu bố cục để giữ các thay đổi của bạn. Bạn có thể quay lại và chỉnh sửa lại trang này bất cứ lúc nào.',
  'home.guide.intro.title': 'Chào mừng đến với Trang chủ',
  'home.guide.intro.description':
    'Đây là trang chính của bạn. Nó hiển thị số liệu thống kê giao dịch, hành động nhanh và lối tắt đến phần còn lại của Journalit.',
  'home.guide.filters.title':
    'Các nút này thay đổi nội dung hiển thị của tiện ích của bạn',
  'home.guide.filters.description':
    'Lọc theo khoảng thời gian, loại giao dịch hoặc tài khoản. Chọn Tuần hoặc đặt ngày Từ/Đến (bao gồm) bằng Phạm vi tùy chỉnh. Tiện ích theo khoảng thời gian sẽ theo lựa chọn của bạn; tiện ích trực tiếp vẫn cập nhật trực tiếp.',
  'home.guide.customize.title': 'Bật chế độ chỉnh sửa để tùy chỉnh Trang chủ',
  'home.guide.customize.description':
    'Bấm vào nút này để bắt đầu tùy chỉnh. Chế độ chỉnh sửa mở khóa việc di chuyển, thay đổi kích thước, xóa và thêm tiện ích.',
  'home.guide.quick-links-position.title':
    'Di chuyển Liên kết nhanh lên trên hoặc xuống dưới các tiện ích',
  'home.guide.quick-links-position.description':
    'Sử dụng nút này để chọn xem hàng Liên kết nhanh nằm phía trên khu vực tiện ích chính hay bên dưới nó.',
  'home.guide.quick-links.title':
    'Các Liên kết Nhanh này là các phím tắt nhanh của bạn',
  'home.guide.quick-links.description':
    'Liên kết Nhanh cung cấp cho bạn các phím tắt chỉ bằng một cú nhấp chuột đến các trang và hành động phổ biến. Ở chế độ chỉnh sửa, bạn cũng có thể ẩn các liên kết bạn không muốn hiển thị ở đây.',
  'home.guide.move-and-resize.title':
    'Di chuyển và thay đổi kích thước các vật dụng của bạn',
  'home.guide.widget-picker.title': 'Thêm tiện ích tại đây',
  'home.guide.widget-picker.description':
    'Xem trước và thêm widget, khôi phục Liên kết Nhanh hoặc thêm lối tắt tài khoản và thiết lập. Mọi thứ đã có trên Trang chủ được liệt kê trong mục Đang dùng, nơi bạn có thể gỡ bỏ.',
  'home.guide.move-and-resize.description':
    'Đây là khu vực chính bạn có thể sắp xếp lại trong chế độ chỉnh sửa. Kéo tiện ích để di chuyển chúng hoặc kéo tiện ích từ góc dưới bên phải để thay đổi kích thước.',
  'home.guide.add-widget.title': 'Thêm mục vào Trang chủ',
  'home.guide.add-widget.description':
    'Mở Thêm tiện ích để thêm widget, Liên kết Nhanh hoặc lối tắt tài khoản và thiết lập.',
  'home.guide.save-layout.title': 'Lưu bố cục của bạn khi bạn hoàn tất',
  'home.guide.save-layout.description':
    'Khi bạn hài lòng với bố cục, hãy nhấp vào nút này để lưu các thay đổi của bạn và thoát khỏi chế độ chỉnh sửa.',
  'layoutBuilder.guide.intro.title': 'Đây là Trình tạo bố cục của bạn',
  'layoutBuilder.guide.intro.description':
    'Trang này kiểm soát cách cấu trúc bố cục đánh giá của bạn. Cách dễ nhất để bắt đầu là sao chép bố cục có sẵn, sau đó tùy chỉnh bản sao của bạn.',
  'layoutBuilder.guide.create-own-layout.title': 'Tạo bố cục của riêng bạn',
  'layoutBuilder.guide.create-own-layout.description':
    'Bố cục tích hợp là chỉ đọc. Nhấp vào biểu tượng sao chép trên một bố cục DRC tích hợp để nhân bản, hoặc nhấn + để bắt đầu bố cục mới. Nhấn Tiếp theo để nhân bản DRC chuẩn.',
  'layoutBuilder.guide.editor-overview.title':
    'Đây là nơi bạn chỉnh sửa bố cục',
  'layoutBuilder.guide.editor-overview.description':
    'Đổi tên bố cục tại đây, xem lại danh sách tiện ích, kéo tay cầm bên trái để sắp xếp lại các tiện ích, nhấp vào tiện ích để thay đổi và xóa bất kỳ thứ gì bạn không cần.',
  'layoutBuilder.guide.add-widget.title': 'Thêm một tiện ích',
  'layoutBuilder.guide.add-widget.description':
    'Dùng Thêm tiện ích để thêm một khối vào cuối bố cục, hoặc di chuột vào giữa hai tiện ích rồi nhấp + để chèn đúng vị trí bạn muốn.',
  'layoutBuilder.guide.choose-widget.title': 'Chọn một tiện ích',
  'layoutBuilder.guide.choose-widget.description':
    'Nhập tên, mô tả hoặc danh mục vào ô tìm kiếm, sau đó chọn tiện ích. Bạn cũng có thể nhấn Tiếp theo để Journalit chọn kết quả đầu tiên.',
  'layoutBuilder.guide.save-template.title': 'Lưu bố cục của bạn',
  'layoutBuilder.guide.save-template.description':
    'Khi bản sao của bạn trông ổn, hãy lưu nó. Bạn có thể tiếp tục tinh chỉnh nó sau khi quá trình xem xét của bạn được cải thiện.',
  'layoutBuilder.guide.set-default-template.title': 'Đặt làm bố cục mặc định',
  'layoutBuilder.guide.set-default-template.description':
    'Nhấp vào ngôi sao trên bố cục mới nếu bạn muốn các ghi chú đánh giá mới tự động sử dụng bố cục này.',
  'layoutBuilder.guide.whats-new.insert-slot.title': 'Thêm widget ở bất kỳ đâu',
  'layoutBuilder.guide.whats-new.insert-slot.description':
    'Di chuột vào giữa hai widget và nhấn + để thêm widget ngay tại đó, thay vì ở cuối.',
  'layoutBuilder.guide.whats-new.add-widget-button.title': 'Hoặc thêm vào cuối',
  'layoutBuilder.guide.whats-new.add-widget-button.description':
    'Thêm widget vẫn thêm vào cuối bố cục, và giờ sẽ cuộn đến widget mới và mở ô tìm kiếm của nó.',
  'tradelog.empty': 'Không tìm thấy giao dịch nào',
  'tradelog.processing': 'Xử lý dữ liệu giao dịch...',
  'tradelog.node.file-not-found': 'Không tìm thấy tệp giao dịch: {path}',
  'tradelog.node.expand': 'Mở rộng',
  'tradelog.node.collapse': 'Thu gọn',
  'tradelog.node.navigate-to-review': 'Điều hướng đến bài đánh giá {type}',
  'tradelog.node.performance.year': 'Năm hoạt động của {indicator}',
  'tradelog.node.performance.quarter':
    '{indicator} hoạt động theo quý của {year}',
  'tradelog.node.performance.month':
    '{indicator} tháng thực hiện của {quarter} {year}',
  'tradelog.node.performance.week':
    '{indicator} tuần thực hiện của {month} {year}',
  'tradelog.node.performance.day':
    '{indicator} ngày có hiệu suất của {week} {year}',
  'tradelog.node.performance.period':
    'Khoảng thời gian hoạt động của {indicator}',
  'tradelog.filter.winners': 'Giao dịch thắng',
  'tradelog.filter.losers': 'Giao dịch thua',
  'tradelog.filter.breakeven': 'Hòa vốn',
  'tradelog.filter.open': 'Mở',
  'tradelog.filter.closed': 'Đã đóng',
  'tradelog.type.regular': 'Thường',
  'tradelog.type.missed': 'Bỏ lỡ',
  'tradelog.type.backtest': 'Backtest',
  'tradelog.status.win': 'THẮNG',
  'tradelog.status.loss': 'LỖ',
  'tradelog.status.open': 'MỞ',
  'tradelog.status.cancelled': 'ĐÃ HỦY',
  'tradelog.status.breakeven': 'Hòa vốn',
  'tradelog.status.missed': 'BỎ LỠ',
  'tradelog.status.backtest': 'BACKTEST',
  'tradelog.status.expired': 'HẾT HẠN',
  'tradelog.no-columns': 'Không có cột nào được định cấu hình',
  'tradelog.duration.ongoing': '(đang diễn ra)',
  'tradelog.tooltip.mistakes': 'Sai lầm:',
  'tradelog.tooltip.setups': 'Setup:',
  'tradelog.tooltip.tags': 'thẻ:',
  'tradelog.tooltip.thesis': 'Luận điểm giao dịch:',
  'tradelog.tooltip.mtComment': 'MT Bình luận:',
  'tradelog.tooltip.accounts': 'Tài khoản:',
  'tradelog.copy-trade.tooltip': 'Sao chép từ {account} tại {multiplier}x',
  'tradelog.tooltip.partial-exits': 'Thoát một phần:',
  'tradelog.copy-trade.base-tooltip-title': 'Sao chép kết quả tài khoản',
  'tradelog.copy-trade.adjustment-action': 'Điều chỉnh PnL đã sao chép',
  'tradelog.copy-trade.adjustment-title': 'Điều chỉnh PnL đã sao chép',
  'tradelog.copy-trade.adjustment-description-primary':
    'Nhập điều chỉnh PnL thủ công cho giao dịch được sao chép này.',
  'tradelog.copy-trade.adjustment-description-secondary':
    'Sử dụng số âm cho các lần thực hiện/chi phí kém hơn.',
  'tradelog.copy-trade.adjustment-preview': 'Xem trước P&L ròng:',

  'tradelog.copy-trade.adjustment-invalid': 'Nhập mức điều chỉnh PnL hợp lệ.',
  'tradelog.copy-trade.adjustment-saved':
    'Đã lưu điều chỉnh PnL giao dịch đã sao chép.',
  'tradelog.tooltip.still-open': 'vẫn mở',

  'tradelog.alt.trade-image': 'Hình ảnh {instrument}',
  'tradelog.alt.trade-image-n': 'Hình ảnh {instrument} {n}',
  'tradelog.batch.delete-confirm.title': 'Xác nhận xóa',
  'tradelog.batch.delete-confirm.message.one':
    'Bạn có chắc chắn muốn xóa giao dịch đã chọn {count} không?',
  'tradelog.batch.delete-confirm.message.few':
    'Bạn có chắc chắn muốn xóa các giao dịch đã chọn {count} không?',
  'tradelog.batch.delete-confirm.message.many':
    'Bạn có chắc chắn muốn xóa các giao dịch đã chọn {count} không?',
  'tradelog.batch.delete-confirm.message.other':
    'Bạn có chắc chắn muốn xóa các giao dịch đã chọn {count} không?',
  'tradelog.batch.delete-confirm.warning': 'Không thể hoàn tác hành động này.',
  'tradelog.batch.setups.title': 'Thêm thiết lập vào giao dịch',
  'tradelog.batch.setups.placeholder': 'Chọn hoặc tạo cài đặt...',
  'tradelog.batch.tags.title': 'Thêm thẻ vào giao dịch',
  'tradelog.batch.tags.placeholder': 'Chọn hoặc tạo thẻ...',
  'tradelog.batch.mistakes.title': 'Thêm sai lầm vào giao dịch',
  'tradelog.batch.mistakes.placeholder': 'Chọn hoặc tạo ra sai lầm...',
  'tradelog.batch.none-selected': 'KHÔNG CHỌN',
  'tradelog.batch.selected-count': '{count} ĐÃ CHỌN',
  'tradelog.batch.select-all.title': 'Chọn tất cả các giao dịch hiển thị',
  'tradelog.batch.select-all.label': 'Chọn tất cả',

  'tradelog.batch.already-reviewed':
    'Tất cả các giao dịch được chọn {total} đều đã được xem xét',
  'tradelog.batch.already-reviewed-single':
    'Giao dịch được chọn đã được xem xét',
  'tradelog.batch.already-reviewed-plain': 'đã được xem xét',
  'tradelog.batch.no-updates-needed':
    'Không cần cập nhật giao dịch - tất cả {total} đều đã có {type} này',
  'tradelog.batch.already-had-all': '{count} đã có tất cả {type}',
  'tradelog.batch.errors-count.one': 'Đã xảy ra lỗi {count}',
  'tradelog.batch.errors-count.few': 'Đã xảy ra lỗi {count}',
  'tradelog.batch.errors-count.many': 'Đã xảy ra lỗi {count}',
  'tradelog.batch.errors-count.other': 'Đã xảy ra lỗi {count}',
  'tradelog.batch.enable-multi-select': 'Bật chọn nhiều',
  'tradelog.batch.disable-multi-select': 'Vô hiệu hóa nhiều lựa chọn',
  'tradelog.batch.column-settings': 'Cài đặt cột',
  'tradelog.batch.marking-reviewed': 'Đánh dấu...',
  'tradelog.batch.add-setups.aria': 'Thêm thiết lập',

  'tradelog.batch.add-setups.label': 'Thêm setup',
  'tradelog.batch.add-tags.aria': 'Thêm thẻ',

  'tradelog.batch.add-tags.label': 'Thêm thẻ',
  'tradelog.batch.add-mistakes.aria': 'Thêm lỗi',

  'tradelog.batch.add-mistakes.label': 'Thêm sai lầm',
  'tradelog.batch.adding': 'Đang thêm...',
  'tradelog.batch.add-count': 'Thêm ({count})',
  'tradelog.batch.duplicate.aria': 'Nhân bản giao dịch',
  'tradelog.batch.duplicate.label': 'Nhân bản',
  'tradelog.batch.duplicating': 'Đang nhân bản...',
  'tradelog.batch.duplicate-skipped.one':
    'Không thể nhân bản {count} ghi chú đã chọn',
  'tradelog.batch.duplicate-skipped.few':
    'Không thể nhân bản {count} ghi chú đã chọn',
  'tradelog.batch.duplicate-skipped.many':
    'Không thể nhân bản {count} ghi chú đã chọn',
  'tradelog.batch.duplicate-skipped.other':
    'Không thể nhân bản {count} ghi chú đã chọn',
  'tradelog.batch.delete.aria': 'Xóa giao dịch',

  'tradelog.batch.deleting': 'Đang xóa...',
  'tradelog.batch.clear.aria': 'Xóa lựa chọn',

  'tradelog.batch.clear.label': 'Xóa lựa chọn',
  'tradelog.settings.tab-active': 'Đang hiển thị',
  'tradelog.settings.tab-hidden': 'Đã ẩn',
  'tradelog.settings.active-desc':
    'Kéo để sắp xếp lại. Nhấn vào biểu tượng mắt để ẩn.',
  'tradelog.settings.available-desc':
    'Bấm vào một mục để hiển thị trong bảng của bạn.',
  'tradelog.settings.no-active':
    'Không có mục nào đang hiển thị. Hiển thị lại từ tab Đã ẩn.',
  'tradelog.settings.all-active': 'Không có mục nào bị ẩn.',
  'tradelog.settings.expanded-view': 'Chế độ xem mở rộng',
  'tradelog.settings.expanded-view-desc':
    'Hiển thị thẻ, setup và lỗi dưới dạng nhãn dạng pill',
  'tradelog.settings.expanded-view-aria': 'Chuyển đổi chế độ xem mở rộng',
  'tradelog.settings.saving': 'Đang lưu...',
  'tradelog.settings.reset': 'Đặt lại về mặc định',
  'tradelog.category.basic': 'Thông tin cơ bản',
  'tradelog.category.timing': 'Thời gian',
  'tradelog.category.prices': 'Giá cả',
  'tradelog.category.risk': 'Quản lý rủi ro',
  'tradelog.category.position': 'Vị thế & P/L',
  'tradelog.category.review': 'Ôn tập',
  'tradelog.column.image': 'Ảnh',
  'tradelog.column.account': 'Tài khoản',
  'tradelog.column.ticker': 'Mã giao dịch',
  'tradelog.column.exchange': 'Sàn giao dịch',
  'tradelog.column.status': 'Trạng thái',
  'tradelog.column.direction': 'Hướng',
  'tradelog.column.date': 'Ngày mở',
  'tradelog.column.entryTime': 'Thời gian vào lệnh',
  'tradelog.column.exitDate': 'Ngày đóng',
  'tradelog.column.exitTime': 'Thời gian thoát',
  'tradelog.column.duration': 'Khoảng thời gian',
  'tradelog.column.expirationDate': 'Hết hạn',
  'tradelog.column.daysToExpiry': 'DTE',
  'tradelog.column.entryPrice': 'Giá vào lệnh',
  'tradelog.column.exitPrice': 'Giá thoát lệnh',
  'tradelog.column.priceMove': 'Giá di chuyển',
  'tradelog.column.stopLoss': 'Dừng lỗ',
  'tradelog.column.slDistanceDollar': 'Khoảng cách SL $',
  'tradelog.column.slDistancePercent': 'Khoảng cách SL %',
  'tradelog.column.riskAmount': 'Rủi ro $',
  'tradelog.column.rMultiple': 'R:R',
  'tradelog.column.maxR': 'tối đa R',
  'tradelog.column.maePrice': 'Giá MAE',
  'tradelog.column.mfePrice': 'Giá MFE',
  'tradelog.column.mae': 'MAE',
  'tradelog.column.mfe': 'MFE',
  'tradelog.column.mae-with-currency': 'MAE ({currency})',
  'tradelog.column.mfe-with-currency': 'MFE ({currency})',
  'tradelog.column.maePercent': '% MAE',
  'tradelog.column.mfePercent': '% MFE',
  'tradelog.column.positionSize': 'Kích cỡ #',
  'tradelog.column.positionValue': 'Kích thước $',
  'tradelog.column.fees': 'Phí',
  'tradelog.column.dividends': 'Cổ tức',
  'tradelog.column.pnl': 'Lãi/Lỗ',
  'tradelog.column.returnPercent': 'Lợi suất %',
  'tradelog.column.setups': 'Setup',
  'tradelog.column.mistakes': 'Sai lầm',
  'tradelog.column.tags': 'Thẻ',
  'tradelog.column.reviewed': 'Đã đánh giá',
  'tradelog.column.tradeRating': 'Đánh giá',
  'tradelog.column.thesis': 'Luận điểm giao dịch',
  'tradelog.column.mtComment': 'MT bình luận',
  'dashboard.title': 'Bảng điều khiển',
  'dashboard.empty.message': 'Không có dữ liệu giao dịch',
  'dashboard.empty.submessage':
    'Nhập các giao dịch trước đây để khám phá hiệu suất ngay, hoặc ghi lại một giao dịch mới theo cách thủ công.',
  'dashboard.empty.import-action': 'Nhập các giao dịch hiện có',
  'dashboard.empty.manual-action': 'Thêm giao dịch thủ công',
  'dashboard.empty.filter-hint': 'Hãy thử điều chỉnh cài đặt bộ lọc của bạn',
  'dashboard.error.load-failed': 'Không tải được dữ liệu',
  'dashboard.no-data': 'Không có dữ liệu giao dịch',
  'dashboard.button.add-widget': 'Thêm tiện ích',
  'dashboard.button.save-layout': 'Lưu bố cục',
  'dashboard.button.edit-layout': 'Chỉnh sửa bố cục',
  'dashboard.metrics.netPnL': 'Lãi/Lỗ',
  'dashboard.metrics.incl-unrealized': 'gồm {value} chưa thực hiện',
  'dashboard.metrics.winRate': 'Tỷ lệ thắng',
  'dashboard.metrics.profitFactor': 'Profit factor',
  'dashboard.metrics.sharpeRatio': 'Tỷ lệ Sharpe',
  'dashboard.metrics.expectancy': 'Kỳ vọng',
  'dashboard.metrics.numTrades': 'Tổng số giao dịch',

  'dashboard.metrics.numWinTrades': 'Giao dịch thắng',
  'dashboard.metrics.numLossTrades': 'Giao dịch thua lỗ',
  'dashboard.metrics.avgWin': 'Lệnh thắng trung bình',
  'dashboard.metrics.avgLoss': 'Mức lỗ trung bình',
  'dashboard.metrics.totalCommission': 'Tổng hoa hồng',
  'dashboard.metrics.totalFees': 'Tổng phí',
  'dashboard.metrics.maxDrawdown': 'Drawdown tối đa',
  'dashboard.metrics.bestDay': 'Ngày tuyệt vời nhất',
  'dashboard.metrics.largestWin': 'Lệnh thắng lớn nhất',
  'dashboard.metrics.largestLoss': 'Lệnh lỗ lớn nhất',
  'dashboard.metrics.commissionAndFees': 'Hoa hồng & phí',
  'dashboard.metrics.avgTradesPerDay': 'TB giao dịch / ngày',
  'dashboard.metrics.longestWinStreak': 'Chuỗi hay nhất',
  'dashboard.metrics.longestLossStreak': 'Chuỗi tồi tệ nhất',
  'dashboard.metrics.avgHoldTime': 'Thời gian giữ trung bình',
  'dashboard.metrics.avgWinHoldTime':
    'Thời gian nắm giữ chiến thắng trung bình',
  'dashboard.metrics.avgLossHoldTime': 'Thời gian giữ tổn thất trung bình',
  'dashboard.metrics.avgWinnerHeat': 'MAE trung bình lệnh thắng',
  'dashboard.metrics.winnerMaeP90': 'MAE P90 lệnh thắng',
  'dashboard.metrics.winnerMaeMedian': 'MAE trung vị lệnh thắng',
  'dashboard.metrics.avgLossHeat': 'MAE trung bình lệnh thua',
  'dashboard.metrics.winnerAvgMfe': 'MFE trung bình lệnh thắng',
  'dashboard.metrics.loserAvgMfe': 'MFE trung bình lệnh thua',
  'dashboard.metrics.winnerMfeP90': 'MFE P90 lệnh thắng',
  'dashboard.metrics.loserMfeP90': 'MFE P90 lệnh thua',
  'dashboard.metrics.avgRR': 'RR trung bình (Tiền chi trả)',
  'dashboard.metrics.avgRRRiskBased': 'RR trung bình (Dựa trên R)',
  'dashboard.avgRR.tooltip.formula':
    'Công thức: thắng trung bình/thua trung bình',
  'dashboard.avgRR.tooltip.no-conversion':
    'Tỷ lệ hoàn trả này dựa trên các loại tiền tệ hỗn hợp không có chuyển đổi ngoại hối và có thể gây hiểu nhầm.',
  'dashboard.sharpeRatio.tooltip.title': 'Tỷ lệ Sharpe',
  'dashboard.sharpeRatio.tooltip.formula':
    'Công thức: P&L ròng trung bình của giao dịch đã đóng / độ lệch chuẩn mẫu của P&L ròng giao dịch đã đóng. Lãi suất phi rủi ro là 0 và giá trị không được quy năm.',
  'dashboard.sharpeRatio.tooltip.coverage':
    'Được tính từ {valid} trên {total} giao dịch đã đóng',
  'dashboard.sharpeRatio.tooltip.partial-coverage':
    'Độ phủ một phần: {valid} trên {total} giao dịch đã đóng có P&L ròng hữu hạn.',
  'dashboard.sharpeRatio.tooltip.no-data':
    'Cần ít nhất hai giao dịch đã đóng với biến động P&L khác 0.',
  'dashboard.sharpeRatio.tooltip.no-conversion':
    'Tỷ lệ Sharpe này dựa trên các loại tiền tệ hỗn hợp không có chuyển đổi FX và có thể gây hiểu nhầm.',
  'dashboard.avgRRRiskBased.tooltip.title': 'RR trung bình (Dựa trên R)',
  'dashboard.avgRRRiskBased.tooltip.formula':
    'Công thức: R thắng trung bình / R thua trung bình',
  'dashboard.avgRRRiskBased.tooltip.coverage':
    'Được tính toán từ {valid} của các giao dịch đã đóng {total} có dữ liệu rủi ro',
  'dashboard.avgRRRiskBased.tooltip.breakdown':
    'Thắng hợp lệ với rủi ro: {wins}, thua: {losses}',
  'dashboard.avgRRRiskBased.tooltip.partial-coverage':
    'Độ phủ dữ liệu rủi ro một phần: {valid} trên {total} giao dịch đã đóng có dữ liệu rủi ro hợp lệ.',
  'dashboard.avgRRRiskBased.tooltip.no-data':
    'Không đủ dữ liệu cho RR dựa trên R. Thêm dữ liệu dừng lỗ/rủi ro và đảm bảo có các giao dịch thắng và thua hợp lệ.',
  'dashboard.conversion.title': 'Đã chuyển đổi thành {currency}',
  'dashboard.conversion.converted-total': 'Tổng số đã chuyển đổi',
  'dashboard.conversion.base': 'Cơ sở: {currency}',

  'dashboard.conversion.using-ecb': 'Sử dụng tỷ giá ECB ({date})',
  'dashboard.conversion.using-broker-pnl':
    'Sử dụng P&L tiền tệ cơ sở do nhà môi giới cung cấp cho {count} {tradeLabel}',
  'dashboard.conversion.using-manual-rate':
    'Sử dụng tỷ giá thủ công cho {count} {tradeLabel}',
  'dashboard.conversion.partial-warning':
    '⚠ Chi phí/rủi ro bằng {currencies} không thể quy đổi và đã bị loại trừ',
  'dashboard.conversion.trade-singular': 'giao dịch',
  'dashboard.conversion.trade-plural': 'giao dịch',
  'dashboard.conversion.excluded-warning':
    '⚠ {converted} trong số các giao dịch {total} ({excluded} bị loại trừ: {currencies})',
  'dashboard.conversion.original-pnl': 'P&L gốc',
  'dashboard.conversion.converted-pnl': 'P&L đã chuyển đổi',
  'dashboard.conversion.details-label': 'Chi tiết chuyển đổi tiền tệ',

  'dashboard.top-section.remove-metric': 'Xóa số liệu',
  'dashboard.top-section.failed-load': 'Không tải được số liệu',
  'dashboard.filter.date.today': 'Hôm nay',
  'dashboard.filter.date.yesterday': 'Hôm qua',
  'dashboard.filter.date.this-week': 'Tuần này',
  'dashboard.filter.date.this-month': 'Tháng này',
  'dashboard.filter.date.this-quarter': 'Quý này',
  'dashboard.filter.date.this-year': 'Năm nay',
  'dashboard.filter.date.all-time': 'Tất cả',
  'dashboard.filter.date.custom': 'Tùy chỉnh',
  'dashboard.filter.date.tab.label': 'Loại khoảng thời gian tùy chỉnh',
  'dashboard.filter.date.tab.dates': 'Ngày',
  'dashboard.filter.date.tab.recent': 'Gần đây',
  'dashboard.filter.date.recent.last.sessions': 'Gần nhất',
  'dashboard.filter.date.recent.last.trades': 'Gần nhất',
  'dashboard.filter.date.recent.last.days': 'Gần nhất',
  'dashboard.filter.date.recent.label.sessions.one': '{count} phiên gần nhất',
  'dashboard.filter.date.recent.label.sessions.few': '{count} phiên gần nhất',
  'dashboard.filter.date.recent.label.sessions.many': '{count} phiên gần nhất',
  'dashboard.filter.date.recent.label.sessions.other': '{count} phiên gần nhất',
  'dashboard.filter.date.recent.label.trades.one': '{count} giao dịch gần nhất',
  'dashboard.filter.date.recent.label.trades.few': '{count} giao dịch gần nhất',
  'dashboard.filter.date.recent.label.trades.many':
    '{count} giao dịch gần nhất',
  'dashboard.filter.date.recent.label.trades.other':
    '{count} giao dịch gần nhất',
  'dashboard.filter.date.recent.label.days.one': '{count} ngày gần nhất',
  'dashboard.filter.date.recent.label.days.few': '{count} ngày gần nhất',
  'dashboard.filter.date.recent.label.days.many': '{count} ngày gần nhất',
  'dashboard.filter.date.recent.label.days.other': '{count} ngày gần nhất',
  'dashboard.filter.date.recent.count': 'Số lượng',
  'dashboard.filter.date.recent.unit': 'Đơn vị',
  'dashboard.filter.date.recent.unit.sessions': 'Phiên',
  'dashboard.filter.date.recent.unit.trades': 'Giao dịch',
  'dashboard.filter.date.recent.unit.days': 'Ngày',
  'dashboard.filter.date.recent.hint.sessions':
    'Những ngày bạn giao dịch; bỏ qua ngày nghỉ',
  'dashboard.filter.date.recent.hint.trades':
    'Các giao dịch đã đóng gần nhất của bạn',
  'dashboard.filter.date.recent.hint.days':
    'Ngày theo lịch, có giao dịch hay không',
  'dashboard.filter.date.from': 'Từ',
  'dashboard.filter.date.to': 'ĐẾN',

  'dashboard.filter.accounts.none-found': 'Không tìm thấy tài khoản nào',
  'dashboard.filter.accounts.phase-now': 'hiện tại',
  'dashboard.filter.tickers.none-found': 'Không tìm thấy mã nào',

  'dashboard.widgets.daily-performance.title': 'Hiệu suất hàng ngày',
  'dashboard.widgets.daily-performance.period-aria': 'Giai đoạn',
  'dashboard.widgets.daily-performance.period-days': '{count} ngày',
  'dashboard.widgets.weekday-performance.title': 'Hiệu suất ngày trong tuần',
  'dashboard.widgets.weekday-performance.metric-aria': 'Số liệu',
  'dashboard.widgets.weekday-performance.metric.net': 'P&L ròng',
  'dashboard.widgets.weekday-performance.metric.win-rate': 'Tỷ lệ thắng',
  'dashboard.widgets.weekday-performance.metric.trades': 'Giao dịch',
  'dashboard.widgets.weekday-performance.tooltip.win-rate':
    'Tỷ lệ thắng: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.weekday-performance.tooltip.trades': 'Giao dịch: {count}',
  'dashboard.widgets.weekday-performance.tooltip.no-trades':
    'Không có giao dịch',
  'dashboard.widgets.hourly-performance.title': 'Hiệu suất hàng giờ',
  'dashboard.widgets.hourly-performance.tooltip.trades': 'Giao dịch: {count}',
  'dashboard.widgets.hourly-performance.tooltip.win-rate-label': 'Tỷ lệ thắng',
  'dashboard.widgets.hourly-performance.tooltip.win-rate':
    'Tỷ lệ thắng: {rate} ({wins}W / {losses}L)',
  'dashboard.widgets.hourly-performance.bucket-aria': 'Kích thước khung',
  'dashboard.widgets.hourly-performance.bucket-option': '{minutes} phút',
  'dashboard.widgets.hourly-performance.metric-aria': 'Chỉ số',
  'dashboard.widgets.hourly-performance.metric.total': 'Tổng',
  'dashboard.widgets.hourly-performance.metric.average': 'Trung bình',

  'dashboard.widgets.hourly-performance.metric.total-r': 'Tổng R',

  'dashboard.widgets.setup-performance.title': 'Hiệu suất thiết lập',
  'dashboard.widgets.setup-performance.description':
    'Biểu đồ xếp hạng hiệu suất theo setup',
  'dashboard.widgets.setup-performance.empty':
    'Không có dữ liệu hiệu suất thiết lập',
  'dashboard.widgets.setup-performance.masked-label': 'Thiết lập',
  'dashboard.widgets.tag-performance.title': 'Hiệu suất theo thẻ',
  'dashboard.widgets.tag-performance.description':
    'Biểu đồ xếp hạng hiệu suất theo thẻ',
  'dashboard.widgets.tag-performance.empty':
    'Không có dữ liệu hiệu suất theo thẻ',
  'dashboard.widgets.tag-performance.masked-label': 'Thẻ',
  'dashboard.widgets.rating-performance.title': 'Hiệu suất theo đánh giá',
  'dashboard.widgets.rating-performance.description':
    'Lãi/lỗ ròng hoặc tỷ lệ thắng cho từng mức sao bạn đã đánh giá giao dịch',
  'dashboard.widgets.rating-performance.empty':
    'Chưa có giao dịch nào được đánh giá. Hãy đánh giá giao dịch trong ghi chú giao dịch để so sánh tại đây.',
  'dashboard.widgets.rating-performance.masked-label': 'Đánh giá',
  'dashboard.widgets.ticker-performance.title': 'Hiệu suất theo mã',
  'dashboard.widgets.ticker-performance.metric-aria': 'Chỉ số',
  'dashboard.widgets.ticker-performance.view-aria': 'Chế độ xem',
  'dashboard.widgets.ticker-performance.view.best-and-worst':
    'Tốt nhất & kém nhất',
  'dashboard.widgets.ticker-performance.view.best': '10 mã tốt nhất',
  'dashboard.widgets.ticker-performance.view.worst': '10 mã kém nhất',
  'dashboard.widgets.ticker-performance.metric.total-pnl': 'Tổng P&L',
  'dashboard.widgets.ticker-performance.metric.total-r': 'Tổng R',
  'dashboard.widgets.ticker-performance.metric.win-rate': 'Tỷ lệ thắng',
  'dashboard.widgets.ticker-performance.tooltip.trades': 'Giao dịch: {count}',
  'dashboard.widgets.ticker-performance.tooltip.win-rate':
    'Tỷ lệ thắng: {rate} ({wins}W / {losses}L)',

  'dashboard.widgets.ticker-performance.empty':
    'Không có dữ liệu hiệu suất theo mã',
  'dashboard.widgets.ticker-performance.masked-ticker': 'Mã',
  'dashboard.widgets.ticker-performance.omitted-count': 'Đã bỏ qua {count}',

  'dashboard.widgets.rollingStats.title': 'Trung bình trượt thắng/thua',
  'dashboard.widgets.rollingStats.period': 'Giai đoạn',
  'dashboard.widgets.rollingStats.trades': 'Giao dịch {count}',
  'dashboard.widgets.rollingStats.avgWin': 'Lệnh thắng trung bình',
  'dashboard.widgets.rollingStats.avgLoss': 'Mức lỗ trung bình',
  'dashboard.widgets.rollingStats.tooltip.trade': 'Giao dịch {label}',
  'dashboard.compare.all-trades': 'Tất cả giao dịch',
  'dashboard.compare.a-vs-b': 'so với B',
  'dashboard.compare.calendar-switch': 'Bộ lọc lịch',
  'dashboard.compare.control-label': 'So sánh bộ lọc',
  'dashboard.compare.delete-saved': 'Xóa {name}',
  'dashboard.compare.filtered': 'Giao dịch đã lọc',
  'dashboard.compare.filter-side': 'Bộ lọc {side}',
  'dashboard.compare.in-filters': 'Thuộc bộ lọc',
  'dashboard.compare.latest-trade': 'Mới nhất',
  'dashboard.compare.menu': 'So sánh',
  'dashboard.compare.name-suggestion': '{a} so với {b}',
  'dashboard.compare.new': 'So sánh mới',
  'dashboard.compare.no-trades': 'Không có giao dịch',
  'dashboard.compare.not-value': 'không phải {value}',
  'dashboard.compare.save': 'Lưu so sánh',
  'dashboard.compare.saved': 'Đã lưu',
  'dashboard.compare.saved-notice': 'Đã lưu so sánh "{name}"',
  'dashboard.compare.save-name-label': 'Tên so sánh',
  'dashboard.compare.side-label': 'Bộ lọc {side}: {description}',
  'dashboard.compare.stop': 'Dừng so sánh',
  'dashboard.compare.low-sample.one': 'Mẫu nhỏ: {count} giao dịch',
  'dashboard.compare.low-sample.few': 'Mẫu nhỏ: {count} giao dịch',
  'dashboard.compare.low-sample.many': 'Mẫu nhỏ: {count} giao dịch',
  'dashboard.compare.low-sample.other': 'Mẫu nhỏ: {count} giao dịch',
  'dashboard.compare.trade-count.one': '{count} giao dịch',
  'dashboard.compare.trade-count.few': '{count} giao dịch',
  'dashboard.compare.trade-count.many': '{count} giao dịch',
  'dashboard.compare.trade-count.other': '{count} giao dịch',
  'dashboard.compare.sessions-back.one': '{count} phiên trước',
  'dashboard.compare.sessions-back.few': '{count} phiên trước',
  'dashboard.compare.sessions-back.many': '{count} phiên trước',
  'dashboard.compare.sessions-back.other': '{count} phiên trước',
  'dashboard.compare.trades-back.one': '{count} giao dịch trước',
  'dashboard.compare.trades-back.few': '{count} giao dịch trước',
  'dashboard.compare.trades-back.many': '{count} giao dịch trước',
  'dashboard.compare.trades-back.other': '{count} giao dịch trước',
  'dashboard.widgets.rollingStats.avgSessionPnL': 'P&L trung bình mỗi phiên',
  'dashboard.widgets.rollingStats.sessions': '{count} phiên',
  'dashboard.widgets.rollingStats.group.trades': 'Giao dịch',
  'dashboard.widgets.rollingStats.group.sessions': 'Phiên',
  'dashboard.rolling_win_loss.title': 'Tỷ lệ thắng/thua luân phiên',
  'dashboard.rolling_win_loss.period_aria': 'Giai đoạn',
  'dashboard.rolling_win_loss.trades_count': 'Giao dịch {count}',
  'dashboard.rolling_win_loss.trade_label': 'Giao dịch {label}',
  'dashboard.rolling_win_loss.ratio_label': 'Tỷ lệ: {ratio}',
  'dashboard.rolling_win_loss.ratio_undefined':
    'Tỷ lệ: không có lệnh thua trong kỳ',
  'dashboard.rolling_win_loss.avg_win_label': 'Lệnh thắng trung bình: {value}',
  'dashboard.rolling_win_loss.no_losses_band': 'Không có lệnh thua',
  'dashboard.rolling_win_loss.window_not_filled':
    'Cần ít nhất {count} lệnh đã đóng',
  'dashboard.rolling_win_loss.avg_loss_label': 'Mức giảm trung bình: {value}',
  'home.widget.recent-items.name': 'Mục gần đây',
  'home.widget.recent-items.description':
    'Hiển thị các tệp và chế độ xem đã mở gần đây',
  'home.widget.year-heatmap.name': 'Bản đồ nhiệt giao dịch',
  'home.widget.year-heatmap.description':
    'Lịch hiển thị hoạt động giao dịch của bạn trong năm',
  'home.widget.getting-started.name': 'Bắt đầu',
  'home.widget.getting-started.description':
    'Danh sách thiết lập Journalit và giao dịch',
  'home.widget.getting-started.progress': '{completed}/{total} đã hoàn thành',
  'home.widget.getting-started.progress.loading': 'Đang kiểm tra tiến độ...',
  'home.widget.getting-started.item.account.title':
    'Thiết lập tài khoản giao dịch',
  'home.widget.getting-started.item.account.description':
    'Giao dịch được ghi vào một tài khoản theo dõi số dư của bạn. Không có tài khoản thì không thể tính lợi nhuận và mức sụt giảm.',
  'home.widget.getting-started.item.account.time': '15s',
  'home.widget.getting-started.item.account.cta': 'Thiết lập tài khoản',
  'home.widget.getting-started.item.create.title':
    'Đưa lịch sử giao dịch của bạn vào',
  'home.widget.getting-started.item.create.description':
    'Nhập giao dịch hiện có, kết nối Trade Sync hoặc thêm giao dịch đầu tiên theo cách thủ công.',
  'home.widget.getting-started.item.create.time': '30 giây',
  'home.widget.getting-started.item.create.cta': 'Mở Trade Import',
  'home.widget.getting-started.item.tradelog.title': 'Mở nhật ký giao dịch',
  'home.widget.getting-started.item.tradelog.description':
    'Cơ sở dữ liệu giao dịch của bạn để phân tích tất cả các giao dịch của bạn ở một nơi.',
  'home.widget.getting-started.item.tradelog.time': '10 giây',
  'home.widget.getting-started.item.tradelog.cta': 'Mở nhật ký giao dịch',
  'home.widget.getting-started.item.layouts.title': 'Mở Trình tạo bố cục',
  'home.widget.getting-started.item.layouts.description':
    'Thiết kế bố cục đánh giá theo cách của bạn.',
  'home.widget.getting-started.item.layouts.time': '1 phút',
  'home.widget.getting-started.item.layouts.cta': 'Mở Trình tạo bố cục',
  'home.widget.getting-started.item.sidebar.title': 'Mở thanh bên điều hướng',
  'home.widget.getting-started.item.sidebar.description':
    'Truy cập nhanh các trang, bài đánh giá, công cụ và tìm kiếm của Journalit.',
  'home.widget.getting-started.item.sidebar.time': '10 giây',
  'home.widget.getting-started.item.sidebar.cta': 'Mở thanh bên',
  'home.widget.getting-started.item.pro.title': 'Kích hoạt PRO',
  'home.widget.getting-started.item.pro.description':
    'Bật Trade Import, Trade Sync và Lịch kinh tế, cùng thêm lượt gọi công cụ AI mỗi tháng.',
  'home.widget.getting-started.item.pro.time': '1 phút',
  'home.widget.getting-started.item.pro.cta': 'Kích hoạt',
  'home.widget.weekly-summary.name': 'Tóm tắt hàng tuần',
  'home.widget.weekly-summary.description':
    'Số liệu tuần này kèm P&L theo ngày',
  'home.widget.key-events.name': 'Sự kiện chính',
  'home.widget.key-events.description':
    'Tin tức và sự kiện từ bản đánh giá tuần này',
  'home.widget.key-events.empty-title': 'Chưa có sự kiện chính',
  'home.widget.key-events.open-aria': 'Mở bản đánh giá của tuần này',
  'home.widget.position-size.name': 'Công cụ tính kích thước vị thế',
  'home.widget.position-size.description':
    'Tính khối lượng theo % rủi ro tài khoản',
  'home.widget.embedded-note.name': 'Ghi chú nhúng',
  'home.widget.embedded-note.description': 'Hiển thị ghi chú Markdown từ vault',
  'home.widget.current-streak.name': 'Chuỗi hiện tại',
  'home.widget.current-streak.description':
    'Theo dõi chuỗi giao dịch và đánh giá',
  'home.widget.best-hours.name': 'Giờ tốt nhất',
  'home.widget.best-hours.description': 'Khung giờ bạn giao dịch tốt nhất',
  'home.widget.setup-leaderboard.name': 'Phân tích hàng đầu',
  'home.widget.setup-leaderboard.description':
    'So sánh setup, thẻ, loại tài sản, mã giao dịch',
  'home.widget.unreviewed-trades.name': 'Giao dịch chưa được xem xét',
  'home.widget.unreviewed-trades.description': 'Các giao dịch cần bạn xem xét',
  'home.widget.goals-progress.name': 'Tiến độ mục tiêu',
  'home.widget.goals-progress.description':
    'Tiến độ mục tiêu giao dịch của bạn',
  'home.widget.trading-score.name': 'Điểm giao dịch',
  'home.widget.trading-score.description':
    'Một điểm số cho hiệu suất giao dịch tổng thể',
  'home.widget.aum.name': 'AUM',
  'home.widget.aum.description':
    'Số dư tài khoản hiện tại với xu hướng 30 ngày',
  'home.widget.drawdown-monitor.name': 'Theo dõi drawdown',
  'home.widget.drawdown-monitor.description':
    'Mức sử dụng giới hạn drawdown theo tài khoản',
  'account.header.back-to-dashboard': 'Quay lại bảng điều khiển',
  'account.header.add-event.aria': 'Thêm tiền gửi/rút tiền',
  'account.header.edit-account.aria': 'Chỉnh sửa tài khoản',
  'account.header.view-trades.aria': 'Xem giao dịch trong Nhật ký giao dịch',
  'account.header.type': 'Kiểu:',
  'account.header.initial-balance': 'Số dư ban đầu:',
  'account.header.account-id': 'ID tài khoản:',
  'account.header.warning.trades-before-creation.one':
    'Giao dịch {count} được tìm thấy trước ngày tạo tài khoản',
  'account.header.warning.trades-before-creation.few':
    'Giao dịch {count} được tìm thấy trước ngày tạo tài khoản',
  'account.header.warning.trades-before-creation.many':
    'Giao dịch {count} được tìm thấy trước ngày tạo tài khoản',
  'account.header.warning.trades-before-creation.other':
    'Giao dịch {count} được tìm thấy trước ngày tạo tài khoản',
  'account.header.warning.trades-before-phase.one':
    'Giao dịch {count} được tìm thấy trước khi Giai đoạn 1 bắt đầu',
  'account.header.warning.trades-before-phase.few':
    'Giao dịch {count} được tìm thấy trước khi Giai đoạn 1 bắt đầu',
  'account.header.warning.trades-before-phase.many':
    'Giao dịch {count} được tìm thấy trước khi Giai đoạn 1 bắt đầu',
  'account.header.warning.trades-before-phase.other':
    'Giao dịch {count} được tìm thấy trước khi Giai đoạn 1 bắt đầu',
  'account.header.warning.earliest-trade-phase':
    'Giao dịch sớm nhất: {date}. Giao dịch trước khi giai đoạn bắt đầu không được tính vào thử thách.',
  'account.header.notice.phase-start-updated':
    'Thời điểm bắt đầu Giai đoạn 1 đã được chuyển sang {date}',
  'account.header.warning.earliest-trade':
    'Giao dịch sớm nhất: {date}. Điều này có thể gây ra việc tính toán số dư không chính xác.',
  'account.header.warning.fix-phase-start.aria':
    'Sửa thời điểm bắt đầu Giai đoạn 1',
  'account.header.warning.fix-date.aria': 'Sửa ngày tạo tài khoản',
  'account.header.warning.fixing': 'Đang sửa...',
  'account.header.warning.fix-date': 'Sửa ngày',
  'account.header.notice.date-updated':
    'Ngày tạo tài khoản được cập nhật thành {date}',
  'account.header.notice.update-failed-log':
    'Không cập nhật được ngày tạo tài khoản:',
  'account.header.notice.update-failed': 'Không cập nhật được ngày.',
  'ribbon.open-journalit': 'Mở Journalit',

  'view.dashboard': 'Bảng điều khiển',
  'view.trade-log': 'Nhật ký giao dịch',
  'view.account-dashboard': 'Tài khoản',
  'view.account-page.title': 'Tài khoản: {name}',
  'view.account-page.title-default': 'Trang tài khoản',
  'view.account-page.no-account-selected': 'Không có tài khoản nào được chọn',
  'view.account-page.no-account-instructions': 'Hãy mở trang này từ Tài khoản.',
  'view.account-page.service-loading': 'Đang tải dịch vụ trang tài khoản...',
  'view.account-page.balance-chart-title': 'Biểu đồ số dư tài khoản',
  'view.account-page.balance-chart-loading': 'Đang tải biểu đồ số dư...',
  'view.layout-builder': 'Trình tạo bố cục',
  'view.csv-import': 'Trade Import',
  'view.economic-calendar.title': 'Lịch kinh tế',
  'view.economic-calendar.this-week': 'Tuần này',
  'view.economic-calendar.sync.aria': 'Mở cài đặt lịch kinh tế',
  'view.economic-calendar.import-count.one': 'Nhập {count} sự kiện',
  'view.economic-calendar.import-count.few': 'Nhập {count} sự kiện',
  'view.economic-calendar.import-count.many': 'Nhập {count} sự kiện',
  'view.economic-calendar.import-count.other': 'Nhập {count} sự kiện',
  'view.economic-calendar.imported': 'Đã nhập',
  'view.economic-calendar.update-available': 'Có bản cập nhật',
  'view.economic-calendar.filter.currency': 'Tiền tệ',
  'view.economic-calendar.filter.impact': 'Mức ảnh hưởng',
  'view.economic-calendar.impact.high': 'Cao',
  'view.economic-calendar.impact.medium': 'Trung bình',
  'view.economic-calendar.impact.low': 'Thấp',
  'view.economic-calendar.impact.none': 'Không',
  'view.economic-calendar.pro-required': 'Lịch kinh tế yêu cầu Journalit Pro',
  'view.economic-calendar.error.offline':
    'Không thể tải lịch kinh tế khi đang ngoại tuyến.',
  'view.economic-calendar.error.generic': 'Không thể tải lịch kinh tế.',
  'view.economic-calendar.empty': 'Không có sự kiện kinh tế cho tuần này.',
  'view.economic-calendar.refresh': 'Làm mới sự kiện',
  'view.economic-calendar.retry': 'Thử lại',
  'view.economic-calendar.select-all': 'Chọn tất cả',
  'view.economic-calendar.select-aria': 'Chọn {event}',
  'view.economic-calendar.impact-change-aria':
    'Mức ảnh hưởng {impact}. Nhấp để thay đổi.',
  'view.economic-calendar.impact-changed-aria':
    'Mức ảnh hưởng {impact}, do bạn đặt (lịch: {calendarImpact}). Nhấp để thay đổi.',
  'view.economic-calendar.impact-calendar-default': 'Mặc định của lịch',
  'view.economic-calendar.impact-save-failed': 'Không thể lưu mức ảnh hưởng.',
  'view.economic-calendar.all-day': 'Cả ngày',
  'view.economic-calendar.holiday-aria': 'Ngày lễ',
  'view.economic-calendar.forecast': 'Dự báo',
  'view.economic-calendar.previous': 'Trước đó',
  'view.economic-calendar.actual': 'Thực tế',
  'view.economic-calendar.import-success':
    'Đã nhập {imported}, đã cập nhật {updated}',
  'view.economic-calendar.import-failed': 'Không thể nhập các sự kiện.',
  'view.economic-calendar.restore-missing-events':
    'Khôi phục sự kiện còn thiếu ({count})',
  'economicCalendar.guide.main.intro.description':
    'Xem toàn bộ tuần tại đây. Journalit cũng có thể tự động cập nhật Bản đánh giá tuần, vì vậy bạn không bắt buộc phải nhập thủ công.',
  'economicCalendar.guide.main.filters.title':
    'Các bộ lọc này chỉ thay đổi lịch đang xem',
  'economicCalendar.guide.main.filters.description':
    'Bộ lọc tiền tệ và mức ảnh hưởng chỉ thu hẹp những gì bạn thấy và chọn tại đây. Chúng không thay đổi quy tắc nhập tự động.',
  'economicCalendar.guide.impact.title': 'Tự đặt mức ảnh hưởng',
  'economicCalendar.guide.impact.description':
    'Nhấp vào chấm ảnh hưởng của một sự kiện để thay đổi. Journalit ghi nhớ cho mọi lần công bố sau này của sự kiện đó.',
  'economicCalendar.guide.main.settings.title':
    'Cấu hình nhập tự động trong Cài đặt',
  'economicCalendar.guide.main.settings.description':
    'Dùng nút này để chọn tiền tệ, mức ảnh hưởng và ngày lễ, sau đó bật nhập tự động. Journalit đồng bộ tuần hiện tại vào Bản đánh giá tuần và cập nhật số liệu đã nhập mà không thêm lại các sự kiện bạn chủ động xóa.',
  'economicCalendar.guide.main.manual-import.title':
    'Nhập thủ công là tùy chọn',
  'economicCalendar.guide.main.manual-import.description':
    'Chọn các hàng đang hiển thị và dùng Nhập sự kiện khi cần nhập một lần. Bạn không cần làm việc này mỗi tuần nếu đã bật nhập tự động.',
  'economicCalendar.guide.main.restore.title':
    'Khôi phục các sự kiện đã cấu hình còn thiếu',
  'economicCalendar.guide.main.restore.description':
    'Nút này khả dụng khi thiếu sự kiện trong phạm vi tự động nhập đã lưu. Khi tuần đã đầy đủ trở lại, nút vẫn hiển thị nhưng bị vô hiệu hóa.',
  'economicCalendar.guide.main.summary.title':
    'Thiết lập một lần, sau đó chỉ cần xem lại',
  'economicCalendar.guide.main.summary.description':
    'Sau khi cấu hình nhập tự động, Bản đánh giá tuần sẽ luôn được điền. Hãy quay lại đây để xem, nhập một lần hoặc khôi phục sự kiện còn thiếu.',
  'view.economic-calendar.pro-benefit':
    'Sự kiện tác động lớn trong ghi chú tuần của bạn.',
  'view.economic-calendar.pro-benefit-trial':
    'Bắt đầu với bản dùng thử miễn phí 14 ngày.',
  'view.economic-calendar.sign-in': 'Đã có Pro? Đăng nhập',
  'settings.economic-calendar.title': 'Lịch kinh tế',
  'settings.economic-calendar.description':
    'Tự động nhập các sự kiện kinh tế của tuần này vào Sự kiện chính trong ghi chú tuần.',
  'settings.economic-calendar.auto-import': 'Tự động nhập sự kiện tuần',
  'settings.economic-calendar.auto-import-desc':
    'Giữ ghi chú tuần hiện tại đồng bộ với nguồn lịch kinh tế.',
  'settings.economic-calendar.currencies': 'Tiền tệ',
  'settings.economic-calendar.currencies-desc':
    'Nhập sự kiện cho các loại tiền này. Không chọn nghĩa là lấy tất cả.',
  'settings.economic-calendar.impacts': 'Mức tác động',
  'settings.economic-calendar.impacts-desc':
    'Nhập các sự kiện có những mức tác động này.',
  'settings.economic-calendar.impacts-empty':
    'Chưa chọn bản tin nào. Ngày nghỉ lễ vẫn có thể được nhập nếu đã bật.',
  'settings.economic-calendar.include-holidays': 'Bao gồm ngày lễ',
  'settings.economic-calendar.include-holidays-desc':
    'Nhập ngày lễ ngân hàng và biên bản ngân hàng trung ương dưới dạng mục cả ngày.',
  'settings.economic-calendar.impact-overrides': 'Mức ảnh hưởng của bạn',
  'settings.economic-calendar.impact-overrides-desc':
    'Các sự kiện bạn đã đổi mức ảnh hưởng trong lịch. Đặt lại một sự kiện để dùng lại mức ảnh hưởng của lịch.',
  'settings.economic-calendar.impact-overrides-reset-all': 'Đặt lại tất cả',
  'settings.economic-calendar.impact-overrides-reset': 'Đặt lại',
  'settings.economic-calendar.impact-overrides-reset-aria':
    'Đặt lại mức ảnh hưởng của {event}',
  'settings.economic-calendar.open-view': 'Mở lịch kinh tế',
  'settings.economic-calendar.open-view-desc':
    'Xem tuần này và nhập sự kiện thủ công.',
  'settings.economic-calendar.pro-required':
    'Lịch kinh tế cần gói đăng ký PRO.',
  'status-bar.update-available-branded': 'Cập nhật Journalit',
  'status-bar.update-aria-label': 'Journalit {version} - Nhấp để xem',
  'update.available.ready': 'Đã có phiên bản mới',
  'template.transformation.orphaned-content.header':
    'Nội dung từ Bố cục Trước đó',
  'template.transformation.orphaned-content.desc1':
    'Nội dung sau đây không phù hợp với bố cục mới.',
  'template.transformation.orphaned-content.desc2':
    'Xem lại và tích hợp nó ở trên hoặc xóa nếu không còn cần thiết.',
  'template.editor.built-in': 'Tích hợp sẵn',
  'template.editor.unsaved-changes': 'Những thay đổi chưa được lưu',

  'template.editor.built-in-notice':
    'Không thể chỉnh sửa bố cục tích hợp. Sao chép bố cục này hoặc tạo một bố cục mới để tùy chỉnh.',

  'template.editor.section-visibility': 'Hiển thị phần',
  'template.editor.trade-note-layout': 'Bố cục ghi chú giao dịch',

  'template.editor.other-asset-types': 'Khác',

  'template.editor.asset-type-add': 'Loại tài sản',

  'template.editor.remove-asset-layout': 'Xóa bố cục tài sản',

  'template.editor.metrics': 'Chỉ số',
  'template.editor.metrics-desc':
    'Hiển thị thẻ vào lệnh, thoát lệnh, thời lượng và kế hoạch',
  'template.editor.thesis': 'Luận điểm',
  'template.editor.thesis-desc': 'Hiển thị khối luận điểm giao dịch',
  'template.editor.metric-cards': 'Thẻ chỉ số',
  'template.editor.missed-reason': 'Lý do bỏ lỡ giao dịch',
  'template.editor.missed-reason-desc':
    'Hiển thị lý do giao dịch bị bỏ lỡ không được vào lệnh',
  'template.editor.metadata-rows': 'Dòng siêu dữ liệu',
  'template.editor.note-sections': 'Phần ghi chú',
  'template.editor.note-sections-desc':
    'Tiêu đề và văn bản được ghi bên dưới giao dịch trong ghi chú giao dịch mới, cho mọi loại tài sản. Chỉnh sửa sau trong ghi chú.',
  'template.editor.note-sections-zone-placeholder':
    'Văn bản được ghi vào ghi chú giao dịch mới...',
  'template.editor.accounts': 'Tài khoản',
  'template.editor.setups': 'Thiết lập',
  'template.editor.mistakes': 'Lỗi',
  'template.editor.tags': 'Thẻ',
  'template.editor.custom-fields': 'Trường tùy chỉnh',
  'template.editor.custom-fields-desc': '{count} trường tùy chỉnh đã cấu hình',

  'template.editor.metric.position-size': 'Kích thước vị thế',
  'template.editor.metric.execution-breakdown': 'Phân tích khớp lệnh',
  'template.editor.metric.pnl': 'Lãi/lỗ',
  'template.editor.metric.r-multiple': 'Bội số R',
  'template.editor.metric.costs': 'Chi phí',
  'template.editor.nav-bar': 'Thanh điều hướng',
  'template.editor.nav-bar-desc':
    'Hiển thị dòng thời gian giao dịch và liên kết đánh giá',
  'template.editor.images': 'Hình ảnh',
  'template.editor.images-desc': 'Hiển thị hình ảnh biểu đồ giao dịch',
  'template.editor.image-layout': 'Bố cục hình ảnh',
  'template.editor.image-layout-desc':
    'Hiển thị từng hình ảnh hoặc tất cả cùng lúc',
  'template.editor.image-layout-carousel': 'Băng chuyền',
  'template.editor.image-layout-stacked': 'Xếp chồng',
  'template.editor.metadata': 'Siêu dữ liệu',
  'template.editor.metadata-desc': 'Hiển thị tài khoản, thiết lập và lỗi',

  'template.editor.review-button': 'Đánh dấu nút đã đánh giá',
  'template.editor.review-button-desc':
    'Nút hiển thị để đánh dấu giao dịch là đã được xem xét',
  'template.editor.rating': 'Đánh giá',
  'template.editor.rating-desc': 'Hiển thị số sao bạn đánh giá cho giao dịch',

  'csv.mapper.title': 'Ánh xạ cột tới các trường giao dịch',
  'csv.mapper.subtitle':
    'Ghép các cột của bạn với các trường giao dịch mà chúng đại diện.',
  'csv.mapper.do-not-import': 'Không nhập khẩu',
  'csv.mapper.required-badge': 'Yêu cầu',
  'csv.mapper.required-label': 'YÊU CẦU',
  'csv.mapper.example': 'Ví dụ:',
  'csv.mapper.mode.title': 'Mỗi dòng là gì?',
  'csv.mapper.mode.help':
    'Bảng tính nhật ký thường có một giao dịch đã đóng trên mỗi dòng cùng cột P/L. Lịch sử lệnh của sàn liệt kê mỗi lệnh mua và bán trên một dòng riêng.',

  'csv.mapper.tip.title': 'Mẹo: Ánh xạ các trường bổ sung',
  'csv.mapper.tip.desc':
    'Việc ánh xạ các trường tùy chọn như hoa hồng và lợi nhuận_lỗ sẽ cải thiện chất lượng nhập. Bạn cũng có thể ánh xạ nhiều cột vào danh sách các trường như thẻ, hình ảnh, thiết lập và lỗi.',
  'csv.mapper.missing-fields': 'Thiếu các trường bắt buộc cho {assetType}:',
  'csv.mapper.summary.title': 'Bản tóm tắt:',
  'csv.mapper.summary.of': 'của',
  'csv.mapper.summary.columns-mapped': 'cột được ánh xạ',
  'csv.mapper.summary.all-mapped': 'Tất cả các trường bắt buộc được ánh xạ',
  'csv.mapper.available-fields.title': 'Các trường giao dịch có sẵn',
  'csv.mapper.available-fields.desc':
    'Được sắp xếp theo danh mục với mô tả cho các trường dành riêng cho tài sản',

  'csv.template-import.label.share-code': 'Chia sẻ mã',
  'csv.template-import.placeholder.share-code': 'JTT-v2-...',

  'csv.template-import.button.import': 'Nhập mẫu',

  'csv.template-import.error.import-failed': 'Không thể nhập mẫu',

  'csv.export-template.label.share-code': 'Chia sẻ mã',

  'csv.export-template.button.copied': 'Đã sao chép!',
  'csv.export-template.button.copy': 'Sao chép vào Clipboard',
  'csv.mapper.field.symbol': 'Mã giao dịch',
  'csv.mapper.field.direction': 'Hướng (Long/Short, Call/Put)',
  'csv.mapper.field.entry-time': 'Thời gian vào lệnh',
  'csv.mapper.field.exit-time': 'Thời gian thoát',
  'csv.mapper.field.entry-date': 'Ngày vào lệnh',
  'csv.mapper.field.exit-date': 'Ngày thoát lệnh',
  'csv.mapper.field.entry-price': 'Giá vào lệnh',
  'csv.mapper.field.exit-price': 'Giá thoát',
  'csv.mapper.field.quantity': 'Số lượng',
  'csv.mapper.field.notes': 'Ghi chú',
  'csv.mapper.field.order-id': 'ID lệnh',
  'csv.mapper.field.account-id': 'ID tài khoản',
  'csv.mapper.help.options-required': 'Cần thiết cho các giao dịch quyền chọn',
  'csv.mapper.help.option-type-required':
    'Cần thiết cho quyền chọn (CALL hoặc PUT)',
  'csv.mapper.help.contract-size':
    'Hệ số nhân cho quyền chọn (thường là 100), hợp đồng tương lai hoặc forex (số đơn vị mỗi lot, thường là 100.000)',
  'csv.mapper.help.order-id': 'Được sử dụng để nhóm các lần khớp lệnh một phần',
  'csv.mapper.help.asset-types':
    'chứng khoán, quyền chọn, tương lai, ngoại hối, tiền điện tử',
  'csv.mapper.help.status': 'Trạng thái giao dịch: MỞ hoặc ĐÓNG',
  'csv.mapper.help.entry-date':
    'Cột ngày khi giờ nằm ở cột riêng; gán cột đó là Thời gian vào lệnh',
  'csv.mapper.help.exit-date':
    'Ngày thoát khi tách riêng khỏi Thời gian thoát; nếu không gán sẽ dùng Ngày vào lệnh',
  'csv.mapper.category.required': 'Trường bắt buộc',
  'csv.mapper.category.optional-core': 'Trường lõi tùy chọn',
  'csv.mapper.category.identifiers': 'Số nhận dạng',
  'csv.mapper.category.other': 'Khác',
  'csv.mapper.category.options': 'Trường quyền chọn',
  'csv.mapper.category.futures': 'Trường hợp đồng tương lai',

  'csv.broker.remove-favorite-aria': 'Xóa khỏi mục yêu thích',
  'csv.broker.set-favorite-aria': 'Đặt làm mục yêu thích',

  'csv.account-selector.favorite.remove': 'Xóa khỏi mục yêu thích',
  'csv.account-selector.favorite.set': 'Đặt làm mục yêu thích',

  'csv.results.failed-to-import-prefix': 'Không thể nhập được',
  'csv.results.failed-to-import-suffix': 'hàng (xem chi tiết bên dưới)',

  'csv.results.pending-local-writes':
    '{count} thao tác ghi ghi chú giao dịch vẫn đang chờ. Journalit sẽ đối soát các thao tác đã hoàn tất và giữ các phép chiếu chưa hoàn thành để có thể khôi phục.',
  'csv.results.pending-title': 'Quá trình nhập vẫn đang đồng bộ',

  'image.uploader.paste-title': 'Dán phương tiện từ clipboard (Ctrl+V)',
  'image.uploader.pasting': 'Đang dán...',
  'image.uploader.paste': 'Dán',
  'image.uploader.drop-or': 'Thả ảnh hoặc',
  'image.uploader.drop-release': 'Thả để thêm',
  'image.uploader.upload': 'Tải lên',
  'image.uploader.paste-link': 'Dán liên kết ảnh hoặc biểu đồ',
  'image.uploader.url-placeholder': 'Dán URL phương tiện hoặc đường dẫn tệp...',
  'image.uploader.url-input-aria': 'Nhập URL phương tiện',
  'image.uploader.file-upload-aria': 'Tải lên từ tập tin',
  'image.uploader.paste-clipboard-aria': 'Dán từ clipboard',
  'image.uploader.error-invalid-url':
    'URL hoặc đường dẫn tệp phương tiện không hợp lệ. Hãy nhập URL hình ảnh/video được hỗ trợ, đường dẫn phương tiện trong kho hoặc liên kết Excalidraw.',
  'image.uploader.error-save-failed': 'Không thể lưu {name}. Vui lòng thử lại.',
  'image.uploader.error-unsupported-file':
    '{name} không phải là tệp hình ảnh hoặc video được hỗ trợ.',
  'image.uploader.error-add-failed':
    'Không thể thêm media vào ghi chú này. Vui lòng thử lại.',
  'image.viewer.alt-default': 'Hình ảnh',
  'image.viewer.description-default': 'Xem trước phương tiện',

  'image.viewer.title-fullscreen': 'Bấm vào để xem toàn màn hình',

  'image.viewer.delete-button': 'Xóa phương tiện',
  'image.viewer.nav-prev': 'Hình ảnh trước đó',
  'image.viewer.nav-next': 'Hình ảnh tiếp theo',
  'image.viewer.zoom-in-hint': 'Chụm hoặc nhấp để phóng to',
  'image.viewer.zoom-out-hint': '{scale}x (chụm hoặc nhấp để thu nhỏ)',

  'image.youtube.unavailable-title': 'Video YouTube',

  'image.youtube.unavailable-description': 'Riêng tư hoặc không khả dụng',

  'image.youtube.open': 'Mở trên YouTube',

  'image.viewer.close-aria': 'Đóng toàn màn hình',
  'image.viewer.copy-image': 'Sao chép hình ảnh',

  'image.viewer.copied': 'Đã sao chép',
  'image.viewer.copy-failed': 'Không thể sao chép hình ảnh vào bảng nhớ tạm',
  'image.viewer.copy-unsupported':
    'Môi trường này không hỗ trợ sao chép hình ảnh vào bảng nhớ tạm',
  'media.viewer.video-controls': 'Điều khiển video',
  'media.viewer.play-video': 'Phát video',
  'media.viewer.pause-video': 'Tạm dừng video',
  'media.viewer.mute-video': 'Tắt tiếng video',
  'media.viewer.unmute-video': 'Bật tiếng video',
  'media.viewer.volume': 'Âm lượng',
  'media.viewer.back-5': 'Lùi 5 giây',
  'media.viewer.forward-5': 'Tiến 5 giây',
  'media.viewer.timeline': 'Dòng thời gian video',

  'image.carousel.no-images': 'Không có hình ảnh để hiển thị',
  'image.carousel.prev': 'Hình ảnh trước đó',
  'image.carousel.next': 'Hình ảnh tiếp theo',
  'image.carousel.image-alt': '{prefix} {index}',
  'image.carousel.thumbnail-alt': 'Hình thu nhỏ {index}',
  'paste.notice.image-pasted': 'Hình ảnh đã được dán thành công',
  'paste.notice.images-pasted': 'Hình ảnh {count} đã được dán thành công',
  'paste.error.clipboard-not-supported': 'API bảng nhớ tạm không được hỗ trợ',
  'paste.error.clipboard-empty': 'Không tìm thấy gì trong clipboard để dán',
  'paste.error.file-size-exceeds': 'Kích thước tệp {size}MB vượt quá giới hạn',
  'paste.error.no-images-found':
    'Không tìm thấy hình ảnh nào trong clipboard. Hãy thử sao chép một hình ảnh đầu tiên.',
  'paste.error.permission-denied': 'Quyền bị từ chối',

  'datepicker.button.clear': 'Xóa',
  'datepicker.button.today': 'Hôm nay',
  'datepicker.button.now': 'Bây giờ',
  'datepicker.aria.hour': 'Giờ',
  'datepicker.aria.minute': 'Phút',
  'datepicker.aria.second': 'Giây',
  'datepicker.aria.previous-month': 'Tháng trước',
  'datepicker.aria.next-month': 'Tháng sau',
  'datepicker.placeholder.day': 'ĐĐ',
  'datepicker.placeholder.month': 'MM',
  'datepicker.placeholder.year': 'YY',
  'datepicker.placeholder.hour': 'HH',
  'datepicker.placeholder.minute': 'MM',
  'datepicker.placeholder.second': 'SS',
  'common.loading': 'Đang tải...',
  'common.error': 'Lỗi',
  'common.section-error': 'Phần này đã gặp lỗi.',
  'common.retry': 'Thử lại',

  'common.warning': 'Cảnh báo',
  'common.info': 'Thông tin',
  'common.yes': 'Đúng',
  'common.no': 'KHÔNG',

  'common.select-option': 'Chọn một tùy chọn',

  'common.none': 'Không có',
  'common.other': 'Khác',
  'common.breakdown': 'Sự cố',
  'common.na': 'không áp dụng',
  'common.unknown': 'Không xác định',
  'common.unknown-error': 'Lỗi không xác định',
  'common.all': 'Tất cả',
  'common.select-all': 'Chọn tất cả',
  'common.n-types': 'Các loại {count}',
  'common.select-item': 'Chọn {item}',
  'common.header': 'tiêu đề',

  'common.days': 'ngày',
  'common.week': 'Tuần',
  'common.weeks': 'Tuần',
  'common.month': 'Tháng',
  'common.months': 'Tháng',
  'common.year': 'Năm',
  'common.years': 'Năm',
  'common.quarter': 'Quý',
  'common.quarters': 'Các quý',

  'common.best': 'Tốt nhất',
  'common.worst': 'Tồi tệ nhất',

  'common.trade': 'Giao dịch',
  'common.trades': 'Giao dịch',

  'common.enabled': 'đã bật',
  'common.disabled': 'đã tắt',
  'common.color.gray': 'Xám',
  'common.color.red': 'Màu đỏ',
  'common.color.orange': 'Màu cam',
  'common.color.yellow': 'Màu vàng',
  'common.color.label': 'Màu sắc',
  'common.color.default': 'Mặc định',
  'common.day.monday': 'Thứ hai',
  'common.day.tuesday': 'Thứ ba',
  'common.day.wednesday': 'Thứ Tư',
  'common.day.thursday': 'Thứ năm',
  'common.day.friday': 'Thứ sáu',
  'common.day.saturday': 'Thứ bảy',
  'common.day.sunday': 'Chủ nhật',
  'common.day.all-week': 'cả tuần',
  'common.month.january': 'Tháng 1',
  'common.month.february': 'Tháng 2',
  'common.month.march': 'Tháng 3',
  'common.month.april': 'Tháng 4',
  'common.month.may': 'Tháng 5',
  'common.month.june': 'Tháng 6',
  'common.month.july': 'Tháng 7',
  'common.month.august': 'Tháng 8',
  'common.month.september': 'Tháng 9',
  'common.month.october': 'Tháng 10',
  'common.month.november': 'Tháng 11',
  'common.month.december': 'Tháng 12',
  'common.score.poor': 'Kém',
  'common.score.below-average': 'Dưới mức trung bình',
  'common.score.average': 'Trung bình',
  'common.score.strong': 'Mạnh',
  'common.score.excellent': 'Xuất sắc',
  'chart.tooltip.pnl': 'P&L',
  'chart.tooltip.peak-equity': 'P&L đạt đỉnh',
  'chart.tooltip.episode-start': 'Bắt đầu giai đoạn drawdown',
  'chart.tooltip.underwater-days': 'Thời gian trong drawdown',
  'chart.tooltip.underwater-trades': 'Giao dịch trong drawdown',

  'chart.tooltip.drawdown-amount': 'Số tiền drawdown',
  'chart.tooltip.drawdown-percent': 'Tỷ lệ rút vốn của {basis}',
  'chart.tooltip.percent-basis': 'Cơ sở phần trăm',
  'chart.tooltip.trade-pnl': 'Giao dịch P&L',

  'chart.tooltip.accounts-list': '{accounts}',
  'chart.tooltip.more-accounts': '+{count} thêm',
  'chart.loading': 'Đang tải biểu đồ...',
  'chart.label.pnl': 'P&L',
  'chart.legend.entry': 'Vào lệnh',
  'chart.legend.exit': 'Thoát lệnh',
  'chart.legend.trade': 'Giao dịch',
  'calendar.day.mon': 'T2',
  'calendar.day.tue': 'T3',
  'calendar.day.wed': 'T4',
  'calendar.day.thu': 'T5',
  'calendar.day.fri': 'T6',
  'calendar.day.sat': 'T7',
  'calendar.day.sun': 'CN',
  'calendar.month.jan': 'Thg 1',
  'calendar.month.feb': 'Thg 2',
  'calendar.month.mar': 'Thg 3',
  'calendar.month.apr': 'Thg 4',
  'calendar.month.may': 'Thg 5',
  'calendar.month.jun': 'Thg 6',
  'calendar.month.jul': 'Thg 7',
  'calendar.month.aug': 'Thg 8',
  'calendar.month.sep': 'Thg 9',
  'calendar.month.oct': 'Thg 10',
  'calendar.month.nov': 'Thg 11',
  'calendar.month.dec': 'Thg 12',
  'calendar.legend.less': 'Ít hơn',
  'calendar.legend.more': 'Hơn',

  'settings.ftp.title': 'Thông tin đăng nhập FTP',
  'settings.ftp.title-metatrader': 'Thông tin xác thực FTP cho MetaTrader',
  'settings.ftp.loading': 'Đang tải thông tin đăng nhập FTP...',
  'settings.ftp.info-message':
    'Sử dụng các thông tin xác thực này để định cấu hình cài đặt xuất bản FTP của MetaTrader:',
  'settings.ftp.label.server': 'Máy chủ FTP:',
  'settings.ftp.label.login': 'Đăng nhập FTP:',
  'settings.ftp.label.password': 'Mật khẩu FTP:',
  'settings.ftp.aria.copy-server': 'Sao chép máy chủ FTP',
  'settings.ftp.aria.copy-login': 'Sao chép thông tin đăng nhập FTP',
  'settings.ftp.aria.copy-password': 'Sao chép mật khẩu',
  'settings.ftp.aria.password-unavailable': 'Mật khẩu không có sẵn để sao chép',
  'settings.ftp.aria.password-hidden': 'Ẩn mật khẩu',
  'settings.ftp.aria.hide-password': 'Ẩn mật khẩu',
  'settings.ftp.aria.show-password': 'Hiển thị mật khẩu',
  'settings.ftp.notice.password-masked':
    'Mật khẩu được lưu trữ nhưng không có sẵn để xem/sao chép. Đặt lại mật khẩu để nhận mật khẩu mới.',
  'settings.ftp.notice.password-save':
    'Hãy lưu mật khẩu này một cách an toàn. Nó không thể được lấy lại sau này.',
  'settings.ftp.button.reset': 'Đặt lại mật khẩu FTP',
  'settings.ftp.button.resetting': 'Đặt lại mật khẩu...',
  'settings.ftp.reset-hint': 'Nhấp vào nút này để tạo mật khẩu FTP mới.',
  'settings.ftp.instructions.title': 'Hướng dẫn thiết lập MetaTrader 4:',
  'settings.ftp.instructions.step1': 'Mở MetaTrader 4 (MT4)',
  'settings.ftp.instructions.step2': 'Nhấp vào menu "Công cụ" ở trên cùng',
  'settings.ftp.instructions.step3': 'Chọn "Tùy chọn"',
  'settings.ftp.instructions.step4':
    'Điều hướng đến tab "FTP" và nhập Máy chủ FTP, Đăng nhập và Mật khẩu được hiển thị ở trên',
  'settings.ftp.instructions.step5': 'Kích hoạt "Chế độ thụ động"',
  'settings.ftp.instructions.step6':
    'Bật tự động xuất bản báo cáo qua FTP và đặt khoảng thời gian làm mới thành 60 phút',
  'settings.ftp.no-credentials':
    'Không tìm thấy thông tin xác thực FTP. Nhấp vào "Tạo thông tin xác thực FTP" trong phần trên để tạo chúng.',
  'settings.ftp.error.reset-failed': 'Không thể đặt lại mật khẩu',

  'settings.auth.sign-in-up': 'Đăng nhập/Đăng ký',
  'settings.auth.sign-out': 'Đăng xuất',

  'settings.auth.your-plan': 'Kế hoạch của bạn',
  'settings.auth.status-signed-in': 'Đã đăng nhập',
  'settings.auth.not-signed-in': 'Chưa đăng nhập',
  'settings.auth.signed-out-desc':
    'Đăng nhập để dùng Trade Sync, Trade Import, Economic Calendar và MCP.',
  'settings.auth.plan-includes-pro': 'Có trong Pro',
  'settings.auth.plan-includes-free': 'Có trong Free',
  'settings.auth.first-trade-import':
    '{tradeImport} · Lần nhập đầu tiên miễn phí, các lần sau cần Pro',
  'settings.auth.plan-includes-enterprise': 'Có trong Enterprise',

  'settings.auth.manage-subscription': 'Quản lý đăng ký',
  'payment-recovery.grace':
    'Thanh toán thất bại. Pro vẫn hoạt động đến {date}. Hãy cập nhật phương thức thanh toán để giữ Pro.',
  'payment-recovery.no-access':
    'Thanh toán thất bại. Hãy cập nhật thẻ để lấy lại Pro.',
  'payment-recovery.paused':
    'Gói đăng ký của bạn đang tạm dừng vì thanh toán không thành công. Hãy cập nhật phương thức thanh toán để tiếp tục Pro.',
  'payment-recovery.action': 'Cập nhật phương thức thanh toán',
  'payment-recovery.home-notice':
    'Thanh toán thất bại. Pro kết thúc vào {date}.',
  'payment-recovery.home-notice-action': 'Khắc phục thanh toán',
  'settings.tab.journal-setup': 'Nhật ký',
  'settings.page.reviews.title':
    'Bố cục đánh giá, mục tiêu và danh sách kiểm tra',
  'settings.page.reviews.desc':
    'Mở toàn bộ cài đặt đánh giá cho bố cục, mục tiêu định kỳ và danh sách kiểm tra.',
  'settings.page.trade-sync.desc':
    'Mở nhà cung cấp đồng bộ broker, thông tin đăng nhập FTP, quản lý tài khoản, chẩn đoán và tùy chọn thông báo đồng bộ.',
  'settings.page.advanced.desc':
    'Thư mục nhật ký, bảo trì đường dẫn hình ảnh, sao lưu cài đặt, nhập, xuất và đặt lại.',
  'settings.page.mcp-access.desc':
    'Cho phép các ứng dụng AI bạn kết nối qua MCP dùng kho này, chọn những gì cần bạn chấp thuận và xem hoạt động của tác tử.',

  'settings.reviews.template-builder': 'Trình tạo bố cục',
  'settings.reviews.template-builder-desc':
    'Tạo, chỉnh sửa và quản lý bố cục của bạn một cách trực quan. Chế độ xem Trình xây dựng cho phép bạn kéo và thả các phần, định cấu hình tùy chọn và xem trước bố cục của mình trong thời gian thực.',
  'settings.reviews.open-builder': 'Mở trình tạo bố cục',
  'settings.reviews.open-location': 'Mở ghi chú đánh giá trong',
  'settings.reviews.open-location-desc':
    'Khung bên phải giữ chế độ xem hiện tại hiển thị bên cạnh bản đánh giá.',
  'settings.reviews.open-location.tab': 'Thẻ mới',
  'settings.reviews.open-location.right-pane': 'Khung bên phải',
  'settings.general.review-links-new-tab':
    'Mở liên kết từ tiện ích đánh giá trong tab mới',
  'settings.general.review-links-new-tab-desc':
    'Khi tắt, liên kết sẽ thay thế tab hiện tại.',
  'settings.reviews.recurring-goals': 'Mục tiêu định kỳ',
  'settings.reviews.recurring-goals-desc':
    'Xác định mục tiêu tự động xuất hiện trên mỗi đánh giá mới. Chúng được sao chép khi đánh giá được tạo và có thể được chỉnh sửa cho mỗi lần đánh giá.',
  'settings.reviews.daily-goals': 'Mục tiêu hàng ngày',
  'settings.reviews.daily-goal-placeholder':
    'Thêm mục tiêu định kỳ hàng ngày...',
  'settings.reviews.weekly-goals': 'Mục tiêu hàng tuần',
  'settings.reviews.weekly-goal-placeholder':
    'Thêm mục tiêu định kỳ hàng tuần...',
  'settings.reviews.checklist': 'Danh sách kiểm tra DRC',
  'settings.reviews.checklist-desc':
    'Xác định các mục trong danh sách kiểm tra tự động xuất hiện trên mỗi Thẻ Báo cáo Hàng ngày mới. Chúng được sao chép vào từng DRC khi được tạo và có thể được chỉnh sửa mỗi ngày.',
  'settings.reviews.checklist-placeholder': 'Thêm mục danh sách kiểm tra...',
  'settings.reviews.weekly-checklist': 'Danh sách kiểm tra hàng tuần',
  'settings.reviews.weekly-checklist-desc':
    'Xác định các mục trong danh sách kiểm tra tự động xuất hiện trên mỗi Đánh giá hàng tuần mới. Chúng được sao chép vào mỗi bài đánh giá hàng tuần khi được tạo và có thể được chỉnh sửa mỗi tuần.',
  'settings.reviews.weekly-checklist-placeholder':
    'Thêm mục danh sách kiểm tra hàng tuần...',
  'settings.reviews.auto-create': 'Tự động tạo đánh giá',
  'settings.reviews.global-auto-create': 'Đánh giá tự động tạo toàn cầu',
  'settings.reviews.global-auto-create-desc':
    'Tự động tạo đánh giá khi giao dịch đầu tiên của kỳ tương ứng được ghi lại. Cài đặt này áp dụng cho các đánh giá hàng ngày, hàng tuần, hàng tháng, hàng quý và hàng năm.',
  'settings.reviews.auto-create-drc-nav-desc':
    'Tự động tạo Thẻ báo cáo hàng ngày mới khi điều hướng đến một ngày không có thẻ',
  'settings.reviews.auto-create-weekly-nav-desc':
    'Tự động tạo Đánh giá hàng tuần mới khi điều hướng tới một tuần chưa có Đánh giá hàng tuần',
  'settings.reviews.auto-create-monthly-nav-desc':
    'Tự động tạo Đánh giá hàng tháng mới khi điều hướng đến một tháng chưa có Đánh giá hàng tháng',
  'settings.reviews.auto-create-quarterly-nav-desc':
    'Tự động tạo Đánh giá hàng quý mới khi điều hướng đến một quý chưa có Đánh giá hàng quý',
  'settings.reviews.auto-create-yearly-nav-desc':
    'Tự động tạo Đánh giá hàng năm mới khi điều hướng đến một năm chưa có Đánh giá hàng năm',

  'settings.reviews.notice.builder-not-found':
    'Không tìm thấy lệnh Trình tạo bố cục',

  'library.type.drc': 'DRC',
  'library.type.weekly': 'hàng tuần',
  'library.type.monthly': 'hàng tháng',
  'library.type.quarterly': 'Hàng quý',
  'library.type.yearly': 'Hàng năm',
  'library.type.trade': 'Giao dịch',
  'library.error.invalid-share-code': 'Mã chia sẻ không hợp lệ',
  'library.notice.import-success': 'Bố cục "{name}" đã được nhập thành công!',
  'library.error.import-failed': 'Không thể nhập bố cục',
  'library.notice.select-template': 'Vui lòng chọn bố cục để xuất',
  'library.notice.template-not-found': 'Không tìm thấy bố cục',
  'library.notice.code-generated': 'Chia sẻ mã được tạo!',
  'library.error.export-failed': 'Không xuất được bố cục',
  'library.error.export-too-large':
    'Bố cục này quá lớn để xuất dưới dạng mã chia sẻ.',
  'library.notice.copied': 'Chia sẻ mã được sao chép vào clipboard!',
  'library.error.copy-failed': 'Không sao chép được vào bảng nhớ tạm',
  'library.title.import': 'Nhập bố cục',
  'library.desc.import':
    'Dán mã chia sẻ JRT để nhập bố cục từ người dùng khác.',
  'library.label.share-code': 'Chia sẻ mã',
  'library.placeholder.import-code': 'Dán mã chia sẻ JRT-... vào đây',
  'library.button.validating': 'Đang xác thực...',
  'library.button.validate': 'Xác thực',
  'library.button.import': 'Nhập bố cục',
  'library.preview.valid': 'Bố cục hợp lệ',
  'library.preview.invalid': 'Mã chia sẻ không hợp lệ',
  'library.title.export': 'Xuất bố cục',
  'library.desc.export':
    'Chọn bố cục để tạo mã chia sẻ mà người khác có thể nhập.',
  'library.empty.title': 'Không có bố cục tùy chỉnh để xuất.',
  'library.empty.hint':
    'Trước tiên, hãy tạo bố cục tùy chỉnh trong tab đánh giá hoặc bố cục giao dịch, sau đó quay lại đây để chia sẻ.',
  'library.label.select-template': 'Chọn bố cục',
  'library.option.select-template': '-- Chọn bố cục --',
  'library.button.generate-code': 'Tạo mã chia sẻ',
  'library.button.copy-code': 'Sao chép vào bảng nhớ tạm',

  'shared.empty-state.message': 'Không có sẵn dữ liệu',

  'account.settings.modal.title': 'Cài đặt bảng điều khiển tài khoản',
  'account.settings.notice.name-empty':
    'Tên loại tài khoản không được để trống',
  'account.settings.notice.type-exists': 'Loại tài khoản "{name}" đã tồn tại',
  'account.settings.notice.reserved-name':
    '"{name}" là tên loại tài khoản dành riêng',
  'account.settings.notice.type-added':
    'Loại tài khoản "{name}" đã được thêm thành công',
  'account.settings.notice.add-error': 'Lỗi khi thêm loại tài khoản.',
  'account.settings.notice.cannot-delete-archived':
    'Không thể xóa loại tài khoản "Đã lưu trữ" - nó được dành riêng để lưu trữ tài khoản',
  'account.settings.notice.analyze-error':
    'Lỗi phân tích việc sử dụng loại tài khoản',
  'account.settings.notice.cannot-delete-has-accounts':
    'Không thể xóa "{name}" - nó có tài khoản được liên kết {count}. Tính năng di chuyển sắp ra mắt.',
  'account.settings.notice.saved':
    'Đã lưu thành công cài đặt bảng điều khiển tài khoản',
  'account.settings.notice.save-error': 'Lỗi lưu cài đặt.',
  'account.settings.notice.migration-target-required':
    'Vui lòng chọn loại tài khoản mục tiêu để chỉ định lại',
  'account.settings.notice.migration-failed': 'Di chuyển không thành công.',
  'account.settings.notice.type-deleted':
    'Loại tài khoản "{name}" đã được xóa thành công',
  'account.settings.notice.type-deleted-with-cleanup':
    'Loại tài khoản "{name}" đã được xóa thành công (đã dọn sạch: {actions})',
  'account.settings.notice.migration-error': 'Lỗi trong quá trình di chuyển.',
  'account.settings.notice.delete-error': 'Lỗi xóa loại tài khoản.',
  'account.settings.notice.migration-no-targets':
    'Không thể di chuyển tài khoản - không có loại tài khoản nào khác. Trước tiên hãy tạo một loại tài khoản mới.',
  'account.settings.notice.type-deleted-migrated':
    'Loại tài khoản "{name}" đã được xóa thành công. Tài khoản {count} {action}',
  'account.settings.operation.type-deletion': 'Xóa loại tài khoản',
  'account.settings.migration.error.target-required':
    'Loại mục tiêu cần thiết để chỉ định lại',
  'account.settings.migration.error.invalid-option':
    'Tùy chọn di chuyển không hợp lệ',
  'account.settings.unnamed-account': 'Tài khoản vô danh',
  'account.settings.migration.title': 'Di chuyển tài khoản trước khi xóa',
  'account.settings.migration.warning':
    'Bạn sắp xóa "{name}" có tài khoản được liên kết {count}.',
  'account.settings.migration.instruction':
    'Các tài khoản này phải được xử lý trước khi loại tài khoản có thể bị xóa:',
  'account.settings.migration.more-accounts': '... và {count} hơn thế nữa',
  'account.settings.migration.choose-option':
    'Chọn cách xử lý các tài khoản này:',
  'account.settings.migration.option.reassign.title': 'Gán lại cho loại khác',
  'account.settings.migration.option.reassign.desc':
    'Di chuyển tất cả tài khoản sang loại tài khoản khác',
  'account.settings.migration.target-type.label': 'Loại tài khoản mục tiêu:',
  'account.settings.migration.option.archive.title': 'Lưu trữ tài khoản',
  'account.settings.migration.option.archive.desc':
    'Chuyển tất cả tài khoản sang trạng thái "đã lưu trữ"',
  'account.settings.migration.option.delete.title': 'Đánh dấu để xóa',
  'account.settings.migration.option.delete.desc':
    'Đánh dấu tất cả tài khoản là đã xóa',
  'account.settings.migration.button.migrate': 'Di chuyển và xóa loại',
  'account.settings.migration.button.migrating': 'Đang di chuyển...',
  'account.settings.migration.action.reassigned': 'được gán lại cho "{target}"',
  'account.settings.migration.action.archived':
    'đã chuyển sang trạng thái lưu trữ',
  'account.settings.migration.action.deleted': 'được đánh dấu để xóa',
  'account.settings.delete.title': 'Xóa loại tài khoản',
  'account.settings.delete.confirm-question':
    'Bạn có chắc chắn muốn xóa loại tài khoản "{name}" không?',
  'account.settings.delete.impact-analysis': 'Phân tích tác động:',
  'account.settings.delete.affected-accounts':
    '⚠️ (Các) tài khoản {count} bị ảnh hưởng:',
  'account.settings.delete.migration-notice':
    'Lưu ý: Những tài khoản này sẽ cần được chỉ định lại cho một loại tài khoản khác trước khi có thể tiếp tục xóa.',
  'account.settings.delete.no-affected':
    '✅ Không có tài khoản nào đang sử dụng loại tài khoản này',
  'account.settings.delete.cleanup-title': 'Các cài đặt sẽ được dọn sạch:',
  'account.settings.delete.cleanup.excluded':
    '✓ Đã xóa khỏi các loại tài khoản bị loại trừ',
  'account.settings.delete.cleanup.order': '✓ Đã xóa khỏi thứ tự hiển thị',
  'account.settings.delete.cleanup.withdrawals':
    '✓ Đã xóa khỏi cài đặt rút tiền',
  'account.settings.delete.cleanup.none': 'Không cần dọn dẹp cài đặt',
  'account.settings.delete.button.setup-migration': 'Thiết lập di chuyển',
  'account.settings.delete.button.delete': 'Xóa loại tài khoản',
  'account.settings.delete.button.deleting': 'Đang xóa...',
  'account.settings.section.available-types.title': 'Các loại tài khoản có sẵn',
  'account.settings.section.available-types.desc':
    'Các loại tài khoản hiện tại trong hệ thống của bạn.',
  'account.settings.section.available-types.placeholder':
    'Nhập tên loại tài khoản...',
  'account.settings.section.available-types.add-aria':
    'Thêm loại tài khoản mới',
  'account.settings.section.available-types.delete-aria': 'Xóa {name}',
  'account.settings.section.available-types.empty':
    'Không có loại tài khoản tùy chỉnh nào được xác định.',
  'account.settings.section.challenge-stages.title': 'Giai đoạn thử thách',
  'account.settings.section.challenge-stages.desc':
    'Loại tài khoản được áp dụng khi thử thách đạt tới giai đoạn này.',
  'account.settings.section.challenge-stages.no-change': 'Không thay đổi',
  'account.settings.section.challenge-stages.aria':
    'Loại tài khoản cho {stage}',
  'account.settings.section.inclusion.title':
    'Các loại tài khoản trên trang tổng quan',
  'account.settings.section.inclusion.desc':
    'Chọn loại tài khoản nào sẽ xuất hiện trong số liệu thống kê trên trang tổng quan, số lần rút tiền có được tính hay không và thứ tự hiển thị của chúng.',
  'account.settings.section.inclusion.include-dashboard':
    'Trong số liệu thống kê bảng điều khiển',
  'account.settings.section.inclusion.include-withdrawals': 'Rút tiền',
  'account.settings.section.inclusion.empty':
    'Không có loại tài khoản nào có sẵn để định cấu hình.',

  'account.settings.section.order.move-up': 'Di chuyển lên',
  'account.settings.section.order.move-down': 'Di chuyển xuống',
  'account.settings.button.save': 'Lưu cài đặt',
  'account.settings.button.saving': 'Đang lưu...',

  'backend.title': 'Đồng bộ hóa giao dịch',
  'backend.description':
    'Thiết lập Trade Sync cho các nhà môi giới được hỗ trợ để tự động cập nhật vault của bạn.',

  'trade-sync.gate.pro.description':
    'Trade Sync là một tính năng Pro. Nâng cấp để tiếp tục.',

  'trade-sync.gate.feature-unavailable.title': 'Tính năng không khả dụng',
  'trade-sync.gate.feature-unavailable.description':
    'Tính năng đồng bộ này chưa được bật cho tài khoản Pro của bạn. Hãy làm mới trạng thái hoặc liên hệ với bộ phận hỗ trợ nếu sự cố vẫn tiếp diễn.',
  'trade-sync.trial.title': 'Tự động hóa nhật ký giao dịch của bạn',
  'trade-sync.trial.description':
    'Tiết kiệm đến 7 giờ mỗi tuần với Journalit Pro.',
  'trade-sync.trial.cta': 'Bắt đầu dùng thử miễn phí 14 ngày',
  'trade-sync.trial.existing-subscriber': 'Đã đăng ký? Đăng nhập',
  'trade-sync.trial.eligibility':
    'Dùng thử miễn phí chỉ dành cho người đăng ký mới.',

  'premium.gate.cta.continue-pro': 'Tiếp tục với PRO',

  'premium.gate.cta.refresh': 'Làm mới trạng thái',

  'premium.gate.offline':
    'Có vẻ như bạn đang ngoại tuyến. Kích hoạt yêu cầu internet.',
  'premium.gate.not-pro-yet':
    'Bạn đã đăng nhập nhưng tài khoản của bạn chưa PRO. Nâng cấp và sau đó làm mới.',

  'backend.status.connected': 'Đã kết nối',
  'backend.status.disconnected': 'Đã ngắt kết nối',
  'backend.status.checking': 'Đang kiểm tra...',
  'backend.register.title': 'Đăng ký Vault',
  'backend.register.description':
    'Đăng ký vault này với máy chủ phụ trợ để đồng bộ hóa',
  'backend.register.button': 'Đăng ký Vault',
  'backend.register.registering': 'Đang đăng ký...',
  'backend.ftp.title': 'Thông tin xác thực FTP',
  'backend.ftp.description':
    'Tạo thông tin xác thực FTP để tải lên báo cáo MetaTrader. Một tên người dùng duy nhất sẽ được tạo tự động.',
  'backend.ftp.create-button': 'Tạo thông tin xác thực FTP',
  'backend.ftp.creating': 'Đang tạo...',

  'backend.sync.auto-sync': 'Bật Tự động đồng bộ hóa',
  'backend.sync.auto-sync-desc':
    'Tự động đồng bộ hóa giao dịch từ máy chủ phụ trợ',
  'backend.sync.auto-sync-info':
    'Tự động đồng bộ hóa kiểm tra các giao dịch mới mỗi giờ',
  'backend.sync.auto-sync-aria': 'Bật tự động đồng bộ hóa',

  'backend.sync.syncing': 'Đang đồng bộ hóa...',

  'backend.sync.last-result': 'Kết quả đồng bộ hóa lần cuối',
  'backend.sync.synced-trades':
    'Giao dịch {trades} được đồng bộ hóa (tệp mới {files})',
  'backend.sync.no-new-trades': 'Không có giao dịch mới nào để đồng bộ hóa',
  'backend.sync.status': 'Trạng thái đồng bộ hóa',
  'backend.sync.last-sync': 'Đồng bộ hóa lần cuối',
  'backend.sync.total-syncs': 'Tổng số lần đồng bộ hóa',
  'backend.sync.never': 'Không bao giờ',
  'backend.sync.invalid-date': 'Ngày không hợp lệ',
  'backend.notice.vault-registered': 'Vault đã đăng ký với máy chủ giao dịch',
  'backend.notice.sync-cancelled': '⏹️ Đã hủy đồng bộ hóa',
  'backend.notice.sync-in-progress': 'Đang đồng bộ hóa',
  'backend.notice.account-info-failed': 'Không lấy được thông tin tài khoản',
  'backend.notice.sync-batch-progress':
    '⏳ Đồng bộ hóa lô: Giao dịch {count} (hoàn thành {progress}%, còn lại {remaining})',
  'backend.notice.all-trades-synced':
    'Tất cả các giao dịch {count} đã được đồng bộ hóa',
  'backend.notice.account-created': 'Đã tạo tài khoản: {name}',
  'backend.notice.batch-complete':
    '⏳ Hoàn thành hàng loạt: Giao dịch {processed}/{total} ({progress}%). Tiếp tục...',
  'backend.notice.sync-complete':
    'Hoàn tất đồng bộ hóa: Giao dịch {total} được xử lý ({newFiles} mới, {updated} đã cập nhật) trên (các) tài khoản {accounts}',
  'backend.notice.sync-complete-no-trades':
    'Đồng bộ hóa hoàn tất - không tìm thấy giao dịch mới',
  'backend.notice.sync-failed': 'Đồng bộ hóa không thành công.',

  'backend.accounts.linked': 'Tài khoản MT được liên kết',
  'backend.accounts.linked-desc':
    'Tài khoản MetaTrader được phát hiện từ các báo cáo được đồng bộ hóa',
  'backend.accounts.server-disconnected':
    'Máy chủ bị ngắt kết nối. Vui lòng kiểm tra trạng thái kết nối.',
  'backend.accounts.loading': 'Đang tải tài khoản...',
  'backend.accounts.no-accounts': 'Không tìm thấy tài khoản nào.',
  'backend.accounts.sync-to-detect':
    'Đồng bộ hóa một số giao dịch để phát hiện tài khoản.',
  'backend.accounts.connect-to-see':
    'Kết nối với máy chủ và đồng bộ hóa giao dịch để xem tài khoản.',
  'backend.accounts.account-id': 'ID tài khoản',
  'backend.accounts.broker': 'Nhà môi giới',
  'backend.accounts.first-seen': 'Lần đầu nhìn thấy',
  'backend.accounts.last-seen': 'Nhìn thấy lần cuối',
  'backend.accounts.refresh': 'Làm mới tài khoản',
  'backend.accounts.unlink-title': 'Hủy liên kết tài khoản MetaTrader',
  'backend.accounts.unlink': 'Hủy liên kết',
  'backend.accounts.unlink-confirm':
    'Hủy liên kết tài khoản MetaTrader {accountId}? Nó sẽ bị ẩn khỏi Trade Sync và các lần nhập trong tương lai sẽ bị bỏ qua cho đến khi bạn liên kết lại nó.',
  'backend.accounts.unlink-success': 'Tài khoản MetaTrader đã bị hủy liên kết',
  'backend.accounts.relink': 'Liên kết lại',
  'backend.accounts.relink-success': 'Tài khoản MetaTrader được liên kết lại',
  'backend.accounts.ignored.title': 'Tài khoản đã hủy liên kết',
  'backend.accounts.ignored.empty': 'Không có tài khoản nào bị hủy liên kết.',
  'backend.accounts.ignored-at': 'Đã hủy liên kết',

  'backend.cards.connection.title': 'Kết nối',
  'backend.cards.connection.refresh': 'Làm mới',
  'backend.cards.sync.title': 'Trạng thái đồng bộ hóa',
  'backend.cards.sync.last-sync': 'Đồng bộ hóa lần cuối',
  'backend.cards.sync.total': 'Tổng số lần đồng bộ hóa',
  'backend.cards.sync.button': 'Đồng bộ hóa ngay bây giờ',
  'backend.cards.sync.cancel': 'Hủy đồng bộ hóa',
  'backend.cards.accounts.title': 'Tài khoản',
  'backend.cards.accounts.linked': 'Tài khoản được liên kết',
  'backend.cards.accounts.manage': 'Quản lý',
  'backend.section.setup.title': 'Thiết lập & Cấu hình',
  'backend.section.sync.title': 'Cài đặt đồng bộ hóa',
  'backend.section.accounts.title': 'Quản lý tài khoản',

  'backend.sync.just-now': 'Vừa rồi',
  'backend.sync.minutes-ago': '{count} phút trước',
  'backend.sync.hours-ago': '{count} giờ trước',
  'backend.sync.days-ago': '{count} ngày trước',

  'csv.button.export-template': 'Xuất mẫu',
  'csv.button.delete-template': 'Xóa mẫu',

  'csv.button.import-another': 'Nhập tệp khác',
  'csv.results.history-ready': 'Lịch sử giao dịch của bạn đã sẵn sàng',
  'csv.results.completed-with-issues':
    'Đã hoàn tất nhập dữ liệu nhưng có vấn đề',
  'csv.results.failed': 'Nhập không thành công',
  'csv.results.success.one':
    'Đã nhập thành công giao dịch {count} vào Tài khoản: {account}',
  'csv.results.success.few':
    'Đã nhập thành công giao dịch {count} vào Tài khoản: {account}',
  'csv.results.success.many':
    'Đã nhập thành công giao dịch {count} vào Tài khoản: {account}',
  'csv.results.success.other':
    'Đã nhập thành công giao dịch {count} vào Tài khoản: {account}',
  'csv.results.skipped.one':
    'Đã bỏ qua giao dịch trùng lặp {count} (đã có trong vault)',
  'csv.results.skipped.few':
    'Đã bỏ qua các giao dịch trùng lặp {count} (đã có trong vault)',
  'csv.results.skipped.many':
    'Đã bỏ qua các giao dịch trùng lặp {count} (đã có trong vault)',
  'csv.results.skipped.other':
    'Đã bỏ qua các giao dịch trùng lặp {count} (đã có trong vault)',

  'csv.results.broker': 'Nhà môi giới: {broker}',

  'csv.results.errors-title': 'Lỗi',
  'csv.results.discord-note':
    'Tùy chọn: Nếu bạn cần trợ giúp, hãy nhấp vào Sao chép báo cáo và dán vào Discord.',

  'csv.errors.copy-report': 'Sao chép báo cáo',

  'csv.errors.copied': 'Đã sao chép',
  'csv.errors.rows': 'Hàng: {rows}',

  'csv.errors.raw-errors-limit':
    'Hiển thị lỗi {shown} đầu tiên trong số {total}',

  'csv.report.top-issues': 'Các vấn đề hàng đầu:',

  'csv.date-format.auto-detect':
    'Tự động phát hiện (được khuyến nghị cho các định dạng ISO/tiêu chuẩn)',
  'csv.date-format.us-date':
    'Ngày tại Hoa Kỳ: 12/25/2024 (Schwab, Fidelity, E*TRADE)',
  'csv.date-format.us-datetime':
    'Ngày giờ tại Hoa Kỳ: 12/25/2024 14:30:00 (Webull)',
  'csv.date-format.us-short': 'Ngày ngắn Hoa Kỳ: 1/5/2024 (TradeZero)',
  'csv.date-format.us-short-datetime':
    'Ngày giờ ngắn Hoa Kỳ: 1/5/2024 14:30:00',
  'csv.date-format.iso-datetime':
    'Ngày giờ ISO: 2024-12-25 14:30:00 (Tradovate)',
  'csv.date-format.iso-date': 'Ngày ISO: 2024-12-25 (Interactive Brokers)',
  'csv.date-format.eu-date': 'Ngày tại EU: 25/12/2024 (ngày/tháng/năm)',
  'csv.date-format.eu-datetime': 'Ngày giờ EU: 25/12/2024 14:30:00',
  'csv.date-format.eu-dash': 'Dấu gạch ngang của EU: 25-12-2024',
  'csv.date-format.eu-dash-datetime':
    'Ngày giờ EU dùng dấu gạch ngang: 25-12-2024 14:30:00',
  'upgrade.title': 'Nâng cấp lên Pro',
  'upgrade.plan-message': 'Mở khóa mọi tính năng Pro trong Journalit.',
  'upgrade.feature-message':
    '{featureName} là một tính năng Pro. Nâng cấp để mở khóa các tính năng và tự động hóa nâng cao.',
  'upgrade.benefits-title': 'Các tính năng chuyên nghiệp bao gồm:',
  'upgrade.prop-profiles.message-firms':
    'Journalit luôn sẵn quy tắc của {count} prop firm để điền trước vào thử thách của bạn.',
  'upgrade.prop-profiles.message-firm':
    'Journalit có sẵn quy tắc cho mọi thử thách {firm} để điền trước.',
  'upgrade.prop-profiles.message':
    'Journalit luôn sẵn quy tắc của các prop firm để điền vào thử thách của bạn.',
  'upgrade.prop-profiles.message-updates':
    'Liên kết thử thách với quy tắc đã công bố của quỹ và Journalit sẽ báo khi quỹ thay đổi chúng.',
  'upgrade.prop-profiles.message-updates-firm':
    'Liên kết thử thách với quy tắc đã công bố của {firm} và Journalit sẽ báo khi {firm} thay đổi chúng.',
  'upgrade.prop-profiles.benefits-title': 'Pro điền sẵn cho bạn:',
  'upgrade.benefit.prop.rules':
    'Giới hạn drawdown và lỗ hằng ngày, lấy thẳng từ quy tắc của firm bạn',
  'upgrade.benefit.prop.payout': 'Ngưỡng payout và điều kiện đủ tiêu chuẩn',
  'upgrade.benefit.prop.phases':
    'Mục tiêu và tiến trình từng giai đoạn của thử thách bạn chọn',
  'upgrade.benefit.prop.updates': 'Cập nhật quy tắc khi firm thay đổi',
  'upgrade.trial-notice':
    'Nhận bản dùng thử miễn phí 2 tuần để nhập tất cả các giao dịch lịch sử của bạn và thử tất cả các tính năng Pro mà không gặp rủi ro.',

  'settings.account-linking.title': 'Thay đổi liên kết tài khoản',
  'settings.account-linking.description':
    'Di chuyển tất cả các giao dịch từ một tài khoản MT sang tài khoản Obsidian khác',
  'settings.account-linking.source.title': 'Tài khoản MT nguồn',
  'settings.account-linking.source.description':
    'Chọn tài khoản MT có giao dịch bạn muốn chuyển',
  'settings.account-linking.source.placeholder': 'Chọn tài khoản nguồn...',
  'settings.account-linking.target.title': 'Tài khoản Obsidian mục tiêu',
  'settings.account-linking.target.description':
    'Chọn tài khoản Obsidian để liên kết các giao dịch với',
  'settings.account-linking.target.placeholder': 'Chọn tài khoản mục tiêu...',
  'settings.account-linking.button.processing': 'Xử lý...',
  'settings.account-linking.button.relink': 'Liên kết lại tài khoản',
  'settings.account-linking.warning':
    'Điều này sẽ cập nhật tất cả các giao dịch được đồng bộ hóa từ tài khoản nguồn để được liên kết với tài khoản đích. Thao tác này không thể hoàn tác.',
  'settings.account-linking.success.relinked':
    'Đã liên kết lại thành công các giao dịch {count} từ {source} sang {target}',
  'settings.account-linking.error.select-both':
    'Vui lòng chọn cả tài khoản nguồn và tài khoản đích',
  'settings.account-linking.error.source-not-found':
    'Không tìm thấy tài khoản nguồn',
  'settings.account-linking.error.target-not-found':
    'Không tìm thấy tài khoản mục tiêu',
  'settings.account-linking.error.already-linked':
    'Tài khoản MT này đã được liên kết với tài khoản Obsidian đã chọn',
  'settings.account-linking.error.service-manager':
    'Người quản lý dịch vụ không có sẵn',
  'settings.account-linking.error.backend-service':
    'Dịch vụ phụ trợ không có sẵn',
  'settings.account-linking.error.relink-failed':
    'Không thể liên kết lại tài khoản.',
  'account.type.demo': 'Thử nghiệm',
  'account.type.evaluation': 'Sự đánh giá',
  'account.type.funded': 'Được tài trợ',
  'account.type.archived': 'Đã lưu trữ',
  'account-page.error.title': 'Lỗi tải tài khoản',
  'account-page.error.not-found':
    'Không thể tìm thấy dữ liệu tài khoản cho "{accountName}"',
  'account-page.error.not-found-sub':
    'Vui lòng kiểm tra xem tài khoản có tồn tại hay không hoặc thử làm mới trang.',
  'account-page.guide.empty.intro.title': 'Trang này là một tài khoản chi tiết',
  'account-page.guide.empty.intro.description':
    'Sử dụng Trang Tài khoản để quản lý một tài khoản, ghi lại các sự kiện của tài khoản và mở Nhật ký giao dịch đã được lọc của tài khoản đó khi bạn muốn xem lại các giao dịch.',
  'account-page.guide.empty.edit-account.title':
    'Chỉnh sửa tài khoản mở cài đặt tài khoản đầy đủ',
  'account-page.guide.empty.edit-account.description':
    'Sử dụng nút này để thay đổi tên tài khoản, loại, đơn vị tiền tệ, quy tắc rút vốn, mục tiêu lợi nhuận, chi phí hàng tháng, v.v.',
  'account-page.guide.empty.add-event.title':
    'Thêm vào hồ sơ sự kiện gửi và rút tiền',
  'account-page.guide.empty.add-event.description':
    'Sử dụng nút này bất cứ khi nào tiền vào hoặc ra khỏi tài khoản ngoài các giao dịch thông thường.',
  'account-page.guide.empty.transactions.title':
    'Các khoản tiền ra vào được theo dõi tại đây',
  'account-page.guide.empty.transactions.description':
    'Phần này lưu từng dòng cho mỗi lần gửi và rút tiền thủ công, hiển thị dưới dạng rút lợi nhuận với tài khoản prop challenge. Khi nó trống, hãy sử dụng Thêm sự kiện để tạo mục đầu tiên.',
  'account-page.guide.empty.trade-log.title':
    'Mở tài khoản này trong Nhật ký giao dịch',
  'account-page.guide.empty.trade-log.description':
    'Nút tiêu đề này sẽ mở Nhật ký giao dịch với tài khoản này đã được chọn, do đó việc đánh giá giao dịch vẫn ở chế độ xem Nhật ký giao dịch chuyên dụng.',
  'account-page.guide.main.intro.title':
    'Trang này là thông tin chi tiết về tài khoản của bạn',
  'account-page.guide.main.intro.description':
    'Sử dụng Trang Tài khoản để hiểu rõ ràng về một tài khoản: lịch sử số dư, hiệu suất, giới hạn rủi ro và chuyển động tiền mặt.',
  'account-page.guide.main.balance-chart.title':
    'Biểu đồ cân bằng không chỉ thể hiện sự cân bằng',
  'account-page.guide.main.balance-chart.description':
    'Biểu đồ này hiển thị tài khoản theo thời gian, bao gồm tiền gửi và tiền rút, cộng với mức rút vốn và mục tiêu lợi nhuận mà bạn đặt cho tài khoản.',
  'account-page.guide.main.metrics.title': 'Hiệu suất của riêng tài khoản này',
  'account-page.guide.main.metrics.description':
    'Số dư, P&L, tỷ lệ thắng và mọi chi phí của riêng tài khoản này. Tài khoản prop hiển thị các lần rút lợi nhuận thay cho dòng tiền ròng.',
  'account-page.guide.main.risk.title':
    'Tiến trình rủi ro được theo dõi riêng ở đây',
  'account-page.guide.main.risk.description':
    'Bạn đã dùng bao nhiêu hạn mức drawdown và còn cách mục tiêu lợi nhuận bao xa.',
  'account-page.guide.main.transactions.title':
    'Các khoản tiền ra vào nằm trong phần riêng',
  'account-page.guide.main.transactions.description':
    'Các khoản nạp và rút cùng số dư sau mỗi lần, tách riêng khỏi kết quả giao dịch. Tài khoản prop liệt kê các lần rút lợi nhuận tại đây.',
  'account.monthly-returns.title': 'Lợi nhuận theo tháng',
  'account.monthly-returns.total': 'Tổng',
  'account.monthly-returns.view-trades': 'Xem giao dịch của {period}',
  'account.monthly-returns.unconverted':
    'Không bao gồm: tài khoản {currencies} (không có tỷ giá).',
  'account.monthly-returns.empty': 'Chưa có lợi nhuận theo tháng.',
  'account.monthly-returns.empty-sub':
    'Sẽ xuất hiện khi tài khoản có vốn và một giao dịch được đóng.',
  'account.monthly-returns.error': 'Không thể tải lợi nhuận theo tháng.',
  'account-page.guide.main.monthly-returns.title': 'Lợi nhuận theo tháng',
  'account-page.guide.main.monthly-returns.description':
    'Lợi nhuận mỗi tháng trên vốn của tài khoản này. Các khoản nạp và rút được loại ra nên không bao giờ tính là lợi nhuận, và cột Tổng cộng dồn các tháng. Chọn một tháng hoặc năm để mở các giao dịch.',
  'account-dashboard.guide.main.monthly-returns.title': 'Lợi nhuận theo tháng',
  'account-dashboard.guide.main.monthly-returns.description':
    'Lợi nhuận theo tháng kết hợp của các tài khoản được tính ở trên, theo tỷ trọng vốn của từng tài khoản. Tài khoản bằng tiền tệ khác được quy đổi theo tỷ giá hôm nay. Chọn một tháng hoặc năm để mở các giao dịch.',
  'account-page.guide.main.actions.title': 'Giao dịch, tiền và cài đặt',
  'account-page.guide.main.actions.description':
    'Mở các giao dịch của tài khoản này trong Trade Log, ghi một khoản nạp hoặc rút bằng +, hoặc chỉnh sửa tài khoản và các quy tắc của nó.',
  'account-dashboard.title': 'Tài khoản',
  'account-dashboard.copy-badge.base': 'GỐC',
  'account-dashboard.copy-badge.copy': 'COPY',
  'account-dashboard.copy-badge.copied-by': 'Sao chép bởi',
  'account-dashboard.copy-badge.copies-tooltip-masked': 'Sao chép {account}',
  'account-dashboard.copy-badge.copies-tooltip':
    'Sao chép {account} tại {multiplier}x',
  'account-dashboard.error.init':
    'AccountPageService không được khởi tạo sau nhiều lần thử',
  'account-dashboard.error.loading': 'Lỗi tải tài khoản: {error}',
  'account-dashboard.error.retry':
    'AccountPageService chưa sẵn sàng, đang thử lại trong {delay}ms (thử {attempt}/{max})',
  'account-dashboard.empty.title': 'Không tìm thấy tài khoản',
  'account-dashboard.empty.message':
    'Tạo một tài khoản để bắt đầu theo dõi hiệu suất giao dịch của bạn',
  'account-dashboard.section.empty': 'Không có tài khoản {type}',
  'account-dashboard.section.empty-sub': 'Tạo một tài khoản để xem nó ở đây',
  'account-dashboard.button.create-first': 'Tạo tài khoản đầu tiên của bạn',
  'account-dashboard.action.create': 'Tạo tài khoản mới',
  'account-dashboard.action.settings': 'Cài đặt tài khoản',
  'account-dashboard.weight-bar.aria': 'Loại tài khoản Phân phối AUM',
  'account-dashboard.weight-bar.segment-aria':
    '{name}: {percent}% trong tổng số AUM',
  'account-dashboard.guide.empty.intro.title':
    'Trang này giữ tất cả tài khoản của bạn ở một nơi',
  'account-dashboard.guide.empty.intro.description':
    'Dùng Tài khoản để xem tất cả tài khoản cùng nhau. Khi đã có tài khoản, đây là nơi nhanh nhất để so sánh chúng.',
  'account-dashboard.guide.empty.state.title':
    'Chưa có gì ở đây vì không có tài khoản nào tồn tại',
  'account-dashboard.guide.empty.state.description':
    'Bảng điều khiển vẫn trống cho đến khi bạn tạo tài khoản đầu tiên của mình. Sau đó, nó sẽ hiển thị tổng tài khoản, phần và lối tắt vào từng trang tài khoản.',
  'account-dashboard.guide.empty.create.title':
    'Tạo tài khoản đầu tiên của bạn ở đây',
  'account-dashboard.guide.empty.create.description':
    'Nhấp vào nút này để tạo tài khoản đầu tiên mà bạn muốn Journalit theo dõi.',
  'account-dashboard.guide.main.intro.title': 'Đây là các tài khoản của bạn',
  'account-dashboard.guide.main.intro.description':
    'Dùng trang này để so sánh mọi tài khoản ở một nơi. Các thử thách prop vẫn nằm trong cùng nhóm tài khoản, với giai đoạn và tiến độ quy tắc hiển thị ngay trên từng thẻ.',
  'account-dashboard.guide.main.aum-chart.title':
    'AUM có nghĩa là tài sản được quản lý',
  'account-dashboard.guide.main.aum-chart.description':
    'Biểu đồ này theo dõi tổng giá trị các tài khoản của bạn theo thời gian. Khi có tài khoản prop, sổ thử thách bên cạnh sẽ bổ sung tỷ lệ vượt qua, chi phí, khoản rút lợi nhuận và kết quả ròng.',
  'account-dashboard.guide.main.metrics.title':
    'Các số liệu này tóm tắt tất cả các tài khoản hiển thị',
  'account-dashboard.guide.main.metrics.description':
    'Sử dụng các thống kê này để có ảnh chụp nhanh cấp tài khoản trước khi đi sâu vào các loại tài khoản cụ thể hoặc các tài khoản cụ thể.',
  'account-dashboard.guide.main.mode-switch.title':
    'Tổng quan và Thử thách là hai góc nhìn của cùng các tài khoản',
  'account-dashboard.guide.main.mode-switch.description':
    'Tổng quan giữ biểu đồ AUM và tổng danh mục. Chuyển sang Thử thách để xem kinh tế của các thử thách prop: tỷ lệ đạt, chi phí, khoản rút và điểm nghẽn theo giai đoạn trên mọi tài khoản thử thách.',
  'account-dashboard.guide.main.create-account.title':
    'Bạn có thể tạo một tài khoản khác từ đây bất cứ lúc nào',
  'account-dashboard.guide.main.create-account.description':
    'Sử dụng nút này bất cứ khi nào bạn muốn thêm tài khoản mới vào bảng điều khiển.',
  'account-dashboard.guide.main.settings-types.title':
    'Cài đặt có thể quản lý các loại tài khoản có sẵn',
  'account-dashboard.guide.main.settings-types.description':
    'Bên trong cài đặt, bạn có thể thêm các loại tài khoản tùy chỉnh và xóa các loại tài khoản cũ nếu quy trình làm việc của bạn thay đổi.',
  'account-dashboard.guide.main.settings-stages.title':
    'Giai đoạn thử thách có thể đặt loại tài khoản',
  'account-dashboard.guide.main.settings-stages.description':
    'Chọn loại tài khoản được áp dụng khi thử thách đạt tới giai đoạn đánh giá, funded mô phỏng hoặc funded thật. Để một giai đoạn ở «Không thay đổi» nếu muốn giữ nguyên loại tài khoản.',
  'account-dashboard.guide.main.settings-inclusion.title':
    'Cài đặt có thể thay đổi số lượng được tính trong tổng số',
  'account-dashboard.guide.main.settings-inclusion.description':
    'Bạn có thể ẩn các loại tài khoản khỏi tổng số trang tổng quan mà không xóa chúng và bạn có thể quyết định riêng xem số lần rút tiền của chúng có còn được tính hay không.',
  'account-dashboard.guide.main.settings-order.title':
    'Phần này kiểm soát thứ tự các nhóm tài khoản',
  'account-dashboard.guide.main.settings-order.description':
    'Sử dụng các điều khiển này để quyết định loại tài khoản nào xuất hiện đầu tiên trên trang tổng quan.',

  'account-dashboard.guide.main.open-account.title':
    'Mở bất kỳ thẻ tài khoản nào để đi sâu hơn',
  'account-dashboard.guide.main.open-account.description':
    'Tài khoản được nhóm theo loại để bạn so sánh các tài khoản tương tự. Mở bất kỳ thẻ nào để xem chi tiết đầy đủ; hướng dẫn Trang tài khoản sẽ tiếp tục ở đó.',
  'account-dashboard.guide.whats-new.prop-challenges.intro.title':
    'Mới: thử thách quỹ cấp vốn',
  'account-dashboard.guide.whats-new.prop-challenges.intro.description':
    'Giờ một tài khoản có thể theo dõi thử thách quỹ cấp vốn: các giai đoạn, quy tắc của quỹ và các khoản chi trả của bạn.',
  'account-dashboard.guide.whats-new.prop-challenges.enable.title':
    'Bắt đầu thử thách mới',
  'account-dashboard.guide.whats-new.prop-challenges.enable.description':
    'Khi tạo tài khoản, bật Thử thách quỹ cấp vốn và chọn quỹ của bạn. Quy tắc sẽ được điền sẵn cho bạn.',
  'account-dashboard.guide.whats-new.prop-challenges.mode.title':
    'Xem tất cả thử thách',
  'account-dashboard.guide.whats-new.prop-challenges.mode.description':
    'Chuyển sang Thử thách để xem tiến độ, tỷ lệ vượt qua, chi phí và khoản chi trả của mọi thử thách.',
  'account-dashboard.metrics.total-accounts': 'Tổng số tài khoản',
  'account-dashboard.metrics.total-aum': 'Tổng AUM',
  'account-dashboard.metrics.total-growth': 'Tổng mức tăng trưởng',
  'account-dashboard.metrics.growth-percent': 'Tăng trưởng %',
  'account-dashboard.metrics.total-withdrawals': 'Tổng số tiền rút',
  'account-dashboard.metrics.no-withdrawals': 'Không rút tiền',
  'account-dashboard.metrics.total-trades': 'Tổng số giao dịch',
  'account-dashboard.type-header.excluded': 'Đã loại trừ',
  'account-dashboard.type-header.from-stats': 'Từ số liệu thống kê',
  'account-dashboard.type-header.of-total-aum': 'trong tổng số AUM',
  'account-dashboard.type-header.aum': 'AUM',
  'account-dashboard.type-header.withdrawals': 'Rút tiền',
  'account-dashboard.type-header.account': 'Tài khoản',
  'account-dashboard.type-header.accounts': 'Tài khoản',
  'account-dashboard.type-header.trade': 'Giao dịch',
  'account-dashboard.type-header.trades': 'Giao dịch',
  'account-dashboard.type-header.growth': 'Tăng trưởng ({percent})',
  'account-card.metric.trades': 'Giao dịch',
  'account-card.metric.withdrawals': 'Rút tiền',
  'account-card.metric.age': 'Tuổi',
  'account-card.progress.not-set': 'Chưa đặt',
  'account-card.footer.monthly': 'hàng tháng:',
  'account-card.footer.total-costs': 'Tổng chi phí:',
  'account.metrics.total-account-costs': 'Tổng chi phí ước tính',
  'account.metrics.total-costs': 'Tổng chi phí',
  'account.metrics.one-time-costs': 'Chi phí một lần',
  'account.metrics.recurring-costs-to-date': 'Chi phí định kỳ đến nay',
  'account.metrics.monthly-cost': 'Chi phí hằng tháng',
  'account.chart.event.added': 'Đã thêm tài khoản',
  'account.chart.event.archived': 'Tài khoản đã lưu trữ',
  'account.balance-chart.drawdown-floor-off-scale':
    'Ngưỡng drawdown {value} ({distance} bên dưới)',
  'account.balance-chart.profit-target-off-scale':
    'Mục tiêu lợi nhuận {value} ({distance} bên trên)',
  'account.balance-chart.empty': 'Không tìm thấy giao dịch nào',
  'account.balance-chart.empty-sub':
    'Không có hoạt động giao dịch nào cho tài khoản này',
  'account.aum-chart.empty': 'Không có dữ liệu tài khoản',
  'account.aum-chart.empty-sub': 'Thêm tài khoản để xem lịch sử AUM',
  'chart.shared.empty': 'Không có giao dịch nào',
  'chart.shared.empty-sub': 'Hãy thử chọn một khoảng thời gian khác',
  'account.link-modal.title': 'Đã phát hiện tài khoản giao dịch mới',
  'account.link-modal.account-id': 'ID tài khoản:',
  'account.link-modal.broker': 'Nhà môi giới:',
  'account.link-modal.first-seen': 'Nhìn thấy lần đầu:',
  'account.link-modal.question': 'Bạn muốn xử lý tài khoản này như thế nào?',
  'account.link-modal.option.new': 'Tạo tài khoản mới với tên tùy chỉnh',
  'account.link-modal.placeholder.custom-name': 'ví dụ: Thử thách FTMO',
  'account.link-modal.account-type': 'Loại tài khoản:',
  'account.link-modal.option.existing': 'Liên kết với tài khoản hiện có',
  'account.link-modal.no-accounts-available': '(không có tài khoản nào có sẵn)',
  'account.link-modal.select-account': 'Chọn tài khoản...',

  'account.link-modal.option.default': 'Sử dụng tên mặc định: Account-{id}',
  'account.link-modal.default-name': 'Tài khoản-{id}',
  'account.link-modal.button.linking': 'Đang liên kết...',
  'account.link-modal.notice.select-existing':
    'Vui lòng chọn một tài khoản hiện có',
  'account.link-modal.notice.failed': 'Không liên kết được tài khoản: {error}',

  'trade.details.entry': 'Vào lệnh',
  'trade.details.exit': 'Thoát lệnh',

  'trade.details.duration': 'Khoảng thời gian',

  'trade.details.thesis': 'Luận điểm giao dịch',

  'trade.details.entries-summary': '{count} lệnh vào',
  'trade.details.exits-summary': '{count} lệnh ra',
  'trade.details.take-profit-count': '{count} mục tiêu',

  'trade.metadata.account': 'Tài khoản:',

  'trade.metadata.setups': 'Setup',
  'trade.metadata.mistakes': 'Sai lầm',
  'trade.metadata.exit-reason': 'Lý do thoát lệnh',
  'trade.image.no-images': 'Không có hình ảnh cho giao dịch này',
  'trade.image.click-edit': 'Thêm hình ảnh',
  'trade.image.alt-prefix': 'Hình ảnh thương mại',
  'command.share-note-as-image': 'Chia sẻ ghi chú hiện tại dưới dạng hình ảnh',
  'trade.share.copied': 'Đã sao chép ảnh chụp giao dịch vào bộ nhớ tạm',
  'trade.share.failed': 'Không thể sao chép ảnh chụp giao dịch',
  'trade.share.not-ready':
    'Ghi chú giao dịch vẫn đang tải. Hãy thử lại sau giây lát.',
  'share.review.action': 'Chia sẻ thẻ đánh giá',
  'share.trade.modal-title': 'Chia sẻ giao dịch',
  'share.trade.mode-label': 'Định dạng chia sẻ',
  'share.trade.mode-note': 'Ghi chú giao dịch',
  'share.trade.mode-video-card': 'Thẻ video',
  'share.motion.preview-label': 'Xem trước thẻ video giao dịch',
  'share.motion.background': 'Nền',
  'share.motion.choose-file': 'Chọn ảnh, GIF hoặc video',
  'share.motion.remove-background': 'Xóa',
  'share.motion.error-unsupported':
    'Không đọc được tệp này. Hãy thử MP4, WebM, GIF, PNG hoặc JPEG.',
  'share.motion.return': 'Lợi nhuận',
  'share.motion.format': 'Định dạng thẻ',
  'share.motion.format-landscape': 'Ngang',
  'share.motion.format-square': 'Vuông',
  'share.motion.format-portrait': 'Dọc',
  'share.motion.verified': 'Đã xác minh',
  'share.motion.self-reported': 'Tự khai báo',
  'share.motion.imported': 'Nhập từ tệp',
  'share.motion.sim': 'Mô phỏng',
  'share.motion.prop-firm': 'Quỹ prop',
  'share.motion.live': 'Thực',
  'share.motion.length': 'Độ dài',
  'share.motion.length-auto': 'Theo nền',
  'share.motion.length-seconds': '{seconds} giây',
  'share.motion.dim': 'Làm tối nền',
  'share.motion.sound': 'Kèm âm thanh',
  'share.motion.sound-opus-hint':
    'Máy tính này lưu âm thanh dạng Opus, một số ứng dụng và iPhone không phát được. Hãy tắt âm thanh nếu đăng bài thất bại.',
  'share.motion.video-unavailable':
    'Thiết bị này không tạo được video. Bạn vẫn có thể sao chép thẻ dưới dạng ảnh.',
  'share.motion.copy-image': 'Sao chép ảnh',
  'share.motion.copied': 'Đã sao chép ảnh thẻ vào bộ nhớ tạm',
  'share.motion.copy-failed': 'Không thể sao chép ảnh thẻ',
  'share.motion.save-video': 'Lưu video',
  'share.motion.save-gif': 'Lưu GIF',
  'share.motion.gif-saved': 'Đã lưu GIF thành {filename}',
  'share.motion.gif-failed': 'Không thể tạo GIF',
  'share.motion.exporting': 'Đang tạo {percent}%. Nhấp để hủy',
  'share.motion.saved': 'Đã lưu video thành {filename}',
  'share.motion.export-failed': 'Không thể tạo video',
  'share.trade.position-return': 'Lợi nhuận vị thế % (trước chi phí)',
  'share.trade.account-return': 'Lợi nhuận tài khoản % (số dư hiện tại)',
  'share.trade.hide-dollar-hint':
    'Chọn R hoặc % để ẩn số tiền. Giá trị không có sẽ hiển thị dấu gạch ngang.',
  'share.review.modal-title': 'Chia sẻ đánh giá',
  'share.review.section.top': 'Đầu ghi chú',
  'share.review.select-all': 'Chọn tất cả',
  'share.review.clear': 'Xóa lựa chọn',
  'share.review.legend.widget': 'Tiện ích',
  'share.review.legend.heading': 'Tiêu đề và nội dung',
  'share.review.legend.media': 'Phương tiện',
  'share.review.legend.text': 'Văn bản',
  'share.review.copy': 'Sao chép ảnh',
  'settings.general.hide-dollar-amounts-in-shares':
    'Ẩn số tiền đô la trong hình ảnh chia sẻ',
  'settings.general.hide-dollar-amounts-in-shares-desc':
    'Khi bật bội số R, ảnh chụp giao dịch và thẻ đánh giá sẽ bỏ qua rủi ro, phí, hoa hồng và MAE/MFE tính bằng đô la.',
  'settings.general.verified-share-marks': 'Xác minh giao dịch được chia sẻ',
  'settings.general.verified-share-marks-desc':
    'Thêm mã QR vào hình ảnh của các giao dịch được đồng bộ từ sàn. Mã này mở một trang trên journalit.co để bất kỳ ai cũng có thể đối chiếu giao dịch với dữ liệu của sàn. Cần Journalit Pro.',
  'settings.general.public-alias': 'Bí danh công khai',
  'settings.general.public-alias-desc':
    'Tên @ trên giao dịch và mẫu bạn chia sẻ.',
  'settings.general.public-alias-hint': '3–30 ký tự: chữ cái, số, _ và .',
  'settings.general.public-alias-signed-out': 'Đăng nhập để đặt bí danh.',
  'settings.general.verified-links': 'Liên kết đã xác minh',
  'settings.general.verified-links-desc':
    'Liên kết từ hình ảnh bạn chia sẻ. Thu hồi một liên kết để rút nó.',
  'settings.general.verified-links-empty': 'Chưa có liên kết đã xác minh nào.',
  'settings.general.verified-links-error':
    'Không thể tải các liên kết đã xác minh của bạn.',
  'settings.general.verified-links-signed-out':
    'Đăng nhập để xem các liên kết đã xác minh của bạn.',
  'settings.general.verified-links-retry': 'Thử lại',
  'settings.general.verified-links-open': 'Mở',
  'settings.general.verified-links-revoke': 'Thu hồi',
  'settings.general.verified-links-confirm': 'Xác nhận',
  'settings.general.verified-links-revoked': 'Đã thu hồi',
  'settings.general.verified-links-more': 'Hiện cũ hơn',
  'settings.general.verified-links-amount-hidden': 'Đã ẩn số tiền',
  'settings.general.verified-links-revoke-failed':
    'Không thể thu hồi liên kết. Hãy thử lại.',
  'share.verified.qr': 'Mã QR để xác minh',
  'share.verified.qr-hint':
    'Mở một trang trên journalit.co hiển thị giao dịch này theo dữ liệu của sàn.',
  'share.verified.qr-hint-note':
    'Mở một trang trên journalit.co hiển thị giao dịch này theo dữ liệu của sàn. Các giá trị sàn không xác nhận được, như R, rủi ro, chi phí và tài khoản, sẽ bị lược bỏ.',
  'share.verified.qr-unavailable':
    'Journalit hiện chưa thể xác nhận các giá trị này nên hình ảnh không có mã QR.',
  'share.verified.show-alias': 'Hiện bí danh của tôi',
  'share.verified.alias-loading': 'Đang kiểm tra bí danh của bạn',
  'share.verified.alias-unavailable':
    'Không thể kiểm tra bí danh của bạn. Hãy thử lại khi có mạng.',
  'share.verified.alias-missing':
    'Thêm bí danh để hiện người chia sẻ. Email của bạn không bao giờ được hiển thị.',
  'share.verified.alias-shown': 'Hiển thị là {alias}',
  'share.verified.alias-set': 'Đặt bí danh',
  'share.verified.alias-change': 'Đổi bí danh',
  'share.verified.alias-save': 'Lưu bí danh',
  'share.verified.alias-error-length': 'Dùng từ 3 đến 30 ký tự.',
  'share.verified.alias-error-characters':
    'Dùng chữ cái, chữ số, dấu gạch dưới và dấu chấm. Dấu chấm không được ở đầu, ở cuối hoặc cạnh một dấu chấm khác.',
  'share.verified.alias-error-reserved':
    'Bí danh này đã được giữ chỗ. Hãy chọn bí danh không nhắc đến Journalit, xác minh hoặc nhân viên.',
  'share.verified.alias-error-taken':
    'Đã có người dùng bí danh này hoặc một bí danh quá giống.',
  'share.verified.alias-error-failed':
    'Không thể lưu bí danh của bạn. Hãy thử lại.',
  'share.verified.review.partial': 'Đã xác minh {verified}/{total}',
  'share.verified.review.firms.one': '{count} quỹ prop',
  'share.verified.review.firms.few': '{count} quỹ prop',
  'share.verified.review.firms.many': '{count} quỹ prop',
  'share.verified.review.firms.other': '{count} quỹ prop',
  'share.verified.review.accounts.one': '{count} tài khoản',
  'share.verified.review.accounts.few': '{count} tài khoản',
  'share.verified.review.accounts.many': '{count} tài khoản',
  'share.verified.review.accounts.other': '{count} tài khoản',
  'share.verified.review.trades.one': '{count} giao dịch',
  'share.verified.review.trades.few': '{count} giao dịch',
  'share.verified.review.trades.many': '{count} giao dịch',
  'share.verified.review.trades.other': '{count} giao dịch',
  'share.verified.review.account-unnamed': 'Tài khoản sàn',
  'share.verified.review.qr-hint':
    'Mở một trang trên journalit.co đếm các giao dịch đồng bộ từ sàn trong kỳ này theo dữ liệu của sàn. Ghi chú và widget của bài đánh giá không được xác minh.',
  'share.verified.review.qr-none':
    'Không có giao dịch đồng bộ từ sàn nào trong kỳ này, nên ảnh không có mã QR.',
  'share.verified.review.qr-not-started':
    'Kỳ này chưa bắt đầu, nên chưa có giao dịch nào để xác minh và ảnh không có mã QR.',
  'share.verified.review.qr-invalid-period':
    'Journalit không thể kiểm tra ngày của bản đánh giá này, nên ảnh không có mã QR.',
  'share.verified.review.qr-differs':
    'Dữ liệu sàn môi giới của giai đoạn này không khớp với các giao dịch trong vault này, nên ảnh không có mã QR.',
  'share.verified.review.qr-missing-trades':
    'Bản đánh giá này bỏ sót {trades} trong dữ liệu sàn môi giới của giai đoạn này, nên ảnh không có mã QR.',
  'share.verified.review.qr-extra-trades':
    'Dữ liệu sàn môi giới của giai đoạn này không có {trades} được tính trong bản đánh giá này, nên ảnh không có mã QR.',
  'settings.general.verified-links-review-day': 'Đánh giá ngày',
  'settings.general.verified-links-review-week': 'Đánh giá tuần',
  'settings.general.verified-links-review-month': 'Đánh giá tháng',
  'settings.general.verified-links-review-quarter': 'Đánh giá quý',
  'settings.general.verified-links-review-year': 'Đánh giá năm',
  'settings.general.verified-links-review-trades':
    'Đã xác minh {verified}/{total} giao dịch',
  'share.review.hide-dollar-amounts': 'Ẩn số tiền đô la',
  'share.review.hide-dollar-amounts-hint':
    'Bỏ qua rủi ro, phí và các giá trị đô la khác.',
  'share.review.hide-dollar-amounts-needs-r':
    'Bật bội số R trong cài đặt để chia sẻ mà không có số tiền đô la.',
  'share.review.copied': 'Đã sao chép thẻ chia sẻ vào bộ nhớ tạm',
  'share.review.failed': 'Không thể sao chép thẻ chia sẻ',

  'trade.review.reviewed': 'Đã đánh giá',
  'trade.review.reviewed-on': 'Đã đánh giá trên {date}',
  'trade.rating.label': 'Đánh giá',
  'trade.rating.hint':
    'Nhấp vào một ngôi sao để đánh giá, nhấp lại để chọn nửa sao và nhấp thêm lần nữa để xóa',

  'timeline.aria.session-navigation': 'Điều hướng giao dịch trong cùng ngày',
  'timeline.aria.previous-trade': 'Giao dịch trước: {trade}',
  'timeline.aria.next-trade': 'Giao dịch tiếp theo: {trade}',
  'timeline.aria.no-previous-trade':
    'Không có giao dịch trước trong ngày giao dịch này',
  'timeline.aria.no-next-trade':
    'Không có giao dịch tiếp theo trong ngày giao dịch này',

  'drc.missed-trades.label.reason': 'Lý do:',

  'missed-trade.reason-title': 'Tại sao tôi bỏ lỡ giao dịch này',

  'settings.general.docs': 'Tài liệu',
  'settings.general.discord': 'Discord',
  'settings.general.github': 'GitHub',

  'settings.general.currency': 'Tiền tệ',
  'settings.general.currency-desc':
    'Chọn loại tiền để hiển thị cho tất cả các giá trị tiền tệ trong toàn bộ plugin',
  'settings.general.path-change.title': 'Vị trí thư mục tạp chí đã thay đổi',
  'settings.general.path-change.new-trades-title':
    'Giao dịch mới sẽ được tạo ở vị trí thư mục mới của bạn',
  'settings.general.path-change.new-trades-desc':
    'Tất cả các tạp chí giao dịch trong tương lai sẽ sử dụng:',
  'settings.general.path-change.manual-title': 'Yêu cầu hành động thủ công:',
  'settings.general.path-change.manual-desc':
    'Bạn có các giao dịch hiện có trong thư mục hiện tại của mình. Để di chuyển chúng:',
  'settings.general.path-change.step.open-explorer':
    'Mở trình khám phá tệp của vault của bạn',
  'settings.general.path-change.step.find-folder-prefix': 'Tìm của bạn',
  'settings.general.path-change.step.find-folder-suffix': 'thư mục',
  'settings.general.path-change.step.drag-drop':
    'Kéo và thả nó vào vị trí mới của bạn khi thuận tiện',
  'settings.general.path-change.manual-note':
    'Điều này cung cấp cho bạn toàn quyền kiểm soát thời điểm và cách thức các tệp của bạn được di chuyển.',
  'settings.general.path-change.sync-title': 'Cập nhật bản đồ đồng bộ hóa:',
  'settings.general.path-change.sync-desc':
    'Plugin sẽ tự động cập nhật ánh xạ đồng bộ hóa giao dịch của bạn để phản ánh đường dẫn thư mục mới. Điều này đảm bảo các giao dịch được đồng bộ hóa của bạn vẫn được kết nối với hồ sơ phụ trợ của chúng.',
  'settings.general.path-change.button.cancel': 'Hủy bỏ',
  'settings.general.path-change.button.confirm': 'Tôi hiểu',
  'settings.general.display-name': 'Tên hiển thị',
  'settings.general.display-name-desc':
    'Tên tùy chọn để hiển thị trong thông báo chào mừng của chế độ xem Journalit (ví dụ: "Chào buổi sáng, Alex")',
  'settings.general.display-name-placeholder': 'Thêm tên hiển thị mới...',
  'settings.general.display-name-aria': 'Tên hiển thị cho tin nhắn chào mừng',
  'settings.general.display-name-save-failed': 'Không lưu được tên hiển thị.',
  'settings.general.privacy-mode': 'Chế độ riêng tư',
  'settings.general.privacy-mode-desc':
    'Che giấu các giá trị giao dịch, tài khoản, giá và hiệu suất nhạy cảm trong giao diện người dùng mà không thay đổi dữ liệu đã lưu.',
  'settings.general.appearance': 'Giao diện',
  'settings.general.accent-color': 'Màu nhấn',
  'settings.general.accent-color-desc':
    'Màu cho các nút, công tắc và phần tô sáng của Journalit. Màu nhấn Journalit chỉ được dùng khi Obsidian đang dùng màu nhấn mặc định; màu nhấn bạn chọn trong cài đặt Giao diện của Obsidian hoặc từ theme luôn được ưu tiên.',
  'settings.general.accent-color-journalit': 'Màu nhấn Journalit (mặc định)',
  'settings.general.accent-color-obsidian': 'Theo màu nhấn của Obsidian',
  'settings.general.home-auto-open': 'Trang chủ Xem tự động mở',
  'settings.general.home-auto-open-desc':
    'Chọn thời điểm tự động mở chế độ xem Trang chủ',
  'settings.general.home-auto-open-always': 'Luôn mở + lấy nét (mặc định)',
  'settings.general.home-auto-open-ifnone':
    'Chỉ khi không có tập tin hoạt động',
  'settings.general.home-auto-open-never': 'Không bao giờ (chỉ thủ công)',
  'settings.general.filter-recent': 'Lọc các mục gần đây vào tệp nhật ký',
  'settings.general.filter-recent-desc':
    'Chỉ hiển thị các tệp liên quan đến Journalit trong tiện ích Mục gần đây (các tệp trong thư mục .journalit). Ẩn tất cả các tệp vault khác khỏi danh sách các mục gần đây.',
  'settings.general.home-widget-opacity': 'Độ mờ của tiện ích',
  'settings.general.home-widget-opacity-desc':
    'Nền tiện ích có ảnh: 0% là trong suốt, 100% là đục hoàn toàn. Áp dụng cho giao diện hiện tại; giá trị của giao diện sáng và tối được lưu riêng.',
  'settings.general.home-widget-opacity-save-failed':
    'Không thể lưu độ mờ của tiện ích.',
  'settings.general.home-background': 'Ảnh nền Home',
  'settings.general.home-background-desc':
    'Dùng ảnh trong vault hoặc chọn ảnh từ máy tính để sao chép vào vault.',
  'settings.general.home-background-dashboard': 'Hiển thị nền trong Dashboard',
  'settings.general.home-background-dashboard-desc':
    'Sử dụng cùng ảnh nền trong chế độ Dashboard.',

  'settings.general.home-background-choose': 'Chọn ảnh',
  'settings.general.home-background-clear': 'Xóa',

  'settings.general.home-background-invalid-file':
    'Hãy chọn tệp ảnh được hỗ trợ.',
  'settings.general.home-background-saved': 'Đã lưu ảnh nền Home.',
  'settings.general.home-background-cleared': 'Đã xóa ảnh nền Home.',
  'settings.general.home-background-save-failed': 'Không thể lưu ảnh nền Home.',
  'settings.general.folder-section': 'Vị trí thư mục & đường dẫn hình ảnh',
  'settings.general.journal-folder': 'Vị trí thư mục nhật ký giao dịch',
  'settings.general.journal-folder-desc':
    'Chọn nơi lưu trữ nhật ký giao dịch trong kho tiền của bạn.',
  'settings.general.journal-folder-desc-2':
    'Để trống để sử dụng vị trí thư mục gốc mặc định.',
  'settings.general.journal-folder-placeholder': 'Chọn thư mục tùy chỉnh...',
  'settings.general.journal-folder-default':
    'Mặc định: Thư mục gốc (!Journalit)',
  'settings.general.update-image-paths': 'Cập nhật đường dẫn hình ảnh',
  'settings.general.update-image-paths-desc':
    'Cập nhật đường dẫn hình ảnh trong tất cả các giao dịch để khớp với vị trí thư mục hiện tại. Hãy sử dụng tính năng này sau khi di chuyển thủ công thư mục !Journalit của bạn.',
  'settings.general.update-image-paths-updating': 'Đang cập nhật...',
  'settings.general.update-image-paths-match':
    'Tất cả các đường dẫn hình ảnh đã khớp với vị trí thư mục hiện tại',
  'settings.general.folder-updated':
    'Đã cập nhật đường dẫn thư mục tạp chí. Giao dịch mới sẽ được tạo trong: {path}',
  'settings.general.folder-update-failed': 'Không thể cập nhật đường dẫn.',
  'settings.general.update-image-paths-success':
    'Đã cập nhật thành công đường dẫn hình ảnh trong giao dịch {count}',
  'settings.general.update-image-paths-no-update':
    'Không cần cập nhật đường dẫn hình ảnh',
  'settings.general.update-image-paths-errors':
    'Đã cập nhật các giao dịch {updated} có lỗi {failed}.',
  'settings.general.update-image-paths-failed':
    'Không cập nhật được đường dẫn hình ảnh.',
  'settings.general.auto-open-trades': 'Tự động mở các giao dịch đã tạo',
  'settings.general.auto-open-trades-desc':
    'Tự động mở ghi chú giao dịch trong tab mới sau khi chúng được tạo',
  'settings.general.trade-form': 'Biểu mẫu giao dịch',
  'settings.general.trade-form-desc':
    'Các trường xuất hiện trong biểu mẫu giao dịch và cách bạn nhập giao dịch: quy mô vị thế, MAE/MFE và thời gian giao dịch.',
  'settings.hub.value.on': 'Bật',
  'settings.hub.value.off': 'Tắt',
  'settings.hub.connections': 'Kết nối',
  'settings.hub.connections.desc':
    'Tài khoản Journalit, Trade Sync, Trade Import, Lịch kinh tế, MCP',
  'settings.hub.journal.desc':
    'Biểu mẫu giao dịch, đánh giá, Session Mode, mã và thẻ, trường tùy chỉnh',
  'settings.hub.calculations': 'Tính toán',
  'settings.hub.calculations.desc':
    'Ngày giao dịch, phân tích, rủi ro và quy tắc hòa vốn.',
  'settings.hub.calculations.value': 'Ngày kết thúc lúc {time}',
  'settings.hub.preferences': 'Tùy chọn',
  'settings.hub.preferences.desc':
    'Tiền tệ và ngày, giao diện, quyền riêng tư, thông báo',
  'settings.hub.files': 'Tệp và sao lưu',
  'settings.hub.custom-fields': 'Trường tùy chỉnh',
  'settings.hub.custom-fields.desc':
    'Thêm trường của riêng bạn vào giao dịch và đánh giá.',
  'settings.hub.symbols-and-tags': 'Mã và thẻ',
  'settings.hub.symbols.desc': 'Các mã bạn giao dịch, kèm loại tài sản.',
  'settings.hub.tags.desc': 'Nhãn bạn có thể thêm vào giao dịch.',
  'settings.hub.mistakes.desc': 'Lỗi bạn có thể ghi lại trên giao dịch.',
  'settings.hub.events.desc': 'Sự kiện bạn có thể ghi lại trên giao dịch.',
  'settings.hub.checklists': 'Danh sách kiểm tra',
  'settings.hub.create-on-open': 'Tạo khi mở một kỳ trống',
  'settings.hub.period.day': 'Ngày',
  'settings.hub.trading-day': 'Ngày giao dịch',
  'settings.hub.analytics': 'Phân tích',
  'settings.hub.risk': 'Rủi ro',
  'settings.hub.break-even': 'Hòa vốn',
  'settings.hub.currency-and-dates': 'Tiền tệ và ngày',
  'settings.hub.currency-and-dates.desc':
    'Tiền tệ, bội số R, đơn vị MAE/MFE và định dạng ngày giờ.',
  'settings.hub.numbers': 'Số',
  'settings.hub.dates-and-times': 'Ngày và giờ',
  'settings.hub.appearance': 'Giao diện và điều hướng',
  'settings.hub.appearance.desc':
    'Màu nhấn, Trang chủ, thanh bên và cách mở liên kết và giao dịch mới.',
  'settings.hub.privacy': 'Quyền riêng tư',
  'settings.hub.privacy.desc':
    'Ẩn các giá trị nhạy cảm trên màn hình và trong ảnh chia sẻ.',
  'settings.hub.notifications': 'Thông báo',
  'settings.hub.notifications.desc': 'Những thông báo cập nhật bạn thấy.',
  'settings.hub.home': 'Trang chủ',
  'settings.hub.sidebars': 'Thanh bên',
  'settings.hub.opening-links': 'Mở liên kết',
  'settings.hub.updates': 'Cập nhật',
  'settings.general.date-format': 'Định dạng ngày',
  'settings.general.date-format-desc':
    'Định dạng hiển thị ngày trong toàn bộ plugin',
  'settings.general.use-24-hour-time': 'Sử dụng định dạng thời gian 24 giờ',
  'settings.general.use-24-hour-time-desc':
    'Hiển thị thời gian ở định dạng 24 giờ (14:30) thay vì định dạng 12 giờ AM/PM (2:30 PM)',
  'settings.general.show-seconds-desc':
    'Hiển thị giây khi nhập thời gian vào và thoát lệnh.',
  'settings.general.skip-weekends': 'Loại trừ cuối tuần',
  'settings.general.skip-weekends-desc':
    'Khi bật, Journalit xem cuối tuần là ngày không giao dịch trong toàn bộ plugin. Tắt tùy chọn này nếu bạn giao dịch hoặc đánh giá hoạt động vào thứ Bảy và Chủ nhật.',
  'settings.general.week-start': 'Ngày bắt đầu tuần',
  'settings.general.week-start-desc':
    'Chọn ngày mà tuần giao dịch của bạn bắt đầu. Ảnh hưởng đến việc đánh giá và báo cáo hàng tuần.',
  'settings.general.analytics-date-basis': 'Cơ sở ngày phân tích',
  'settings.general.analytics-date-basis-desc':
    'Tốt nhất cho nhà giao dịch swing. Sử dụng ngày vào hoặc ngày thoát cuối cùng để phân tích. Chế độ ngày thoát chỉ tính các giao dịch đã đóng và yêu cầu ngày thoát đối với các giao dịch PnL trực tiếp.',
  'settings.general.analytics-date-basis-entry': 'Ngày vào lệnh',
  'settings.general.analytics-date-basis-exit': 'Ngày thoát',
  'settings.general.dollar-value-input-desc':
    'Khi được bật, hãy nhập quy mô vị thế dưới dạng số tiền đô la (ví dụ: 10.000 USD) thay vì số lượng (cổ phiếu/lô/hợp đồng). Số lượng sẽ được tính toán tự động từ giá. Hoạt động tốt nhất cho cổ phiếu; tương lai/ngoại hối có hệ số nhân hợp đồng không được tính đến.',
  'settings.general.dollar-value': 'Giá trị đô la',
  'settings.general.mae-mfe-input-mode-price': 'Mức giá',
  'settings.general.mae-mfe-input-mode-dollar': 'Giá trị đô la',
  'settings.general.mae-mfe-display-unit': 'Đơn vị hiển thị MAE/MFE',
  'settings.general.mae-mfe-display-unit-desc':
    'Hiển thị MAE/MFE theo tiền tệ hoặc tick hợp đồng tương lai trong phân tích và các chế độ xem giao dịch. Chế độ tick tự động tính lại các giao dịch tương lai hiện có đủ dữ liệu mà không thay đổi dữ liệu đã lưu.',
  'settings.general.mae-mfe-display-dollar': 'Tiền tệ',
  'settings.general.mae-mfe-display-ticks': 'Tick',
  'common.ticks': 'tick',
  'dashboard.mae-mfe-ticks.partial-coverage':
    'Chỉ {eligible} trong số {total} giao dịch có dữ liệu tick hợp đồng tương lai. Chỉ số này loại trừ các giao dịch không đủ điều kiện.',
  'settings.general.cutoff-time': 'Thời gian chốt ngày giao dịch',
  'settings.general.cutoff-time-desc':
    'Thời gian xác định sự kết thúc của một ngày giao dịch. Các giao dịch sau thời gian này sẽ được nhóm vào ngày hôm sau. (định dạng 24 giờ, ví dụ: 23:30 cho 11:30 tối)',
  'settings.general.break-even-threshold-mode': 'Loại ngưỡng hòa vốn',
  'settings.general.break-even-threshold-mode-desc':
    'Các giao dịch đóng từ nay sẽ giữ lại khoảng này. Các giao dịch đã đóng mà chưa lưu khoảng vẫn dùng các cài đặt này.',
  'settings.general.break-even-mode-fixed': 'Phạm vi số lượng cố định',
  'settings.general.break-even-mode-percent': 'Tỷ lệ số dư tài khoản vãng lai',
  'settings.general.break-even-percent': 'Tỷ lệ hòa vốn',
  'settings.general.break-even-percent-desc':
    'Ngưỡng đối xứng quanh mức 0 (±X% số dư tài khoản hiện tại). Các giao dịch không có số dư tài khoản có thể giải quyết được sẽ bị loại khỏi thống kê thắng/thua.',
  'settings.general.break-even-range': 'Phạm vi hòa vốn',
  'settings.general.break-even-range-desc':
    'Xác định phạm vi P&L để coi các giao dịch là hòa vốn. Ví dụ: cài đặt Tối thiểu: -20 và Tối đa: 20 sẽ coi các giao dịch trong khoảng -$20 đến +$20 là hòa vốn. Đặt cả hai thành 0 để chỉ coi chính xác 0,00 USD là mức hòa vốn. Mức tối thiểu phải nhỏ hơn hoặc bằng mức tối đa.',
  'settings.general.break-even-min-aria': 'Khoảng hòa vốn tối thiểu',
  'settings.general.break-even-max-aria': 'Khoảng hòa vốn tối đa',
  'settings.general.default-risk': 'Số tiền rủi ro mặc định',
  'settings.general.default-risk-desc':
    'Số tiền cố định theo đồng tiền của tài khoản.',
  'settings.general.default-risk-percent-desc':
    'Phần trăm số dư tài khoản. Nếu có nhiều tài khoản, hãy chọn một số dư trong giao dịch.',
  'settings.general.default-risk-percent': 'Rủi ro mặc định (phần trăm)',
  'settings.general.default-risk-rule': 'Quy tắc rủi ro mặc định',
  'settings.general.default-risk-rule-desc':
    'Áp dụng cho giao dịch mới. Số tiền rủi ro được cố định khi lưu.',
  'settings.general.default-risk-fixed': 'Số tiền cố định',
  'settings.general.default-risk-percent-option': 'Phần trăm số dư',
  'settings.general.default-risk-account-preview': 'Xem trước theo tài khoản',
  'settings.general.default-risk-account-preview-desc':
    'Tài khoản được chọn để xem trước sẽ không được lưu.',
  'settings.general.default-risk-choose-account': 'Chọn tài khoản',
  'settings.general.display-r-multiples': 'Hiển thị bội số R',
  'settings.general.display-r-multiples-desc':
    'Hiển thị nhiều giá trị R (tỷ lệ rủi ro trên phần thưởng) thay vì số tiền tệ trong toàn bộ plugin',
  'settings.general.hide-dollar-amounts-in-r-mode': 'Ẩn số tiền ở chế độ R',
  'settings.general.hide-dollar-amounts-in-r-mode-desc':
    'Khi kết quả hiển thị dưới dạng bội số R, biểu mẫu giao dịch chỉ hiển thị kết quả, MAE và MFE bằng R. Giao dịch vẫn được lưu bằng đơn vị tiền tệ của bạn; số tiền rủi ro và phí vẫn hiển thị tiền tệ.',
  'settings.general.include-copy-accounts-analytics':
    'Bao gồm các tài khoản sao chép trong phân tích tất cả tài khoản',
  'settings.general.include-copy-accounts-analytics-desc':
    'Khi được bật, phân tích giao dịch trên tất cả tài khoản sẽ bao gồm kết quả của tài khoản sao chép phái sinh và tính chúng là giao dịch cấp tài khoản.',
  'settings.general.include-unrealized-pnl':
    'Bao gồm lãi/lỗ chưa thực hiện trong phân tích',
  'settings.general.include-unrealized-pnl-desc':
    'Khi bật, tổng lãi/lỗ ròng bao gồm lãi/lỗ chưa thực hiện của các vị thế đang mở có ảnh chụp giá, hiển thị tách biệt với kết quả đã thực hiện. Các thống kê như tỷ lệ thắng và chuỗi vẫn chỉ tính phần đã thực hiện.',
  'settings.general.notification-settings': 'Cài đặt thông báo',
  'settings.general.sync-notifications': 'Đồng bộ hóa thông báo',
  'settings.general.sync-notifications-desc':
    'Hiển thị thông báo khi thao tác đồng bộ hóa hoàn tất',
  'settings.general.sync-notifications-aria': 'Bật thông báo đồng bộ hóa',
  'settings.general.sync-notifications-toggled':
    'Đồng bộ hóa thông báo {status}',
  'settings.general.new-trade-notifications': 'Thông báo giao dịch mới',
  'settings.general.new-trade-notifications-desc':
    'Hiển thị thông báo khi phát hiện tệp giao dịch mới',
  'settings.general.new-trade-notifications-aria':
    'Bật thông báo giao dịch mới',
  'settings.general.new-trade-notifications-toggled':
    'Thông báo giao dịch mới {status}',
  'settings.general.update-notifications': 'Hiển thị thông báo cập nhật',
  'settings.general.update-notifications-desc':
    'Hiển thị lời nhắc cập nhật và các điểm nổi bật sau khi cập nhật.',
  'settings.general.backup-restore-section': 'Sao lưu, khôi phục & đặt lại',
  'settings.general.export-settings': 'Xuất cài đặt',
  'settings.general.export-settings-desc':
    'Tải xuống tất cả cài đặt plugin dưới dạng tệp JSON để sao lưu hoặc chuyển sang kho khác',
  'settings.general.export-settings-exporting': 'Đang xuất...',
  'settings.general.import-settings': 'Nhập cài đặt',
  'settings.general.import-settings-desc':
    'Khôi phục cài đặt từ tệp JSON đã xuất trước đó. Cài đặt sẽ được hợp nhất với các giá trị hiện tại.',
  'settings.general.import-settings-importing': 'Đang nhập khẩu...',
  'settings.general.reset-to-defaults': 'Đặt lại về mặc định',
  'settings.general.reset-to-defaults-desc':
    'Đặt lại tất cả cài đặt plugin về giá trị mặc định của chúng. Một bản sao lưu sẽ được tạo tự động.',
  'settings.general.reset-to-defaults-warning':
    'Cảnh báo: Thao tác này sẽ xóa tất cả các tùy chọn tùy chỉnh, cài đặt tài khoản và bố cục.',
  'settings.general.reset-to-defaults-resetting': 'Đang đặt lại...',
  'settings.general.enabled': 'đã bật',
  'settings.general.disabled': 'đã tắt',
  'settings.customization.trade-form-layout.button': 'Tuỳ chỉnh bố cục',
  'settings.customization.tickers-symbols': 'Mã/Biểu tượng',
  'settings.customization.symbol-mappings': 'Ánh xạ mã giao dịch',

  'settings.customization.setups': 'Setup',
  'settings.customization.mistakes': 'Sai lầm',
  'settings.customization.tags': 'Thẻ',
  'settings.customization.events': 'Sự kiện',

  'settings.customization.options.confirm.update-notes':
    'OK (Cập nhật ghi chú)',
  'settings.customization.options.confirm.save-name': 'Chỉ lưu tên',
  'settings.customization.options.confirm.cancel': 'Hủy hành động',
  'settings.customization.options.type.tickers': 'Mã chứng khoán',
  'settings.customization.options.type.accounts': 'Tài khoản',
  'settings.customization.options.type.account-types': 'Loại tài khoản',
  'settings.customization.options.type.mistakes': 'Sai lầm',
  'settings.customization.options.type.tags': 'Thẻ',
  'settings.customization.options.type.events': 'Sự kiện',
  'settings.customization.options.asset-type.cfd': 'CFD',
  'settings.customization.options.notice.empty-name':
    'Tên tùy chọn không được để trống',
  'settings.customization.options.notice.invalid-ticker':
    'Định dạng mã giao dịch không hợp lệ. Chỉ cho phép chữ cái, số và dấu chấm.',
  'settings.customization.options.notice.added':
    'Đã thêm tùy chọn "{newValue}" vào {type}',
  'settings.customization.options.notice.duplicate':
    'Tùy chọn trùng lặp: {newValue} đã tồn tại',
  'settings.customization.options.notice.asset-type-required':
    'Loại tài sản là bắt buộc đối với các công cụ',
  'settings.customization.options.notice.updated-with-notes':
    'Tùy chọn được cập nhật từ "{oldValue}" thành "{newValue}" và ghi chú {count} được cập nhật',
  'settings.customization.options.notice.updated':
    'Tùy chọn được cập nhật từ "{oldValue}" thành "{newValue}"',
  'settings.customization.options.confirm.rename-message':
    'Bạn có muốn cập nhật tất cả các ghi chú hiện có sử dụng "{oldValue}" để sử dụng "{newValue}" thay thế không?\n\nThao tác này sẽ tìm kiếm trong tất cả các ghi chú và cập nhật giá trị tùy chọn ở bất kỳ nơi nào nó được tìm thấy.',
  'settings.customization.options.notice.cannot-delete-archived':
    'Không thể xóa loại tài khoản "Đã lưu trữ" - nó được dành riêng để lưu trữ tài khoản',
  'settings.customization.options.confirm.remove-message':
    'Bạn có chắc chắn muốn xóa "{option}" không? Điều này không thể hoàn tác được.',
  'settings.customization.options.notice.removed': 'Đã xóa tùy chọn "{option}"',
  'settings.customization.options.notice.remove-failed':
    'Loại bỏ tùy chọn không thành công',
  'settings.customization.options.confirm.reset-message':
    'Bạn có chắc chắn muốn đặt lại tất cả {type} về các tùy chọn mặc định không? Điều này không thể hoàn tác được.',
  'settings.customization.options.notice.reset-success':
    'Đặt lại {type} về các tùy chọn mặc định',
  'settings.customization.options.notice.no-options-to-reset':
    'Các tùy chọn {type} mặc định đã được sử dụng',
  'settings.customization.options.notice.mapping-symbols-required':
    'Cả hai biểu tượng đều được yêu cầu',
  'settings.customization.options.notice.mapping-added':
    'Đã thêm ánh xạ: {imported} → {base}',
  'settings.customization.options.notice.mapping-add-failed':
    'Không thêm được bản đồ',
  'settings.customization.options.notice.mapping-deleted':
    'Đã xóa bản đồ: {symbol}',
  'settings.customization.options.notice.mapping-delete-failed':
    'Không thể xóa bản đồ',
  'settings.customization.options.empty-state':
    'Chưa có {type} tùy chỉnh nào được thêm vào.',
  'settings.customization.options.label.save-changes': 'Lưu thay đổi',
  'settings.customization.options.label.cancel-editing': 'Hủy chỉnh sửa',
  'settings.customization.options.label.edit-option': 'Chỉnh sửa {option}',
  'settings.customization.options.label.remove-option': 'Xóa {option}',
  'settings.customization.options.field.pip-size': 'Kích thước Pip',
  'settings.customization.options.field.priority': 'Sự ưu tiên:',
  'settings.customization.options.field.default-event-notes':
    'Ghi chú sự kiện mặc định:',
  'settings.customization.options.placeholder.default-event-notes':
    'Ghi chú để tự động điền khi sự kiện này được chọn',
  'settings.customization.options.aria.confirm-add': 'Xác nhận thêm {type}',
  'settings.customization.options.label.locked': 'Đã khóa',
  'settings.customization.options.reset.name': 'Đặt lại về mặc định',
  'settings.customization.options.reset.desc':
    'Thay danh sách này bằng danh sách mặc định. Các giao dịch vẫn giữ giá trị đã có.',
  'settings.customization.options.placeholder.new-name': 'Tên {type} mới',
  'settings.customization.options.placeholder.dollar-per-point': '$/điểm',
  'settings.customization.options.placeholder.tick-size': 'Bước giá',
  'settings.customization.options.placeholder.tick-value': 'Giá trị tick',
  'settings.customization.options.placeholder.lot-size': 'Kích thước lô',
  'settings.customization.options.placeholder.pip-value': 'Giá trị pip',
  'settings.customization.options.placeholder.pip-size': 'Kích thước pip',
  'settings.customization.options.field.optional': '(không bắt buộc)',
  'settings.customization.options.mapping.description':
    'Ánh xạ các ký hiệu dành riêng cho hợp đồng (ví dụ: NQZ5) thành các ký hiệu cơ sở (ví dụ: NQ) để tra cứu thông số kỹ thuật tự động',
  'settings.customization.options.mapping.auto-detected': 'Tự động phát hiện',
  'settings.customization.options.mapping.manual': 'Thủ công',
  'settings.customization.options.mapping.created-at': 'Đã tạo {date}',
  'settings.customization.options.mapping.no-mappings':
    'Chưa có ánh xạ biểu tượng nào. Ánh xạ được tạo tự động trong quá trình nhập CSV khi phát hiện ký hiệu hợp đồng.',
  'settings.customization.options.mapping.placeholder-imported':
    'Ký hiệu đã nhập (ví dụ: NQZ5)',
  'settings.customization.options.mapping.placeholder-base':
    'Ký hiệu cơ sở (ví dụ: NQ)',
  'settings.customization.options.mapping.button-add': 'Thêm ánh xạ',
  'settings.customization.options.placeholder.add-new': 'Thêm {type} mới',
  'settings.customization.options.aria.delete-mapping': 'Xóa ánh xạ',
  'settings.customization.options.instrument.specs-futures':
    '${dollar}/pt, bước giá {tick}, giá trị tick ${value}',
  'settings.customization.options.instrument.specs-forex':
    'Lô {lot}, giá trị pip ${pip}, kích thước pip {size}',
  'settings.customization.options.instrument.built-in': '(tích hợp sẵn)',
  'settings.customization.options.instrument.mapped-to':
    'Ánh xạ tới {base} (sử dụng thông số kỹ thuật của {base})',
  'settings.customization.options.instrument.no-specs':
    '(Không có thông số kỹ thuật được đặt)',
  'settings.customization.options.commission.costs': 'Chi phí',
  'settings.customization.options.commission.add-rule':
    '+ Thêm quy tắc chi phí',
  'settings.customization.options.commission.applies-to': 'Áp dụng cho',
  'settings.customization.options.commission.method': 'Phương pháp',
  'settings.customization.options.commission.entry': 'Vào lệnh',
  'settings.customization.options.commission.exit': 'Thoát lệnh',
  'settings.customization.options.commission.round-trip': 'Hai chiều',
  'settings.customization.options.commission.all-accounts': 'Tất cả tài khoản',
  'settings.customization.options.commission.per-side': 'Mỗi bên',
  'settings.customization.options.commission.remove-rule':
    'Xóa quy tắc chi phí',

  'button.remove': 'Xóa',

  'button.move-up': 'Di chuyển lên',
  'button.move-down': 'Di chuyển xuống',

  'settings.customization.trade-fields': 'Trường giao dịch tùy chỉnh',
  'settings.customization.custom-fields.description':
    'Thêm trường của riêng bạn vào mọi lệnh, như phiên, khung thời gian hay chất lượng setup. Chúng xuất hiện ở tab Nâng cao của biểu mẫu, được lưu vào frontmatter của ghi chú và có thể trở thành cột sắp xếp và lọc được trong nhật ký giao dịch.',
  'settings.customization.custom-fields.title': 'Trường tùy chỉnh ({count})',
  'settings.customization.custom-fields.manage-desc':
    'Quản lý các trường biểu mẫu giao dịch tùy chỉnh của bạn',
  'settings.customization.custom-fields.type-dropdown': 'Thả xuống',
  'settings.customization.custom-fields.type-multiselect': 'Chọn nhiều lần',
  'settings.customization.custom-fields.type-suffix': 'trường',
  'settings.customization.custom-fields.option-count.one': 'Tùy chọn {count}',
  'settings.customization.custom-fields.option-count.few': 'Tùy chọn {count}',
  'settings.customization.custom-fields.option-count.many': 'Tùy chọn {count}',
  'settings.customization.custom-fields.option-count.other': 'Tùy chọn {count}',
  'settings.customization.custom-fields.no-fields':
    'Chưa có trường tùy chỉnh nào được xác định',
  'settings.customization.custom-fields.no-fields-desc':
    'Hãy bắt đầu với một trường mà bạn thực sự sẽ xem lại sau, như phiên bạn đã giao dịch hoặc mức độ setup khớp với kế hoạch của bạn.',
  'settings.customization.custom-fields.add-new': 'Thêm trường mới',

  'settings.customization.custom-fields.edit-field-with-name':
    'Chỉnh sửa “{fieldLabel}”',
  'settings.customization.custom-fields.configure-desc':
    'Định cấu hình cài đặt trường tùy chỉnh của bạn bên dưới',
  'settings.customization.custom-fields.actions': 'hành động',
  'settings.customization.custom-fields.actions-desc':
    'Quản lý các trường tùy chỉnh của bạn',
  'settings.customization.custom-fields.add-button': 'Thêm trường tùy chỉnh',
  'settings.customization.custom-fields.delete-all-button':
    'Xóa tất cả các trường',
  'settings.customization.custom-fields.editor.title': 'Cấu hình trường',
  'settings.customization.custom-fields.editor.label': 'Nhãn trường',
  'settings.customization.custom-fields.editor.label-desc':
    'Tên hiển thị cho trường này',
  'settings.customization.custom-fields.editor.label-placeholder':
    'Nhập nhãn trường',
  'settings.customization.custom-fields.editor.key': 'Khóa Frontmatter',
  'settings.customization.custom-fields.editor.key-desc':
    'Chìa khóa này sẽ xuất hiện trong tệp giao dịch của bạn:',
  'settings.customization.custom-fields.editor.key-placeholder': 'tên trường',
  'settings.customization.custom-fields.editor.key-reserved':
    '⚠️ Tên trường dành riêng',
  'settings.customization.custom-fields.editor.type': 'Loại trường',
  'settings.customization.custom-fields.editor.type-desc':
    'Loại trường đầu vào',
  'settings.customization.custom-fields.editor.placeholder': 'Văn bản giữ chỗ',
  'settings.customization.custom-fields.editor.placeholder-desc':
    'Văn bản giữ chỗ tùy chọn được hiển thị trong trường trống',
  'settings.customization.custom-fields.editor.placeholder-input':
    'Nhập văn bản giữ chỗ',
  'settings.customization.custom-fields.editor.trade-log': 'Nhật ký giao dịch',
  'settings.customization.custom-fields.editor.trade-log-desc':
    'Kiểm soát cách trường này xuất hiện khi được thêm dưới dạng cột Nhật ký giao dịch',
  'settings.customization.custom-fields.editor.column-label':
    'Nhãn cột nhật ký giao dịch',
  'settings.customization.custom-fields.editor.column-label-desc':
    'Nhãn ngắn hơn tùy chọn chỉ được sử dụng trong tiêu đề Nhật ký giao dịch',
  'settings.customization.custom-fields.editor.column-label-placeholder':
    'Sử dụng nhãn trường theo mặc định',
  'settings.customization.custom-fields.editor.display-as-currency':
    'Hiển thị dưới dạng tiền tệ',
  'settings.customization.custom-fields.editor.display-as-currency-desc':
    'Định dạng trường số này dưới dạng giá trị tiền tệ chỉ trong Nhật ký giao dịch',
  'settings.customization.custom-fields.editor.dropdown-sort':
    'Chế độ sắp xếp thả xuống',
  'settings.customization.custom-fields.editor.dropdown-sort-desc':
    'Bị tắt theo mặc định. Chỉ bật sắp xếp khi danh sách thả xuống này có thứ tự có ý nghĩa.',
  'settings.customization.custom-fields.editor.dropdown-sort.disabled':
    'Tàn tật',
  'settings.customization.custom-fields.editor.dropdown-sort.alphabetical':
    'theo bảng chữ cái',
  'settings.customization.custom-fields.editor.dropdown-sort.numeric': 'Số',
  'settings.customization.custom-fields.editor.dropdown-sort.option-order':
    'Thứ tự tùy chọn được cấu hình',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display':
    'Màn hình thu gọn',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display-desc':
    'Chọn cách hiển thị các giá trị nhiều lựa chọn khi tắt chế độ mở rộng Trade Log',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.count':
    'Huy hiệu đếm',
  'settings.customization.custom-fields.editor.multiselect-collapsed-display.values':
    'Danh sách giá trị',
  'settings.customization.custom-fields.editor.validation': 'Xác thực',
  'settings.customization.custom-fields.editor.validation-desc':
    'Quy tắc xác thực trường',
  'settings.customization.custom-fields.editor.validation.required':
    'Trường bắt buộc',
  'settings.customization.custom-fields.editor.validation.required-desc':
    'Đặt trường này là bắt buộc',
  'settings.customization.custom-fields.editor.validation.min-length':
    'Độ dài tối thiểu',
  'settings.customization.custom-fields.editor.validation.min-length-desc':
    'Số lượng ký tự tối thiểu',
  'settings.customization.custom-fields.editor.validation.no-min':
    'Không có mức tối thiểu',
  'settings.customization.custom-fields.editor.validation.max-length':
    'Chiều dài tối đa',
  'settings.customization.custom-fields.editor.validation.max-length-desc':
    'Số ký tự tối đa',
  'settings.customization.custom-fields.editor.validation.no-max':
    'Không có mức tối đa',
  'settings.customization.custom-fields.editor.validation.min-value':
    'Giá trị tối thiểu',
  'settings.customization.custom-fields.editor.validation.min-value-desc':
    'Số lượng tối thiểu cho phép',
  'settings.customization.custom-fields.editor.validation.max-value':
    'Giá trị tối đa',
  'settings.customization.custom-fields.editor.validation.max-value-desc':
    'Số lượng tối đa cho phép',
  'settings.customization.custom-fields.editor.options': 'Tùy chọn',
  'settings.customization.custom-fields.editor.options-desc':
    'Các lựa chọn có sẵn cho trường này',
  'settings.customization.custom-fields.editor.add-option': 'Thêm tùy chọn mới',
  'settings.customization.custom-fields.editor.add-option-desc':
    'Nhập lựa chọn mới',
  'settings.customization.custom-fields.editor.add-option-placeholder':
    'Nhập tùy chọn mới',
  'settings.customization.custom-fields.editor.allow-create':
    'Cho phép tạo tùy chọn mới',
  'settings.customization.custom-fields.editor.allow-create-desc':
    'Người dùng có thể tạo các tùy chọn mới khi sử dụng trường này trong các hình thức giao dịch',
  'settings.customization.custom-fields.editor.save': 'Lưu trường',
  'settings.customization.custom-fields.editor.delete': 'Xóa trường',
  'settings.customization.custom-fields.type.text': 'Chữ',
  'settings.customization.custom-fields.type.number': 'Con số',
  'settings.customization.custom-fields.type.date': 'Ngày',
  'settings.customization.custom-fields.type.datetime': 'Ngày & Giờ',
  'settings.customization.custom-fields.type.time': 'Thời gian',
  'settings.customization.custom-fields.error.cannot-save':
    'Không thể lưu trường: {error}',
  'settings.customization.custom-fields.error.duplicate-key':
    'Một trường có khóa frontmatter này đã tồn tại',
  'settings.customization.custom-fields.error.save-failed':
    'Không lưu được trường.',
  'settings.customization.custom-fields.notice.import-summary':
    'Đã nhập các trường hợp lệ {validCount} trong tổng số {totalCount}',
  'settings.customization.custom-fields.delete.confirm-message':
    'Bạn có chắc chắn muốn xóa trường tùy chỉnh "{fieldLabel}" không?',
  'settings.customization.custom-fields.delete.cannot-undo':
    'Không thể hoàn tác hành động này.',
  'settings.customization.custom-fields.convert.action':
    'Chuyển {fieldLabel} thành Đánh giá',
  'settings.customization.custom-fields.convert.title':
    'Chuyển {fieldLabel} thành Đánh giá',
  'settings.customization.custom-fields.convert.editor-name':
    'Đánh giá tích hợp',
  'settings.customization.custom-fields.convert.editor-desc':
    'Journalit có đánh giá sao cho mọi giao dịch. Chuyển giá trị {fieldLabel} của từng giao dịch vào đó.',
  'settings.customization.custom-fields.convert.intro':
    'Giá trị {fieldLabel} của mỗi giao dịch sẽ trở thành đánh giá sao của nó. Các giá trị {fieldLabel} được giữ lại cho đến khi bạn xóa trường.',
  'settings.customization.custom-fields.convert.empty':
    'Không có giao dịch nào có giá trị {fieldLabel}.',
  'settings.customization.custom-fields.convert.scale-label':
    'Thang đo {fieldLabel}',
  'settings.customization.custom-fields.convert.scale-out-of': 'Trên {max}',
  'settings.customization.custom-fields.convert.scale-custom': 'Tùy chỉnh',
  'settings.customization.custom-fields.convert.scale-custom-max':
    'Giá trị cao nhất',
  'settings.customization.custom-fields.convert.table':
    'Các giá trị {fieldLabel} và đánh giá tương ứng',
  'settings.customization.custom-fields.convert.col-trades': 'Giao dịch',
  'settings.customization.custom-fields.convert.value-rating':
    'Đánh giá cho {value}',
  'settings.customization.custom-fields.convert.skip': 'Không chuyển',
  'settings.customization.custom-fields.convert.unreadable.one':
    '{count} giao dịch có giá trị không thể đọc thành đánh giá và sẽ không được chuyển.',
  'settings.customization.custom-fields.convert.unreadable.other':
    '{count} giao dịch có giá trị không thể đọc thành đánh giá và sẽ không được chuyển.',
  'settings.customization.custom-fields.convert.conflict.one':
    '{count} giao dịch đã có đánh giá khác',
  'settings.customization.custom-fields.convert.conflict.other':
    '{count} giao dịch đã có đánh giá khác',
  'settings.customization.custom-fields.convert.conflict-keep':
    'Giữ đánh giá hiện có',
  'settings.customization.custom-fields.convert.conflict-overwrite':
    'Dùng {fieldLabel}',
  'settings.customization.custom-fields.convert.summary-rate.one':
    'Đánh giá {count} giao dịch',
  'settings.customization.custom-fields.convert.summary-rate.other':
    'Đánh giá {count} giao dịch',
  'settings.customization.custom-fields.convert.summary-done.one':
    '{count} đã chuyển',
  'settings.customization.custom-fields.convert.summary-done.other':
    '{count} đã chuyển',
  'settings.customization.custom-fields.convert.summary-skip.one':
    '{count} không chuyển',
  'settings.customization.custom-fields.convert.summary-skip.other':
    '{count} không chuyển',
  'settings.customization.custom-fields.convert.submit.one':
    'Đánh giá {count} giao dịch',
  'settings.customization.custom-fields.convert.submit.other':
    'Đánh giá {count} giao dịch',
  'settings.customization.custom-fields.convert.continue': 'Tiếp tục',
  'settings.customization.custom-fields.convert.progress':
    'Đang đánh giá giao dịch: {done} / {total}',
  'settings.customization.custom-fields.convert.done.one':
    'Đã đánh giá {count} giao dịch.',
  'settings.customization.custom-fields.convert.done.other':
    'Đã đánh giá {count} giao dịch.',
  'settings.customization.custom-fields.convert.changed.one':
    '{count} giao dịch đã thay đổi sau khi bạn mở hộp thoại này nên không bị sửa. Mở lại để bao gồm nó.',
  'settings.customization.custom-fields.convert.changed.other':
    '{count} giao dịch đã thay đổi sau khi bạn mở hộp thoại này nên không bị sửa. Mở lại để bao gồm chúng.',
  'settings.customization.custom-fields.convert.failed.one':
    'Không thể cập nhật {count} giao dịch:',
  'settings.customization.custom-fields.convert.failed.other':
    'Không thể cập nhật {count} giao dịch:',
  'settings.customization.custom-fields.convert.remove-title':
    'Xóa {fieldLabel}?',
  'settings.customization.custom-fields.convert.remove-desc.one':
    'Xóa {fieldLabel} khỏi {count} giao dịch có đánh giá đã chứa giá trị đó, rồi xóa trường.',
  'settings.customization.custom-fields.convert.remove-desc.other':
    'Xóa {fieldLabel} khỏi {count} giao dịch có đánh giá đã chứa giá trị đó, rồi xóa trường.',
  'settings.customization.custom-fields.convert.remove-keeps.one':
    '{count} giao dịch giữ giá trị {fieldLabel} vì chưa được chuyển.',
  'settings.customization.custom-fields.convert.remove-keeps.other':
    '{count} giao dịch giữ giá trị {fieldLabel} vì chưa được chuyển.',
  'settings.customization.custom-fields.convert.remove-confirm.one':
    'Xóa {fieldLabel} khỏi {count} giao dịch và xóa trường?',
  'settings.customization.custom-fields.convert.remove-confirm.other':
    'Xóa {fieldLabel} khỏi {count} giao dịch và xóa trường?',
  'settings.customization.custom-fields.convert.remove-views':
    'Các cột Nhật ký giao dịch, bộ lọc và khối bố cục dùng {fieldLabel} sẽ không còn hiển thị nó.',
  'settings.customization.custom-fields.convert.remove': 'Xóa {fieldLabel}',
  'settings.customization.custom-fields.convert.remove-progress':
    'Đang xóa {fieldLabel}: {done} / {total}',
  'settings.customization.custom-fields.convert.removed':
    'Đã xóa {fieldLabel}. Các đánh giá của bạn được giữ lại.',
  'settings.customization.custom-fields.convert.remove-incomplete':
    'Một số giao dịch chưa được cập nhật nên {fieldLabel} được giữ lại. Hãy mở lại để hoàn tất việc xóa.',
  'settings.customization.custom-fields.convert.remove-field-failed':
    'Đã xóa {fieldLabel} khỏi mọi giao dịch nhưng không thể xóa trường. Hãy xóa nó trong Trường giao dịch tùy chỉnh.',
  'settings.customization.custom-fields.convert.field-changed':
    '{fieldLabel} đã được thay đổi hoặc xóa ở nơi khác, nên các giao dịch còn lại chưa được cập nhật. Hãy mở lại để tiếp tục.',
  'settings.customization.custom-fields.reset.confirm-message':
    'Bạn có chắc chắn muốn xóa TẤT CẢ các trường tùy chỉnh không?',
  'settings.customization.custom-fields.saved-options.title':
    'Tùy chọn tùy chỉnh đã lưu',
  'settings.customization.custom-fields.saved-options.description':
    'Quản lý các tùy chọn mà người dùng đã tạo cho các trường tùy chỉnh',
  'settings.customization.custom-fields.saved-options.delete-error':
    'Không thể xóa tùy chọn.',
  'settings.customization.custom-fields.saved-options.clear-error':
    'Không thể xóa các tùy chọn.',
  'settings.customization.custom-fields.option.delete-confirm':
    'Bạn có chắc chắn muốn xóa tùy chọn "{optionName}" không?',
  'settings.customization.custom-fields.option.clear-confirm':
    'Bạn có chắc chắn muốn xóa TẤT CẢ các tùy chọn đã lưu cho "{fieldLabel}" không?',
  'settings.customization.review-fields': 'Trường đánh giá tùy chỉnh',
  'settings.customization.review-fields.description':
    'Tạo các trường tùy chỉnh cho ghi chú đánh giá. Các trường này được lưu trữ trong phần reviewCustomFields và sau đó có thể được kế thừa qua các bài đánh giá hàng tháng, hàng tuần và hàng ngày.',
  'settings.customization.review-fields.title': 'Các trường đánh giá ({count})',
  'settings.customization.review-fields.manage-desc':
    'Quản lý các trường tùy chỉnh cho ghi chú đánh giá',
  'settings.customization.review-fields.no-fields':
    'Chưa có trường đánh giá tùy chỉnh nào được xác định',
  'settings.customization.review-fields.no-fields-desc':
    'Các trường đánh giá sẽ được sử dụng bởi các tiện ích ghi chú đánh giá và sẽ không xuất hiện trong biểu mẫu giao dịch hoặc Nhật ký giao dịch.',
  'settings.customization.review-fields.add-button': 'Thêm trường đánh giá',
  'settings.customization.review-fields.delete-all-button':
    'Xóa tất cả các trường đánh giá',
  'settings.customization.review-fields.add-new': 'Thêm trường đánh giá mới',
  'settings.customization.review-fields.edit-field-with-name':
    'Chỉnh sửa “{fieldLabel}”',
  'settings.customization.review-fields.configure-desc':
    'Định cấu hình cài đặt trường đánh giá của bạn bên dưới',
  'settings.customization.review-fields.actions-desc':
    'Quản lý các trường đánh giá tùy chỉnh của bạn',
  'settings.customization.review-fields.default-label': 'Trường đánh giá mới',
  'settings.customization.review-fields.unknown-field':
    'Trường đánh giá không xác định',
  'settings.customization.review-fields.field-summary':
    'Loại: {type} • Đánh giá: {reviews}',
  'settings.customization.review-fields.error.save-failed':
    'Không lưu được trường đánh giá.',
  'settings.customization.review-fields.delete.confirm-message':
    'Bạn có chắc chắn muốn xóa trường đánh giá tùy chỉnh "{fieldLabel}" không?',
  'settings.customization.review-fields.reset.confirm-message':
    'Bạn có chắc chắn muốn xóa TẤT CẢ các trường đánh giá tùy chỉnh không?',
  'settings.customization.review-fields.editor.title':
    'Xem lại cấu hình trường',
  'settings.customization.review-fields.editor.label-desc':
    'Tên hiển thị cho trường đánh giá này',
  'settings.customization.review-fields.editor.label-placeholder':
    'Nhập nhãn trường đánh giá',
  'settings.customization.review-fields.editor.key': 'Khóa trường xem lại',
  'settings.customization.review-fields.editor.key-desc':
    'Khóa này sẽ được lưu trữ bên trong tài liệu ghi chú đánh giá tại',
  'settings.customization.review-fields.editor.type-desc':
    'Loại đầu vào trường đánh giá',
  'settings.customization.review-fields.editor.description': 'Sự miêu tả',
  'settings.customization.review-fields.editor.description-desc':
    'Văn bản trợ giúp tùy chọn cho trường đánh giá này',
  'settings.customization.review-fields.editor.description-placeholder':
    'Giải thích cách sử dụng trường này',
  'settings.customization.review-fields.editor.placeholder-desc':
    'Văn bản giữ chỗ tùy chọn được hiển thị khi nhập giá trị đánh giá cục bộ',
  'settings.customization.review-fields.editor.placeholder-input':
    'Nhập phần giữ chỗ trường đánh giá',

  'settings.customization.review-fields.editor.group': 'Nhóm lĩnh vực',
  'settings.customization.review-fields.editor.group-desc':
    'Chọn nhóm trường đánh giá mà trường này thuộc về.',
  'settings.customization.review-fields.groups.add-button': 'Thêm nhóm',
  'settings.customization.review-fields.groups.default-name': 'Nhóm mới',
  'settings.customization.review-fields.groups.untitled':
    'Nhóm không có tiêu đề',
  'settings.customization.review-fields.groups.ungrouped': 'Đã tách nhóm',
  'settings.customization.review-fields.groups.field-count':
    'Các trường {count}',
  'settings.customization.review-fields.groups.empty':
    'Chưa có trường nào trong nhóm này.',
  'settings.customization.review-fields.groups.rename-prompt': 'Tên nhóm',
  'settings.customization.review-fields.groups.delete-message':
    'Xóa nhóm trường đánh giá "{groupName}"?',
  'settings.customization.review-fields.groups.delete-note':
    'Các trường trong nhóm này sẽ được tách nhóm. Giá trị đánh giá đã lưu của họ không bị xóa.',
  'settings.customization.review-fields.groups.error.duplicate':
    'Nhóm trường đánh giá có tên này đã tồn tại.',
  'settings.customization.review-fields.groups.error.save-failed':
    'Không lưu được nhóm trường đánh giá.',
  'settings.customization.review-fields.editor.compact': 'Màn hình nhỏ gọn',
  'settings.customization.review-fields.editor.compact-desc':
    'Ưu tiên hiển thị nhỏ gọn khi trường này xuất hiện trong tiện ích đánh giá',
  'settings.customization.review-fields.editor.appears-on': 'Xuất hiện trên',
  'settings.customization.review-fields.editor.appears-on-desc':
    'Xem lại các loại ghi chú có thể hiển thị trường này',
  'settings.customization.review-fields.editor.editable-on':
    'Có thể chỉnh sửa Bật',
  'settings.customization.review-fields.editor.editable-on-desc':
    'Xem lại các loại ghi chú nơi người dùng có thể nhập giá trị cục bộ',
  'settings.customization.review-fields.editor.inherit-to': 'Kế thừa vào',
  'settings.customization.review-fields.editor.inherit-to-desc':
    'Loại ghi chú đánh giá thấp hơn có thể hiển thị giá trị kế thừa từ trường này',
  'settings.customization.review-fields.editor.inheritance':
    'Kích hoạt tính kế thừa',
  'settings.customization.review-fields.editor.inheritance-desc':
    'Cho phép trường này được đọc từ các ghi chú đánh giá ở khung thời gian cao hơn',
  'settings.customization.review-fields.editor.inheritance-mode':
    'Chế độ kế thừa',
  'settings.customization.review-fields.editor.inheritance-mode-desc':
    'Kiểm soát xem các đánh giá con hiển thị giá trị kế thừa, giá trị cục bộ hay cả hai',
  'settings.customization.review-fields.editor.sources': 'Nguồn kế thừa',
  'settings.customization.review-fields.editor.sources-desc':
    'Các loại đánh giá khung thời gian cao hơn mà trường này có thể kế thừa từ',

  'settings.customization.review-fields.editor.options-desc':
    'Các lựa chọn có sẵn cho trường đánh giá này',
  'settings.customization.review-fields.editor.allow-create-desc':
    'Người dùng có thể tạo các tùy chọn mới khi sử dụng trường này trong ghi chú đánh giá',
  'settings.customization.review-fields.editor.save': 'Lưu trường đánh giá',
  'settings.customization.review-fields.editor.delete': 'Xóa trường đánh giá',
  'settings.customization.review-fields.inheritance-mode.inherit-only':
    'Chỉ được kế thừa',
  'settings.customization.review-fields.inheritance-mode.local-only':
    'Chỉ địa phương',
  'settings.customization.review-fields.inheritance-mode.inherit-and-local':
    'Kế thừa và cục bộ',
  'onboarding.welcome.title': 'Chào mừng đến với Journalit',
  'onboarding.welcome.subtitle':
    'Một nhật ký giao dịch nằm ngay trên thiết bị của bạn.',
  'onboarding.welcome.cta': 'Thiết lập nhật ký của tôi',
  'onboarding.welcome.chart.week': 'Tuần {count}',
  'onboarding.view.title': 'Giới thiệu Journalit',

  'onboarding.common.continue': 'Tiếp tục',
  'onboarding.common.close': 'Đóng',

  'onboarding.features.badge.pro': 'CHUYÊN NGHIỆP',

  'onboarding.features.graphic.syncing': 'Đang đồng bộ hóa giao dịch...',
  'onboarding.features.graphic.complete': 'Đồng bộ hóa hoàn tất',
  'onboarding.features.graphic.direction.long': 'LONG',
  'onboarding.features.graphic.direction.short': 'SHORT',
  'onboarding.features.graphic.status.win': 'THẮNG',
  'onboarding.features.graphic.status.loss': 'LỖ',
  'onboarding.activation.title': 'Đăng nhập vào Journalit',

  'onboarding.activation.status.initializing':
    'Đang tạo mã xác thực của bạn...',

  'onboarding.activation.status.error': 'Đăng nhập không thành công',
  'onboarding.activation.error.init':
    'Không thể bắt đầu đăng nhập. Vui lòng kiểm tra kết nối internet của bạn và thử lại.',
  'onboarding.activation.error.denied':
    'Đăng nhập đã bị từ chối. Bạn có thể đăng nhập sau từ cài đặt.',
  'onboarding.activation.error.expired':
    'Mã xác thực đã hết hạn. Vui lòng khởi động lại quá trình đăng nhập.',
  'onboarding.activation.error.generic': 'Đã xảy ra lỗi. Vui lòng thử lại.',
  'onboarding.activation.error.save':
    'Đăng nhập thành công nhưng không lưu được. Vui lòng khởi động lại plugin và thử lại.',
  'onboarding.activation.error.connection':
    'Mất kết nối. Vui lòng kiểm tra Internet của bạn và thử lại.',
  'onboarding.activation.notice.invalid-url':
    'URL kích hoạt không hợp lệ. Vui lòng liên hệ với bộ phận hỗ trợ.',

  'onboarding.activation.notice.popup-blocked-manual':
    'Vui lòng mở URL này trong trình duyệt của bạn: {url}',
  'onboarding.activation.notice.copy-code-failed':
    'Không sao chép được mã. Vui lòng sao chép thủ công.',
  'onboarding.activation.label.code': 'Mã xác thực của bạn',
  'onboarding.activation.button.copy': 'Sao chép mã',
  'onboarding.activation.button.copy-link': 'Sao chép liên kết',
  'onboarding.activation.button.copied': 'Đã sao chép!',
  'onboarding.activation.step.open-browser':
    'Nhấp vào bên dưới để mở trình duyệt của bạn',
  'onboarding.activation.step.enter-code': 'Nhập mã xác thực của bạn',
  'onboarding.activation.step.complete-signin': 'Đăng nhập hoàn tất',
  'onboarding.activation.step.return-here':
    'Quay lại đây để hoàn thành tự động',
  'onboarding.activation.button.open-browser': 'Mở trình duyệt để đăng nhập',
  'onboarding.activation.waiting.title': 'Đang chờ đăng nhập...',
  'onboarding.activation.waiting.hint':
    'Quá trình này thường mất chưa đầy một phút',
  'onboarding.activation.success.title': 'Đăng nhập hoàn tất!',

  'onboarding.notice.complete-failed':
    'Không lưu được quá trình hoàn tất quá trình giới thiệu.',
  'onboarding.notice.completed':
    'Nhật ký của bạn đã sẵn sàng. Quá trình giới thiệu đã hoàn tất.',
  'onboarding.familiarity.title': 'Bạn đã dùng Obsidian bao giờ chưa?',
  'onboarding.familiarity.subtitle':
    'Journalit chạy bên trong Obsidian. Nếu bạn chưa quen, chúng tôi chỉ hiển thị những gì cần thiết.',
  'onboarding.familiarity.option.yes.label': 'Rồi, tôi đã quen',
  'onboarding.familiarity.option.yes.description': 'Bỏ qua phần làm quen.',
  'onboarding.familiarity.option.no.label': 'Chưa, tôi mới dùng Obsidian',
  'onboarding.familiarity.option.no.description':
    'Một màn hình ngắn, không có tour.',
  'onboarding.orientation.title': 'Bốn điều cần biết',
  'onboarding.orientation.subtitle': 'Chỉ cần vậy là dùng được Journalit.',
  'onboarding.orientation.inside.title': 'Journalit chạy bên trong Obsidian',
  'onboarding.orientation.inside.body':
    'Không cần học Obsidian trước. Màn hình này là một chế độ xem của Journalit.',
  'onboarding.orientation.sidebar.title': 'Thanh bên là cách bạn di chuyển',
  'onboarding.orientation.sidebar.body':
    'Trang chủ, Bảng điều khiển, Nhật ký giao dịch và các bài đánh giá của bạn đều ở đó.',
  'onboarding.orientation.sidebar.action': 'Cho tôi xem thanh bên',
  'onboarding.orientation.sidebar.action-mobile': 'Mở thanh bên',
  'onboarding.orientation.sidebar.hint': 'Nó ở bên trái. Màn hình này vẫn mở.',
  'onboarding.orientation.sidebar.hint-mobile':
    'Nó mở đè lên màn hình này. Vuốt hoặc chạm bên ngoài để quay lại.',
  'onboarding.orientation.tabs.title': 'Các màn hình mở dưới dạng tab',
  'onboarding.orientation.tabs.body':
    'Giống như tab này. Chuyển giữa chúng ở phía trên.',
  'onboarding.orientation.privacy.title':
    'Nhật ký của bạn ở trên thiết bị của bạn',
  'onboarding.orientation.privacy.body':
    'Ghi chú, ảnh chụp màn hình và bài đánh giá là tệp của chính bạn. Chỉ những giao dịch bạn nhập hoặc đồng bộ mới đi qua máy chủ của Journalit.',
  'onboarding.orientation.continue': 'Đã hiểu',
  'onboarding.data-source.title': 'Giao dịch của bạn hiện đang ở đâu?',
  'onboarding.data-source.subtitle':
    'Mang lịch sử giao dịch theo để số liệu có ý nghĩa ngay từ ngày đầu.',
  'onboarding.data-source.option.broker.label': 'Ở sàn hoặc nền tảng của tôi',
  'onboarding.data-source.option.broker.description':
    'Kết nối, hoặc nhập tệp xuất từ đó.',
  'onboarding.data-source.option.file.label': 'Trong bảng tính của tôi',
  'onboarding.data-source.option.file.description':
    'Nhật ký bạn ghi trong Excel, Google Sheets hoặc CSV.',
  'onboarding.data-source.option.fresh.label': 'Chưa có, tôi bắt đầu từ đầu',
  'onboarding.data-source.option.fresh.description':
    'Thêm giao dịch khi bạn thực hiện.',
  'onboarding.data-source.option.sample.label':
    'Chưa có ở đâu, cho tôi xem một mẫu',
  'onboarding.data-source.option.sample.description':
    'Xem thử một nhật ký có sẵn trước khi thêm giao dịch của bạn.',
  'onboarding.broker.title': 'Sàn hoặc nền tảng nào?',
  'onboarding.awaiting.sign-in.action': 'Đăng nhập để tiếp tục',
  'onboarding.awaiting.sign-in.body':
    'Hãy đăng nhập hoặc tạo tài khoản Journalit miễn phí trước. Sau đó giao dịch sẽ vào nhật ký của bạn.',
  'onboarding.broker.badge.sync': 'Tự động đồng bộ',
  'onboarding.broker.search': 'Tìm sàn và nền tảng',
  'onboarding.broker.subtitle':
    'Chúng tôi sẽ chọn cách tốt nhất để đưa giao dịch của bạn vào.',
  'onboarding.broker.option.unlisted.label': 'Không có trong danh sách',
  'onboarding.broker.option.metatrader4.label': 'MetaTrader 4',
  'onboarding.broker.option.metatrader5.label': 'MetaTrader 5',
  'onboarding.broker.request.title':
    'Chưa có trong danh sách? Cho chúng tôi biết sàn của bạn',
  'onboarding.broker.request.body':
    'Sàn mới được thêm theo yêu cầu. Cho chúng tôi biết sàn của bạn (mẫu xuất dữ liệu sẽ hữu ích); trong lúc đó, tệp xuất có thể được ánh xạ thủ công.',
  'onboarding.broker.request.discord': 'Yêu cầu trên Discord',
  'onboarding.broker.request.continue': 'Tiếp tục với nhập thủ công',
  'onboarding.broker.loading': 'Đang kiểm tra các sàn được hỗ trợ...',
  'onboarding.broker.offline':
    'Không tải được danh sách đầy đủ. Bạn vẫn có thể kết nối sàn được hỗ trợ hoặc nhập tệp.',
  'onboarding.personalise.title': 'Vài lựa chọn nhanh',
  'onboarding.personalise.subtitle':
    'Chúng tôi cá nhân hóa Journalit dựa trên câu trả lời của bạn.',
  'onboarding.personalise.style.question': 'Bạn giao dịch như thế nào?',
  'onboarding.personalise.style.scalping': 'Nhiều giao dịch mỗi ngày',
  'onboarding.personalise.style.intraday':
    'Vài giao dịch mỗi ngày, không giữ qua đêm',
  'onboarding.personalise.style.swing': 'Giữ vài ngày hoặc vài tuần',
  'onboarding.personalise.style.position': 'Giữ vài tuần hoặc vài tháng',
  'onboarding.personalise.account.question': 'Loại tài khoản nào?',
  'onboarding.personalise.account.personal': 'Cá nhân',
  'onboarding.personalise.account.practice': 'Demo hoặc luyện tập',
  'onboarding.personalise.account.prop':
    'Thử thách prop firm hoặc đã được cấp vốn',
  'onboarding.personalise.asset.question': 'Bạn chủ yếu giao dịch gì?',
  'onboarding.personalise.asset.stock': 'Cổ phiếu',
  'onboarding.personalise.asset.futures': 'Hợp đồng tương lai',
  'onboarding.personalise.asset.forex': 'Ngoại hối',
  'onboarding.personalise.asset.crypto': 'Tiền mã hóa',
  'onboarding.personalise.asset.options': 'Quyền chọn',
  'onboarding.personalise.asset.mixed': 'Nhiều loại',
  'onboarding.first-trade.title': 'Thêm giao dịch đầu tiên của bạn',
  'onboarding.first-trade.subtitle':
    'Nhật ký đã sẵn sàng. Ghi một giao dịch và Journalit bắt đầu làm việc từ đó.',
  'onboarding.first-trade.cta': 'Thêm giao dịch đầu tiên',
  'onboarding.first-trade.sample': 'Khám phá với dữ liệu mẫu',
  'onboarding.preparing-sample.title': 'Đang chuẩn bị nhật ký mẫu',
  'onboarding.preparing-sample.body':
    'Chỉ mất vài giây. Obsidian có thể hơi chậm trong lúc ghi các ghi chú.',
  'onboarding.preparing-sample.starting': 'Đang bắt đầu…',
  'onboarding.preparing-sample.hint':
    'Bạn có thể gỡ nhật ký mẫu bất cứ lúc nào từ huy hiệu ở góc.',
  'onboarding.preparing-sample.failed.title': 'Không thể tạo nhật ký mẫu',
  'onboarding.preparing-sample.failed.body':
    'Bạn có thể thử lại hoặc chọn cách bắt đầu khác.',
  'onboarding.preparing-sample.retry': 'Thử lại',
  'onboarding.sample-exploring.title': 'Bạn đang khám phá nhật ký mẫu',
  'onboarding.sample-exploring.body':
    'Cứ thong thả. Khi bạn thoát khỏi mẫu, chúng ta sẽ tiếp tục tại đây: cá nhân hóa nhật ký của bạn và thêm giao dịch đầu tiên.',
  'onboarding.sample-exploring.exit': 'Thoát mẫu và tiếp tục',
  'onboarding.sample-exploring.failed.title': 'Không thể khôi phục nhật ký mẫu',
  'onboarding.sample-exploring.failed.body':
    'Thoát khỏi mẫu để xóa phần còn lại, rồi tiếp tục thiết lập nhật ký của bạn.',
  'onboarding.awaiting.first-sync.title': 'Hoàn tất kết nối sàn',
  'onboarding.awaiting.first-sync.body':
    'Hoàn tất kết nối trong Cài đặt > Trade Sync. Khi giao dịch đầu tiên được đồng bộ, màn hình thiết lập này sẽ tự đóng.',
  'onboarding.awaiting.first-sync.action': 'Mở Trade Sync',
  'onboarding.awaiting.first-import.title': 'Nhập tệp của bạn',
  'onboarding.awaiting.first-import.body':
    'Hoàn tất việc nhập trong tab Trade Import. Khi giao dịch đầu tiên được nhập, màn hình thiết lập này sẽ tự đóng.',
  'onboarding.awaiting.first-import.action': 'Mở Trade Import',
  'onboarding.awaiting.first-trade.title': 'Lưu giao dịch đầu tiên',
  'onboarding.awaiting.first-trade.body':
    'Khi giao dịch đầu tiên được lưu, màn hình thiết lập này sẽ tự đóng.',
  'onboarding.awaiting.first-trade.action': 'Thêm giao dịch',
  'onboarding.awaiting.change-route': 'Chọn cách khác',
  'onboarding.notice.personalise-failed':
    'Không áp dụng được lựa chọn thiết lập của bạn. Bạn có thể điều chỉnh sau trong Cài đặt.',
  'onboarding.notice.trade-sync-open-failed': 'Không thể mở Trade Sync.',
  'onboarding.notice.skip-failed':
    'Không lưu được bước bỏ qua quá trình giới thiệu.',

  'widget.goals.title.daily': 'Mục tiêu hàng ngày',
  'widget.goals.title.weekly': 'Mục tiêu hàng tuần',
  'widget.goals.title.monthly': 'Mục tiêu hàng tháng',
  'widget.goals.title.quarterly': 'Mục tiêu hàng quý',
  'widget.goals.title.yearly': 'Mục tiêu hàng năm',
  'widget.goals.title.default': 'Mục tiêu',
  'widget.goals.tooltip.daily':
    'Các mục được thêm vào đây chỉ áp dụng cho ngày này. Đối với các mục định kỳ trên tất cả DRC mới, hãy đi tới Cài đặt > Đánh giá.',
  'widget.goals.tooltip.weekly':
    'Các mặt hàng được thêm vào đây chỉ áp dụng trong tuần này. Đối với các mục định kỳ trên tất cả các bài đánh giá mới hàng tuần, hãy đi tới Cài đặt > Bài đánh giá.',
  'widget.goals.tooltip.monthly':
    'Các mục được thêm vào đây chỉ áp dụng cho tháng này. Đối với các mục định kỳ trên tất cả các bài đánh giá mới hàng tháng, hãy đi tới Cài đặt > Bài đánh giá.',
  'widget.goals.tooltip.quarterly':
    'Các mục được thêm vào đây chỉ áp dụng cho quý này. Đối với các mục định kỳ trên tất cả các đánh giá mới hàng quý, hãy đi tới Cài đặt > Đánh giá.',
  'widget.goals.tooltip.yearly':
    'Các mặt hàng được thêm vào đây chỉ áp dụng cho năm nay. Đối với các mục định kỳ trên tất cả các đánh giá mới hàng năm, hãy đi tới Cài đặt > Đánh giá.',
  'widget.goals.completed': '{completed}/{total} đã hoàn thành',
  'widget.goals.placeholder': 'Thêm mục tiêu mới...',
  'widget.goals.empty.preview': 'Không có mục tiêu nào được định cấu hình',
  'widget.goals.empty.default':
    'Không có mục tiêu nào được đặt ra. Thêm một cái bên dưới.',
  'widget.goals.invalid-context':
    'Tiện ích Mục tiêu yêu cầu ghi chú đánh giá (DRC, Hàng tuần, Hàng tháng, Hàng quý hoặc Hàng năm)',
  'widget.goals.aria.edit': 'Chỉnh sửa mục tiêu',
  'widget.goals.aria.delete': 'Xóa mục tiêu',
  'review.header.guide.intro.title': 'Bắt đầu đánh giá tại đây',
  'review.header.guide.intro.description':
    'Mọi thứ bạn cần để điều hướng và quản lý ghi chú đánh giá này đều nằm ở phần đầu.',
  'review.header.guide.reviewed.title': 'Đánh dấu đã xem lại',
  'review.header.guide.reviewed.description':
    'Nhấp vào vòng tròn để đánh dấu ghi chú này là đã xem lại. Nhấp lần nữa để hoàn tác.',
  'review.header.guide.dates.title': 'Chuyển giữa các ghi chú đánh giá',
  'review.header.guide.dates.description':
    'Nhấp vào nhãn thời gian, như tháng 6 hoặc 2026, để mở ghi chú đánh giá tương ứng.',
  'review.header.guide.controls.title': 'Bộ lọc, bố cục và điều hướng',
  'review.header.guide.controls.description':
    'Dùng biểu tượng phễu để lọc giao dịch, «Chuyển đổi bố cục» để đổi bố cục ghi chú và «Trước đó» / «Tiếp theo» để chuyển giữa các kỳ đánh giá.',
  'widget.header.name': 'tiêu đề',

  'widget.header.invalid-context':
    "Frontmatter không hợp lệ: yêu cầu 'type' (drc/weekly-review/monthly-review/quarterly-review/trade) và trường ngày ('date' cho đánh giá, 'entryTime' cho giao dịch)",
  'widget.header.aria.mark-reviewed': 'Nhấp để đánh dấu là đã xem xét',
  'widget.header.aria.mark-not-reviewed':
    'Nhấp để đánh dấu là chưa được đánh giá',
  'widget.header.unknown-instrument': 'Không xác định',
  'widget.header.week': 'Tuần {number}',
  'widget.header.quarter': 'Q{number}',
  'widget.header.drc': 'DRC',
  'widget.header.nav.prev': 'Trước đó',
  'widget.header.nav.next': 'Tiếp theo',
  'widget.header.month.0': 'Tháng 1',
  'widget.header.month.1': 'Tháng 2',
  'widget.header.month.2': 'Tháng 3',
  'widget.header.month.3': 'Tháng 4',
  'widget.header.month.4': 'Tháng 5',
  'widget.header.month.5': 'Tháng 6',
  'widget.header.month.6': 'Tháng 7',
  'widget.header.month.7': 'Tháng 8',
  'widget.header.month.8': 'Tháng 9',
  'widget.header.month.9': 'Tháng 10',
  'widget.header.month.10': 'Tháng 11',
  'widget.header.month.11': 'Tháng 12',
  'widget.header.month-short.0': 'Thg 1',
  'widget.header.month-short.1': 'Thg 2',
  'widget.header.month-short.2': 'Thg 3',
  'widget.header.month-short.3': 'Thg 4',
  'widget.header.month-short.4': 'Thg 5',
  'widget.header.month-short.5': 'Thg 6',
  'widget.header.month-short.6': 'Thg 7',
  'widget.header.month-short.7': 'Thg 8',
  'widget.header.month-short.8': 'Thg 9',
  'widget.header.month-short.9': 'Thg 10',
  'widget.header.month-short.10': 'Thg 11',
  'widget.header.month-short.11': 'Thg 12',
  'widget.picker.placeholder': 'Chọn một tiện ích...',
  'widget.picker.search-placeholder': 'Tìm kiếm tiện ích...',
  'widget.picker.search-label': 'Tìm kiếm tiện ích',
  'widget.picker.clear-search': 'Xóa tìm kiếm tiện ích',
  'widget.picker.results-label': 'Tiện ích có sẵn',
  'widget.picker.no-results': 'Không có tiện ích nào khớp với tìm kiếm',
  'widget.category.charts': 'Biểu đồ',
  'widget.category.statistics': 'Thống kê',
  'widget.category.content': 'Nội dung',
  'widget.category.tables': 'Bảng dữ liệu',
  'widget.category.layout': 'Cách trình bày',
  'widget.goals.name': 'Mục tiêu',
  'widget.goals.description': 'Mục tiêu hàng ngày có hộp kiểm hoàn thành',
  'widget.review.name': 'Đánh giá',
  'widget.review.description': 'Điểm hiệu suất tinh thần và kỹ thuật',
  'widget.review-context-fields.name': 'Xem lại các trường ngữ cảnh',
  'widget.review-context-fields.description':
    'Các trường ngữ cảnh tùy chỉnh có thể chỉnh sửa để ghi chú đánh giá',
  'widget.review-context-fields.group.default': 'Xem lại bối cảnh',

  'widget.review-context-fields.empty-title':
    'Không có trường ngữ cảnh đánh giá nào được định cấu hình cho loại đánh giá này.',
  'widget.review-context-fields.empty-desc':
    'Tạo các trường tùy chỉnh đánh giá trong cài đặt để nắm bắt xu hướng, trọng tâm, ý định và bối cảnh lập kế hoạch khác.',
  'widget.review-context-fields.configure': 'Định cấu hình trường đánh giá',
  'widget.review-context-fields.service-unavailable':
    'Xem lại các trường tùy chỉnh chưa có sẵn.',
  'widget.review-context-fields.unsupported-type':
    'Loại trường đánh giá không được hỗ trợ.',
  'widget.review-context-fields.source-missing':
    'Đánh giá cấp trên này chưa tồn tại.',
  'widget.review-context-fields.source-invalid':
    'Đánh giá cấp trên này tồn tại nhưng không phải là ghi chú đánh giá hợp lệ.',
  'widget.review-context-fields.source-empty':
    'Chưa có giá trị kế thừa nào được điền vào đánh giá gốc này.',
  'widget.review-context-fields.input-placeholder': 'Thêm {field}',
  'widget.review-context-fields.expand-all': 'Mở rộng tất cả khung thời gian',
  'widget.review-context-fields.collapse-all': 'Thu gọn khung thời gian',
  'widget.review-context-fields.show-all': 'Hiện tất cả {count}',
  'widget.review-context-fields.show-less': 'Ẩn bớt',
  'widget.review-context-fields.show-source': 'Hiện {source}',
  'widget.review-context-fields.hide-source': 'Ẩn {source}',

  'widget.review.title': 'Đánh giá hiệu suất',
  'widget.review.mental-game': 'Tâm lý giao dịch',
  'widget.review.technical-game': 'Kỹ thuật giao dịch',
  'widget.review.star-hint': 'Nhấp để chọn trọn sao, nhấp lại để chọn nửa sao',
  'widget.review.invalid-context':
    "Tiện ích đánh giá yêu cầu ghi chú DRC hoặc Weekly Review (frontmatter type: 'drc' hoặc 'weekly-review')",
  'widget.checklist.name': 'Danh sách kiểm tra',
  'widget.checklist.description': 'Danh sách kiểm tra chuẩn bị trước buổi học',
  'widget.session-mistakes.name': 'Lỗi phiên',
  'widget.session-mistakes.description':
    'Theo dõi các lỗi hành vi cuối phiên trong ngày',
  'widget.key-levels.name': 'Cấp độ chính',
  'widget.key-levels.description': 'Các mức giá quan trọng cần theo dõi',
  'widget.market-bias.name': 'Thiên hướng thị trường',
  'widget.market-bias.description':
    'Đặt thiên hướng Long, trung lập hoặc Short cho ngày hoặc tuần',
  'widget.market-bias.title.day': 'Thiên hướng ngày',
  'widget.market-bias.title.week': 'Thiên hướng tuần',
  'widget.market-bias.tooltip':
    'Chuyển giữa một thiên hướng chung và một thiên hướng cho từng mã trong cài đặt của widget này ở Trình tạo bố cục.',
  'widget.market-bias.overall.day': 'Thiên hướng của bạn hôm nay',
  'widget.market-bias.overall.week': 'Thiên hướng của bạn tuần này',
  'widget.market-bias.long': 'Long',
  'widget.market-bias.neutral': 'Trung lập',
  'widget.market-bias.short': 'Short',
  'widget.market-bias.row-aria': 'Thiên hướng cho {row}',
  'widget.market-bias.save-failed': 'Không thể lưu thiên hướng.',
  'widget.market-bias.invalid-context':
    'Tiện ích này chỉ có sẵn trong DRC và bài đánh giá hàng tuần',
  'widget.trade-plans.name': 'Kế hoạch giao dịch',
  'widget.trade-plans.description':
    'Lên kế hoạch các giao dịch bạn muốn thực hiện trong ngày hoặc tuần đó, và chốt kết quả từng kế hoạch',
  'widget.trade-plans.title.day': 'Kế hoạch giao dịch',
  'widget.trade-plans.title.week': 'Kế hoạch giao dịch trong tuần',
  'widget.trade-plans.add': 'Thêm kế hoạch',
  'widget.trade-plans.link-trade': 'Liên kết giao dịch',
  'widget.trade-plans.empty.day': 'Không có kế hoạch cho ngày này',
  'widget.trade-plans.empty.week': 'Không có kế hoạch cho tuần này',
  'widget.trade-plans.more-setups': 'Thêm {count}: {setups}',
  'widget.trade-plans.planned-on': 'Lên kế hoạch {day}',
  'widget.trade-plans.level.entry': 'Vào lệnh {price}',
  'widget.trade-plans.level.stop': 'Cắt lỗ {price}',
  'widget.trade-plans.level.target': 'Mục tiêu {price}',
  'widget.trade-plans.open-plan': 'Mở kế hoạch {name}',
  'widget.trade-plans.invalid-context':
    'Tiện ích này chỉ có sẵn trong DRC và bài đánh giá hàng tuần',
  'templateEditor.widget.market-bias.bias-for': 'Thiên hướng cho',
  'templateEditor.widget.market-bias.bias-for.overall': 'Một thiên hướng chung',
  'templateEditor.widget.market-bias.bias-for.tickers': 'Từng mã',
  'templateEditor.widget.market-bias.tickers': 'Mã giao dịch',
  'templateEditor.widget.market-bias.tickers-placeholder':
    'Nhập mã rồi nhấn Enter',
  'templateEditor.widget.market-bias.tickers-empty':
    'Thêm một mã. Trước đó, widget hiển thị một thiên hướng chung.',
  'actions.review.market-bias': 'Thiên hướng thị trường: {value}',
  'actions.review.market-bias.clear': 'Xóa thiên hướng thị trường',
  'widget.key-events.name': 'Sự kiện chính',
  'widget.key-events.description': 'Sự kiện quan trọng trong thời kỳ',
  'widget.key-events.title': 'Sự kiện chính',
  'widget.key-events.tooltip':
    'Các sự kiện chính được lưu vào Đánh giá hàng tuần của bạn và có thể được thêm hoặc chỉnh sửa tại đây trong DRC.',
  'widget.key-events.placeholder': 'Chọn hoặc tạo sự kiện',
  'widget.key-events.color-label': 'Màu sắc:',
  'widget.key-events.color-aria': 'Chọn màu {color}',
  'widget.key-events.day-label': 'Ngày:',
  'widget.key-events.currency-label': 'Tiền tệ:',
  'widget.key-events.time-label': 'Giờ:',
  'widget.key-events.field-unset': 'Chưa đặt',
  'widget.key-events.notes-placeholder': 'Ghi chú về sự kiện này (tùy chọn)',
  'widget.key-events.notes-label': 'Ghi chú',
  'widget.key-events.default-notes-tooltip':
    'Ghi chú mặc định được quản lý trong Cài đặt → Tùy chỉnh → Sự kiện. Việc chọn một sự kiện ở đây sẽ tự động điền các ghi chú mặc định đã lưu của sự kiện đó.',
  'widget.key-events.add-button': 'Thêm sự kiện',
  'widget.key-events.today': 'Hôm nay',
  'widget.key-events.day-picker-label': 'Ngày',
  'widget.key-events.show-all-days': 'Hiện cả tuần',
  'widget.key-events.show-one-day': 'Hiện một ngày',
  'widget.key-events.event-count.one': '{count} sự kiện',
  'widget.key-events.event-count.few': '{count} sự kiện',
  'widget.key-events.event-count.many': '{count} sự kiện',
  'widget.key-events.event-count.other': '{count} sự kiện',
  'widget.key-events.mark-no-news': 'Không có tin',
  'widget.key-events.news-question':
    'Hôm nay có tin tức ảnh hưởng thị trường không?',
  'widget.key-events.no-news': 'Hôm nay không có tin tức quan trọng',
  'widget.key-events.clear-no-news': 'Bỏ đánh dấu không có tin',
  'widget.key-events.empty-state':
    'Không có sự kiện quan trọng nào cho ngày hôm nay',
  'widget.key-events.empty-state-sub':
    'Thêm sự kiện vào Đánh giá hàng tuần của bạn',
  'widget.key-events.open-calendar-aria': 'Mở lịch kinh tế',
  'widget.key-events.restore-auto-import': 'Khôi phục sự kiện đã tự động nhập',
  'widget.key-events.restore-missing-events':
    'Khôi phục sự kiện còn thiếu ({count})',
  'widget.missed-trades.name': 'Giao dịch bị bỏ lỡ',
  'widget.missed-trades.description':
    'Các giao dịch bạn đã xác định nhưng không thực hiện',
  'widget.images.name': 'Biểu đồ & media',
  'widget.images.description': 'Băng chuyền media có hỗ trợ tải lên',
  'widget.images.invalid-context':
    "Tiện ích hình ảnh yêu cầu ghi chú đánh giá (type: 'drc', 'weekly-review', 'monthly-review', 'quarterly-review' hoặc 'yearly-review')",
  'widget.images.alt-prefix': 'Media đánh giá',
  'widget.images.open-fullscreen': 'Mở media toàn màn hình {index}',
  'widget.images.delete': 'Xóa media',
  'widget.images.empty': 'Không có media',
  'widget.images.placeholder': 'Dán URL hoặc đường dẫn tệp phương tiện...',
  'widget.images.placeholder-add-more': 'Thêm media khác...',
  'widget.images.notice-remove-failed': 'Không thể xóa media khỏi ghi chú này.',
  'widget.mark-reviewed.name': 'Đánh dấu là đã đánh giá',
  'widget.mark-reviewed.description':
    'Biểu ngữ để đánh dấu bài đánh giá là hoàn chỉnh kèm theo dấu thời gian',
  'widget.mark-reviewed.status.reviewed': 'ĐÃ ĐÁNH GIÁ',
  'widget.mark-reviewed.status.pending': 'ĐANG XEM XÉT',
  'widget.mark-reviewed.button.undo': 'Hoàn tác',
  'widget.mark-reviewed.button.mark': 'Đánh dấu là đã đánh giá',
  'widget.pnl-chart.name': 'Đường cong vốn chủ sở hữu',
  'widget.pnl-chart.description': 'Lãi/lỗ tích lũy theo thời gian',
  'widget.drawdown-chart.name': 'Biểu đồ drawdown',
  'widget.drawdown-chart.description':
    'Mức drawdown của giao dịch đã đóng từ đỉnh P&L đã thực hiện trước đó',
  'widget.directional-pnl.name': 'P&L định hướng',
  'widget.directional-pnl.description': 'So sánh hiệu suất dài và ngắn',
  'widget.directional-drawdown.name': 'Drawdown đã thực hiện theo hướng',
  'widget.directional-drawdown.description':
    'Tách biệt các đường cong số tiền rút lui của giao dịch đóng dài và ngắn',
  'widget.long-drawdown.name': 'Drawdown lệnh Long',
  'widget.long-drawdown.description':
    'Đường cong số tiền drawdown của giao dịch đã đóng chỉ dành cho vị thế Long',
  'widget.short-drawdown.name': 'Drawdown lệnh Short',
  'widget.short-drawdown.description':
    'Đường cong số tiền drawdown của giao dịch đã đóng chỉ dành cho vị thế Short',
  'widget.trades-chart.name': 'Giao dịch P&L',
  'widget.trades-chart.description': 'Thanh P&L cho mỗi giao dịch riêng lẻ',
  'widget.trades-chart-daily.name': 'Lãi lỗ hàng ngày',
  'widget.trades-chart-daily.description': 'P&L tổng hợp theo ngày',
  'widget.trades-chart-weekly.name': 'Lãi lỗ hàng tuần',
  'widget.trades-chart-weekly.description': 'P&L tổng hợp theo tuần',
  'widget.trades-chart-monthly.name': 'Lãi & lỗ hàng tháng',
  'widget.trades-chart-monthly.description': 'P&L tổng hợp theo tháng',
  'widget.trades-chart-quarterly.name': 'P&L hàng quý',
  'widget.trades-chart-quarterly.description': 'P&L tổng hợp theo quý',
  'widget.stats.name': 'Lưới thống kê',
  'widget.stats.description': 'Số liệu hiệu suất chính ở định dạng lưới',
  'widget.stats.no-trades': 'Không có giao dịch đóng trong thời gian này',
  'widget.stats.vs-prev': 'so với trước',
  'common.r-missing.title': 'Không có R cho giao dịch này',
  'common.r-missing.trade':
    'Giao dịch này không có số tiền rủi ro nên không thể hiển thị kết quả theo R.',
  'common.r-missing.fix':
    'Hãy thêm số tiền rủi ro hoặc đặt số tiền rủi ro mặc định trong Cài đặt.',
  'common.r-coverage.partial':
    'Dựa trên {valid} trong {total} giao dịch. Các giao dịch không có số tiền rủi ro không được tính vào R.',
  'common.r-coverage.none':
    'Không có giao dịch nào ở đây có số tiền rủi ro nên không có R để hiển thị.',
  'dashboard.r-coverage.no-comparison':
    'Không hiển thị thay đổi: kỳ so sánh không có giá trị R cho chỉ số này.',
  'dashboard.metrics.past-30d': '30 ngày qua',

  'widget.stats.net-pnl': 'Lãi & lỗ ròng',
  'widget.stats.win-rate': 'Tỷ lệ thắng',
  'widget.stats.profit-factor': 'Profit factor',
  'widget.stats.expectancy': 'Kỳ vọng',
  'widget.stats.total-trades': 'Tổng số giao dịch',
  'widget.stats.avg-win': 'Lệnh thắng trung bình',
  'widget.stats.avg-loss': 'Mức lỗ trung bình',
  'widget.stats.pl-ratio': 'Tỷ lệ P/L',
  'widget.account-breakdown.name': 'Phân tích tài khoản',
  'widget.account-breakdown.description':
    'So sánh hiệu suất giữa các tài khoản trong giai đoạn xem xét này',
  'widget.account-breakdown.empty':
    'Không có giao dịch đóng trong thời gian này',
  'widget.account-breakdown.column.account': 'Tài khoản',
  'widget.account-breakdown.column.trades': 'Giao dịch',
  'widget.account-breakdown.column.pnl': 'Lãi & lỗ ròng',
  'widget.account-breakdown.column.win-rate': 'Tỷ lệ thắng',
  'widget.account-breakdown.column.profit-factor': 'Profit factor',
  'widget.tag-performance.name': 'Hiệu suất theo thẻ',
  'widget.tag-performance.description':
    'Phân tích hiệu suất theo thẻ giao dịch',
  'widget.setup-performance.name': 'Hiệu suất thiết lập',
  'widget.setup-performance.description':
    'Phân tích hiệu suất theo thiết lập giao dịch',
  'widget.best-worst-trades.name': 'Giao dịch Tốt nhất/Tệ nhất',
  'widget.best-worst-trades.description': 'Giao dịch thắng và thua hàng đầu',
  'widget.best-worst.best-trade': 'Giao dịch tốt nhất',
  'widget.best-worst.worst-trade': 'Giao dịch tệ nhất',
  'widget.best-worst.no-win-trades': 'Không có giao dịch thắng',
  'widget.best-worst.no-loss-trades': 'Không có giao dịch thua lỗ',
  'widget.best-worst.best-month': 'Tháng tốt nhất',
  'widget.best-worst.worst-month': 'Tháng tồi tệ nhất',
  'widget.best-worst.no-profitable-months': 'Không có tháng lợi nhuận',
  'widget.best-worst.no-losing-months': 'Không mất tháng',
  'widget.best-worst.n-trades': '{count} giao dịch',
  'widget.best-worst.win-rate': 'Tỷ lệ thắng {rate}%',
  'widget.best-worst-days.name': 'Ngày Tốt Nhất/Tệ Nhất',
  'widget.best-worst-days.description': 'Ngày P&L cao nhất và thấp nhất',
  'widget.best-worst-days.best-day': 'Ngày tuyệt vời nhất',
  'widget.best-worst-days.worst-day': 'Ngày tồi tệ nhất',
  'widget.best-worst-days.no-profitable-days': 'Không có ngày lợi nhuận',
  'widget.best-worst-days.no-losing-days': 'Không mất ngày',
  'widget.best-worst-days.trade-count.one': 'Giao dịch {count}',
  'widget.best-worst-days.trade-count.few': '{count} giao dịch',
  'widget.best-worst-days.trade-count.many': '{count} giao dịch',
  'widget.best-worst-days.trade-count.other': '{count} giao dịch',
  'widget.best-worst-days.win-rate': 'Tỷ lệ thắng {rate}%',
  'widget.best-worst-days.invalid-context':
    'Tiện ích này chỉ có sẵn trong các bài đánh giá hàng tuần và hàng tháng',
  'widget.position-size.title': 'Kích thước vị thế',
  'widget.position-size.save-defaults': 'Lưu làm mặc định',
  'widget.position-size.reset-defaults': 'Đặt lại về mặc định',
  'widget.position-size.stock-crypto': 'Chứng khoán/Tiền điện tử',
  'widget.position-size.futures': 'Hợp đồng tương lai',
  'widget.position-size.forex': 'Ngoại hối',
  'widget.position-size.account-balance': 'Số dư tài khoản',
  'widget.position-size.risk-percent': 'Rủi ro %',
  'widget.position-size.entry-price': 'Giá vào lệnh',
  'widget.position-size.profit-target-optional':
    'Mục tiêu lợi nhuận (tùy chọn)',
  'widget.position-size.currency-pair': 'Cặp tiền tệ',
  'widget.position-size.stop-loss-pips': 'Dừng lỗ (pip)',
  'widget.position-size.target-pips-optional': 'Mục tiêu (pip, tùy chọn)',
  'widget.position-size.placeholder.example': 'ví dụ: {value}',
  'widget.position-size.enter-values': 'nhập giá trị',
  'widget.position-size.risk': 'Rủi ro',
  'widget.position-size.reward': 'Phần thưởng',
  'widget.position-size.stop': 'dừng lại',
  'widget.position-size.pts': 'điểm',
  'widget.position-size.mini': 'nhỏ',
  'widget.position-size.pip-value-info':
    'Giá trị pip: ${value} (lô tiêu chuẩn) | Kích thước pip: {size}',
  'widget.position-size.futures-info':
    '${dollar}/điểm | Đánh dấu: {size} = ${value}',
  'widget.position-size.investment-dollar': 'Đầu tư ($)',
  'widget.position-size.investment': 'Sự đầu tư',
  'widget.best-worst-weeks.name': 'Tuần Tốt nhất/Tệ nhất',
  'widget.best-worst-weeks.description': 'Tuần P&L cao nhất và thấp nhất',
  'widget.best-worst-weeks.best-week': 'Tuần Tốt Nhất',
  'widget.best-worst-weeks.worst-week': 'Tuần tồi tệ nhất',
  'widget.best-worst-weeks.no-profitable': 'Không có tuần lợi nhuận',
  'widget.best-worst-weeks.no-losing': 'Không mất tuần',
  'widget.best-worst-weeks.week-name': 'Tuần {number} ({start} - {end})',
  'widget.best-worst-weeks.trade-count': '{count} giao dịch',
  'widget.best-worst-weeks.win-rate': 'Tỷ lệ thắng {percent}%',
  'widget.best-worst-weeks.invalid-context':
    'Tiện ích này chỉ khả dụng trong các bài đánh giá Hàng tuần, Hàng tháng, Hàng quý và Hàng năm',
  'widget.best-worst-months.name': 'Tháng Tốt nhất/Tệ nhất',
  'widget.best-worst-months.description': 'Tháng P&L cao nhất và thấp nhất',
  'widget.best-worst-months.invalid-context':
    'Tiện ích này chỉ khả dụng trong các đánh giá hàng quý và hàng năm',
  'widget.best-worst-quarters.name': 'Hiệp Tốt nhất/Tệ nhất',
  'widget.best-worst-quarters.description': 'Các quý P&L cao nhất và thấp nhất',
  'widget.best-worst-quarters.best-quarter': 'Quý tốt nhất',
  'widget.best-worst-quarters.worst-quarter': 'Quý tồi tệ nhất',
  'widget.best-worst-quarters.no-profitable': 'Không có quý có lợi nhuận',
  'widget.best-worst-quarters.no-losing': 'Không thua quý',
  'widget.best-worst-quarters.trade-count': '{count} giao dịch',
  'widget.best-worst-quarters.win-rate': 'Tỷ lệ thắng {percent}%',
  'widget.best-worst-quarters.invalid-context':
    'Tiện ích này chỉ có sẵn trong Đánh giá hàng năm',
  'widget.technical-game.name': 'Kỹ thuật giao dịch',
  'widget.technical-game.description':
    'Phân phối cấp kỹ thuật hàng tuần từ DRC',
  'widget.mental-game.name': 'Tâm lý giao dịch',
  'widget.mental-game.description': 'Phân bổ điểm tinh thần hàng tuần từ DRC',
  'widget.demon-tracker.name': 'Theo dõi lỗi lặp lại',
  'widget.demon-tracker.description': 'Theo dõi các lỗi giao dịch định kỳ',
  'widget.trading-score.title': 'Điểm giao dịch',
  'widget.trading-score.no-data': 'Không có dữ liệu giao dịch',
  'widget.trading-score.breakdown-title': 'Phân tích điểm',
  'widget.trading-score.close-breakdown': 'Đóng phân tích',
  'widget.trading-score.of-weeks': 'của {count}',
  'widget.trading-score.start-trading':
    'Bắt đầu giao dịch để mở khóa điểm số của bạn',
  'widget.trading-score.one-week-down': '1 tuần nữa, tiếp tục nhé!',
  'widget.trading-score.weeks-to-unlock.one':
    '{count} thêm tuần nữa để mở khóa',
  'widget.trading-score.weeks-to-unlock.few': '{count} tuần nữa để mở khóa',
  'widget.trading-score.weeks-to-unlock.many': '{count} tuần nữa để mở khóa',
  'widget.trading-score.weeks-to-unlock.other': '{count} tuần nữa để mở khóa',
  'widget.trading-score.trades-to-unlock.one':
    '{count} giao dịch nhiều hơn để mở khóa',
  'widget.trading-score.trades-to-unlock.few':
    '{count} thêm giao dịch để mở khóa',
  'widget.trading-score.trades-to-unlock.many':
    '{count} thêm giao dịch để mở khóa',
  'widget.trading-score.trades-to-unlock.other':
    '{count} thêm giao dịch để mở khóa',
  'widget.trading-score.collect-more-data':
    'Thu thập thêm một chút dữ liệu để mở khóa điểm số của bạn',
  'widget.trading-score.trades-logged.one': 'Giao dịch {count} được ghi lại',
  'widget.trading-score.trades-logged.few': 'Giao dịch {count} được ghi lại',
  'widget.trading-score.trades-logged.many': 'Giao dịch {count} được ghi lại',
  'widget.trading-score.trades-logged.other': 'Giao dịch {count} được ghi lại',
  'widget.trading-score.trades-count': '{count} giao dịch',
  'widget.trading-score.weight': 'Trọng lượng: {weight}%',
  'widget.trading-score.weeks-suffix': '· {weeks}w',
  'widget.trading-score.axis-aria':
    '{axis}: Điểm {score}, trọng lượng {weight}%',
  'widget.trading-score.phase.insufficient': 'Dữ liệu không đủ',
  'widget.trading-score.phase.developing': 'Đang phát triển',
  'widget.trading-score.phase.established': 'Thành lập',
  'widget.trading-score.axis.profitability': 'Khả năng sinh lời',
  'widget.trading-score.axis.riskManagement': 'Quản lý rủi ro',
  'widget.trading-score.axis.execution': 'Thi hành',
  'widget.trading-score.axis.consistency': 'tính nhất quán',
  'widget.trading-score.axis.returnConsistency': 'Trả về tính nhất quán',
  'widget.trading-score.axis.experience': 'Kinh nghiệm',
  'widget.trading-score.axis.profitability.desc':
    'Đo lường hệ số lợi nhuận và kỳ vọng trên mỗi giao dịch',
  'widget.trading-score.axis.riskManagement.desc':
    'Đo lường khả năng kiểm soát và phục hồi giải ngân tối đa',
  'widget.trading-score.axis.execution.desc':
    'Đo tỷ lệ thắng và tỷ lệ thắng/thua trung bình',
  'widget.trading-score.axis.consistency.desc':
    'Các biện pháp mang lại sự ổn định và kiểm soát vệt',
  'widget.trading-score.axis.returnConsistency.desc':
    'Đo lường tính đồng nhất của chốt lời và dừng lỗ',
  'widget.trading-score.axis.experience.desc':
    'Đo lường tuần giao dịch tích cực và tính nhất quán',
  'widget.trades.name': 'Giao dịch',
  'widget.trades.description': 'Danh sách các giao dịch với các chi tiết chính',
  'widget.trade-review.name': 'Đánh giá giao dịch',
  'widget.trade-review.description':
    'Đánh giá từng giao dịch bằng hình ảnh, dữ kiện chính và câu hỏi tùy chỉnh',
  'widget.trade-review.status.reviewed': 'Đã đánh giá',
  'widget.trade-review.status.pending': 'Chờ đánh giá',
  'widget.trade-review.no-image': 'Không có ảnh giao dịch',
  'widget.trade-review.open-trade-note': 'Mở ghi chú',

  'widget.trade-review.loading': 'Đang tải đánh giá...',
  'widget.trade-review.no-trades': 'Không có giao dịch để đánh giá.',
  'widget.trade-review.time.open': 'Đang mở',
  'widget.trade-review.fallback-title': 'Giao dịch {index}',
  'widget.trade-review.question.win-what-worked': 'Điều gì hiệu quả?',
  'widget.trade-review.placeholder.win-what-worked':
    'Bạn đã thực hiện tốt điều gì trong giao dịch này?',
  'widget.trade-review.question.win-repeatable': 'Có thể lặp lại không?',
  'widget.trade-review.placeholder.win-repeatable':
    'Điều gì khiến giao dịch này có thể lặp lại?',
  'widget.trade-review.question.key-lesson': 'Bài học chính',
  'widget.trade-review.placeholder.key-lesson':
    'Bạn nên nhớ điều gì từ giao dịch này?',
  'widget.trade-review.question.loss-what-went-wrong': 'Điều gì sai?',
  'widget.trade-review.placeholder.loss-what-went-wrong':
    'Điều gì gây ra khoản lỗ này?',
  'widget.trade-review.question.loss-valid-or-mistake':
    'Đây là khoản lỗ hợp lệ hay lỗi thực thi?',
  'widget.trade-review.placeholder.loss-valid-or-mistake':
    'Mô tả quy trình có hợp lệ hay có thể tránh được.',
  'widget.trade-review.question.loss-avoid-next-time':
    'Lần sau tôi sẽ tránh điều gì?',
  'widget.trade-review.placeholder.loss-avoid-next-time':
    'Hành vi cụ thể nào nên thay đổi?',
  'widget.trade-review.question.be-managed-correctly':
    'Giao dịch được quản lý đúng chưa?',
  'widget.trade-review.placeholder.be-managed-correctly':
    'Cách quản lý có đúng kế hoạch không?',
  'widget.trade-review.image-alt-prefix': 'Ảnh đánh giá giao dịch',
  'widget.trade-review.placeholder.default': 'Viết suy nghĩ của bạn...',
  'widget.trade-review.step-count': 'Câu hỏi {current} / {total}',
  'widget.trade-review.step-follow-up': 'câu hỏi tiếp theo',
  'widget.trade-review.previous-question': 'Câu hỏi trước',
  'widget.trade-review.next-question': 'Câu hỏi sau',
  'widget.trade-review.done-answering': 'Hoàn tất câu hỏi',
  'widget.trade-review.edit-answer': 'Sửa câu trả lời: {question}',
  'widget.trade-review.no-answer': 'Chưa trả lời',
  'widget.trade-review.summary': 'Tóm tắt',
  'widget.trade-review.finish': 'Hoàn tất',
  'widget.trade-review.back-to-summary': 'Quay lại tóm tắt',
  'widget.trade-review.not-answered-count': 'Chưa trả lời: {count}',
  'widget.trade-review.all-answered': 'Đã trả lời tất cả',

  'widget.trade-review.field.entry': 'Vào lệnh',
  'widget.trade-review.field.exit': 'Thoát lệnh',
  'widget.trade-review.field.duration': 'Thời lượng',
  'widget.trade-review.field.risk': 'Rủi ro',
  'widget.trade-review.field.account': 'Tài khoản',
  'widget.trade-review.field.setup': 'Mẫu giao dịch',
  'widget.trade-review.field.mistakes': 'Lỗi',
  'widget.trade-review.field.tags': 'Thẻ',
  'widget.trade-review.more-context': 'Thêm ngữ cảnh',
  'widget.trade-review.field.position-size': 'Khối lượng vị thế',
  'widget.trade-review.field.stop-loss': 'Dừng lỗ',
  'widget.trade-review.field.take-profit': 'Chốt lời',
  'widget.trade-review.field.fees': 'Phí',
  'widget.trade-review.field.commission': 'Hoa hồng',
  'widget.trade-review.field.mae': 'MAE',
  'widget.trade-review.field.mfe': 'MFE',
  'widget.trade-review.field.thesis': 'Luận điểm',
  'widget.trade-review.field.notes': 'Ghi chú',
  'widget.trade-review.field.custom-fields': 'Trường tùy chỉnh',
  'widget.backtest-trades.name': 'Giao dịch backtest',
  'widget.backtest-trades.description':
    'Danh sách các giao dịch backtest trong giai đoạn xem xét này',
  'widget.breakdown-daily.name': 'Tóm tắt hàng ngày',
  'widget.breakdown-daily.description': 'Bảng hiệu suất được nhóm theo ngày',
  'widget.breakdown-weekly.name': 'Tóm tắt hàng tuần',
  'widget.breakdown-weekly.description': 'Bảng hiệu suất được nhóm theo tuần',
  'widget.breakdown-monthly.name': 'Tóm tắt hàng tháng',
  'widget.breakdown-monthly.description': 'Bảng hiệu suất được nhóm theo tháng',
  'widget.breakdown-quarterly.name': 'Tóm tắt hàng quý',
  'widget.breakdown-quarterly.description': 'Bảng hiệu suất được nhóm theo quý',
  'widget.breakdown.empty.days-week':
    'Không có ngày giao dịch nào trong tuần này',
  'widget.breakdown.empty.weeks-month':
    'Không có tuần giao dịch nào trong tháng này',
  'widget.breakdown.empty.months-quarter':
    'Không có tháng giao dịch trong quý này',
  'widget.breakdown.empty.quarters-year':
    'Không có quý giao dịch trong năm nay',
  'widget.table.header.date': 'Ngày',
  'widget.table.header.week': 'Tuần',
  'widget.table.header.month': 'Tháng',
  'widget.table.header.quarter': 'Quý',

  'widget.table.header.trades': 'Giao dịch',
  'widget.table.header.pnl': 'P&L',
  'widget.table.header.win-rate': 'Thắng%',
  'widget.table.header.profit-factor': 'PF',
  'widget.table.header.tag': 'Thẻ',
  'widget.table.header.setup': 'Setup',
  'widget.table.header.a-games': 'A-game',
  'widget.table.header.b-games': 'Trò chơi B',
  'widget.table.header.c-games': 'Trò chơi C',
  'widget.table.header.rating': 'Đánh giá',
  'widget.table.header.avg-rating': 'Xếp hạng trung bình',
  'widget.demon-tracker.column.demon': 'QUỶ',
  'widget.demon-tracker.column.occurrences': 'SỰ XUẤT HIỆN',
  'widget.demon-tracker.column.stop-trading': 'DỪNG GIAO DỊCH',
  'widget.demon-tracker.period.this-week': 'tuần này',
  'widget.demon-tracker.period.this-month': 'tháng này',
  'widget.demon-tracker.period.this-quarter': 'quý này',
  'widget.demon-tracker.period.this-year': 'năm nay',
  'widget.demon-tracker.empty.title': 'Không có lỗi nào được theo dõi {period}',
  'widget.demon-tracker.empty.description':
    'Những lỗi ghi lại trong giao dịch của bạn sẽ xuất hiện ở đây để giúp xác định các mẫu',
  'widget.demon-tracker.summary.unique': 'Lỗi riêng biệt:',
  'widget.demon-tracker.summary.total': 'Tổng số lần xuất hiện:',
  'widget.demon-tracker.summary.critical': 'Quan trọng ({threshold}+):',
  'widget.markdown-zone.name': 'Vùng Markdown',
  'widget.markdown-zone.description': 'Khu vực nội dung Markdown dạng tự do',
  'widget.markdown-header.name': 'Tiêu đề phần',
  'widget.markdown-header.description':
    'Tiêu đề Markdown (H1-H6) với văn bản tùy chỉnh',
  'metric.netPnL.name': 'Lãi & lỗ ròng',
  'metric.netPnL.description': 'Tổng lãi và lỗ trên tất cả các giao dịch',
  'metric.winRate.name': 'Tỷ lệ thắng',
  'metric.winRate.description': 'Tỷ lệ giao dịch thắng',
  'metric.profitFactor.name': 'Profit factor',
  'metric.profitFactor.description': 'Tỷ lệ lãi gộp trên lỗ gộp',
  'metric.calmarRatio.name': 'Tỷ số Calmar',
  'metric.calmarRatio.description':
    'Lợi nhuận thực hiện quy đổi theo năm so với mức sụt giảm phần trăm tối đa',
  'dashboard.calmarRatio.tooltip.formula':
    'Lợi nhuận quy đổi theo năm chia cho mức sụt giảm tối đa.',
  'dashboard.calmarRatio.unavailable.no-history':
    'Chưa có lịch sử lãi/lỗ đã thực hiện.',
  'dashboard.calmarRatio.unavailable.capital':
    'Không có vốn ban đầu theo tiền tệ hiển thị.',
  'dashboard.calmarRatio.unavailable.incomplete-history':
    'Thiếu một số khoản lãi/lỗ đã thực hiện.',
  'dashboard.calmarRatio.unavailable.dates': 'Thiếu ngày của một số giao dịch.',
  'dashboard.calmarRatio.unavailable.short-history':
    'Cần ít nhất một ngày lịch sử.',
  'dashboard.calmarRatio.unavailable.no-drawdown': 'Chưa ghi nhận sụt giảm.',
  'dashboard.calmarRatio.unavailable.non-positive-equity':
    'Vốn đã về không hoặc âm.',
  'dashboard.calmarRatio.unavailable.non-finite': 'Kết quả quá lớn để tính.',
  'dashboard.calmarRatio.unavailable.scope':
    'Chọn toàn bộ thời gian và toàn bộ tài khoản.',
  'dashboard.calmarRatio.unavailable.conversion':
    'Một số chuyển đổi tiền tệ không khả dụng.',
  'metric.sharpeRatio.name': 'Tỷ lệ Sharpe',
  'metric.sharpeRatio.description':
    'P&L trung bình mỗi lệnh so với độ biến động',
  'metric.expectancy.name': 'Kỳ vọng',
  'metric.expectancy.description': 'Lãi hoặc lỗ trung bình mỗi lệnh',
  'metric.maxDrawdown.name': 'Drawdown tối đa',
  'metric.maxDrawdown.description': 'Mức giảm lớn nhất từ đỉnh P&L trước đó',
  'metric.bestDay.name': 'Ngày tuyệt vời nhất',
  'metric.bestDay.description': 'P&L cao nhất trong một ngày',
  'metric.largestWin.name': 'Lệnh thắng lớn nhất',
  'metric.largestWin.description': 'Giao dịch thắng lớn nhất',
  'metric.largestLoss.name': 'Lệnh lỗ lớn nhất',
  'metric.largestLoss.description': 'Giao dịch thua lỗ lớn nhất',
  'metric.avgTradesPerDay.name': 'TB giao dịch / ngày',
  'metric.avgTradesPerDay.description':
    'Số giao dịch đã đóng trung bình mỗi ngày giao dịch có giao dịch (mỗi phiên)',
  'metric.commissionAndFees.name': 'Hoa hồng & phí',
  'metric.commissionAndFees.description': 'Tổng hoa hồng và phí đã trả',
  'metric.longestWinStreak.name': 'Chuỗi hay nhất',
  'metric.longestWinStreak.description': 'Chuỗi thắng liên tiếp dài nhất',
  'metric.longestLossStreak.name': 'Chuỗi tồi tệ nhất',
  'metric.longestLossStreak.description':
    'Chuỗi thua liên tiếp dài nhất tính đến ngày thoát',
  'metric.numTrades.name': 'Tổng số giao dịch',
  'metric.numTrades.description': 'Tổng số giao dịch đã đóng',
  'metric.numWinTrades.name': 'Giao dịch thắng',
  'metric.numWinTrades.description': 'Số lượng giao dịch thắng',
  'metric.numLossTrades.name': 'Giao dịch thua lỗ',
  'metric.numLossTrades.description': 'Số giao dịch thua lỗ',
  'metric.avgWin.name': 'Lệnh thắng trung bình',
  'metric.avgWin.description': 'Lợi nhuận trung bình của các giao dịch thắng',
  'metric.avgLoss.name': 'Mức lỗ trung bình',
  'metric.avgLoss.description': 'Mức lỗ trung bình của các giao dịch thua lỗ',
  'metric.avgRR.name': 'RR trung bình (Tiền chi trả)',
  'metric.avgRR.description': 'Lãi trung bình chia cho lỗ trung bình',
  'metric.avgRRRiskBased.name': 'RR trung bình (Dựa trên R)',
  'metric.avgRRRiskBased.description':
    'R thắng trung bình so với R thua (cần stop)',
  'metric.avgHoldTime.name': 'Thời gian giữ trung bình',
  'metric.avgHoldTime.description': 'Thời gian giữ lệnh trung bình',
  'metric.avgWinHoldTime.name': 'Thời gian nắm giữ chiến thắng trung bình',
  'metric.avgWinHoldTime.description': 'Thời gian giữ lệnh thắng trung bình',
  'metric.avgLossHoldTime.name': 'Thời gian giữ tổn thất trung bình',
  'metric.avgLossHoldTime.description':
    'Thời gian trung bình để thua các giao dịch đã đóng',
  'metric.avgWinnerHeat.name': 'MAE trung bình lệnh thắng',
  'metric.avgWinnerHeat.description': 'MAE trung bình của lệnh thắng',
  'metric.winnerMaeP90.name': 'MAE P90 lệnh thắng',
  'metric.winnerMaeP90.description': 'Phân vị 90 của MAE ở lệnh thắng',
  'metric.winnerMaeMedian.name': 'MAE trung vị lệnh thắng',
  'metric.winnerMaeMedian.description': 'MAE trung vị của lệnh thắng',
  'metric.avgLossHeat.name': 'MAE trung bình lệnh thua',
  'metric.avgLossHeat.description': 'MAE trung bình của lệnh thua',
  'metric.winnerAvgMfe.name': 'MFE trung bình lệnh thắng',
  'metric.winnerAvgMfe.description': 'MFE trung bình của lệnh thắng',
  'metric.loserAvgMfe.name': 'MFE trung bình lệnh thua',
  'metric.loserAvgMfe.description': 'MFE trung bình của lệnh thua',
  'metric.winnerMfeP90.name': 'MFE P90 lệnh thắng',
  'metric.winnerMfeP90.description': 'Phân vị 90 của MFE ở lệnh thắng',
  'metric.loserMfeP90.name': 'MFE P90 lệnh thua',
  'metric.loserMfeP90.description': 'Phân vị 90 của MFE ở lệnh thua',
  'metric.timeInDrawdown.name': 'Thời gian trong drawdown',
  'metric.timeInDrawdown.description': 'Tỷ lệ thời gian dưới đỉnh P&L của bạn',
  'metric.avgRecoveryTime.name': 'Thời gian phục hồi trung bình',
  'metric.avgRecoveryTime.description':
    'Thời gian trung bình để phục hồi drawdown',
  'metric.longestDrawdown.name': 'Drawdown dài nhất',
  'metric.longestDrawdown.description':
    'Thời gian dài nhất trong một đợt drawdown',
  'metric.drawdownEpisodes.name': 'Các đợt drawdown',
  'metric.drawdownEpisodes.description': 'Số đợt drawdown riêng biệt',

  'onboarding.wizard.skip-aria': 'Bỏ qua bước này',
  'onboarding.wizard.skip-onboarding': 'Bỏ qua phần giới thiệu',

  'guide.skip-guide': 'Bỏ qua hướng dẫn',
  'guide.step-count': '{count} bước',
  'guide.step-position': 'Bước {current}/{total}',

  'account.create.title': 'Tạo tài khoản',
  'account.form.field.name': 'Tên tài khoản',
  'account.form.placeholder.name': 'Tài khoản giao dịch của tôi',
  'account.form.field.type': 'Loại tài khoản',
  'account.form.type.demo': 'Thử nghiệm',
  'account.form.type.evaluation': 'Sự đánh giá',
  'account.form.type.funded': 'Được tài trợ',
  'account.form.field.initial-balance': 'Số dư ban đầu',
  'account.form.field.initial-balance-desc':
    'Số dư tài khoản ban đầu (mặc định là 0)',
  'account.form.field.live-balance': 'Số dư trực tiếp',
  'account.form.field.live-balance-desc': 'Số dư tài khoản môi giới hiện tại',
  'account.form.field.creation-date': 'Ngày tạo',
  'account.form.field.creation-date-desc': 'Khi tài khoản được tạo',
  'account.form.field.currency': 'Tiền tệ',
  'account.form.field.currency-desc':
    'Đơn vị tiền tệ gốc của tài khoản để hiển thị',
  'account.form.field.drawdown-type': 'Loại drawdown',
  'account.form.field.drawdown-amount': 'Mức drawdown',
  'account.form.field.drawdown-amount-desc': 'Giới hạn drawdown tối đa',
  'account.form.field.monthly-cost': 'Chi phí hàng tháng',
  'account.form.field.monthly-cost-desc': 'Phí đăng ký, chi phí nền tảng',
  'account.form.field.target-type': 'Loại mục tiêu',
  'account.form.field.target-type-desc': 'Tuyệt đối hoặc phần trăm',
  'account.form.field.target-percent': 'Mục tiêu (%)',
  'account.form.field.target-dollar': 'Mục tiêu ($)',
  'account.form.field.target-percent-desc': 'Mục tiêu tăng phần trăm',
  'account.form.field.target-dollar-desc': 'Mục tiêu số tiền đô la',
  'account.form.field.target-date': 'Ngày mục tiêu',
  'account.form.field.target-date-desc': 'Ngày đạt được mục tiêu lợi nhuận',
  'account.form.unsaved-changes.body':
    'Bạn có những thay đổi chưa được lưu cho tài khoản này.',

  'account.create.success': 'Tài khoản "{name}" được tạo thành công',
  'account.create.error.name-required': 'Tên tài khoản là bắt buộc',
  'account.create.error.name-exists': 'Đã tồn tại tài khoản có tên "{name}"',
  'account.create.error.rule-incomplete':
    'Mỗi quy tắc đang bật cần một giá trị lớn hơn không',
  'account.create.error.balance-negative': 'Số dư ban đầu không thể âm',
  'account.create.error.invalid-live-balance': 'Số dư trực tiếp không hợp lệ',
  'account.create.error.drawdown-required':
    'Mức drawdown là bắt buộc khi loại drawdown được bật',
  'account.create.error.profit-target-required':
    'Số tiền mục tiêu lợi nhuận là bắt buộc khi mục tiêu lợi nhuận được bật',
  'account.create.error.profit-target-needs-balance':
    'Mục tiêu lợi nhuận theo phần trăm cần số dư ban đầu. Hãy nhập số dư hoặc dùng mục tiêu theo số tiền.',
  'account.create.error.phase-profit-target-needs-balance':
    'Mục tiêu lợi nhuận theo phần trăm cần số dư ban đầu của giai đoạn. Hãy nhập số dư hoặc dùng mục tiêu theo số tiền.',
  'account.create.error.invalid-date': 'Ngày tạo không hợp lệ',
  'account.create.error.future-date': 'Ngày tạo không thể trong tương lai',
  'account.create.error.cost-negative': 'Chi phí hàng tháng không thể âm',
  'account.create.error.service-unavailable':
    'Dịch vụ tài khoản không có sẵn. Vui lòng thử lại.',
  'account.create.error.fix-target-date':
    'Vui lòng sửa lỗi ngày mục tiêu lợi nhuận trước khi tạo tài khoản',
  'account.create.error.invalid-target-date':
    'Ngày mục tiêu lợi nhuận không hợp lệ',
  'account.create.error.failed': 'Không tạo được tài khoản: {error}',
  'account.add-event.title': 'Thêm tiền gửi/rút tiền',
  'account.add-event.field.type': 'Loại giao dịch tài khoản',
  'account.add-event.field.type-desc':
    'Giao dịch tài khoản gửi tiền hoặc rút tiền',
  'account.add-event.field.amount': 'Số tiền',
  'account.add-event.field.amount-desc': 'Số tiền trong {currency}',
  'account.add-event.field.date': 'Ngày',
  'account.add-event.field.date-desc': 'Ngày giao dịch tài khoản',
  'account.add-event.field.description': 'Mô tả (Tùy chọn)',
  'account.add-event.field.description-desc': 'Ghi chú bổ sung',
  'account.add-event.type.deposit': 'Tiền gửi',
  'account.add-event.type.withdrawal': 'Rút tiền',
  'account.add-event.type.prior-payout': 'Khoản chi trả trước Journalit',
  'account.add-event.field.type-desc.prior-payout': 'Không đổi số dư',
  'account.add-event.placeholder.prior-payout': 'Khoản chi trả trước đây',
  'account.add-event.confirm.type.prior-payout':
    'khoản chi trả trước Journalit',
  'account.add-event.placeholder.deposit': 'Gửi tiền thủ công',
  'account.add-event.placeholder.withdrawal': 'Rút tiền thủ công',
  'account.add-event.button.add': 'Thêm giao dịch tài khoản',
  'account.add-event.button.adding': 'Đang thêm...',
  'account.add-event.success': '{type} của {amount} đã được thêm thành công',
  'account.add-event.error.amount-required': 'Số tiền phải lớn hơn 0',
  'account.add-event.error.date-required': 'Ngày là bắt buộc',
  'account.add-event.error.invalid-date': 'Định dạng ngày không hợp lệ',
  'account.add-event.error.future-date':
    'Ngày giao dịch tài khoản không thể trong tương lai',
  'account.add-event.error.failed': 'Lỗi khi thêm giao dịch.',
  'account.add-event.confirm.title': 'Xác nhận giao dịch tài khoản',
  'account.add-event.confirm.message':
    'Thêm {type} của {amount} vào tài khoản "{account}" trên {date}?',
  'account.add-event.confirm.description': 'Mô tả: {description}',
  'account.risk-metrics.title': 'Quản lý rủi ro',
  'account.risk-metrics.drawdown-used': 'Giới hạn drawdown đã dùng',
  'account.risk-metrics.profit-target': 'Mục tiêu lợi nhuận',
  'account.risk-metrics.profit-target-needs-balance':
    'Mục tiêu theo phần trăm cần số dư ban đầu để tính. Hãy nhập trong Chỉnh sửa tài khoản hoặc dùng mục tiêu theo số tiền.',
  'account.risk-metrics.status.breached': 'BỊ VI PHẠM',
  'account.risk-metrics.status.achieved': 'ĐẠT ĐƯỢC',
  'account.risk-metrics.status.in-progress': 'ĐANG TIẾN HÀNH',
  'account.risk-metrics.label.used': 'Đã sử dụng:',
  'account.risk-metrics.label.limit': 'Giới hạn:',
  'account.risk-metrics.label.remaining': 'Còn lại:',
  'account.risk-metrics.label.progress': 'Tiến triển:',
  'account.risk-metrics.label.target': 'Mục tiêu:',
  'account.risk-metrics.label.target-date': 'Ngày mục tiêu:',
  'account.edit-event.title': 'Chỉnh sửa {type}',
  'account.edit-event.type.prior-payout': 'Khoản chi trả',
  'account.edit-event.field.type': 'Loại giao dịch tài khoản',
  'account.edit-event.field.type-desc': 'Không thể thay đổi khi chỉnh sửa',
  'account.edit-event.field.amount': 'Số tiền',
  'account.edit-event.field.amount-desc': 'Số tiền trong {currency}',
  'account.edit-event.field.date': 'Ngày',
  'account.edit-event.field.date-desc': 'Ngày giao dịch tài khoản',
  'account.edit-event.field.description': 'Mô tả (Tùy chọn)',
  'account.edit-event.field.description-desc': 'Ghi chú bổ sung',
  'account.edit-event.button.save': 'Lưu thay đổi',
  'account.edit-event.button.saving': 'Đang lưu...',
  'account.edit-event.button.delete': 'Xóa {type}',
  'account.edit-event.button.deleting': 'Đang xóa...',
  'account.edit-event.success.update': '{type} được cập nhật thành công',
  'account.edit-event.success.delete': '{type} đã xóa thành công',
  'account.edit-event.error.update': 'Lỗi cập nhật giao dịch.',
  'account.edit-event.error.delete': 'Lỗi xóa giao dịch.',
  'account.edit-event.delete-confirm.title': 'Xóa {type}',
  'account.edit-event.delete-confirm.message':
    'Bạn có chắc chắn muốn xóa {type} này của {amount} khỏi {date} không?',
  'account.edit-event.delete-confirm.warning':
    'Không thể hoàn tác hành động này.',
  'account.edit.title': 'Chỉnh sửa tài khoản',
  'account.edit.convert.discard-title': 'Bỏ các thay đổi chưa lưu?',
  'account.edit.convert.discard-message':
    'Thiết lập thử thách mở trong cửa sổ riêng và đóng biểu mẫu này. Các thay đổi ở đây sẽ không được lưu.',
  'account.edit.convert.discard-confirm': 'Bỏ và tiếp tục',

  'account.edit.field.manual-snapshots': 'Ảnh chụp nhanh drawdown thủ công',
  'account.edit.field.manual-snapshots-desc':
    'Ghi lại các giới hạn drawdown mà broker của bạn đưa ra theo thời gian',
  'account.copy-trading.title': 'Sao chép giao dịch',
  'account.copy-trading.description':
    'Lấy hiệu suất của tài khoản này từ một tài khoản khác bằng cách sử dụng các khoảng thời gian sao chép lịch sử.',
  'account.copy-trading.enable': 'Tài khoản này sao chép tài khoản khác',
  'account.copy-trading.existing-trades-warning':
    'Tài khoản này đã có giao dịch trực tiếp. Chúng sẽ vẫn còn và các giao dịch được sao chép sẽ được thêm vào kể từ ngày bắt đầu đã chọn.',
  'account.copy-trading.base-account': 'Tài khoản gốc',
  'account.copy-trading.base-account-desc':
    'Cùng tiền tệ, không phải tài khoản sao chép',
  'account.copy-trading.base-account-placeholder': 'Chọn tài khoản gốc',
  'account.copy-trading.multiplier': 'Số nhân',
  'account.copy-trading.multiplier-desc': 'Phạm vi cho phép: 0,1x đến 100x',
  'account.copy-trading.all-history': 'Sao chép tất cả các giao dịch lịch sử',
  'account.copy-trading.start-date': 'Sao chép từ ngày',
  'account.copy-trading.history': 'Sao chép lịch sử',
  'account.copy-trading.error.base-required':
    'Chọn tài khoản gốc để sao chép giao dịch.',
  'account.copy-trading.error.multiplier-range':
    'Hệ số nhân giao dịch sao chép phải nằm trong khoảng từ 0,1x đến 100x.',
  'account.copy-trading.error.start-date-required':
    'Chọn ngày bắt đầu giao dịch sao chép.',
  'account.copy-trading.error.base-account-is-copied':
    'Tài khoản này đã được sử dụng làm tài khoản cơ sở và không thể sao chép tài khoản khác.',
  'account.copy-trading.base-account-is-copied-desc-primary':
    'Tài khoản này hiện là cơ sở cho một tài khoản sao chép khác.',
  'account.copy-trading.base-account-is-copied-desc-secondary':
    'Tài khoản cơ sở cũng không thể là tài khoản sao chép.',
  'account.prop-challenge.summary.status.archived': 'Đã lưu trữ',
  'account.prop-challenge.summary.status.hidden': 'Đã ẩn',
  'account.prop-challenge.actions.progress-to': 'Chuyển sang {phase}',
  'account.prop-challenge.actions.progress': 'Chuyển sang giai đoạn tiếp theo',
  'account.prop-challenge.actions.mark-passed': 'Đánh dấu thử thách đã đạt',
  'account.prop-challenge.actions.mark-failed': 'Đánh dấu thất bại',
  'account.prop-challenge.actions.archive': 'Lưu trữ thử thách',
  'account.prop-challenge.actions.reopen': 'Mở lại',
  'account.prop-challenge.actions.link-rules': 'Liên kết với quy tắc quỹ…',
  'account.prop-challenge.actions.set-drawdown-floor': 'Đặt mức sàn drawdown…',
  'account.prop-challenge.floor.title': 'Đặt mức sàn drawdown',
  'account.prop-challenge.floor.field': 'Mức sàn công ty hiển thị',
  'account.prop-challenge.floor.room': 'Khoảng trống trước khi vi phạm',
  'account.prop-challenge.floor.error-at-balance':
    'Mức sàn phải thấp hơn số dư {balance} của bạn.',
  'account.prop-challenge.floor.error-above-lock':
    'Không thể cao hơn số dư khóa {lock}.',
  'account.prop-challenge.floor.error-too-low':
    'Không thể thấp hơn số dư của bạn quá {amount}.',
  'account.prop-challenge.floor.error-below-start':
    'Không thể thấp hơn mức sàn ban đầu {floor}.',
  'account.prop-challenge.floor.existing': 'Đã đặt {floor} vào {date}.',
  'account.prop-challenge.floor.remove-breach':
    'Nếu không có mức sàn này, drawdown đã bị vi phạm vào {date}. Xóa nó sẽ khiến giai đoạn này thất bại.',
  'account.prop-challenge.floor.save': 'Lưu mức sàn',
  'account.prop-challenge.view-trades': 'Xem giao dịch của {phase}',
  'account.prop-challenge.actions.manual': 'Thao tác thủ công',
  'account.prop-challenge.notice.failed-title': '{phase} thất bại',
  'account.prop-challenge.notice.failed-description':
    '{rule} bị vi phạm ngày {date}',
  'account.prop-challenge.notice.failed-manual': 'Đã đánh dấu thất bại',
  'account.prop-challenge.notice.keep-open': 'Giữ mở',
  'account.prop-challenge.notice.target-title': 'Đã đạt mục tiêu {phase}',
  'account.prop-challenge.notice.target-description':
    'Đã đáp ứng mọi yêu cầu. Chuyển sang {next}?',
  'account.prop-challenge.notice.breach-after-reached':
    'Quy tắc bị phá sau khi đạt mục tiêu lúc {time}. Đặt thời điểm chuyển để các lệnh đó không thuộc pha này.',
  'account.prop-challenge.notice.not-yet': 'Chưa',
  'account.prop-challenge.notice.passed-title': 'Đã vượt qua đánh giá',
  'account.prop-challenge.notice.passed-description':
    'Đã đáp ứng mọi yêu cầu. Đánh dấu challenge đã vượt qua?',
  'account.prop-challenge.notice.payout-title': 'Có thể rút: {amount}',
  'account.prop-challenge.notice.payout-plan': 'Kế hoạch của bạn: rút {amount}',
  'account.prop-challenge.notice.record-payout': 'Ghi nhận khoản rút',
  'account.prop-challenge.notice.skip-cycle': 'Bỏ qua chu kỳ này',
  'account.prop-challenge.notice.payout-description': 'Khoản rút',
  'account.prop-challenge.notice.lost-title': 'Không còn đủ điều kiện rút',
  'account.prop-challenge.notice.lost-description': 'Chưa đạt: {requirements}',
  'account.prop-challenge.notice.dismiss': 'Bỏ qua',
  'account.prop-challenge.notice.unknown-title': 'Tài khoản mới {label}',
  'account.prop-challenge.notice.unknown-description':
    '{count} lệnh từ {date} chưa được gán cho giai đoạn nào.',
  'account.prop-challenge.notice.unknown-description-one':
    '1 giao dịch từ {date} chưa được gán vào giai đoạn nào.',
  'account.prop-challenge.notice.same-phase': 'Cùng giai đoạn',
  'account.prop-challenge.notice.not-now': 'Để sau',
  'account.prop-challenge.notice.error': 'Không thể cập nhật thông báo.',
  'account.prop-challenge.notice.type-changed':
    'Loại tài khoản đã đặt thành {accountType}',
  'account.prop-challenge.payout.plan.title': 'Kế hoạch rút tiền',
  'account.prop-challenge.payout.plan.notify-minimum':
    'Thông báo khi đạt ít nhất ({currency})',
  'account.prop-challenge.payout.plan.withdrawal': 'Khoản rút đề xuất',
  'account.prop-challenge.payout.plan.full': 'Toàn bộ',
  'account.prop-challenge.payout.plan.percent': 'Phần trăm khả dụng',
  'account.prop-challenge.payout.plan.amount': 'Số tiền cố định',
  'account.prop-challenge.payout.plan.percent-invalid':
    'Nhập phần trăm từ 1 đến 100.',
  'account.prop-challenge.payout.plan.amount-invalid':
    'Nhập số tiền lớn hơn không.',
  'account.prop-challenge.payout.plan.percent-value': 'Phần trăm',
  'account.prop-challenge.payout.plan.amount-value': 'Số tiền ({currency})',
  'account.prop-challenge.payout.plan.save': 'Lưu kế hoạch',
  'account.prop-challenge.payout.plan.saved': 'Đã lưu kế hoạch rút tiền.',
  'account.prop-challenge.payout.plan.summary-notify': 'báo khi ≥ {amount}',
  'account.prop-challenge.payout.plan.summary-percent': 'đề xuất {percent}%',
  'account.prop-challenge.payout.plan.summary-amount': 'đề xuất {amount}',
  'account.prop-challenge.payout.plan.summary-full': 'toàn bộ số tiền',
  'account.prop-challenge.actions.error':
    'Không thể cập nhật thử thách prop firm.',
  'account.prop-challenge.confirm.advance':
    'Xác nhận kết quả giai đoạn và tiếp tục thử thách?',
  'account.prop-challenge.confirm.advance-with-promotion':
    'Thao tác này sẽ chuyển giai đoạn và đổi loại tài khoản thành {accountType}.',
  'account.prop-challenge.confirm.fail':
    'Đánh dấu {account} là thất bại? Thử thách “{challenge}” kết thúc ở {phase}.',
  'account.prop-challenge.confirm.archive-failed':
    'Lưu trữ {account}? Thử thách “{challenge}” đã thất bại. Tài khoản chuyển sang Đã lưu trữ.',
  'account.prop-challenge.confirm.archive-passed':
    'Lưu trữ {account}? Thử thách “{challenge}” đã vượt qua. Tài khoản chuyển sang Đã lưu trữ.',
  'account.prop-challenge.transition.route': '{account} · {from} → {to}',
  'account.prop-challenge.transition.route-passed':
    '{account} · {from} → vượt qua thử thách',
  'account.prop-challenge.confirm.reopen':
    'Mở lại {account}? Thử thách “{challenge}” quay về {phase}.',
  'account.prop-challenge.transition.time': 'Thời điểm chuyển',
  'account.prop-challenge.transition.now': 'Bây giờ',
  'account.prop-challenge.transition.when-target-reached': 'Khi đạt mục tiêu',
  'account.prop-challenge.transition.too-early':
    'Thời điểm chuyển pha không được trước lúc pha bắt đầu.',
  'account.prop-challenge.costs.section-title': 'Chi phí',
  'account.prop-challenge.costs.title': 'Chi phí một lần',
  'account.prop-challenge.costs.description':
    'Theo dõi riêng phí mua, đặt lại và kích hoạt.',
  'account.prop-challenge.costs.kind': 'Loại',
  'account.prop-challenge.costs.kind.purchase': 'Mua',
  'account.prop-challenge.costs.kind.reset': 'Đặt lại',
  'account.prop-challenge.costs.kind.activation': 'Kích hoạt',
  'account.prop-challenge.costs.kind.other': 'Khác',
  'account.prop-challenge.costs.date': 'Ngày',
  'account.prop-challenge.costs.amount': 'Số tiền',
  'account.prop-challenge.costs.note': 'Ghi chú (tùy chọn)',
  'account.prop-challenge.costs.add': 'Thêm chi phí',
  'account.prop-challenge.prior-payouts.title': 'Khoản chi trả trước Journalit',
  'account.prop-challenge.prior-payouts.description':
    'Số tiền bạn đã nhận trước khi theo dõi tài khoản này tại đây.',
  'account.prop-challenge.prior-payouts.add': 'Thêm khoản chi trả',
  'account.prop-challenge.prior-payouts.empty':
    'Chưa có khoản chi trả trước đó.',
  'account.prop-challenge.prior-payouts.amount': 'Bạn đã nhận',
  'account.header.copies': 'Sao chép',
  'account.header.copied-by-more': '+{count} nữa',
  'account.header.created': 'Đã tạo:',
  'account.summary.current-balance': 'Số dư hiện tại',
  'account.summary.net-cash-flow': 'Dòng tiền ròng',
  'account.performance.title': 'Hiệu suất giao dịch',
  'account-page.guide.whats-new.cockpit.intro.title':
    'Quy tắc thử thách của bạn',
  'account-page.guide.whats-new.cockpit.intro.description':
    'Trên tài khoản quỹ cấp vốn, mọi quy tắc của quỹ và mức bạn đang gần chạm đến nằm bên dưới các chỉ số.',
  'account-page.guide.whats-new.cockpit.cockpit.title':
    'Kiểm tra một giai đoạn và hành động',
  'account-page.guide.whats-new.cockpit.cockpit.description':
    'Chọn một giai đoạn ở tiêu đề quy tắc để xem quy tắc. Đánh dấu đạt hoặc trượt, hoặc mở lại, từ menu ⋮ bên cạnh.',
  'account-page.guide.main.challenge.title': 'Toàn cảnh thử thách của bạn',
  'account-page.guide.main.challenge.description':
    'Chọn một giai đoạn để xem từng quy tắc cùng tiến độ. Giai đoạn funded có quy tắc rút lợi nhuận đã xác minh cũng theo dõi điều kiện rút tiền tại đây.',
  'account.edit.button.show-snapshots':
    'Hiển thị Trình quản lý ảnh chụp nhanh (đã ghi {count})',
  'account.edit.button.hide-snapshots':
    'Ẩn Trình quản lý ảnh chụp nhanh (đã ghi {count})',
  'account.edit.delete-warning':
    'Đây là một hành động vĩnh viễn không thể hoàn tác!',
  'account.drawdown.none': 'Không có',
  'account.drawdown.fixed': 'Cố định',
  'account.drawdown.eod-trailing': 'Trailing EOD',
  'account.drawdown.manual': 'Thủ công',
  'account.profit-target.title': 'Mục tiêu lợi nhuận',
  'account.profit-target.type.absolute': 'Số tiền tuyệt đối',
  'account.profit-target.type.percentage': 'Tỷ lệ phần trăm',
  'account.create.button.creating': 'Đang tạo...',
  'account.create.button.create': 'Tạo tài khoản',
  'account.edit.button.saving': 'Đang lưu...',
  'account.edit.button.save': 'Lưu thay đổi',
  'account.edit.button.delete': 'Xóa tài khoản',
  'account.edit.button.delete-name': 'Xóa "{name}"',
  'account.edit.modal.update-notes.title': 'Cập nhật ghi chú được liên kết?',
  'account.edit.modal.update-notes.message':
    'Việc đổi tên sẽ cập nhật tất cả các ghi chú tham chiếu "{oldName}" thành "{newName}". Điều này là cần thiết để giữ cho dữ liệu nhất quán.',
  'account.edit.modal.update-notes.yes': 'OK (Cập nhật ghi chú)',
  'account.edit.modal.update-notes.no': 'Giữ Tên Cũ',
  'account.edit.modal.update-notes.cancel': 'Hủy hành động',
  'account.edit.modal.change-date.title': 'Thay đổi ngày tạo',
  'account.edit.modal.change-date.message':
    'Bạn sắp thay đổi ngày tạo tài khoản "{account}" từ {oldDate} thành {newDate}.',
  'account.edit.modal.change-date.warning':
    'Điều này sẽ cập nhật ngày giao dịch tiền gửi ban đầu và có thể ảnh hưởng đến việc tính toán tuổi tài khoản, chu kỳ thanh toán hàng tháng và các số liệu dựa trên ngày khác.',

  'account.edit.modal.change-date.confirm': 'Cập nhật ngày tạo',
  'account.edit.modal.change-balance.title': 'Thay đổi số dư ban đầu',
  'account.edit.modal.change-balance.message':
    'Bạn sắp thay đổi số dư ban đầu từ {oldBalance} thành {newBalance}.',

  'account.edit.modal.change-balance.info':
    'Điều này sẽ ảnh hưởng đến tất cả các tính toán số dư, tỷ lệ P&L, tính toán rút vốn và lịch sử giao dịch.',
  'account.edit.modal.change-balance.info2':
    'Số dư hiện tại sẽ được tính toán lại dựa trên số dư ban đầu mới cộng với tất cả P&L giao dịch.',
  'account.edit.modal.change-balance.info3':
    'Thay đổi này có thể tác động đáng kể đến số liệu tài khoản và độ chính xác của dữ liệu lịch sử.',
  'account.edit.modal.change-balance.confirm': 'Cập nhật số dư ban đầu',
  'account.edit.modal.delete.title': 'Xóa tài khoản',
  'account.edit.modal.delete.question':
    'Bạn có chắc chắn muốn xóa vĩnh viễn tài khoản "{name}" không?',

  'account.edit.modal.delete.will': 'Hành động này sẽ:',
  'account.edit.modal.delete.item1':
    'Xóa tất cả siêu dữ liệu và cài đặt tài khoản',
  'account.edit.modal.delete.item2':
    'Xóa tham chiếu tài khoản khỏi tất cả các giao dịch được liên kết',
  'account.edit.modal.delete.item3':
    'Xóa thẻ tài khoản được tạo tự động khỏi ghi chú',
  'account.edit.modal.delete.delete-associated-trades':
    'Đồng thời xóa tất cả các giao dịch được liên kết với tài khoản này khỏi kho tiền của tôi',
  'common.note-label': 'Ghi chú:',

  'account.edit.error.name-required': 'Tên tài khoản là bắt buộc',
  'account.edit.error.name-exists': 'Tài khoản "{name}" đã tồn tại',
  'account.edit.error.creation-date-required': 'Ngày tạo là bắt buộc',
  'account.edit.error.balance-required': 'Số dư ban đầu không thể âm',
  'account.edit.error.invalid-live-balance': 'Số dư trực tiếp không hợp lệ',
  'account.edit.error.drawdown-required': 'Số tiền rút phải lớn hơn 0',
  'account.edit.error.future-date': 'Ngày tạo không thể trong tương lai',
  'account.edit.error.update-failed': 'Lỗi cập nhật tài khoản.',
  'account.edit.error.service-unavailable': 'Dịch vụ tài khoản không có sẵn',
  'account.edit.error.delete-failed': 'Lỗi xóa tài khoản.',
  'account.edit.success.updated': 'Tài khoản "{name}" được cập nhật thành công',
  'account.edit.success.updated-with-references':
    'Đã cập nhật tài khoản từ "{oldName}" thành "{newName}" và tất cả các tham chiếu ghi chú đã được cập nhật',
  'account.edit.success.deleted': 'Tài khoản "{name}" đã được xóa thành công',
  'button.next': 'Kế tiếp',
  'button.discard': 'Loại bỏ',
  'guide.scroll-to-target.title': 'Cuộn để tiếp tục hướng dẫn',
  'guide.scroll-to-target.description':
    'Bước tiếp theo là ngoài màn hình. Cuộn để tiếp tục hoặc để Journalit đưa bạn đến đó.',
  'guide.scroll-to-target.description-up':
    'Bước tiếp theo ở vị trí cao hơn trên trang. Cuộn lên để tiếp tục hoặc để Journalit đưa bạn đến đó.',
  'guide.scroll-to-target.description-down':
    'Bước tiếp theo ở phía dưới trang. Cuộn xuống để tiếp tục hoặc để Journalit đưa bạn đến đó.',
  'guide.scroll-to-target.button': 'Cho tôi xem',
  'templateEditor.loading': 'Đang tải bố cục...',
  'templateEditor.mode.preview': 'Xem trước',
  'templateEditor.mode.editor': 'Trình chỉnh sửa',
  'templateEditor.built-in-badge': '(Tích hợp)',
  'templateEditor.built-in-notice':
    'Không thể chỉnh sửa bố cục tích hợp. Sao chép bố cục này hoặc tạo một bố cục mới để tùy chỉnh.',
  'templateEditor.unsaved-changes': 'Những thay đổi chưa được lưu',
  'templateEditor.split.resize':
    'Thay đổi kích thước trình chỉnh sửa và bản xem trước',
  'templateEditor.field.template-name': 'Tên bố cục',
  'templateEditor.field.widgets': 'Tiện ích ({count})',
  'templateEditor.button.add-widget': '+ Thêm tiện ích',
  'templateEditor.button.insert-widget-here': 'Thêm tiện ích tại đây',
  'templateEditor.button.widget-library-docs': 'Tài liệu thư viện widget',
  'templateEditor.widget.locked': 'Đã khóa',
  'templateEditor.widget.select-placeholder': 'Chọn một tiện ích...',
  'templateEditor.widget.header-text-placeholder': 'Văn bản tiêu đề...',
  'templateEditor.widget.markdown-zone-text-label': 'Văn bản đặt trước',
  'templateEditor.widget.markdown-zone-text-placeholder':
    'Văn bản để chèn vào ghi chú đánh giá mới...',
  'templateEditor.widget.page-size': 'Kích thước trang:',
  'templateEditor.widget.show-rating-column': 'Hiển thị cột xếp hạng',
  'image.uploader.too-many-files':
    'Bạn có thể thêm tối đa {count} tệp cùng lúc.',
  'template.transformation.editor-busy':
    'Ghi chú này vẫn đang được chỉnh sửa nên bố cục chưa được thay đổi. Hãy thử lại.',
  'templateEditor.widget.option.max-images': 'Số ảnh tối đa',
  'templateEditor.widget.option.no-limit': 'Không giới hạn',
  'templateEditor.widget.option.layout': 'Bố cục',
  'templateEditor.widget.option.layout.carousel': 'Băng chuyền',
  'templateEditor.widget.option.layout.stacked': 'Xếp chồng',
  'templateEditor.widget.option.layout.side-by-side': 'Cạnh nhau',
  'templateEditor.widget.option.show-uploader': 'Vùng tải lên',
  'templateEditor.widget.option.trades-per-page': 'Giao dịch mỗi trang',
  'templateEditor.widget.option.show-open-trades': 'Bao gồm giao dịch đang mở',
  'templateEditor.widget.option.columns': 'Cột',
  'templateEditor.widget.option.rows': 'Hàng',
  'templateEditor.widget.option.sort-by': 'Sắp xếp theo',
  'templateEditor.widget.option.show': 'Hiển thị',
  'templateEditor.widget.option.long-and-short': 'Long và Short',
  'templateEditor.widget.option.long-only': 'Chỉ Long',
  'templateEditor.widget.option.short-only': 'Chỉ Short',
  'templateEditor.widget.option.chart-and-table': 'Biểu đồ và bảng',
  'templateEditor.widget.option.chart-only': 'Chỉ biểu đồ',
  'templateEditor.widget.option.table-only': 'Chỉ bảng',
  'templateEditor.widget.option.best-and-worst': 'Tốt nhất và tồi tệ nhất',
  'templateEditor.widget.option.best-only': 'Chỉ tốt nhất',
  'templateEditor.widget.option.worst-only': 'Chỉ tồi tệ nhất',
  'templateEditor.widget.option.show-duration': 'Hiển thị khoảng thời gian',
  'templateEditor.widget.option.show-setups': 'Hiển thị setup',
  'templateEditor.widget.option.show-mistakes': 'Hiển thị sai lầm',
  'templateEditor.widget.demon-tracker.tracking-method': 'Theo dõi lỗi theo:',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences':
    'Số lần trong giao dịch',
  'templateEditor.widget.demon-tracker.tracking-method.trade-occurrences-desc':
    'Mỗi giao dịch được gắn lỗi đều được tính, cùng với mỗi ngày lỗi chỉ được ghi trong bản đánh giá hằng ngày.',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days':
    'Ngày giao dịch',
  'templateEditor.widget.demon-tracker.tracking-method.trading-days-desc':
    'Lỗi từ giao dịch và đánh giá hằng ngày được hợp nhất và tính một lần mỗi ngày giao dịch.',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries':
    'Mục trong đánh giá hằng ngày',
  'templateEditor.widget.demon-tracker.tracking-method.daily-review-entries-desc':
    'Chỉ tính các lỗi được ghi trong đánh giá hằng ngày.',
  'templateEditor.widget.demon-tracker.stop-after': 'Dừng giao dịch sau:',
  'notice.error.template-save-failed': 'Không lưu được bố cục',
  'builder.sidebar.title': 'Trình tạo bố cục',
  'builder.sidebar.section.trade': 'Giao dịch',
  'builder.sidebar.section.drc': 'DRC',
  'builder.sidebar.section.weekly': 'hàng tuần',
  'builder.sidebar.section.monthly': 'hàng tháng',
  'builder.sidebar.section.quarterly': 'Hàng quý',
  'builder.sidebar.section.yearly': 'Hàng năm',
  'builder.sidebar.section.library': 'Thư viện',
  'builder.sidebar.new-item': '{title} mới',
  'builder.sidebar.coming-soon': 'Sắp ra mắt',
  'builder.sidebar.built-in': 'Tích hợp sẵn',
  'builder.sidebar.default-template': 'Bố cục mặc định',
  'builder.sidebar.set-as-default': 'Đặt làm mặc định',
  'builder.sidebar.duplicate': 'Nhân bản',
  'builder.sidebar.delete': 'Xóa bỏ',
  'builder.sidebar.no-templates': 'Chưa có bố cục nào',
  'builder.sidebar.share-template': 'Chia sẻ bố cục',
  'builder.sidebar.new-template-name': 'Bố cục {type} mới',
  'builder.sidebar.copy-suffix': '(Sao chép)',
  'notice.default-trade-template-updated':
    'Đã cập nhật bố cục giao dịch mặc định',
  'notice.trade-template-duplicated': 'Bố cục giao dịch trùng lặp',
  'notice.trade-template-deleted': 'Bố cục giao dịch đã bị xóa',
  'notice.error.create-template': 'Không tạo được bố cục',
  'notice.error.duplicate-template': 'Không thể sao chép bố cục',
  'notice.error.delete-template': 'Không xóa được bố cục',
  'account.weight-legend.aria-label': 'Chú giải phân bổ loại tài khoản',
  'account.weight-legend.item-aria-label': '{name}: {percent}',
  'account.transaction.deposit': 'Tiền gửi',
  'account.transaction.withdrawal': 'Rút tiền',
  'account.transaction.edit-row-label':
    'Sửa hoặc xóa giao dịch này: {date}, {amount}',
  'account.deposits-withdrawals.title': 'Gửi và rút tiền',
  'account.deposits-withdrawals.empty':
    'Không có khoản tiền gửi hoặc rút tiền thủ công nào được ghi lại.',
  'account.deposits-withdrawals.empty-sub':
    'Nhấp vào nút + trong tiêu đề để thêm giao dịch tài khoản đầu tiên của bạn.',
  'account.deposits-withdrawals.summary':
    'Gửi {deposits} · Rút {withdrawn} · gần nhất {date}',
  'account.payouts.title': 'Rút lợi nhuận',
  'account.payouts.prior-summary': '{total} trước Journalit',
  'account.payouts.summary': '{count} lần rút · {total} · gần nhất {date}',
  'account.payouts.summary-masked':
    'Lịch sử chi trả được ẩn khi các giá trị bị che',
  'account.payouts.summary-one': '1 lần rút · {total} · gần nhất {date}',
  'account.payouts.empty': 'Chưa có khoản rút lợi nhuận nào',
  'account.payouts.empty-sub': 'Ghi nhận khoản rút bằng nút + trên tiêu đề.',
  'account.ledger.column.date': 'Ngày',
  'account.ledger.column.type': 'Loại',
  'account.ledger.column.payout': 'Khoản rút',
  'account.ledger.column.description': 'Mô tả',
  'account.ledger.column.amount': 'Số tiền',
  'account.ledger.column.balance-after': 'Số dư sau',
  'settings.reset.modal.title': 'Đặt lại cài đặt về mặc định?',
  'settings.reset.modal.explanation':
    'Điều này sẽ đặt lại TẤT CẢ cài đặt plugin về giá trị mặc định của chúng. Điều này bao gồm:',
  'settings.reset.modal.item-custom-options':
    'Tất cả các tùy chọn tùy chỉnh (mã, thiết lập, lỗi)',
  'settings.reset.modal.item-account-settings':
    'Cài đặt tài khoản và siêu dữ liệu',
  'settings.reset.modal.item-dashboard-layouts': 'Bố cục trang tổng quan',
  'settings.reset.modal.item-symbol-mappings': 'Ánh xạ biểu tượng',
  'settings.reset.modal.item-csv-templates': 'Mẫu CSV',
  'settings.reset.modal.item-other': 'Tất cả các tùy chỉnh khác',
  'settings.reset.modal.backup-note':
    'Một bản sao lưu sẽ được tạo trước khi thiết lập lại.',
  'settings.reset.modal.warning':
    'Không thể hoàn tác hành động này (ngoại trừ bằng cách khôi phục từ bản sao lưu).',
  'settings.reset.backup-failed.title': 'Sao lưu không thành công',
  'settings.reset.backup-failed.message':
    'Không thể tạo bản sao lưu cài đặt hiện tại của bạn.',
  'settings.reset.backup-failed.warning':
    'Nếu bạn tiếp tục thiết lập lại, bạn sẽ không thể khôi phục cài đặt hiện tại của mình.',
  'notice.settings-reset-with-backup':
    'Cài đặt lại về mặc định. Một bản sao lưu đã được tạo. Khởi động lại Obsidian để áp dụng tất cả các thay đổi.',
  'notice.settings-reset-no-backup':
    'Cài đặt lại về mặc định. Không có bản sao lưu nào được tạo. Khởi động lại Obsidian để áp dụng tất cả các thay đổi.',
  'home.quick-links.hide': 'Ẩn liên kết nhanh',
  'home.quick-links.add-trade': 'Thêm giao dịch',
  'home.quick-links.trade-log': 'Nhật ký giao dịch',
  'home.quick-links.trading-dashboard': 'Bảng điều khiển',
  'home.quick-links.account-dashboard': 'Tài khoản',
  'home.quick-links.todays-drc': 'DRC ngày nay',
  'home.quick-links.weekly-review': 'Đánh giá tuần này',
  'home.quick-links.monthly-review': 'Đánh giá tháng này',
  'home.quick-links.quarterly-review': 'Đánh giá quý này',
  'home.quick-links.yearly-review': 'Đánh giá năm nay',
  'home.quick-links.csv-import': 'Trade Import',
  'home.quick-links.layout-builder': 'Trình tạo bố cục',
  'home.quick-links.navigation-sidebar': 'Thanh bên điều hướng',
  'home.quick-links.session-mode': 'Chế độ phiên',
  'home.quick-links.economic-calendar': 'Lịch kinh tế',
  'home.quick-links.move-above':
    'Di chuyển các liên kết nhanh phía trên các tiện ích',
  'home.quick-links.move-below':
    'Di chuyển các liên kết nhanh bên dưới các widget',
  'home.widget-selector.title': 'Thêm vào Trang chủ',
  'home.widget-selector.subtitle':
    'Duyệt widget qua bản xem trước và nhấp vào một widget để thêm vào Trang chủ.',
  'home.widget-selector.sample-note.title': 'Kế hoạch giao dịch',
  'home.widget-selector.sample-note.intro':
    'Chỉ giao dịch setup A+ tại các mức giá quan trọng. Tối đa 3 lệnh mỗi ngày.',
  'home.widget-selector.sample-note.checklist': 'Danh sách kiểm tra',
  'home.widget-selector.sample-note.task.calendar': 'Xem lịch kinh tế',
  'home.widget-selector.sample-note.task.levels':
    'Đánh dấu các mức quan trọng trên biểu đồ',
  'home.widget-selector.sample-note.task.max-loss':
    'Đặt mức lỗ tối đa trong ngày',
  'home.widget-selector.sample-note.task.journal': 'Ghi nhật ký lệnh đầu tiên',
  'home.widget-selector.tab.performance': 'Hiệu suất',
  'home.widget-selector.tab.accounts': 'Tài khoản',
  'home.widget-selector.tab.workflow': 'Quy trình',
  'home.widget-selector.section.quick-links': 'Liên kết Nhanh',
  'home.widget-selector.restore': 'khôi phục',
  'home.widget-selector.add-shortcut': 'Thêm lối tắt tài khoản/thiết lập',
  'home.period.month': 'Tháng',
  'home.period.week': 'Tuần',
  'home.period.custom': 'Khoảng tùy chỉnh',
  'home.period.invalid-range': 'Ngày kết thúc phải bằng hoặc sau ngày bắt đầu.',
  'date-input.error.day': 'Ngày phải nằm trong khoảng từ 1 đến {max}.',
  'date-input.error.invalid': 'Vui lòng nhập ngày hợp lệ',
  'date-input.error.month': 'Tháng phải nằm trong khoảng từ 1 đến 12.',
  'date-input.error.year': 'Dùng YY (2000–2099) hoặc YYYY (1000–9999).',
  'home.period.quarter': 'Quý',
  'home.period.year': 'Năm',
  'home.period.lifetime': 'Toàn bộ thời gian',

  'home.aria.filter-trade-types': 'Lọc các loại giao dịch',
  'home.aria.open-settings': 'Mở cài đặt Journalit',
  'home.aria.save-layout': 'Lưu bố cục',
  'home.aria.customize': 'Tùy chỉnh',
  'home.button.add-widget': 'Thêm tiện ích',

  'home.greeting.welcome': 'Chào mừng đến với Journalit!',
  'home.greeting.hey': 'Chào',
  'home.greeting.nightowl': 'Này cú đêm',
  'home.greeting.still-up': 'vẫn còn dậy à?',
  'home.greeting.late-night': 'phiên họp đêm khuya?',
  'home.greeting.midnight-oil': 'đốt dầu lúc nửa đêm?',
  'home.greeting.good-morning': 'Chào buổi sáng',
  'home.greeting.rise-and-shine': 'Vươn lên và tỏa sáng',
  'home.greeting.morning-trader': 'Chào buổi sáng',
  'home.greeting.ready-conquer': 'sẵn sàng chinh phục ngày mới chưa?',
  'home.greeting.fresh-start': 'Khởi đầu mới',
  'home.greeting.good-afternoon': 'Chào buổi chiều',
  'home.greeting.day-going-well': 'Hy vọng ngày của bạn sẽ diễn ra tốt đẹp',
  'home.greeting.afternoon-checkin': 'Nhận phòng buổi chiều',
  'home.greeting.midday-momentum': 'Động lực giữa trưa',
  'home.greeting.hows-it-going': 'mọi chuyện thế nào rồi?',
  'home.greeting.good-evening': 'Buổi tối vui vẻ',
  'home.greeting.winding-down': 'sắp kết thúc?',
  'home.greeting.evening-review': 'Đánh giá buổi tối',
  'home.greeting.how-did-today-go': 'ngày hôm nay diễn ra thế nào?',
  'home.greeting.time-to-reflect': 'Thời gian để phản ánh',
  'home.greeting.welcome-back': 'Chào mừng trở lại',
  'home.greeting.name-placeholder': 'Tên của bạn',
  'home.greeting.edit-name-aria': '{name}. Chỉnh sửa tên hiển thị',
  'home.greeting.hey-there': 'Này đằng kia',
  'home.greeting.good-to-see-you': 'Rất vui được gặp bạn',
  'home.subtitle.first-time': 'Hãy bắt đầu hành trình giao dịch của bạn',
  'home.subtitle.see-how-doing': 'Hãy xem bạn đang làm như thế nào',
  'home.subtitle.elevate-trading': 'Đã đến lúc nâng tầm giao dịch của bạn',
  'home.subtitle.journey-continues':
    'Hành trình giao dịch của bạn vẫn tiếp tục',
  'home.subtitle.check-progress': 'Hãy kiểm tra sự tiến bộ của bạn',
  'home.subtitle.ready-elevate': 'Sẵn sàng để nâng cao giao dịch của bạn?',
  'home.subtitle.agenda-today': 'Chương trình nghị sự hôm nay có gì?',
  'home.subtitle.trading-going': 'Giao dịch của bạn thế nào rồi?',
  'home.grid.error.title': 'Lỗi bố cục lưới',
  'home.grid.error.message': 'Lỗi: {error}',
  'home.grid.error.retry': 'Thử lại',
  'home.grid.widget.remove-aria': 'Xóa tiện ích',
  'home.grid.widget.unknown-type': 'Loại tiện ích không xác định: {widgetId}',
  'home.widget.unreviewed.all-reviewed': 'Tất cả các giao dịch được xem xét',
  'home.widget.unreviewed.title-review': 'Mở Nhật ký giao dịch để xem lại',
  'home.widget.unreviewed.need-review.one':
    'Đánh giá nhu cầu giao dịch {count}',
  'home.widget.unreviewed.need-review.few':
    '{count} giao dịch cần được xem xét',
  'home.widget.unreviewed.need-review.many':
    '{count} giao dịch cần được xem xét',
  'home.widget.unreviewed.need-review.other':
    '{count} giao dịch cần được xem xét',
  'home.widget.unreviewed.today': '{count} hôm nay',
  'home.widget.unreviewed.this-week': '{count} tuần này',
  'home.widget.embedded-note.title': 'Ghi chú nhúng',
  'home.widget.embedded-note.select-note': 'Chọn một ghi chú',
  'home.widget.embedded-note.search-placeholder': 'Tìm kiếm ghi chú...',
  'home.widget.embedded-note.no-notes': 'Không tìm thấy ghi chú nào',

  'home.widget.embedded-note.open-note': 'Bấm để mở ghi chú',
  'home.widget.embedded-note.change-note': 'Thay đổi ghi chú',
  'home.widget.embedded-note.error.not-found': 'Không tìm thấy tệp: {path}',
  'home.widget.embedded-note.error.load-failed':
    'Không tải được nội dung ghi chú',
  'home.widget.embedded-note.error.deleted': 'Tệp nguồn đã bị xóa',
  'home.widget.goals-progress.type.pnl': 'Mục tiêu P&L',
  'home.widget.goals-progress.type.trades-logged': 'Số lượng giao dịch',
  'home.widget.goals-progress.type.win-rate': 'Tỷ lệ thắng',
  'home.widget.goals-progress.period.daily': 'Hằng ngày',
  'home.widget.goals-progress.period.weekly': 'hàng tuần',
  'home.widget.goals-progress.period.monthly': 'hàng tháng',
  'home.widget.goals-progress.period-label.today': 'Hôm nay',
  'home.widget.goals-progress.period-label.this-week': 'tuần này',
  'home.widget.goals-progress.period-label.this-month': 'tháng này',
  'home.widget.goals-progress.period-label.total': 'tổng cộng',
  'home.widget.goals-progress.trades-count': '{count} giao dịch',
  'home.widget.goals-progress.set-goal': 'Đặt mục tiêu',
  'home.widget.goals-progress.target': 'Mục tiêu',
  'home.widget.goals-progress.use-r-multiples': 'Sử dụng bội số R',
  'home.widget.goals-progress.account-aware': 'Mục tiêu theo tài khoản',
  'home.widget.goals-progress.no-target-selected':
    'Không có mục tiêu cho tài khoản đã chọn',
  'home.widget.goals-progress.configured-for': 'Đã cấu hình cho {accounts}',
  'home.widget.goals-progress.add-account': 'Thêm tài khoản',
  'home.widget.goals-progress.click-to-set': 'Bấm để đặt mục tiêu',
  'home.widget.goals-progress.header.pnl': 'Mục tiêu P&L',
  'home.widget.goals-progress.header.trades': 'Mục tiêu giao dịch',
  'home.widget.goals-progress.header.win-rate': 'Mục tiêu tỷ lệ thắng',
  'home.widget.goals-progress.of-target': 'của {target} {period}',
  'home.widget.goals-progress.complete-100': 'Hoàn thành 100%',
  'home.widget.goals-progress.complete-percent': 'Đã hoàn thành {percent}%',
  'home.widget.goals-progress.goal-reached': 'Đã đạt được mục tiêu',
  'home.widget.goals-progress.aria.save-goal': 'Lưu mục tiêu',
  'home.widget.goals-progress.aria.set-goal': 'Đặt mục tiêu',
  'home.widget.goals-progress.aria.change-goal': 'Bấm để thay đổi mục tiêu',
  'home.widget.goals-progress.type.profit-factor': 'Profit factor',
  'home.widget.goals-progress.type.expectancy': 'Kỳ vọng',
  'home.widget.goals-progress.type.max-drawdown': 'Sụt giảm tối đa',
  'home.widget.goals-progress.period.sessions': 'Phiên',
  'home.widget.goals-progress.period.lifetime': 'Toàn thời gian',
  'home.widget.goals-progress.period-label.sessions.one':
    'trong {count} phiên gần nhất',
  'home.widget.goals-progress.period-label.sessions.few':
    'trong {count} phiên gần nhất',
  'home.widget.goals-progress.period-label.sessions.many':
    'trong {count} phiên gần nhất',
  'home.widget.goals-progress.period-label.sessions.other':
    'trong {count} phiên gần nhất',
  'home.widget.goals-progress.field.metric': 'Chỉ số',
  'home.widget.goals-progress.field.rule': 'Quy tắc',
  'home.widget.goals-progress.field.limit': 'Giới hạn',
  'home.widget.goals-progress.field.targets': 'Mục tiêu',
  'home.widget.goals-progress.field.limits': 'Giới hạn',
  'home.widget.goals-progress.field.period': 'Kỳ',
  'home.widget.goals-progress.field.last': 'Gần nhất',
  'home.widget.goals-progress.field.sessions-unit': 'phiên',
  'home.widget.goals-progress.direction.at-least': 'Ít nhất',
  'home.widget.goals-progress.direction.at-most': 'Nhiều nhất',
  'home.widget.goals-progress.aria.account-target': 'Mục tiêu của {account}',
  'home.widget.goals-progress.aria.remove-account': 'Xóa {account}',
  'home.widget.goals-progress.header.profit-factor': 'Mục tiêu profit factor',
  'home.widget.goals-progress.header.expectancy': 'Mục tiêu kỳ vọng',
  'home.widget.goals-progress.header.max-drawdown': 'Mục tiêu sụt giảm',
  'home.widget.goals-progress.header.limit.pnl': 'Giới hạn P&L',
  'home.widget.goals-progress.header.limit.trades': 'Giới hạn giao dịch',
  'home.widget.goals-progress.header.limit.win-rate': 'Giới hạn tỷ lệ thắng',
  'home.widget.goals-progress.header.limit.profit-factor':
    'Giới hạn profit factor',
  'home.widget.goals-progress.header.limit.expectancy': 'Giới hạn kỳ vọng',
  'home.widget.goals-progress.header.limit.max-drawdown': 'Giới hạn sụt giảm',
  'home.widget.goals-progress.of-limit': 'trên giới hạn {target} {period}',
  'home.widget.goals-progress.limit-used': 'Đã dùng {percent}% giới hạn',
  'home.widget.goals-progress.over-limit': 'Vượt giới hạn',
  'home.widget.goals-progress.limit-exceeded': 'Đã vượt giới hạn',
  'home.widget.best-hours.title': 'Giờ tốt nhất',
  'home.widget.best-hours.no-data': 'Không có dữ liệu giao dịch',
  'home.widget.best-hours.trades-count': '{count} giao dịch',
  'home.widget.best-hours.win-rate': '{rate}% thắng',
  'home.widget.best-hours.win-rate-na': 'Chưa có tỷ lệ thắng',
  'home.widget.best-hours.days-count': '{count} ngày',
  'home.widget.best-hours.avg-per-trade': 'TB/giao dịch',

  'home.widget.best-hours.hidden': 'Đã ẩn',
  'home.widget.best-hours.hidden-detail': 'Chế độ riêng tư',
  'home.widget.best-hours.no-positive-window': 'Chưa có khung dương',
  'home.widget.best-hours.insufficient-history': 'Cần thêm dữ liệu',
  'home.widget.best-hours.sample-requirement': '{count}/2 khung đã có mẫu',
  'home.widget.best-hours.developing': 'đang hình thành',
  'home.widget.best-hours.no-positive-detail': 'Các khung đủ mẫu đang âm',

  'home.widget.aum.title': 'AUM',
  'home.widget.aum.current-trend': 'Hiện tại · xu hướng 30 ngày',
  'home.widget.aum.period.month': 'Tháng này',
  'home.widget.aum.period.quarter': 'Quý này',
  'home.widget.aum.period.year': 'Năm nay',
  'home.widget.aum.period.all': 'Tất cả',
  'home.widget.aum.unable-to-load': 'Không thể tải',
  'home.widget.aum.no-accounts': 'Không có tài khoản',
  'home.widget.aum.account-count': 'Tài khoản {count}',
  'home.widget.aum.account-count-plural': 'Tài khoản {count}',
  'home.widget.streak.title': 'Vệt',
  'home.widget.streak.period.ever': 'bao giờ',
  'home.widget.streak.win': 'thắng',
  'home.widget.streak.wins': 'thắng',
  'home.widget.streak.loss': 'lỗ',
  'home.widget.streak.losses': 'lệnh thua',
  'home.widget.streak.in-a-row': 'liên tiếp',
  'home.widget.streak.no-active': 'không có vệt hoạt động',
  'home.widget.streak.start-trading': 'bắt đầu giao dịch để xây dựng chuỗi',
  'home.widget.streak.best-streak': 'kỷ lục tốt nhất của bạn {period}',
  'home.widget.streak.above-average': 'trên {period} trung bình của bạn',
  'home.widget.streak.stay-focused': 'hãy tập trung, tiếp tục',
  'home.widget.streak.keep-going': 'cứ tiếp tục đi',
  'home.widget.streak.good-start': 'khởi đầu tốt',
  'home.widget.streak.pause': 'tạm dừng trước giao dịch tiếp theo của bạn',
  'home.widget.streak.review': 'xem xét trước giao dịch tiếp theo',
  'home.widget.streak.losses-process': 'tổn thất là một phần của quá trình',
  'home.widget.streak.best': 'tốt nhất',
  'home.widget.streak.avg': 'trung bình',
  'home.widget.drawdown.title': 'Giới hạn drawdown',
  'home.widget.drawdown.breached': 'vi phạm',
  'home.widget.drawdown.remaining': 'còn lại',
  'home.widget.drawdown.unable-to-load': 'Không thể tải',
  'home.widget.drawdown.no-accounts': 'Không có tài khoản nào có giới hạn',
  'form.ideal-exit.title': 'Thoát lệnh lý tưởng',

  'form.ideal-exit.price': 'Giá lý tưởng',
  'form.ideal-exit.size': 'Khối lượng',
  'form.ideal-exit.remove': 'Xóa thoát lý tưởng',

  'form.ideal-exit.copy-actual': 'Sao chép thoát thực tế',

  'form.ideal-exit.tooltip':
    'Ghi lại kế hoạch thoát lệnh hindsight mà bạn muốn đã thực hiện. Hỗ trợ thoát từng phần để đánh giá.',
  'form.ideal-exit.empty': 'Chưa có thoát lý tưởng',
  'form.unrealized.title': 'Ảnh chụp vị thế đang mở',
  'form.unrealized.tooltip':
    'Ghi lại giá thị trường hiện tại của vị thế đang mở để theo dõi lãi/lỗ chưa thực hiện. Ảnh chụp sẽ tự động bị xóa khi giao dịch đóng.',
  'form.unrealized.price': 'Giá ảnh chụp',
  'form.unrealized.time': 'Thời điểm ảnh chụp',
  'form.unrealized.preview': 'Lãi/Lỗ chưa thực hiện',
  'form.unrealized.captured': 'Đã ghi {time}',
  'form.layout.item.unrealized-snapshot-desc':
    'Theo dõi lãi/lỗ chưa thực hiện của vị thế đang mở.',
  'trade.validation.unrealized-snapshot-price-non-negative':
    'Giá ảnh chụp phải bằng hoặc lớn hơn 0',
  'trade.validation.unrealized-snapshot-open-position-required':
    'Thời điểm chụp nhanh phải nằm trong thời gian vị thế đang mở.',
  'home.widget.profit-target.title': 'Mục tiêu lợi nhuận',
  'home.widget.profit-target.achieved': 'Đạt',
  'home.widget.profit-target.remaining': 'còn lại',
  'home.widget.profit-target.unable-to-load': 'Không thể tải',
  'home.widget.profit-target.no-accounts': 'Không có tài khoản nào có mục tiêu',
  'home.widget.account-progress.configure-aria': 'Chọn tài khoản cho {widget}',
  'home.widget.account-progress.config-title': 'Tài khoản hiển thị',
  'home.widget.account-progress.mode.automatic': 'Tự động',
  'home.widget.account-progress.mode.selected': 'Chọn tài khoản',
  'home.widget.account-progress.automatic-drawdown': 'Drawdown cao nhất trước.',
  'home.widget.account-progress.automatic-profit-target':
    'Gần mục tiêu nhất trước.',
  'home.widget.account-progress.max-label': 'Hiển thị tối đa',
  'home.widget.account-progress.max-all': 'Tất cả',
  'home.widget.account-progress.select-hint': 'Chọn bao nhiêu tùy thích.',
  'home.widget.account-progress.no-eligible': 'Chưa có tài khoản nào để chọn.',
  'home.widget.account-progress.none-selected':
    'Chưa chọn tài khoản. Nhấp để chọn.',
  'home.widget.account-progress.search': 'Tìm tài khoản',
  'home.widget.account-progress.select-all': 'Tất cả',
  'home.widget.account-progress.select-none': 'Không',
  'home.widget.account-progress.select-all-aria':
    'Chọn tất cả tài khoản đang hiển thị',
  'home.widget.account-progress.select-none-aria':
    'Bỏ chọn tài khoản đang hiển thị',
  'home.widget.account-progress.no-match': 'Không có tài khoản phù hợp.',
  'home.widget.account-progress.none-available':
    'Không thể hiển thị tài khoản nào đã chọn. Nhấp để chọn tài khoản khác.',
  'home.widget.eval-roi.title': 'ROI đánh giá',
  'home.widget.eval-roi.unable-to-load': 'Không thể tải',
  'home.widget.eval-roi.no-challenges': 'Không có prop challenge',
  'home.widget.eval-roi.challenge-count': '{count} đánh giá',
  'home.widget.eval-roi.challenge-count-plural': '{count} đánh giá',
  'home.widget.eval-roi.net': 'Ròng',
  'home.widget.eval-roi.spent': 'Đã chi',
  'home.widget.eval-roi.break-even': 'Hòa vốn',
  'home.widget.challenge-alerts.title': 'Cảnh báo challenge',
  'home.widget.challenge-alerts.unable-to-load':
    'Không thể kiểm tra cảnh báo thử thách',
  'home.widget.challenge-alerts.empty': 'Không có cảnh báo',
  'home.widget.challenge-alerts.count': '{count} cảnh báo',
  'home.widget.challenge-alerts.count-plural': '{count} cảnh báo',
  'home.widget.challenge-alerts.more': '+{count} nữa',
  'home.widget.challenge-alerts.kind.failed': 'Thất bại',
  'home.widget.challenge-alerts.kind.target': 'Đạt mục tiêu',
  'home.widget.challenge-alerts.kind.passed': 'Vượt qua',
  'home.widget.challenge-alerts.kind.payout': 'Sẵn sàng rút',
  'home.widget.challenge-alerts.kind.lost': 'Không còn đủ điều kiện rút',
  'home.widget.challenge-alerts.kind.unknown-account': 'Tài khoản mới {label}',
  'home.widget.eval-roi.roi-aria': 'Lợi nhuận trên chi phí đánh giá',
  'home.widget.recent.title': 'Gần đây',
  'home.widget.recent.unknown': 'Không xác định',
  'home.widget.recent.just-now': 'Vừa rồi',
  'home.widget.recent.minutes-ago': '{minutes}m trước',
  'home.widget.recent.hours-ago': '{hours}h trước',
  'home.widget.recent.days-ago': '{days}d trước',
  'home.widget.recent.no-items': 'Chưa có mục nào gần đây',
  'home.widget.recent.hint': 'Mở tệp hoặc dạng xem để xem chúng ở đây',
  'home.widget.top-breakdown.title': '{dimension} hàng đầu',
  'home.widget.top-breakdown.configure-title': 'Tùy chỉnh {dimension} hàng đầu',
  'home.widget.top-breakdown.aria.customize':
    'Nhấp để tùy chỉnh {dimension} hàng đầu',

  'home.widget.setups.trades-count': '{count} giao dịch',
  'home.widget.setups.win-rate': 'Tỷ lệ thắng {rate}%',
  'home.widget.weekly.title': 'Tuần này',
  'home.widget.weekly.no-trades': 'chưa có giao dịch nào trong tuần này',
  'home.widget.weekly.breakeven': 'đang hòa vốn trong tuần này',
  'home.widget.weekly.losing-days': '{count} thua ngày liên tiếp',
  'home.widget.weekly.winning-days': '{count} ngày chiến thắng liên tiếp',
  'home.widget.weekly.above-average': 'trên mức trung bình hàng tuần của bạn',
  'home.widget.weekly.below-average': 'dưới mức trung bình hàng tuần của bạn',
  'home.widget.weekly.better-than-last': 'tốt hơn tuần trước',
  'home.widget.weekly.slower-than-last': 'chậm hơn tuần trước',
  'home.widget.weekly.on-track': 'đi đúng hướng trong tuần này',
  'home.widget.weekly.room-to-recover': 'phòng để phục hồi',
  'home.widget.weekly.solid-start': 'đầu tuần vững vàng',
  'home.widget.weekly.early-in-week': 'đầu tuần',
  'home.widget.weekly.no-trade-data': 'Không có dữ liệu giao dịch',
  'home.widget.weekly.trade': 'giao dịch',
  'home.widget.weekly.trades': 'giao dịch',
  'home.widget.weekly.no-trades-tooltip': 'không có giao dịch',
  'home.widget.heatmap.last-3-months': '3 tháng qua',
  'home.widget.heatmap.last-6-months': '6 tháng qua',
  'home.widget.heatmap.year-activity': 'Hoạt động {year}',
  'home.widget.heatmap.select-year': 'Chọn năm',
  'home.widget.heatmap.close-selector': 'Đóng bộ chọn năm',
  'calendar.weekday.mon': 'T2',
  'calendar.weekday.tue': 'T3',
  'calendar.weekday.wed': 'T4',
  'calendar.weekday.thu': 'T5',
  'calendar.weekday.fri': 'T6',
  'calendar.weekday.sat': 'T7',
  'calendar.weekday.sun': 'CN',
  'calendar.pnl': 'P&L',
  'calendar.week': 'TUẦN',
  'calendar.trade': 'Giao dịch {count}',
  'calendar.trades': '{count} giao dịch',
  'calendar.missed': '{count} bị lỡ',
  'calendar.trades-short': '{count}GD',
  'calendar.missed-short': '{count}L',
  'calendar.reviewed': 'Đã đánh giá',
  'calendar.month.january': 'Tháng 1',
  'calendar.month.february': 'Tháng 2',
  'calendar.month.march': 'Tháng 3',
  'calendar.month.april': 'Tháng 4',
  'calendar.month.june': 'Tháng 6',
  'calendar.month.july': 'Tháng 7',
  'calendar.month.august': 'Tháng 8',
  'calendar.month.september': 'Tháng 9',
  'calendar.month.october': 'Tháng 10',
  'calendar.month.november': 'Tháng 11',
  'calendar.month.december': 'Tháng 12',

  'filter.modal.no-setup': 'Không cần thiết lập',
  'filter.modal.no-tags': 'Không có thẻ',
  'filter.modal.no-mistakes': 'Không có sai lầm',
  'filter.modal.type.regular': 'Thường',
  'filter.modal.type.backtest': 'Giao dịch backtest',
  'filter.summary.regular-trades': 'Thường',

  'filter.modal.review-status.reviewed': 'Đã đánh giá',
  'filter.modal.review-status.unreviewed': 'Chưa đánh giá',
  'filter.modal.direction.long-call': 'Long/Quyền chọn mua',
  'filter.modal.direction.short-put': 'Short/Quyền chọn bán',
  'filter.modal.section.custom-fields': 'Trường tùy chỉnh',
  'filter.modal.custom-field.none-available': 'Không có giá trị nào',
  'widget.checklist.title': 'Danh sách kiểm tra DRC',
  'widget.checklist.weekly-title': 'Danh sách kiểm tra hàng tuần',
  'widget.checklist.tooltip.day-only':
    'Các mục được thêm vào đây chỉ áp dụng cho ngày này.',
  'widget.checklist.tooltip.weekly':
    'Các mặt hàng được thêm vào đây chỉ áp dụng trong tuần này.',
  'widget.checklist.tooltip.settings-link':
    'Đối với các mục định kỳ trên tất cả DRC mới, hãy đi tới Cài đặt > Đánh giá.',
  'widget.checklist.tooltip.weekly-settings-link':
    'Đối với các mục định kỳ trên tất cả các bài đánh giá mới hàng tuần, hãy đi tới Cài đặt > Bài đánh giá.',
  'widget.checklist.completed': 'hoàn thành',
  'widget.checklist.edit-item': 'Chỉnh sửa mục',
  'widget.checklist.delete-item': 'Xóa mục',
  'widget.checklist.empty.preview':
    'Không có mục danh sách kiểm tra nào được định cấu hình',
  'widget.checklist.empty.add-one':
    'Không có mục danh sách kiểm tra. Thêm một cái bên dưới.',
  'widget.checklist.placeholder': 'Thêm một mục danh sách kiểm tra mới...',
  'widget.checklist.invalid-context':
    "Tiện ích danh sách kiểm tra yêu cầu ghi chú DRC hoặc Weekly Review (frontmatter type: 'drc' hoặc 'weekly-review')",
  'widget.session-mistakes.title': 'Lỗi phiên',
  'widget.session-mistakes.subtitle':
    'Ghi lại lỗi một lần trong phiên thay vì lặp lại chúng trong mỗi giao dịch.',

  'widget.session-mistakes.placeholder': 'Chọn hoặc tạo ra lỗi',
  'widget.session-mistakes.empty': 'Không có lỗi phiên nào được ghi lại',

  'widget.day-trade-fields.name': 'Trường giao dịch trong ngày',
  'widget.day-trade-fields.description':
    'Trường áp dụng cho mọi giao dịch trong ngày',
  'widget.day-trade-fields.title': 'Trường giao dịch trong ngày',
  'widget.day-trade-fields.mistakes': 'Lỗi',
  'widget.day-trade-fields.tags': 'Thẻ',
  'widget.day-trade-fields.not-set': 'Chưa đặt',
  'widget.day-trade-fields.apply.one': 'Áp dụng cho {count} giao dịch',
  'widget.day-trade-fields.apply.few': 'Áp dụng cho {count} giao dịch',
  'widget.day-trade-fields.apply.many': 'Áp dụng cho {count} giao dịch',
  'widget.day-trade-fields.apply.other': 'Áp dụng cho {count} giao dịch',
  'widget.day-trade-fields.add-field': 'Thêm trường',
  'widget.day-trade-fields.empty':
    'Đặt một trường một lần và nó áp dụng cho mọi giao dịch trong ngày này, kể cả các giao dịch sau đó.',
  'widget.day-trade-fields.invalid-context':
    "Widget Trường giao dịch trong ngày cần ghi chú DRC (frontmatter type: 'drc')",
  'widget.day-trade-fields.notice-updated.one': 'Đã cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-updated.few': 'Đã cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-updated.many':
    'Đã cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-updated.other':
    'Đã cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-failed.one':
    'Không thể cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-failed.few':
    'Không thể cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-failed.many':
    'Không thể cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-failed.other':
    'Không thể cập nhật {count} giao dịch',
  'widget.day-trade-fields.notice-save-failed':
    'Không thể lưu trường trong ngày',
  'widget.day-trade-fields.notice-conflict':
    'Các trường giao dịch trong ngày đã thay đổi ở chế độ xem khác. Hãy xem lại và áp dụng lại.',
  'widget.day-trade-fields.retry': 'Thử lại',
  'widget.session-mistakes.invalid-context':
    "Tiện ích Lỗi phiên yêu cầu ghi chú DRC (frontmatter type: 'drc')",
  'widget.directional-pnl.title.long': 'P&L lệnh Long',
  'widget.directional-pnl.title.short': 'P&L lệnh Short',
  'widget.directional-pnl.empty.not-enough':
    'Không đủ giao dịch để phân tích định hướng',
  'widget.directional-pnl.empty.no-closed':
    'Không có giao dịch đóng trong thời gian này',
  'widget.directional-pnl.empty.no-long':
    'Không có vị thế Long đã đóng trong thời gian này',
  'widget.directional-pnl.empty.no-short':
    'Không có vị thế Short đã đóng trong thời gian này',
  'widget.directional-drawdown.title.long': 'Drawdown lệnh Long',
  'widget.directional-drawdown.title.short': 'Drawdown lệnh Short',
  'widget.directional-drawdown.empty.not-enough':
    'Không đủ giao dịch đóng để phân tích định hướng',
  'widget.directional-drawdown.empty.no-closed':
    'Không có giao dịch định hướng đóng trong giai đoạn này',
  'widget.directional-drawdown.empty.no-long':
    'Không có vị thế Long đã đóng trong khoảng thời gian này',
  'widget.directional-drawdown.empty.no-short':
    'Không có vị thế Short đã đóng trong thời gian này',
  'widget.missed-trades.title': 'Giao dịch bị bỏ lỡ',
  'widget.missed-trades.add-button': 'Thêm vào',
  'widget.missed-trades.add-aria': 'Thêm giao dịch bị bỏ lỡ',

  'widget.missed-trades.additional-setups': 'Setup bổ sung:',
  'widget.missed-trades.no-trades-today': 'Không có hôm nay',
  'widget.missed-trades.no-trades-week':
    'Không có giao dịch bị bỏ lỡ trong tuần này',
  'widget.missed-trades.invalid-context':
    'Tiện ích Giao dịch bị bỏ lỡ chỉ khả dụng trong ghi chú đánh giá hàng tuần và DRC.',
  'widget.missed-trades.error-no-date':
    'Không thể xác định ngày cho giao dịch bị bỏ lỡ mới',
  'widget.missed-trades.error-open-form':
    'Không thể mở biểu mẫu giao dịch bị bỏ lỡ',
  'widget.backtest-trades.empty':
    'Không có giao dịch backtest trong giai đoạn này',
  'widget.trade-table.column.images': 'Ảnh',
  'widget.trade-table.column.date': 'Ngày',
  'widget.trade-table.column.entry': 'Giá vào lệnh',
  'widget.trade-table.column.ticker': 'Mã giao dịch',
  'widget.trade-table.column.account': 'Tài khoản',
  'widget.trade-table.column.pnl': 'P&L',
  'widget.trade-table.column.direction': 'Hướng',
  'widget.trade-table.column.setups': 'Setup',
  'widget.trade-table.column.mistakes': 'Sai lầm',
  'widget.trade-table.empty': 'Không có giao dịch trong thời gian này',
  'widget.trade-table.status.open': 'MỞ',
  'widget.trade-table.na': 'không áp dụng',
  'widget.trade-table.unknown': 'Không xác định',

  'widget.trade-table.image-alt': 'Giao dịch xem trước {id}',
  'widget.trade-table.fullscreen-title': 'Giao dịch hình ảnh {id}',
  'widget.trade-table.fullscreen-alt': 'Giao dịch Hình ảnh {id} {index}',
  'widget.trade-table.duration.days-hours': '{days}d {hours}h',
  'widget.trade-table.duration.hours-mins': '{hours}h {mins}m',
  'widget.trade-table.duration.mins': '{mins}m',
  'widget.trade-table.pagination.showing':
    'Hiển thị {start}-{end} của các giao dịch {total}',
  'widget.trade-table.pagination.prev': '← Trước đó',
  'widget.trade-table.pagination.next': 'Tiếp theo →',
  'widget.trade-table.pagination.page': 'Trang {current} của {total}',
  'widget.pagination.showing': 'Hiển thị {start}-{end} của {total} {items}',
  'widget.pagination.prev': 'Trước',
  'widget.pagination.next': 'Kế tiếp',
  'widget.pagination.page': 'Trang {current} của {total}',

  'widget.empty.no-data': 'Không có sẵn dữ liệu',
  'widget.empty.no-trades': 'Không có giao dịch trong thời gian này',
  'widget.empty.no-closed-trades':
    'Không có giao dịch đóng trong thời gian này',
  'widget.empty.no-daily-data':
    'Không có dữ liệu hàng ngày trong khoảng thời gian này',
  'widget.empty.no-weekly-data':
    'Không có dữ liệu hàng tuần trong khoảng thời gian này',
  'widget.empty.no-monthly-data':
    'Không có dữ liệu hàng tháng trong khoảng thời gian này',
  'widget.empty.no-quarterly-data':
    'Không có dữ liệu hàng quý cho giai đoạn này',
  'widget.empty.no-tag-data': 'Không có dữ liệu thẻ cho giai đoạn này',
  'widget.empty.no-setup-data':
    'Không có dữ liệu thiết lập có sẵn trong khoảng thời gian này',
  'widget.empty.no-mental-game-data':
    'Không có dữ liệu trò chơi trí tuệ nào cho {period}',
  'widget.empty.no-technical-game-data':
    'Không có dữ liệu kỹ thuật trò chơi nào cho {period}',
  'widget.invalid-context.title': 'Ngữ cảnh không hợp lệ',
  'widget.invalid-context.default':
    'Tiện ích {widgetType} này yêu cầu đánh giá hoặc ghi chú giao dịch',
  'widget.invalid-context.monthly-quarterly-yearly':
    'Tiện ích này chỉ khả dụng trong các đánh giá hàng tháng, hàng quý và hàng năm',
  'widget.invalid-context.weekly-monthly-quarterly-yearly':
    'Tiện ích này chỉ khả dụng trong các đánh giá hàng tuần, hàng tháng, hàng quý và hàng năm',
  'widget.invalid-context.quarterly-yearly':
    'Tiện ích này chỉ khả dụng trong các đánh giá hàng quý và hàng năm',
  'widget.invalid-context.yearly-only':
    'Tiện ích này chỉ có sẵn trong Đánh giá hàng năm',
  'widget.invalid-context.monthly-only':
    'Tiện ích này chỉ có sẵn trong Đánh giá hàng tháng',
  'widget.invalid-context.weekly-monthly':
    'Tiện ích này chỉ có sẵn trong các bài đánh giá hàng tuần và hàng tháng',
  'widget.invalid-context.review-note':
    'Tiện ích này yêu cầu DRC, Đánh giá hàng tuần, Đánh giá hàng tháng, Đánh giá hàng quý hoặc Ghi chú Đánh giá hàng năm',
  'widget.key-levels.title': 'Cấp độ chính',
  'widget.key-levels.support': 'Ủng hộ',
  'widget.key-levels.resistance': 'Sức chống cự',
  'widget.key-levels.no-levels': 'Không có cấp độ nào được xác định',
  'widget.key-levels.price-placeholder': 'Giá...',
  'widget.key-levels.select-importance': 'Chọn tầm quan trọng',
  'widget.key-levels.remove-level': 'Xóa cấp độ',
  'widget.key-levels.invalid-context':
    'Tiện ích Cấp độ chính yêu cầu DRC, ghi chú đánh giá hàng tuần hoặc ghi chú đánh giá hàng tháng',
  'widget.key-levels.source.weekly': 'hàng tuần',
  'widget.key-levels.source.monthly': 'hàng tháng',
  'widget.key-levels.open-source-review': 'Mở bài đánh giá {label}',
  'widget.key-levels.importance.none': 'Không có',
  'widget.key-levels.importance.high': 'Cao',
  'widget.key-levels.importance.medium': 'Trung bình',
  'widget.key-levels.importance.low': 'Thấp',
  'widget.key-levels.no-group': 'Không nhóm',
  'widget.key-levels.groups.add': 'Nhóm',
  'widget.key-levels.groups.new': 'Nhóm mới',
  'widget.key-levels.groups.name': 'Tên nhóm',
  'widget.key-levels.groups.options': 'Tùy chọn cho {name}',
  'widget.key-levels.groups.rename': 'Đổi tên',
  'widget.key-levels.groups.move-left': 'Chuyển sang trái',
  'widget.key-levels.groups.move-right': 'Chuyển sang phải',
  'widget.key-levels.groups.delete': 'Xóa nhóm',
  'widget.key-levels.groups.delete-title': 'Xóa “{name}”?',
  'widget.key-levels.groups.delete-message':
    'Các mức của nhóm trong ghi chú này ({count}) sẽ bị xóa.',
  'widget.key-levels.groups.all': 'Tất cả {count}',
  'widget.key-levels.groups.name-taken': 'Đã có nhóm tên “{name}”.',
  'widget.key-levels.groups.changed':
    'Widget mức giá quan trọng này đã thay đổi trong ghi chú. Hãy thử lại.',
  'manual-drawdown.notice.deleted': 'Đã xóa ảnh chụp nhanh',
  'manual-drawdown.notice.updated': 'Đã cập nhật ảnh chụp nhanh',
  'manual-drawdown.notice.added': 'Đã thêm ảnh chụp nhanh',
  'manual-drawdown.validation.date-required': 'Ngày là bắt buộc',
  'manual-drawdown.validation.invalid-date': 'Vui lòng nhập ngày hợp lệ',
  'manual-drawdown.validation.future-date': 'Ngày không thể trong tương lai',
  'manual-drawdown.validation.limit-required': 'Cần có giới hạn drawdown',
  'manual-drawdown.validation.limit-positive':
    'Giới hạn drawdown phải là số dương',
  'manual-drawdown.validation.duplicate-date':
    'Đã có ảnh chụp nhanh cho ngày này. Vui lòng chọn một ngày khác hoặc chỉnh sửa ngày hiện tại.',
  'manual-drawdown.section.recorded': 'Ảnh chụp nhanh đã ghi',
  'manual-drawdown.table.date': 'Ngày',
  'manual-drawdown.table.limit': 'Giới hạn drawdown',
  'manual-drawdown.table.note': 'Ghi chú',
  'manual-drawdown.table.actions': 'hành động',
  'manual-drawdown.button.editing': 'Chỉnh sửa',
  'manual-drawdown.button.edit': 'Biên tập',
  'manual-drawdown.button.delete': 'Xóa bỏ',
  'manual-drawdown.header.edit': 'Chỉnh sửa ảnh chụp nhanh',
  'manual-drawdown.header.add': 'Thêm ảnh chụp nhanh mới',
  'manual-drawdown.field.date': 'Ngày drawdown',
  'manual-drawdown.field.date-desc': 'Khi nhà môi giới ban hành giới hạn này',
  'manual-drawdown.field.limit': 'Số dư tối thiểu ($)',
  'manual-drawdown.field.limit-desc': 'Số dư thấp nhất được phép',
  'manual-drawdown.field.note': 'Lưu ý',
  'manual-drawdown.field.note-desc': 'Ngữ cảnh bổ sung cho ảnh chụp nhanh này',
  'manual-drawdown.placeholder.note': 'ví dụ: Báo cáo cuối tháng',
  'manual-drawdown.button.update': 'Cập nhật ảnh chụp nhanh',
  'manual-drawdown.button.add': 'Thêm ảnh chụp nhanh',
  'manual-drawdown.button.cancel-edit': 'Hủy Chỉnh sửa',
  'manual-drawdown.modal.delete-title': 'Xóa ảnh chụp nhanh?',
  'manual-drawdown.modal.delete-confirm':
    'Xóa ảnh chụp nhanh drawdown khỏi {date}?',
  'manual-drawdown.modal.delete-limit': 'Giới hạn drawdown: {limit}',
  'manual-drawdown.modal.delete-warning': 'Không thể hoàn tác hành động này.',
  'dashboard.selector.title': 'Thêm vào Bảng điều khiển',
  'dashboard.selector.subtitle':
    'Duyệt biểu đồ và chỉ số qua bản xem trước và nhấp vào một mục để thêm vào Bảng điều khiển.',
  'dashboard.selector.tab.performance': 'Hiệu suất',
  'dashboard.selector.tab.breakdowns': 'Phân tích chi tiết',
  'dashboard.selector.tab.risk': 'Rủi ro & Phân tích',
  'widget-drawer.tab.all': 'Tất cả',
  'widget-drawer.search.placeholder': 'Tìm widget',
  'widget-drawer.section.available': 'Có sẵn',
  'widget-drawer.section.in-use': 'Đang dùng',
  'widget-drawer.empty-search': 'Không có widget nào khớp với tìm kiếm',
  'widget-drawer.added-count': 'Đã thêm {count}',
  'widget-drawer.add-aria': 'Thêm {name}',
  'widget-drawer.remove': 'Xóa',
  'widget-drawer.remove-aria': 'Xóa {name}',
  'dashboard.selector.metrics': 'Số liệu',

  'metric.expectancyGap.name': 'Chênh lệch kỳ vọng',
  'metric.expectancyGap.description': 'R thực tế so với kỳ vọng mỗi giao dịch.',
  'expectancy-gap.expected': 'Kỳ vọng (R/giao dịch)',
  'expectancy-gap.realized': 'Thực tế (R/giao dịch)',
  'expectancy-gap.sample':
    '{included} trong {total} giao dịch đã đóng có R ròng sử dụng được.',
  'expectancy-gap.method-title': 'Cách tính',
  'expectancy-gap.method':
    'Chênh lệch = thực tế − kỳ vọng. Thực tế là R ròng trung bình của các giao dịch thực đã đóng hoàn toàn, kể cả hòa vốn. Loại trừ giao dịch mở, bỏ lỡ và kiểm thử quá khứ. Dữ liệu lãi lỗ hoặc rủi ro bị thiếu được loại trừ, không tính là không. Dùng R đã ghi hoặc rủi ro riêng của giao dịch, không dùng rủi ro mặc định hiện tại. Bộ lọc ngày thoát tính mỗi giao dịch một lần khi đóng cuối cùng. Dùng mô hình độc lập hoặc chuẩn lịch sử có cùng chi phí. Chênh lệch âm cho thấy hiệu suất thấp hơn, không chứng minh thực thi kém. Để trống để xóa chuẩn.',
  'expectancy-gap.invalid': 'Nhập số hữu hạn hoặc để trống để xóa.',
  'expectancy-gap.save-failed': 'Không lưu được chuẩn. Vui lòng thử lại.',
  'widget.pnlChart.name': 'P&L tích lũy',
  'widget.pnlChart.description': 'P&L tích lũy theo thời gian',

  'widget.longPnLChart.name': 'P&L lệnh Long',
  'widget.longPnLChart.description':
    'Đường P&L tích lũy của vị thế Long đã đóng',
  'widget.shortPnLChart.name': 'P&L lệnh Short',
  'widget.shortPnLChart.description':
    'Đường P&L tích lũy của lệnh Short đã đóng',
  'widget.performanceCalendar.name': 'Lịch hiệu suất',
  'widget.performanceCalendar.description': 'Lịch P&L hàng ngày của bạn',

  'widget.dailyPerformance.name': 'Hiệu suất hàng ngày',
  'widget.dailyPerformance.description': 'P&L của từng ngày giao dịch',

  'widget.tradesChart.name': 'Biểu đồ giao dịch',
  'widget.tradesChart.description': 'P&L của từng lệnh',

  'widget.weekdayPerformance.name': 'Hiệu suất ngày trong tuần',
  'widget.weekdayPerformance.description': 'P&L theo ngày trong tuần',

  'widget.hourlyPerformance.name': 'Hiệu suất hàng giờ',
  'widget.hourlyPerformance.description': 'P&L theo giờ trong ngày',

  'widget.tickerPerformance.name': 'Hiệu suất theo mã',
  'widget.tickerPerformance.description': 'Biểu đồ xếp hạng hiệu suất theo mã',
  'widget.tradesChart.limit': 'Giao dịch {count}',
  'widget.drawdownChart.name': 'Biểu đồ drawdown',
  'widget.drawdownChart.description':
    'Mức giảm từ đỉnh P&L đã thực hiện trước đó',

  'widget.directionalDrawdownChart.name': 'Drawdown đã thực hiện theo hướng',

  'widget.longDrawdownChart.name': 'Drawdown lệnh Long',
  'widget.longDrawdownChart.description': 'Drawdown chỉ của lệnh mua',

  'widget.shortDrawdownChart.name': 'Drawdown lệnh Short',
  'widget.shortDrawdownChart.description': 'Drawdown chỉ của lệnh bán',

  'widget.drawdownStats.no-conversion':
    'Số liệu thống kê drawdown không có sẵn cho các loại tiền tệ hỗn hợp nếu không chuyển đổi FX.',
  'widget.recentTrades.name': 'Giao dịch gần đây',
  'widget.recentTrades.description':
    'Hiển thị chi tiết 10 giao dịch gần đây nhất',
  'widget.recentTrades.date': 'Ngày',
  'widget.recentTrades.ticker': 'Mã giao dịch',
  'widget.recentTrades.direction': 'Hướng',
  'widget.recentTrades.pnl': 'P&L',
  'widget.recentTrades.no-trades': 'Không tìm thấy giao dịch nào',
  'widget.recentTrades.empty-submessage': 'Hãy thử chọn một phạm vi ngày khác',
  'widget.recentTrades.unknown': 'Không xác định',
  'widget.rollingWinRate.name': 'Tỷ lệ thắng/thua luân phiên',
  'widget.rollingWinRate.description':
    'Tỷ lệ lãi/lỗ trung bình của các lệnh gần đây',

  'widget.rollingStats.name': 'Trung bình trượt thắng/thua',
  'widget.rollingStats.description':
    'Lãi và lỗ trung bình của các lệnh gần đây',
  'widget.rollingStatsWinRate.name': 'Tỷ lệ thắng trượt',
  'widget.rollingStatsWinRate.description': 'Tỷ lệ thắng của các lệnh gần đây',
  'widget.rollingStatsProfitFactor.name': 'Profit factor trượt',
  'widget.rollingStatsProfitFactor.description':
    'Profit factor của các lệnh gần đây',
  'widget.rollingStatsExpectancy.name': 'Kỳ vọng trượt',
  'widget.rollingStatsExpectancy.description': 'Kỳ vọng của các lệnh gần đây',
  'widget.rollingStatsAvgSessionPnL.name': 'P&L trung bình mỗi phiên (trượt)',
  'widget.rollingStatsAvgSessionPnL.description':
    'P&L trung bình mỗi phiên giao dịch',

  'shared.filter.disabled-preview': 'Bộ lọc bị tắt trong bản xem trước',
  'shared.filter.open': 'Mở bộ lọc',
  'shared.filter.active-count': 'Bộ lọc hoạt động {count}',
  'ui.toggle-switch.aria-label': 'Công tắc chuyển đổi',
  'ui.folder-browser.placeholder': 'Chọn một thư mục...',
  'ui.folder-browser.root': 'Gốc',
  'ui.folder-browser.clear-aria': 'Xóa để sử dụng vị trí mặc định',

  'combobox.placeholder.default': 'Chọn hoặc gõ...',
  'combobox.placeholder.creatable': 'Chọn hoặc gõ để thêm mới...',
  'combobox.aria.remove-item': 'Xóa {item}',
  'combobox.add-option': 'Thêm "{value}"',
  'trade-form.instrument.your-symbols': 'Mã của bạn',
  'trade-form.instrument.library': 'Thư viện Journalit',
  'trade-form.instrument.tick-value': '{value} mỗi tick',
  'trade-form.instrument.pip-size': 'Kích thước pip {value}',
  'trade-form.instrument.cfd-broker-size':
    'Khối lượng hợp đồng theo sàn của bạn',
  'error.render-component': 'Lỗi hiển thị {component}: {error}',
  'error.session-expired':
    'Phiên của bạn đã hết hạn. Vui lòng đăng nhập lại trong cài đặt plugin.',
  'error.ftp-not-found':
    'Không tìm thấy tài khoản FTP. Hệ thống sẽ tự động tạo một cái cho bạn.',
  'error.no-trading-data':
    'Không tìm thấy dữ liệu giao dịch. Vui lòng đảm bảo tài khoản MetaTrader của bạn được kết nối đúng cách và có lịch sử giao dịch.',
  'error.unable-connect-service':
    'Không thể kết nối với dịch vụ dữ liệu giao dịch. Vui lòng kiểm tra kết nối internet của bạn.',
  'error.invalid-verification-code':
    'Mã xác minh không hợp lệ. Vui lòng kiểm tra mã và thử lại.',
  'error.invalid-registration-data':
    'Dữ liệu đăng ký không hợp lệ. Vui lòng kiểm tra cài đặt của bạn và thử lại.',
  'error.invalid-request':
    'Yêu cầu không hợp lệ. Vui lòng kiểm tra đầu vào của bạn và thử lại.',
  'error.access-denied':
    'Truy cập bị từ chối. Vui lòng kiểm tra quyền tài khoản của bạn hoặc liên hệ với bộ phận hỗ trợ.',
  'error.too-many-requests':
    'Quá nhiều yêu cầu. Vui lòng đợi một lát trước khi thử lại.',
  'error.service-unavailable':
    'Dịch vụ dữ liệu giao dịch tạm thời không khả dụng. Vui lòng thử lại sau vài phút.',
  'error.server-error':
    'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau hoặc liên hệ với bộ phận hỗ trợ nếu sự cố vẫn tiếp diễn.',
  'error.network-error':
    'Không thể kết nối với dịch vụ dữ liệu giao dịch. Vui lòng kiểm tra kết nối internet của bạn và thử lại.',
  'error.unknown': 'Đã xảy ra lỗi không xác định',
  'error.unexpected':
    'Đã xảy ra lỗi không mong muốn. Vui lòng thử lại hoặc liên hệ với bộ phận hỗ trợ nếu sự cố vẫn tiếp diễn.',
  'error.settings.invalid-pattern':
    'Mẫu xác thực không hợp lệ. Vui lòng kiểm tra biểu thức chính quy của bạn và thử lại.',
  'error.settings.field-name-conflict':
    'Tên trường này xung đột với trường hiện có. Vui lòng chọn một tên khác.',
  'error.settings.invalid-field-name':
    'Tên trường không hợp lệ. Tên trường chỉ có thể chứa các chữ cái, số và dấu gạch dưới.',
  'error.settings.save-failed': 'Không thể lưu các thay đổi của bạn.',
  'error.settings.load-failed':
    'Không thể tải cài đặt trường tùy chỉnh. Các trường tùy chỉnh của bạn có thể không hiển thị chính xác.',
  'error.settings.import-failed':
    'Không thể nhập cài đặt trường. Vui lòng kiểm tra định dạng tệp và thử lại.',
  'error.settings.create-failed':
    'Không thể tạo trường tùy chỉnh. Vui lòng kiểm tra đầu vào của bạn và thử lại.',
  'error.settings.remove-failed':
    'Không thể xóa trường tùy chỉnh. Vui lòng thử lại.',
  'error.settings.generic':
    'Đã xảy ra lỗi khi quản lý các trường tùy chỉnh. Vui lòng kiểm tra cài đặt của bạn và thử lại.',
  'error.options.duplicate':
    'Tùy chọn này đã tồn tại. Vui lòng chọn một tên khác.',
  'error.options.invalid-ticker':
    'Mã giao dịch không hợp lệ. Chỉ sử dụng các chữ cái, số và dấu chấm (ví dụ: AAPL, SPX).',
  'error.options.add-ticker-failed':
    'Không thể thêm mã giao dịch. Vui lòng kiểm tra định dạng và thử lại.',
  'error.options.add-failed':
    'Không thể thêm tùy chọn. Nó có thể đã tồn tại hoặc không hợp lệ.',
  'error.options.update-failed':
    'Không thể cập nhật tùy chọn. Nó có thể đã tồn tại hoặc không hợp lệ.',
  'error.options.remove-failed':
    'Không thể loại bỏ tùy chọn. Vui lòng thử lại.',
  'error.options.no-options-reset':
    'Không có tùy chọn để thiết lập lại. Danh mục này đã trống.',
  'error.options.reset-failed': 'Không thể đặt lại tùy chọn. Vui lòng thử lại.',
  'error.options.save-failed': 'Không thể lưu các thay đổi tùy chọn.',
  'error.options.generic':
    'Đã xảy ra lỗi khi quản lý các tùy chọn. Vui lòng thử lại.',
  'error.clipboard.permission-denied':
    'Truy cập vào bảng nhớ tạm bị từ chối. Vui lòng cho phép quyền truy cập clipboard trong trình duyệt của bạn để có chức năng dán.',
  'error.clipboard.not-supported':
    'Dán bảng tạm không được hỗ trợ trong trình duyệt của bạn. Thay vào đó hãy thử sử dụng Ctrl+V hoặc Cmd+V.',
  'error.clipboard.image-too-large':
    'Hình ảnh quá lớn để dán. Vui lòng sử dụng hình ảnh nhỏ hơn 10 MB.',
  'error.clipboard.no-content':
    'Không tìm thấy gì trong clipboard để dán. Hãy thử sao chép một hình ảnh đầu tiên.',
  'error.clipboard.no-images':
    'Không tìm thấy hình ảnh nào trong clipboard. Đảm bảo bạn đã sao chép hình ảnh chứ không phải văn bản hoặc nội dung khác.',
  'error.clipboard.network-error':
    'Đã xảy ra lỗi mạng khi xử lý dán. Vui lòng kiểm tra kết nối của bạn và thử lại.',
  'error.clipboard.paste-failed':
    'Không thể hoàn tất thao tác dán. Vui lòng thử sao chép lại hình ảnh và dán.',
  'error.clipboard.generic':
    'Thao tác bảng nhớ tạm không thành công. Vui lòng thử sao chép lại nội dung của bạn và dán.',

  'datetime.aria.open-picker': 'Mở bộ chọn ngày',

  'modal.template-switch.title': 'Chuyển đổi bố cục?',
  'modal.template-switch.switching-from': 'Bạn đang chuyển từ',
  'modal.template-switch.switching-to': 'ĐẾN',
  'modal.template-switch.has-content-title': 'Ghi chú này có nội dung',
  'modal.template-switch.has-content-desc':
    'Nội dung sẽ được sắp xếp lại để phù hợp với bố cục mới. Những nội dung nào không phù hợp sẽ được giữ lại ở cuối ghi chú để bạn xem lại.',
  'modal.template-switch.cannot-undo':
    'Việc này không thể hoàn tác được (nhưng bạn có thể chuyển trở lại).',
  'modal.template-switch.button.switch': 'Chuyển đổi bố cục',

  'skeleton.tradelog.loading': 'Đang tải dữ liệu giao dịch',
  'skeleton.dashboard-widget.loading': 'Đang tải dữ liệu tiện ích',
  'skeleton.account-page.loading': 'Đang tải trang tài khoản',

  'grid.aria.remove-widget': 'Xóa tiện ích',

  'trade.metadata.broker-comment': 'Bình luận của nhà môi giới',

  'navigation.title': 'Journalit',
  'calendar.sidebar.title': 'Lịch hiệu suất',
  'navigation.section.overview': 'Tổng quan',
  'navigation.section.reviews': 'Đánh giá',
  'navigation.section.tools': 'Công cụ',
  'navigation.edit-mode.toggle': 'Tùy chỉnh điều hướng',
  'navigation.edit-mode.hide-item': 'Ẩn mục điều hướng',
  'navigation.edit-mode.restore-section': 'Mục ẩn',
  'navigation.edit-mode.restore': 'Khôi phục',
  'navigation.items.nav-settings': 'Cài đặt',
  'navigation.shortcuts.add': 'Thêm lối tắt',
  'navigation.shortcuts.remove': 'Xóa lối tắt',
  'navigation.shortcuts.close': 'Đóng trình chọn lối tắt',
  'navigation.shortcuts.search': 'Tìm kiếm tài khoản và thiết lập',
  'navigation.shortcuts.accounts': 'Tài khoản',
  'navigation.shortcuts.setups': 'Thiết lập',
  'navigation.shortcuts.empty': 'Không có tài khoản hoặc thiết lập nào',
  'navigation.shortcuts.unavailable': 'Không khả dụng',
  'navigation.shortcuts.added': 'Đã thêm',
  'navigation.shortcuts.parent-required':
    'Hãy xóa các lối tắt trước khi ẩn mục điều hướng này.',
  'navigation.items.nav-home': 'Trang chủ',
  'navigation.items.nav-dashboard': 'Bảng điều khiển',
  'navigation.items.nav-trade-log': 'Nhật ký giao dịch',
  'navigation.items.nav-account-dashboard': 'Tài khoản',
  'navigation.items.nav-drc': 'DRC ngày nay',
  'navigation.items.nav-weekly': 'Đánh giá của tuần này',
  'navigation.items.nav-monthly': 'Đánh giá của tháng này',
  'navigation.items.nav-quarterly': 'Đánh giá của quý này',
  'navigation.items.nav-yearly': 'Đánh giá năm nay',
  'navigation.items.nav-add-trade': 'Thêm giao dịch',
  'navigation.items.nav-layout-builder': 'Trình tạo bố cục',
  'navigation.items.nav-quick-import': 'Nhập nhanh',
  'navigation.items.nav-csv-import': 'Trade Import',
  'navigation.items.nav-session-mode': 'Chế độ phiên',
  'navigation.items.nav-economic-calendar': 'Lịch kinh tế',
  'navigation.items.nav-position-size': 'Công cụ tính kích thước vị thế',
  'notice.error.open-navigation-sidebar': 'Không thể mở thanh bên điều hướng.',
  'navigation.setting.open': 'Mở thanh bên điều hướng',
  'navigation.setting.open.desc':
    'Hiển thị ngay và mở rộng thanh bên Obsidian nếu đang thu gọn.',
  'navigation.setting.open.button': 'Mở thanh bên',
  'calendar.setting.open': 'Mở lịch',
  'calendar.setting.open.button': 'Mở lịch',
  'notice.error.open-calendar-sidebar': 'Không thể mở lịch.',
  'navigation.setting.tab-behavior': 'Hành vi của tab điều hướng',
  'navigation.setting.tab-behavior.desc':
    'Cách mở chế độ xem và bài đánh giá từ các thanh bên Journalit',
  'navigation.setting.tab-behavior.new-tab': 'Mở trong tab mới',
  'navigation.setting.tab-behavior.replace': 'Thay thế tab đang hoạt động',
  'navigation.search.placeholder': 'Tìm kiếm giao dịch và đánh giá...',
  'navigation.search.clear': 'Xóa tìm kiếm',
  'navigation.search.section.trades': 'Giao dịch',
  'navigation.search.section.reviews': 'Đánh giá',
  'navigation.search.empty': 'Không tìm thấy kết quả nào',
  'navigation.search.trade-open': 'Mở',

  'command.open-navigation-sidebar': 'Mở thanh bên điều hướng',
  'command.open-calendar-sidebar': 'Mở thanh bên lịch',
  'widget.previous-trading-day-context.name':
    'Bối cảnh ngày giao dịch trước đó',
  'widget.previous-trading-day-context.description':
    'Ngữ cảnh chỉ đọc được lấy từ các tiêu đề trong DRC trước đó',
  'widget.previous-trading-day-context.reference-label': 'DRC trước đó',
  'widget.previous-trading-day-context.open-source': 'Mở',
  'widget.previous-trading-day-context.image-alt-prefix':
    'Hình ảnh DRC trước đó',
  'widget.previous-trading-day-context.no-sections-configured':
    'Chọn ít nhất một phần trong cài đặt bố cục.',
  'widget.previous-trading-day-context.preview-note':
    'Giá ngày hôm qua đã quét sạch thanh khoản, bị từ chối khỏi mức hàng tuần và đóng cửa trở lại trong phạm vi dự kiến.',
  'widget.previous-trading-day-context.preview-bullet-two':
    'Độ lệch chính: được nhập trước khi xác nhận ở lần pullback đầu tiên.',
  'widget.previous-trading-day-context.preview-source':
    'Xem trước: DRC trước đó từ ngày giao dịch trước đó',
  'widget.previous-trading-day-context.preview-bullet-one':
    'Xu hướng hàng ngày phù hợp với kế hoạch sau đợt lái xe khai mạc.',
  'widget.weekly-drc-context.name': 'Đánh giá hàng ngày theo ngày trong tuần',
  'widget.weekly-drc-context.description':
    'Hiển thị các phần DRC đã chọn cho mỗi ngày trong bài đánh giá hàng tuần',

  'widget.weekly-drc-context.no-activity':
    'Không có hoạt động nào cho ngày này.',
  'widget.weekly-drc-context.no-sections-configured':
    'Chọn ít nhất một phần DRC trong cài đặt bố cục.',
  'widget.weekly-drc-context.current-week-not-found':
    'Đánh giá hàng tuần hiện tại không được tìm thấy.',
  'widget.weekly-drc-context.current-week-date-not-found':
    'Không tìm thấy ngày đánh giá hàng tuần hiện tại.',
  'widget.weekly-drc-context.load-error':
    'Không tải được bài đánh giá DRC hàng tuần.',
  'widget.weekly-drc-context.invalid-context':
    'Tiện ích này chỉ có trong ghi chú Đánh giá hàng tuần',
  'templateEditor.widget.weekly-drc-day-label': 'Ngày',

  'templateEditor.widget.weekly-drc-start-collapsed': 'Bắt đầu thu gọn',
  'templateEditor.widget.weekly-drc-day-all': 'Tất cả các ngày',

  'templateEditor.widget.previous-context-sections-label':
    'Các phần cần bao gồm',
  'templateEditor.widget.previous-context-heading-label':
    'Tiêu đề phần DRC trước đó',
  'templateEditor.widget.previous-context-heading-placeholder':
    'Chọn một tiêu đề',
  'templateEditor.widget.review-context-fields.selection':
    'Các trường để hiển thị',
  'templateEditor.widget.review-context-fields.selection.all':
    'Tất cả các trường',
  'templateEditor.widget.review-context-fields.selection.group':
    'Nhóm lĩnh vực',
  'templateEditor.widget.review-context-fields.selection.fields':
    'Các trường cụ thể',
  'templateEditor.widget.review-context-fields.group': 'Nhóm',
  'templateEditor.widget.review-context-fields.group-placeholder': 'Chọn nhóm',
  'templateEditor.widget.review-context-fields.fields': 'Trường',
  'templateEditor.widget.review-context-fields.fields-placeholder':
    'Chọn trường',
  'templateEditor.widget.review-context-fields.no-fields':
    'Trước tiên, hãy tạo các trường đánh giá trong Cài đặt.',

  'templateEditor.widget.review-context-fields.context': 'Bối cảnh',
  'templateEditor.widget.review-context-fields.context.both': 'Cả hai',
  'templateEditor.widget.review-context-fields.inherited': 'Kế thừa',
  'templateEditor.widget.review-context-fields.current': 'Hiện hành',
  'templateEditor.widget.review-context-fields.empty-values': 'Giá trị trống',
  'templateEditor.widget.review-context-fields.hide-empty': 'Ẩn giá trị trống',
  'templateEditor.widget.trade-review.more-context': 'Thêm ngữ cảnh',
  'templateEditor.widget.trade-review.notes-sections': 'Phần ghi chú',
  'templateEditor.widget.trade-review.notes-all': 'Tất cả ghi chú',
  'templateEditor.widget.trade-review.notes-sections-empty':
    'Thêm tiêu đề trong Phần ghi chú ở bố cục giao dịch của bạn',
  'templateEditor.widget.trade-review.placement.cards': 'Thẻ chỉ số',
  'templateEditor.widget.trade-review.placement.visible': 'Luôn hiển thị',
  'templateEditor.widget.trade-review.future-custom-fields':
    'Trường tùy chỉnh thêm sau này',
  'templateEditor.widget.trade-review.display': 'Hiển thị',
  'templateEditor.widget.trade-review.show-images': 'Hiển thị hình ảnh',
  'templateEditor.widget.trade-review.fields-none': 'Không có trường',
  'templateEditor.widget.trade-review.questions': 'Câu hỏi đánh giá',
  'templateEditor.widget.trade-review.questions-help':
    'Chọn các câu hỏi hiển thị cho từng kết quả giao dịch. ID câu hỏi được giữ nguyên để các câu trả lời đã lưu vẫn được liên kết khi bạn chỉnh sửa hoặc sắp xếp lại câu hỏi.',
  'templateEditor.widget.trade-review.outcome.win': 'Có lãi',
  'templateEditor.widget.trade-review.outcome.loss': 'Thua lỗ',
  'templateEditor.widget.trade-review.outcome.breakeven': 'Hòa vốn',
  'templateEditor.widget.trade-review.outcome.open': 'Đang mở',
  'templateEditor.widget.trade-review.questions-empty':
    'Không có câu hỏi nào cho kết quả này.',
  'templateEditor.widget.trade-review.question-label': 'Câu hỏi',
  'templateEditor.widget.trade-review.question-placeholder':
    'Nhập câu hỏi đánh giá',
  'templateEditor.widget.trade-review.answer-placeholder-label':
    'Nội dung mẫu câu trả lời',
  'templateEditor.widget.trade-review.answer-placeholder':
    'Lời nhắc tùy chọn hiển thị trong trường trả lời',
  'templateEditor.widget.trade-review.add-question': '+ Thêm câu hỏi',
  'templateEditor.widget.trade-review.answer-type-label': 'Loại câu trả lời',
  'templateEditor.widget.trade-review.answer-type-text': 'Văn bản',
  'templateEditor.widget.trade-review.answer-type-choice': 'Lựa chọn',
  'templateEditor.widget.trade-review.option-placeholder': 'Nhãn lựa chọn',
  'templateEditor.widget.trade-review.add-option': '+ Thêm lựa chọn',
  'templateEditor.widget.trade-review.condition-label': 'Hiển thị khi',
  'templateEditor.widget.trade-review.condition-always': 'Luôn hiển thị',
  'templateEditor.widget.trade-review.condition-option-label':
    'Khi C{questionNumber} = {option}',
  'templateEditor.widget.previous-context-add-section': '+ Thêm phần',

  'templateEditor.widget.previous-context-fallback-label':
    'Dự phòng DRC trước đó',
  'templateEditor.widget.previous-context-fallback-nearest':
    'DRC trước đó gần nhất',
  'templateEditor.widget.previous-context-fallback-expected':
    'Dự kiến ​​chỉ ngày giao dịch trước đó',
  'calendar.aria.open-daily-review': 'Mở bài đánh giá hàng ngày cho {date}',
  'calendar.aria.open-weekly-review': 'Mở bài đánh giá hàng tuần cho {date}',
  'calendar.aria.open-monthly-review': 'Mở bài đánh giá hàng tháng cho {date}',
  'calendar.aria.open-quarterly-review': 'Mở bài đánh giá hàng quý cho {date}',

  'csv.mapper.aria.map-column': 'Ánh xạ cột {header}',
  'command.quick-import-trades': 'Nhập nhanh giao dịch',
  'trade-import.error.file-empty':
    'Tệp này trống. Hãy xuất lại tệp rồi thử lại.',
  'trade-import.error.file-too-large':
    'Tệp đã chọn vượt quá giới hạn kích thước Nhập giao dịch',
  'trade-import.error.file-type-unsupported':
    'Loại tệp đã chọn không được Trade Import hỗ trợ',
  'trade-import.error.broker-file-type-unsupported':
    'Nhà môi giới đã chọn không hỗ trợ loại tệp này',
  'quick-import.title': 'Nhập nhanh',
  'quick-import.subtitle':
    'Sử dụng thiết lập Nhập giao dịch yêu thích của bạn để xem trước và nhập tệp nhanh hơn.',
  'quick-import.gate.sign-in':
    'Đăng nhập hoặc tạo tài khoản Journalit miễn phí để xem trước tệp trong Trade Import. Chỉ cần Pro khi bạn nhập các giao dịch.',
  'quick-import.gate.sign-in-cta': 'Đăng nhập để xem trước miễn phí',
  'quick-import.gate.pro': 'Nhập nhanh được bao gồm trong Trade Import Pro.',
  'quick-import.gate.preview-free': 'Xem trước tệp miễn phí',
  'quick-import.message.needs-setup':
    'Chọn nhà môi giới hoặc mẫu yêu thích trong Nhập giao dịch trước khi sử dụng Nhập nhanh.',
  'quick-import.message.capabilities-failed':
    'Không thể tải thiết lập Nhập nhanh.',
  'quick-import.message.mapping-required':
    'Tập tin này cần ánh xạ cột. Mở luồng Trade Import đầy đủ để xem lại ánh xạ.',
  'quick-import.message.preview-failed':
    'Tệp này cần được xem xét trong quy trình Trade Import đầy đủ.',
  'quick-import.message.no-importable':
    'Không tìm thấy giao dịch có thể nhập khẩu nào. Xem lại tệp này trong Trade Import để biết chi tiết.',

  'quick-import.privacy-note':
    'Tệp đã chọn và tùy chọn nhập được tải lên Journalit. Bản ghi chẩn đoán mã hóa hết hạn sau 1 ngày (miễn phí) hoặc 14 ngày (Pro); bản xem trước hết hạn sau 7 ngày. Ánh xạ AI tùy chọn gửi tiêu đề và các dòng mẫu tới mô hình AI. Trade Import không gửi dữ liệu đo từ xa của máy khách riêng biệt hoặc báo cáo lỗi nền.',
  'quick-import.dropzone.title': 'Thả tệp xuất từ nhà môi giới tại đây',
  'quick-import.dropzone.subtitle': 'Hoặc click để chọn file',

  'quick-import.status.checking-subscription':
    'Đang kiểm tra trạng thái đăng ký...',
  'quick-import.status.analysing': 'Phân tích và chuẩn bị xem trước...',
  'quick-import.status.importing': 'Đang nhập khẩu...',
  'quick-import.processing.sent-to-server':
    'Đã tải lên Journalit để xử lý riêng tư',
  'quick-import.file.selected': 'Tệp đã chọn',
  'quick-import.file.processed': 'Đã xử lý và sẵn sàng ghi vào vault của bạn',
  'quick-import.summary.title': 'Sẵn sàng để nhập khẩu',

  'quick-import.summary.to-import': 'Để nhập khẩu',
  'quick-import.summary.duplicates': 'trùng lặp',
  'quick-import.summary.failed': 'Cần xem xét',
  'quick-import.summary.failed-rows': 'Hàng không được nhập',
  'quick-import.summary.incomplete-rows': 'Hàng không đầy đủ đã bị bỏ qua',
  'quick-import.complete.title': 'Nhập hoàn tất',
  'quick-import.complete.message':
    '{written} đã được viết, {duplicates} trùng lặp, {failed} cần được xem xét.',
  'quick-import.action.open-full': 'Mở đầy đủ Trade Import',
  'quick-import.action.review-in-trade-import': 'Đánh giá trong Trade Import',
  'quick-import.action.setup-in-trade-import': 'Thiết lập trong Trade Import',
  'quick-import.action.replace-file': 'Thay thế tập tin',
  'quick-import.action.import-count.one': 'Nhập {count} giao dịch',
  'quick-import.action.import-count.few': 'Nhập {count} giao dịch',
  'quick-import.action.import-count.many': 'Nhập {count} giao dịch',
  'quick-import.action.import-count.other': 'Nhập {count} giao dịch',
  'quick-import.preview.more': '+ {count} nhiều giao dịch được xử lý hơn',
  'trade-import.notice.capabilities-failed':
    'Không thể tải khả năng Trade Import',
  'trade-import.notice.open-failed': 'Không thể mở Trade Import',
  'trade-import.notice.template-exists':
    'Mẫu Trade Import có tên này đã tồn tại',
  'trade-import.notice.template-saved': 'Đã lưu mẫu nhập giao dịch',
  'trade-import.notice.analyse-failed':
    'Phân tích Trade Import không thành công',
  'trade-import.notice.preview-failed':
    'Xem trước giao dịch nhập khẩu không thành công',
  'trade-import.notice.free-preview-rate-limited':
    'Đã đạt giới hạn xem trước miễn phí. Hãy kích hoạt PRO hoặc thử lại sau khoảng {minutes} phút.',
  'trade-import.notice.free-preview-storage-limit-reached':
    'Bộ nhớ xem trước miễn phí chứa tối đa {limit} giao dịch. Bạn đang lưu {storedItems} giao dịch và tệp này sẽ thêm {requestedItems}. Hãy chờ một bản xem trước cũ hết hạn hoặc kích hoạt PRO.',
  'trade-import.preview-error.guidance':
    'Kiểm tra rằng mọi trường bắt buộc đã được ánh xạ, định dạng ngày đã chọn khớp với tệp của bạn và các cột số chứa giá trị giao dịch hợp lệ.',
  'trade-import.notice.complete':
    'Nhập giao dịch hoàn tất: {written} được viết hoặc cập nhật, {duplicateCount} trùng lặp, {failedCount} không thành công',
  'trade-import.free-offer.first-import': 'Lần nhập đầu tiên miễn phí',
  'trade-import.free-offer.no-card': 'Không cần thẻ',

  'trade-import.step.select': 'Tải lên',
  'trade-import.step.privacy': 'Ghi chú về quyền riêng tư',
  'trade-import.step.analyse': 'Xem xét',
  'trade-import.step.preview': 'Nhập giao dịch',
  'trade-import.label.template': 'Mẫu ánh xạ cục bộ',
  'trade-import.label.template-actions': 'Hành động mẫu',
  'trade-import.template.none': 'Không có mẫu',
  'trade-import.label.account': 'Tài khoản',
  'trade-import.label.broker': 'Nguồn xuất / nền tảng',
  'trade-import.label.asset-type': 'Loại tài sản',
  'trade-import.label.destination': 'Nhập dưới dạng',
  'trade-import.destination.live': 'Giao dịch thường',
  'trade-import.destination.backtest': 'Giao dịch backtest',
  'trade-import.destination.backtest-hint':
    'Được lưu dưới dạng giao dịch backtest, tách biệt với giao dịch thực của bạn.',
  'trade-import.label.export-format': 'Loại xuất',
  'trade-import.format.tradingview.paper': 'Giao dịch giấy',
  'trade-import.format.tradingview.strategy': 'Trình kiểm tra chiến lược',
  'trade-import.format.tradingview.paper-hint':
    'Bản xuất Order History từ bảng Paper Trading.',
  'trade-import.format.tradingview.strategy-hint':
    'Bản xuất List of Trades từ Trình kiểm tra chiến lược.',
  'trade-import.label.symbol': 'Mã giao dịch',
  'trade-import.symbol.hint':
    'Tệp xuất này không ghi mã giao dịch đã được kiểm thử. Nhập mã giao dịch như TradingView hiển thị, ví dụ CME_MINI:ES1!.',
  'trade-import.asset.stock': 'Cổ phiếu',
  'trade-import.asset.options': 'Quyền chọn',
  'trade-import.asset.futures': 'Hợp đồng tương lai',
  'trade-import.asset.forex': 'Ngoại hối',
  'trade-import.asset.crypto': 'tiền điện tử',
  'trade-import.manual-mode.price-based':
    'Lệnh hoặc khớp lệnh (gộp thành giao dịch)',
  'trade-import.manual-mode.direct-pnl': 'Mỗi dòng một giao dịch (dùng P/L)',
  'trade-import.label.ai-mapping': 'Yêu cầu đề xuất ánh xạ AI',
  'trade-import.privacy.copy':
    'Tệp đã chọn và tùy chọn nhập được tải lên Journalit. Bản ghi chẩn đoán mã hóa hết hạn sau 1 ngày (miễn phí) hoặc 14 ngày (Pro); bản xem trước hết hạn sau 7 ngày. Ánh xạ AI tùy chọn gửi tiêu đề và các dòng mẫu tới mô hình AI. Trade Import không gửi dữ liệu đo từ xa của máy khách riêng biệt hoặc báo cáo lỗi nền. Tệp xuất có thể chứa mã tài khoản, lịch sử giao dịch, ghi chú, giá, khối lượng, phí, số dư và lãi/lỗ. Yêu cầu cũng gửi định nghĩa trường tùy chỉnh và tùy chọn đã lưu; bản xem trước chứa tên tài khoản đích. Tắt ánh xạ AI để tránh xử lý bằng AI.',

  'trade-import.action.analyse': 'Phân tích tập tin',
  'trade-import.action.choose-file': 'Nhấp để tải lên hoặc kéo và thả',
  'trade-import.hyperliquid.export-guidance':
    'Trong Hyperliquid, chọn Trade History → Export as CSV, không chọn Export More (báo cáo riêng của bên thứ ba). Không dùng Funding History hoặc Order History.',
  'trade-import.hyperliquid.date-us': 'Mỹ: tháng/ngày/năm - giờ 24 tiếng',
  'trade-import.hyperliquid.date-day-first':
    'Ngày trước: ngày/tháng/năm, có hoặc không có “ - ” trước giờ',
  'trade-import.hyperliquid.date-german': 'Đức: ngày.tháng.năm - giờ 24 tiếng',
  'trade-import.hyperliquid.invalid-time-zone':
    'Không thể xác định múi giờ của thiết bị này. Hãy kiểm tra cài đặt hệ thống.',
  'trade-import.hyperliquid.backend-update-required':
    'Cần cập nhật máy chủ để xem trước tệp Hyperliquid. Vui lòng thử lại sau.',
  'trade-import.action.drop-file': 'Thả tập tin để tải lên',
  'trade-import.analyse.detected':
    'Đã đọc tệp {fileType} của bạn. Kiểm tra các dòng bên dưới, rồi ghép từng cột với một trường giao dịch.',
  'trade-import.analyse.detected-native':
    'Đã đọc tệp {fileType} của bạn. Kiểm tra các dòng bên dưới, rồi chọn "Tạo bản xem trước".',
  'trade-import.table.screenshots': 'Ảnh chụp màn hình',
  'trade-import.preview.screenshot-alt':
    'Ảnh chụp màn hình {symbol} từ dòng {row} của bảng tính',
  'trade-import.preview.screenshots-more': 'thêm {count}',
  'trade-import.preview.include-screenshots':
    'Thêm ảnh chụp màn hình từ bảng tính vào giao dịch tương ứng ({count})',
  'trade-import.completion.screenshots-added':
    'Ảnh chụp màn hình đã thêm từ bảng tính: {count}',
  'trade-import.completion.screenshots-failed':
    'Ảnh chụp màn hình từ bảng tính không thể thêm: {count}',
  'trade-import.preview.import-anyway': 'Vẫn nhập',
  'trade-import.preview.import-anyway-aria': 'Vẫn nhập {symbol} ngày {date}',
  'trade-import.preview.import-all-anyway':
    'Vẫn nhập tất cả {count} giao dịch có thể trùng lặp',
  'csv.mapper.missing-fields.pnl-or-prices':
    'Hoặc ghép Giá vào, Giá ra và Khối lượng để tính P/L từ giá.',
  'trade-import.pnl-from-prices.title': 'P/L sẽ được tính từ giá của bạn',
  'trade-import.pnl-from-prices.body':
    'Không có cột P/L, nên P/L được tính từ giá vào, giá ra và khối lượng. Chỉ đúng khi chọn đúng loại tài sản, vì vậy hãy chọn loại cho các giao dịch này.',
  'trade-import.pnl-from-prices.contract-size':
    'Forex và hợp đồng tương lai cần thêm cột Kích thước hợp đồng để tính P/L. Nếu không có, hãy ghép cột P/L của bạn.',
  'trade-import.diagnostic.choose-date-format': 'Chọn định dạng ngày',
  'trade-import.date-question.ambiguous':
    'Ngày của bạn có dạng {example}. Đó là ngày nào?',
  'trade-import.date-question.mixed':
    'Một số ngày trong cột này dùng thứ tự khác, như {example}. Phần lớn ngày của bạn dùng thứ tự nào?',
  'trade-import.date-question.mixed-note':
    'Các dòng viết theo thứ tự còn lại sẽ được liệt kê để bạn sửa trong tệp.',
  'quick-import.message.date-order':
    'Ngày của bạn có thể đọc theo hai cách. Mở phần nhập đầy đủ để chọn.',
  'quick-import.message.symbol-required':
    'Tệp xuất này không ghi mã giao dịch. Mở phần nhập đầy đủ để nhập mã.',
  'csv.date-format.eu-dot': 'EU dấu chấm: 25.12.2024 (ngày.tháng.năm)',
  'csv.date-format.ymd-dot': 'Năm trước, dấu chấm: 2024.12.25',
  'trade-import.unmapped.title': 'Không được nhập ({count})',
  'trade-import.unmapped.body':
    'Các cột này không khớp với trường nào của Journalit và sẽ bị bỏ qua. Nếu có trường phù hợp, hãy ghép cột ở phía trên.',
  'trade-import.unmapped.keep': 'Giữ làm trường tùy chỉnh',
  'trade-import.unmapped.keep-aria': 'Giữ {header} làm trường tùy chỉnh',
  'trade-import.custom-field.title': 'Giữ “{header}” làm trường tùy chỉnh',
  'trade-import.custom-field.hint':
    'Thêm một trường vào giao dịch của bạn và điền từ cột này. Nếu đã có trường Journalit phù hợp, hãy ghép cột vào trường đó.',
  'trade-import.custom-field.name': 'Tên trường',
  'trade-import.custom-field.type': 'Loại trường',
  'trade-import.custom-field.type.text': 'Văn bản',
  'trade-import.custom-field.type.number': 'Số',
  'trade-import.custom-field.type.dropdown': 'Danh sách lựa chọn',
  'trade-import.custom-field.create': 'Tạo trường',
  'trade-import.custom-field.error.reserved':
    'Tên này đã được một trường giao dịch sẵn có sử dụng. Hãy chọn tên khác.',
  'trade-import.table.open-closed': 'Mở/đóng',
  'trade-import.status.open': 'Đang mở',
  'trade-import.status.partially-closed': 'Đóng một phần',
  'trade-import.status.closed': 'Đã đóng',
  'trade-import.status.cancelled': 'Đã hủy',
  'trade-import.diagnostic.column': 'Cột: {columns}',
  'trade-import.diagnostic.unmap-column': 'Không nhập cột này',
  'trade-import.diagnostic.edit-mapping': 'Đổi ánh xạ',
  'trade-import.label.sheet': 'Trang tính',
  'trade-import.label.header-row': 'Hàng tiêu đề',
  'trade-import.placeholder.auto': 'Tự động',
  'trade-import.label.date-format': 'Định dạng ngày',

  'trade-import.label.save-template': 'Lưu mẫu ánh xạ',
  'trade-import.placeholder.template-name': 'Tên mẫu',
  'trade-import.action.save-template': 'Lưu mẫu',
  'trade-import.action.preview': 'Tạo bản xem trước',

  'trade-import.preview.found.one': 'Đã tìm thấy {count} giao dịch',
  'trade-import.preview.found.few': 'Đã tìm thấy {count} giao dịch',
  'trade-import.preview.found.many': 'Đã tìm thấy {count} giao dịch',
  'trade-import.preview.found.other': 'Đã tìm thấy {count} giao dịch',
  'trade-import.preview.date-range': 'Từ {start} đến {end}',
  'trade-import.preview.metric.symbols': 'Mã giao dịch',
  'trade-import.preview.metric.ready': 'Sẵn sàng nhập',
  'trade-import.preview.metric.duplicates': 'Có thể trùng lặp',
  'trade-import.preview.metric.attention': 'Cần xem lại',
  'trade-import.preview.partial.message':
    'Có {count} giao dịch sẵn sàng. Không thể nhập {failed} hàng và đã bỏ qua {incomplete} hàng không đầy đủ.',
  'trade-import.preview.partial.guidance':
    'Chỉ những giao dịch hợp lệ hiển thị bên dưới mới được nhập.',

  'trade-import.preview.failed.message':
    'Không thể chuẩn bị giao dịch nào từ tệp này.',
  'trade-import.preview.failed.guidance':
    'Kiểm tra lại ánh xạ cột, định dạng ngày, trang tính và hàng tiêu đề đã chọn, cùng các giá trị không hợp lệ bên dưới.',
  'trade-import.preview.tradovate-performance.title': 'Sai báo cáo Tradovate',
  'trade-import.preview.tradovate-performance.message':
    'Tệp này có vẻ là bản xuất Performance của Tradovate. Journalit nhập báo cáo Orders để tái tạo chính xác các lệnh khớp của bạn. Trong Tradovate, hãy vào Reports > Orders và tải tệp CSV xuống.',
  'trade-import.preview.tradovate-performance.guide':
    'Xem hướng dẫn xuất dữ liệu Tradovate',
  'trade-import.preview.ninjatrader-fills.title': 'Sai bản xuất NinjaTrader',
  'trade-import.preview.ninjatrader-fills.message':
    'Đây có vẻ là bản xuất Fills của NinjaTrader. Hãy xuất tab Orders thay thế, hoặc kết nối đồng bộ Tradovate nếu tài khoản của bạn được liên kết với Tradovate.',
  'trade-import.preview.ninjatrader-fills.guide':
    'Xem hướng dẫn xuất dữ liệu NinjaTrader',
  'trade-import.preview.metatrader-statement.title':
    'Báo cáo MetaTrader không được hỗ trợ',
  'trade-import.preview.metatrader-statement.message':
    'Trên máy tính, nhấp chuột phải vào danh sách trong Account History (MT4) hoặc Toolbox > History (MT5). Chọn Save as Report (MT4) hoặc Report (MT5). Tải lên tệp .html hoặc .htm gốc (hoặc .xlsx nếu dùng MT5) mà không chỉnh sửa hay chuyển đổi định dạng. Nếu tệp bị từ chối, hãy chuyển MetaTrader sang tiếng Anh rồi xuất lại báo cáo.',
  'trade-import.preview.metatrader-statement.guide':
    'Xem hướng dẫn xuất MetaTrader',
  'trade-import.preview.tradingview-export.title': 'Sai tệp xuất TradingView',
  'trade-import.preview.tradingview-export.message':
    'Journalit yêu cầu tệp CSV Order History / History của TradingView Paper Trading. Không dùng Account History, dữ liệu biểu đồ, tệp xuất chiến lược hoặc các tệp CSV TradingView khác.',
  'trade-import.preview.tradingview-export.guide':
    'Xem hướng dẫn xuất TradingView',
  'trade-import.preview.tradingview-open-orders.title':
    'Tệp xuất TradingView không đúng: Orders',
  'trade-import.preview.tradingview-open-orders.message':
    'Đây là tệp xuất Orders của TradingView. Tệp chỉ có các lệnh chờ chưa khớp nên không có giao dịch nào để nhập. Trong bảng Paper Trading, mở Export data..., chọn Order History và tải tệp đó lên.',
  'trade-import.preview.tradingview-balance-history.title':
    'Tệp xuất TradingView không đúng: Balance History',
  'trade-import.preview.tradingview-balance-history.message':
    'Đây là tệp xuất Balance History của TradingView. Tệp ghi các thay đổi số dư, không phải lệnh, nên Journalit không thể dựng lại giao dịch của bạn từ đó. Trong bảng Paper Trading, mở Export data..., chọn Order History và tải tệp đó lên.',
  'trade-import.source-recovery.title': 'Tệp này có vẻ là bản xuất từ {source}',
  'trade-import.source-recovery.message':
    'Journalit có thể nhập trực tiếp tệp này bằng {source} thay vì {selected}.',
  'trade-import.source-recovery.continue': 'Tiếp tục với {selected}',
  'trade-import.source-recovery.switch': 'Chuyển sang {source}',
  'trade-import.source-recovery.guide': 'Xem hướng dẫn xuất {source}',
  'trade-import.source-recovery.metatrader.message':
    'Journalit có thể nhập trực tiếp sao kê MetaTrader này, không cần ánh xạ cột.',
  'trade-import.source-recovery.deepcharts.rithmic-message':
    'Tệp này đến từ DeepCharts dù tài khoản khớp lệnh qua Rithmic. Hãy dùng DeepCharts để các giao dịch long và short được đọc đúng từ Trade List.',
  'trade-import.source-recovery.deepcharts.manual-message':
    'Hãy dùng trình nhập DeepCharts. Trình này đọc long và short từ Quantity có dấu hoặc cột Direction của Trade List, nên không cần ánh xạ thủ công.',
  'trade-import.source-recovery.motivewave.title':
    'Tệp này có vẻ là bản xuất khớp lệnh MotiveWave',
  'trade-import.source-recovery.motivewave.message':
    'Hãy dùng MotiveWave để Journalit ghép chính xác các dòng khớp lệnh thành giao dịch đã hoàn tất.',
  'quick-import.message.source-mismatch':
    'Journalit đã xác định một nguồn xuất khác. Hãy xem lại trong Trade Import để đổi nguồn mà không cần tải tệp lên lại.',
  'trade-import.preview.no-eligible':
    'Tệp đã được xử lý thành công, nhưng không có giao dịch mới hoặc đã cập nhật nào đủ điều kiện để nhập. Kiểm tra chi tiết về trùng lặp và phân loại bên dưới.',
  'trade-import.pro-gate.title.one': '{count} giao dịch đã sẵn sàng để nhập',
  'trade-import.pro-gate.title.few': '{count} giao dịch đã sẵn sàng để nhập',
  'trade-import.pro-gate.title.many': '{count} giao dịch đã sẵn sàng để nhập',
  'trade-import.pro-gate.title.other': '{count} giao dịch đã sẵn sàng để nhập',
  'trade-import.pro-gate.subtitle':
    'Kích hoạt PRO để ghi chúng vào vault dưới dạng ghi chú giao dịch.',
  'trade-import.pro-gate.cta': 'Kích hoạt PRO',
  'trade-import.trial-gate.title.one':
    'Nhập giao dịch này với bản dùng thử miễn phí 14 ngày',
  'trade-import.trial-gate.title.few':
    'Nhập {count} giao dịch này với bản dùng thử miễn phí 14 ngày',
  'trade-import.trial-gate.title.many':
    'Nhập {count} giao dịch này với bản dùng thử miễn phí 14 ngày',
  'trade-import.trial-gate.title.other':
    'Nhập {count} giao dịch này với bản dùng thử miễn phí 14 ngày',
  'trade-import.trial-gate.cta': 'Bắt đầu dùng thử miễn phí 14 ngày',
  'trade-import.preview.diagnostics': 'Chi tiết cần xem lại',
  'trade-import.preview.affected-rows': 'Hàng bị ảnh hưởng: {count}',
  'trade-import.table.status': 'Trạng thái',
  'trade-import.table.symbol': 'Mã giao dịch',
  'trade-import.table.direction': 'Hướng',
  'trade-import.table.entry-time': 'Thời gian vào lệnh',
  'trade-import.table.date': 'Ngày',
  'trade-import.table.quantity': 'Số lượng',
  'trade-import.table.result': 'Kết quả',
  'trade-import.table.message': 'Tin nhắn',
  'trade-import.status.new': 'Mới',
  'trade-import.status.already-imported': 'Đã nhập',
  'trade-import.status.other-account': 'Ở tài khoản khác',
  'trade-import.status.other-account.detail': 'Đã nhập vào {account}',
  'trade-import.status.split-across-trades.detail':
    'Các lệnh khớp của giao dịch này đã có trong nhật ký, nằm ở nhiều giao dịch khác nhau. Để thêm các lệnh còn thiếu, hãy nhập cùng khoảng ngày như trước.',
  'trade-import.status.updates-existing': 'Cập nhật giao dịch hiện có',
  'trade-import.status.possible-duplicate': 'Có thể trùng lặp',
  'trade-import.status.needs-review': 'Cần xem lại',
  'trade-import.status.duplicate-in-file': 'Trùng lặp trong tệp',
  'trade-import.status.invalid': 'Giao dịch không hợp lệ',
  'trade-import.status.no-open-trade': 'Không có giao dịch mở để đóng',
  'trade-import.status.multiple-open-trades': 'Nhiều giao dịch mở khớp',
  'trade-import.status.quantity-mismatch': 'Khối lượng không khớp',
  'trade-import.commit-failure.update-target-changed':
    'Giao dịch mà dòng này cập nhật đã bị thay đổi hoặc xóa sau khi xem trước. Hãy nhập lại tệp.',
  'trade-import.commit-failure.tradovate-overlap':
    'Trùng với một giao dịch đã đồng bộ từ Tradovate nhưng không thể ghép với giao dịch đó.',
  'trade-import.server-deletion.deleted':
    'Giao dịch đã xóa khỏi máy chủ Journalit: {count}',
  'trade-import.server-deletion.kept':
    'Giao dịch được giữ lại vì một lần nhập khác cũng chứa chúng: {count}',
  'trade-import.server-deletion.blocked-broker-connected':
    'Tài khoản này được đồng bộ bởi kết nối broker. Hãy ngắt kết nối broker để xóa dữ liệu của nó.',
  'trade-import.server-deletion.blocked-broker-history':
    'Tài khoản này có lịch sử đồng bộ broker và không thể xóa tại đây. Hãy xóa từng lần nhập.',
  'trade-import.server-deletion.failed':
    'Không thể xóa trên máy chủ Journalit.',
  'trade-import.server-deletion.notice':
    'Ghi chú giao dịch đã chuyển vào thùng rác sau khi xóa trên máy chủ: {count}',
  'trade-import.server-deletion.account.title': 'Xóa tài khoản trên máy chủ?',
  'trade-import.server-deletion.account.message':
    'Thao tác này xóa vĩnh viễn "{account}" và các giao dịch đã nhập của nó ({count} trên máy chủ) khỏi máy chủ Journalit, đồng thời chuyển ghi chú của chúng vào thùng rác trong mọi kho đã đồng bộ. Bạn có thể nhập lại các tệp sau đó.',
  'trade-import.server-deletion.account.confirm': 'Xóa khỏi máy chủ',
  'trade-import.server-deletion.account.button': 'Xóa khỏi máy chủ',
  'trade-import.history.title': 'Lịch sử nhập',
  'trade-import.completion.wrong-account': 'Nhập nhầm tài khoản?',
  'trade-import.completion.undo-import': 'Hoàn tác lần nhập này',
  'trade-import.action.manage-imports': 'Quản lý các lần nhập trước',
  'trade-import.history.loading': 'Đang tải lịch sử nhập…',
  'trade-import.history.load-failed': 'Không thể tải lịch sử nhập.',
  'trade-import.history.empty': 'Chưa có lần nhập nào.',
  'trade-import.history.trades-on-server': '{count} trên máy chủ',
  'trade-import.history.delete.title': 'Xóa lần nhập này?',
  'trade-import.history.delete.message':
    'Thao tác này xóa vĩnh viễn khỏi máy chủ Journalit các giao dịch mà lần nhập này đã thêm vào "{account}" ({count} trên máy chủ) và chuyển ghi chú của chúng vào thùng rác trong mọi kho đã đồng bộ. Các giao dịch cũng có trong lần nhập khác sẽ được giữ lại. Bạn có thể nhập lại tệp sau đó.',
  'trade-import.history.delete.updates-kept':
    'Các thay đổi đối với giao dịch đã nhập trước đó, chẳng hạn như đóng chúng, được giữ nguyên.',
  'trade-import.history.delete.message-updates-only':
    'Lần nhập này chỉ thay đổi các giao dịch đã nhập trước đó, chẳng hạn như đóng chúng. Xóa nó sẽ gỡ nó khỏi lịch sử nhập; các thay đổi đó được giữ nguyên.',
  'trade-import.history.delete.message-none-deleted':
    'Không giao dịch nào bị xóa: mọi giao dịch trong lần nhập này cũng có trong một lần nhập khác. Xóa chỉ gỡ nó khỏi lịch sử nhập.',
  'trade-import.history.delete.confirm': 'Xóa lần nhập',
  'trade-import.history.load-more': 'Tải thêm',
  'account.edit.modal.delete.delete-server-trades':
    'Đồng thời xóa các giao dịch đã nhập khỏi máy chủ Journalit ({count} trên máy chủ). Ghi chú của chúng sẽ được chuyển vào thùng rác trong mọi kho đã đồng bộ, kể cả khi bạn giữ chúng ở đây.',
  'trade-import.preview.other-account.message':
    'Đã có trong {account} ({count}) nên sẽ bị bỏ qua.',
  'trade-import.preview.other-account.import-instead': 'Nhập vào {account}',
  'trade-import.preview.other-account.undo-earlier': 'Hoàn tác lần nhập trước',
  'trade-import.action.confirm': 'Xác nhận nhập',
  'trade-import.action.activate-pro.one':
    'Kích hoạt PRO để nhập {count} giao dịch',
  'trade-import.action.activate-pro.few':
    'Kích hoạt PRO để nhập {count} giao dịch',
  'trade-import.action.activate-pro.many':
    'Kích hoạt PRO để nhập {count} giao dịch',
  'trade-import.action.activate-pro.other':
    'Kích hoạt PRO để nhập {count} giao dịch',
  'trade-import.action.importing-count.one': 'Đang nhập {count} giao dịch…',
  'trade-import.action.importing-count.few': 'Đang nhập {count} giao dịch…',
  'trade-import.action.importing-count.many': 'Đang nhập {count} giao dịch…',
  'trade-import.action.importing-count.other': 'Đang nhập {count} giao dịch…',
  'trade-import.action.sign-in-to-import.one':
    'Đăng nhập để nhập {count} giao dịch',
  'trade-import.action.sign-in-to-import.few':
    'Đăng nhập để nhập {count} giao dịch',
  'trade-import.action.sign-in-to-import.many':
    'Đăng nhập để nhập {count} giao dịch',
  'trade-import.action.sign-in-to-import.other':
    'Đăng nhập để nhập {count} giao dịch',
  'trade-import.notice.signed-out-rate-limited':
    'Đã đạt giới hạn xem trước trong giờ này. Đăng nhập để tiếp tục nhập.',
  'trade-import.notice.signed-out-file-too-large':
    'Tệp lớn hơn {size} MB cần có tài khoản. Đăng nhập để xem trước tệp này.',
  'trade-import.action.cancel-preview': 'Hủy xem trước',
  'trade-import.broker.manual': 'Ánh xạ thủ công',
  'trade-import.source.title': 'Các giao dịch này đến từ đâu?',
  'trade-import.source.subtitle':
    'Chọn nền tảng bạn đã xuất dữ liệu. Journalit đọc trực tiếp định dạng tệp của nó, không cần ánh xạ cột.',
  'trade-import.source.search': 'Tìm broker và nền tảng',
  'trade-import.source.sync-available': 'Cũng hỗ trợ Trade Sync tự động',
  'trade-import.source.manual.tile': 'Bảng tính riêng / tệp khác',
  'trade-import.source.manual.title': 'Bảng tính riêng hoặc tệp khác',
  'trade-import.source.manual.hint':
    'Bạn sẽ ghép các cột trong tệp với trường của Journalit.',
  'trade-import.source.native.hint':
    'Định dạng tệp được đọc tự động, không cần ánh xạ.',
  'trade-import.source.guide': 'Cách xuất dữ liệu',
  'trade-import.source.change': 'Thay đổi',
  'trade-import.recovery.wrong-source.title':
    'Tệp này có vẻ không phải tệp {source}',
  'trade-import.recovery.wrong-source.suggested-message':
    'Có vẻ đây là tệp xuất từ {source}.',
  'trade-import.recovery.wrong-source.suggested-action':
    'Nhập dưới dạng {source}',
  'trade-import.recovery.wrong-source.manual-message':
    'Hãy thử nhập dưới dạng bảng tính của bạn và ghép các cột.',
  'trade-import.recovery.wrong-source.manual-action':
    'Nhập dưới dạng bảng tính riêng',
  'trade-import.recovery.rithmic-order-history.title':
    'Định dạng Rithmic không được hỗ trợ',
  'trade-import.recovery.rithmic-order-history.message':
    'Tải lên bản xuất lịch sử lệnh Rithmic hoặc chọn nền tảng đã tạo tệp này.',
  'trade-import.recovery.no-trade-rows.title':
    'Tệp này không có giao dịch nào để nhập',
  'trade-import.recovery.no-trade-rows.message':
    'Khắc phục điều này trong lần xuất mới, rồi chọn tệp mới.',
  'trade-import.action.choose-another-file': 'Chọn tệp khác',
  'trade-import.source.change-action': 'Đổi nguồn',
  'trade-import.sync-suggestion.full.title': '{broker} có thể đồng bộ tự động',
  'trade-import.sync-suggestion.full.body':
    'Trade Sync tự đưa giao dịch mới vào, không cần xuất tệp. Bạn vẫn có thể nhập tệp bên dưới.',
  'trade-import.sync-suggestion.partial.title':
    'Dùng {provider}? Hãy đồng bộ thay thế',
  'trade-import.sync-suggestion.partial.body':
    'Trade Sync tự động đưa giao dịch {provider} vào. Các sao kê khác vẫn nhập ở bên dưới.',
  'trade-import.sync-suggestion.action': 'Thiết lập Trade Sync',
  'trade-import.sync-suggestion.sync-only.title':
    '{broker} kết nối qua Trade Sync',
  'trade-import.sync-suggestion.sync-only.body':
    'Không cần xuất tệp: Trade Sync tự động đưa giao dịch {broker} vào. Vẫn có tệp {broker}? Chọn Không có trong danh sách / tệp tùy chỉnh.',
  'trade-import.sync-suggestion.action.open': 'Mở Trade Sync',

  'home.quick-links.quick-import': 'Nhập nhanh',

  
  'command.open-setups': 'Mở thiết lập',
  'setups.create.title': 'Tạo setup',
  'setups.create.field.name': 'Tên setup',
  'setups.create.placeholder.name': 'Đà mở cửa',
  'setups.create.field.status': 'Trạng thái',
  'setups.create.field.direction': 'Hướng',
  'setups.create.field.color': 'Màu sắc',
  'setups.create.field.color-description': 'Chọn màu để nhận diện setup này.',
  'setups.create.profile.heading': 'Các trường ưu tiên',
  'setups.create.profile.optional-label': '(Không bắt buộc)',
  'setups.create.field.sessions': 'Phiên giao dịch',
  'setups.create.field.preferred-sessions-tooltip':
    'Quản lý các phiên này trong Cài đặt → Nhật ký → Session mode.',
  'setups.create.placeholder.preferred-sessions': 'London, New York',
  'setups.create.field.timeframes': 'Khung thời gian',
  'setups.create.placeholder.preferred-timeframes': '5m, 15m, 1h',
  'setups.create.field.tickers': 'Ticker',
  'setups.create.placeholder.preferred-tickers': 'ES, NQ, EURUSD',
  'setups.create.direction.any': 'Không chỉ định',
  'setups.create.direction.long': 'Mua',
  'setups.create.direction.short': 'Bán',
  'setups.create.direction.both': 'Cả hai',
  'setups.create.field.linked-notes': 'Ghi chú liên kết',
  'setups.create.field.linked-notes-desc':
    'Gắn các ghi chú hiện có mô tả playbook cho setup này.',
  'setups.create.linked-notes.empty': 'Chưa liên kết ghi chú nào.',
  'setups.create.linked-notes.add': '+ Liên kết ghi chú',
  'setups.create.linked-notes.remove': 'Xóa ghi chú liên kết',
  'setups.create.linked-notes.picker-title': 'Chọn ghi chú playbook',
  'setups.create.linked-notes.search': 'Tìm ghi chú...',
  'setups.create.linked-notes.no-notes': 'Không tìm thấy ghi chú Markdown.',
  'setups.create.button.creating': 'Đang tạo...',
  'setups.create.button.create': 'Tạo setup',
  'setups.create.success': 'Đã tạo setup "{name}" thành công',
  'setups.create.error.name-required': 'Tên setup là bắt buộc',
  'setups.create.error.failed': 'Không thể tạo setup',
  'setups.edit.title': 'Sửa setup',
  'setups.edit.button.saving': 'Đang lưu...',
  'setups.edit.button.save': 'Lưu setup',
  'setups.edit.button.rename-and-update': 'Đổi tên và cập nhật giao dịch',
  'setups.edit.rename-warning.title': 'Đổi tên setup và cập nhật giao dịch',
  'setups.edit.rename-warning.message':
    'Đổi tên {oldName} thành {newName} sẽ cập nhật các ghi chú giao dịch đang dùng tên setup cũ.',
  'setups.edit.delete.button': 'Xóa setup',
  'setups.edit.delete.title': 'Xóa setup',
  'setups.edit.delete.confirm': 'Xác nhận xóa',
  'setups.edit.delete.warning':
    'Việc xóa "{name}" sẽ xóa vĩnh viễn setup và gỡ setup khỏi các giao dịch liên kết. Bạn không thể hoàn tác thao tác này.',
  'setups.edit.delete.success': 'Đã xóa setup "{name}"',
  'setups.edit.delete.error': 'Không thể xóa setup',
  'setups.edit.success': 'Đã cập nhật setup "{name}" thành công',
  'setups.edit.error.failed': 'Không thể cập nhật setup',
  'setups.view.compare.empty-submessage':
    'Chọn hai thẻ setup từ phần tổng quan để tạo báo cáo so sánh song song.',
  'setups.view.compare.reason.higher.total-r': 'Tổng R cao hơn',
  'setups.view.compare.reason.lower.total-r': 'Tổng R thấp hơn',
  'setups.view.compare.reason.similar.total-r': 'Tổng R tương đương',

  'setups.guide.create-new-setup.title': 'Tạo thiết lập mới',
  'setups.guide.create-new-setup.description':
    'Dùng Thiết lập mới để thêm playbook. Hộp thoại sẽ hướng dẫn chi tiết, ghi chú liên kết và quy tắc.',
  'setups.guide.detail-intro.title': 'Đây là trang thiết lập',
  'setups.guide.detail-intro.description':
    'Trang thiết lập tập trung vào một playbook với biểu đồ hiệu suất, bối cảnh, tài liệu tham khảo, thao tác và quy tắc thực thi.',
  'setups.guide.detail-actions.title': 'Thao tác thiết lập',
  'setups.guide.detail-actions.description':
    'Dùng các nút này để mở giao dịch liên quan hoặc chỉnh sửa chi tiết, ghi chú liên kết, ảnh chụp và quy tắc playbook.',
  'setups.guide.empty.create-setup.title': 'Bắt đầu với thiết lập mới',
  'setups.guide.empty.create-setup.description':
    'Hãy tạo một thiết lập trước. Khi đã có, hướng dẫn này sẽ tiếp tục quy trình bình thường.',

  'setups.guide.switcher.title': 'Setups và Lỗi giao dịch',
  'setups.guide.switcher.description':
    'Chuyển giữa Setups và Lỗi giao dịch tại đây. Lỗi giao dịch cho thấy thói quen nào khiến bạn mất tiền.',
  'setups.guide.whats-new.mistakes.switcher.title': 'Mới: Lỗi giao dịch',
  'setups.guide.whats-new.mistakes.switcher.description':
    'Dùng nút chuyển này để đi từ Setups sang Lỗi giao dịch. Lỗi giao dịch giờ có trang riêng.',
  'setups.guide.whats-new.mistakes.page.title': 'Lỗi giao dịch cho thấy gì',
  'setups.guide.whats-new.mistakes.page.description':
    'Lỗi giao dịch xếp các lỗi bạn gắn trên giao dịch theo chi phí, và mỗi lỗi có một trang với kế hoạch khắc phục. Bạn cũng có thể mở nó từ thanh bên.',
  'setups.guide.intro.title': 'Chào mừng đến Setups',
  'setups.guide.intro.description':
    'Chế độ xem này gom playbook thiết lập, giao dịch liên kết, ghi chú, ảnh chụp và quy tắc vào một nơi.',
  'setups.guide.view-tabs.title': 'Chuyển chế độ xem thiết lập',
  'setups.guide.view-tabs.description':
    'Dùng các tab này để chuyển giữa tổng quan, cặp thiết lập và so sánh khi có đủ thiết lập.',
  'setups.guide.setup-cards.title': 'Thẻ thiết lập',
  'setups.guide.setup-cards.description':
    'Thẻ tóm tắt từng thiết lập với chỉ số chính, trạng thái, ngày giao dịch gần nhất và xu hướng hiệu suất nhỏ.',
  'setups.guide.open-detail.title': 'Mở trang thiết lập',
  'setups.guide.open-detail.description':
    'Khi sẵn sàng, hãy mở một thẻ setup để xem trang của nó. Một hướng dẫn ngắn sẽ chờ bạn ở đó.',
  'setups.guide.detail-performance.title': 'Hiệu suất chi tiết',
  'setups.guide.detail-performance.description':
    'Tab Hiệu suất hiển thị biểu đồ và chỉ số chính theo thời gian, gồm P&L, win rate, kỳ vọng và drawdown.',
  'setups.guide.detail-context.title': 'Bối cảnh thiết lập',
  'setups.guide.detail-context.description':
    'Bảng này giữ sức khỏe thiết lập, mục cần chú ý, ghi chú liên kết và ảnh chụp ở gần.',
  'setups.guide.detail-playbook.title': 'Ghi chú playbook',
  'setups.guide.detail-playbook.description':
    'Khu vực playbook xem trước ghi chú liên kết. Nó có thể là markdown, hình ảnh, Excalidraw hoặc bất kỳ tài liệu tham khảo nào.',
  'setups.guide.detail-rules.title': 'Quy tắc thực thi',
  'setups.guide.detail-rules.description':
    'Quy tắc ghi lại checklist có cấu trúc về điều kiện, điểm vào, rủi ro và lỗi cần tránh.',

  'setups.guide.compare-select.title': 'Chọn hai thiết lập',
  'setups.guide.compare-summary.title': 'Đây là trang so sánh',
  'setups.guide.compare-summary.description':
    'Trang này so sánh hai thiết lập cạnh nhau. Hàng trên cùng hiển thị bên thắng, lợi thế kỳ vọng, độ tin cậy và lý do một thiết lập có lợi thế.',
  'setups.guide.compare-body.title': 'Hàng tóm tắt so sánh',
  'setups.guide.compare-body.description':
    'Hàng trên cùng tóm tắt so sánh: bên thắng, lợi thế kỳ vọng, độ tin cậy và lý do tạo lợi thế.',
  'setups.guide.compare-details.title': 'Chi tiết so sánh',
  'setups.guide.compare-details.description':
    'Dùng bảng chỉ số và biểu đồ lũy kế để hiểu hai thiết lập khác nhau như thế nào.',
  'setups.guide.detail-execution-gap.title': 'Phân tích khoảng cách thực thi',
  'setups.guide.detail-execution-gap.description':
    'Khi có giao dịch bỏ lỡ hoặc backtest, tab này so sánh phần đã thực thi với cơ hội bỏ lỡ hoặc benchmark.',

  'setups.view.open-as-markdown': 'Mở dưới dạng Markdown',
  'setups.view.open-as-setup': 'Mở dưới dạng Setup Journalit',

  'setups.view.overview.mode.pairs': 'Cặp',
  'setups.view.pairs.summary-aria': 'Tóm tắt cặp setup',
  'setups.view.pairs.best': 'Cặp tốt nhất',
  'setups.view.pairs.worst': 'Cặp kém nhất',
  'setups.view.pairs.worst-short': 'Kém nhất',
  'setups.view.pairs.empty': 'Chưa có cặp setup nào có từ 5 giao dịch trở lên.',
  'setups.view.pairs.empty-submessage':
    'Cặp sẽ xuất hiện khi hai setup có đủ giao dịch liên kết chung.',
  'setups.view.pairs.privacy': 'Hiệu suất cặp bị ẩn khi bật chế độ riêng tư.',

  'setups.view.pairs.metric-aria': 'Chỉ số cặp',
  'setups.view.pairs.metric.edge': 'Lợi thế cặp',
  'setups.view.pairs.metric.edge-short': 'lợi thế',
  'setups.view.pairs.edge-label': 'Lợi thế',
  'setups.view.pairs.metric.expectancy': 'Kỳ vọng cặp',

  'setups.view.pairs.together': 'Cùng nhau',
  'setups.view.pairs.table.setup-pair': 'Cặp setup',

  'setups.view.pairs.evidence': 'Bằng chứng',
  'setups.view.pairs.edge-comparison': 'So sánh lợi thế',
  'setups.view.pairs.edge-caption': 'Lợi thế kết hợp: {edge}',
  'setups.view.overview.setup-filter.all': 'Setup: Tất cả',
  'setups.view.overview.setup-filter.selected': 'Setup: đã chọn {count}',
  'setups.view.overview.setup-filter.aria': 'Chọn setup để hiển thị',
  'setups.view.overview.setup-filter.select-all': 'Chọn tất cả',
  'setups.view.overview.setup-filter.clear': 'Xóa',

  'setups.view.overview.pnl-chart.dropdown-label': 'Cumulative P&L',

  'setups.view.overview.pnl-chart.combined': 'Tất cả setup',
  'setups.view.overview.pnl-chart.selected-combined': 'Setup đã chọn',

  'setups.view.overview.pnl-chart.hidden':
    'P&L theo thời gian của setup bị ẩn khi bật chế độ riêng tư.',
  'setups.view.overview.pnl-chart.trade': 'Giao dịch',
  'setups.view.overview.pnl-chart.start': 'Bắt đầu',
  'setups.view.ranking.empty-submessage':
    'Ghi lại giao dịch có setup để bắt đầu xếp hạng hiệu suất.',
  'setups.view.empty.no-setups-submessage':
    'Setup tập hợp ghi chú playbook, quy tắc, giao dịch và hiệu suất của bạn ở một nơi.',
  'setups.view.detail.no-playbook-note':
    'Liên kết một ghi chú playbook để xem trước tại đây.',
  'setups.view.detail.link-playbook-note': 'Liên kết ghi chú',
  'setups.view.detail.change-playbook-note': 'Đổi ghi chú',

  'setups.view.detail.playbook-note-modal.empty':
    'Không tìm thấy ghi chú phù hợp.',
  'setups.view.detail.empty-playbook-note':
    'Ghi chú playbook đã liên kết đang trống.',
  'setups.view.detail.rules.edit': 'Chỉnh sửa quy tắc',

  'setups.view.detail.rules.add': 'Thêm quy tắc',

  'setups.view.detail.rules.empty-title': 'Xây dựng playbook cho setup',
  'setups.view.detail.rules.use-template': 'Dùng mẫu',
  'setups.view.detail.rules.applying-template': 'Đang áp dụng mẫu...',
  'setups.view.detail.rules.add-custom': 'Quy tắc tùy chỉnh',
  'setups.view.detail.rules.template-error': 'Không thể áp dụng mẫu playbook.',
  'setups.view.detail.rules.template.best-conditions': 'Điều kiện tốt nhất',
  'setups.view.detail.rules.template.entry-criteria': 'Tiêu chí vào lệnh',
  'setups.view.detail.rules.template.invalidation': 'Điều kiện vô hiệu',
  'setups.view.detail.rules.template.risk-management': 'Rủi ro / Quản lý',
  'setups.view.detail.rules.template.avoid-when': 'Tránh khi',
  'setups.view.detail.rules.template.common-mistakes': 'Sai lầm thường gặp',
  'setups.view.detail.rules.template.rule.best-conditions':
    'Bối cảnh thị trường ủng hộ setup này',
  'setups.view.detail.rules.template.rule.entry-criteria':
    'Điểm kích hoạt vào lệnh được xác định rõ',
  'setups.view.detail.rules.template.rule.invalidation':
    'Điểm vô hiệu rõ ràng trước khi vào lệnh',
  'setups.view.detail.rules.template.rule.risk-management':
    'Rủi ro chấp nhận được và mục tiêu đã xác định',
  'setups.view.detail.rules.template.rule.avoid-when':
    'Không có điều kiện cần tránh',
  'setups.view.detail.rules.template.rule.common-mistakes':
    'Tránh được các lỗi thực thi đã biết',
  'setups.view.detail.rules.field.label': 'Quy tắc',
  'setups.view.detail.rules.field.description': 'Chi tiết',
  'setups.view.detail.rules.field.group': 'Nhóm',
  'setups.view.detail.rules.move-up': 'Di chuyển quy tắc lên',
  'setups.view.detail.rules.move-down': 'Di chuyển quy tắc xuống',
  'setups.view.detail.rules.delete': 'Xóa quy tắc',
  'setups.view.detail.rules.save-error': 'Không thể lưu quy tắc setup.',
  'setups.view.detail.rules.validation-label':
    'Thêm tên quy tắc hoặc xóa quy tắc trống trước khi lưu.',
  'setups.view.detail.rules.groups': 'Nhóm',
  'setups.view.detail.rules.add-group': 'Thêm nhóm',
  'setups.view.detail.rules.new-group': 'Nhóm mới',
  'setups.view.detail.rules.validation-group':
    'Thêm tên nhóm hoặc xóa nhóm trống trước khi lưu.',
  'setups.view.detail.rules.summary': '{count} quy tắc · {groups} nhóm',

  'setups.view.detail.rule.category.context': 'Bối cảnh',
  'setups.view.detail.rule.category.entry': 'Vào lệnh',
  'setups.view.detail.rule.category.exit': 'Thoát lệnh',
  'setups.view.detail.rule.category.risk': 'Rủi ro',
  'setups.view.detail.rule.category.management': 'Quản lý',
  'setups.view.detail.rule.category.invalidation': 'Vô hiệu',
  'setups.view.detail.rule.category.psychology': 'Tâm lý',
  'setups.view.detail.performance.drawdown': 'Sụt giảm',
  'setups.view.detail.performance.empty-submessage':
    'Các giao dịch dùng setup này sẽ xuất hiện ở đây khi bạn bắt đầu ghi lại chúng.',
  'setups.view.detail.analysis.performance': 'Hiệu suất',
  'setups.view.detail.analysis.execution-gap': 'Khoảng cách thực thi',
  'setups.view.detail.analysis.tabs-aria': 'Các tab hiệu suất setup',
  'setups.view.detail.brief.linked-notes-add': 'Sửa ghi chú liên kết',

  'setups.view.detail.execution-gap.live-pnl': 'P&L thực tế',
  'setups.view.detail.execution-gap.live-r': 'R giao dịch thật',
  'setups.view.detail.execution-gap.missed-edge': 'Lợi thế bỏ lỡ',
  'setups.view.detail.execution-gap.live-plus-missed': 'Thực tế + Bỏ lỡ',
  'setups.view.detail.execution-gap.backtest': 'Backtest',

  'setups.view.detail.execution-gap.capture-rate': 'Tỷ lệ nắm bắt',
  'setups.view.detail.execution-gap.capture-rate-tooltip':
    'P&L thực tế ÷ (P&L thực tế + P&L giao dịch bị lỡ). Cho biết bạn đã nắm bắt được bao nhiêu phần lợi thế sẵn có.',
  'setups.view.detail.execution-gap.average-r-delta': 'Chênh lệch R TB',
  'setups.view.detail.execution-gap.live-execution': 'Thực thi thực tế',
  'setups.view.detail.execution-gap.backtest-benchmark': 'Mốc so sánh backtest',
  'setups.view.detail.execution-gap.hidden':
    'Khoảng cách thực thi bị ẩn trong chế độ riêng tư.',
  'setups.view.detail.execution-gap.empty':
    'Ghi lại giao dịch bị lỡ hoặc giao dịch backtest cho setup này để phân tích khoảng cách thực thi.',
  'setups.view.detail.brief.linked-notes': '{count}',
  'setups.view.detail.brief.screenshots': '{count}',
  'setups.view.detail.brief.no-screenshots':
    'Chưa có ảnh chụp màn hình nào được liên kết.',
  'setups.view.detail.brief.screenshot-alt': '{index}',
  'setups.view.detail.brief.screenshot-open': '{index}',
  'setups.view.detail.brief.count.rules.one': '{count} quy tắc',
  'setups.view.detail.brief.count.rules.few': '{count} quy tắc',
  'setups.view.detail.brief.count.rules.many': '{count} quy tắc',
  'setups.view.detail.brief.count.rules.other': '{count} quy tắc',
  'setups.view.detail.brief.count.notes.one': '{count} ghi chú',
  'setups.view.detail.brief.count.notes.few': '{count} ghi chú',
  'setups.view.detail.brief.count.notes.many': '{count} ghi chú',
  'setups.view.detail.brief.count.notes.other': '{count} ghi chú',
  'setups.view.detail.brief.count.images.one': '{count} hình ảnh',
  'setups.view.detail.brief.count.images.few': '{count} hình ảnh',
  'setups.view.detail.brief.count.images.many': '{count} hình ảnh',
  'setups.view.detail.brief.count.images.other': '{count} hình ảnh',
  'setups.view.detail.brief.more': '{count}',
  'setups.view.detail.attention.title': 'Cần chú ý',
  'setups.view.detail.attention.count.one': '{count} mục',
  'setups.view.detail.attention.count.few': '{count} mục',
  'setups.view.detail.attention.count.many': '{count} mục',
  'setups.view.detail.attention.count.other': '{count} mục',
  'setups.view.detail.attention.empty': 'Không tìm thấy vấn đề nào của setup.',
  'setups.view.detail.attention.show-more': '+{count} mục khác',
  'setups.view.detail.attention.show-less': 'Thu gọn',
  'setups.view.detail.attention.no-playbook-title': 'Liên kết ghi chú playbook',
  'setups.view.detail.attention.no-playbook-detail':
    'Liên kết một ghi chú nguồn để có bối cảnh và ví dụ.',
  'setups.view.detail.attention.no-rules-title': 'Xây dựng playbook thực thi',
  'setups.view.detail.attention.no-rules-detail':
    'Thêm tiêu chí cho điểm vào, điểm vô hiệu, rủi ro và sai lầm.',

  'setups.view.detail.attention.no-trades-title': 'Chưa có giao dịch thực tế',
  'setups.view.detail.attention.no-trades-detail':
    'Chưa có lịch sử giao dịch thực tế được liên kết.',
  'setups.view.detail.attention.no-screenshots-title': 'Lưu ảnh chụp ví dụ',
  'setups.view.detail.attention.no-screenshots-detail':
    'Đính kèm ảnh chụp màn hình vào giao dịch để làm ví dụ khi đánh giá.',
  'setups.view.detail.attention.stale-title': 'Xem lại mức độ phù hợp gần đây',
  'setups.view.detail.attention.stale-detail':
    'Setup này chưa được giao dịch trong {count} ngày.',
  'setups.view.detail.attention.profit-factor-title': 'Hiệu suất cần xem lại',
  'setups.view.detail.attention.profit-factor-detail':
    'Profit factor dưới 1.0 trên các giao dịch đã liên kết.',
  'setups.view.detail.attention.expectancy-title': 'Kỳ vọng đang âm',
  'setups.view.detail.attention.expectancy-detail':
    'Kết quả trung bình của các giao dịch liên kết thấp hơn hòa vốn.',
  'setups.view.card.open-named': '{name}',
  'setups.view.card.status.active': 'Ổn định',
  'setups.view.card.status.monitor': 'Theo dõi',
  'setups.view.card.status.review': 'Xem lại',
  'setups.view.date.days-ago': '{count}',

  'home.widget.profit-target-widget.name': 'Mục tiêu lợi nhuận',
  'home.widget.profit-target-widget.description':
    'Tiến độ mục tiêu lợi nhuận theo tài khoản',
  'home.widget.eval-roi.name': 'ROI đánh giá',
  'home.widget.mistakes-clean.name': 'Giao dịch sạch',
  'home.widget.mistakes-clean.description':
    'Tỷ lệ 25 giao dịch gần nhất không có lỗi và lỗi bạn mắc thường xuyên nhất',
  'home.widget.mistakes-clean.title': 'Giao dịch sạch',
  'home.widget.mistakes-clean.window': '{count} giao dịch gần nhất',
  'home.widget.mistakes-clean.clean': 'sạch',
  'home.widget.mistakes-clean.change': '{change}%',
  'home.widget.mistakes-clean.most-frequent': 'Lỗi thường gặp nhất:',
  'home.widget.mistakes-clean.strip-label':
    '{clean} trong {total} giao dịch gần nhất không có lỗi, cũ nhất trước',
  'home.widget.mistakes-clean.empty-trades': 'Chưa có giao dịch',
  'home.widget.mistakes-clean.empty-mistakes':
    'Gắn lỗi cho giao dịch để theo dõi giao dịch sạch',
  'home.widget.mistakes-clean.unable-to-load': 'Không thể tải lỗi',
  'home.widget.challenge-alerts.name': 'Cảnh báo challenge',
  'home.widget.challenge-alerts.description':
    'Tài khoản prop thất bại, đạt hoặc sẵn sàng rút',
  'home.widget.eval-roi.description':
    'Phí thử thách prop so với khoản chi trả đã nhận',
  'trade-import.restore.complete':
    'Đã khôi phục {written} giao dịch đã nhập; {failed} thất bại.',
  'trade-import.restore.broker-label': 'Khôi phục backend',
  'trade-sync.source.metatrader': 'MetaTrader',
  'trade-sync.providers.title': 'Đồng bộ giao dịch',

  'trade-sync.source.trade-import': 'Trade Import',
  'trade-sync.source.tradovate': 'Tradovate',
  'trade-sync.source.metatrader.description':
    'Đồng bộ giao dịch từ báo cáo MetaTrader được tải lên qua kết nối FTP của bạn.',
  'trade-sync.source.trade-import.description':
    'Khôi phục các lần nhập tệp broker giữa các vault và phục hồi ghi chú giao dịch cục bộ bị thiếu.',
  'trade-sync.source.tradovate.description':
    'Đồng bộ giao dịch Tradovate trên đám mây và ghi chúng vào kho này.',
  'trade-sync.tradovate.status-failed': 'Không thể tải trạng thái Tradovate.',
  'trade-sync.tradovate.last-sync': 'Lần đồng bộ gần nhất',
  'trade-sync.tradovate.last-projection': 'Lần chiếu gần nhất',
  'trade-sync.tradovate.pending-projections': '{count} bản chiếu đang chờ',
  'trade-sync.tradovate.pending-acks': '{count} ACK cục bộ đang chờ',
  'trade-sync.source.rithmic': 'Rithmic',
  'trade-sync.sync-stopped.title': 'Đồng bộ đã dừng',
  'trade-sync.sync-stopped.reconnect': 'Kết nối lại',
  'trade-sync.sync-stopped.until-reconnect':
    'Giao dịch mới từ {connection} sẽ không được đồng bộ cho đến khi bạn kết nối lại.',
  'trade-sync.sync-stopped.not-listed':
    'Tài khoản này không còn hiển thị tại {broker}. Nếu bạn vẫn dùng, hãy kết nối lại.',
  'trade-sync.sync-stopped.tradovate.renewal-exhausted':
    'Tradovate đã ngừng cho phép Journalit gia hạn đăng nhập.',
  'trade-sync.sync-stopped.tradovate.signed-out':
    'Tradovate đã đăng xuất Journalit khỏi tài khoản của bạn.',
  'trade-sync.sync-stopped.ctrader.approve-again':
    'cTrader cần bạn phê duyệt lại quyền truy cập của Journalit.',
  'trade-sync.sync-stopped.rithmic.agreements':
    'Rithmic cần bạn chấp nhận các thỏa thuận của họ. Hãy đăng nhập R|Trader một lần và chấp nhận.',
  'trade-sync.sync-stopped.rithmic.invalid-credentials':
    'Rithmic đã từ chối tên người dùng hoặc mật khẩu đã lưu của bạn.',
  'trade-sync.sync-stopped.rithmic.log-in-again':
    'Rithmic cần bạn đăng nhập lại.',
  'trade-sync.source.rithmic.description':
    'Đồng bộ giao dịch Rithmic trên đám mây và chiếu chúng vào kho lưu trữ này.',
  'trade-sync.rithmic.plugin-sync-description':
    'Kết nối Rithmic trên Journalit.co, sau đó đồng bộ tại đây để ghi hoạt động Rithmic mới nhất vào kho lưu trữ này.',
  'trade-sync.rithmic.status-failed': 'Không thể tải trạng thái Rithmic.',
  'trade-sync.rithmic.status.connecting': 'Đang kết nối',
  'trade-sync.rithmic.status.paused': 'Đã tạm dừng',
  'trade-sync.rithmic.status.waiting-for-accounts': 'Đang chờ tài khoản',
  'trade-sync.rithmic.status.reauthorization-required':
    'Cần ủy quyền lại trên Journalit.co',
  'trade-sync.rithmic.status.error': 'Lỗi kết nối',
  'trade-sync.rithmic.no-connections':
    'Kết nối tài khoản Rithmic trên Journalit.co để đồng bộ tại đây.',
  'trade-sync.rithmic.connect': 'Kết nối',
  'trade-sync.rithmic.manage': 'Quản lý trên Journalit.co',
  'trade-sync.rithmic.system': 'Hệ thống Rithmic',
  'trade-sync.rithmic.accounts': 'Tài khoản',
  'trade-sync.rithmic.last-sync': 'Lần đồng bộ cuối',
  'trade-sync.rithmic.last-provider-event': 'Sự kiện nhà cung cấp gần nhất',
  'trade-sync.rithmic.last-durable-fill': 'Lệnh khớp được lưu gần nhất',
  'trade-sync.rithmic.last-reconciliation': 'Lần đối soát gần nhất',
  'trade-sync.rithmic.never': 'Chưa bao giờ',
  'trade-sync.rithmic.job.running': 'Đang đồng bộ…',
  'trade-sync.rithmic.job.last': 'Tác vụ gần nhất: {status}',
  'trade-sync.job.status.queued': 'Đang chờ',
  'trade-sync.job.status.running': 'Đang chạy',
  'trade-sync.job.status.succeeded': 'Thành công',
  'trade-sync.job.status.partial': 'Một phần',
  'trade-sync.job.status.failed': 'Thất bại',
  'trade-sync.job.status.cancelled': 'Đã hủy',
  'trade-sync.job.status.unknown': 'Không rõ',
  'trade-sync.rithmic.sync-to-vault': 'Đồng bộ',
  'trade-sync.rithmic.reconcile-to-vault': 'Đối soát',
  'trade-sync.rithmic.syncing': 'Đang đồng bộ…',
  'trade-sync.rithmic.mapping-required':
    'Chọn một tài khoản kho lưu trữ cục bộ cho mỗi tài khoản Rithmic được đồng bộ.',
  'trade-sync.rithmic.sync-complete-connection':
    'Đã hoàn tất đồng bộ {connection}.',
  'trade-sync.rithmic.sync-partial-connection':
    'Đã hoàn tất đồng bộ {connection} nhưng có vấn đề.',
  'trade-sync.rithmic.sync-all': 'Đồng bộ tất cả',
  'trade-sync.rithmic.sync-all-complete':
    'Đã đồng bộ {succeeded}/{total} kết nối Rithmic.',
  'trade-sync.rithmic.sync-all-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Rithmic. Hãy kiểm tra các kết nối gặp sự cố.',
  'trade-sync.rithmic.sync-all-provider-partial':
    'Đã đồng bộ {succeeded}/{total} kết nối Rithmic · đồng bộ hoàn tất một phần',
  'trade-sync.rithmic.error.session-conflict':
    'Thông tin đăng nhập Rithmic này đang được một kết nối Journalit khác hoặc phiên của một nền tảng khác sử dụng. Hãy làm mới trạng thái và thử lại khi phiên đó kết thúc.',
  'trade-sync.rithmic.error.auto-retry': 'Journalit sẽ tự động thử lại.',
  'trade-sync.rithmic.error.invalid-credentials':
    'Rithmic đã từ chối thông tin đăng nhập đã lưu. Hãy cập nhật trên Journalit.co rồi thử lại.',
  'trade-sync.rithmic.error.agreements-required':
    'Rithmic yêu cầu ký các thỏa thuận dữ liệu thị trường trong R|Trader. Hãy ký rồi thử lại.',
  'trade-sync.rithmic.error.disabled':
    'Đồng bộ Rithmic đang bị tắt cho kết nối này. Hãy quản lý trên Journalit.co.',
  'trade-sync.rithmic.error.sync-failed':
    'Đồng bộ Rithmic thất bại. Hãy kiểm tra kết nối trên Journalit.co rồi thử lại.',
  'trade-sync.rithmic.error.history-no-data':
    'Rithmic không trả về giao dịch cũ nào cho kết nối này, nên chưa có dữ liệu cũ nào được nhập. Journalit sẽ hỏi lại ở lần đồng bộ tiếp theo.',
  'trade-sync.rithmic.error.stream-attention':
    'Kết nối Rithmic liên tục cần được kiểm tra. Làm mới trạng thái rồi đối soát lại.',
  'trade-sync.broker.mapping-unsaved-hint': 'Ánh xạ được lưu khi bạn đồng bộ.',
  'trade-sync.broker.sync-all-blocked.unsaved-changes':
    'Thay đổi tài khoản chưa lưu. Hãy đồng bộ kết nối đó để lưu lại.',
  'trade-sync.broker.sync-all-blocked.mapping-required':
    'Trước tiên hãy chọn một tài khoản Journalit cho mỗi tài khoản bạn đồng bộ.',
  'trade-sync.broker.sync-all-blocked.running-job':
    'Một quá trình đồng bộ đang chạy.',
  'trade-sync.broker.sync-all-blocked.not-ready':
    'Không có kết nối nào sẵn sàng để đồng bộ.',
  'trade-sync.rithmic.connect-another': 'Kết nối tài khoản Rithmic khác',
  'trade-sync.rithmic.error.sync-failed-detail':
    'Đồng bộ Rithmic thất bại: {message}',
  'trade-sync.tradovate.never': 'Chưa bao giờ',

  'trade-sync.import.card.inventory-summary':
    '{accounts} tài khoản · {trades} giao dịch',
  'trade-sync.import.action.check': 'Kiểm tra',
  'trade-sync.import.more-actions': 'Thêm thao tác',

  'trade-sync.import.action.open-import': 'Mở Trade Import',

  'trade-sync.import.action.create-local-account': 'Tạo tài khoản',

  'trade-sync.import.action.restore-account': 'Khôi phục',
  'trade-sync.import.action.restoring': 'Đang khôi phục…',

  'trade-sync.import.pending-acks': '{count} ACK đang chờ',

  'trade-sync.import.empty-accounts':
    'Chưa tìm thấy tài khoản Trade Import đã sao lưu.',
  'trade-sync.import.account.restorable-count': '{count} có thể khôi phục',
  'trade-sync.import.account.synced-count': '{count} đã đồng bộ',
  'trade-sync.import.account.missing-count': '{count} bị thiếu',
  'trade-sync.import.account.issue-count': '{count} vấn đề',
  'trade-sync.import.account.local-account': 'Tài khoản Journalit',
  'trade-sync.import.notice.restored':
    'Đã khôi phục {count} giao dịch đã nhập.',

  'trade-sync.import.notice.sync-cloud-failed':
    'Không thể bắt đầu đồng bộ đám mây.',
  'trade-sync.import.notice.load-failed':
    'Không thể tải trạng thái đồng bộ Trade Import.',
  'trade-sync.import.notice.mapping-failed':
    'Không thể lưu ánh xạ tài khoản Trade Import.',
  'trade-sync.import.notice.create-account-failed':
    'Không thể tạo tài khoản cục bộ.',
  'trade-sync.import.notice.restore-failed':
    'Không thể khôi phục tài khoản Trade Import.',
  'trade-sync.rate-limit.action.mapping': 'Ánh xạ tài khoản',
  'trade-sync.import.notice.rate-limited':
    '{action}: Quá nhiều yêu cầu. Thử lại sau {seconds} giây.',
  'setups.view.loading': 'Đang tải setup…',
  'setups.view.trade.unknown-instrument': 'Công cụ không xác định',

  'command.open-session-mode': 'Mở chế độ phiên',
  'view.session-mode': 'Chế độ phiên',

  'session-mode.loading': 'Đang tải chế độ phiên',

  'session-mode.section.timeline': 'Dòng thời gian',
  'session-mode.title.preparation': 'Chuẩn bị phiên',
  'session-mode.title.live': 'Phiên đang diễn ra',
  'session-mode.title.break': 'Nghỉ giữa phiên',
  'session-mode.title.ended': 'Phiên đã kết thúc',

  'session-mode.prep.resources': 'Tài nguyên',

  'session-mode.action.open-drc-for-date': 'Mở DRC ngày {date}',
  'session-mode.ended.helper': 'Ghi lại giao dịch hoặc xem lại ngày giao dịch.',
  'session-mode.ended.action.import-trades': 'Nhập giao dịch',
  'session-mode.ended.action.add-trade-manually': 'Thêm giao dịch thủ công',
  'session-mode.ended.action.open-drc': 'Mở DRC',
  'session-log.session-group.unplanned': 'Ngoài kế hoạch @ {time}',
  'session-mode.unplanned.name': 'Phiên ngoài kế hoạch',
  'session-mode.unplanned.start': 'Bắt đầu phiên ngoài kế hoạch',
  'session-mode.unplanned.stop': 'Dừng phiên',
  'session-mode.unplanned.badge': 'Ngoài kế hoạch',
  'session-mode.unplanned.status.live':
    'Bắt đầu lúc {time} · đã trôi qua {elapsed}',
  'session-mode.unplanned.ended.summary':
    'Phiên ngoài kế hoạch · {start}–{end} · {duration}',
  'session-mode.unplanned.modal.title': 'Bắt đầu một phiên ngoài kế hoạch',
  'session-mode.unplanned.modal.description':
    'Bạn đang ở ngoài các khung phiên đã lên kế hoạch. Phiên này sẽ được đánh dấu là ngoài kế hoạch trong bài đánh giá hằng ngày. Hãy ghi lại lý do bạn giao dịch lúc này.',
  'session-mode.unplanned.modal.reason-label': 'Lý do',
  'session-mode.unplanned.modal.reason-placeholder':
    'ví dụ: FOMC lúc 14:00, bỏ lỡ phiên sáng',
  'session-mode.unplanned.modal.reason-required':
    'Nhập lý do trước khi bắt đầu.',
  'session-mode.unplanned.notice.started': 'Đã bắt đầu phiên ngoài kế hoạch.',
  'session-mode.unplanned.notice.stopped': 'Đã dừng phiên ngoài kế hoạch.',
  'session-mode.unplanned.notice.blocked-live': 'Đã có một phiên đang diễn ra.',
  'session-mode.unplanned.notice.none-running':
    'Không có phiên ngoài kế hoạch nào đang diễn ra.',
  'session-mode.unplanned.notice.failed':
    'Không thể cập nhật phiên ngoài kế hoạch.',
  'session-mode.ended.stat.trades': 'Giao dịch',
  'session-mode.ended.stat.notes': 'Ghi chú',
  'session-mode.ended.stat.gate-checks': 'Lần kiểm tra Gate',
  'session-mode.waiting.next-session': 'Phiên tiếp theo',
  'session-mode.waiting.starts-at': '{session} bắt đầu lúc {time}',
  'session-mode.waiting.preparation-opens-in': 'Chuẩn bị mở sau {remaining}',
  'session-mode.waiting.open-drc': 'Mở DRC',

  'session-mode.break.reset-before': 'Lấy lại tinh thần trước {session}',
  'session-mode.break.reset': 'Lấy lại tinh thần trước phiên tiếp theo',
  'session-mode.break.next-session-meta':
    'Phiên tiếp theo bắt đầu lúc {time} · còn {remaining}',
  'session-mode.break.description':
    'Rời màn hình, uống nước và làm mới tâm trí trước phiên tiếp theo.',
  'session-mode.break.open-drc': 'Mở DRC',
  'session-mode.countdown.starts-in': 'Bắt đầu sau',
  'session-mode.countdown.starts-at': '{session} bắt đầu lúc {time}',
  'session-mode.countdown.hours': 'giờ',
  'session-mode.countdown.minutes': 'phút',
  'session-mode.countdown.seconds': 'giây',
  'session-mode.phase.preparation': 'Chuẩn bị',
  'session-mode.phase.live': 'Đang diễn ra',
  'session-mode.phase.waiting': 'Đang chờ',
  'session-mode.phase.break': 'Nghỉ',
  'session-mode.phase.ended': 'Đã kết thúc',
  'session-mode.phase.unconfigured': 'Chưa cấu hình lịch phiên',
  'session-mode.status.preparation':
    '{session} bắt đầu lúc {time}. Bạn còn {remaining} để chuẩn bị.',
  'session-mode.status.preparation-generic':
    'Chuẩn bị cho phiên giao dịch tiếp theo.',
  'session-mode.status.waiting':
    '{session} bắt đầu lúc {time}. Giai đoạn chuẩn bị bắt đầu sau {remaining}.',
  'session-mode.status.waiting-generic':
    'Phiên tiếp theo đã được lên lịch, nhưng giai đoạn chuẩn bị chưa bắt đầu.',
  'session-mode.status.live': 'Còn {remaining} trong phiên này.',
  'session-mode.status.live-generic': 'Phiên giao dịch của bạn đang diễn ra.',
  'session-mode.status.break':
    '{session} bắt đầu lúc {time}. Bạn đang nghỉ trong {remaining}.',
  'session-mode.status.break-generic': 'Bạn đang ở giữa các phiên giao dịch.',
  'session-mode.status.ended':
    'Các phiên giao dịch đã cấu hình của bạn đã kết thúc.',
  'session-mode.status.unconfigured':
    'Cấu hình khung giờ phiên để mở các giai đoạn chuẩn bị, đang giao dịch, nghỉ và kết thúc. Dòng thời gian vẫn khả dụng cho DRC hôm nay.',

  'session-mode.unconfigured.title': 'Đặt giờ giao dịch của bạn',
  'session-mode.unconfigured.description':
    'Thêm khung giờ bạn thực sự giao dịch để Chế độ phiên tự động chuyển giữa các giai đoạn chuẩn bị, đang giao dịch, nghỉ và kết thúc.',
  'session-mode.unconfigured.step.window.title': 'Thêm khung giờ phiên',
  'session-mode.unconfigured.step.prep.title': 'Xem lại thời gian chuẩn bị',
  'session-mode.unconfigured.step.gate.title': 'Dùng Trade Gate khởi đầu',
  'session-mode.unconfigured.step.log.title': 'Ghi chú khi phiên đang diễn ra',
  'session-mode.unconfigured.action': 'Cấu hình Chế độ phiên',
  'session-mode.guide.why.title': 'Giao dịch theo kế hoạch, không theo cảm xúc',
  'session-mode.guide.why.description':
    'Chế độ phiên giúp bạn chuẩn bị trước mỗi phiên, giữ bạn theo quy tắc bằng Trade Gate khi phiên đang diễn ra, và lưu nhật ký có dấu thời gian để bạn xem lại cả ngày. Thiết lập chỉ mất hai phút.',
  'session-mode.guide.configure.title': 'Thiết lập ngay',
  'session-mode.guide.configure.description':
    'Thêm giờ phiên và dựng Trade Gate đầu tiên. Một hướng dẫn ngắn sẽ dẫn bạn trong Cài đặt.',
  'session-mode.guide.preparation.countdown.title': 'Phiên của bạn sắp bắt đầu',
  'session-mode.guide.preparation.countdown.description':
    'Đây là giai đoạn chuẩn bị. Đồng hồ đếm ngược cho biết khi nào bạn vào phiên, và trang này sẽ tự chuyển sang chế độ đang giao dịch.',
  'session-mode.guide.preparation.goals.title': 'Đặt mục tiêu hôm nay',
  'session-mode.guide.preparation.goals.description':
    'Viết ra thế nào là một phiên tốt trước khi thị trường mở, để bạn có thứ để bám vào.',
  'session-mode.guide.preparation.checklist.title': 'Rà danh sách kiểm tra',
  'session-mode.guide.preparation.checklist.description':
    'Đánh dấu thói quen trước phiên của bạn ở đây. Mọi mục bạn đánh dấu được lưu vào ghi chú đánh giá hôm nay.',
  'session-mode.guide.preparation.next.title': 'Khi bạn vào phiên',
  'session-mode.guide.preparation.next.description':
    'Trade Gate và nhật ký phiên sẽ xuất hiện ở đây. Lần đầu chúng tôi sẽ chỉ cho bạn.',
  'session-mode.guide.live.trade-gate.title': 'Chạy Trade Gate trước mỗi lệnh',
  'session-mode.guide.live.trade-gate.description':
    'Nhấn Bắt đầu và trả lời các câu hỏi dựng từ tiêu chí của bạn. Cổng kết thúc bằng đèn xanh, chờ, hoặc không giao dịch, để bạn chỉ vào những lệnh hệ thống cho phép.',
  'session-mode.guide.live.session-log.title':
    'Ghi lại điều bạn thấy và cảm nhận',
  'session-mode.guide.live.session-log.description':
    'Ghi nhanh setup, cảm xúc và quyết định khi chúng diễn ra. Mỗi ghi chú có dấu thời gian, để sau này bạn xem lại chính xác chuyện gì đã xảy ra.',
  'session-mode.guide.live.settings.title': 'Tinh chỉnh bất cứ lúc nào',
  'session-mode.guide.live.settings.description':
    'Chỉnh sửa mở cài đặt chế độ phiên: giờ phiên, bố cục giai đoạn, quy trình Trade Gate và thẻ nhật ký.',
  'settings.session-mode.guide.setting-name': 'Hướng dẫn',
  'settings.session-mode.guide.setting-desc':
    'Một chuyến tham quan ngắn qua các cài đặt này, từ giờ phiên đến Trade Gate đầu tiên.',
  'settings.session-mode.guide.replay': 'Hiện hướng dẫn',
  'settings.session-mode.guide.intro.title': 'Cùng thiết lập chế độ phiên',
  'settings.session-mode.guide.intro.description':
    'Bốn việc: phiên diễn ra khi nào, mỗi giai đoạn hiển thị gì, Trade Gate của bạn và thẻ nhật ký phiên.',
  'settings.session-mode.guide.lead-time.title': 'Thời gian chuẩn bị trước',
  'settings.session-mode.guide.lead-time.description':
    'Giai đoạn chuẩn bị mở trước phiên bao nhiêu phút.',
  'settings.session-mode.guide.windows.title': 'Thêm khung giờ phiên',
  'settings.session-mode.guide.windows.description':
    'Mỗi phiên bạn giao dịch là một khung giờ, có tên, giờ bắt đầu và kết thúc. Chế độ phiên dựa vào đó để biết khi nào chuẩn bị và khi nào bạn đang giao dịch.',
  'settings.session-mode.guide.layout.title':
    'Chọn nội dung cho từng giai đoạn',
  'settings.session-mode.guide.layout.description':
    'Bật hoặc tắt mô-đun theo giai đoạn: tài nguyên, mục tiêu và danh sách kiểm tra khi chuẩn bị; Trade Gate và dòng thời gian khi đang giao dịch.',
  'settings.session-mode.guide.trade-gate.title': 'Dựng Trade Gate của bạn',
  'settings.session-mode.guide.trade-gate.description':
    'Lần đầu, Thêm tạo một quy trình khởi đầu từ các câu hỏi thường gặp, sau đó tạo quy trình trống; Thư viện có sẵn câu hỏi. Mỗi câu hỏi dẫn đến câu tiếp theo hoặc một kết quả: đèn xanh, chờ, hoặc không giao dịch.',
  'settings.session-mode.guide.editor.title': 'Câu hỏi và kết quả',
  'settings.session-mode.guide.editor.description':
    'Mở rộng một quy trình để thêm câu hỏi và đặt mỗi câu trả lời dẫn tới đâu. Nút phát chạy nó đúng như bạn sẽ thấy trong phiên.',
  'settings.session-mode.guide.tags.title': 'Thẻ cho nhật ký phiên',
  'settings.session-mode.guide.tags.description':
    'Gắn thẻ ghi chú khi ghi, ví dụ theo cảm xúc hoặc setup, để lọc chúng trong bản đánh giá.',
  'settings.session-mode.guide.finish.title': 'Xong rồi',
  'settings.session-mode.guide.finish.description':
    'Mở chế độ phiên từ thanh bên hoặc Trang chủ. Thêm widget Nhật ký phiên vào bố cục DRC để thấy ghi chú trong mọi bản đánh giá.',

  'session-mode.layout.empty.title': 'Không có gì được bật cho giai đoạn này',
  'session-mode.layout.empty.description':
    'Bật lại các mô-đun để xây dựng giai đoạn này của Chế độ phiên.',
  'session-mode.duration.minutes': '{minutes} phút',
  'session-mode.duration.hours': '{hours} giờ',
  'session-mode.duration.hours-minutes': '{hours} giờ {minutes} phút',
  'settings.session-mode.title': 'Chế độ phiên',
  'settings.session-mode.description':
    'Cấu hình khung phiên, chuẩn bị, bố cục giai đoạn, quy trình Trade Gate và thẻ nhật ký phiên.',
  'settings.session-mode.preparation-lead-time':
    'Thời gian chuẩn bị trước (phút)',
  'settings.session-mode.preparation-lead-time-desc':
    'Chế độ chuẩn bị bắt đầu sớm bao lâu trước một phiên.',
  'settings.session-mode.windows': 'Khung giờ phiên',

  'settings.session-mode.add-window-short': 'Thêm',
  'settings.session-mode.no-windows':
    'Chưa cấu hình khung giờ phiên nào. Dòng thời gian trực tiếp vẫn hoạt động, nhưng phần chuẩn bị theo giai đoạn chỉ bắt đầu sau khi bạn thêm một khung giờ.',
  'settings.session-mode.layout.title': 'Bố cục giai đoạn',

  'settings.session-mode.layout.phase-desc.preparation':
    'Chọn nội dung hiển thị trong lúc chuẩn bị trước khi bắt đầu giao dịch.',
  'settings.session-mode.layout.phase-desc.live':
    'Chọn nội dung hiển thị khi một phiên giao dịch đã cấu hình đang diễn ra.',

  'settings.session-mode.layout.phase-desc.ended':
    'Chọn nội dung hiển thị sau khi tất cả phiên giao dịch đã cấu hình kết thúc.',
  'settings.session-mode.layout.reset-phase': 'Đặt lại',

  'settings.session-mode.layout.module.preparation-resources': 'Tài nguyên',
  'settings.session-mode.layout.module.preparation-resources-desc':
    'Hiển thị các ghi chú chuẩn bị và playbook đã liên kết.',
  'settings.session-mode.layout.module.preparation-goals': 'Mục tiêu',
  'settings.session-mode.layout.module.preparation-goals-desc':
    'Hiển thị tiện ích mục tiêu DRC để tập trung trước phiên.',
  'settings.session-mode.layout.module.preparation-checklist':
    'Danh sách kiểm tra',
  'settings.session-mode.layout.module.preparation-checklist-desc':
    'Hiển thị tiện ích danh sách kiểm tra DRC để chuẩn bị trước phiên.',
  'settings.session-mode.layout.module.trade-gate': 'Trade Gate',
  'settings.session-mode.layout.module.trade-gate-desc':
    'Chạy gate NẾU/THÌ đã cấu hình của bạn trong phiên đang diễn ra.',
  'settings.session-mode.layout.module.timeline': 'Dòng thời gian phiên',
  'settings.session-mode.layout.module.timeline-desc':
    'Hiển thị ghi chú và mục giao dịch của phiên hiện tại trên dòng thời gian.',

  'settings.session-mode.layout.module.ended-actions': 'Thao tác cuối phiên',
  'settings.session-mode.layout.module.ended-actions-desc':
    'Hiển thị các thao tác nhập, thêm giao dịch thủ công và DRC sau khi phiên kết thúc.',
  'settings.session-mode.layout.module.ended-stats': 'Thống kê phiên',
  'settings.session-mode.layout.module.ended-stats-desc':
    'Hiển thị tổng số giao dịch, ghi chú và lượt kiểm tra gate trong ngày.',
  'settings.session-mode.linked-resources': 'Tài nguyên liên kết',
  'settings.session-mode.linked-resources-desc':
    'Hiển thị liên kết nhanh tới ghi chú trong lúc chuẩn bị.',
  'settings.session-mode.linked-resources-count': 'Đã liên kết {count}',
  'settings.session-mode.linked-resources-hide': 'Ẩn mục đã liên kết',
  'settings.session-mode.session-log': 'Nhật ký phiên',
  'settings.session-mode.session-log-desc':
    'Chọn những sự kiện tự động nào sẽ xuất hiện cùng với ghi chú phiên của bạn.',
  'settings.session-mode.show-trade-executions': 'Vào lệnh và thoát lệnh',
  'settings.session-mode.show-trade-executions-desc':
    'Hiển thị các điểm vào lệnh và thoát lệnh trong nhật ký Chế độ phiên và Đánh giá hằng ngày.',
  'settings.session-mode.session-log-tags': 'Thẻ nhật ký phiên',
  'settings.session-mode.session-log-tags-desc':
    'Tùy chỉnh các thẻ có trong khung soạn của Chế độ phiên và nhật ký phiên của DRC.',
  'settings.session-mode.tag-label-placeholder': 'Tên thẻ',
  'settings.session-mode.tag-short-label-placeholder': 'Nhãn',
  'settings.session-mode.tag-label-example': 'Giao dịch',
  'settings.session-mode.tag-short-label-example': 'TR',
  'settings.session-mode.tag-color': 'Màu thẻ',
  'settings.session-mode.tag-requires-resolution': 'Cần phân loại',
  'settings.session-mode.tag-lesson': 'Thẻ bài học',
  'settings.session-mode.tag-requires-resolution-tooltip':
    'Các mục có thẻ này được coi là ghi chú chưa phân loại. Dùng thẻ này khi chưa rõ thẻ phù hợp trong phiên; hãy phân loại mục sau.',
  'settings.session-mode.tag-lesson-tooltip':
    'Đánh dấu thẻ này là mục học hỏi. Ghi chú gắn thẻ bài học vẫn nằm trong nhật ký phiên và có thể được hiển thị qua bộ lọc bài học và bản tóm tắt đánh giá.',
  'settings.session-mode.add-session-log-tag': 'Thêm thẻ nhật ký phiên',
  'settings.session-mode.reset-session-log-tags': 'Đặt lại',
  'settings.session-mode.tag-color.blue': 'Xanh dương',
  'settings.session-mode.tag-color.indigo': 'Chàm',
  'settings.session-mode.tag-color.purple': 'Tím',
  'settings.session-mode.tag-color.green': 'Xanh lá',
  'settings.session-mode.tag-color.pink': 'Hồng',
  'settings.session-mode.tag-color.amber': 'Hổ phách',
  'settings.session-mode.tag-color.red': 'Đỏ',
  'settings.session-mode.tag-color.orange': 'Cam',

  'settings.session-mode.search-resource-placeholder':
    'Tìm tệp trong kho để liên kết…',

  'settings.session-mode.window-name': 'Tên phiên',
  'settings.session-mode.window-name-placeholder': 'ví dụ: NY sáng',

  'settings.session-mode.start-time': 'Giờ bắt đầu',
  'settings.session-mode.end-time': 'Giờ kết thúc',
  'widget.session-log.name': 'Nhật ký phiên',
  'widget.session-log.description':
    'Ghi lại ghi chú thực thi có dấu thời gian và sự kiện giao dịch.',
  'session-log.title': 'Nhật ký chế độ phiên',
  'session-log.description':
    'Ghi lại những gì đã diễn ra trong phiên giao dịch hiện tại.',
  'session-log.notice.invalid-timestamp':
    'Nhập dấu thời gian nhật ký phiên hợp lệ.',
  'session-log.action.auto-time': 'Tự động lấy giờ',
  'session-log.action.set-time': 'Đặt giờ',

  'session-log.composer.tag-label': 'Thẻ nhật ký phiên',
  'session-log.placeholder.entry-short': 'Thêm ghi chú phiên...',
  'session-log.action.add-entry': 'Thêm mục có dấu thời gian',
  'session-log.action.add-note': 'Thêm',
  'session-log.action.hide-composer': 'Ẩn khung soạn thảo',
  'session-log.filter.all': 'Tất cả',
  'session-log.filter.label': 'Lọc nhật ký phiên',
  'session-log.filter.clear': 'Xóa bộ lọc',
  'session-log.timeline.most-recent': 'Gần nhất',
  'session-log.timeline.start': 'Bắt đầu phiên',
  'session-log.empty': 'Chưa có mục nào trong nhật ký phiên.',
  'session-log.empty-filtered': 'Không có mục nào khớp với bộ lọc này.',
  'session-log.loading': 'Đang tải nhật ký phiên…',
  'session-log.lessons.title': 'Bài học rút ra',

  'session-log.lessons.badge': 'LSN',
  'session-log.session-group.outside': 'Ngoài phiên',

  'session-log.trade.entered': 'Đã vào lệnh',
  'session-log.trade.exited': 'Đã thoát lệnh',
  'session-log.trade.size': 'khối lượng',

  'session-log.status.unclassified': 'chưa phân loại',
  'session-log.action.save': 'Lưu',
  'session-log.action.cancel': 'Hủy',

  'session-log.action.classify': 'Phân loại',
  'session-log.action.edit': 'Sửa',
  'session-log.action.delete': 'Xóa',
  'session-log.action.open-trade': 'Mở giao dịch',
  'session-log.preview':
    'Xem trước nhật ký phiên: các ghi chú có dấu thời gian và sự kiện giao dịch sẽ xuất hiện ở đây trong chế độ phiên.',
  'session-log.alert.tag-concentration':
    '{tag} is {percentage}% of session notes ({count}/{total}). Review for drift before continuing.',

  'trade-gate.workflow': 'Quy trình',

  'trade-gate.action.start-short': 'Bắt đầu',
  'trade-gate.action.start-another': 'Bắt đầu quy trình khác',
  'trade-gate.outcome.green-light': 'Bật đèn xanh',
  'trade-gate.outcome.green-light-description': 'Đã đáp ứng điều kiện.',
  'trade-gate.outcome.no-trade': 'Không giao dịch',
  'trade-gate.outcome.no-trade-description': 'Chưa đáp ứng điều kiện.',
  'trade-gate.outcome.wait': 'Chờ',
  'trade-gate.outcome.wait-description':
    'Setup chưa sẵn sàng. Hãy chờ cơ hội tiếp theo.',
  'settings.session-mode.trade-gate.title': 'Quy trình Trade Gate',
  'settings.session-mode.trade-gate.desc':
    'Tạo luồng quyết định NẾU/THÌ để kiểm tra trước khi vào lệnh.',
  'settings.session-mode.trade-gate.delete-workflow.title':
    'Xóa quy trình Trade Gate?',
  'settings.session-mode.trade-gate.delete-workflow.message':
    'Xóa “{name}”? Thao tác này sẽ xóa mọi câu hỏi và nhánh trong quy trình. Không thể hoàn tác.',
  'settings.session-mode.trade-gate.delete-workflow.confirm': 'Xóa quy trình',
  'settings.session-mode.trade-gate.name': 'Tên quy trình',
  'settings.session-mode.trade-gate.edit-question': 'Chỉnh sửa câu hỏi',
  'settings.session-mode.trade-gate.no-options':
    'Thêm các tùy chọn trả lời cho câu hỏi này.',
  'settings.session-mode.trade-gate.not-wired': 'Chưa kết nối',
  'settings.session-mode.trade-gate.not-wired-hint': 'Nhấp để kết nối',
  'settings.session-mode.trade-gate.target-group-questions': 'Câu hỏi',
  'settings.session-mode.trade-gate.target-current': 'Hiện tại: {title}',
  'settings.session-mode.trade-gate.target-group-outcomes': 'Kết quả',
  'settings.session-mode.trade-gate.new-question-target': '+ Câu hỏi mới',
  'settings.session-mode.trade-gate.outcome-note':
    'Ghi chú kết quả (chỉ cho nhánh này)',
  'settings.session-mode.trade-gate.remove-from-workflow':
    'Xóa khỏi quy trình này',
  'settings.session-mode.trade-gate.used-in-workflows':
    'Được dùng trong {count} quy trình',
  'settings.session-mode.trade-gate.not-used': 'Chưa được dùng',
  'settings.session-mode.trade-gate.question-count': '{count} câu hỏi',
  'settings.session-mode.trade-gate.library-title': 'Thư viện câu hỏi',
  'settings.session-mode.trade-gate.library-search': 'Tìm kiếm câu hỏi...',
  'settings.session-mode.trade-gate.library-empty':
    'Không tìm thấy câu hỏi nào. Hãy tạo một câu hỏi để bắt đầu.',
  'settings.session-mode.trade-gate.delete-question.title': 'Xóa câu hỏi?',
  'settings.session-mode.trade-gate.delete-question.message':
    'Xóa “{name}” khỏi thư viện câu hỏi? Không thể hoàn tác thao tác này.',
  'settings.session-mode.trade-gate.delete-question.message-used':
    'Xóa “{name}” khỏi thư viện câu hỏi? Câu hỏi này đang được dùng trong: {workflows}. Các nhánh trong những quy trình đó sẽ bị xóa. Không thể hoàn tác thao tác này.',
  'settings.session-mode.trade-gate.delete-question.confirm': 'Xóa câu hỏi',
  'settings.session-mode.trade-gate.unplaced-title':
    'Trong quy trình này, các câu hỏi chưa được kết nối',
  'settings.session-mode.trade-gate.no-start':
    'Chọn câu hỏi bắt đầu để xem quy trình.',
  'settings.session-mode.trade-gate.untitled': 'Quy trình chưa đặt tên',
  'settings.session-mode.trade-gate.start-node': 'Câu hỏi bắt đầu',
  'settings.session-mode.trade-gate.simulation.show': 'Mô phỏng',
  'settings.session-mode.trade-gate.simulation.unavailable':
    'Kết nối câu hỏi bắt đầu với ít nhất một kết quả hoàn chỉnh trước khi bắt đầu mô phỏng.',
  'settings.session-mode.trade-gate.add-question': 'Thêm câu hỏi',
  'settings.session-mode.trade-gate.question': 'Câu hỏi',
  'settings.session-mode.trade-gate.new-question-title': 'Câu hỏi mới',
  'settings.session-mode.trade-gate.question-title': 'Tiêu đề câu hỏi',
  'settings.session-mode.trade-gate.prompt': 'Câu hỏi',
  'settings.session-mode.trade-gate.options': 'Lựa chọn',
  'settings.session-mode.trade-gate.option': 'Lựa chọn',
  'settings.session-mode.trade-gate.option-label': 'Nhãn lựa chọn',
  'settings.session-mode.trade-gate.option-target': 'Dẫn tới',
  'settings.session-mode.trade-gate.flow-map': 'Sơ đồ luồng',
  'settings.session-mode.trade-gate.flow-fit': 'Vừa khung',
  'settings.session-mode.trade-gate.flow-click-hint':
    'Nhấp vào thẻ, nhãn đường dẫn hoặc kết quả để chỉnh sửa.',
  'settings.session-mode.trade-gate.no-questions':
    'Thêm câu hỏi đầu tiên để bắt đầu quy trình này.',
  'validation.setup-resolution-failed':
    'Không thể xác định setup cho giao dịch này.',
  'home.quick-links.setups': 'Thiết lập',
  'setups.view.error.title': 'Không thể tải các thiết lập',
  'setups.view.error.load-failed': 'Không thể tải dữ liệu thiết lập.',
  'setups.view.action.retry': 'Thử lại',

  'setups.view.action.create': 'Tạo thiết lập',
  'setups.view.action.new': 'Thiết lập mới',
  'setups.view.tabs.aria': 'Các tab chế độ xem thiết lập',
  'setups.view.tab.overview': 'Tổng quan',
  'setups.view.tab.compare': 'So sánh',
  'setups.view.card.select-for-compare': 'Chọn thiết lập để so sánh',

  'setups.view.compare.title': 'So sánh thiết lập',

  'setups.view.compare.empty': 'Chọn hai thiết lập để so sánh.',
  'setups.view.compare.metrics-title': 'Chỉ số so sánh',
  'setups.view.compare.metric': 'Chỉ số',
  'setups.view.compare.edge-column': 'Lợi thế',
  'setups.view.compare.edge-label': 'Thắng',

  'setups.view.compare.no-clear-edge': 'Không có lợi thế rõ ràng',
  'setups.view.compare.expectancy-edge': 'Lợi thế kỳ vọng',
  'setups.view.compare.confidence': 'Độ tin cậy',
  'setups.view.compare.sample': 'Mẫu',
  'setups.view.compare.confidence.high': 'Cao',
  'setups.view.compare.confidence.moderate': 'Trung bình',
  'setups.view.compare.confidence.low': 'Thấp',
  'setups.view.compare.edge-strength.strong': 'Lợi thế mạnh',
  'setups.view.compare.edge-strength.clear': 'Lợi thế rõ ràng',
  'setups.view.compare.edge-strength.slight': 'Lợi thế nhẹ',
  'setups.view.compare.edge-reasons-privacy':
    'Chi tiết lợi thế bị ẩn khi bật Chế độ riêng tư.',
  'setups.view.compare.reason.higher.net-pnl': 'PnL ròng cao hơn',
  'setups.view.compare.reason.lower.net-pnl': 'PnL ròng thấp hơn',
  'setups.view.compare.reason.similar.net-pnl': 'PnL ròng tương đương',
  'setups.view.compare.reason.higher.win-rate': 'Tỷ lệ thắng cao hơn',
  'setups.view.compare.reason.lower.win-rate': 'Tỷ lệ thắng thấp hơn',
  'setups.view.compare.reason.similar.win-rate': 'Tỷ lệ thắng tương đương',
  'setups.view.compare.reason.higher.expectancy': 'Kỳ vọng cao hơn',
  'setups.view.compare.reason.lower.expectancy': 'Kỳ vọng thấp hơn',
  'setups.view.compare.reason.similar.expectancy': 'Kỳ vọng tương đương',
  'setups.view.compare.reason.higher.profit-factor': 'Profit factor cao hơn',
  'setups.view.compare.reason.lower.profit-factor': 'Profit factor thấp hơn',
  'setups.view.compare.reason.similar.profit-factor':
    'Profit factor tương đương',

  'setups.view.compare.cumulative-title': 'Hiệu suất tích lũy',
  'setups.view.compare.cumulative-privacy':
    'Hiệu suất tích lũy bị ẩn khi bật Chế độ riêng tư.',
  'setups.view.compare.cumulative-empty':
    'Không có dữ liệu giao dịch tích lũy cho các thiết lập đã chọn.',

  'setups.view.title': 'Thiết lập',

  'setups.view.summary.aria': 'Tóm tắt tổng quan thiết lập',

  'setups.view.summary.needs-review': 'Cần xem xét',
  'setups.view.summary.best-performer': 'Hiệu suất tốt nhất',

  'setups.view.ranking.metric-aria': 'Chỉ số hiệu suất',
  'setups.view.ranking.privacy':
    'Các giá trị hiệu suất bị ẩn khi bật Chế độ riêng tư.',
  'setups.view.ranking.empty': 'Chưa có dữ liệu hiệu suất thiết lập.',

  'setups.view.metric.trade-count': 'Số lượng giao dịch',
  'setups.view.metric.share-of-trades': 'Tỷ trọng giao dịch',
  'setups.view.metric.share-of-trades-value': '{share} tổng số giao dịch',
  'setups.view.overview.outcome.largest': 'Lớn nhất',
  'setups.view.overview.outcome.count': '{statuses}: {count}',
  'setups.view.overview.outcome.metric': '{metric} · {statuses}',
  'setups.view.overview.outcome.share': '{share} số giao dịch được tính',
  'setups.view.overview.outcome.empty':
    'Không có giao dịch nào với các setup này khớp bộ lọc Trạng thái',
  'setups.view.overview.outcome.empty-submessage':
    'Xóa bộ lọc Trạng thái để xem mọi giao dịch.',
  'setups.view.overview.outcome.privacy-submessage':
    'Tắt Chế độ riêng tư để lọc biểu đồ theo Trạng thái.',
  'setups.view.metric.times-seen': 'Số lần xuất hiện',
  'setups.view.times-seen.taken': 'Đã vào lệnh',
  'setups.view.times-seen.missed': 'Bỏ lỡ',
  'setups.view.times-seen.seen-count': '{count} lần xuất hiện',
  'setups.view.times-seen.missed-count': '{count} bỏ lỡ',
  'setups.view.times-seen.breakdown': '{taken} đã vào lệnh · {missed} bỏ lỡ',
  'setups.view.times-seen.most-skipped': 'Bị bỏ qua nhiều nhất',
  'setups.view.times-seen.not-taken': '{missed} trên {seen} lần không vào lệnh',
  'setups.view.times-seen.none-missed': 'Chưa ghi nhận giao dịch bỏ lỡ',
  'setups.view.times-seen.empty':
    'Không có giao dịch hoặc giao dịch bỏ lỡ với các thiết lập này',
  'setups.view.metric.trades': 'Giao dịch',
  'setups.view.trade-count.one': '{count} giao dịch',
  'setups.view.trade-count.few': '{count} giao dịch',
  'setups.view.trade-count.many': '{count} giao dịch',
  'setups.view.trade-count.other': '{count} giao dịch',
  'setups.view.metric.net-pnl': 'Tổng P&L',
  'setups.view.metric.total-pnl': 'Tổng PnL',
  'setups.view.metric.win-rate': 'Tỷ lệ thắng',
  'setups.view.metric.profit-factor': 'Profit factor',
  'setups.view.metric.last-traded': 'Giao dịch gần nhất',
  'setups.view.metric.not-in-range': 'Không có giao dịch trong khoảng này',
  'setups.view.metric.expected-value': 'Giá trị kỳ vọng',

  'setups.view.status.active': 'Đang hoạt động',
  'setups.view.status.testing': 'Đang thử nghiệm',
  'setups.view.status.archived': 'Đã lưu trữ',

  'setups.view.empty.no-setups':
    'Chưa có thiết lập nào. Tạo thiết lập đầu tiên để bắt đầu theo dõi playbook.',

  'setups.view.detail.back': 'Quay lại',

  'setups.view.detail.action.edit': 'Chỉnh sửa thiết lập',
  'setups.view.detail.action.view-trades': 'Xem trong Nhật ký giao dịch',

  'setups.view.detail.playbook': 'Playbook',

  'setups.view.detail.rules': 'Quy tắc',

  'setups.view.detail.rule.required': 'Bắt buộc',

  'setups.view.detail.no-linked-notes': 'Chưa có ghi chú liên kết.',

  'setups.view.detail.performance.cumulative-pnl': 'PnL tích lũy',
  'setups.view.detail.performance.cumulative-r': 'R tích lũy',
  'setups.view.detail.performance.empty': 'Chưa có giao dịch liên kết.',

  'setups.view.detail.brief.health': 'Tình trạng thiết lập',
  'setups.view.detail.brief.profile': 'Hồ sơ',
  'setups.view.detail.brief.view-all': 'Xem tất cả',
  'setups.view.detail.brief.status.complete': 'Hoàn chỉnh',
  'setups.view.detail.brief.status.missing': 'Thiếu',
  'setups.view.detail.brief.health.playbook': 'Playbook',
  'setups.view.detail.brief.health.rules': 'Quy tắc',
  'setups.view.detail.brief.health.notes': 'Ghi chú',
  'setups.view.detail.brief.health.screenshots': 'Ảnh chụp màn hình',
  'setups.view.detail.brief.health.trades': 'Giao dịch',

  'setups.view.detail.brief.profile.direction': 'Hướng',
  'setups.view.detail.brief.profile.sessions': 'Phiên',
  'setups.view.detail.brief.profile.timeframes': 'Khung thời gian',
  'setups.view.detail.brief.profile.tickers': 'Mã giao dịch',
  'setups.view.detail.brief.direction.long': 'Mua',
  'setups.view.detail.brief.direction.short': 'Bán',
  'setups.view.detail.brief.direction.both': 'Cả hai',
  'setups.view.completeness.incomplete-playbook': 'Playbook chưa hoàn chỉnh',
  'setups.view.completeness.no-rules': 'Không có quy tắc',
  'setups.view.completeness.no-linked-notes': 'Không có ghi chú liên kết',
  'setups.view.date.never': 'Chưa từng',
  'setups.view.metric.expectancy-r': 'Kỳ vọng (R)',

  'setups.view.card.sparkline-aria': 'Biểu đồ xu hướng thiết lập',
  'setups.view.date.today': 'Hôm nay',
  'setups.view.date.yesterday': 'Hôm qua',
  'filter.modal.image.annotation-status': 'Trạng thái chú thích',
  'filter.modal.image.status.tagged': 'Có thẻ',
  'filter.modal.image.status.untagged': 'Chưa gắn thẻ',
  'filter.modal.image.status.has-notes': 'Có ghi chú',
  'filter.modal.image.status.no-notes': 'Không có ghi chú',
  'filter.modal.image.tags': 'Thẻ phương tiện',
  'setups.view.detail.action.gallery': 'Mở thư viện',
  'tradelog.mode.label': 'Chế độ nhật ký giao dịch',
  'tradelog.mode.trades': 'Giao dịch',
  'tradelog.mode.image-gallery': 'Thư viện',

  'imageGallery.empty.error.title': 'Không thể mở thư viện',
  'imageGallery.empty.no-images.title': 'Chưa có phương tiện',
  'imageGallery.empty.no-images.description':
    'Hình ảnh, GIF, video và liên kết YouTube đính kèm giao dịch hoặc ghi chú đánh giá sẽ tự động xuất hiện tại đây.',
  'imageGallery.empty.no-results.title': 'Không có phương tiện khớp với bộ lọc',
  'imageGallery.empty.no-results.description':
    'Hãy xóa bộ lọc đang dùng hoặc mở rộng khoảng ngày để hiển thị thêm mục trong thư viện.',
  'imageGallery.empty.no-source.title': 'Không có phương tiện trong nguồn này',
  'imageGallery.empty.no-source.description':
    'Nguồn này chưa có mục nào trong thư viện. Quay lại tất cả phương tiện hoặc chọn nguồn khác.',
  'imageGallery.empty.action.clear-filters': 'Xóa bộ lọc',
  'imageGallery.empty.action.show-all': 'Hiển thị tất cả phương tiện',
  'imageGallery.error.load-failed': 'Không thể tải thư viện.',

  'imageGallery.open-source': 'Mở nguồn',
  'imageGallery.image-alt': 'Phương tiện {source} từ {date}',
  'imageGallery.privacy-blurred': 'Đã làm mờ để bảo mật',

  'imageGallery.sort.label': 'Sắp xếp:',
  'imageGallery.sort.newest': 'Mới nhất',
  'imageGallery.sort.oldest': 'Cũ nhất',
  'imageGallery.sort.best': 'P&L tốt nhất',
  'imageGallery.sort.worst': 'P&L tệ nhất',
  'imageGallery.size-aria': 'Kích thước phương tiện thư viện',
  'imageGallery.size.small': 'Nhỏ',
  'imageGallery.size.medium': 'Vừa',
  'imageGallery.size.large': 'Lớn',
  'imageGallery.view-mode-aria': 'Nhóm thẻ thư viện',
  'imageGallery.view-mode.grouped': 'Theo nhóm',
  'imageGallery.view-mode.individual': 'Từng mục',
  'imageGallery.group.additional-media': '{count} mục phương tiện bổ sung',
  'imageGallery.group.annotation-summary':
    '{annotated} trong số {total} mục phương tiện đã được chú thích',
  'imageGallery.group.navigation':
    'Phương tiện {mediaCurrent}/{mediaTotal} · Mục nhật ký {groupCurrent}/{groupTotal}',
  'imageGallery.source.label': 'Nguồn:',
  'imageGallery.source.all': 'Tất cả phương tiện',
  'imageGallery.source.trade': 'Giao dịch',
  'imageGallery.source.folder': 'Thư mục',
  'imageGallery.source.reviews': 'Đánh giá',
  'imageGallery.source.drc': 'Đánh giá hằng ngày',
  'imageGallery.source.weekly': 'Đánh giá hằng tuần',
  'imageGallery.source.monthly': 'Đánh giá hằng tháng',
  'imageGallery.source.quarterly': 'Đánh giá hằng quý',
  'imageGallery.source.yearly': 'Đánh giá hằng năm',

  'imageGallery.annotation.reviewed': 'Đã xem xét',
  'imageGallery.annotation.unreviewed': 'Chưa xem xét',
  'imageGallery.date.unknown': 'Không rõ ngày',
  'imageGallery.annotation.tag': 'Thẻ',

  'imageGallery.annotation.editor-title': 'Chú thích phương tiện',
  'imageGallery.annotation.editor-title-with-file': 'Chú thích {fileName}',
  'imageGallery.annotation.tags': 'Thẻ',
  'imageGallery.annotation.tags-placeholder': 'Breakout, thiết lập A+, lỗi',
  'imageGallery.annotation.notes': 'Ghi chú',
  'imageGallery.annotation.notes-placeholder':
    'Bạn trong tương lai nên học gì từ biểu đồ này?',
  'imageGallery.annotation.error.save-failed':
    'Không thể lưu chú thích phương tiện.',
  'imageGallery.annotation.error.load-failed':
    'Không thể tải chú thích phương tiện.',
  'imageGallery.annotation.saving': 'Đang lưu...',
  'settings.gallery-folders.section': 'Thư viện phương tiện',
  'settings.gallery-folders.description':
    'Hiển thị phương tiện từ các thư mục này trong thư viện Nhật ký giao dịch.',
  'settings.gallery-folders.placeholder': 'Chọn một thư mục...',
  'settings.gallery-folders.add': 'Thêm',
  'settings.gallery-folders.remove-aria': 'Xóa thư mục thư viện {path}',
  'settings.gallery-folders.not-a-folder':
    'Hãy chọn thư mục thay vì tệp phương tiện.',
  'settings.gallery-folders.save-failed': 'Không thể lưu các thư mục thư viện.',
  'tradelog.guide.gallery-grouping.title': 'Nhóm phương tiện theo mục nhật ký',
  'tradelog.guide.gallery-grouping.description':
    'Nhóm giữ mỗi giao dịch, bài đánh giá hoặc thư mục đã cấu hình ở cùng nhau. Riêng lẻ hiển thị mỗi mục phương tiện thành một thẻ riêng.',
  'tradelog.guide.gallery-source-sort.title':
    'Chọn nguồn và thứ tự phương tiện',
  'tradelog.guide.gallery-source-sort.description':
    'Dùng Nguồn để tập trung vào tất cả phương tiện, tệp đính kèm giao dịch, phương tiện trong ghi chú đánh giá hoặc các thư mục kho đã cấu hình. Dùng Sắp xếp để xem từ mới nhất đến cũ nhất hoặc theo hiệu suất giao dịch.',
  'tradelog.guide.gallery-filters.title': 'Lọc thư viện từ cùng một điểm vào',
  'tradelog.guide.gallery-filters.description':
    'Menu bộ lọc hoạt động giống như vậy ở đây. Ở chế độ Thư viện, menu còn có mục Thư viện với các bộ lọc media như trạng thái chú thích và thẻ media.',
  'tradelog.guide.gallery-grid.title': 'Mở phương tiện để xem kỹ hơn',
  'tradelog.guide.gallery-grid.description':
    'Mỗi thẻ giữ biểu đồ không bị che khuất trong khi vẫn hiển thị ngữ cảnh giao dịch và đánh giá gọn gàng. Nhấp vào bất kỳ thẻ nào hoặc nhấn Tiếp để mở mục đầu tiên đang hiển thị ở chế độ toàn màn hình.',
  'tradelog.guide.gallery-finish.title':
    'Bạn đã biết cả hai chế độ Nhật ký giao dịch',
  'tradelog.guide.gallery-finish.description':
    'Dùng Giao dịch khi bạn cần bảng và công cụ xử lý hàng loạt. Dùng Thư viện khi muốn xem lại hình ảnh, GIF, video, liên kết YouTube và chú thích biểu đồ trong toàn bộ nhật ký.',
  'filter.menu.whats-new.open.title': 'Bộ lọc có menu mới',
  'filter.menu.whats-new.open.description':
    'Mọi bộ lọc giờ nằm trong một menu nhiều lớp, với hai cách mới để thu hẹp giao dịch. Mở menu để xem.',
  'filter.menu.whats-new.exclude.title': 'Loại trừ những gì bạn không muốn',
  'filter.menu.whats-new.exclude.description':
    'Mỗi giá trị có một nút ⊘. Loại trừ một giá trị sẽ bỏ ra mọi giao dịch có giá trị đó, dù giao dịch khớp với điều gì khác.',
  'filter.menu.whats-new.match.title': 'Chọn cách nhiều giá trị khớp nhau',
  'filter.menu.whats-new.match.description':
    'Khi chọn nhiều giá trị, hãy quyết định giao dịch cần "Bất kỳ", "Tất cả", "Chỉ những mục này" hay "Chính xác những mục này". Thẻ, thiết lập, lỗi và trường tùy chỉnh đều có tùy chọn Khớp này.',
  'filter.menu.whats-new.phases.title': 'Lọc theo giai đoạn thử thách',
  'filter.menu.whats-new.phases.description':
    'Tài khoản prop có nhiều giai đoạn sẽ mở danh sách các giai đoạn của nó. Chọn từng giai đoạn thay vì cả tài khoản.',
  'filter.menu.whats-new.done.title': 'Đó là những điểm mới của bộ lọc',
  'filter.menu.whats-new.done.description':
    'Cùng menu này dùng được ở Nhật ký giao dịch, Bảng điều khiển, Trang chủ, Thiết lập và trong các bài đánh giá. Thay đổi áp dụng ngay khi bạn nhấp.',
  'tradelog.guide.image-gallery-empty.intro.title': 'Chưa có phương tiện',
  'tradelog.guide.image-gallery-empty.intro.description':
    'Thêm hình ảnh, GIF, video hoặc liên kết YouTube vào giao dịch hoặc ghi chú đánh giá và chúng sẽ tự động xuất hiện tại đây. Khi có phương tiện, Journalit sẽ hiển thị hướng dẫn thư viện đầy đủ cho xem toàn màn hình, thẻ và ghi chú.',

  'filter.modal.section.image-gallery': 'Thư viện',
  'filter.modal.session-tags.placeholder': 'Thẻ phiên',
  'filter.modal.session-tags.none-found': 'Không tìm thấy thẻ phiên',
  'account.prop-challenge.title': 'Thử thách quỹ cấp vốn',
  'account.prop-challenge.identity': 'Thông tin thử thách',
  'account.prop-challenge.prefill.heading-link': 'Điền sẵn từ firm của bạn',
  'account.prop-challenge.prefill.updates-link': 'Cập nhật quy tắc quỹ',
  'account.prop-challenge.prefill.updates-link-firm': 'Cập nhật quy tắc {firm}',
  'account.prop-challenge.prefill.phase-link': 'Điền sẵn quy tắc với PRO',
  'account.prop-challenge.prefill.phase-link-firm':
    'Điền sẵn quy tắc của {firm} với PRO',
  'account.prop-challenge.prefill.heading-link-firms':
    '{firms} +{count} nữa, quy tắc điền sẵn với PRO',
  'account.prop-challenge.prefill.heading-link-firms-all':
    '{firms}, quy tắc điền sẵn với PRO',
  'account.prop-challenge.prefill.match':
    'Chúng tôi có {firm}: {count} thử thách với quy tắc sẵn sàng',
  'account.prop-challenge.rules.empty':
    'Chưa có quy tắc nào. Hãy dùng Thêm quy tắc để thiết lập giai đoạn này.',
  'account.prop-challenge.rules': 'Quy tắc',
  'account.prop-challenge.costs.empty': 'Chưa có chi phí nào.',
  'account.prop-challenge.challenge-name': 'Tên thử thách',
  'account.prop-challenge.challenge-name-placeholder': 'Ví dụ: Đánh giá 25K',
  'account.prop-challenge.firm-name': 'Tên công ty',
  'account.prop-challenge.firm-name-placeholder': 'Ví dụ: Apex Trader Funding',
  'account.prop-challenge.profile.title': 'Áp dụng quy tắc quỹ',
  'account.prop-challenge.profile.firm': 'Công ty',
  'account.prop-challenge.profile.challenge': 'Thử thách',
  'account.prop-challenge.profile.choose-firm': 'Chọn công ty',
  'account.prop-challenge.profile.choose-challenge': 'Chọn thử thách',
  'account.prop-challenge.profile.custom-firm': 'Khác / công ty tùy chỉnh',
  'account.prop-challenge.profile.help':
    'Chọn quỹ và gói của bạn để điền quy tắc: drawdown, mục tiêu, chi trả. Bạn có thể chỉnh sửa sau.',
  'account.prop-challenge.profile.current': 'Hiện tại: {identity}',
  'account.prop-challenge.profile.apply': 'Áp dụng',
  'account.prop-challenge.profile.loading': 'Đang tải quy tắc quỹ…',
  'account.prop-challenge.profile.refreshing':
    'Đang kiểm tra cập nhật quy tắc…',
  'account.prop-challenge.profile.unavailable':
    'Quy tắc quỹ không khả dụng khi ngoại tuyến.',

  'account.prop-challenge.profile.confirm-title':
    'Thay thế thiết lập thử thách?',
  'account.prop-challenge.profile.confirm-message':
    'Áp dụng các quy tắc quỹ này sẽ thay thế các giai đoạn và quy tắc hiện đang thiết lập.',
  'account.prop-challenge.phase-rules': 'Quy tắc cho {phase}',
  'account.prop-challenge.next-phase': 'Tiếp theo: {phase}',
  'account.prop-challenge.view-phase': 'Xem giai đoạn',
  'account.prop-challenge.unnamed-phase': 'Giai đoạn chưa đặt tên',
  'account.prop-challenge.phase-name': 'Tên giai đoạn',
  'account.prop-challenge.starting-balance': 'Số dư ban đầu',
  'account.prop-challenge.broker-account-id': 'Tài khoản môi giới',
  'account.prop-challenge.broker-accounts.assigned': 'Đã gán cho {phase}',
  'account.prop-challenge.broker-accounts.trades': '{count} lệnh',
  'account.prop-challenge.broker-accounts.trade-one': '1 giao dịch',
  'account.prop-challenge.phase-started': 'Bắt đầu',
  'account.prop-challenge.phase-completed': 'Kết thúc',
  'account.prop-challenge.timeline.completed-before-started':
    'Thời điểm kết thúc phải từ lúc bắt đầu trở đi đối với {phase}.',
  'account.prop-challenge.timeline.out-of-order':
    '{phase} phải kết thúc trước hoặc khi {next} bắt đầu.',
  'account.prop-challenge.timeline.policy-history-conflict':
    '{phase} bắt đầu sau một thay đổi quy tắc muộn hơn. Hãy lùi ngày bắt đầu.',
  'account.prop-challenge.default-phase-name': 'Giai đoạn {number}',
  'account.prop-challenge.add-phase': 'Thêm giai đoạn',
  'account.prop-challenge.remove-phase': 'Xóa giai đoạn',
  'account.prop-challenge.add-rule': 'Thêm quy tắc',
  'account.prop-challenge.rule.enabled': 'Đã bật quy tắc',
  'account.prop-challenge.rule.amount': 'Số tiền',
  'account.prop-challenge.rule.target-type': 'Loại mục tiêu',
  'account.prop-challenge.rule.credit-withdrawals':
    'Tính khoản rút tiền vào mục tiêu',
  'account.prop-challenge.rule.drawdown-mode': 'Chế độ sụt giảm',
  'account.prop-challenge.rule.lock-at-balance': 'Số dư khóa',
  'account.prop-challenge.rule.daily-loss-model': 'Mức lỗ hằng ngày',
  'account.prop-challenge.rule.daily-loss-model.fixed': 'Số tiền cố định',
  'account.prop-challenge.rule.daily-loss-model.threshold':
    'Tăng khi đạt ngưỡng lợi nhuận tài khoản',
  'account.prop-challenge.rule.daily-loss-model.peak-eod-profit':
    'Thay đổi theo lợi nhuận EOD cao nhất',
  'account.prop-challenge.rule.daily-loss-peak-eod-help':
    'Dùng giới hạn cố định cho đến khi tài khoản đóng cửa tại số dư kích hoạt. Từ ngày giao dịch tiếp theo, giới hạn bằng tỷ lệ đã đặt của lợi nhuận cuối ngày cao nhất và không giảm.',
  'account.prop-challenge.rule.scale-at-balance': 'Số dư kích hoạt',
  'account.prop-challenge.rule.scaled-percent-of-peak-eod-profit':
    'Lợi nhuận EOD cao nhất dùng làm giới hạn (%)',
  'account.prop-challenge.rule.peak-eod-profit-percent-summary':
    '{value} của lợi nhuận EOD cao nhất',
  'account.prop-challenge.rule.daily-loss-tiered-summary':
    'Bậc lợi nhuận theo số dư EOD trước',
  'account.prop-challenge.rule.daily-loss-model.profit-tiers':
    'Bậc theo EOD trước',
  'account.prop-challenge.rule.daily-loss-tiers-help':
    'Nhập các cặp lợi-nhuận:giới-hạn-lỗ, cách nhau bằng dấu phẩy. Cơ sở lợi nhuận tại cuối ngày trước đặt giới hạn ngày sau; giới hạn có thể tăng hoặc giảm.',
  'account.prop-challenge.rule.loss-tiers': 'Bậc lợi nhuận và giới hạn lỗ',
  'account.prop-challenge.rule.daily-loss-threshold-help':
    'Giới hạn tiền điều chỉnh có hiệu lực vĩnh viễn khi lợi nhuận giao dịch đã thực hiện tích lũy của giai đoạn lần đầu đạt tỷ lệ đặt theo số dư đầu giai đoạn.',
  'account.prop-challenge.rule.profit-threshold-percent':
    'Ngưỡng lợi nhuận tài khoản (%)',
  'account.prop-challenge.rule.amount-after-threshold':
    'Mức lỗ hằng ngày sau ngưỡng',
  'account.prop-challenge.rule.breach-action': 'Xử lý khi chạm giới hạn',
  'account.prop-challenge.rule.breach-action.hard': 'Đánh trượt tài khoản',
  'account.prop-challenge.rule.breach-action.soft':
    'Tạm dừng đến phiên tiếp theo',
  'account.prop-challenge.rule.days': 'Ngày giao dịch',
  'account.prop-challenge.rule.minimum-daily-profit':
    'Lợi nhuận tối thiểu mỗi ngày',
  'account.prop-challenge.rule.minimum-daily-profit-summary':
    '{value}+ mỗi ngày',
  'account.prop-challenge.rule.best-day-percent': 'Ngày tốt nhất tối đa (%)',
  'account.prop-challenge.rule.strict-help':
    'Lợi nhuận ròng của ngày tốt nhất phải thấp hơn giới hạn. Bằng giới hạn không đạt.',
  'account.prop-challenge.position-limits-not-monitored':
    'Journalit không theo dõi giới hạn vị thế hoặc quy tắc tăng số hợp đồng. Hãy kiểm tra quy tắc của công ty và nền tảng giao dịch của bạn.',
  'account.prop-challenge.rule.profit-basis':
    'Cơ sở lợi nhuận để điều chỉnh giới hạn',
  'account.prop-challenge.rule.profit-basis.cumulative':
    'Lợi nhuận giao dịch tích lũy (chi trả không làm giảm)',
  'account.prop-challenge.rule.profit-basis.current-account':
    'Lợi nhuận tài khoản hiện tại (chi trả làm giảm)',
  'account.prop-challenge.rule.profit_target': 'Mục tiêu lợi nhuận',
  'account.prop-challenge.rule.drawdown': 'Sụt giảm',
  'account.prop-challenge.rule.daily_loss_limit': 'Giới hạn lỗ hàng ngày',
  'account.prop-challenge.rule.live_review_daily_profit':
    'Lợi nhuận ngày để xét duyệt live',
  'account.prop-challenge.rule.best-profitable-day':
    'Ngưỡng lợi nhuận trong ngày',
  'account.prop-challenge.rule.daily_profit_cap':
    'Giới hạn lợi nhuận được tính mỗi ngày',
  'account.prop-challenge.rule.per-trading-day': 'Mỗi ngày giao dịch',
  'account.prop-challenge.rule.minimum_trading_days':
    'Số ngày giao dịch tối thiểu',
  'account.prop-challenge.rule.minimum_profitable_days':
    'Số ngày có lợi nhuận tối thiểu',
  'account.prop-challenge.rule.consistency-cushion-percent':
    'Biên độ nhất quán (điểm phần trăm)',
  'account.prop-challenge.rule.consistency-cushion-short': 'biên độ',
  'account.prop-challenge.rule.consistency': 'Tính nhất quán',
  'account.prop-challenge.rule.max_position_size': 'Quy mô vị thế tối đa',
  'account.prop-challenge.drawdown.static': 'Cố định',
  'account.prop-challenge.drawdown.eod-trailing': 'Trailing EOD',
  'account.prop-challenge.drawdown.intraday-trailing': 'Bám trong ngày',
  'account.prop-challenge.summary.status.active': 'Đang hoạt động',
  'account.prop-challenge.summary.status.passed': 'Đã đạt',
  'account.prop-challenge.summary.status.failed': 'Không đạt',
  'account.prop-challenge.summary.status.pending': 'Chờ bắt đầu',
  'account.prop-challenge.summary.status.warning': 'Gần giới hạn',
  'account.prop-challenge.summary.phase-status.pending': 'Chờ xử lý',
  'account.prop-challenge.summary.phase-status.active': 'Đang hoạt động',
  'account.prop-challenge.summary.phase-status.passed': 'Đã đạt',
  'account.prop-challenge.summary.phase-status.failed': 'Không đạt',
  'account.prop-challenge.summary.rule.profit_target': 'Mục tiêu lợi nhuận',
  'account.prop-challenge.summary.rule.drawdown': 'Sụt giảm',
  'account.prop-challenge.summary.rule.drawdown-static': 'Drawdown cố định',
  'account.prop-challenge.summary.rule.drawdown-eod_trailing':
    'Drawdown cuối ngày',
  'account.prop-challenge.summary.rule.drawdown-intraday_trailing':
    'Drawdown trong ngày',
  'account.prop-challenge.summary.rule.daily_loss_limit': 'Lỗ trong ngày',
  'account.prop-challenge.summary.rule.live_review_daily_profit':
    'Xét duyệt live',
  'account.prop-challenge.summary.rule.daily_profit_cap':
    'Lợi nhuận ngày được tính',
  'account.prop-challenge.summary.rule.minimum_trading_days': 'Ngày giao dịch',
  'account.prop-challenge.summary.rule.minimum_profitable_days':
    'Ngày có lợi nhuận',
  'account.prop-challenge.summary.rule.consistency':
    'Tính nhất quán ngày tốt nhất',
  'account.prop-challenge.summary.rule.max_position_size': 'Quy mô vị thế',
  'account.prop-challenge.ledger.value.of': '{current} trên {target}',
  'account.prop-challenge.ledger.section.payout': 'Điều kiện rút tiền',
  'account.prop-challenge.ledger.requirement.minimum': 'tối thiểu {value}',
  'account.prop-challenge.ledger.requirement.maximum': 'tối đa {value}',
  'account.prop-challenge.ledger.value.ratio': '{current} / {target}',
  'account.prop-challenge.payout.met-of-total': '{met} trên {total} điều kiện',
  'account.prop-challenge.ledger.value.of-today':
    '{current} trên {target} hôm nay',
  'account.prop-challenge.ledger.value.credited-profit':
    'Được tính {credited} trên {actual} lợi nhuận thực tế',
  'account.prop-challenge.ledger.value.used': 'đã dùng {used}',
  'account.prop-challenge.ledger.value.consistency-goal':
    '{current} trên {target} mục tiêu nhất quán',
  'account.prop-challenge.ledger.value.best-day-share':
    'Ngày tốt nhất {value} lợi nhuận',
  'account.prop-challenge.ledger.value.no-profit': 'Chưa có lợi nhuận',
  'account.prop-challenge.ledger.requirement.best-day':
    'Ngày tốt nhất ≤ {value} tổng lợi nhuận',
  'account.prop-challenge.ledger.state.needs-profit': 'Cần lợi nhuận',
  'account.prop-challenge.ledger.tooltip.open': 'Giải thích {rule}',
  'account.prop-challenge.ledger.tooltip.consistency.description':
    'Giới hạn phần lợi nhuận của cả giai đoạn được phép đến từ một ngày giao dịch lãi nhất.',
  'account.prop-challenge.ledger.tooltip.consistency.formula':
    'Lợi nhuận ngày tốt nhất ÷ tổng lợi nhuận giai đoạn × 100',
  'account.prop-challenge.ledger.tooltip.consistency.best-day':
    'Ngày tốt nhất: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.total-profit':
    'Tổng lợi nhuận: {value}',
  'account.prop-challenge.ledger.tooltip.consistency.share':
    '{best} ÷ {total} × 100 = {share}',
  'account.prop-challenge.ledger.tooltip.consistency.goal':
    'Mục tiêu nhất quán: {best} ÷ {maximum} = {goal}',
  'account.prop-challenge.ledger.tooltip.consistency.goal-hint':
    'Tỷ lệ giảm khi bạn kiếm thêm lợi nhuận vào các ngày khác, nhưng một ngày tốt nhất mới lớn hơn sẽ nâng mục tiêu lên.',
  'account.prop-challenge.ledger.tooltip.consistency.within':
    '{share} ≤ {maximum} — trong quy tắc',
  'account.prop-challenge.ledger.tooltip.consistency.pending':
    'Phép tính bắt đầu khi tổng lợi nhuận giai đoạn dương.',
  'account.prop-challenge.ledger.tooltip.consistency.no-maximum':
    'Mục tiêu nhất quán cần mức tối đa lớn hơn 0%.',
  'account.prop-challenge.ledger.help.open': 'Giới thiệu {rule}',
  'account.prop-challenge.rule.help.target-amount':
    'Mục tiêu tuyệt đối dùng tiền tệ tài khoản; tỷ lệ dùng số dư đầu giai đoạn. Tiến độ dùng mức tăng số dư sau trần lợi nhuận ghi nhận hằng ngày, không gồm P&L chưa thực hiện.',
  'account.prop-challenge.rule.target-needs-balance':
    'Mục tiêu theo phần trăm cần số dư ban đầu lớn hơn 0.',
  'account.prop-challenge.rule.help.credit-withdrawals':
    'Cộng lại tổng tiền rút đã ghi nhận vào tiến độ mục tiêu tuyệt đối. Không thay đổi số dư hay điều kiện rút tiền.',
  'account.prop-challenge.rule.help.drawdown-amount':
    'Khoảng tiền dưới số dư ban đầu (cố định) hoặc đỉnh số dư đã thực hiện (bám theo). Chạm sàn là vi phạm.',
  'account.prop-challenge.rule.help.drawdown-mode':
    'Cố định giữ nguyên sàn. Bám EOD theo đỉnh số dư cuối ngày giao dịch; bám trong ngày theo các giao dịch số dư đã thực hiện, không theo vốn chưa thực hiện.',
  'account.prop-challenge.rule.help.lock-balance':
    'Trần cho sàn drawdown bám theo, không phải số dư kích hoạt. Sàn ngừng tăng tại số dư này. Để trống là không có trần.',
  'account.prop-challenge.rule.help.daily-loss-amount':
    'Giới hạn tiền của khoản lỗ ròng giao dịch đã thực hiện tích lũy lớn nhất trong ngày, không phải mức giảm từ đỉnh ngày. Chạm giới hạn là vi phạm.',
  'account.prop-challenge.rule.help.breach-action':
    'Thất bại tài khoản giữ vi phạm cũ có hiệu lực. Tạm dừng đến phiên sau chỉ áp dụng cho ngày giao dịch hiện tại; vi phạm cũ vẫn còn trong lịch sử.',
  'account.prop-challenge.rule.help.daily-loss-model':
    'Chọn giới hạn cố định, đổi vĩnh viễn tại ngưỡng lợi nhuận, theo lợi nhuận EOD cao nhất hoặc bậc lợi nhuận EOD trước đó. Các trường điều kiện cấu hình mô hình đã chọn.',
  'account.prop-challenge.rule.help.profit-basis':
    'Lợi nhuận giao dịch tích lũy không gồm dòng tiền. Lợi nhuận tài khoản hiện tại có gồm nên rút tiền làm giảm nó. Cả hai dùng giá trị đóng ngày giao dịch trước.',
  'account.prop-challenge.rule.help.position-model':
    'Chọn giới hạn cố định mỗi giao dịch, thêm một hợp đồng mỗi bước lợi nhuận hoặc các bậc rõ ràng. Điều chỉnh dùng giá trị đóng ngày giao dịch trước.',
  'account.prop-challenge.rule.help.max-contracts':
    'Quy mô tối đa mỗi giao dịch sau quy đổi micro tùy chọn, không phải tổng mức phơi nhiễm nhiều giao dịch. Vượt giới hạn là vi phạm.',
  'account.prop-challenge.rule.help.initial-contracts':
    'Giới hạn hợp đồng ban đầu mỗi giao dịch trước khi lợi nhuận cuối ngày cho phép mức cao hơn.',
  'account.prop-challenge.rule.help.maximum-contracts':
    'Trần tùy chọn cho việc tăng hợp đồng theo lợi nhuận. Để trống là không có trần bổ sung.',
  'account.prop-challenge.rule.help.daily-profit':
    'Ngưỡng tiền của P&L ròng giao dịch đã thực hiện trong ngày, gồm lãi, lỗ và chi phí. Lợi nhuận chưa thực hiện và dòng tiền không được tính.',
  'account.prop-challenge.rule.help.consistency-cushion':
    'Cộng vào tỷ trọng ngày tốt nhất tối đa theo điểm phần trăm: 30% + 5 điểm cho phép 35%. Để trống không thêm đệm.',
  'account.prop-challenge.rule.help.daily-profit-cap':
    'Trần tiền lợi nhuận mỗi ngày được ghi nhận cho mục tiêu giai đoạn. Phần dư vẫn trong số dư; lỗ vẫn được tính đầy đủ.',
  'account.prop-challenge.rule.help.live-review':
    'Lợi nhuận ròng đã thực hiện một ngày phải đạt để đủ điều kiện xét duyệt. Không tự chuyển giai đoạn hay cấp tài khoản thật.',
  'account.prop-challenge.ledger.help.profit_target':
    'Đạt mức tăng số dư đã cấu hình để qua giai đoạn. Trần lợi nhuận ghi nhận và cộng lại tiền rút tùy chọn ảnh hưởng tiến độ; lợi nhuận chưa thực hiện không tính.',
  'account.prop-challenge.ledger.help.profit_target.example':
    'Tài khoản này cần {target} lợi nhuận: đã có {current}, còn {remaining}.',
  'account.prop-challenge.ledger.help.profit_target.example-done':
    'Đã đạt mục tiêu: {current} trên {target}.',
  'account.prop-challenge.ledger.help.drawdown.static':
    'Mức tối đa số dư được phép giảm dưới số dư ban đầu. Ngưỡng sàn không bao giờ dịch chuyển.',
  'account.prop-challenge.ledger.help.drawdown.static.example':
    'Sàn của tài khoản này là {floor}; số dư phải giữ trên mức đó. Còn {buffer}.',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing':
    'Ngưỡng sàn theo số dư đóng cửa cao nhất trong ngày và chỉ đi lên, cho đến khi khóa ở mức của công ty.',
  'account.prop-challenge.ledger.help.drawdown.eod_trailing.example':
    'Hiện sàn là {floor} (đóng cửa cao nhất trừ {limit}) và sẽ tăng theo mỗi lần đóng cửa cao hơn. Còn {buffer}.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing':
    'Mức sàn theo số dư cao nhất tại mọi thời điểm, gồm cả lợi nhuận mở. Journalit chỉ thấy các giao dịch đã đóng, nên mức sàn này theo số dư tốt nhất sau mỗi lần đóng; đỉnh đạt được trong giao dịch đang mở không được tính. Nếu công ty hiển thị mức sàn cao hơn, hãy nhập nó bằng Đặt mức sàn drawdown.',
  'account.prop-challenge.ledger.help.drawdown.intraday_trailing.example':
    'Hiện sàn là {floor} (số dư tốt nhất sau lệnh đã đóng trừ {limit}). Còn {buffer}; con số trực tiếp của công ty có thể chặt hơn.',
  'account.prop-challenge.ledger.help.drawdown.firm-floor.example':
    'Hiện sàn là {floor}, dựa trên mức sàn công ty hiển thị vào {date}. Còn {buffer}.',
  'account.prop-challenge.ledger.help.daily_loss_limit':
    'Mức lỗ tối đa trong một ngày giao dịch. Chạm mức này sẽ trượt giai đoạn hoặc tạm dừng đến phiên sau, tùy công ty.',
  'account.prop-challenge.ledger.help.daily_loss_limit.example':
    'Hôm nay: đã lỗ {used} trong hạn ngày {limit}, còn {left}.',
  'account.prop-challenge.ledger.help.daily_profit_cap':
    'Chỉ một phần lợi nhuận mỗi ngày được tính vào mục tiêu. Phần vượt trần vẫn giữ nhưng không được tính.',
  'account.prop-challenge.ledger.help.daily_profit_cap.example':
    'Chỉ {cap} lợi nhuận một ngày được tính; {excluded} vượt trần từ trước đến nay không được tính.',
  'account.prop-challenge.ledger.help.live_review_daily_profit':
    'Một ngày giao dịch đạt lợi nhuận này trở lên làm tài khoản đủ điều kiện xét duyệt tài khoản live.',
  'account.prop-challenge.ledger.help.live_review_daily_profit.example':
    'Một ngày đạt {trigger} trở lên là đủ điều kiện; ngày tốt nhất đến nay {bestDay}.',
  'account.prop-challenge.ledger.help.minimum_trading_days':
    'Số ngày vào lệnh khác nhau cần có trong giai đoạn, gồm lệnh còn mở. Dùng giờ cắt ngày giao dịch đã đặt, không phải nửa đêm lịch.',
  'account.prop-challenge.ledger.help.minimum_trading_days.example':
    '{current} / {target} ngày giao dịch đã xong, còn {remaining}.',
  'account.prop-challenge.ledger.help.minimum_profitable_days':
    'Số ngày cần đạt lợi nhuận ròng đã thực hiện hằng ngày tối thiểu trong giai đoạn. Tiền rút đã ghi không đặt lại quy tắc toàn giai đoạn này.',
  'account.prop-challenge.ledger.help.minimum_profitable_days.example':
    '{current} / {target} ngày đóng ở {minimum} trở lên, còn {remaining}.',
  'account.prop-challenge.ledger.help.consistency':
    'Ngày tốt nhất không được vượt quá tỷ lệ này trên tổng lợi nhuận giai đoạn. Khắc phục bằng cách lãi thêm ngày khác, không phải bằng cách lỗ.',
  'account.prop-challenge.ledger.help.consistency.example':
    'Ngày tốt nhất {bestDay} chiếm {share} của tổng lợi nhuận {total}; tổng lợi nhuận phải đạt {goal} để nằm ở {maximum}.',
  'account.prop-challenge.ledger.help.consistency.example-done':
    'Ngày tốt nhất {bestDay} chiếm {share} tổng lợi nhuận, trong hạn {maximum}.',
  'account.prop-challenge.ledger.help.consistency.example-none':
    'Chưa có lợi nhuận nên không có ngày tốt nhất để so sánh.',
  'account.prop-challenge.ledger.help.payout.cycle_days':
    'Ngày giao dịch trong chu kỳ rút hiện tại. Bộ đếm reset sau lần rút được duyệt.',
  'account.prop-challenge.ledger.help.payout.cycle_days.example':
    '{current} / {target} ngày giao dịch chu kỳ này, còn {remaining}.',
  'account.prop-challenge.ledger.help.payout.qualifying_days':
    'Ngày giao dịch trong chu kỳ này đóng cửa đạt hoặc vượt lợi nhuận tối thiểu mỗi ngày của công ty.',
  'account.prop-challenge.ledger.help.payout.qualifying_days.example':
    '{current} / {target} ngày đạt {minimum} trở lên chu kỳ này, còn {remaining}.',
  'account.prop-challenge.ledger.help.payout.cycle_profit':
    'Lợi nhuận từ khi chu kỳ bắt đầu phải đạt số này trước khi được yêu cầu rút.',
  'account.prop-challenge.ledger.help.payout.cycle_profit.example':
    '{current} đã kiếm trong chu kỳ này trên {target} cần có.',
  'account.prop-challenge.ledger.help.payout.minimum_balance':
    'Số dư phải ở mức này trở lên khi yêu cầu rút.',
  'account.prop-challenge.ledger.help.payout.minimum_balance.example':
    'Số dư {current}; phải ít nhất {target}.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit':
    'Sau lần rút đầu, mỗi chu kỳ mới phải có lãi trước khi yêu cầu lần nữa.',
  'account.prop-challenge.ledger.help.payout.positive_cycle_profit.example':
    'Lợi nhuận chu kỳ là {current}; phải lớn hơn không.',
  'account.prop-challenge.ledger.help.payout.consistency':
    'Ngày tốt nhất không được vượt quá tỷ lệ này trên lợi nhuận chu kỳ.',
  'account.prop-challenge.ledger.help.payout.consistency.example':
    'Ngày tốt nhất {bestDay} chiếm {share} của {total} lợi nhuận chu kỳ; lợi nhuận chu kỳ phải đạt {goal} để tỷ lệ về {maximum}.',
  'account.prop-challenge.ledger.help.payout.consistency.example-done':
    'Ngày tốt nhất {bestDay} chiếm {share} lợi nhuận chu kỳ, trong giới hạn {maximum}.',
  'account.prop-challenge.ledger.help.payout.consistency.example-none':
    'Chưa có lợi nhuận chu kỳ nên chưa có ngày tốt nhất để so sánh.',
  'account.prop-challenge.ledger.help.payout.minimum_request':
    'Khoản rút nhỏ nhất công ty chấp nhận. Số khả dụng phải đạt mức đó trước.',
  'account.prop-challenge.ledger.help.payout.minimum_request.example':
    '{current} khả dụng; mức yêu cầu tối thiểu của công ty là {target}.',
  'account.prop-challenge.ledger.help.payout.payout_count':
    'Số lần rút giai đoạn này cho phép. Dùng hết hạn mức là hoàn thành giai đoạn.',
  'account.prop-challenge.ledger.help.payout.payout_count.example':
    '{current} / {target} lần rút đã dùng ở giai đoạn này.',
  'account.prop-challenge.ledger.help.payout.request_window':
    'Chỉ nhận yêu cầu vào các ngày trong tuần này, theo múi giờ của công ty.',
  'account.prop-challenge.ledger.help.payout.request_window.example':
    'Hôm nay là {today}; yêu cầu mở vào {days} ({timeZone}).',
  'account.prop-challenge.ledger.help.payout.elapsed_hours':
    'Thời gian từ lệnh đầu tiên của chu kỳ phải đạt mức này trước khi được yêu cầu rút.',
  'account.prop-challenge.ledger.help.payout.elapsed_hours.example':
    '{current} / {target} giờ kể từ lệnh đầu của chu kỳ.',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days':
    'Ngày đủ điều kiện trên cả giai đoạn funded, không chỉ chu kỳ này. Rút được mở khóa khi đạt.',
  'account.prop-challenge.ledger.help.payout.lifetime_qualifying_days.example':
    '{current} / {target} ngày đủ điều kiện trên toàn giai đoạn.',
  'account.prop-challenge.ledger.requirement.target': 'mục tiêu {value}',
  'account.prop-challenge.ledger.requirement.buffer': 'đệm {value}',
  'account.prop-challenge.ledger.requirement.max': 'tối đa {value}',
  'account.prop-challenge.ledger.requirement.daily-cap':
    'Tính tối đa {value} mỗi ngày giao dịch',
  'account.prop-challenge.ledger.requirement.profitable-days':
    '{days} ngày đạt {profit}+',
  'account.prop-challenge.ledger.requirement.days': '{value} ngày',
  'account.prop-challenge.ledger.requirement.at-most': '≤ {value}',
  'account.prop-challenge.ledger.state.not-started': 'Chưa bắt đầu',
  'account.prop-challenge.ledger.state.in-progress': 'Đang tiến hành',
  'account.prop-challenge.ledger.state.reached': 'Đã đạt',
  'account.prop-challenge.ledger.state.met': 'Đã hoàn thành',
  'account.prop-challenge.ledger.state.eligible': 'Đủ điều kiện',
  'account.prop-challenge.ledger.state.safe': 'An toàn',
  'account.prop-challenge.ledger.state.clear': 'Chưa dùng',
  'account.prop-challenge.ledger.state.within-rule': 'Trong quy tắc',
  'account.prop-challenge.ledger.state.near-limit': 'Gần giới hạn',
  'account.prop-challenge.ledger.state.limit-reached': 'Đã chạm giới hạn',
  'account.prop-challenge.ledger.state.cap-applied': 'Đã áp dụng giới hạn',
  'account.prop-challenge.ledger.state.within-cap': 'Trong giới hạn',
  'account.prop-challenge.ledger.state.breached': 'Vi phạm',
  'account-dashboard.prop.metrics.pass-rate': 'Tỷ lệ đạt',
  'account-dashboard.prop.metrics.costs': 'Chi phí thử thách',
  'account-dashboard.prop.metrics.net': 'Ròng',
  'account-dashboard.mode.selector': 'Chế độ bảng điều khiển tài khoản',
  'account-dashboard.mode.account-overview': 'Tổng quan',
  'account-dashboard.mode.challenges': 'Thử thách',
  'account-dashboard.prop.metrics.active': 'Thử thách đang hoạt động',
  'account-dashboard.prop.economics.title': 'Hiệu quả chi phí',
  'account-dashboard.prop.economics.roi': 'Lợi tức',
  'account-dashboard.prop.economics.roi-no-cost': 'Không tốn phí',
  'account-dashboard.prop.economics.average-cost-per-attempt':
    'Chi phí trung bình mỗi lần thử',
  'account-dashboard.prop.economics.cost-per-funded-account':
    'Chi phí mỗi tài khoản được cấp vốn',
  'account-dashboard.prop.economics.payout-conversion':
    'Tỷ lệ chuyển đổi thành khoản rút',
  'account-dashboard.prop.insights.title': 'Phân tích thử thách',
  'account-dashboard.prop.phases.title': 'Thông tin giai đoạn',
  'account-dashboard.prop.phases.phase': 'Giai đoạn',
  'account-dashboard.prop.phases.average-duration': 'Thời lượng TB',
  'account-dashboard.prop.phases.show-more': 'Hiện thêm {count}',
  'account-dashboard.prop.phases.show-fewer': 'Hiện ít hơn',
  'account-dashboard.prop.tooltip.open-explanation':
    'Giải thích cách tính {metric}',
  'account-dashboard.prop.tooltip.calculation-unavailable':
    'Chưa có đủ dữ liệu đã hoàn thành',
  'account-dashboard.prop.tooltip.pass-rate.description':
    'Tỷ lệ thử thách đã hoàn thành và đạt. Không tính thử thách đang hoạt động hoặc đã lưu trữ nhưng chưa có kết quả.',
  'account-dashboard.prop.tooltip.pass-rate.formula':
    'Thử thách đạt ÷ thử thách đã hoàn thành × 100',
  'account-dashboard.prop.tooltip.roi.description':
    'Lợi nhuận ròng từ khoản rút (khoản rút trừ chi phí thử thách) so với chi phí. Chỉ tính khi tất cả thử thách dùng cùng một loại tiền.',
  'account-dashboard.prop.tooltip.roi.formula':
    '(Khoản rút − chi phí thử thách) ÷ chi phí thử thách × 100',
  'account-dashboard.prop.tooltip.roi.no-cost':
    'Các thử thách này không tốn chi phí nên không có cơ sở chi phí để chia. Lợi nhuận ròng là {payouts} tiền chi trả.',
  'account-dashboard.prop.tooltip.average-cost.description':
    'Chi phí trung bình cho mỗi lần thử, được tính riêng theo từng loại tiền.',
  'account-dashboard.prop.tooltip.average-cost.formula':
    'Chi phí thử thách ÷ tổng số lần thử',
  'account-dashboard.prop.tooltip.funded-cost.description':
    'Chi phí trung bình cho mỗi thử thách đạt, được tính riêng theo từng loại tiền.',
  'account-dashboard.prop.tooltip.funded-cost.formula':
    'Chi phí thử thách ÷ thử thách đạt',
  'account-dashboard.prop.tooltip.payout-conversion.description':
    'Tỷ lệ thử thách đạt đã tạo ra ít nhất một khoản rút.',
  'account-dashboard.prop.tooltip.payout-conversion.formula':
    'Thử thách đạt có khoản rút ÷ thử thách đạt × 100',
  'account-dashboard.prop.tabs.phases': 'Giai đoạn',
  'account-dashboard.prop.tabs.firms': 'Công ty',
  'account-dashboard.prop.firms.firm': 'Công ty',
  'account-dashboard.prop.firms.attempts': 'Lần thử',
  'account-dashboard.prop.phases.most-failed': 'Thất bại nhiều nhất',
  'account-dashboard.prop.phases.days': '{count} ngày',
  'account-dashboard.prop.phases.empty': 'Chưa có giai đoạn nào hoàn tất',
  'account.challenge.toggle.label': 'Thử thách quỹ cấp vốn',
  'account.challenge.toggle.help':
    'Theo dõi các giai đoạn đánh giá, quy tắc của quỹ và các khoản chi trả cho tài khoản này.',

  'notice.error.canonical-trade-type-change':
    'Không thể đổi giao dịch đã đồng bộ với nhà môi giới sang loại giao dịch khác.',
  'trade-sync.import.account.conflict-repair':
    'Đã phát hiện các ghi chú có canonicalTradeId trùng lặp. Giữ lại một ghi chú rồi xóa canonicalTradeId khỏi ghi chú trùng hoặc xóa ghi chú đó. Đổi tên tệp không khắc phục xung đột.',
  'setups.create.field.tags': 'Thẻ',
  'setups.create.placeholder.tags': 'Động lượng, Phá vỡ, Buổi sáng',
  'setups.view.overview.tag-filter.aria': 'Lọc thiết lập',
  'setups.view.overview.tag-filter.reset': 'Đặt lại',
  'setups.view.overview.tag-filter.untagged': 'Chưa gắn thẻ',
  'setups.view.overview.tag-filter.empty':
    'Không có thiết lập nào khớp với các bộ lọc này',
  'setups.view.overview.tag-filter.empty-submessage':
    'Điều chỉnh hoặc xóa bộ lọc để hiển thị thêm thiết lập.',

  'setups.view.tags': 'Thẻ',
  'setups.create.error.tag-save-failed':
    'Không thể lưu thẻ vào danh sách thẻ chung.',
  'settings.customization.options.confirm.remove-tag-message':
    'Xóa thẻ chung “{option}”? Thẻ này sẽ bị xóa khỏi tất cả ghi chú giao dịch và thiết lập Journalit.',
  'settings.customization.options.confirm.reset-tag-message':
    'Đặt lại danh sách thẻ chung và màu sắc về mặc định? Các thẻ đã gán cho ghi chú giao dịch và thiết lập sẽ vẫn được giữ lại.',
  'home.mode.overview': 'Tổng quan',
  'home.mode.dashboard': 'Bảng điều khiển',
  'home.mode.aria': 'Chuyển chế độ Trang chủ',
  'home.filters.period': 'Khoảng thời gian',
  'home.filters.trade-type': 'Loại giao dịch',
  'home.filters.accounts': 'Tài khoản',
  'home.filters.back': 'Quay lại',
  'filter.reset': 'Đặt lại bộ lọc',
  'filter.menu.title': 'Lọc theo',
  'filter.menu.accounts': 'Tài khoản',
  'filter.menu.tickers': 'Mã giao dịch',
  'filter.menu.setups': 'Setup',
  'filter.menu.tags': 'Thẻ',
  'filter.menu.mistakes': 'Lỗi',
  'filter.menu.trade-type': 'Loại giao dịch',
  'filter.menu.status': 'Trạng thái',
  'filter.menu.direction': 'Hướng',
  'filter.menu.review-status': 'Trạng thái xem lại',
  'filter.menu.rating': 'Đánh giá',
  'filter.menu.rating.unrated': 'Chưa đánh giá',
  'filter.menu.status.cancelled': 'Đã hủy',
  'filter.menu.included-count': '{count} bao gồm',
  'filter.menu.excluded-count': '{count} loại trừ',
  'filter.menu.search': 'Tìm kiếm',
  'filter.menu.no-matches': 'Không có kết quả',
  'filter.menu.no-options': 'Chưa có gì để lọc',
  'filter.menu.clear': 'Xóa',
  'filter.menu.match.label': 'Khớp',
  'filter.menu.match.any': 'Bất kỳ',
  'filter.menu.match.all': 'Tất cả',
  'filter.menu.match.only': 'Chỉ những mục này',
  'filter.menu.match.exact': 'Chính xác những mục này',
  'filter.menu.match.hint.any': 'Giao dịch có ít nhất một giá trị đã chọn.',
  'filter.menu.match.hint.all':
    'Giao dịch có mọi giá trị đã chọn. Cho phép giá trị khác.',
  'filter.menu.match.hint.only':
    'Giao dịch có mọi giá trị đều nằm trong các giá trị đã chọn.',
  'filter.menu.match.hint.exact':
    'Giao dịch có đúng các giá trị đã chọn, không hơn không kém.',
  'filter.menu.match.no-value-any-only': 'Chỉ với “Bất kỳ”',
  'filter.menu.exclude-value': 'Loại trừ {label}',
  'filter.menu.match.badge.all': 'Tất cả',
  'filter.menu.match.badge.only': 'Chỉ',
  'filter.menu.match.badge.exact': 'Chính xác',
  'home.guide.modes.title': 'Một điều nữa: Bảng điều khiển',
  'home.guide.modes.description':
    'Tổng quan và Bảng điều khiển dùng chung trang này. Hãy chuyển sang Bảng điều khiển ngay để tiếp tục với chuyến tham quan ngắn về thống kê hiệu suất của bạn.',
  'home.guide.whats-new.mode.title': 'Một Trang chủ, hai chế độ',
  'home.guide.whats-new.mode.description':
    'Tổng quan và Bảng điều khiển giờ dùng chung một trang. Chuyển chế độ mà không mất bố cục hoặc vị trí cuộn.',
  'home.guide.whats-new.filters.title': 'Bộ lọc Trang chủ ở một nơi',
  'home.guide.whats-new.filters.description':
    'Mở nút bộ lọc để chọn Khoảng thời gian, Loại giao dịch hoặc Tài khoản trong menu nhiều lớp gọn gàng.',
  'home.guide.whats-new.done.title': 'Không mất ngữ cảnh làm việc',
  'home.guide.whats-new.done.description':
    'Dùng Tổng quan cho các tiện ích cá nhân và Bảng điều khiển để phân tích sâu hơn. Mỗi chế độ giữ bộ lọc và bố cục riêng.',
  'account.prop-challenge.summary.status.payout_ready': 'Sẵn sàng rút tiền',
  'account.prop-challenge.ribbon.passed': '{phase} đã đạt',
  'account.prop-challenge.ribbon.failed': '{phase} đã trượt',
  'account.prop-challenge.ribbon.action.advance': 'Chuyển sang {phase}',
  'account.prop-challenge.ribbon.action.advance-short': 'Chuyển',
  'account.prop-challenge.ribbon.action.mark-passed': 'Đánh dấu đã đạt',
  'account.prop-challenge.ribbon.action.archive': 'Lưu trữ',
  'account.prop-challenge.actions.stale':
    'Thử thách này đã được cập nhật ở nơi khác. Hãy kiểm tra và thử lại.',
  'account.prop-challenge.ribbon.action.record-payout': 'Ghi nhận khoản rút',
  'account.prop-challenge.ribbon.action.record-payout-short': 'Rút tiền',
  'account.prop-challenge.payout.title': 'Điều kiện rút tiền',
  'account.prop-challenge.payout.available': 'Có thể rút ngay',
  'account.prop-challenge.payout.lifetime-qualifying-days':
    'Ngày đủ điều kiện tích lũy',
  'account.prop-challenge.payout.requirement.days': 'Ngày giao dịch',
  'account.prop-challenge.payout.requirement.qualifying-days':
    'Ngày đủ điều kiện',
  'account.prop-challenge.payout.requirement.minimum-balance':
    'Số dư tài khoản tối thiểu',
  'account.prop-challenge.payout.requirement.positive-cycle-profit':
    'Lợi nhuận chu kỳ dương',
  'account.prop-challenge.payout.requirement.cycle-profit': 'Lợi nhuận chu kỳ',
  'account.prop-challenge.payout.requirement.consistency': 'Tính nhất quán',
  'account.prop-challenge.payout.requirement.minimum':
    'Số tiền tối thiểu khả dụng',
  'account.prop-challenge.payout.requirement.payouts': 'Giới hạn lượt rút',
  'account.prop-challenge.payout.requirement.request-window':
    'Khung thời gian yêu cầu',
  'account.prop-challenge.payout.timezone-invalid':
    'Không phải múi giờ hợp lệ.',
  'account.prop-challenge.payout.preview-amount': 'Xem trước rút tiền',
  'account.prop-challenge.payout.you-receive': 'Phần của trader',
  'account.prop-challenge.payout.balance-after': 'Số dư sau',
  'account.prop-challenge.payout.drawdown-floor': 'Mức sàn drawdown',
  'account.prop-challenge.payout.buffer-after': 'Khoảng cách trước khi vi phạm',
  'account.prop-challenge.payout.request-not-allowed':
    'Số tiền này không đủ điều kiện',
  'account.prop-challenge.payout.immediate-breach':
    'Khoản rút này sẽ khiến tài khoản chạm hoặc thấp hơn mức sàn drawdown.',
  'account.prop-challenge.payout.account-concludes':
    'Khoản rút này kết thúc chu kỳ rút tiền của tài khoản funded mô phỏng đã cấu hình.',
  'account.prop-challenge.payout.next-stage-after-payout':
    'Khoản rút này chuyển tài khoản sang giai đoạn tiếp theo đã cấu hình.',
  'account.prop-challenge.payout.live-review-after-payout':
    'Khoản rút này giúp tài khoản đủ điều kiện được xét duyệt lên tài khoản thật.',
  'account.prop-challenge.stage': 'Loại giai đoạn',
  'account.prop-challenge.stage.evaluation': 'Đánh giá',
  'account.prop-challenge.stage.sim-funded': 'Funded mô phỏng',
  'account.prop-challenge.stage.live-funded': 'Funded thực',
  'account.prop-challenge.payout-rules.title': 'Quy tắc rút tiền',
  'account.prop-challenge.payout-rules.cycle': 'Chu kỳ đủ điều kiện',
  'account.prop-challenge.payout-rules.request-window': 'Thời điểm yêu cầu',
  'account.prop-challenge.payout-rules.request-window.anytime':
    'Bất kỳ ngày nào',
  'account.prop-challenge.payout-rules.request-window.weekdays':
    'Các ngày cụ thể trong tuần',
  'account.prop-challenge.payout-rules.request-window.time-zone': 'Múi giờ',
  'account.prop-challenge.payout-rules.request-window.allowed-days':
    'Các ngày được phép yêu cầu',
  'account.prop-challenge.payout-rules.cycle.none': 'Không có chu kỳ chờ',
  'account.prop-challenge.payout-rules.cycle.trading-days': 'Ngày giao dịch',
  'account.prop-challenge.payout-rules.cycle.qualifying-days':
    'Ngày đủ điều kiện',
  'account.prop-challenge.payout-rules.cycle.calendar-days': 'Ngày theo lịch',
  'account.prop-challenge.payout-rules.days': 'Số ngày yêu cầu',
  'account.prop-challenge.payout-rules.minimum-daily-profit':
    'Lợi nhuận ngày tối thiểu',
  'account.prop-challenge.payout-rules.anchor': 'Chu kỳ bắt đầu từ',
  'account.prop-challenge.payout-rules.anchor.phase-start': 'Bắt đầu giai đoạn',
  'account.prop-challenge.payout-rules.anchor.first-trade':
    'Giao dịch đầu tiên',
  'account.prop-challenge.payout-rules.minimum-balance':
    'Số dư tài khoản tối thiểu',
  'account.prop-challenge.payout-rules.minimum-cycle-profit':
    'Lợi nhuận chu kỳ tối thiểu',
  'account.prop-challenge.payout-rules.minimum-cycle-profit-schedule':
    'Lợi nhuận chu kỳ tối thiểu theo số lần chi trả',
  'account.prop-challenge.payout-rules.positive-cycle-after-first':
    'Yêu cầu lợi nhuận chu kỳ dương sau lần rút đầu tiên',
  'account.prop-challenge.payout-rules.consistency-percent':
    'Tỷ trọng ngày tốt nhất tối đa (%)',
  'account.prop-challenge.payout-rules.consistency-percent-schedule':
    'Tỷ lệ ngày tốt nhất tối đa theo số lần chi trả (%)',
  'account.prop-challenge.payout-rules.availability': 'Lợi nhuận khả dụng',
  'account.prop-challenge.payout-rules.availability.starting-balance':
    'Trên số dư ban đầu',
  'account.prop-challenge.payout-rules.availability.balance-floor':
    'Trên mức sàn số dư',
  'account.prop-challenge.payout-rules.balance-floor': 'Mức sàn số dư',
  'account.prop-challenge.payout-rules.balance-floor-first-payouts':
    'Mức sàn áp dụng cho các lần rút đầu',
  'account.prop-challenge.payout-rules.below-floor-allowance':
    'Mức cho phép dưới sàn',
  'account.prop-challenge.payout-rules.request-percent': 'Tỷ lệ có thể rút (%)',
  'account.prop-challenge.payout-rules.new-profit-percent':
    'Lợi nhuận mới cần có cho mỗi yêu cầu (%)',
  'account.prop-challenge.payout-rules.new-profit-percent-help':
    'Giới hạn yêu cầu để tỷ lệ phần trăm đã cấu hình được bảo đảm bằng lợi nhuận kiếm được trong chu kỳ rút tiền hiện tại. Ví dụ, 50% cho phép yêu cầu tối đa gấp đôi lợi nhuận của chu kỳ hiện tại.',
  'account.prop-challenge.payout-rules.minimum-request': 'Yêu cầu tối thiểu',
  'account.prop-challenge.payout-rules.maximum': 'Yêu cầu tối đa',
  'account.prop-challenge.payout-rules.maximum.none': 'Không giới hạn',
  'account.prop-challenge.payout-rules.maximum.fixed': 'Mức tối đa cố định',
  'account.prop-challenge.payout-rules.maximum.first-fixed-then-none':
    'Chỉ giới hạn tối đa lần chi trả đầu tiên',
  'account.prop-challenge.payout-rules.maximum.schedule':
    'Mức tối đa theo lần rút',
  'account.prop-challenge.payout-rules.maximum.cycle-profit-percent':
    'Phần trăm lợi nhuận chu kỳ',
  'account.prop-challenge.payout-rules.maximum-amount': 'Số tiền tối đa',
  'account.prop-challenge.payout-rules.maximum-first-payouts':
    'Mức tối đa áp dụng cho các lần rút đầu',
  'account.prop-challenge.payout-rules.maximum-first-amount':
    'Giới hạn lần chi trả đầu tiên',
  'account.prop-challenge.payout-rules.maximum-cycle-profit-percent':
    'Lợi nhuận chu kỳ tối đa (%)',
  'account.prop-challenge.payout-rules.schedule-repeat-last':
    'Tiếp tục dùng số tiền cuối cùng cho các lần rút sau',
  'account.prop-challenge.payout-rules.schedule-repeat-value':
    'Tiếp tục dùng giá trị cuối cho các lần chi trả sau',
  'account.prop-challenge.payout-rules.schedule': 'Số tiền theo lần rút',
  'account.prop-challenge.payout-rules.profit-split':
    'Phần lợi nhuận của nhà giao dịch (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock':
    'Thay đổi giới hạn sau số ngày đủ điều kiện tích lũy',
  'account.prop-challenge.payout-rules.lifetime-unlock-help':
    'Tính các ngày đủ điều kiện trong toàn bộ giai đoạn được cấp vốn, kể cả khi chu kỳ chi trả được đặt lại.',
  'account.prop-challenge.payout-rules.lifetime-unlock-days':
    'Số ngày đủ điều kiện tích lũy bắt buộc',
  'account.prop-challenge.payout-rules.lifetime-unlock-availability':
    'Khả dụng sau khi mở khóa',
  'account.prop-challenge.payout-rules.lifetime-unlock-balance-floor':
    'Mức sàn số dư sau khi mở khóa',
  'account.prop-challenge.payout-rules.lifetime-unlock-request-percent':
    'Lợi nhuận khả dụng sau khi mở khóa (%)',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum':
    'Yêu cầu tối đa sau khi mở khóa',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-amount':
    'Số tiền tối đa sau khi mở khóa',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-schedule':
    'Lịch mức tối đa sau khi mở khóa',
  'account.prop-challenge.payout-rules.lifetime-unlock-maximum-cycle-profit-percent':
    'Tỷ lệ phần trăm lợi nhuận chu kỳ tối đa sau khi mở khóa',
  'account.prop-challenge.payout-rules.profit-split-model':
    'Mô hình chia lợi nhuận',
  'account.prop-challenge.payout-rules.profit-split.fixed': 'Tỷ lệ cố định',
  'account.prop-challenge.payout-rules.profit-split.threshold':
    'Thay đổi sau tổng tiền đã rút',
  'account.prop-challenge.payout-rules.profit-split.initial':
    'Phần ban đầu của trader (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-amount':
    'Ngưỡng tổng tiền đã rút',
  'account.prop-challenge.payout-rules.profit-split.thereafter':
    'Phần của trader sau ngưỡng (%)',
  'account.prop-challenge.payout-rules.maximum-payouts': 'Số lần rút tối đa',
  'account.prop-challenge.payout-rules.maximum-payout-outcome':
    'Sau khoản rút cuối cùng',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.continue':
    'Tiếp tục tài khoản',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.conclude':
    'Kết thúc tài khoản',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.promote':
    'Chuyển sang giai đoạn tiếp theo',
  'account.prop-challenge.payout-rules.maximum-payout-outcome.live-review':
    'Đủ điều kiện xét duyệt lên tài khoản thật',
  'account.prop-challenge.payout-rules.aftermath':
    'Sau khi khoản rút được duyệt',
  'account.prop-challenge.payout-rules.aftermath.unchanged':
    'Trừ khoản rút; giữ nguyên mức sàn drawdown',
  'account.prop-challenge.payout-rules.aftermath.lock':
    'Trừ khoản rút; khóa mức sàn drawdown',
  'account.prop-challenge.payout-rules.aftermath.reset':
    'Đặt lại tài khoản và drawdown',
  'account.prop-challenge.payout-rules.drawdown-floor':
    'Mức sàn drawdown sau khi rút',
  'account.prop-challenge.payout-rules.first-payout-exempt':
    'Lần rút đầu bỏ qua lợi nhuận chu kỳ tối thiểu',
  'account.prop-challenge.payout-rules.reset-cycle':
    'Đặt lại chu kỳ đủ điều kiện sau khi rút',
  'account.prop-challenge.payout-rules.group.eligibility': 'Điều kiện',
  'account.prop-challenge.payout-rules.group.availability':
    'Khoản rút khả dụng',
  'account.prop-challenge.payout-rules.group.terms': 'Điều khoản rút tiền',
  'account.prop-challenge.payout-rules.group.aftermath': 'Sau khi rút',
  'account.prop-challenge.payout.requirement.elapsed-hours':
    'Thời gian đã trôi qua',
  'account.prop-challenge.payout-rules.profit-split.account-profit-threshold':
    'Thay đổi theo lợi nhuận tài khoản',
  'account.prop-challenge.payout-rules.profit-split.account-profit-help':
    'Lợi nhuận trọn đời của tài khoản bằng số dư hiện tại trừ số dư ban đầu cộng các khoản rút trước đó. Tỷ lệ dưới hoặc từ ngưỡng trở lên áp dụng cho toàn bộ yêu cầu.',
  'account.prop-challenge.payout-rules.profit-split.marginal-help':
    'Phần yêu cầu nằm dưới ngưỡng lợi nhuận tài khoản này dùng tỷ lệ dưới; phần vượt ngưỡng dùng tỷ lệ trên.',
  'account.prop-challenge.payout-rules.profit-split.below':
    'Phần của nhà giao dịch dưới ngưỡng (%)',
  'account.prop-challenge.payout-rules.profit-split.threshold-profit':
    'Ngưỡng lợi nhuận tài khoản',
  'account.prop-challenge.payout-rules.profit-split.at-or-above':
    'Phần của nhà giao dịch từ ngưỡng trở lên (%)',
  'account.prop-challenge.payout-rules.minimum-elapsed-hours':
    'Số giờ tối thiểu đã trôi qua',

  
  'account.merge.challenge.move-earlier': 'Chuyển {account} lên trước',
  'account.merge.challenge.move-later': 'Chuyển {account} ra sau',
  'account.merge.warning.use-profile-balance': 'Dùng số dư của quỹ',
  'account.merge.warning.edit-phases': 'Chỉnh sửa giai đoạn',
  'account.merge.title': 'Thiết lập thử thách',
  'account.merge.loading': 'Đang tải...',
  'account.merge.step.accounts': 'Tài khoản',
  'account.merge.step.phases': 'Giai đoạn',
  'account.merge.step.review': 'Xem lại',
  'account.merge.accounts.title': 'Tài khoản cần gộp',
  'account.merge.accounts.show-archived': 'Hiện tài khoản đã lưu trữ',
  'account.merge.accounts.empty': 'Không có tài khoản phù hợp',
  'account.merge.target.title': 'Tài khoản đích',
  'account.merge.target.keep': 'Giữ lại',
  'account.merge.target.new': 'Tên mới',
  'account.merge.phase.name': 'Tên giai đoạn',
  'account.merge.phase.status': 'Trạng thái',
  'account.merge.phase.started': 'Bắt đầu',
  'account.merge.phase.completed': 'Kết thúc',
  'account.merge.phase.no-rules': 'Không có',
  'account.merge.review.notes': 'giao dịch đã chuyển',
  'account.merge.review.identities': 'tài khoản sàn',
  'account.merge.warning.trade-outside-window':
    'Lệnh nằm ngoài khoảng thời gian của giai đoạn',
  'account.merge.warning.identity-shared':
    'Định danh được nhiều tài khoản nhận',
  'account.merge.warning.copy-trading-dropped': 'Đã bỏ các kỳ copy trading',
  'account.merge.error.too-few-sources': 'Hãy chọn ít nhất hai tài khoản.',
  'account.merge.error.target-needs-balance':
    'Số dư ban đầu của tài khoản này là 0, nên không thể đo mục tiêu theo phần trăm. Hãy dùng mục tiêu theo số tiền, hoặc hủy và nhập số dư ban đầu của tài khoản trước.',
  'account.merge.error.duplicate-source': 'Một tài khoản bị liệt kê hai lần.',
  'account.merge.error.target-exists': 'Tên này thuộc về một tài khoản khác.',
  'account.merge.error.currency-mismatch':
    'Các tài khoản dùng tiền tệ khác nhau.',
  'account.merge.error.timeline-not-monotonic':
    'Thời điểm bắt đầu các giai đoạn phải tăng dần.',
  'account.merge.error.invalid-override':
    'Hãy kiểm tra ngày của giai đoạn này.',
  'account.merge.error.source-missing':
    'Một tài khoản chưa có thiết lập được lưu.',
  'account.merge.error.unknown': 'Gộp thất bại.',
  'account.merge.action.merge': 'Gộp',
  'account.merge.action.undo': 'Hoàn tác',
  'account.merge.action.looks-right': 'Đúng rồi',
  'account.merge.action.delete': 'Xóa tài khoản cũ',
  'account.merge.notice.converted': 'Đã chuyển thành thử thách',
  'account.merge.summary.intro':
    'Kiểm tra xem điều này có khớp với thử thách của bạn:',
  'account.merge.summary.phases': 'Giai đoạn: {phases}',
  'account.merge.summary.current': 'Hiện ở {phase} ({stage}), bắt đầu {date}',
  'account.merge.summary.current-stage': 'Hiện ở {phase}, bắt đầu {date}',
  'account.merge.summary.trades':
    '{counted}/{total} giao dịch được tính cho thử thách',
  'account.merge.summary.trades-missing':
    '{counted}/{total} giao dịch được tính cho thử thách. Số còn lại nằm ngoài ngày của mọi giai đoạn.',
  'account.merge.summary.rules': 'Quy tắc {phase}: {rules}',
  'account.merge.summary.no-rules':
    'Chưa có quy tắc cho {phase}. Thêm quy tắc của quỹ trong Chỉnh sửa tài khoản.',
  'account.merge.notice.title': 'Đã gộp từ {accounts}',
  'account.merge.notice.error': 'Thao tác thất bại.',
  'account.merge.undo.title': 'Hoàn tác việc gộp',
  'account.merge.undo.message': 'Khôi phục các tài khoản cũ và lệnh của chúng.',
  'account.merge.delete.title': 'Xóa tài khoản cũ',
  'account.merge.delete.message':
    'Xóa các tài khoản cũ đã lưu trữ. Không thể hoàn tác.',
  'command.open-legacy-challenge-onboarding': 'Thiết lập prop challenge',
  'account.merge.step.challenge': 'Thử thách',
  'account.merge.action.convert': 'Chuyển đổi',
  'account.merge.profile.applied': 'Đã áp dụng: {firm} · {challenge}',
  'account.merge.profile.remove': 'Gỡ',
  'account.merge.phase.apply-profile': 'Áp dụng quy tắc quỹ',
  'account.merge.profile.replace-rules.title': 'Thay thế các quy tắc nhập tay?',
  'account.merge.profile.replace-rules.body':
    'Hồ sơ của {firm} xác định quy tắc của mọi giai đoạn. Các quy tắc bạn nhập trên trang này sẽ bị thay thế.',
  'account.merge.profile.replace-rules.confirm': 'Thay thế quy tắc',
  'guide.legacy-setup.list.title': 'Mọi tài khoản chưa có thử thách đều ở đây',
  'guide.legacy-setup.list.description':
    'Quyết định cho từng tài khoản. “Giữ nguyên” giữ đúng như hiện tại; bạn luôn có thể thiết lập sau từ cài đặt bảng điều khiển.',
  'guide.legacy-setup.assign.title': 'Gộp các giai đoạn của cùng một thử thách',
  'guide.legacy-setup.assign.description':
    'Các tài khoản từng là giai đoạn của cùng một thử thách vào chung một nhóm (chúng tôi gợi ý nhóm theo tên trùng khớp). Tài khoản đứng riêng trở thành thử thách một giai đoạn.',
  'guide.legacy-setup.continue.title': 'Một thiết lập ngắn cho mỗi thử thách',
  'guide.legacy-setup.continue.description':
    'Tiếp tục mở thiết lập thử thách cho từng nhóm lần lượt. Không có gì thay đổi cho đến khi bạn xác nhận từng nhóm.',
  'guide.merge-wizard.target.title': 'Một tài khoản giữ lịch sử',
  'guide.merge-wizard.target.description':
    'Tài khoản đích tồn tại với mọi giai đoạn. Các tài khoản còn lại được lưu trữ, không bị xóa, và giao dịch của chúng chuyển sang tài khoản đích.',
  'guide.merge-wizard.identity.title': 'Chọn quy tắc của quỹ',
  'guide.merge-wizard.identity.description':
    'Chọn quỹ và gói của bạn để điền các giai đoạn và quy tắc. Không thấy quỹ của bạn? Chọn Khác / quỹ tùy chỉnh và đặt quy tắc ở trang tiếp theo.',
  'guide.merge-wizard.identity.free-title': 'Đặt tên thử thách',
  'guide.merge-wizard.identity.free-description':
    'Đặt tên cho nó, và tên quỹ nếu muốn. Quy tắc đã lưu từ thử thách trước sẽ điền các giai đoạn và quy tắc; nếu không, bạn đặt chúng ở trang tiếp theo.',
  'guide.merge-wizard.phases.title': 'Kiểm tra từng giai đoạn',
  'guide.merge-wizard.phases.description':
    'Đặt loại chặng, đánh dấu giai đoạn đã hoàn thành là Đạt và giai đoạn hiện tại là Đang hoạt động, rồi xác nhận ngày.',
  'guide.merge-wizard.review.title':
    'Không có gì xảy ra cho đến khi bạn xác nhận',
  'guide.merge-wizard.review.description':
    'Sau khi chuyển đổi, trang tài khoản liệt kê những gì đã thiết lập để bạn kiểm tra, và bạn có thể hoàn tác tại đó.',
  'account.merge.challenge.accounts': 'Tài khoản',
  'account.merge.challenge.order-hint': 'Giai đoạn cũ nhất trước',
  'account.merge.challenge.single-hint':
    'Tài khoản này trở thành một thử thách riêng',
  'account.merge.phase.broker-accounts.one': '{count} tài khoản broker',
  'account.merge.phase.broker-accounts.few': '{count} tài khoản broker',
  'account.merge.phase.broker-accounts.many': '{count} tài khoản broker',
  'account.merge.phase.broker-accounts.other': '{count} tài khoản broker',
  'account.merge.review.phase-count.one': 'giai đoạn',
  'account.merge.review.phase-count.few': 'giai đoạn',
  'account.merge.review.phase-count.many': 'giai đoạn',
  'account.merge.review.phase-count.other': 'giai đoạn',
  'account.merge.phase.pending': 'Đang chờ',
  'account.merge.phase.starts-after': 'Bắt đầu sau khi vượt qua {phase}',
  'account.merge.phase.pending-rules': 'Quy tắc: {rules}',
  'account.merge.review.archived': 'đã lưu trữ',
  'account.merge.review.starts-after': 'Sau {phase}',
  'account.merge.review.since': 'Từ {date}',
  'account.merge.sequence': 'Thử thách {index} / {total}',
  'account.merge.warning.balance-differs': 'Số dư ban đầu khác với quy tắc quỹ',
  'account.merge.error.profile-phase-mismatch':
    'Nhiều tài khoản hơn số giai đoạn trong quy tắc quỹ',
  'account.merge.error.profile-currency-mismatch':
    'Quy tắc quỹ dùng đơn vị tiền tệ khác với các tài khoản này.',
  'account.merge.error.source-changed':
    'Một tài khoản đã thay đổi. Hãy xem lại việc gộp.',
  'account.merge.error.multiple-active-phases':
    'Chỉ tài khoản cuối cùng có thể vẫn đang hoạt động.',
  'account.merge.error.phases-after-failed-source':
    'Tài khoản thất bại kết thúc thử thách, nên phải được chọn sau cùng.',
  'account.merge.error.copy-trading-overlap':
    'Các giai đoạn copy trading bị chồng lấn. Hãy đóng một giai đoạn trước.',
  'onboarding.legacy-challenge.legend':
    'Chọn cách xử lý từng tài khoản cũ. Bạn có tài khoản riêng cho mỗi giai đoạn, như Giai đoạn 1 và Được cấp vốn? Đặt chúng vào cùng một thử thách để thành một tài khoản có các giai đoạn.',
  'onboarding.legacy-challenge.assign.leave': 'Giữ là tài khoản thường',
  'onboarding.legacy-challenge.assign.own': 'Chuyển thành thử thách',
  'onboarding.legacy-challenge.assign.group': 'Thêm vào thử thách {letter}',
  'onboarding.legacy-challenge.assign.new-group': 'Gộp vào thử thách mới…',
  'onboarding.legacy-challenge.action.continue': 'Tiếp tục',
  'onboarding.legacy-challenge.action.continue-count': 'Thiết lập {count}',
  'guide.action-step.dismiss': 'Để sau',
  'guide.legacy-challenge.title':
    'Thiết lập tài khoản có từ trước bản cập nhật này',
  'guide.legacy-challenge.description':
    'Chuyển các tài khoản đánh giá hoặc được cấp vốn cũ thành thử thách. Quá trình thiết lập hướng dẫn qua các giai đoạn và ngày, và cuối cùng hiển thị những gì đã thiết lập để bạn kiểm tra.',
  'guide.legacy-challenge.action': 'Thiết lập tài khoản',
  'account-dashboard.challenges.empty.title': 'Chưa có thử thách nào',
  'account-dashboard.challenges.empty.message':
    'Theo dõi thử thách prop firm như một tài khoản với các giai đoạn, quy tắc và thanh toán.',
  'account-dashboard.challenges.empty.create': 'Thử thách mới',
  'account-dashboard.challenges.empty.setup': 'Thiết lập tài khoản hiện có',
  'onboarding.legacy-challenge.title': 'Prop challenge',
  'onboarding.legacy-challenge.action.skip': 'Bỏ qua',
  'onboarding.legacy-challenge.accounts.show-archived':
    'Hiện tài khoản đã lưu trữ',
  'onboarding.legacy-challenge.accounts.empty':
    'Không có tài khoản cần thiết lập',
  'onboarding.legacy-challenge.loading': 'Đang tải...',
  'onboarding.legacy-challenge.suggested': 'Gợi ý',
  'onboarding.legacy-challenge.row.aria': 'Hành động cho {account}',
  'onboarding.legacy-challenge.status.combined': 'Đã gộp',
  'onboarding.legacy-challenge.status.converted': 'Đã chuyển đổi',
  'onboarding.legacy-challenge.entry.name': 'Prop challenge',
  'onboarding.legacy-challenge.entry.desc':
    'Gộp hoặc chuyển đổi tài khoản hiện có thành challenge.',
  'onboarding.legacy-challenge.entry.action': 'Thiết lập',

  'dashboard.conversion.requires-conversion':
    'Biểu đồ P&L đa tiền tệ yêu cầu chuyển đổi tỷ giá hối đoái.',

  'home.widget.streak.kind.trade-outcome': 'Kết quả giao dịch',
  'home.widget.streak.kind.trade-review': 'Đánh giá giao dịch',
  'home.widget.streak.kind.drc-review': 'Đánh giá DRC',
  'home.widget.streak.kind.weekly-review': 'Đánh giá tuần',
  'home.widget.streak.kind.monthly-review': 'Đánh giá tháng',
  'home.widget.streak.configure': 'Chọn loại chuỗi',
  'home.widget.streak.configure-aria': 'Cấu hình chuỗi {kind}',
  'home.widget.streak.no-review-streak':
    'không có chuỗi đánh giá đang hoạt động',
  'home.widget.streak.start-reviewing': 'bắt đầu đánh giá để xây dựng chuỗi',
  'home.widget.streak.keep-reviewing': 'tiếp tục đánh giá để duy trì',
  'home.widget.streak.reviewed-trades-in-a-row.one':
    'giao dịch đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-trades-in-a-row.few':
    'giao dịch đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-trades-in-a-row.many':
    'giao dịch đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-trades-in-a-row.other':
    'giao dịch đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-days-in-a-row.one': 'ngày đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-days-in-a-row.few': 'ngày đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-days-in-a-row.many':
    'ngày đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-days-in-a-row.other':
    'ngày đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-weeks-in-a-row.one':
    'tuần đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-weeks-in-a-row.few':
    'tuần đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-weeks-in-a-row.many':
    'tuần đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-weeks-in-a-row.other':
    'tuần đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-months-in-a-row.one':
    'tháng đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-months-in-a-row.few':
    'tháng đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-months-in-a-row.many':
    'tháng đã đánh giá liên tiếp',
  'home.widget.streak.reviewed-months-in-a-row.other':
    'tháng đã đánh giá liên tiếp',
  'home.widget.streak.missed-trades.one':
    'bỏ lỡ {count} giao dịch kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-trades.few':
    'bỏ lỡ {count} giao dịch kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-trades.many':
    'bỏ lỡ {count} giao dịch kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-trades.other':
    'bỏ lỡ {count} giao dịch kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-days.one':
    'bỏ lỡ {count} ngày kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-days.few':
    'bỏ lỡ {count} ngày kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-days.many':
    'bỏ lỡ {count} ngày kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-days.other':
    'bỏ lỡ {count} ngày kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-weeks.one':
    'bỏ lỡ {count} tuần kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-weeks.few':
    'bỏ lỡ {count} tuần kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-weeks.many':
    'bỏ lỡ {count} tuần kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-weeks.other':
    'bỏ lỡ {count} tuần kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-months.one':
    'bỏ lỡ {count} tháng kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-months.few':
    'bỏ lỡ {count} tháng kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-months.many':
    'bỏ lỡ {count} tháng kể từ lần đánh giá gần nhất',
  'home.widget.streak.missed-months.other':
    'bỏ lỡ {count} tháng kể từ lần đánh giá gần nhất',
  'trade-sync.quick.started': 'Đang đồng bộ các nguồn giao dịch đã bật…',
  'trade-sync.quick.running': 'Đang đồng bộ…',
  'trade-sync.quick.offline':
    'Đồng bộ giao dịch cần kết nối Internet. Hãy thử lại khi bạn trực tuyến.',
  'trade-sync.quick.no-sources':
    'Không tìm thấy nguồn đồng bộ giao dịch nào được bật. Hãy cấu hình Trade Sync trong Cài đặt.',
  'trade-sync.quick.complete':
    'Đồng bộ hoàn tất: đã đồng bộ {sources} nguồn và nhập hoặc cập nhật {imported} giao dịch.',
  'trade-sync.quick.partial':
    'Đồng bộ hoàn tất nhưng có sự cố: {completed}/{total} nguồn hoàn tất và {imported} giao dịch được nhập hoặc cập nhật.',
  'trade-sync.quick.failed':
    'Không thể hoàn tất đồng bộ cho {sources} nguồn. Hãy kiểm tra cài đặt Trade Sync và thử lại.',
  'navigation.items.nav-sync-trades': 'Đồng bộ giao dịch',
  'command.sync-trades-now': 'Đồng bộ giao dịch',
  'home.quick-links.sync-trades': 'Đồng bộ giao dịch',
  'trade-sync.quick.not-ready':
    'Hiện không có nguồn đồng bộ giao dịch nào sẵn sàng. Hãy chờ các lượt đồng bộ đang chạy hoặc kiểm tra cài đặt Trade Sync.',
  'trade-sync.quick.mapping-required':
    'Đã nhập hoặc cập nhật {imported} giao dịch. Hoàn tất ánh xạ tài khoản cho {providers} trong Cài đặt → Trade Sync rồi thử lại.',
  'trade-handoff.action.view-trades-count.one': 'Xem {count} giao dịch',
  'trade-handoff.action.view-trades-count.few': 'Xem {count} giao dịch',
  'trade-handoff.action.view-trades-count.many': 'Xem {count} giao dịch',
  'trade-handoff.action.view-trades-count.other': 'Xem {count} giao dịch',
  'trade-handoff.action.review-now': 'Xem lại ngay',
  'trade-handoff.action.open-period': 'Mở bản đánh giá {period}',
  'trade-handoff.review.creation-disabled':
    'Bản đánh giá này không tồn tại và tính năng tự động tạo bản đánh giá đang bị tắt.',
  'trade-handoff.review.open-failed': 'Không thể mở bản đánh giá đó.',
  'trade-handoff.trades.open-failed': 'Không thể mở nhật ký giao dịch.',
  'trade-handoff.scope.label':
    'Đang hiển thị {trades} từ thao tác gần nhất cho {accounts}',
  'trade-handoff.scope.exit': 'Thoát chế độ xem thao tác',
  'trade-handoff.trade-count.one': '{count} giao dịch',
  'trade-handoff.trade-count.few': '{count} giao dịch',
  'trade-handoff.trade-count.many': '{count} giao dịch',
  'trade-handoff.trade-count.other': '{count} giao dịch',
  'trade-handoff.title.sync': 'Hoàn tất đồng bộ',
  'trade-handoff.summary.import-complete': 'Đã nhập {trades}',
  'trade-handoff.summary.update-complete': 'Đã cập nhật {trades}',
  'trade-handoff.summary.update-partial':
    'Đã cập nhật {trades} nhưng có vấn đề',
  'trade-handoff.summary.mixed-complete':
    'Đã nhập {imported} · Đã cập nhật {updated}',
  'trade-handoff.summary.mixed-partial':
    'Đã nhập {imported} · Đã cập nhật {updated}, nhưng có vấn đề',
  'trade-handoff.summary.import-partial': 'Đã nhập {trades} nhưng có vấn đề',
  'trade-handoff.summary.import-provider-partial':
    'Đã nhập {trades} · đồng bộ hoàn tất một phần',
  'trade-handoff.summary.update-provider-partial':
    'Đã cập nhật {trades} · đồng bộ hoàn tất một phần',
  'trade-handoff.summary.mixed-provider-partial':
    'Đã nhập {imported} · Đã cập nhật {updated} · đồng bộ hoàn tất một phần',
  'trade-handoff.periods.choose': 'Chọn kỳ đánh giá khác',
  'trade-handoff.periods.recommended': 'Đề xuất',
  'trade-handoff.action.dismiss': 'Ẩn kết quả giao dịch gần đây',
  'sample.action.try': 'Dùng thử nhật ký mẫu',
  'sample.action.reset': 'Đặt lại bản mẫu',
  'sample.popout.title': 'Nhật ký mẫu',
  'sample.popout.action.exit': 'Thoát',
  'sample.popout.description': 'Các thay đổi ở đây chỉ dùng để thực hành.',
  'sample.popout.closed': 'Nhật ký thực hành đã được lưu và đóng.',
  'sample.popout.recovery': 'Nhật ký thực hành cần được khôi phục.',
  'sample.notice.sync-blocked':
    'Bạn đang chỉnh sửa dữ liệu mẫu hư cấu. Đồng bộ máy chủ đã tạm dừng.',
  'sample.notice.folder-locked':
    'Không thể thay đổi thư mục nhật ký khi nhật ký mẫu đang hoạt động.',
  'sample.empty.description':
    'Khám phá một nhật ký hư cấu đã có sẵn dữ liệu mà không thay đổi tệp hoặc cài đặt nhật ký của bạn.',
  'sample.progress.creating': 'Đang tạo nhật ký mẫu: {completed}/{total} mục',
  'sample.progress.removing': 'Đang xóa nhật ký mẫu: {completed}/{total} mục',
  'sample.progress.verifying':
    'Đang kiểm tra nhật ký mẫu: {completed} trên {total} mục',
  'sample.exit.title': 'Thoát nhật ký mẫu?',
  'sample.exit.remove-warning':
    'Việc xóa sẽ loại bỏ các chỉnh sửa trong những tệp đã được xác minh thuộc mẫu. Các tệp không thể chứng minh quyền sở hữu mẫu sẽ được giữ lại.',
  'sample.exit.remove': 'Thoát và xóa',
  'sample.reset.title': 'Đặt lại nhật ký mẫu?',
  'sample.reset.message':
    'Thao tác này khôi phục mọi tệp mẫu và cài đặt chỉ dành cho bản mẫu về gói hư cấu ban đầu.',
  'sample.reset.warning': 'Các chỉnh sửa của bạn trong nhật ký mẫu sẽ bị xóa.',
  'sample.collision.title': 'Thư mục mẫu đã tồn tại',
  'sample.collision.message':
    'Journalit sẽ không ghi đè thư mục hiện có. Thay vào đó, tạo nhật ký mẫu tại “{path}”?',
  'sample.collision.confirm': 'Dùng thư mục khả dụng',
  'sample.notice.ready': 'Nhật ký mẫu đã sẵn sàng.',
  'sample.notice.reset': 'Đã khôi phục nhật ký mẫu.',
  'sample.notice.reset-preserved':
    'Đã khôi phục nhật ký mẫu. Đã giữ lại {count} tệp không thể xác minh quyền sở hữu.',
  'sample.notice.removed': 'Đã xóa nhật ký mẫu.',
  'sample.notice.removed-preserved':
    'Đã xóa nhật ký mẫu. Đã giữ lại {count} tệp không thể xác minh quyền sở hữu.',
  'sample.notice.error': 'Thao tác nhật ký mẫu thất bại.',
  'command.open-sample-journal': 'Mở nhật ký mẫu',
  'command.exit-sample-journal': 'Thoát nhật ký mẫu',
  'command.reset-sample-journal': 'Đặt lại nhật ký mẫu',
  'sample.notice.busy': 'Một thao tác khác với nhật ký mẫu đang diễn ra.',
  'account.prop-challenge.field.help-label': 'Trợ giúp: {field}',
  'account.prop-challenge.payout-rules.help.cycle':
    'Đo thời gian chờ theo ngày mở lệnh, ngày đạt lợi nhuận ròng tối thiểu hoặc ngày lịch đã trôi qua. Không có chu kỳ chỉ tắt yêu cầu về số ngày này.',
  'account.prop-challenge.payout-rules.help.days':
    'Số ngày cần theo chu kỳ đã chọn: ngày mở lệnh, ngày đủ lợi nhuận thực hiện ròng hoặc khoảng 24 giờ trọn vẹn.',
  'account.prop-challenge.payout-rules.help.daily-profit':
    'Lợi nhuận thực hiện ròng tối thiểu mỗi ngày sau chi phí. Các lệnh được cộng theo giờ kết thúc ngày giao dịch. Ngưỡng phải lớn hơn không.',
  'account.prop-challenge.payout-rules.help.qualifying-days':
    'Thêm yêu cầu ngày đạt lợi nhuận vào chu kỳ chờ. Cả hai yêu cầu phải đạt trong chu kỳ chi trả hiện tại.',
  'account.prop-challenge.payout-rules.help.profitable-days':
    'Số ngày khác nhau có lợi nhuận thực hiện ròng đạt mức tối thiểu hằng ngày trong chu kỳ hiện tại.',
  'account.prop-challenge.payout-rules.help.anchor':
    'Thời gian chờ theo lịch bắt đầu từ đầu chu kỳ hoặc lần mở lệnh đầu tiên. Khi bật đặt lại, khoản rút đã ghi nhận bắt đầu chu kỳ tiếp theo.',
  'account.prop-challenge.payout-rules.help.elapsed-hours':
    'Số giờ từ lần mở lệnh đầu tiên trong chu kỳ hiện tại. Chưa có lệnh thì đồng hồ chưa bắt đầu. Để trống để tắt yêu cầu.',
  'account.prop-challenge.payout-rules.help.request-window':
    'Cho phép yêu cầu mọi ngày hoặc chỉ các thứ đã chọn theo múi giờ cấu hình. Các điều kiện khác vẫn áp dụng.',
  'account.prop-challenge.payout-rules.help.time-zone':
    'Múi giờ xác định các thứ được phép yêu cầu, ví dụ America/New_York. Không đổi giờ kết thúc ngày giao dịch.',
  'account.prop-challenge.payout-rules.help.request-days':
    'Các thứ được phép trong múi giờ đã chọn. Phải chọn ít nhất một ngày.',
  'account.prop-challenge.payout-rules.help.minimum-balance':
    'Số dư cần có trước khi chi trả; không phải mức sàn tính lợi nhuận có thể rút. Để trống để tắt điều kiện.',
  'account.prop-challenge.payout-rules.help.cycle-profit':
    'Lợi nhuận giao dịch thực hiện ròng cần có trong chu kỳ hiện tại. Tiền nạp và điều chỉnh số dư không được tính. Để trống để tắt.',
  'account.prop-challenge.payout-rules.help.profit-schedule':
    'Lợi nhuận tối thiểu, cách nhau bằng dấu phẩy, cho lần chi trả 1, 2 và tiếp theo. Thay thế mức tối thiểu cố định của chu kỳ.',
  'account.prop-challenge.payout-rules.help.repeat-final':
    'Dùng lại giá trị cuối cho các lần chi trả vượt quá danh sách.',
  'account.prop-challenge.payout-rules.help.positive-cycle':
    'Sau lần chi trả đã ghi nhận đầu tiên, yêu cầu lợi nhuận giao dịch thực hiện ròng của chu kỳ lớn hơn không.',
  'account.prop-challenge.payout-rules.help.consistency':
    'Lợi nhuận ngày tốt nhất chia cho lợi nhuận thực hiện ròng của chu kỳ. Ngày lỗ giảm tổng lợi nhuận và có thể tăng tỷ lệ này. Để trống để tắt giới hạn.',
  'account.prop-challenge.payout-rules.help.consistency-schedule':
    'Giới hạn tỷ lệ ngày tốt nhất, cách nhau bằng dấu phẩy, theo lần chi trả. Thay thế giới hạn nhất quán cố định.',
  'account.prop-challenge.payout-rules.help.availability':
    'Tính lợi nhuận có thể yêu cầu trên số dư ban đầu của giai đoạn hoặc mức sàn đã chọn. Các tỷ lệ và giới hạn khác vẫn áp dụng.',
  'account.prop-challenge.payout-rules.help.balance-floor':
    'Số dư không tính vào lợi nhuận có thể rút. Tỷ lệ rút chỉ áp dụng cho phần vượt mức này; không đổi quy tắc drawdown.',
  'account.prop-challenge.payout-rules.help.balance-floor-first-payouts':
    'Số lần rút tiền áp dụng mức sàn số dư. Các lần rút sau chỉ bị giới hạn bởi mức sàn drawdown. Để trống để áp dụng mức sàn cho mọi lần rút.',
  'account.prop-challenge.payout-rules.help.below-floor-allowance':
    'Khi số dư chạm mức sàn, một yêu cầu có thể đưa số dư xuống dưới sàn tối đa khoản này. Để trống nếu không cho phép.',
  'account.prop-challenge.payout-rules.help.request-percent':
    'Tỷ lệ có thể yêu cầu của số dư vượt mức sàn đã chọn. Giới hạn yêu cầu và lợi nhuận mới có thể giảm thêm.',
  'account.prop-challenge.payout-rules.help.minimum-request':
    'Yêu cầu chi trả nhỏ nhất được phép. Số tiền có thể rút đã tính cũng phải đạt mức này.',
  'account.prop-challenge.payout-rules.help.maximum':
    'Chọn trần cố định, chỉ lần đầu, theo số lần chi trả hoặc tỷ lệ lợi nhuận chu kỳ. Không có tối đa chỉ bỏ trần này.',
  'account.prop-challenge.payout-rules.help.maximum-amount':
    'Yêu cầu gộp tối đa trước chia lợi nhuận. Lợi nhuận có thể rút và các giới hạn khác có thể giảm số tiền.',
  'account.prop-challenge.payout-rules.help.maximum-first-payouts':
    'Số lần rút bị giới hạn bởi mức tối đa này. Các lần rút sau không bị giới hạn bởi cài đặt này. Để trống để giới hạn mọi lần rút.',
  'account.prop-challenge.payout-rules.help.first-maximum':
    'Trần gộp chỉ cho lần chi trả đầu của giai đoạn. Sau đó trần này hết hiệu lực; giới hạn khác vẫn áp dụng.',
  'account.prop-challenge.payout-rules.help.maximum-schedule':
    'Trần yêu cầu gộp, cách nhau bằng dấu phẩy, theo lần chi trả. Nếu không lặp giá trị cuối, các lần chưa liệt kê có trần bằng không.',
  'account.prop-challenge.payout-rules.help.maximum-percent':
    'Giới hạn yêu cầu gộp ở tỷ lệ này của lợi nhuận giao dịch thực hiện ròng trong chu kỳ. Khác với tỷ lệ rút trên số dư.',
  'account.prop-challenge.payout-rules.help.lifetime-days':
    'Tổng ngày đạt điều kiện trong cả giai đoạn được cấp vốn để kích hoạt mức có thể rút và trần mới. Đặt lại chu kỳ không xóa số ngày này.',
  'account.prop-challenge.payout-rules.help.split-model':
    'Dùng tỷ lệ cố định hoặc đổi theo chi trả gộp tích lũy hay lợi nhuận toàn tài khoản. Tỷ lệ chia quyết định tiền nhận, không phải trần yêu cầu.',
  'account.prop-challenge.payout-rules.help.trader-share':
    'Tỷ lệ yêu cầu gộp được trả cho trader ở mức này. Phần còn lại thuộc công ty.',
  'account.prop-challenge.payout-rules.help.cumulative-threshold':
    'Tổng chi trả gộp đã ghi nhận trong giai đoạn khi tỷ lệ tiếp theo bắt đầu. Yêu cầu vượt ngưỡng dùng hai tỷ lệ cho từng phần tương ứng.',
  'account.prop-challenge.payout-rules.help.maximum-payouts':
    'Số lần chi trả đã ghi nhận được phép trong giai đoạn. Khi đạt mức này, lần tiếp theo bị chặn. Để trống để bỏ giới hạn.',
  'account.prop-challenge.payout-rules.help.maximum-outcome':
    'Khi đạt lần chi trả cuối: tiếp tục, kết thúc tài khoản, chuyển giai đoạn hoặc đủ điều kiện xét tài khoản live. Đủ điều kiện không có nghĩa là tự động được duyệt.',
  'account.prop-challenge.payout-rules.help.aftermath':
    'Xử lý số dư và drawdown sau khoản chi trả đã ghi nhận: trừ yêu cầu, trừ và khóa sàn, hoặc đặt lại số dư ban đầu và drawdown.',
  'account.prop-challenge.payout-rules.help.drawdown-floor':
    'Sàn drawdown khóa sau chi trả khi chọn cách xử lý này. Số dư còn lại phải ở trên sàn đó.',
  'account.prop-challenge.payout-rules.help.first-exempt':
    'Ở lần chi trả đầu trong giai đoạn, lợi nhuận tối thiểu của chu kỳ được coi là không: lợi nhuận thực hiện ròng của chu kỳ không được âm. Các điều kiện khác vẫn áp dụng.',
  'account.prop-challenge.payout-rules.help.reset-cycle':
    'Đặt lại ngày, lợi nhuận hằng ngày, lợi nhuận chu kỳ và nhất quán sau chi trả đã ghi nhận. Giữ tổng ngày đạt điều kiện của giai đoạn; xem trước không đặt lại tiến độ.',
  
  
  'actions.value.cleared': 'đã xóa',
  'actions.trade.set.account_id': 'Tài khoản: {value}',
  'actions.trade.set.setup_id': 'Setup: {value}',
  'actions.trade.set.setup_ids': 'Setup: {value}',
  'actions.trade.review-answer.set':
    'Câu trả lời đánh giá giao dịch: {question}',
  'actions.trade.review-answer.clear':
    'Xóa câu trả lời đánh giá giao dịch: {question}',
  'actions.trade.set.stop_loss': 'Cắt lỗ: {value}',
  'actions.trade.thesis.set': 'Cập nhật luận điểm',
  'actions.trade.thesis.clear': 'Xóa luận điểm',
  'actions.trade.reviewed.mark': 'Đánh dấu đã xem lại',
  'actions.trade.reviewed.unmark': 'Đánh dấu chưa xem lại',
  'actions.trade.notes.set': 'Thay thế ghi chú',
  'actions.trade.rating.set': 'Đánh giá: {value}/5',
  'actions.trade.rating.clear': 'Xóa đánh giá',
  'actions.trade.stop-losses': 'Cắt lỗ: {value}',
  'actions.trade.stop-losses.clear': 'Xóa các mức cắt lỗ',
  'actions.trade.take-profits': 'Chốt lời: {value}',
  'actions.trade.take-profits.clear': 'Xóa các mức chốt lời',
  'actions.trade.set.take_profit': 'Chốt lời: {value}',
  'actions.trade.set.risk_amount': 'Mức rủi ro: {value}',
  'actions.trade.add-tags': 'Thêm thẻ: {labels}',
  'actions.trade.remove-tags': 'Bỏ thẻ: {labels}',
  'actions.trade.add-mistakes': 'Thêm lỗi: {labels}',
  'actions.trade.remove-mistakes': 'Bỏ lỗi: {labels}',
  'actions.review.summary': 'Thay phần tóm tắt',
  'actions.review.target.day': 'Đánh giá ngày {date}',
  'actions.review.target.week': 'Đánh giá tuần {date}',
  'actions.review.target.month': 'Đánh giá tháng {date}',
  'actions.review.target.quarter': 'Đánh giá quý {date}',
  'actions.review.target.year': 'Đánh giá năm {date}',
  'agent-requests.deny': 'Từ chối',
  'agent-requests.approve': 'Chấp thuận',
  'actions.options.catalog.tags': 'Thẻ',
  'actions.options.catalog.mistakes': 'Lỗi',
  'actions.options.catalog.account_types': 'Loại tài khoản',
  'actions.options.catalog.events': 'Sự kiện',
  'actions.options.create': 'Tạo: {labels}',
  'actions.options.set-color': 'Đặt màu cho {value}',
  'actions.options.clear-color': 'Xóa màu của {value}',
  'actions.options.update-style': 'Cập nhật kiểu của {value}',
  'actions.options.rename.one':
    'Đổi tên {source} thành {target} trong {count} ghi chú',
  'actions.options.rename.other':
    'Đổi tên {source} thành {target} trong {count} ghi chú',
  'actions.options.rename-account-type.one':
    'Đổi tên {source} thành {target} cho {count} tài khoản',
  'actions.options.rename-account-type.other':
    'Đổi tên {source} thành {target} cho {count} tài khoản',
  'actions.options.merge.one':
    'Gộp {source} vào {target} trong {count} ghi chú',
  'actions.options.merge.other':
    'Gộp {source} vào {target} trong {count} ghi chú',
  'actions.options.delete.one': 'Xóa {value} khỏi {count} ghi chú',
  'actions.options.delete.other': 'Xóa {value} khỏi {count} ghi chú',
  'actions.options.delete-entry': 'Xóa {value}',
  'actions.options.move': 'Chuyển {value} lên trước {before}',
  'actions.options.move-last': 'Chuyển {value} xuống cuối',
  'actions.configuration.target.settings': 'Cài đặt',
  'actions.configuration.target.dashboard_layouts': 'Bố cục bảng điều khiển',
  'actions.configuration.target.home_layouts': 'Bố cục trang chủ',
  'actions.configuration.target.review_templates': 'Mẫu đánh giá',
  'actions.configuration.target.session_workflows': 'Quy trình phiên',
  'actions.configuration.settings': 'Thay đổi {count} cài đặt',
  'actions.configuration.create': 'Tạo {name}',
  'actions.configuration.duplicate': 'Tạo {name} dưới dạng bản sao',
  'actions.configuration.replace': 'Thay thế {name}',
  'actions.configuration.rename': 'Đổi tên thành {name}',
  'actions.configuration.delete': 'Xóa {name}',
  'actions.configuration.delete-question.one':
    'Xóa “{name}” và {count} vị trí của nó {workflows}',
  'actions.configuration.delete-question.other':
    'Xóa “{name}” và {count} vị trí của nó {workflows}',
  'actions.configuration.delete-question-workflows.one':
    'trong {count} quy trình',
  'actions.configuration.delete-question-workflows.other':
    'trong {count} quy trình',
  'actions.configuration.delete-question-unused':
    'Xóa “{name}” (không dùng trong quy trình nào)',
  'actions.configuration.set-active': 'Đặt {name} làm bố cục đang dùng',
  'actions.configuration.set-goal': 'Đặt {goal}',
  'actions.configuration.set-default': 'Thay đổi mẫu {type} mặc định',
  'actions.configuration.reset-default': 'Mặc định dùng mẫu {type} có sẵn',
  'actions.setup.target': 'Setup {name}',
  'actions.setup.update': 'Cập nhật: {fields}',
  'actions.setup.field.status': 'trạng thái',
  'actions.setup.field.direction': 'hướng',
  'actions.setup.field.color': 'màu',
  'actions.setup.field.tags': 'thẻ',
  'actions.setup.field.preferred_sessions': 'phiên ưu tiên',
  'actions.setup.field.preferred_timeframes': 'khung thời gian ưu tiên',
  'actions.setup.field.preferred_tickers': 'mã ưu tiên',
  'actions.setup.field.playbook': 'playbook',
  'actions.setup.field.rules': 'quy tắc',
  'actions.setup.field.linked_notes': 'ghi chú liên kết',
  'actions.mistake.target': 'Lỗi {name}',
  'actions.mistake.update': 'Cập nhật: {fields}',
  'actions.mistake.field.status': 'trạng thái',
  'actions.mistake.field.color': 'màu',
  'actions.mistake.field.tags': 'thẻ',
  'actions.mistake.field.plan_items': 'kế hoạch khắc phục',
  'actions.mistake.field.notes': 'ghi chú',
  'actions.mistake.field.linked_notes': 'ghi chú liên kết',
  'actions.trade.set.direction': 'Hướng: {value}',
  'actions.trade.set.direct_pnl': 'P&L trực tiếp: {value}',
  'actions.trade.set.commission': 'Hoa hồng: {value}',
  'actions.trade.set.fees': 'Phí: {value}',
  'actions.trade.set.swap': 'Swap: {value}',
  'actions.trade.executions': 'Thay thế khớp lệnh: {entries}, {exits}',
  'actions.trade.set.missed_reason': 'Lý do bỏ lỡ: {value}',
  'actions.trade.set.exit_reason': 'Lý do thoát lệnh: {value}',
  'actions.trade.set.instrument': 'Công cụ: {value}',
  'actions.trade.set.asset_type': 'Loại tài sản: {value}',
  'actions.trade.set.option': 'Quyền chọn: {value}',
  'actions.trade.set.entry_time': 'Thời gian vào: {value}',
  'actions.trade.set.exit_time': 'Thời gian ra: {value}',
  'actions.trade.set.commission_type': 'Loại hoa hồng: {value}',
  'actions.trade.set.rebate': 'Hoàn phí: {value}',
  'actions.trade.set.currency': 'Tiền tệ: {value}',
  'actions.trade.set.fx_rate': 'Tỷ giá: {value}',
  'actions.trade.set.forex_conversion_rate': 'Tỷ giá quy đổi forex: {value}',
  'actions.trade.set.exchange': 'Sàn giao dịch: {value}',
  'actions.trade.set.dollar_per_point': 'Đô la mỗi điểm: {value}',
  'actions.trade.set.tick_size': 'Kích thước tick: {value}',
  'actions.trade.set.tick_value': 'Giá trị tick: {value}',
  'actions.trade.set.lot_size': 'Kích thước lot: {value}',
  'actions.trade.set.pip_value': 'Giá trị pip: {value}',
  'actions.trade.set.pip_size': 'Kích thước pip: {value}',
  'actions.trade.set.contract_size': 'Kích thước hợp đồng: {value}',
  'actions.trade.set.leverage_ratio': 'Tỷ lệ đòn bẩy: {value}',
  'actions.trade.set.mae': 'MAE: {value}',
  'actions.trade.set.mfe': 'MFE: {value}',
  'actions.trade.set.mae_price': 'Giá MAE: {value}',
  'actions.trade.set.mfe_price': 'Giá MFE: {value}',
  'actions.trade.set.unrealized_price_snapshot': 'Giá chưa thực hiện: {value}',
  'actions.trade.remove-executions': 'Xóa khớp lệnh; giữ P&L trực tiếp',
  'actions.trade.ideal-exits': 'Điểm thoát lý tưởng: {value}',
  'actions.trade.ideal-exits.clear': 'Xóa các điểm thoát lý tưởng',
  'actions.trade.dividends': 'Cổ tức: {value}',
  'actions.trade.dividends.clear': 'Xóa cổ tức',
  'actions.trade.create.result-only':
    'Tạo {type}: {direction} {instrument}, kết quả {pnl}',
  'actions.trade.create':
    'Tạo {type}: {direction} {instrument}, {entries}, {exits}',
  'actions.trade.create.new-instrument':
    'Thêm {instrument} vào danh sách công cụ',
  'actions.trade.set-type': 'Đổi loại: {source} thành {target}',
  'actions.trade.delete': 'Chuyển ghi chú giao dịch vào thùng rác',
  'actions.trade.repair-property': 'Sửa thuộc tính: {name}',
  'actions.trade.custom-fields': 'Trường tùy chỉnh: {labels}',
  'actions.custom-field.create': 'Tạo trường {label} ({type})',
  'actions.custom-field.field.label': 'nhãn',
  'actions.custom-field.field.options': 'tùy chọn',
  'actions.custom-field.field.validation': 'kiểm tra hợp lệ',
  'actions.custom-field.field.placeholder': 'văn bản gợi ý',
  'actions.custom-field.field.helper_text': 'văn bản hướng dẫn',
  'actions.custom-field.field.allow_create_options':
    'tùy chọn mới từ giao dịch',
  'actions.custom-field.order-target': 'Trường tùy chỉnh',
  'actions.custom-field.reorder': 'Thứ tự mới: {labels}',
  'actions.dashboard-comparison.create': 'Lưu so sánh {comparison}',
  'actions.dashboard-comparison.field.name': 'tên',
  'actions.dashboard-comparison.field.a': 'bộ lọc A',
  'actions.dashboard-comparison.field.b': 'bộ lọc B',
  'actions.verified-share.revoke': 'Rút trang xác minh công khai với mọi người',
  'actions.dashboard-comparison.delete':
    'Xóa khỏi menu bộ lọc của bảng điều khiển',
  'actions.session-log-tag.create': 'Tạo thẻ {short} {label}',
  'actions.session-log-tag.field.label': 'tên',
  'actions.session-log-tag.field.short_label': 'nhãn ngắn',
  'actions.session-log-tag.field.color': 'màu',
  'actions.session-log-tag.field.requires_resolution': 'cần phân loại',
  'actions.session-log-tag.field.lesson': 'thẻ bài học',
  'actions.session-log-tag.delete-alert-rule':
    'Quy tắc cảnh báo nhật ký phiên đang đếm thẻ này',
  'actions.custom-field.delete.one':
    'Xóa trường; {count} giao dịch vẫn giữ giá trị',
  'actions.custom-field.delete.other':
    'Xóa trường; {count} giao dịch vẫn giữ giá trị',
  'actions.session-log-tag.delete.one':
    'Xóa thẻ khỏi trình soạn; {count} ngày nhật ký phiên vẫn giữ thẻ',
  'actions.session-log-tag.delete.other':
    'Xóa thẻ khỏi trình soạn; {count} ngày nhật ký phiên vẫn giữ thẻ',
  'actions.review.answers.one': 'Trả lời {count} câu hỏi',
  'actions.review.answers.other': 'Trả lời {count} câu hỏi',
  'actions.review.goals.one': 'Đặt {count} mục tiêu',
  'actions.review.goals.other': 'Đặt {count} mục tiêu',
  'actions.review.checklist.one': 'Đặt {count} mục danh sách kiểm tra',
  'actions.review.checklist.other': 'Đặt {count} mục danh sách kiểm tra',
  'actions.review.key-levels':
    'Đặt mức giá quan trọng: {support} hỗ trợ, {resistance} kháng cự',
  'actions.review.key-level-groups': 'Đặt mức giá quan trọng cho {groups}',
  'actions.review.grade.mental': 'Điểm tâm lý: {value}',
  'actions.review.grade.technical': 'Điểm kỹ thuật: {value}',
  'actions.review.reviewed': 'Đánh dấu đã xem lại',
  'actions.review.not-reviewed': 'Đánh dấu chưa xem lại',
  'actions.review.session-log.add.one': 'Thêm {count} mục nhật ký phiên',
  'actions.review.session-log.add.other': 'Thêm {count} mục nhật ký phiên',
  'actions.review.session-log.update':
    'Cập nhật một mục nhật ký phiên: {fields}',
  'actions.review.session-log.field.time': 'thời gian',
  'actions.review.session-log.field.tag_id': 'thẻ',
  'actions.review.session-log.field.text': 'nội dung',
  'actions.review.session-log.field.resolved': 'phân loại',
  'actions.review.session-log.delete': 'Xóa một mục nhật ký phiên',
  'actions.review.images.add.one': 'Thêm {count} hình ảnh',
  'actions.review.images.add.other': 'Thêm {count} hình ảnh',
  'actions.review.images.remove.one': 'Gỡ {count} hình ảnh',
  'actions.review.images.remove.other': 'Gỡ {count} hình ảnh',
  'actions.images.annotate.one':
    'Thay đổi thẻ hoặc ghi chú của {count} hình ảnh',
  'actions.images.annotate.other':
    'Thay đổi thẻ hoặc ghi chú của {count} hình ảnh',
  'actions.review.key-events.add.one': 'Thêm {count} sự kiện chính',
  'actions.review.key-events.add.other': 'Thêm {count} sự kiện chính',
  'actions.review.key-events.update': 'Cập nhật sự kiện chính {name}',
  'actions.review.key-events.delete': 'Xóa sự kiện chính {name}',
  'actions.review.day-trade-fields.set.one':
    'Đặt trường trong ngày và cập nhật {count} giao dịch',
  'actions.review.day-trade-fields.set.other':
    'Đặt trường trong ngày và cập nhật {count} giao dịch',
  'actions.session.unplanned.start': 'Bắt đầu phiên ngoài kế hoạch: {reason}',
  'actions.session.unplanned.stop': 'Dừng phiên ngoài kế hoạch',
  'actions.account.create':
    'Tạo tài khoản {type} bằng {currency} với số dư ban đầu {balance}',
  'actions.account.field.account_type': 'loại',
  'actions.account.field.currency': 'tiền tệ',
  'actions.account.field.created_date': 'ngày bắt đầu',
  'actions.account.field.initial_balance': 'số dư ban đầu',
  'actions.account.field.live_balance': 'số dư thực tế',
  'actions.account.field.drawdown': 'mức sụt giảm',
  'actions.account.field.profit_target': 'mục tiêu lợi nhuận',
  'actions.account.field.monthly_cost': 'chi phí hằng tháng',
  'actions.account.field.copy_trading': 'sao chép giao dịch',
  'actions.account.rename': 'Đổi tên thành {name}',
  'actions.account.rename-trades.one':
    'Cập nhật {count} giao dịch tham chiếu đến tài khoản',
  'actions.account.rename-trades.other':
    'Cập nhật {count} giao dịch tham chiếu đến tài khoản',
  'actions.account.delete': 'Xóa tài khoản',
  'actions.account.transaction.deposit':
    'Ghi nhận khoản nạp {amount} vào {date}',
  'actions.account.transaction.withdrawal':
    'Ghi nhận khoản rút {amount} vào {date}',
  'actions.account.transaction.delete-deposit':
    'Xóa khoản nạp {amount} ngày {date}',
  'actions.account.transaction.delete-withdrawal':
    'Xóa khoản rút {amount} ngày {date}',
  'actions.prop-challenge.advance': 'Hoàn thành {from} và bắt đầu {to}',
  'actions.prop-challenge.conclude':
    'Hoàn thành {phase} và kết thúc thử thách là đạt',
  'actions.prop-challenge.account-type': 'Chuyển tài khoản sang {type}',
  'actions.prop-challenge.fail': 'Đánh dấu {phase} và thử thách là thất bại',
  'actions.prop-challenge.reopen': 'Mở lại {phase}',
  'actions.prop-challenge.cost.purchase':
    'Ghi nhận phí mua {amount} vào {date}',
  'actions.prop-challenge.cost.reset':
    'Ghi nhận phí đặt lại {amount} vào {date}',
  'actions.prop-challenge.cost.activation':
    'Ghi nhận phí kích hoạt {amount} vào {date}',
  'actions.prop-challenge.cost.other': 'Ghi nhận chi phí {amount} vào {date}',
  'actions.prop-challenge.cost.delete': 'Xóa chi phí {amount} ngày {date}',
  'actions.prop-challenge.prior-payout.add':
    'Ghi nhận khoản chi trả trước đó {amount} ngày {date}',
  'actions.prop-challenge.prior-payout.delete':
    'Xóa khoản chi trả trước đó {amount} ngày {date}',
  'actions.prop-challenge.floor.set':
    'Đặt mức sàn drawdown thành {floor} (còn {remaining} trước khi vi phạm)',
  'actions.prop-challenge.floor.replaces':
    'Thay thế mức sàn {floor} đã đặt trước khi số dư thay đổi',
  'actions.prop-challenge.floor.remove':
    'Xóa mức sàn drawdown {floor}; mức sàn trở về {restored}',
  'actions.prop-challenge.floor.remove-fails':
    'Điều này làm giai đoạn thất bại: số dư đã chạm mức sàn trước đó vào {date}',
  'actions.prop-challenge.configure.create.one':
    'Thiết lập {name} với {count} giai đoạn',
  'actions.prop-challenge.configure.create.other':
    'Thiết lập {name} với {count} giai đoạn',
  'actions.prop-challenge.configure.update.one':
    'Cập nhật {name}: {count} giai đoạn và quy tắc',
  'actions.prop-challenge.configure.update.other':
    'Cập nhật {name}: {count} giai đoạn và quy tắc',
  'actions.prop-challenge.configure.remove-phase':
    'Xóa giai đoạn đang chờ {phase}',
  'agent-history.title': 'Thay đổi gần đây của tác nhân',
  'agent-history.empty':
    'Các thay đổi do tác nhân AI thực hiện trên thiết bị này sẽ hiện ở đây.',
  'agent-history.undo': 'Hoàn tác',
  'agent-history.undone': 'Đã hoàn tác',
  'agent-history.undone-notice': 'Đã hoàn tác thay đổi của tác nhân.',
  'agent-history.undo-failed':
    'Không thể hoàn tác một phần thay đổi này vì nó đã được chỉnh sửa sau đó.',
  'agent-history.undo-in-use':
    'Không thể hoàn tác một phần thay đổi này vì mục đó hiện đang được dùng trong nhật ký của bạn.',
  'agent-history.partly-applied': 'Chỉ một phần thay đổi này được áp dụng.',
  'agent-history.not-applied': 'Thay đổi này chưa được áp dụng.',
  'agent-action.title.trade.create': 'Tạo giao dịch',
  'agent-action.title.trade.update': 'Cập nhật giao dịch',
  'agent-action.title.trade.set_type': 'Đổi loại giao dịch',
  'agent-action.title.trade.delete': 'Xóa giao dịch',
  'agent-action.title.trade.repair_properties':
    'Sửa thuộc tính ghi chú giao dịch',
  'agent-action.title.review.create': 'Tạo bài đánh giá',
  'agent-action.title.review.update': 'Cập nhật bài đánh giá',
  'agent-action.title.review.add_session_log_entries': 'Thêm mục nhật ký phiên',
  'agent-action.title.review.update_session_log_entry':
    'Cập nhật mục nhật ký phiên',
  'agent-action.title.review.delete_session_log_entry': 'Xóa mục nhật ký phiên',
  'agent-action.title.trade.add_images': 'Thêm ảnh giao dịch',
  'agent-action.title.trade.remove_images': 'Gỡ ảnh giao dịch',
  'agent-action.title.review.add_images': 'Thêm ảnh đánh giá',
  'agent-action.title.review.set_image_annotations':
    'Đặt thẻ và ghi chú cho ảnh đánh giá',
  'agent-action.title.trade.set_image_annotations':
    'Đặt thẻ và ghi chú cho ảnh giao dịch',
  'agent-action.title.review.add_key_events': 'Thêm sự kiện chính',
  'agent-action.title.review.update_key_event': 'Cập nhật sự kiện chính',
  'agent-action.title.review.delete_key_event': 'Xóa sự kiện chính',
  'agent-action.title.review.set_day_trade_fields':
    'Đặt trường giao dịch trong ngày',
  'agent-action.title.session.start_unplanned': 'Bắt đầu phiên ngoài kế hoạch',
  'agent-action.title.session.stop_unplanned': 'Dừng phiên ngoài kế hoạch',
  'agent-action.title.review.remove_images': 'Gỡ ảnh đánh giá',
  'agent-action.title.tag.create': 'Tạo thẻ',
  'agent-action.title.tag.set_color': 'Đặt màu thẻ',
  'agent-action.title.tag.clear_color': 'Xóa màu thẻ',
  'agent-action.title.tag.rename': 'Đổi tên thẻ',
  'agent-action.title.tag.merge': 'Gộp thẻ',
  'agent-action.title.tag.delete': 'Xóa thẻ',
  'agent-action.title.mistake.create': 'Tạo lỗi',
  'agent-action.title.mistake.rename': 'Đổi tên lỗi',
  'agent-action.title.mistake.merge': 'Gộp lỗi',
  'agent-action.title.mistake.delete': 'Xóa lỗi',
  'agent-action.title.mistake.update': 'Cập nhật trang lỗi',
  'agent-action.title.account_type.create': 'Tạo loại tài khoản',
  'agent-action.title.account_type.rename': 'Đổi tên loại tài khoản',
  'agent-action.title.account_type.move': 'Di chuyển loại tài khoản',
  'agent-action.title.account_type.delete': 'Xóa loại tài khoản',
  'agent-action.title.event.create': 'Tạo sự kiện',
  'agent-action.title.event.update_style': 'Cập nhật kiểu sự kiện',
  'agent-action.title.event.rename': 'Đổi tên sự kiện',
  'agent-action.title.event.merge': 'Gộp sự kiện',
  'agent-action.title.event.delete': 'Xóa sự kiện',
  'agent-action.title.settings.set_analytics_calculation':
    'Đặt cách tính phân tích',
  'agent-action.title.settings.set_date_time_display':
    'Đặt cách hiển thị ngày giờ',
  'agent-action.title.settings.set_display_preferences':
    'Đặt tùy chọn hiển thị',
  'agent-action.title.settings.set_trading_day': 'Đặt ngày giao dịch',
  'agent-action.title.settings.set_risk_display': 'Đặt rủi ro và hiển thị',
  'agent-action.title.settings.set_break_even': 'Đặt ngưỡng hòa vốn',
  'agent-action.title.settings.set_trade_entry': 'Đặt tùy chọn nhập giao dịch',
  'agent-action.title.settings.set_review_automation':
    'Đặt tự động hóa đánh giá',
  'agent-action.title.settings.set_economic_calendar': 'Đặt nhập lịch kinh tế',
  'agent-action.title.settings.set_session_schedule':
    'Đặt lịch phiên giao dịch',
  'agent-action.title.dashboard_layout.create': 'Tạo bố cục bảng điều khiển',
  'agent-action.title.dashboard_layout.duplicate':
    'Nhân bản bố cục bảng điều khiển',
  'agent-action.title.dashboard_layout.update': 'Thay bố cục bảng điều khiển',
  'agent-action.title.dashboard_layout.rename':
    'Đổi tên bố cục bảng điều khiển',
  'agent-action.title.dashboard_layout.delete': 'Xóa bố cục bảng điều khiển',
  'agent-action.title.dashboard_layout.set_active':
    'Đặt bố cục bảng điều khiển đang dùng',
  'agent-action.title.home_layout.create': 'Tạo bố cục trang chủ',
  'agent-action.title.home_layout.duplicate': 'Nhân bản bố cục trang chủ',
  'agent-action.title.home_layout.update': 'Thay bố cục trang chủ',
  'agent-action.title.home_layout.rename': 'Đổi tên bố cục trang chủ',
  'agent-action.title.home_layout.delete': 'Xóa bố cục trang chủ',
  'agent-action.title.home_layout.set_active': 'Đặt bố cục trang chủ đang dùng',
  'agent-action.title.home_goal.set': 'Đặt mục tiêu trang chủ',
  'agent-action.title.review_template.create': 'Tạo mẫu đánh giá',
  'agent-action.title.review_template.duplicate': 'Nhân bản mẫu đánh giá',
  'agent-action.title.review_template.update': 'Thay mẫu đánh giá',
  'agent-action.title.review_template.delete': 'Xóa mẫu đánh giá',
  'agent-action.title.review_template.set_default': 'Đặt mẫu đánh giá mặc định',
  'agent-action.title.session_workflow.create': 'Tạo quy trình phiên',
  'agent-action.title.session_workflow.update': 'Thay quy trình phiên',
  'agent-action.title.session_workflow.delete': 'Xóa quy trình phiên',
  'agent-action.title.session_workflow.delete_question':
    'Xóa câu hỏi phiên khỏi thư viện',
  'agent-action.title.setup.create': 'Tạo setup',
  'agent-action.title.setup.update': 'Cập nhật setup',
  'agent-action.title.setup.rename': 'Đổi tên setup',
  'agent-action.title.setup.delete': 'Xóa setup',
  'agent-action.title.custom_field.create': 'Tạo trường tùy chỉnh',
  'agent-action.title.custom_field.update': 'Cập nhật trường tùy chỉnh',
  'agent-action.title.custom_field.delete': 'Xóa trường tùy chỉnh',
  'agent-action.title.custom_field.reorder': 'Sắp xếp lại trường tùy chỉnh',
  'agent-action.title.dashboard_comparison.create':
    'Lưu so sánh trên bảng điều khiển',
  'agent-action.title.dashboard_comparison.update':
    'Cập nhật so sánh trên bảng điều khiển',
  'agent-action.title.verified_share.revoke': 'Thu hồi liên kết đã xác minh',
  'agent-action.title.dashboard_comparison.delete':
    'Xóa so sánh trên bảng điều khiển',
  'agent-action.title.session_log_tag.create': 'Tạo thẻ nhật ký phiên',
  'agent-action.title.session_log_tag.update': 'Cập nhật thẻ nhật ký phiên',
  'agent-action.title.session_log_tag.delete': 'Xóa thẻ nhật ký phiên',
  'agent-action.title.account.create': 'Tạo tài khoản',
  'agent-action.title.account.update': 'Cập nhật tài khoản',
  'agent-action.title.account.rename': 'Đổi tên tài khoản',
  'agent-action.title.account.delete': 'Xóa tài khoản',
  'agent-action.title.account.add_transaction': 'Ghi nhận nạp hoặc rút tiền',
  'agent-action.title.account.delete_transaction':
    'Xóa khoản nạp hoặc rút tiền',
  'agent-action.title.prop_challenge.advance':
    'Chuyển sang giai đoạn thử thách tiếp theo',
  'agent-action.title.prop_challenge.fail': 'Đánh dấu thử thách thất bại',
  'agent-action.title.prop_challenge.reopen': 'Mở lại thử thách',
  'agent-action.title.prop_challenge.add_cost': 'Ghi nhận chi phí thử thách',
  'agent-action.title.prop_challenge.delete_cost': 'Xóa chi phí thử thách',
  'agent-action.title.prop_challenge.add_prior_payout':
    'Ghi nhận khoản chi trả trước đó',
  'agent-action.title.prop_challenge.delete_prior_payout':
    'Xóa khoản chi trả trước đó',
  'agent-action.title.prop_challenge.set_drawdown_floor':
    'Đặt mức sàn drawdown',
  'agent-action.title.prop_challenge.remove_drawdown_floor':
    'Xóa mức sàn drawdown',
  'agent-action.title.prop_challenge.configure': 'Thiết lập thử thách',
  'agent-history.undo-confirm.title': 'Hoàn tác thay đổi của tác nhân?',
  'agent-history.undo-confirm.message':
    'Journalit hoàn tác thay đổi này. Những gì đã chỉnh sửa sau đó được giữ nguyên.',
  'agent-approval.eyebrow': 'Yêu cầu từ tác tử AI',
  'agent-approval.position': '{index}/{total}',
  'agent-approval.previous': 'Yêu cầu trước',
  'agent-approval.next': 'Yêu cầu tiếp theo',
  'agent-approval.hide': 'Ẩn tạm thời',
  'agent-approval.details': 'Chi tiết',
  'agent-approval.hide-details': 'Ẩn chi tiết',
  'agent-approval.applying': 'Đã duyệt. Đang áp dụng…',
  'agent-approval.applied': 'Đã duyệt và áp dụng.',
  'agent-approval.partially-applied':
    'Đã duyệt, nhưng một số thay đổi không thực hiện được. Tác tử có thể xem là thay đổi nào.',
  'agent-approval.failed':
    'Đã duyệt, nhưng không thực hiện được các thay đổi. Tác tử có thể xem lý do.',
  'agent-approval.denied':
    'Đã từ chối. Tác tử sẽ không thực hiện các thay đổi này.',
  'agent-approval.expired': 'Yêu cầu đó đã hết hạn. Hãy bảo tác tử thử lại.',
  'agent-activity.title': 'Hoạt động của tác tử AI',
  'agent-activity.waiting': 'Đang chờ bạn',
  'command.open-agent-activity': 'Mở hoạt động của tác tử AI',
  'settings.mcp-access.title': 'MCP',
  'settings.mcp-access.description':
    'Cho phép các ứng dụng AI bạn kết nối với tài khoản Journalit, như Claude hoặc ChatGPT, đọc và cập nhật kho này qua MCP.',
  'settings.mcp-access.loading': 'Đang tải truy cập MCP…',
  'settings.mcp-access.unavailable':
    'Truy cập MCP hiện không khả dụng. Mở lại cài đặt để thử lại.',
  'settings.mcp-access.toggle.label': 'Bật truy cập MCP',
  'settings.mcp-access.toggle.description':
    'Cho phép các ứng dụng AI bạn phê duyệt trên journalit.co dùng kho này.',
  'settings.mcp-access.status.label': 'Trạng thái',
  'settings.mcp-access.status.off': 'Tắt',
  'settings.mcp-access.status.off-detail':
    'Không ứng dụng AI nào có thể dùng kho này. Bật để các ứng dụng như Claude và ChatGPT đọc và cập nhật kho; cách kết nối sẽ hiện ở đây.',
  'settings.mcp-access.status.connecting': 'Đang kết nối',
  'settings.mcp-access.status.connecting-detail':
    'Đang đăng ký kho này với tài khoản Journalit của bạn.',
  'settings.mcp-access.status.connected': 'Đã kết nối',
  'settings.mcp-access.status.connected-detail':
    'Các ứng dụng AI bạn đã phê duyệt có thể dùng kho này.',
  'settings.mcp-access.status.failed': 'Chưa kết nối',
  'settings.mcp-access.status.lost-detail':
    'Journalit không còn nhận ra kết nối của vault này nên các ứng dụng AI của bạn không thể dùng nó. Kết nối lại để cho phép chúng truy cập.',
  'settings.mcp-access.status.update-detail':
    'Các ứng dụng AI của bạn không thể dùng vault này với phiên bản Journalit hiện tại. Hãy kiểm tra bản cập nhật Journalit để cho phép chúng truy cập lại.',
  'settings.mcp-access.failed.account-unavailable':
    'Tài khoản Journalit của bạn hiện không thể dùng truy cập MCP.',
  'settings.mcp-access.failed.vault-limit-reached':
    'Gói của bạn không còn truy cập MCP cho kho khác.',
  'settings.mcp-access.failed.vault-limit-move':
    'Các ứng dụng AI đang kết nối với một kho khác, "{vault}" (dùng lần cuối {lastUsed}), và gói của bạn đã đạt giới hạn số kho.',
  'settings.mcp-access.failed.vault-limit-move-never-used':
    'Các ứng dụng AI đang kết nối với một kho khác, "{vault}" (chưa từng dùng), và gói của bạn đã đạt giới hạn số kho.',
  'settings.mcp-access.action.move-here':
    'Chuyển quyền truy cập AI sang kho này',
  'settings.mcp-access.move.confirm-title':
    'Chuyển quyền truy cập AI sang kho này?',
  'settings.mcp-access.move.confirm-message':
    'Các ứng dụng AI đang kết nối với "{vault}" sẽ ngừng hoạt động ở đó. Bạn sẽ cần kết nối lại chúng với kho này.',
  'settings.mcp-access.move.confirm': 'Chuyển quyền truy cập AI',
  'settings.mcp-access.failed.temporarily-unavailable':
    'Truy cập MCP tạm thời không khả dụng. Hãy thử lại sau giây lát.',
  'settings.mcp-access.failed.settings-unavailable':
    'Không thể lưu cài đặt truy cập MCP vào kho này. Hãy thử lại.',
  'settings.mcp-access.activity.description':
    'Phê duyệt các yêu cầu đang chờ và xem hoặc hoàn tác các thay đổi gần đây của tác tử.',
  'settings.mcp-access.activity.open': 'Mở',
  'settings.mcp-access.action.retry': 'Thử lại',
  'settings.mcp-access.action.reconnect': 'Kết nối lại',
  'settings.mcp-access.action.check-updates': 'Kiểm tra cập nhật',
  'settings.mcp-access.failed.sign-in-required':
    'Hãy đăng nhập tài khoản Journalit rồi thử lại.',
  'settings.mcp-access.failed.vault-identity':
    'Không xác định được vault này. Hãy khởi động lại Obsidian rồi thử lại.',
  'settings.mcp-access.failed.request-rejected':
    'Không thể đăng ký kho này. Hãy kiểm tra tài khoản rồi thử lại.',
  'settings.mcp-access.failed.unexpected-response':
    'Journalit trả về phản hồi không mong đợi. Hãy thử lại sau giây lát.',
  'settings.mcp-access.failed.rate-limited':
    'Quá nhiều lần thử. Hãy đợi một lát rồi thử lại.',
  'settings.mcp-access.failed.connection':
    'Không kết nối được với Journalit. Hãy kiểm tra kết nối rồi thử lại.',
  'settings.mcp-access.full-access.label': 'Toàn quyền truy cập',
  'settings.mcp-access.full-access.description':
    'Cho phép tác nhân AI thực hiện mọi thay đổi mà không hỏi trước. Khi tắt, thao tác xóa, gộp và thay đổi lớn sẽ chờ bạn duyệt.',
  'settings.mcp-access.full-access.warning':
    'Với toàn quyền, tác nhân có thể xóa và sửa giao dịch, tài khoản, bài đánh giá, cài đặt và viết lại nhiều ghi chú mà không cần bạn duyệt. Chỉ bật cho tác nhân bạn tin tưởng.',
  'settings.mcp-access.usage.label': 'Mức dùng hằng tháng',
  'settings.mcp-access.usage.loading': 'Đang tải mức dùng…',
  'settings.mcp-access.usage.unavailable': 'Hiện chưa xem được mức dùng.',
  'settings.mcp-access.usage.limited':
    'Đã dùng {consumed}/{limit} lượt gọi công cụ AI trong tháng này. Đặt lại vào {date}.',
  'settings.mcp-access.usage.unlimited':
    '{consumed} lượt gọi công cụ AI trong tháng này. Đặt lại vào {date}.',
  'settings.mcp-access.usage.reached':
    'Đã dùng hết {limit} lượt gọi công cụ AI của tháng này. Đặt lại vào {date}.',
  'settings.mcp-access.usage.upgrade': 'Nâng cấp',
  'settings.mcp-access.usage.not-counted':
    'Kiểm tra, xem trước, điều hướng, xem hình ảnh và tra cứu tài liệu không bị tính.',
  'settings.mcp-access.usage.pro-offer':
    'Nâng cấp lên Pro để có thêm lượt gọi công cụ AI',
  'settings.mcp-access.connect.title': 'Kết nối ứng dụng AI',
  'settings.mcp-access.connect.url-label': 'URL máy chủ MCP',
  'settings.mcp-access.connect.copy': 'Sao chép',
  'settings.mcp-access.connect.copied': 'Đã sao chép',
  'settings.mcp-access.connect.copy-failed': 'Không sao chép được',
  'settings.mcp-access.connect.copy-url': 'Sao chép URL máy chủ MCP',
  'settings.mcp-access.connect.copy-command': 'Sao chép lệnh',
  'settings.mcp-access.connect.copy-config': 'Sao chép cấu hình',
  'settings.mcp-access.connect.opencode.add':
    'Thêm nội dung này vào cấu hình OpenCode V2 (opencode.json):',
  'settings.mcp-access.connect.opencode.protocol':
    'Dùng "protocol": "auto"; OpenCode mặc định dùng giao thức MCP cũ hơn.',
  'settings.mcp-access.connect.opencode.sign-in':
    'Chạy opencode mcp auth journalit, rồi đăng nhập Journalit trong trình duyệt.',
  'settings.mcp-access.connect.app-label': 'Ứng dụng AI',
  'settings.mcp-access.connect.claude.open':
    'Trong Claude (web hoặc máy tính), mở Customize → Connectors.',
  'settings.mcp-access.connect.claude.add':
    'Chọn + Add → Add custom connector rồi dán URL máy chủ MCP.',
  'settings.mcp-access.connect.chatgpt.open':
    'Trong ChatGPT trên web, mở Plugins (chatgpt.com/plugins).',
  'settings.mcp-access.connect.chatgpt.add':
    'Chọn + → Add custom MCP server, dán URL máy chủ MCP rồi chọn OAuth.',
  'settings.mcp-access.connect.step.approve':
    'Đăng nhập Journalit và phê duyệt quyền truy cập.',
  'settings.mcp-access.connect.claude-code.run':
    'Chạy lệnh này trong terminal:',
  'settings.mcp-access.connect.claude-code.sign-in':
    'Trong Claude Code, chạy /mcp và đăng nhập Journalit.',
  'settings.mcp-access.connect.sign-in-note':
    'Ứng dụng AI sẽ mở journalit.co để bạn đăng nhập và chọn kho này.',
  'settings.mcp-access.connect.manage': 'Quản lý ứng dụng đã kết nối',
  'actions.options.rename-none': 'Đổi tên {source} thành {target}',
  'actions.options.merge-none': 'Gộp {source} vào {target}',
  'actions.custom-field.delete-unused':
    'Xóa trường; không giao dịch nào có giá trị cho trường này',
  'actions.session-log-tag.delete-unused':
    'Gỡ thẻ khỏi trình soạn; không nhật ký phiên nào dùng thẻ này',
  'actions.trade.entries.one': '{count} lệnh vào',
  'actions.trade.entries.other': '{count} lệnh vào',
  'actions.trade.exits.one': '{count} lệnh ra',
  'actions.trade.exits.other': '{count} lệnh ra',
  'agent-requests.changes.one': '{count} thay đổi',
  'agent-requests.changes.other': '{count} thay đổi',
  'agent-requests.kind-count': '{title} ×{count}',
  'widget.rollingBiasWinRate.name': 'Tỷ lệ thắng luân phiên theo thiên hướng',
  'widget.rollingBiasWinRate.description':
    'Tỷ lệ thắng luân phiên của các giao dịch thuận và ngược thiên hướng thị trường của bạn',
  'dashboard.rolling_bias.title': 'Tỷ lệ thắng luân phiên theo thiên hướng',
  'dashboard.rolling_bias.last_trades': '{count} giao dịch gần nhất',
  'dashboard.rolling_bias.empty':
    'Cần {count} giao dịch đã đóng thuận hoặc ngược thiên hướng. Hãy đặt thiên hướng trong DRC hoặc đánh giá tuần.',
  'dashboard.rolling_bias.window_filling': 'Chưa đủ giao dịch',
  'dashboard.rolling_bias.tooltip_label':
    '{label} · {count} giao dịch gần nhất',
  'dashboard.rolling_bias.before_period': 'Giao dịch trước giai đoạn này',
  'dashboard.rolling_bias.with_value': 'Thuận thiên hướng: {value}',
  'dashboard.rolling_bias.against_value': 'Ngược thiên hướng: {value}',
  'dashboard.rolling_bias.with_bias': 'Thuận thiên hướng',
  'dashboard.rolling_bias.against_bias': 'Ngược thiên hướng',
  'dashboard.rolling_bias.before_period_legend': 'Nét đứt: giao dịch trước đó',
  'widget.biasPnl.name': 'P&L theo và ngược thiên hướng',
  'widget.biasPnl.description':
    'Tổng P&L của các giao dịch theo thiên hướng và các giao dịch ngược thiên hướng',
  'dashboard.bias_pnl.tooltip.trades': 'Giao dịch: {count} · TB {average}',
  'dashboard.bias_pnl.empty':
    'Chưa có giao dịch nào với thiên hướng mua hoặc bán. Đặt thiên hướng trong widget Thiên hướng ngày của bản đánh giá hằng ngày.',
  'widget.bias-check.question': 'Thiên hướng của bạn có đúng không?',
  'widget.bias-check.outcome.played-out': 'Đúng',
  'widget.bias-check.outcome.mixed': 'Một phần',
  'widget.bias-check.outcome.not-played-out': 'Không',
  'widget.bias-check.row-aria': 'Kết quả thiên hướng cho {row}',
  'widget.bias-check.save-failed': 'Không thể lưu câu trả lời. Hãy thử lại.',
  'templateEditor.widget.option.bias-check': 'Hỏi thiên hướng có đúng không',
  'widget.rolling-bias-win-rate.name':
    'Tỷ lệ thắng luân phiên theo thiên hướng',
  'widget.rolling-bias-win-rate.description':
    'Tỷ lệ thắng luân phiên của các giao dịch thuận và ngược thiên hướng thị trường',
  'widget.rolling-bias-win-rate.empty':
    'Không có giao dịch thuận hoặc ngược thiên hướng trong giai đoạn này',
  'widget.rolling-bias-win-rate.week-starts': 'Bắt đầu tuần',
  'widget.rolling-bias-win-rate.month-starts': 'Bắt đầu tháng',
  'widget.rolling-bias-win-rate.quarter-starts': 'Bắt đầu quý',
  'widget.rolling-bias-win-rate.year-starts': 'Bắt đầu năm',
  'templateEditor.widget.rolling-bias-win-rate.window': 'Cửa sổ',
  'tradelog.column.marketBias': 'Thiên hướng',
  'tradelog.bias.with': 'Thuận · {bias}',
  'tradelog.bias.against': 'Ngược · {bias}',
  'tradelog.bias.neutral-day': 'Ngày trung lập',
  'tradelog.bias.neutral-week': 'Tuần trung lập',
  'tradelog.bias.from-week': '{label} (tuần)',
  'tradelog.bias.tooltip.daily': 'Thiên hướng ngày: {bias}',
  'tradelog.bias.tooltip.weekly': 'Thiên hướng tuần: {bias}',
  'tradelog.bias.cell.with': 'Thuận',
  'tradelog.bias.cell.against': 'Ngược',
  'tradelog.bias.tooltip.with-daily': 'Thuận thiên hướng ngày: {bias}',
  'tradelog.bias.tooltip.with-weekly': 'Thuận thiên hướng tuần: {bias}',
  'tradelog.bias.tooltip.against-daily': 'Ngược thiên hướng ngày: {bias}',
  'tradelog.bias.tooltip.against-weekly': 'Ngược thiên hướng tuần: {bias}',
  'tradelog.bias.filter.with': 'Thuận thiên hướng',
  'tradelog.bias.filter.against': 'Ngược thiên hướng',
  'tradelog.bias.filter.neutral': 'Thiên hướng trung lập',
  'tradelog.bias.filter.none': 'Không có thiên hướng',
  'filter.menu.market-bias': 'Thiên hướng',
  'form.trade-type.planned': 'Giao dịch dự kiến',
  'form.trade-type.planned-desc':
    'Giao dịch bạn dự định thực hiện. Không có lệnh thoát hay P&L, và không tính vào thống kê',
  'planned-trade.badge': 'Kế hoạch',
  'planned-trade.form.section': 'Chi tiết kế hoạch',
  'planned-trade.form.planned-on': 'Ngày lập kế hoạch',
  'planned-trade.form.entry': 'Giá vào dự kiến',
  'planned-trade.form.entry-placeholder': 'Giá vào lệnh',
  'planned-trade.form.size': 'Khối lượng dự kiến',
  'planned-trade.form.size-placeholder': 'Tùy chọn',
  'planned-trade.form.trigger-placeholder':
    'Điều gì phải xảy ra để vào giao dịch này?',
  'planned-trade.trigger': 'Tín hiệu kích hoạt',
  'planned-trade.metric.entry': 'Giá vào',
  'planned-trade.metric.size': 'Khối lượng {size}',
  'planned-trade.metric.stop': 'Cắt lỗ',
  'planned-trade.metric.targets': 'Mục tiêu',
  'planned-trade.metric.r': 'R dự kiến',
  'planned-trade.metric.r-subtitle': 'đến các mục tiêu',
  'planned-trade.metric.reward': 'Lợi nhuận kỳ vọng',
  'planned-trade.metric.risking': 'rủi ro {amount}',
  'planned-trade.no-outcome': 'Chưa có kết quả',
  'planned-trade.reopen': 'Mở lại',
  'planned-trade.pick-in-trade-log': 'Chọn giao dịch trong Nhật ký giao dịch',
  'planned-trade.unlink-trade': 'Bỏ liên kết {trade}',
  'planned-trade.pick.banner':
    'Chọn giao dịch cho {plan}. Chọn hàng của nó để liên kết.',
  'planned-trade.pick.back': 'Quay lại kế hoạch',
  'planned-trade.pick.back-to-review': 'Quay lại bài đánh giá',
  'planned-trade.pick.empty': 'Chưa có giao dịch phù hợp',
  'planned-trade.pick.empty-hint':
    'Chỉ hiển thị các giao dịch chưa liên kết có mã và hướng của kế hoạch này kể từ ngày của nó. Thêm giao dịch bên dưới và nó sẽ được liên kết với kế hoạch này.',
  'planned-trade.pick.add-trade': 'Thêm giao dịch',
  'planned-trade.pick.show-all-unlinked': 'Hiện tất cả giao dịch chưa liên kết',
  'planned-trade.pick.link-failed': 'Không thể liên kết giao dịch.',
  'planned-trade.pick.plan-missing':
    'Kế hoạch đã bị xóa nên giao dịch không được liên kết.',
  'planned-trade.pick.empty-all-hint':
    'Bạn không có giao dịch nào chưa liên kết. Thêm giao dịch bên dưới và nó sẽ được liên kết với kế hoạch này.',
  'planned-trade.pick.already-linked':
    '{trade} đã được liên kết với một kế hoạch khác. Hãy mở kế hoạch đó và gỡ liên kết trên thanh kế hoạch trước.',
  'planned-trade.notice.linked': 'Đã liên kết {trade} với kế hoạch',
  'planned-trade.linked.missed': 'Giao dịch bỏ lỡ',
  'planned-trade.status.open': 'Đang mở',
  'planned-trade.status.taken': 'Đã vào',
  'planned-trade.status.missed': 'Bỏ lỡ',
  'planned-trade.status.not-triggered': 'Không kích hoạt',
  'planned-trade.status.cancelled': 'Đã hủy',
  'planned-trade.status.not-triggered-short': 'Chưa kích hoạt',
  'tradelog.planned-pnl': 'Lợi nhuận kỳ vọng theo kế hoạch',
  'planned-trade.notice.created': 'Đã tạo kế hoạch',
  'planned-trade.notice.updated': 'Đã cập nhật kế hoạch',
  'planned-trade.notice.updated-unlinked':
    'Đã cập nhật kế hoạch, nhưng {count} giao dịch liên kết vẫn trỏ đến ghi chú cũ. Hãy liên kết lại từ giao dịch.',
  'planned-trade.notice.outcome-failed': 'Không thể đặt kết quả.',
  'planned-trade.validation.date-required': 'Chọn ngày bạn viết kế hoạch này',
  'planned-trade.validation.size-needed':
    'Nhập khối lượng dự kiến để đóng cắt lỗ hoặc mục tiêu theo khối lượng',
  'planned-trade.validation.stop-below-entry':
    'Đặt điểm dừng lỗ dưới điểm vào dự kiến cho lệnh mua',
  'planned-trade.validation.stop-above-entry':
    'Đặt điểm dừng lỗ trên điểm vào dự kiến cho lệnh bán',
  'planned-trade.validation.target-above-entry':
    'Đặt mục tiêu trên điểm vào dự kiến cho lệnh mua',
  'planned-trade.validation.target-below-entry':
    'Đặt mục tiêu dưới điểm vào dự kiến cho lệnh bán',
  'planned-trade.button.add': 'Thêm kế hoạch',
  'planned-trade.button.update': 'Cập nhật kế hoạch',
  'tradelog.type.planned': 'Đã lên kế hoạch',
  'filter.plan.linked': 'Đã liên kết kế hoạch',
  'filter.menu.plan-outcome': 'Kết quả kế hoạch',
  'planned-trade.plan': 'Kế hoạch',
  'planned-trade.plan-field-desc':
    'Liên kết giao dịch với giao dịch đã lên kế hoạch mà nó thực hiện.',
  'planned-trade.no-plan': 'Không có kế hoạch',
  'planned-trade.deleted-plan-option': '{name} (đã xóa)',
  'planned-trade.notice.link-failed':
    'Đã lưu, nhưng không thể liên kết kế hoạch.',
  'planned-trade.vs.title': 'Kế hoạch so với thực hiện',
  'planned-trade.vs.desc':
    'Kế hoạch đã liên kết bên cạnh những gì giao dịch đã làm.',
  'planned-trade.vs.actual': 'Thực tế',
  'planned-trade.vs.difference': 'Chênh lệch',
  'planned-trade.vs.plan-charts': 'Biểu đồ kế hoạch · {count}',
  'planned-trade.vs.plan-chart-alt': 'Biểu đồ kế hoạch {n}',
  'planned-trade.vs.charts': 'Biểu đồ',
  'planned-trade.vs.more-charts': 'Hiện thêm {count} biểu đồ của kế hoạch',
  'planned-trade.vs.plan-deleted':
    'Kế hoạch được liên kết đã bị xóa, nên biểu đồ của nó và phần so sánh với kế hoạch không còn hiển thị ở đây.',
  'planned-trade.vs.remove-link': 'Gỡ liên kết',
  'planned-trade.notice.unlink-failed': 'Không thể gỡ liên kết kế hoạch.',
  'planned-trade.vs.as-planned': 'Đúng kế hoạch',
  'planned-trade.vs.different': 'Khác',
  'planned-trade.vs.target': 'Mục tiêu',
  'planned-trade.vs.target-n': 'Mục tiêu {n}',
  'planned-trade.vs.size': 'Khối lượng',
  'planned-trade.vs.result': 'Kết quả',
  'planned-trade.vs.above-plan': 'Cao hơn kế hoạch {amount}',
  'planned-trade.vs.below-plan': 'Thấp hơn kế hoạch {amount}',
  'agent-action.title.trade.create_plan': 'Tạo giao dịch kế hoạch',
  'agent-action.title.trade.set_plan_outcome': 'Đặt kết quả giao dịch kế hoạch',
  'agent-action.title.trade.update-plan': 'Cập nhật giao dịch kế hoạch',
  'agent-action.title.trade.delete-plan': 'Xóa giao dịch kế hoạch',
  'actions.trade.create-plan':
    'Lên kế hoạch {direction} {instrument} cho {date}',
  'actions.trade.plan-outcome': 'Kết quả: {outcome}',
  'actions.trade.delete-plan': 'Chuyển ghi chú kế hoạch vào thùng rác',
  'actions.trade.set.plan_date': 'Ngày kế hoạch: {value}',
  'actions.trade.set.trigger': 'Điều kiện kích hoạt: {value}',
  'actions.trade.set.planned_entry': 'Điểm vào dự kiến: {value}',
  'actions.trade.set.planned_size': 'Khối lượng dự kiến: {value}',
  'actions.trade.set.plan_trade_id': 'Kế hoạch: {value}',
  'navigation.items.nav-mistakes': 'Lỗi',
  'home.quick-links.mistakes': 'Lỗi',
  'command.open-mistakes': 'Mở lỗi giao dịch',
  'mistakes.view.title': 'Lỗi giao dịch',
  'mistakes.guide.intro.title': 'Chào mừng đến Lỗi giao dịch',
  'mistakes.guide.intro.description':
    'Lỗi là thứ bạn gắn thẻ trên một giao dịch, ví dụ dời stop. Trang này cho biết mỗi lỗi khiến bạn mất bao nhiêu và nó có đang giảm đi không.',
  'mistakes.guide.switcher.title': 'Setups và Lỗi giao dịch',
  'mistakes.guide.switcher.description':
    'Chuyển giữa Setups và Lỗi giao dịch tại đây. Cả hai đều mở trong tab này.',
  'mistakes.guide.create.title': 'Tạo lỗi đầu tiên',
  'mistakes.guide.create.description':
    'Thêm một lỗi, rồi gắn nó vào các giao dịch đã mắc lỗi đó. Trang này được điền từ các giao dịch đó.',
  'mistakes.guide.filter.title': 'Chọn giao dịch',
  'mistakes.guide.filter.description':
    'Xem tất cả giao dịch, chỉ 25, 50 hoặc 100 giao dịch gần nhất, hoặc một khoảng ngày, và lọc theo thẻ lỗi, hướng hoặc setup.',
  'mistakes.guide.tiles.title': 'Tóm tắt',
  'mistakes.guide.tiles.description':
    'Các giao dịch có lỗi đã mang lại gì, bạn mắc lỗi thường xuyên đến đâu, và lỗi nào lặp lại.',
  'mistakes.guide.chart.title': 'Lỗi khiến bạn mất bao nhiêu',
  'mistakes.guide.chart.description':
    'P&L của bạn so với cùng các giao dịch khi bỏ những giao dịch có lỗi. Khoảng cách giữa hai đường là cái giá.',
  'mistakes.guide.cost-list.title': 'Các lỗi theo chi phí',
  'mistakes.guide.cost-list.description':
    'Mỗi lỗi được xếp theo chi phí từ các giao dịch của nó. Mở một lỗi để xem trang riêng, với kế hoạch khắc phục và thời điểm nó xảy ra.',
  'mistakes.view.open-as-markdown': 'Mở dưới dạng Markdown',
  'mistakes.view.open-as-mistake': 'Mở dưới dạng lỗi Journalit',
  'mistakes.view.loading': 'Đang tải lỗi…',
  'mistakes.view.error.title': 'Không thể tải lỗi',
  'mistakes.view.error.load-failed': 'Không tải được dữ liệu lỗi.',
  'mistakes.view.error.not-found': 'Lỗi này không còn tồn tại.',
  'mistakes.view.action.retry': 'Thử lại',
  'entity.switcher.aria': 'Chuyển giữa Setup và Lỗi',
  'mistakes.view.action.new': 'Lỗi mới',
  'mistakes.view.empty.title': 'Chưa có lỗi nào',
  'mistakes.view.empty.detail':
    'Thêm lỗi khi ghi hoặc xem lại giao dịch, hoặc tạo tại đây để bắt đầu kế hoạch khắc phục.',
  'mistakes.view.empty.open-trade-log': 'Mở nhật ký giao dịch',
  'mistakes.view.overview.filtered-empty.title':
    'Không có giao dịch nào khớp với các bộ lọc này',
  'mistakes.view.overview.filtered-empty.detail':
    'Thay đổi hoặc đặt lại bộ lọc để xem lỗi của bạn tốn bao nhiêu.',
  'mistakes.view.status.active': 'Đang theo dõi',
  'mistakes.view.status.archived': 'Đã lưu trữ',
  'mistakes.view.plan.title': 'Kế hoạch khắc phục',
  'mistakes.view.plan.progress': 'Đã xong {done}/{total}',
  'mistakes.view.plan.edit': 'Sửa kế hoạch',
  'mistakes.view.plan.empty.title': 'Chưa có kế hoạch khắc phục',
  'mistakes.view.plan.example.pause': 'Tạm dừng khi điều đó xảy ra',
  'mistakes.view.plan.example.check':
    'Đối chiếu lệnh vào tiếp theo với quy tắc của bạn',
  'mistakes.view.plan.example.note': 'Ghi lại điều gì đã gây ra nó',
  'mistakes.view.plan.empty.action': 'Viết kế hoạch',
  'mistakes.view.plan.hint': 'Mỗi dòng một cam kết. Dòng trống sẽ bị bỏ.',
  'mistakes.view.plan.placeholder': 'vd. Tối đa 3 giao dịch mỗi phiên',
  'mistakes.view.plan.add': 'Thêm mục',
  'mistakes.view.plan.remove': 'Xóa mục',
  'mistakes.view.plan.error.save': 'Không thể lưu kế hoạch khắc phục.',
  'mistakes.view.detail.back': 'Quay lại',
  'mistakes.view.detail.action.view-trades': 'Xem giao dịch có lỗi này',
  'mistakes.view.detail.action.edit': 'Sửa lỗi',
  'mistakes.view.ago.trades.zero': 'Ở giao dịch gần nhất',
  'mistakes.view.ago.trades.one': '1 giao dịch trước',
  'mistakes.view.ago.trades.other': '{count} giao dịch trước',
  'mistakes.view.ago.days.zero': 'Vào ngày giao dịch gần nhất',
  'mistakes.view.ago.days.one': '1 ngày giao dịch trước',
  'mistakes.view.ago.days.other': '{count} ngày giao dịch trước',
  'mistakes.create.title': 'Tạo lỗi',
  'mistakes.edit.title': 'Sửa lỗi',
  'mistakes.create.field.name': 'Tên',
  'mistakes.create.placeholder.name': 'Giao dịch quá mức',
  'mistakes.create.field.status': 'Trạng thái',
  'mistakes.create.field.color': 'Màu',
  'mistakes.create.field.tags': 'Thẻ',
  'mistakes.create.placeholder.tags': 'Kỷ luật, Cảm xúc',
  'mistakes.create.field.linked-notes': 'Ghi chú liên kết',
  'mistakes.create.field.linked-notes-desc':
    'Đính kèm ghi chú mô tả lỗi này hoặc cách bạn xử lý nó.',
  'mistakes.create.linked-notes.add': '+ Liên kết ghi chú',
  'mistakes.create.linked-notes.remove': 'Gỡ ghi chú liên kết',
  'mistakes.create.linked-notes.picker-title': 'Chọn một ghi chú',
  'mistakes.create.linked-notes.no-notes': 'Không tìm thấy ghi chú Markdown.',
  'mistakes.create.button.create': 'Tạo lỗi',
  'mistakes.create.success': 'Đã tạo lỗi "{name}"',
  'mistakes.create.error.name-required': 'Cần nhập tên lỗi',
  'mistakes.create.error.save': 'Không thể lưu lỗi.',
  'mistakes.create.error.tag-save-failed':
    'Không thể lưu thẻ vào danh sách thẻ chung.',
  'mistakes.edit.button.save': 'Lưu thay đổi',
  'mistakes.edit.success': 'Đã cập nhật lỗi "{name}"',
  'mistakes.edit.delete.button': 'Xóa lỗi',
  'mistakes.edit.delete.title': 'Xóa lỗi',
  'mistakes.edit.delete.message':
    'Xóa "{name}"? Nhãn sẽ bị gỡ khỏi giao dịch và đánh giá ngày của bạn. Không thể hoàn tác.',
  'mistakes.edit.delete.confirm': 'Xóa',
  'mistakes.edit.delete.success': 'Đã xóa lỗi "{name}"',
  'mistakes.edit.delete.error': 'Không thể xóa lỗi.',
  'mistakes.view.detail.calendar.legend.clean': 'Sạch',
  'mistakes.view.detail.calendar.legend.none': 'Không có lệnh',
  'mistakes.view.detail.calendar.range.half': '6 tháng qua',
  'mistakes.view.detail.calendar.range.quarter': '3 tháng qua',
  'mistakes.view.detail.calendar.range.weeks': '{count} tuần qua',
  'mistakes.view.detail.calendar.range.year': '12 tháng qua',
  'mistakes.view.detail.calendar.summary':
    'Vào {hit} trên {traded} ngày giao dịch',
  'mistakes.view.detail.calendar.tip.clean.one': '1 lệnh, không có lỗi này',
  'mistakes.view.detail.calendar.tip.clean.other':
    '{trades} lệnh, không có lỗi này',
  'mistakes.view.detail.calendar.tip.hit':
    '{times} trên {trades} lệnh có lỗi này',
  'mistakes.view.detail.calendar.tip.none': 'Không có lệnh',
  'mistakes.view.detail.calendar.tip.missed.one':
    '1 giao dịch bỏ lỡ mắc lỗi này',
  'mistakes.view.detail.calendar.tip.missed.other':
    '{count} giao dịch bỏ lỡ mắc lỗi này',
  'mistakes.view.detail.calendar.tip.review':
    'Đã ghi trong bản đánh giá hằng ngày',
  'mistakes.view.detail.calendar.title': 'Trên lịch của bạn',
  'mistakes.view.detail.calendar.weekday':
    'Thường gặp nhất vào {weekday}: {times} trên {trades} lệnh',
  'mistakes.view.detail.calendar.weekday.mon': 'thứ Hai',
  'mistakes.view.detail.calendar.weekday.tue': 'thứ Ba',
  'mistakes.view.detail.calendar.weekday.wed': 'thứ Tư',
  'mistakes.view.detail.calendar.weekday.thu': 'thứ Năm',
  'mistakes.view.detail.calendar.weekday.fri': 'thứ Sáu',
  'mistakes.view.detail.calendar.weekday.sat': 'thứ Bảy',
  'mistakes.view.detail.calendar.weekday.sun': 'Chủ nhật',
  'mistakes.view.detail.calendar.weekday.none': 'Không có ngày nào nổi bật',
  'mistakes.view.detail.chart.repeats': 'Số lần mỗi 10 lệnh',
  'mistakes.view.detail.chart.empty.title': 'Chưa đủ lệnh',
  'mistakes.view.detail.chart.empty.detail':
    'Biểu đồ bắt đầu từ {needed} lệnh. Bạn có {count}.',
  'mistakes.view.detail.chart.in-window.one': 'trong {count} lệnh gần nhất',
  'mistakes.view.detail.chart.in-window.few': 'trong {count} lệnh gần nhất',
  'mistakes.view.detail.chart.in-window.many': 'trong {count} lệnh gần nhất',
  'mistakes.view.detail.chart.in-window.other': 'trong {count} lệnh gần nhất',
  'mistakes.view.detail.chart.in-all.one': 'trong tất cả {count} lệnh',
  'mistakes.view.detail.chart.in-all.few': 'trong tất cả {count} lệnh',
  'mistakes.view.detail.chart.in-all.many': 'trong tất cả {count} lệnh',
  'mistakes.view.detail.chart.in-all.other': 'trong tất cả {count} lệnh',
  'mistakes.view.detail.chart.latest': 'Gần nhất',
  'mistakes.view.detail.chart.average': 'Trung bình',
  'mistakes.view.detail.chart.average-per-block': 'Trung bình {count}',
  'mistakes.view.detail.never.title': 'Chưa gắn với lệnh nào',
  'mistakes.view.detail.never.detail':
    'Gắn {name} cho một lệnh và lịch sử của nó sẽ hiện ở đây.',
  'mistakes.view.detail.never.detail-trades':
    'Không lệnh nào trong {count} lệnh của bạn có lỗi này. Gắn {name} cho một lệnh và lịch sử của nó sẽ hiện ở đây.',
  'mistakes.view.detail.stat.clean': 'Sạch',
  'mistakes.view.detail.stat.cost': 'Chi phí',
  'mistakes.view.detail.stat.each-time': 'Mỗi lần tốn',
  'mistakes.view.detail.stat.since': 'Kể từ lần trước',
  'mistakes.view.detail.stat.since.value': '{count} lệnh sạch',
  'mistakes.view.detail.stat.with': 'Với {name}',
  'mistakes.view.detail.times.one': '1 lần',
  'mistakes.view.detail.times.other': '{count} lần',
  'mistakes.view.detail.together.title': 'Thường đi cùng',
  'mistakes.view.detail.together.alone': 'Luôn xuất hiện riêng.',
  'mistakes.view.detail.trend.up': 'Xảy ra nhiều hơn',
  'mistakes.view.detail.trend.down': 'Xảy ra ít hơn',
  'mistakes.view.detail.trend.flat': 'Như thường lệ',
  'mistakes.view.detail.usual.about': 'thường khoảng {count}',
  'mistakes.view.detail.usual.after': 'có mức thường lệ sau {count} lệnh',
  'mistakes.view.detail.usual.none': 'thường không lần nào',
  'mistakes.view.detail.usual.range': 'thường {low}–{high}',
  'mistakes.view.detail.usual.under-one': 'thường ít hơn một lần',
  'mistakes.view.detail.action.gallery': 'Xem ảnh chụp có lỗi này',
  'mistakes.view.window.aria': 'Khung phân tích',
  'mistakes.view.filter.aria': 'Lọc lỗi',
  'mistakes.view.overview.window.one': '{count} giao dịch gần nhất',
  'mistakes.view.overview.window.few': '{count} giao dịch gần nhất',
  'mistakes.view.overview.window.many': '{count} giao dịch gần nhất',
  'mistakes.view.overview.window.other': '{count} giao dịch gần nhất',
  'mistakes.view.overview.window.all': 'Toàn bộ thời gian',
  'mistakes.view.detail.chart.in-range.one': 'trong {count} lệnh của khoảng',
  'mistakes.view.detail.chart.in-range.few': 'trong {count} lệnh của khoảng',
  'mistakes.view.detail.chart.in-range.many': 'trong {count} lệnh của khoảng',
  'mistakes.view.detail.chart.in-range.other': 'trong {count} lệnh của khoảng',
  'mistakes.view.overview.tile.pnl': 'P&L của giao dịch có lỗi',
  'mistakes.view.overview.tile.leaks': 'Lỗ hổng lặp lại',
  'mistakes.view.overview.tile.average': 'TB giao dịch có lỗi',
  'mistakes.view.overview.tile.share': 'Giao dịch có lỗi',
  'mistakes.view.overview.chart.title': 'Lỗi khiến bạn mất bao nhiêu',
  'mistakes.view.overview.chart.subtitle':
    'P&L của bạn so với cùng các giao dịch đó nhưng bỏ những giao dịch có lỗi',
  'mistakes.view.overview.chart.actual': 'P&L của bạn',
  'mistakes.view.overview.chart.clean': 'Không có giao dịch có lỗi',
  'mistakes.view.overview.chart.gap.lost': 'Mất do sai lầm',
  'mistakes.view.overview.chart.gap.made': 'Lãi từ sai lầm',
  'mistakes.view.overview.chart.tooltip.trade': 'Giao dịch {index} · {date}',
  'mistakes.view.overview.chart.tooltip.this-trade':
    'Giao dịch này: {mistakes} ({pnl})',
  'mistakes.view.overview.list.empty': 'Không có lỗi đang theo dõi.',
  'mistakes.view.overview.list.show-all': 'Hiện tất cả {count}',
  'mistakes.view.overview.list.show-fewer': 'Thu gọn',
  'mistakes.view.overview.list.unseen': '{count} lỗi gần đây không gặp',
  'mistakes.view.overview.list.archived': '{count} đã lưu trữ',
  'mistakes.view.overview.column.mistake': 'Lỗi',
  'mistakes.view.overview.column.repeats': 'Lặp lại',
  'mistakes.view.overview.column.repeats-span':
    '{count} giao dịch gần nhất · mỗi {size}',
  'mistakes.view.overview.column.repeats-span-all':
    'tất cả {count} giao dịch · mỗi {size}',
  'mistakes.view.overview.column.times': 'Số lần',
  'mistakes.view.overview.column.pnl': 'P&L',
  'mistakes.view.overview.column.seen': 'Lần cuối',
  'mistakes.view.overview.repeats.sr':
    'Số lần trên mỗi {size} giao dịch, cũ nhất trước: {values}',
  'mistakes.view.overview.repeats.tip.one': '1 lần trong {size} giao dịch',
  'mistakes.view.overview.repeats.tip.other':
    '{count} lần trong {size} giao dịch',
  'mistakes.view.overview.repeats.tip.latest': 'Các giao dịch gần nhất',
  'mistakes.view.overview.repeats.tip.ago': '{from}–{to} giao dịch trước',
  'mistakes.view.overview.repeats.tip.average': 'Trung bình {count}',
  'mistakes.view.overview.times.more': 'Nhiều hơn bình thường',
  'mistakes.view.overview.times.less': 'Ít hơn bình thường',
  'mistakes.view.overview.times.missed': '{count} bỏ lỡ',
  'mistakes.view.overview.usual.about': 'Thường khoảng {count}',
  'mistakes.view.overview.usual.under-one': 'Thường ít hơn 1 lần',
  'mistakes.view.overview.usual.zero': 'Thường không có',
  'mistakes.view.overview.usual.unknown': 'Chưa có mức thông thường',
  'mistakes.view.overview.seen.never': 'Chưa bao giờ',
  'mistakes.view.overview.seen.latest': 'Giao dịch gần nhất',
  'agent.notice.unreadable-trade-note-at':
    'Công cụ AI của Journalit bỏ qua ghi chú giao dịch "{note}": thuộc tính của nó không phải YAML hợp lệ ở dòng {line} ({field}). Hãy sửa dòng đó để đưa giao dịch trở lại. Hoặc nhờ tác tử AI của bạn sửa nó.',
  'agent.notice.unreadable-trade-note':
    'Công cụ AI của Journalit bỏ qua ghi chú giao dịch "{note}": thuộc tính của nó không phải YAML hợp lệ. Hãy sửa chúng để đưa giao dịch trở lại. Hoặc nhờ tác tử AI của bạn sửa nó.',
  'agent.notice.duplicate-trade-property':
    'Công cụ AI của Journalit bỏ qua ghi chú giao dịch "{note}": thuộc tính "{field}" xuất hiện nhiều lần (dòng {line}). Giữ giá trị cuối cùng để sửa, hoặc tự xóa dòng thừa.',
  'agent.notice.trade-note-problems.title.one':
    '{count} ghi chú giao dịch không đọc được',
  'agent.notice.trade-note-problems.title.few':
    '{count} ghi chú giao dịch không đọc được',
  'agent.notice.trade-note-problems.title.many':
    '{count} ghi chú giao dịch không đọc được',
  'agent.notice.trade-note-problems.title.other':
    '{count} ghi chú giao dịch không đọc được',
  'agent.notice.trade-note-problems.duplicate': '{field} bị lặp',
  'agent.notice.trade-note-problems.unreadable': 'Không đọc được thuộc tính',
  'agent.notice.trade-note-problems.unreadable-at':
    'Thuộc tính không hợp lệ ở dòng {line}',
  'agent.notice.trade-note-problems.fix': 'Sửa',
  'agent.notice.trade-note-problems.fix-all': 'Sửa tất cả',
  'agent.notice.trade-note-problems.open': 'Mở',
  'agent.notice.trade-note-problems.fix-aria':
    'Sửa "{note}" bằng cách giữ giá trị cuối',
  'agent.notice.trade-note-problems.open-aria': 'Mở "{note}"',
  'agent.notice.trade-note-problems.fix-failed':
    'Không sửa được, hãy mở ghi chú',
  'filter.modal.review-status.skipped': 'Bỏ qua đánh giá',
  'tradelog.batch.skip-review.label': 'Bỏ qua đánh giá',
  'tradelog.batch.skip-review.aria':
    'Bỏ qua đánh giá cho các giao dịch đã chọn',
  'tradelog.batch.skipping-review': 'Đang bỏ qua...',
  'tradelog.batch.mark-unreviewed.label': 'Đánh dấu chưa đánh giá',
  'tradelog.batch.mark-unreviewed.aria':
    'Đánh dấu chưa đánh giá cho các giao dịch đã bỏ qua được chọn',
  'tradelog.batch.skip-review-confirm.title.one':
    'Bỏ qua đánh giá cho {count} giao dịch?',
  'tradelog.batch.skip-review-confirm.title.few':
    'Bỏ qua đánh giá cho {count} giao dịch?',
  'tradelog.batch.skip-review-confirm.title.many':
    'Bỏ qua đánh giá cho {count} giao dịch?',
  'tradelog.batch.skip-review-confirm.title.other':
    'Bỏ qua đánh giá cho {count} giao dịch?',
  'tradelog.batch.skip-review-confirm.message':
    'Chúng rời khỏi danh sách chưa đánh giá và số lượng đánh giá. Chúng vẫn ở trong Trade Log, thống kê và bảng điều khiển.',
  'notice.undo': 'Hoàn tác',
  'notice.skip-review.one': 'Đã bỏ qua đánh giá cho {count} giao dịch.',
  'notice.skip-review.few': 'Đã bỏ qua đánh giá cho {count} giao dịch.',
  'notice.skip-review.many': 'Đã bỏ qua đánh giá cho {count} giao dịch.',
  'notice.skip-review.other': 'Đã bỏ qua đánh giá cho {count} giao dịch.',
  'notice.mark-unreviewed.one': 'Đã đánh dấu {count} giao dịch chưa đánh giá.',
  'notice.mark-unreviewed.few': 'Đã đánh dấu {count} giao dịch chưa đánh giá.',
  'notice.mark-unreviewed.many': 'Đã đánh dấu {count} giao dịch chưa đánh giá.',
  'notice.mark-unreviewed.other':
    'Đã đánh dấu {count} giao dịch chưa đánh giá.',
  'notice.error.skip-review': 'Lỗi khi bỏ qua đánh giá.',
  'notice.error.mark-unreviewed': 'Lỗi khi đánh dấu chưa đánh giá.',
  'actions.trade.review-skipped.skip': 'Bỏ qua đánh giá',
  'actions.trade.review-skipped.unskip':
    'Đánh dấu chưa đánh giá (không còn bỏ qua)',
  'plan-feature.unlimited-trades-accounts':
    'Không giới hạn giao dịch và tài khoản',
  'plan-feature.analytics': 'Bảng phân tích',
  'plan-feature.trade-sync':
    'Tự động đồng bộ giao dịch từ các nhà môi giới được hỗ trợ',
  'plan-feature.trade-import':
    'Nhập giao dịch từ tệp xuất và sao kê của nhà môi giới',
  'plan-feature.economic-calendar':
    'Lịch kinh tế tự động nhập sự kiện hằng tuần',
  'plan-feature.multi-account-sync': 'Hỗ trợ đồng bộ nhiều tài khoản',
  'plan-feature.mcp-free': '100 lượt gọi công cụ MCP mỗi tháng',
  'plan-feature.mcp-pro': '1.000 lượt gọi công cụ MCP mỗi tháng',
  'plan-feature.manual-entry': 'Nhập giao dịch thủ công',
  'plan-feature.ai-csv-mapping': 'Ánh xạ AI CSV',
  'plan-feature.priority-support': 'Hỗ trợ ưu tiên',
  'plan-feature.verified-pnl': 'Huy hiệu P&L đã xác minh và liên kết chia sẻ',
  'onboarding.awaiting.first-import.signed-out-body':
    'Xem trước giao dịch mà không cần tài khoản. Lần nhập đầu tiên miễn phí, và bạn chỉ đăng nhập khi lưu.',
};
export default vi;
