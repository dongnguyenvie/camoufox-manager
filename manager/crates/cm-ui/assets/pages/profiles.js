/* Profiles page: spreadsheet-style table (D8) — click a cell to select, drag or ⇧ to extend,
   ⌘C copies the selection as TSV (pastes into Excel/Sheets), "Copy table" copies everything.
   Start/stop, create/delete, assign proxy per row. Polls /api/overview every 5 s without losing the
   selection (kept by profile id), the scroll position, or an open proxy dropdown.
   Phase 4 adds the profile form (components/profile-form.js); phase 7 the bulk toolbar. */

I18N.add({
  en: {
    'profiles.search': 'Search name, ID, IP, country…',
    'profiles.filter.all': 'All',
    'profiles.filter.running': 'Running',
    'profiles.filter.own': 'Own proxy',
    'profiles.filter.none': 'No proxy',
    'profiles.hint': 'Click a cell to select · drag / {shift} for a range · {cmdc} pastes into Excel',
    'profiles.copyTable': 'Copy table',
    'profiles.copyTableTitle': 'Copy the whole visible table (with headers)',
    'profiles.refreshTitle': 'Reload the profile list',
    'profiles.new': 'New profile',
    'profiles.newTitle': 'Create a profile with its own fingerprint',
    'profiles.running': '{n} running',
    'profiles.proxyCount': 'Proxies: {n}',
    'profiles.engineError': 'Could not read profiles, showing the last data.',
    'profiles.engineNotReadyTitle': '{name} not ready',
    'profiles.engineNotReadyBody': 'creating and starting profiles is disabled.',
    'profiles.engineInstall': 'Install {name}',
    'profiles.engineInstalling': 'Installing {name}…',
    'profiles.engineViewLog': 'View log',
    'profiles.engineDetails': 'Details',
    'profiles.emptyTitle': 'No profiles yet',
    'profiles.emptyBody': 'Create a profile with its own browser fingerprint and optional proxy.',
    'profiles.noMatch': 'No profile matches',
    'profiles.noMatchBody': 'Try another search or filter.',
    'profiles.selectRow': 'Select the whole row',
    'profiles.stopFirst': 'Stop the profile before changing its proxy',
    'profiles.chooseProxy': 'Choose a proxy for this profile',
    'profiles.own': 'own',
    'profiles.no': 'none',
    'profiles.failClosed': 'fail-closed: if the proxy dies the browser is blocked, the real IP never leaks',
    'profiles.checkProxy': 'Check proxy',
    'profiles.reveal': 'Show in Finder',
    'profiles.start': 'Start',
    'profiles.stop': 'Stop',
    'profiles.delete': 'Delete profile',
    'profiles.edit': 'Edit profile settings',
    'profiles.started': 'Browser opened',
    'profiles.startedVia': 'Browser opened via {ip}',
    'profiles.stopped': 'Stopped',
    'profiles.engineErrorToast': 'Engine error, keeping the old data',
    'profiles.copiedRange': 'Copied the selection (pastes into Excel)',
    'profiles.copiedRows': 'Copied {n} rows with headers',
    'profiles.createTitle': 'New {name} profile',
    'profiles.name': 'Name',
    'profiles.namePlaceholder': 'e.g. Shop 01',
    'profiles.os': 'System to imitate',
    'profiles.fpOnce': 'The fingerprint is generated once and stays the same for this profile.',
    'profiles.createProxy': 'Proxy',
    'profiles.createProxyHint': 'Add proxies on the Proxy page. You can change it later in Edit.',
    'profiles.createEdit': 'Create and open settings',
    'profiles.creating': 'Creating…',
    'profiles.created': 'Created profile {name}',
    'profiles.deleteTitle': 'Delete profile “{name}”?',
    'profiles.deleteBody': 'Its fingerprint and all browser data (cookies, logins, history) are removed from this machine and cannot be recovered.',
    'profiles.deleteBodyTrash': 'It moves to the Trash and is deleted for good after {days} days. Until then you can restore it with all its data.',
    'profiles.trash': 'Trash',
    'profiles.trashTitle': 'Deleted profiles that can still be restored',
    'profiles.trashCount': 'Trash ({n})',
    'profiles.trashEmpty': 'The trash is empty.',
    'profiles.trashInfo': 'Deleted profiles stay here for {days} days, then are removed for good.',
    'profiles.trashOff': 'The trash is off: deleted profiles are removed at once.',
    'profiles.trashDays': 'Keep for (days, 0 = off)',
    'profiles.trashDeleted': 'deleted {ago}',
    'profiles.trashLeft': '{n} d left',
    'profiles.trashLeftSoon': 'less than a day left',
    'profiles.restore': 'Restore',
    'profiles.restored': 'Restored {name}',
    'profiles.purge': 'Delete forever',
    'profiles.purgeTitle': 'Delete “{name}” forever?',
    'profiles.purgeBody': 'Its fingerprint and all browser data are removed from this machine and cannot be recovered.',
    'profiles.purged': 'Deleted {name} forever',
    'profiles.emptyTrash': 'Empty trash',
    'profiles.emptyTrashTitle': 'Empty the trash?',
    'profiles.emptyTrashBody': 'All {n} profiles in the trash are deleted forever, with their data. This cannot be undone.',
    'profiles.emptied': 'Trash emptied',
    'profiles.deleteRunning': 'The running profile is stopped first.',
    'profiles.deleting': 'Deleting…',
    'profiles.deleted': 'Deleted {name}',
    'profiles.status.running': 'running',
    'profiles.status.crashed': 'crashed',
    'profiles.lease': 'leased by {holder}',
    'profiles.status.stopped': 'stopped',
    'profiles.activity.running': 'running {ago}',
    'profiles.byIp': 'by IP',
    'profiles.notYet': 'not yet',
    'profiles.group.profile': 'Profile',
    'profiles.group.proxy': 'Proxy',
    'profiles.group.region': 'Region',
    'profiles.group.fingerprint': 'Fingerprint',
    'profiles.group.data': 'Local data',
    'profiles.col.name': 'Name',
    'profiles.col.status': 'Status',
    'profiles.col.id': 'Profile ID',
    'profiles.col.activity': 'Activity',
    'profiles.col.os': 'OS',
    'profiles.col.proxy': 'Proxy',
    'profiles.col.type': 'Type',
    'profiles.col.exitIp': 'Exit IP',
    'profiles.col.localPort': 'Local port',
    'profiles.col.country': 'Country',
    'profiles.col.timezone': 'Timezone',
    'profiles.col.language': 'Language',
    'profiles.col.browser': 'Browser',
    'profiles.col.resolution': 'Resolution',
    'profiles.col.path': 'Path',
    'profiles.col.size': 'Size',
    'profiles.col.notes': 'Notes',
    'profiles.notesPlaceholder': 'Double-click to add a note',
    'profiles.notesEditHint': 'Enter saves · Esc cancels',
    'profiles.notesSaved': 'Note saved',
    'profiles.pin': 'Pin to the top',
    'profiles.unpin': 'Unpin',
    'profiles.more': 'More actions',
    'profiles.failedStart': 'failed to start',
    'profiles.cols': 'Columns',
    'profiles.colsTitle': 'Choose which columns to show',
    'profiles.cols.simple': 'Simple',
    'profiles.cols.all': 'All',
    'profiles.guard.title': 'Start “{name}”?',
    'profiles.guard.noProxy': 'No proxy: this profile will open on your real IP.',
    'profiles.guard.unchecked': 'Proxy not checked yet: it may be dead or slow. Check it first, or start anyway.',
    'profiles.guard.checkStart': 'Check and start',
    'profiles.guard.anyway': 'Start anyway',
    'profiles.guard.dontAsk': 'Don’t ask again this session',
    'profiles.guard.checkFailed': 'The proxy did not answer, so the profile was not started: {msg}',
    'profiles.osHint': 'Pick the system your accounts normally use.',
    'profiles.ownIp': 'This profile will use your own IP address.',
    'profiles.createStart': 'Create and start',
    'profiles.createMany': 'Create many…',
    'profiles.copyWs': 'Copy a Playwright snippet',
    'profiles.copiedSnippet': 'Copied a Python snippet with the endpoint',
  },
  vi: {
    'profiles.search': 'Tìm theo tên, ID, IP, quốc gia…',
    'profiles.filter.all': 'Tất cả',
    'profiles.filter.running': 'Đang chạy',
    'profiles.filter.own': 'Proxy riêng',
    'profiles.filter.none': 'Không proxy',
    'profiles.hint': 'Bấm ô để chọn · kéo / {shift} để chọn vùng · {cmdc} dán được vào Excel',
    'profiles.copyTable': 'Sao chép bảng',
    'profiles.copyTableTitle': 'Sao chép toàn bộ bảng đang hiện (kèm tiêu đề)',
    'profiles.refreshTitle': 'Đọc lại danh sách profile',
    'profiles.new': 'Tạo profile',
    'profiles.newTitle': 'Tạo profile mới với fingerprint riêng',
    'profiles.running': '{n} đang chạy',
    'profiles.proxyCount': '{n} proxy',
    'profiles.engineError': 'Không đọc được danh sách profile, đang hiện dữ liệu gần nhất.',
    'profiles.engineNotReadyTitle': '{name} chưa sẵn sàng',
    'profiles.engineNotReadyBody': 'tạo/mở profile đang tắt.',
    'profiles.engineInstall': 'Cài {name}',
    'profiles.engineInstalling': 'Đang cài {name}…',
    'profiles.engineViewLog': 'Xem nhật ký',
    'profiles.engineDetails': 'Chi tiết',
    'profiles.emptyTitle': 'Chưa có profile nào',
    'profiles.emptyBody': 'Tạo profile với fingerprint riêng và proxy tuỳ chọn.',
    'profiles.noMatch': 'Không có profile nào khớp',
    'profiles.noMatchBody': 'Thử từ khoá hoặc bộ lọc khác.',
    'profiles.selectRow': 'Chọn cả hàng',
    'profiles.stopFirst': 'Stop trước khi đổi proxy',
    'profiles.chooseProxy': 'Chọn proxy cho profile',
    'profiles.own': 'riêng',
    'profiles.no': 'không',
    'profiles.failClosed': 'fail-closed: proxy chết thì chặn, không lộ IP thật',
    'profiles.checkProxy': 'Kiểm tra proxy',
    'profiles.reveal': 'Mở trong Finder',
    'profiles.start': 'Start',
    'profiles.stop': 'Stop',
    'profiles.delete': 'Xoá profile',
    'profiles.edit': 'Sửa cài đặt profile',
    'profiles.started': 'Đã mở browser',
    'profiles.startedVia': 'Đã mở browser qua {ip}',
    'profiles.stopped': 'Đã dừng',
    'profiles.engineErrorToast': 'Engine lỗi, giữ dữ liệu cũ',
    'profiles.copiedRange': 'Đã sao chép vùng chọn (dán được vào Excel)',
    'profiles.copiedRows': 'Đã sao chép {n} dòng kèm tiêu đề',
    'profiles.createTitle': 'Tạo profile {name}',
    'profiles.name': 'Tên',
    'profiles.namePlaceholder': 'Ví dụ: Shop 01',
    'profiles.os': 'Hệ điều hành cần giả lập',
    'profiles.fpOnce': 'Fingerprint được sinh một lần và giữ nguyên cho profile này.',
    'profiles.createProxy': 'Proxy',
    'profiles.createProxyHint': 'Thêm proxy ở trang Proxy. Có thể đổi sau trong Sửa.',
    'profiles.createEdit': 'Tạo và mở cài đặt',
    'profiles.creating': 'Đang tạo…',
    'profiles.created': 'Đã tạo profile {name}',
    'profiles.deleteTitle': 'Xoá profile “{name}”?',
    'profiles.deleteBodyTrash': 'Profile được chuyển vào Thùng rác và xoá hẳn sau {days} ngày. Trong thời gian đó bạn có thể khôi phục cùng toàn bộ dữ liệu.',
    'profiles.trash': 'Thùng rác',
    'profiles.trashTitle': 'Các profile đã xoá vẫn còn khôi phục được',
    'profiles.trashCount': 'Thùng rác ({n})',
    'profiles.trashEmpty': 'Thùng rác trống.',
    'profiles.trashInfo': 'Profile đã xoá được giữ ở đây {days} ngày rồi xoá hẳn.',
    'profiles.trashOff': 'Thùng rác đang tắt: profile bị xoá ngay khi xoá.',
    'profiles.trashDays': 'Giữ trong (ngày, 0 = tắt)',
    'profiles.trashDeleted': 'xoá {ago}',
    'profiles.trashLeft': 'còn {n} ngày',
    'profiles.trashLeftSoon': 'còn chưa đến 1 ngày',
    'profiles.restore': 'Khôi phục',
    'profiles.restored': 'Đã khôi phục {name}',
    'profiles.purge': 'Xoá vĩnh viễn',
    'profiles.purgeTitle': 'Xoá vĩnh viễn “{name}”?',
    'profiles.purgeBody': 'Fingerprint và toàn bộ dữ liệu browser của profile sẽ bị xoá khỏi máy, không khôi phục được.',
    'profiles.purged': 'Đã xoá vĩnh viễn {name}',
    'profiles.emptyTrash': 'Dọn thùng rác',
    'profiles.emptyTrashTitle': 'Dọn sạch thùng rác?',
    'profiles.emptyTrashBody': 'Cả {n} profile trong thùng rác sẽ bị xoá vĩnh viễn cùng dữ liệu, không hoàn tác được.',
    'profiles.emptied': 'Đã dọn thùng rác',
    'profiles.deleteBody': 'Fingerprint và toàn bộ dữ liệu browser (cookie, đăng nhập, lịch sử) của profile sẽ bị xoá khỏi máy, không khôi phục được.',
    'profiles.deleteRunning': 'Profile đang chạy sẽ được dừng trước.',
    'profiles.deleting': 'Đang xoá…',
    'profiles.deleted': 'Đã xoá {name}',
    'profiles.status.running': 'đang chạy',
    'profiles.status.crashed': 'bị lỗi',
    'profiles.lease': 'agent {holder} đang giữ',
    'profiles.status.stopped': 'dừng',
    'profiles.activity.running': 'chạy {ago}',
    'profiles.byIp': 'theo IP',
    'profiles.notYet': 'chưa có',
    'profiles.group.profile': 'Profile',
    'profiles.group.proxy': 'Proxy',
    'profiles.group.region': 'Vùng',
    'profiles.group.fingerprint': 'Fingerprint',
    'profiles.group.data': 'Dữ liệu ở máy',
    'profiles.col.name': 'Tên',
    'profiles.col.status': 'Trạng thái',
    'profiles.col.id': 'Profile ID',
    'profiles.col.activity': 'Hoạt động',
    'profiles.col.os': 'OS',
    'profiles.col.proxy': 'Proxy',
    'profiles.col.type': 'Loại',
    'profiles.col.exitIp': 'IP ra',
    'profiles.col.localPort': 'Local port',
    'profiles.col.country': 'Quốc gia',
    'profiles.col.timezone': 'Timezone',
    'profiles.col.language': 'Ngôn ngữ',
    'profiles.col.browser': 'Browser',
    'profiles.col.resolution': 'Độ phân giải',
    'profiles.col.path': 'Đường dẫn',
    'profiles.col.size': 'Dung lượng',
    'profiles.col.notes': 'Ghi chú',
    'profiles.notesPlaceholder': 'Bấm đúp để thêm ghi chú',
    'profiles.notesEditHint': 'Enter để lưu · Esc để huỷ',
    'profiles.notesSaved': 'Đã lưu ghi chú',
    'profiles.pin': 'Ghim lên đầu',
    'profiles.unpin': 'Bỏ ghim',
    'profiles.more': 'Thêm thao tác',
    'profiles.failedStart': 'mở không được',
    'profiles.cols': 'Cột',
    'profiles.colsTitle': 'Chọn các cột cần hiện',
    'profiles.cols.simple': 'Gọn',
    'profiles.cols.all': 'Tất cả',
    'profiles.guard.title': 'Mở “{name}”?',
    'profiles.guard.noProxy': 'Chưa có proxy: profile sẽ mở bằng IP thật của bạn.',
    'profiles.guard.unchecked': 'Proxy chưa được kiểm tra: có thể đã chết hoặc chậm. Kiểm tra trước, hoặc cứ mở.',
    'profiles.guard.checkStart': 'Kiểm tra rồi mở',
    'profiles.guard.anyway': 'Cứ mở',
    'profiles.guard.dontAsk': 'Không hỏi lại trong phiên này',
    'profiles.guard.checkFailed': 'Proxy không phản hồi nên chưa mở profile: {msg}',
    'profiles.osHint': 'Chọn hệ điều hành mà các tài khoản của bạn thường dùng.',
    'profiles.ownIp': 'Profile này sẽ dùng IP của chính bạn.',
    'profiles.createStart': 'Tạo và mở',
    'profiles.createMany': 'Tạo nhiều…',
    'profiles.copyWs': 'Sao chép đoạn mã Playwright',
    'profiles.copiedSnippet': 'Đã sao chép đoạn Python có endpoint',
  },
});

{ // file-local scope: classic scripts share one global scope

/* ---------- formatting ---------- */
const osName = os => ({ mac: 'macOS', win: 'Windows', lin: 'Linux', android: 'Android' }[os] || os || '—');
const browserOf = ua => {
  const m = /Chrome\/(\d+)/.exec(ua || '') || /Firefox\/(\d+)/.exec(ua || '');
  return m ? (m[0].startsWith('Chrome') ? 'Chrome ' : 'Firefox ') + m[1] : '—';
};
const shortGpu = r => (r || '').replace(/^ANGLE \(/, '').replace(/, Unspecified Version\)$/, '').replace(/ANGLE Metal Renderer: /, '').replace(/\)$/, '');
const langOf = l => (l || '').split(',')[0] || '—';
const yn = v => v === undefined || v === null ? '—' : v ? '✓' : '✗';
const tsvCell = v => /[\t\n"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
const proxyLabel = x => '#' + x.id + ' ' + (x.name && x.name !== x.label ? x.name + ' · ' : '') + x.label;

/* ---------- columns ----------
   g: group label key (marks the first column of a group) · h: header key (t()) or literal (raw: true)
   w: width px · cls: cell class · v: raw value (search / copy / title) · k: special rendering (template) */
const tzOf = p => p.timezone || p.assigned?.geo?.timezone || (p.timezoneByIp ? t('profiles.byIp') : '—');
const storageCol = key => ({ h: key, raw: true, k: 'yn', get: p => p.fp?.storage?.[key], v: p => yn(p.fp?.storage?.[key]) });

const ALL = [
  { id: 'name', lock: true, h: 'profiles.col.name', w: 170, k: 'name', v: p => p.name },
  { id: 'status', simple: true, g: 'profiles.group.profile', h: 'profiles.col.status', w: 132, k: 'status', v: p => (p.crashed && !p.running ? t('profiles.status.crashed') : t(p.running ? 'profiles.status.running' : 'profiles.status.stopped')) + (p.lease ? ' · ' + t('profiles.lease', { holder: p.lease.holder }) : '') },
  { id: 'tags', simple: true, h: 'org.col.tags', w: 170, k: 'tags', v: p => CM.orgText.tags(p) },
  { id: 'group', simple: true, h: 'org.col.group', w: 120, k: 'group', v: p => CM.orgText.group(p) },
  { id: 'notes', simple: true, h: 'profiles.col.notes', w: 220, k: 'notes', v: p => p.notes || '' },
  { id: 'pid', h: 'profiles.col.id', w: 210, cls: 'mono', v: p => p.id },
  { id: 'activity', simple: true, h: 'profiles.col.activity', w: 112, s: p => p.running ? Date.now() : Date.parse(p.lastActivity) || 0, v: p => p.running ? t('profiles.activity.running', { ago: fmt.ago(p.running.startedAt) }) : fmt.ago(p.lastActivity) },
  { id: 'os', h: 'profiles.col.os', w: 80, v: p => osName(p.os) },
  { id: 'proxy', simple: true, g: 'profiles.group.proxy', h: 'profiles.col.proxy', w: 250, k: 'proxy', v: p => p.assigned ? proxyLabel(p.assigned) : t('proxies.none') },
  { id: 'type', h: 'profiles.col.type', w: 84, k: 'type', v: p => t(p.assigned ? 'profiles.own' : 'profiles.no') },
  { id: 'exitIp', h: 'profiles.col.exitIp', w: 140, cls: 'mono', v: p => p.assigned ? (p.assigned.geo?.ip || '?') : '—' },
  { id: 'localPort', h: 'profiles.col.localPort', w: 140, cls: 'mono', v: p => p.assigned?.port ? '127.0.0.1:' + p.assigned.port : '—' },
  { id: 'check', dep: 'proxy', h: '', w: 34, k: 'check', cls: '!px-1 !text-center', v: () => '' },
  { id: 'country', simple: true, g: 'profiles.group.region', h: 'profiles.col.country', w: 140, k: 'geo', v: p => p.assigned?.geo ? p.assigned.geo.country : '—' },
  { id: 'timezone', h: 'profiles.col.timezone', w: 150, cls: 'mono', v: tzOf },
  { id: 'language', h: 'profiles.col.language', w: 80, v: p => p.settings?.locale || langOf(p.fp?.language) },
  { id: 'browser', g: 'profiles.group.fingerprint', h: 'profiles.col.browser', w: 100, v: p => browserOf(p.fp?.userAgent) },
  { id: 'resolution', h: 'profiles.col.resolution', w: 104, cls: 'num', v: p => p.fp?.resolution || '—' },
  { id: 'dpr', h: 'DPR', raw: true, w: 52, cls: 'num', v: p => p.fp?.dpr ?? '—' },
  { id: 'cpu', h: 'CPU', raw: true, w: 52, cls: 'num', v: p => p.fp?.cpu ?? '—' },
  { id: 'ram', h: 'RAM', raw: true, w: 64, cls: 'num', v: p => p.fp ? (p.fp.ram ?? '—') + ' GB' : '—' },
  { id: 'gpu', h: 'GPU', raw: true, w: 190, v: p => p.fp ? shortGpu(p.fp.webglRenderer) || p.fp.webglVendor || '—' : '—' },
  { id: 'canvas', h: 'Canvas', raw: true, w: 70, v: p => p.fp?.noise?.canvas || '—' },
  { id: 'webgl', h: 'WebGL', raw: true, w: 70, v: p => p.fp?.noise?.webgl || '—' },
  { id: 'audio', h: 'Audio', raw: true, w: 70, v: p => p.fp?.noise?.audio || '—' },
  { id: 'rects', h: 'Rects', raw: true, w: 70, v: p => p.fp?.noise?.rects || '—' },
  { id: 'webrtc', h: 'WebRTC', raw: true, w: 84, v: p => p.fp?.webrtc || p.settings?.webrtc || '—' },
  { id: 'fonts', h: 'Fonts', raw: true, w: 60, cls: 'num', v: p => p.fp?.fonts ?? '—' },
  { id: 'ua', h: 'User-Agent', raw: true, w: 260, cls: 'mono', v: p => p.fp?.userAgent || '—' },
  { id: 'path', g: 'profiles.group.data', h: 'profiles.col.path', w: 300, cls: 'mono', v: p => p.path.dir },
  { id: 'reveal', dep: 'path', h: '', w: 34, k: 'reveal', cls: '!px-1 !text-center', v: () => '' },
  { id: 'size', h: 'profiles.col.size', w: 92, cls: 'num', s: p => p.path.sizeBytes, v: p => p.path.exists ? fmt.size(p.path.sizeBytes) : t('profiles.notYet') },
  { id: 'st-session', w: 66, ...storageCol('session') },
  { id: 'st-local', w: 56, ...storageCol('local') },
  { id: 'st-history', w: 64, ...storageCol('history') },
  { id: 'st-passwords', w: 84, ...storageCol('passwords') },
  { id: 'ws', k: 'ws', h: 'ws', raw: true, hf: o => (o?.wsProtocol || 'Playwright') + ' (ws)', w: 280, cls: 'mono', v: p => p.running?.ws || '—' },
];
const OSES = [{ k: 'win', t: 'Windows' }, { k: 'mac', t: 'macOS' }, { k: 'lin', t: 'Linux' }];
const FILTERS = ['all', 'running', 'own', 'none'];

// Every column belongs to the group announced by the nearest earlier `g` (the Name column has none).
{ let cur = null; ALL.forEach(c => { if (c.g) cur = c.g; c.gk = c.id === 'name' ? null : cur; }); }
const SIMPLE = ALL.filter(c => c.simple || c.lock).map(c => c.id);
const ALL_IDS = ALL.map(c => c.id);
const CHOOSABLE = ALL.filter(c => !c.lock && !c.dep);
const COLS_KEY = 'cm.cols', PINS_KEY = 'cm.pins';
const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (_) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode: keep it in memory */ } };
// "System to imitate" starts on the machine the user is sitting at.
const hostOs = () => { const s = navigator.platform || ''; return /mac|iphone|ipad/i.test(s) ? 'mac' : /win/i.test(s) ? 'win' : /linux|x11/i.test(s) ? 'lin' : 'win'; };
// Session-wide "don't ask again" for the pre-launch guard.
let guardOff = false;
const playwrightSnippet = ws => `from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.firefox.connect("${ws}")
    page = browser.contexts[0].pages[0] if browser.contexts and browser.contexts[0].pages else browser.new_page()
    page.goto("https://example.com")
`;

CM.pages.profiles = {
  setup() {
    const { reactive, ref, computed, nextTick, onMounted, onUnmounted } = Vue;
    const o = ref(null);
    const busy = reactive({});
    const q = ref(''), filter = ref('all'), refreshing = ref(false), sheet = ref(null);
    // column chooser (kept in localStorage `cm.cols`): a list of column ids, Simple by default
    const stored = lsGet(COLS_KEY, null);
    const colIds = ref(Array.isArray(stored) ? stored.filter(id => ALL_IDS.includes(id)) : SIMPLE);
    const colMenu = ref(false), colRoot = ref(null);
    const cols = computed(() => {
      const on = new Set([...colIds.value, 'name']);
      let prev = null;
      return ALL.filter(c => on.has(c.id) || (c.dep && on.has(c.dep))).map(c => {
        const first = !!c.gk && c.gk !== prev; prev = c.gk;
        return { ...c, g: first ? c.gk : undefined };
      });
    });
    const lastC = computed(() => cols.value.length - 1);
    const GROUPS = computed(() => {
      const out = [];
      cols.value.forEach((c, i) => {
        if (!c.g) return;
        let n = 1; while (cols.value[i + n] && !cols.value[i + n].g && cols.value[i + n].gk) n++;
        out.push({ g: c.g, n });
      });
      return out;
    });
    const colOn = id => colIds.value.includes(id);
    const setCols = ids => { colIds.value = ids; lsSet(COLS_KEY, ids); sel.a = sel.f = null; };
    const toggleCol = id => setCols(colOn(id) ? colIds.value.filter(x => x !== id) : [...colIds.value, id]);
    const preset = k => setCols(k === 'all' ? [...ALL_IDS] : [...SIMPLE]);
    const presetOn = k => { const have = new Set(colIds.value), want = k === 'all' ? ALL_IDS : SIMPLE; return want.every(id => have.has(id)) && have.size === want.length; };
    const colGroups = CHOOSABLE.reduce((a, c) => { const g = a.find(x => x.g === c.gk); g ? g.cols.push(c) : a.push({ g: c.gk, cols: [c] }); return a; }, []);
    // selection: a = anchor cell, f = focus cell, each {id, c}; by id so it survives data refreshes
    const sel = reactive({ a: null, f: null, drag: false });
    // organization (components/org.js): tags/group/OS filters, sort, checkbox selection, saved views, bulk actions
    const manage = ref(false);
    const orgx = CM.useOrg({ q, filter, rows: () => view.value, profiles: () => o.value?.profiles });

    /* ---------- data ---------- */
    let px;
    async function load(forceRefresh) {
      // A proxy dropdown is open: do not re-render under it (it would close).
      if (!forceRefresh && (document.activeElement?.tagName === 'SELECT' || ne.id)) return;
      try {
        const [ov] = await Promise.all([api('/api/overview'), px.fetchProxies(), orgx.loadOrg()]);
        o.value = ov;
        if (forceRefresh) ov.apiError ? toast(t('profiles.engineErrorToast'), true) : toast(t('common.updated'));
      } catch (e) { toast(t('common.loadFailed', { msg: e.message }), true); }
    }
    px = useProxies({ load });

    const pn = computed(() => o.value?.provider || 'Camoufox');
    const runCount = computed(() => o.value ? o.value.profiles.filter(p => p.running).length : 0);
    const raw = (c, p) => String(c.v(p));
    const head = c => c.hf ? c.hf(o.value) : c.raw ? c.h : (c.h ? t(c.h) : '');
    const hint = computed(() => fmt.engineHint(o.value));
    const hintDetail = computed(() => fmt.engineDetail(o.value));
    // Settings starts the install on arrival (#/settings/install); while one runs, just open its log.
    const goInstall = () => { location.hash = '#/settings/install'; };
    const goLog = () => { location.hash = '#/settings'; };

    const pins = ref(lsGet(PINS_KEY, []));
    const pinSet = computed(() => new Set(Array.isArray(pins.value) ? pins.value : []));
    const togglePin = id => { pins.value = pinSet.value.has(id) ? pins.value.filter(x => x !== id) : [...pins.value, id]; lsSet(PINS_KEY, pins.value); };
    const view = computed(() => {
      if (!o.value) return [];
      const needle = q.value.toLowerCase();
      const rows = orgx.sortRows(orgx.filterRows(o.value.profiles), cols.value);
      // pinned rows first, the chosen order kept inside each half
      const pinned = rows.filter(p => pinSet.value.has(p.id));
      return (pinned.length ? [...pinned, ...rows.filter(p => !pinSet.value.has(p.id))] : rows).filter(p => {
        if (filter.value === 'running' && !p.running) return false;
        if (filter.value === 'own' && !p.assigned) return false;
        if (filter.value === 'none' && p.assigned) return false;
        return !needle || ALL.some(c => raw(c, p).toLowerCase().includes(needle));
      });
    });
    const hasFilters = computed(() => !!(q.value || filter.value !== 'all' || orgx.filtering.value));
    const clearAllFilters = () => { q.value = ''; filter.value = 'all'; orgx.clearFilters(); };

    /* ---------- cell selection & copy, spreadsheet style ---------- */
    const rowOf = id => view.value.findIndex(p => p.id === id);
    const rect = computed(() => {
      if (!sel.a || !sel.f) return null;
      const r0 = rowOf(sel.a.id), r1 = rowOf(sel.f.id);
      if (r0 < 0 || r1 < 0) return null;
      return { r0: Math.min(r0, r1), r1: Math.max(r0, r1), c0: Math.min(sel.a.c, sel.f.c), c1: Math.max(sel.a.c, sel.f.c) };
    });
    const cur = computed(() => sel.f ? { r: rowOf(sel.f.id), c: sel.f.c } : null);
    const cellState = (r, c) => {
      const R = rect.value;
      return { sel: !!R && r >= R.r0 && r <= R.r1 && c >= R.c0 && c <= R.c1, cur: cur.value?.r === r && cur.value?.c === c };
    };

    function setSel(r, c, extend) {
      const p = view.value[r]; if (!p) return;
      c = Math.max(0, Math.min(lastC.value, c));
      sel.f = { id: p.id, c };
      if (!extend || !sel.a) sel.a = { ...sel.f };
      nextTick(() => sheet.value?.querySelector(`tbody tr:nth-child(${r + 1}) td:nth-child(${c + 2})`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
    }
    const selectRow = r => {
      const id = view.value[r].id;
      sel.a = { id, c: 0 }; sel.f = { id, c: lastC.value }; sheet.value.focus();
    };
    const down = (e, r, c) => {
      if (e.target.closest('select,button,input')) return;
      e.preventDefault(); sheet.value.focus();
      setSel(r, c, e.shiftKey); sel.drag = true;
    };
    const over = (r, c) => { if (sel.drag) setSel(r, c, true); };
    const up = () => { sel.drag = false; };

    function tsv(rows, c0, c1, withHead) {
      const cs = cols.value.slice(c0, c1 + 1).filter(c => c.h); // skip button columns
      const lines = rows.map(p => cs.map(c => tsvCell(raw(c, p))).join('\t'));
      if (withHead) lines.unshift(cs.map(head).join('\t'));
      return lines.join('\n');
    }
    function selectedText() {
      const R = rect.value; if (!R) return null;
      if (R.r0 === R.r1 && R.c0 === R.c1) return raw(cols.value[R.c0], view.value[R.r0]);
      return tsv(view.value.slice(R.r0, R.r1 + 1), R.c0, R.c1, false);
    }
    function flash() {
      sheet.value.querySelectorAll('td.sel').forEach(td => { td.classList.remove('flash'); void td.offsetWidth; td.classList.add('flash'); });
    }
    const dbl = e => {
      if (e.target.closest('select,button,input')) return;
      const s = selectedText();
      if (s != null) { navigator.clipboard.writeText(s); flash(); toast(t('common.copied')); }
    };
    function onKey(e) {
      if (e.target !== sheet.value || !sel.f) return;
      const r = rowOf(sel.f.id), c = sel.f.c;
      const mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], Tab: [0, e.shiftKey ? -1 : 1] }[e.key];
      if (mv) { e.preventDefault(); setSel(Math.max(0, Math.min(view.value.length - 1, r + mv[0])), c + mv[1], e.shiftKey && e.key !== 'Tab'); return; }
      if ((e.metaKey || e.ctrlKey) && e.key === 'a') {
        e.preventDefault();
        if (view.value.length) { sel.a = { id: view.value[0].id, c: 0 }; sel.f = { id: view.value.at(-1).id, c: lastC.value }; }
        return;
      }
      if (e.key === 'Escape') sel.a = sel.f = null;
    }
    // ⌘C or Edit → Copy: copy the selection as TSV
    function onCopy(e) {
      if (document.activeElement !== sheet.value) return;
      const s = selectedText(); if (s == null) return;
      e.clipboardData.setData('text/plain', s); e.preventDefault(); flash();
      toast(s.includes('\t') || s.includes('\n') ? t('profiles.copiedRange') : t('common.copied'));
    }
    const copyAll = () => {
      navigator.clipboard.writeText(tsv(view.value, 0, lastC.value, true));
      toast(t('profiles.copiedRows', { n: view.value.length }));
    };

    /* ---------- actions ---------- */
    async function refresh() {
      refreshing.value = true;
      await load(true);
      refreshing.value = false;
    }
    // A failed start leaves a red "failed to start" badge (error as tooltip) until the next start.
    const failed = reactive({});
    async function act(name, id) {
      busy[id] = true;
      if (name === 'start') delete failed[id];
      try {
        const r = await api(`/api/profiles/${id}/${name}`, { method: 'POST' });
        toast(name === 'start' ? (r.geo?.ip ? t('profiles.startedVia', { ip: r.geo.ip }) : t('profiles.started')) : t('profiles.stopped'));
      } catch (e) { if (name === 'start') failed[id] = e.message; toast(e.message, true); }
      busy[id] = false; load();
    }

    /* ---------- pre-launch guard: no proxy, or a proxy that was never checked ---------- */
    const guard = reactive({ p: null, dont: false, busy: false });
    const guardKind = p => !p.assigned ? 'noProxy' : !p.assigned.geo ? 'unchecked' : null;
    function startRow(p) {
      const kind = guardKind(p);
      if (!kind || guardOff) return act('start', p.id);
      guard.p = p; guard.dont = false; guard.busy = false;
    }
    function guardGo(checkFirst) {
      const p = guard.p; if (!p) return;
      if (guard.dont) guardOff = true;
      if (!checkFirst) { guard.p = null; return act('start', p.id); }
      guard.busy = true;
      api(`/api/proxies/${p.assigned.id}/check`, { method: 'POST' })
        .then(() => { guard.p = null; guard.busy = false; return act('start', p.id); })
        .catch(e => { guard.busy = false; guard.p = null; toast(t('profiles.guard.checkFailed', { msg: e.message }), true); load(); });
    }

    /* ---------- row "more" menu (position: fixed, so the scrolling table does not clip it) ---------- */
    const menu = reactive({ id: null, x: 0, y: 0 });
    const menuP = computed(() => (menu.id && o.value?.profiles.find(p => p.id === menu.id)) || null);
    function openMenu(p, e) {
      if (menu.id === p.id) { menu.id = null; return; }
      const r = e.currentTarget.getBoundingClientRect();
      menu.id = p.id; menu.x = Math.max(8, Math.min(window.innerWidth - 208, r.right - 200)); menu.y = r.bottom + 4;
      if (menu.y + 260 > window.innerHeight) menu.y = Math.max(8, r.top - 4 - 250);
      nextTick(() => document.querySelector('#row-menu button:not(:disabled)')?.focus());
    }
    const menuDo = fn => { const p = menuP.value; menu.id = null; if (p) fn(p); };
    const menuAway = e => { if (menu.id && !e.target.closest('#row-menu,[data-more]')) menu.id = null; };
    const menuKey = e => { if (e.key === 'Escape') { menu.id = null; colMenu.value = false; } };
    const colAway = e => { if (colMenu.value && colRoot.value && !colRoot.value.contains(e.target)) colMenu.value = false; };

    /* ---------- notes: double-click a cell to edit, Enter saves, Esc cancels ---------- */
    const ne = reactive({ id: null, val: '' });
    function noteEdit(p) { ne.id = p.id; ne.val = p.notes || ''; nextTick(() => document.getElementById('note-edit')?.focus()); }
    async function noteSave(p) {
      if (ne.id !== p.id) return;
      const val = ne.val.trim().slice(0, 2000);
      ne.id = null;
      if (val === (p.notes || '')) return;
      try {
        // PUT replaces the whole document, so send the settings back unchanged
        await api(`/api/profiles/${p.id}`, { method: 'PUT', body: JSON.stringify({ name: p.name, notes: val, settings: p.settings }) });
        toast(t('profiles.notesSaved'));
      } catch (e) { toast(e.message, true); }
      load();
    }
    const notePreview = n => n.length > 40 ? n.slice(0, 40).trimEnd() + '…' : n;
    function copySnippet(p) {
      navigator.clipboard.writeText(playwrightSnippet(p.running.ws));
      toast(t('profiles.copiedSnippet'));
    }
    const reveal = p => api(`/api/profiles/${p.id}/reveal`, { method: 'POST' }).catch(err => toast(err.message, true));

    const dlg = reactive({ open: false, name: '', os: 'win', proxyId: '', proxyLine: '', busy: false });
    const del = reactive({ p: null, busy: false });
    // CM-3.1 trash: list + retention, dialog, confirm (kind 'one' with p, or 'all')
    const trash = reactive({ open: false, days: 7, items: [], busy: false, confirm: null });
    async function loadTrash() {
      try { const r = await api('/api/profiles/trash'); trash.days = r.days; trash.items = r.profiles; } catch (e) { /* keep the last list */ }
    }
    const openDel = p => { del.p = p; loadTrash(); };
    const daysLeft = it => trash.days - Math.floor((Date.now() - Date.parse(it.deletedAt)) / 86400000);
    const leftText = it => { const n = daysLeft(it); return n <= 0 ? t('profiles.trashLeftSoon') : t('profiles.trashLeft', { n }); };
    async function trashAct(fn) {
      trash.busy = true;
      try { await fn(); } catch (e) { toast(e.message, true); }
      trash.busy = false; trash.confirm = null; await loadTrash(); load();
    }
    const restore = it => trashAct(async () => {
      await api(`/api/profiles/${it.id}/restore`, { method: 'POST' });
      toast(t('profiles.restored', { name: it.name }));
    });
    const purge = it => trashAct(async () => {
      await api(`/api/profiles/${it.id}/purge`, { method: 'DELETE' });
      toast(t('profiles.purged', { name: it.name }));
    });
    const emptyTrash = () => trashAct(async () => {
      await api('/api/profiles/trash/empty', { method: 'POST' });
      toast(t('profiles.emptied'));
    });
    async function saveDays(e) {
      const n = Math.max(0, Math.min(365, parseInt(e.target.value, 10) || 0));
      try { await api('/api/settings', { method: 'PUT', body: JSON.stringify({ trashDays: n }) }); trash.days = n; } catch (err) { toast(err.message, true); }
      e.target.value = trash.days;
    }
    const edit = reactive({ id: null });
    const editing = computed(() => (edit.id && o.value?.profiles.find(p => p.id === edit.id)) || null);
    const cookies = reactive({ id: null }); // cookies dialog (components/cookies.js)
    const cookiesFor = computed(() => (cookies.id && o.value?.profiles.find(p => p.id === cookies.id)) || null);
    const nameInput = ref(null);
    // First proxy that is checked (has a geo) and not used by any profile yet; none → own IP.
    const freeProxy = () => px.proxies.value.find(x => x.geo && !x.usedBy);
    const openCreate = () => { dlg.open = true; dlg.name = ''; dlg.os = hostOs(); dlg.proxyId = freeProxy() ? String(freeProxy().id) : ''; dlg.proxyLine = ''; nextTick(() => nameInput.value?.focus()); };
    const createMany = () => { dlg.open = false; location.hash = '#/templates'; };
    // The new row is scrolled into view and washed with the accent colour for 2 s.
    const fresh = ref(null); let freshTimer;
    function flashRow(id) {
      fresh.value = id; clearTimeout(freshTimer); freshTimer = setTimeout(() => { fresh.value = null; }, 2000);
      nextTick(() => nextTick(() => sheet.value?.querySelector(`tr[data-id="${id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })));
    }
    // `andStart`: start the browser right after creating it.
    async function create(andStart) {
      if (!dlg.name.trim() || dlg.busy) return;
      dlg.busy = true;
      let p = null;
      try {
        // A new proxy is saved first, so a bad line stops before the profile is created.
        const proxyId = dlg.proxyId === 'new' ? await proxyFromLine(dlg.proxyLine) : dlg.proxyId === '' ? null : Number(dlg.proxyId);
        p = await api('/api/profiles', { method: 'POST', body: JSON.stringify({ name: dlg.name.trim(), os: dlg.os }) });
        if (proxyId !== null) {
          await api(`/api/profiles/${p.id}/assign`, { method: 'POST', body: JSON.stringify({ proxyId }) });
          api(`/api/proxies/${proxyId}/check`, { method: 'POST' }).then(() => load()).catch(err => toast(t('proxies.failed', { msg: err.message }), true));
        }
        toast(t('profiles.created', { name: p.name }));
        dlg.open = false;
      } catch (e) { toast(e.message, true); }
      dlg.busy = false;
      await load();
      if (p) {
        // a filter could hide the new row
        if (q.value || filter.value !== 'all' || orgx.filtering.value) clearAllFilters();
        flashRow(p.id);
        if (andStart === true) act('start', p.id);
      }
    }
    async function remove() {
      const p = del.p; if (!p) return;
      del.busy = true; busy[p.id] = true;
      try {
        await api(`/api/profiles/${p.id}`, { method: 'DELETE' });
        toast(t('profiles.deleted', { name: p.name }));
        del.p = null;
      } catch (e) { toast(e.message, true); }
      del.busy = false; busy[p.id] = false; load(); loadTrash();
    }

    const xfer = reactive({ exp: null, clone: null }); // components/transfer.js dialogs
    const tplx = reactive({ ext: null, save: null });  // pages/templates.js: profile extensions / save as template

    let timer;
    onMounted(() => {
      load(); loadTrash();
      document.addEventListener('mousedown', menuAway); document.addEventListener('mousedown', colAway); document.addEventListener('keydown', menuKey);
      timer = setInterval(() => load(), 5000); // local state only
      document.addEventListener('mouseup', up);
      document.addEventListener('copy', onCopy);
    });
    onUnmounted(() => {
      clearInterval(timer);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('mousedown', menuAway); document.removeEventListener('mousedown', colAway); document.removeEventListener('keydown', menuKey);
      clearTimeout(freshTimer);
    });

    return {
      xfer, tplx, ...px, cols, GROUPS, colMenu, colRoot, colGroups, colOn, toggleCol, preset, presetOn, pins, pinSet, togglePin, failed, guard, guardKind, startRow, guardGo, menu, menuP, openMenu, menuDo, ne, noteEdit, noteSave, notePreview, copySnippet, fresh, createMany, FILTERS, OSES, o, pn, hint, hintDetail, goInstall, goLog, dlg, del, edit, editing, cookies, cookiesFor, nameInput, openCreate, create, remove, trash, openDel, leftText, restore, purge, emptyTrash, saveDays, head, busy, q, filter, refreshing, sheet,
      runCount, view, hasFilters, clearAllFilters, raw, orgx, manage, load, cellState, selectRow, down, over, dbl, onKey, copyAll, refresh, act, reveal, fmt,
    };
  },
  template: `<cm-page :title="t('nav.profiles')" :count="o ? o.profiles.length : null">
    <template #tools>
      <div class="search"><cm-icon name="search" :size="14"/><input v-model="q" :placeholder="t('profiles.search')" autocomplete="off"></div>
      <div class="seg" role="group" :aria-label="t('nav.profiles')">
        <button v-for="f in FILTERS" :key="f" type="button" :class="{ on: filter === f }" :aria-pressed="filter === f" @click="filter = f">{{ t('profiles.filter.' + f) }}</button>
      </div>
    </template>
    <template #actions>
      <span class="chip max-2xl:hidden"><span class="dot" :class="o ? (o.providerAvailable ? 'bg-ok' : 'bg-bad') : ''"></span>{{ o ? t(o.providerAvailable ? 'engine.ready' : 'engine.notReady', { name: pn }) : pn }}</span>
      <span class="chip max-2xl:hidden tabular-nums"><span class="dot" :class="o ? (o.proxyCount ? 'bg-ok' : 'bg-bad') : ''"></span>{{ t('profiles.proxyCount', { n: o ? o.proxyCount : 0 }) }}</span>
      <span class="chip tabular-nums"><span class="dot" :class="runCount ? 'bg-ok animate-pulse-ring' : ''"></span>{{ t('profiles.running', { n: runCount }) }}</span>
      <button type="button" class="icon-btn" @click="copyAll" :title="t('profiles.copyTableTitle')" :aria-label="t('profiles.copyTable')"><cm-icon name="copy" :size="16"/></button>
      <button type="button" class="icon-btn" :disabled="refreshing" @click="refresh" :title="t('profiles.refreshTitle')" :aria-label="t('common.refresh')">
        <span v-if="refreshing" class="spin"></span><cm-icon v-else name="refresh" :size="16"/>
      </button>
      <button type="button" class="icon-btn relative" @click="trash.open = true"
              :title="trash.items.length ? t('profiles.trashCount', { n: trash.items.length }) : t('profiles.trashTitle')"
              :aria-label="trash.items.length ? t('profiles.trashCount', { n: trash.items.length }) : t('profiles.trash')">
        <cm-icon name="trash" :size="16"/>
        <span v-if="trash.items.length" class="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-panel border border-line2 text-ink text-[10px] font-semibold leading-[14px] text-center tabular-nums">{{ trash.items.length > 99 ? '99+' : trash.items.length }}</span>
      </button>
      <div ref="colRoot" class="relative">
        <button type="button" class="icon-btn" :class="{ on: colMenu }" aria-haspopup="true" :aria-expanded="colMenu" :title="t('profiles.colsTitle')" :aria-label="t('profiles.cols')" @click="colMenu = !colMenu"><cm-icon name="sliders" :size="16"/></button>
        <div v-if="colMenu" class="mat-popover absolute right-0 top-full mt-2 w-[260px] max-w-[calc(100vw-24px)] max-h-[min(440px,calc(100vh-120px))] overflow-auto z-30 border border-line rounded-l p-2.5 flex flex-col gap-2 animate-pop" role="group" :aria-label="t('profiles.cols')">
          <div class="seg" role="group">
            <button type="button" :class="{ on: presetOn('simple') }" :aria-pressed="presetOn('simple')" @click="preset('simple')">{{ t('profiles.cols.simple') }}</button>
            <button type="button" :class="{ on: presetOn('all') }" :aria-pressed="presetOn('all')" @click="preset('all')">{{ t('profiles.cols.all') }}</button>
          </div>
          <div v-for="g in colGroups" :key="g.g">
            <div class="text-[10.5px] font-semibold text-faint px-1 pb-0.5">{{ t(g.g) }}</div>
            <label v-for="c in g.cols" :key="c.id" class="flex items-center gap-2 px-1 h-6 rounded-xs text-[12.5px] text-ink cursor-pointer hover:bg-hover">
              <input type="checkbox" class="m-0" :checked="colOn(c.id)" @change="toggleCol(c.id)">{{ c.hf ? c.h : c.raw ? c.h : t(c.h) }}
            </label>
          </div>
        </div>
      </div>
      <cm-transfer :export-profile="xfer.exp" :clone-profile="xfer.clone" @close-export="xfer.exp = null" @close-clone="xfer.clone = null" @changed="load()"/>
      <cm-sheets @changed="load()"/>
      <button v-if="o" type="button" class="btn btn-primary" :disabled="!o.providerAvailable" :title="o.providerAvailable ? t('profiles.newTitle') : hint" @click="openCreate">
        <cm-icon name="plus" :size="14"/> {{ t('profiles.new') }}
      </button>
    </template>

    <!-- Engine not installed (Camoufox is optional) -->
    <div v-if="o && !o.providerAvailable && o.providerHint" class="banner">
      <cm-icon name="alert" class="shrink-0 mt-0.5"/><div class="flex-1 min-w-0">
        <b>{{ t('profiles.engineNotReadyTitle', { name: pn }) }}</b> — {{ t('profiles.engineNotReadyBody') }}<br><span class="opacity-85">{{ hint }}</span>
        <details v-if="hintDetail" class="mt-1"><summary class="cursor-pointer text-xs">{{ t('profiles.engineDetails') }}</summary><code class="text-xs break-all">{{ hintDetail }}</code></details>
      </div>
      <button v-if="o.providerInstalling" type="button" class="btn" @click="goLog"><span class="spin"></span>{{ t('profiles.engineInstalling', { name: pn }) }} · {{ t('profiles.engineViewLog') }}</button>
      <button v-else type="button" class="btn btn-primary" @click="goInstall">{{ t('profiles.engineInstall', { name: pn }) }}</button>
    </div>
    <div v-if="o && o.apiError" class="banner bad">
      <cm-icon name="alert" class="shrink-0 mt-0.5"/><div><b>{{ t('profiles.engineError') }}</b><br><span class="opacity-85">{{ o.apiError }}</span></div>
    </div>

    <cm-setup-card/>
    <cm-org-bar :orgx="orgx" @manage="manage = true"/>
    <cm-org-bulk v-if="orgx.checkedIds.value.length" :orgx="orgx" :profiles="o ? o.profiles : []" :proxies="proxies" :provider-available="!!o?.providerAvailable" @done="load()"/>
    <cm-org-manage :open="manage" :orgx="orgx" @close="manage = false" @changed="load()"/>

    <div v-if="view.length" class="hidden min-[1100px]:block text-[11.5px] text-faint mb-2">
      <span v-html="t('profiles.hint', { shift: '<kbd>⇧</kbd>', cmdc: '<kbd>⌘C</kbd>' })"></span>
    </div>

    <!-- ===== spreadsheet ===== -->
    <div ref="sheet" tabindex="0" @keydown="onKey" class="card min-h-0 overflow-auto">
      <cm-empty v-if="o && !o.profiles.length" icon="users" :title="t('profiles.emptyTitle')" :body="t('profiles.emptyBody')">
        <button type="button" class="btn btn-primary" :disabled="!o.providerAvailable" :title="o.providerAvailable ? t('profiles.newTitle') : hint" @click="openCreate">
          <cm-icon name="plus" :size="14"/> {{ t('profiles.new') }}
        </button>
      </cm-empty>
      <cm-empty v-else-if="o && !view.length" icon="search" :title="t('profiles.noMatch')" :body="t('profiles.noMatchBody')">
        <button v-if="hasFilters" type="button" class="btn" @click="clearAllFilters">{{ t('org.filter.clear') }}</button>
      </cm-empty>
      <table v-else class="grid-tbl">
        <colgroup>
          <col style="width:44px"><col v-for="c in cols" :style="{ width: c.w + 'px' }"><col style="width:196px">
        </colgroup>
        <thead>
          <tr class="g">
            <th class="s0"></th><th class="s1"></th>
            <th v-for="g in GROUPS" :colspan="g.n" class="gs">{{ t(g.g) }}</th>
            <th class="sr"></th>
          </tr>
          <tr class="h">
            <th class="s0 !px-1 !text-left"><input type="checkbox" class="align-middle m-0 mr-1" :checked="orgx.allChecked.value" :indeterminate.prop="orgx.someChecked.value && !orgx.allChecked.value" @change="orgx.toggleAll()" :title="t('org.selectAll')">#</th>
            <th v-for="(c, i) in cols" :class="[i === 0 ? 's1' : c.g ? 'gs' : '', c.h && c.k !== 'check' && c.k !== 'reveal' ? 'cursor-pointer select-none' : '']" :title="c.h && c.k !== 'check' && c.k !== 'reveal' ? head(c) + ' · ' + t('org.sort') : head(c)" @click="orgx.setSort(c)">
              <span class="inline-flex items-center gap-1">{{ head(c) }}<cm-icon v-if="c.h && orgx.sort.key === c.h" :name="orgx.sort.dir === 1 ? 'chevron-up' : 'chevron-down'" :size="12" class="text-accent"/></span>
            </th>
            <th class="sr"></th>
          </tr>
        </thead>
        <tbody>
          <template v-if="!o">
            <tr v-for="n in 3" :key="'sk' + n">
              <td class="s0 rn"><div class="skel w-5"></div></td>
              <td v-for="(c, i) in cols" :key="c.id" :class="[i === 0 ? 's1' : c.g ? 'gs' : '']"><div class="skel" :style="{ width: (35 + ((n * 19 + i * 13) % 45)) + '%' }"></div></td>
              <td class="sr"><div class="skel w-24"></div></td>
            </tr>
          </template>
          <tr v-else v-for="(p, r) in view" :key="p.id" :data-id="p.id" :class="[{ live: p.running }, 'group/row']">
            <td class="s0 rn !px-1 !text-left" :title="t('profiles.selectRow')" @mousedown.prevent="selectRow(r)">
              <input type="checkbox" class="align-middle m-0 mr-1" :checked="!!orgx.checked[p.id]" :title="t('org.selectRow')" @mousedown.stop @click.stop="orgx.toggle(p.id, $event)">{{ r + 1 }}
            </td>

            <td v-for="(c, i) in cols" :key="c.id"
                :class="[i === 0 ? 's1 c-name' : c.g ? 'gs' : '', c.cls, cellState(r, i)]"
                :title="raw(c, p)"
                @mousedown="down($event, r, i)" @mouseover="over(r, i)" @dblclick="c.k === 'notes' ? noteEdit(p) : dbl($event)"
                :style="fresh === p.id ? { background: 'color-mix(in srgb, var(--accent) 18%, var(--panel))' } : null">

              <span v-if="c.k === 'name'" class="inline-flex items-center gap-1 max-w-full">
                <button type="button" class="icon-btn !size-5 shrink-0 transition-opacity" :class="pinSet.has(p.id) ? 'on text-accent' : 'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100'" :aria-pressed="pinSet.has(p.id)" :title="pinSet.has(p.id) ? t('profiles.unpin') : t('profiles.pin')" :aria-label="pinSet.has(p.id) ? t('profiles.unpin') : t('profiles.pin')" @click="togglePin(p.id)"><cm-icon name="star" :size="13" :class="pinSet.has(p.id) ? 'fill-current' : ''"/></button>
                <span class="font-semibold truncate">{{ p.name }}</span>
              </span>

              <input v-else-if="c.k === 'notes' && ne.id === p.id" id="note-edit" class="input !h-6 !text-[12px] w-full" v-model="ne.val" maxlength="2000" autocomplete="off" :aria-label="t('profiles.col.notes')" :title="t('profiles.notesEditHint')"
                     @keydown.enter.prevent="noteSave(p)" @keydown.esc.stop.prevent="ne.id = null" @blur="noteSave(p)">
              <span v-else-if="c.k === 'notes'" :class="p.notes ? '' : 'text-faint'">{{ p.notes ? notePreview(p.notes) : '—' }}</span>

              <span v-else-if="c.k === 'ws'" class="inline-flex items-center gap-1 max-w-full">
                <button v-if="p.running?.ws" type="button" class="icon-btn !size-5 shrink-0" :title="t('profiles.copyWs')" :aria-label="t('profiles.copyWs')" @click="copySnippet(p)"><cm-icon name="copy" :size="13"/></button>
                <span class="truncate" :class="raw(c, p) === '—' ? 'text-faint' : ''">{{ raw(c, p) }}</span>
              </span>

              <cm-org-tags v-else-if="c.k === 'tags'" :id="p.id"/>

              <span v-else-if="c.k === 'group'" :class="orgx.groupOf(p.id) ? '' : 'text-faint'">{{ raw(c, p) }}</span>

              <span v-else-if="c.k === 'status'" class="inline-flex items-center gap-1.5" :title="p.crashed && !p.running ? p.crashed.detail : ''">
                <template v-if="p.crashed && !p.running">
                  <span class="badge bad"><span class="dot bg-bad !size-1.5"></span>{{ t('profiles.status.crashed') }}</span>
                  <span v-if="p.lease" class="text-muted text-[11.5px]">{{ t('profiles.lease', { holder: p.lease.holder }) }}</span>
                </template>
                <template v-else>
                  <span class="dot" :class="p.running ? 'bg-ok animate-pulse-ring' : ''"></span>
                  <span :class="p.running ? 'text-ink' : 'text-muted'">{{ raw(c, p) }}</span>
                  <span v-if="failed[p.id] && !p.running" class="badge bad" :title="failed[p.id]">{{ t('profiles.failedStart') }}</span>
                </template>
              </span>

              <select v-else-if="c.k === 'proxy'" :value="p.assigned ? p.assigned.id : ''" :disabled="!!p.running || !!busy[p.id]"
                      :title="p.running ? t('profiles.stopFirst') : t('profiles.chooseProxy')" @change="assign(p, $event)">
                <option value="">{{ noProxy() }}</option>
                <option v-for="x in proxies" :key="x.id" :value="x.id">#{{ x.id }} {{ x.label }}{{ x.geo ? ' · ' + x.geo.countryCode : '' }}</option>
              </select>

              <span v-else-if="c.k === 'type'">
                <span v-if="p.assigned" class="badge ok" :title="t('profiles.failClosed')">{{ t('profiles.own') }}</span>
                <span v-else class="badge warn">{{ t('profiles.no') }}</span>
              </span>

              <button v-else-if="c.k === 'check'" type="button" class="icon-btn !size-6" :class="{ invisible: !p.assigned }" :disabled="checking === p.assigned?.id" @click="check(p.assigned.id)" :title="t('profiles.checkProxy')" :aria-label="t('profiles.checkProxy')">
                <span v-if="checking === p.assigned?.id" class="spin"></span><cm-icon v-else name="refresh" :size="14"/>
              </button>

              <template v-else-if="c.k === 'geo'">
                <template v-if="p.assigned?.geo">{{ fmt.flag(p.assigned.geo.countryCode) }} {{ p.assigned.geo.country }}</template>
                <span v-else class="text-faint">—</span>
              </template>

              <button v-else-if="c.k === 'reveal'" type="button" class="icon-btn !size-6" :disabled="!p.path.exists" @click="reveal(p)" :title="t('profiles.reveal')" :aria-label="t('profiles.reveal')"><cm-icon name="folder" :size="14"/></button>

              <span v-else-if="c.k === 'yn'" class="inline-flex items-center">
                <span v-if="c.get(p) === undefined || c.get(p) === null" class="text-faint">—</span>
                <cm-icon v-else-if="c.get(p)" name="check" :size="14" :stroke="2" class="text-ok"/>
                <cm-icon v-else name="minus" :size="14" class="text-faint"/>
              </span>

              <span v-else :class="raw(c, p) === '—' ? 'text-faint' : ''">{{ raw(c, p) }}</span>
            </td>

            <td class="sr">
              <button v-if="p.running" type="button" class="btn btn-stop" :disabled="!!busy[p.id]" @click="act('stop', p.id)">
                <span v-if="busy[p.id]" class="spin"></span><template v-else><cm-icon name="stop" :size="11"/></template> {{ t('profiles.stop') }}
              </button>
              <button v-else type="button" class="btn btn-start" :disabled="!!busy[p.id] || !o.providerAvailable" :title="o.providerAvailable ? '' : hint" @click="startRow(p)">
                <span v-if="busy[p.id]" class="spin"></span><template v-else><cm-icon name="play" :size="12"/></template> {{ t('profiles.start') }}
              </button>
              <span class="row-acts ml-1.5">
                <button type="button" class="icon-btn !size-6" :disabled="!!busy[p.id]" :title="t('profiles.edit')" :aria-label="t('profiles.edit')" @click="edit.id = p.id"><cm-icon name="pencil" :size="15"/></button>
                <button type="button" data-more class="icon-btn !size-6" :class="{ on: menu.id === p.id }" :disabled="!!busy[p.id]" aria-haspopup="menu" :aria-expanded="menu.id === p.id" :title="t('profiles.more')" :aria-label="t('profiles.more')" @click="openMenu(p, $event)"><cm-icon name="more" :size="15"/></button>
                <span class="sep"></span>
                <button type="button" class="icon-btn !size-6 danger" :disabled="!!busy[p.id]" :title="t('profiles.delete')" :aria-label="t('profiles.delete')" @click="openDel(p)"><cm-icon name="trash" :size="15"/></button>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ===== create ===== -->
    <cm-dialog :open="dlg.open" :title="t('profiles.createTitle', { name: pn })" icon="user" :busy="dlg.busy" :width="440" @close="dlg.open = false">
      <form id="create-profile" class="flex flex-col gap-3" @submit.prevent="create">
        <cm-field :label="t('profiles.name')">
          <input ref="nameInput" class="input" v-model="dlg.name" maxlength="80" autocomplete="off" :placeholder="t('profiles.namePlaceholder')">
        </cm-field>
        <cm-field :label="t('profiles.os')" :hint="t('profiles.osHint') + ' ' + t('profiles.fpOnce')">
          <select class="input" v-model="dlg.os"><option v-for="x in OSES" :key="x.k" :value="x.k">{{ x.t }}</option></select>
        </cm-field>
        <cm-field :label="t('profiles.createProxy')" :hint="dlg.proxyId === '' ? '' : t('profiles.createProxyHint')">
          <select class="input" v-model="dlg.proxyId">
            <option value="">{{ noProxy() }}</option>
            <option v-for="x in proxies" :key="x.id" :value="String(x.id)">#{{ x.id }} {{ x.label }}{{ x.geo ? ' · ' + x.geo.countryCode : '' }}</option>
            <option value="new">{{ t('proxies.newOption') }}</option>
          </select>
        </cm-field>
        <div v-if="dlg.proxyId === ''" class="banner info !my-0"><cm-icon name="info" class="shrink-0 mt-0.5"/><div>{{ t('profiles.ownIp') }}</div></div>
        <cm-field v-if="dlg.proxyId === 'new'" :label="t('proxies.newLine')" :hint="t('proxies.newLineHint')">
          <input class="input mono" v-model="dlg.proxyLine" placeholder="1.2.3.4:8080:user:pass" autocomplete="off" spellcheck="false">
        </cm-field>
      </form>
      <template #footer>
        <button type="button" class="btn-plain btn mr-auto" :disabled="dlg.busy" @click="createMany">{{ t('profiles.createMany') }}</button>
        <button type="button" class="btn" :disabled="dlg.busy" @click="dlg.open = false">{{ t('common.cancel') }}</button>
        <button type="submit" form="create-profile" class="btn" :disabled="dlg.busy || !dlg.name.trim() || (dlg.proxyId === 'new' && !dlg.proxyLine.trim())">{{ t('common.create') }}</button>
        <button type="button" class="btn btn-primary" :disabled="dlg.busy || !dlg.name.trim() || (dlg.proxyId === 'new' && !dlg.proxyLine.trim())" @click="create(true)">
          <template v-if="dlg.busy"><span class="spin"></span> {{ t('profiles.creating') }}</template><template v-else>{{ t('profiles.createStart') }}</template>
        </button>
      </template>
    </cm-dialog>

    <!-- ===== edit (components/profile-form.js) ===== -->
    <cm-profile-form :open="!!editing" :profile="editing" @close="edit.id = null" @saved="load()"/>
    <cm-cookies :profile="cookiesFor" @close="cookies.id = null"/>
    <cm-tpl-dialogs :ext-profile="tplx.ext" :save-profile="tplx.save" @close-ext="tplx.ext = null" @close-save="tplx.save = null"/>

    <!-- ===== row "more" menu ===== -->
    <div v-if="menuP" id="row-menu" role="menu" class="mat-popover fixed z-40 w-[200px] border border-line rounded-l p-1 flex flex-col animate-pop" :style="{ left: menu.x + 'px', top: menu.y + 'px' }">
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full" @click="menuDo(p => xfer.exp = p)"><cm-icon name="download" :size="14"/> {{ t('transfer.export') }}</button>
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full" @click="menuDo(p => xfer.clone = p)"><cm-icon name="duplicate" :size="14"/> {{ t('transfer.clone') }}</button>
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full" :disabled="!!menuP.running" :title="menuP.running ? t('cookies.running') : ''" @click="menuDo(p => cookies.id = p.id)"><cm-icon name="cookie" :size="14"/> {{ t('cookies.title', { name: menuP.name }) }}</button>
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full" @click="menuDo(p => tplx.ext = p)"><cm-icon name="puzzle" :size="14"/> {{ t('tpl.prof.extBtn') }}</button>
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full" @click="menuDo(p => tplx.save = p)"><cm-icon name="star" :size="14"/> {{ t('tpl.prof.starTitle') }}</button>
      <div class="h-px bg-line my-1"></div>
      <button type="button" role="menuitem" class="btn btn-plain !justify-start !w-full !text-bad" @click="menuDo(p => openDel(p))"><cm-icon name="trash" :size="14"/> {{ t('profiles.delete') }}</button>
    </div>

    <!-- ===== pre-launch guard ===== -->
    <cm-dialog :open="!!guard.p" :title="guard.p ? t('profiles.guard.title', { name: guard.p.name }) : ''" icon="alert" :busy="guard.busy" :width="420" @close="guard.p = null">
      <div class="banner !my-0"><cm-icon name="alert" class="shrink-0 mt-0.5"/><div>{{ guard.p ? t('profiles.guard.' + guardKind(guard.p)) : '' }}</div></div>
      <label class="flex items-center gap-2 text-[12.5px] text-muted cursor-pointer"><input type="checkbox" class="m-0" v-model="guard.dont">{{ t('profiles.guard.dontAsk') }}</label>
      <template #footer>
        <button type="button" class="btn" :disabled="guard.busy" @click="guard.p = null">{{ t('common.cancel') }}</button>
        <button type="button" class="btn" :disabled="guard.busy" @click="guardGo(false)">{{ t('profiles.guard.anyway') }}</button>
        <button v-if="guard.p?.assigned" type="button" class="btn btn-primary" :disabled="guard.busy" @click="guardGo(true)"><span v-if="guard.busy" class="spin"></span> {{ t('profiles.guard.checkStart') }}</button>
      </template>
    </cm-dialog>

    <!-- ===== delete ===== -->
    <cm-dialog :open="!!del.p" :title="del.p ? t('profiles.deleteTitle', { name: del.p.name }) : ''" icon="trash" :busy="del.busy" @close="del.p = null">
      <p class="m-0 text-[13px] text-muted">{{ trash.days ? t('profiles.deleteBodyTrash', { days: trash.days }) : t('profiles.deleteBody') }}<template v-if="del.p?.running"> {{ t('profiles.deleteRunning') }}</template></p>
      <template #footer>
        <button type="button" class="btn" :disabled="del.busy" @click="del.p = null">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-danger" :disabled="del.busy" @click="remove">
          <template v-if="del.busy"><span class="spin"></span> {{ t('profiles.deleting') }}</template><template v-else>{{ t('common.delete') }}</template>
        </button>
      </template>
    </cm-dialog>

    <!-- ===== trash (CM-3.1) ===== -->
    <cm-dialog :open="trash.open" :title="t('profiles.trash')" icon="trash" :busy="trash.busy" :width="520" @close="trash.open = false">
      <p class="m-0 text-[13px] text-muted">{{ trash.days ? t('profiles.trashInfo', { days: trash.days }) : t('profiles.trashOff') }}</p>
      <cm-empty v-if="!trash.items.length" icon="trash" :title="t('profiles.trashEmpty')" class="!py-6"/>
      <div v-else class="kv max-h-[320px] overflow-auto">
        <div v-for="it in trash.items" :key="it.id" class="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-line last:border-b-0">
          <div class="flex-1 min-w-0">
            <div class="text-[13px] font-semibold text-ink truncate">{{ it.name }}</div>
            <div class="text-[11.5px] text-muted">{{ t('profiles.trashDeleted', { ago: fmt.ago(it.deletedAt) }) }} · {{ leftText(it) }}</div>
          </div>
          <button type="button" class="btn btn-sm" :disabled="trash.busy" @click="restore(it)"><cm-icon name="restore" :size="13"/> {{ t('profiles.restore') }}</button>
          <button type="button" class="icon-btn danger" :disabled="trash.busy" :title="t('profiles.purge')" :aria-label="t('profiles.purge')" @click="trash.confirm = { p: it }"><cm-icon name="trash" :size="15"/></button>
        </div>
      </div>
      <div class="kv">
        <label class="flex items-center justify-between gap-3 px-3.5 py-2 text-[13px] text-ink">
          <span>{{ t('profiles.trashDays') }}</span>
          <input type="number" min="0" max="365" class="input w-[76px] text-right tabular-nums" :value="trash.days" @change="saveDays">
        </label>
      </div>
      <template #footer>
        <button type="button" class="btn mr-auto" :disabled="trash.busy || !trash.items.length" @click="trash.confirm = { all: true }"><cm-icon name="trash" :size="14"/> {{ t('profiles.emptyTrash') }}</button>
        <button type="button" class="btn" @click="trash.open = false">{{ t('common.close') }}</button>
      </template>
    </cm-dialog>
    <cm-dialog :open="!!trash.confirm" icon="trash" :busy="trash.busy" :title="trash.confirm?.all ? t('profiles.emptyTrashTitle') : trash.confirm ? t('profiles.purgeTitle', { name: trash.confirm.p.name }) : ''" @close="trash.confirm = null">
      <p class="m-0 text-[13px] text-muted">{{ trash.confirm?.all ? t('profiles.emptyTrashBody', { n: trash.items.length }) : t('profiles.purgeBody') }}</p>
      <template #footer>
        <button type="button" class="btn" :disabled="trash.busy" @click="trash.confirm = null">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-danger" :disabled="trash.busy" @click="trash.confirm?.all ? emptyTrash() : purge(trash.confirm.p)">
          <span v-if="trash.busy" class="spin"></span><template v-else>{{ t('common.delete') }}</template>
        </button>
      </template>
    </cm-dialog>
  </cm-page>`,
};

} // end file-local scope
