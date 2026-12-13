/* Organization (phase 7): tags, groups, saved views, row selection and bulk actions.
   Used by pages/profiles.js:
   - CM.org              shared reactive data from GET /api/org (tags, groups, views, assignments);
                         column getters in profiles.js read it, so Tags / Group copy as text too.
   - CM.useOrg(ctx)      filters (search, status, tag, group, OS) as removable chips, sortable columns, checkbox
                         selection, saved views. ctx = { q, filter, rows: () => visible rows, profiles: () => all rows }
   - <cm-org-bar>        Filters popover (tag, group, OS, saved view) with a count badge, a chip per active filter,
                         "Select all N matching", and "manage tags & groups"
   - <cm-org-bulk>       toolbar for the checked rows: Start (count confirm + proxy guard), Stop, Proxy / Tags / Group
                         menus that apply at once and offer Undo, delete
   - <cm-org-tags>       tag chips of one profile
   - <cm-org-manage>     dialog to create / delete tags and create / rename / delete groups */

I18N.add({
  en: {
    'org.col.tags': 'Tags',
    'org.col.group': 'Group',
    'org.noGroup': 'No group',
    'org.view': 'View',
    'org.viewNone': 'All profiles',
    'org.viewSave': 'Save view',
    'org.viewSaveTitle': 'Save the current search, filters and sort as a view',
    'org.viewName': 'View name',
    'org.viewSaved': 'Saved view {name}',
    'org.viewDelete': 'Delete this view',
    'org.viewDeleted': 'Deleted view {name}',
    'org.filters': 'Filters',
    'org.filtersTitle': 'Filter profiles',
    'org.filter.tag': 'Tag',
    'org.filter.group': 'Group',
    'org.filter.os': 'OS',
    'org.filter.status': 'Status',
    'org.filter.search': 'Search',
    'org.filter.remove': 'Remove this filter',
    'org.filter.matching': '{n} of {total} profiles',
    'org.filter.anyTag': 'Any tag',
    'org.filter.anyGroup': 'Any group',
    'org.filter.anyOs': 'Any OS',
    'org.filter.noGroup': 'No group',
    'org.filter.clear': 'Clear filters',
    'org.manage': 'Tags & groups',
    'org.manageTitle': 'Tags and groups',
    'org.tags': 'Tags',
    'org.groups': 'Groups',
    'org.newTag': 'New tag',
    'org.newGroup': 'New group',
    'org.tagColor': 'Tag colour',
    'org.add': 'Add',
    'org.rename': 'Rename',
    'org.confirmDelete': 'Sure?',
    'org.noTags': 'No tags yet',
    'org.noGroups': 'No groups yet',
    'org.deleteTagHint': 'Deleting a tag removes it from every profile.',
    'org.deleteGroupHint': 'Deleting a group leaves its profiles without a group.',
    'org.created': 'Created {name}',
    'org.sort': 'Click to sort',
    'org.selectAll': 'Select all shown profiles',
    'org.selectAllMatching': 'Select all {n} matching',
    'org.selectRow': 'Select this profile (⇧ for a range)',
    'org.selected': '{n} selected',
    'org.clear': 'Clear selection',
    'org.bulk.start': 'Start',
    'org.bulk.stop': 'Stop',
    'org.bulk.delete': 'Delete',
    'org.bulk.startTitle': 'Start {n} profile{s}?',
    'org.bulk.startBody': 'Each profile opens its own browser window.',
    'org.bulk.proxy': 'Proxy',
    'org.bulk.tag': 'Tags',
    'org.bulk.group': 'Group',
    'org.bulk.apply': 'Apply',
    'org.bulk.chooseProxy': 'Choose proxy…',
    'org.bulk.pickTitle': 'Choose a proxy',
    'org.bulk.pickHint': 'It is assigned to all {n} selected profile{s} at once. Running profiles are skipped; the proxy applies at their next Start.',
    'org.bulk.pickSearch': 'Search proxies',
    'org.bulk.pickEmpty': 'No proxies yet.',
    'org.bulk.pickEmptyBody': 'Import a list on the Proxies page first.',
    'org.bulk.pickNoMatch': 'No proxy matches.',
    'org.bulk.goProxies': 'Go to Proxies',
    'org.bulk.assignOrder': 'Assign in order',
    'org.bulk.removeProxy': 'Remove proxy',
    'org.bulk.addTag': 'Add tag',
    'org.bulk.removeTag': 'Remove tag',
    'org.bulk.noTagToRemove': 'No selected profile has a tag',
    'org.bulk.noProxy': 'No proxy (clear)',
    'org.bulk.usedBy': 'Used by {n} profile{s}',
    'org.bulk.notChecked': 'Not checked',
    'org.bulk.checkFailed': 'Check failed',
    'org.bulk.running': 'Running…',
    'org.bulk.done': '{action}: {ok} done, {failed} failed',
    'org.bulk.allOk': '{action}: {ok} done',
    'org.bulk.action.start': 'Start',
    'org.bulk.action.stop': 'Stop',
    'org.bulk.action.delete': 'Delete',
    'org.bulk.action.proxy': 'Assign proxy',
    'org.bulk.action.tag': 'Add tag',
    'org.bulk.action.untag': 'Remove tag',
    'org.bulk.action.group': 'Move to group',
    'org.bulk.undo': 'Undo',
    'org.bulk.undone': 'Undone',
    'org.bulk.undoFailed': 'Could not undo: {msg}',
    'org.bulk.deleteTitle': 'Delete {n} profiles?',
    'org.bulk.deleteBody': 'Their fingerprints and all browser data (cookies, logins, history) are removed from this machine and cannot be recovered. Running profiles are stopped first.',
    'org.bulk.resultsTitle': '{action} — results',
    'org.bulk.reason.not-found': 'profile not found',
    'org.bulk.reason.running': 'profile is running',
    'org.bulk.reason.error': 'failed',
    'org.bulk.ok': 'ok',
    'org.guard.title': 'Some profiles may open on your real IP',
    'org.guard.none': 'No proxy — {n} profile{s} would open on your real IP.',
    'org.guard.unchecked': 'Proxy not checked yet — {n} profile{s}.',
    'org.guard.failed': 'Last proxy check failed — {n} profile{s}.',
    'org.guard.why.none': 'No proxy',
    'org.guard.why.unchecked': 'Not checked',
    'org.guard.why.failed': 'Check failed',
    'org.guard.checkStart': 'Check and start',
    'org.guard.anyway': 'Start anyway',
    'org.guard.mute': "Don't ask again for this session",
    'org.guard.checking': 'Checking proxies… {done} of {total}',
    'org.guard.afterCheck': 'Proxy check failed for {bad} of {total} profiles.',
    'org.guard.checkPassed': 'The proxy check passed.',
    'org.guard.skipped': 'Not started ({n}): no proxy, or the check failed',
  },
  vi: {
    'org.col.tags': 'Thẻ',
    'org.col.group': 'Nhóm',
    'org.noGroup': 'Không nhóm',
    'org.view': 'Bộ lọc đã lưu',
    'org.viewNone': 'Tất cả profile',
    'org.viewSave': 'Lưu bộ lọc',
    'org.viewSaveTitle': 'Lưu tìm kiếm, bộ lọc và cách sắp xếp hiện tại',
    'org.viewName': 'Tên bộ lọc',
    'org.viewSaved': 'Đã lưu bộ lọc {name}',
    'org.viewDelete': 'Xoá bộ lọc này',
    'org.viewDeleted': 'Đã xoá bộ lọc {name}',
    'org.filters': 'Bộ lọc',
    'org.filtersTitle': 'Lọc profile',
    'org.filter.tag': 'Thẻ',
    'org.filter.group': 'Nhóm',
    'org.filter.os': 'OS',
    'org.filter.status': 'Trạng thái',
    'org.filter.search': 'Tìm kiếm',
    'org.filter.remove': 'Bỏ bộ lọc này',
    'org.filter.matching': '{n}/{total} profile',
    'org.filter.anyTag': 'Mọi thẻ',
    'org.filter.anyGroup': 'Mọi nhóm',
    'org.filter.anyOs': 'Mọi OS',
    'org.filter.noGroup': 'Không nhóm',
    'org.filter.clear': 'Bỏ lọc',
    'org.manage': 'Thẻ & nhóm',
    'org.manageTitle': 'Thẻ và nhóm',
    'org.tags': 'Thẻ',
    'org.groups': 'Nhóm',
    'org.newTag': 'Thẻ mới',
    'org.newGroup': 'Nhóm mới',
    'org.tagColor': 'Màu thẻ',
    'org.add': 'Thêm',
    'org.rename': 'Đổi tên',
    'org.confirmDelete': 'Chắc chưa?',
    'org.noTags': 'Chưa có thẻ',
    'org.noGroups': 'Chưa có nhóm',
    'org.deleteTagHint': 'Xoá thẻ sẽ gỡ thẻ khỏi mọi profile.',
    'org.deleteGroupHint': 'Xoá nhóm thì các profile trong nhóm sẽ không còn nhóm.',
    'org.created': 'Đã tạo {name}',
    'org.sort': 'Bấm để sắp xếp',
    'org.selectAll': 'Chọn tất cả profile đang hiện',
    'org.selectAllMatching': 'Chọn tất cả {n} profile khớp',
    'org.selectRow': 'Chọn profile này (⇧ để chọn vùng)',
    'org.selected': 'Đã chọn {n}',
    'org.clear': 'Bỏ chọn',
    'org.bulk.start': 'Start',
    'org.bulk.stop': 'Stop',
    'org.bulk.delete': 'Xoá',
    'org.bulk.startTitle': 'Start {n} profile?',
    'org.bulk.startBody': 'Mỗi profile mở một cửa sổ browser riêng.',
    'org.bulk.proxy': 'Proxy',
    'org.bulk.tag': 'Thẻ',
    'org.bulk.group': 'Nhóm',
    'org.bulk.apply': 'Áp dụng',
    'org.bulk.chooseProxy': 'Chọn proxy…',
    'org.bulk.pickTitle': 'Chọn proxy',
    'org.bulk.pickHint': 'Proxy được gán ngay cho {n} profile đang chọn. Profile đang chạy được bỏ qua; proxy áp dụng ở lần Start sau.',
    'org.bulk.pickSearch': 'Tìm proxy',
    'org.bulk.pickEmpty': 'Chưa có proxy nào.',
    'org.bulk.pickEmptyBody': 'Nhập danh sách proxy ở trang Proxy trước.',
    'org.bulk.pickNoMatch': 'Không có proxy nào khớp.',
    'org.bulk.goProxies': 'Đến trang Proxy',
    'org.bulk.assignOrder': 'Gán theo thứ tự',
    'org.bulk.removeProxy': 'Bỏ proxy',
    'org.bulk.addTag': 'Gắn thẻ',
    'org.bulk.removeTag': 'Gỡ thẻ',
    'org.bulk.noTagToRemove': 'Profile được chọn chưa có thẻ nào',
    'org.bulk.noProxy': 'Không proxy (bỏ proxy)',
    'org.bulk.usedBy': '{n} profile đang dùng',
    'org.bulk.notChecked': 'Chưa kiểm tra',
    'org.bulk.checkFailed': 'Kiểm tra lỗi',
    'org.bulk.running': 'Đang chạy…',
    'org.bulk.done': '{action}: {ok} xong, {failed} lỗi',
    'org.bulk.allOk': '{action}: {ok} xong',
    'org.bulk.action.start': 'Start',
    'org.bulk.action.stop': 'Stop',
    'org.bulk.action.delete': 'Xoá',
    'org.bulk.action.proxy': 'Gán proxy',
    'org.bulk.action.tag': 'Gắn thẻ',
    'org.bulk.action.untag': 'Gỡ thẻ',
    'org.bulk.action.group': 'Chuyển nhóm',
    'org.bulk.undo': 'Hoàn tác',
    'org.bulk.undone': 'Đã hoàn tác',
    'org.bulk.undoFailed': 'Không hoàn tác được: {msg}',
    'org.bulk.deleteTitle': 'Xoá {n} profile?',
    'org.bulk.deleteBody': 'Fingerprint và toàn bộ dữ liệu browser (cookie, đăng nhập, lịch sử) của các profile sẽ bị xoá khỏi máy, không khôi phục được. Profile đang chạy sẽ được dừng trước.',
    'org.bulk.resultsTitle': '{action} — kết quả',
    'org.bulk.reason.not-found': 'không tìm thấy profile',
    'org.bulk.reason.running': 'profile đang chạy',
    'org.bulk.reason.error': 'lỗi',
    'org.bulk.ok': 'xong',
    'org.guard.title': 'Một số profile có thể mở bằng IP thật của bạn',
    'org.guard.none': 'Không có proxy — {n} profile sẽ mở bằng IP thật của bạn.',
    'org.guard.unchecked': 'Proxy chưa kiểm tra — {n} profile.',
    'org.guard.failed': 'Lần kiểm tra proxy gần nhất lỗi — {n} profile.',
    'org.guard.why.none': 'Không proxy',
    'org.guard.why.unchecked': 'Chưa kiểm tra',
    'org.guard.why.failed': 'Kiểm tra lỗi',
    'org.guard.checkStart': 'Kiểm tra rồi Start',
    'org.guard.anyway': 'Vẫn Start',
    'org.guard.mute': 'Không hỏi lại trong phiên này',
    'org.guard.checking': 'Đang kiểm tra proxy… {done}/{total}',
    'org.guard.afterCheck': 'Kiểm tra proxy lỗi ở {bad}/{total} profile.',
    'org.guard.checkPassed': 'Kiểm tra proxy đạt.',
    'org.guard.skipped': 'Không Start ({n}): không có proxy hoặc kiểm tra lỗi',
  },
});

{ // file-local scope: classic scripts share one global scope

CM.org = Vue.reactive({ tags: [], groups: [], views: [], profileTags: {}, profileGroups: {}, loaded: false });

const tagsOf = id => (CM.org.profileTags[id] || []).map(tid => CM.org.tags.find(x => x.id === tid)).filter(Boolean);
const groupOf = id => CM.org.groups.find(g => g.id === CM.org.profileGroups[id]) || null;
const OSES = [{ k: 'win', t: 'Windows' }, { k: 'mac', t: 'macOS' }, { k: 'lin', t: 'Linux' }];
const tagStyle = x => x.color ? { background: `color-mix(in srgb, ${x.color} 14%, transparent)`, color: x.color } : null;
// column getters for profiles.js (text, so the table copies as TSV and is searchable)
CM.orgText = {
  tags: p => tagsOf(p.id).map(x => x.name).join(', ') || '—',
  group: p => groupOf(p.id)?.name || '—',
};
const cmp = (a, b) => (typeof a === 'number' && typeof b === 'number') ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });

const STATUS_ALL = 'all'; // value of the page's status filter that means "every profile"

CM.useOrg = function (ctx) {
  const { reactive, computed } = Vue;
  const of = reactive({ tag: '', group: '', os: '' });
  const sort = reactive({ key: '', dir: 1 });
  const checked = reactive({});
  let lastIdx = null;

  async function load() { Object.assign(CM.org, await api('/api/org'), { loaded: true }); }

  /* ----- filters & sort ----- */
  const filterRows = rows => rows.filter(p =>
    (!of.tag || (CM.org.profileTags[p.id] || []).includes(+of.tag)) &&
    (!of.group || (of.group === 'none' ? !CM.org.profileGroups[p.id] : CM.org.profileGroups[p.id] === +of.group)) &&
    (!of.os || p.os === of.os));
  const sortRows = (rows, cols) => {
    const c = sort.key && cols.find(x => x.h === sort.key);
    if (!c) return rows;
    const val = p => c.s ? c.s(p) : String(c.v(p));
    return [...rows].sort((a, b) => sort.dir * cmp(val(a), val(b)));
  };
  const setSort = c => {
    if (!c.h || c.k === 'check' || c.k === 'reveal') return;
    if (sort.key !== c.h) { sort.key = c.h; sort.dir = 1; }
    else if (sort.dir === 1) sort.dir = -1;
    else { sort.key = ''; sort.dir = 1; }
  };
  const sortMark = c => sort.key === c.h ? (sort.dir === 1 ? ' ▲' : ' ▼') : '';
  const filtering = computed(() => !!(of.tag || of.group || of.os));
  const clearFilters = () => { of.tag = of.group = of.os = ''; };

  /* ----- filter chips (cm-org-bar): one per active filter, each removes itself ----- */
  const status = computed(() => (ctx.filter ? ctx.filter.value : STATUS_ALL) || STATUS_ALL);
  const chips = computed(() => {
    const out = [];
    const q = ctx.q ? ctx.q.value.trim() : '';
    if (q) out.push({ k: 'q', label: t('org.filter.search'), value: q, clear: () => { ctx.q.value = ''; } });
    // the status names belong to the page's segmented control, so the chip always repeats its wording
    if (status.value !== STATUS_ALL) out.push({ k: 'status', label: t('org.filter.status'), value: t('profiles.filter.' + status.value), clear: () => { ctx.filter.value = STATUS_ALL; } });
    const tag = of.tag ? CM.org.tags.find(x => String(x.id) === of.tag) : null;
    if (of.tag) out.push({ k: 'tag', label: t('org.filter.tag'), value: tag?.name || of.tag, style: tag ? tagStyle(tag) : null, clear: () => { of.tag = ''; } });
    const group = of.group === 'none' ? { name: t('org.filter.noGroup') } : CM.org.groups.find(g => String(g.id) === of.group);
    if (of.group) out.push({ k: 'group', label: t('org.filter.group'), value: group?.name || of.group, clear: () => { of.group = ''; } });
    if (of.os) out.push({ k: 'os', label: t('org.filter.os'), value: OSES.find(x => x.k === of.os)?.t || of.os, clear: () => { of.os = ''; } });
    return out;
  });
  const clearAll = () => { if (ctx.q) ctx.q.value = ''; if (ctx.filter) ctx.filter.value = STATUS_ALL; clearFilters(); };

  /* ----- saved views ----- */
  const query = () => ({ q: ctx.q.value, filter: ctx.filter.value, tag: of.tag, group: of.group, os: of.os, sort: sort.key ? { key: sort.key, dir: sort.dir } : null });
  function applyView(v) {
    const qy = v?.query || {};
    ctx.q.value = qy.q || '';
    ctx.filter.value = qy.filter || 'all';
    // ids of tags/groups deleted since the view was saved are dropped
    of.tag = CM.org.tags.some(x => String(x.id) === String(qy.tag)) ? String(qy.tag) : '';
    of.group = qy.group === 'none' || CM.org.groups.some(x => String(x.id) === String(qy.group)) ? String(qy.group) : '';
    of.os = qy.os || '';
    sort.key = qy.sort?.key || ''; sort.dir = qy.sort?.dir === -1 ? -1 : 1;
  }

  /* ----- checkbox selection (by profile id, survives refreshes) ----- */
  const checkedIds = computed(() => (ctx.profiles() || []).filter(p => checked[p.id]).map(p => p.id));
  const shown = computed(() => ctx.rows());
  const total = computed(() => (ctx.profiles() || []).length);
  const allChecked = computed(() => shown.value.length > 0 && shown.value.every(p => checked[p.id]));
  const someChecked = computed(() => shown.value.some(p => checked[p.id]));
  // the checked rows in the order the table shows them (so "assign in order" pairs top to bottom), then any checked row a filter hides
  const checkedInOrder = computed(() => {
    const vis = shown.value.filter(p => checked[p.id]).map(p => p.id), seen = new Set(vis);
    return vis.concat(checkedIds.value.filter(id => !seen.has(id)));
  });
  function toggle(id, e) {
    const rows = ctx.rows(), i = rows.findIndex(p => p.id === id), on = !checked[id];
    if (e?.shiftKey && lastIdx !== null && rows[lastIdx] && i >= 0) {
      for (let k = Math.min(i, lastIdx); k <= Math.max(i, lastIdx); k++) checked[rows[k].id] = on;
    } else checked[id] = on;
    lastIdx = i;
  }
  const toggleAll = () => { const on = !allChecked.value; ctx.rows().forEach(p => { checked[p.id] = on; }); };
  const clearChecked = () => { for (const k of Object.keys(checked)) delete checked[k]; lastIdx = null; };

  return { org: CM.org, of, sort, checked, checkedIds, checkedInOrder, shown, total, allChecked, someChecked, loadOrg: load, filterRows, sortRows, setSort, sortMark, filtering, chips, clearFilters, clearAll, query, applyView, toggle, toggleAll, clearChecked, tagsOf, groupOf };
};

/* ---------- floating panels (menus, Filters popover) ----------
   Teleported to <body> and fixed under their trigger, so the sticky table header, the glass materials and
   overflow never clip them. One panel at a time, optionally with one sub-panel beside a menu item. An outside
   press, Tab out or a window resize closes it; Escape closes it and returns focus to the trigger.
   `widths`: panel name -> px. */
const PANEL = 'mat-popover fixed z-30 flex flex-col p-1 border border-line rounded-m animate-pop outline-none';
const ITEM = 'btn btn-plain w-full !justify-start !font-normal';
// a trigger while its panel is open (pressed look)
const OPEN = '!bg-panel2 !border-line2';

function useMenus(widths) {
  const { ref, reactive, nextTick, onMounted, onUnmounted } = Vue;
  const open = ref(''), sub = ref('');           // names of the open panel and of its sub-panel
  const at = reactive({ top: 0, left: 0, maxH: 0 }), subAt = reactive({ top: 0, left: 0, maxH: 0 });
  const els = {};                                 // panel name -> { btn, panel }
  let opener = null, parent = null, subTimer = null;
  const refTo = (name, part) => el => { if (el) (els[name] || (els[name] = {}))[part] = el; };
  const first = name => els[name]?.panel?.querySelector('[role=menuitem]:not(:disabled), input, select, button:not([disabled])');
  const focusFirst = name => nextTick(() => first(name)?.focus({ preventScroll: true }));
  const fit = (pos, top, left) => { pos.top = Math.max(8, top); pos.left = Math.max(8, left); pos.maxH = Math.max(140, window.innerHeight - pos.top - 8); };

  function show(name, btn) {
    const r = btn.getBoundingClientRect();
    close();
    fit(at, r.bottom + 4, Math.min(r.left, window.innerWidth - widths[name] - 8));
    opener = btn; open.value = name;
    focusFirst(name);
  }
  const toggle = (name, e) => { if (open.value === name) close(); else show(name, e.currentTarget); };
  function openSub(name, item, focus) {
    clearTimeout(subTimer);
    if (sub.value !== name) {
      const r = item.getBoundingClientRect();
      fit(subAt, r.top - 5, r.right + 4 + widths[name] > window.innerWidth - 8 ? r.left - 4 - widths[name] : r.right + 4);
      parent = item; sub.value = name;
    }
    if (focus) focusFirst(name);
  }
  const cancelSubClose = () => clearTimeout(subTimer);
  const closeSub = () => { clearTimeout(subTimer); subTimer = null; sub.value = ''; };
  // the pointer may cross the gap between a menu and its sub-panel: close a little later unless it arrives
  const leaveSub = () => { clearTimeout(subTimer); subTimer = setTimeout(closeSub, 160); };
  function close() { closeSub(); open.value = ''; opener = null; parent = null; }
  function closeFocused() { const b = opener; close(); b?.focus({ preventScroll: true }); }

  const down = e => {
    if (!open.value) return;
    const inside = n => { const x = els[n]; return !!x && ((x.btn && x.btn.contains(e.target)) || (x.panel && x.panel.contains(e.target))); };
    if (inside(open.value) || (sub.value && inside(sub.value))) return;
    close();
  };
  const key = e => { if (e.key === 'Escape' && open.value) { e.preventDefault(); closeFocused(); } };
  function keys(e) {
    const panel = e.target.closest('[role=menu]');
    if (!panel) return;
    const items = [...panel.querySelectorAll('[role=menuitem]:not(:disabled)')];
    const cur = document.activeElement, i = items.indexOf(cur);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length]?.focus();
    } else if (e.key === 'ArrowRight' && cur?.dataset.sub) { e.preventDefault(); openSub(cur.dataset.sub, cur, true); }
    else if (e.key === 'ArrowLeft' && panel === els[sub.value]?.panel) { e.preventDefault(); closeSub(); parent?.focus(); }
    else if (e.key === 'Tab') { const b = opener; close(); b?.focus({ preventScroll: true }); }
  }

  const box = (pos, w) => ({ top: pos.top + 'px', left: pos.left + 'px', width: w + 'px', maxHeight: pos.maxH + 'px' });
  onMounted(() => { document.addEventListener('mousedown', down); document.addEventListener('keydown', key); window.addEventListener('resize', close); });
  onUnmounted(() => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); window.removeEventListener('resize', close); close(); });
  return { open, sub, refTo, toggle, openSub, leaveSub, cancelSubClose, close, closeFocused, keys, style: name => box(at, widths[name]), subStyle: name => box(subAt, widths[name]) };
}

/* ---------- tag chips ---------- */

CM.components.CmOrgTags = {
  props: { id: String },
  setup(props) { return { list: Vue.computed(() => tagsOf(props.id)), tagStyle }; },
  template: `<span class="inline-flex items-center gap-1">
    <span v-for="x in list" :key="x.id"
          class="inline-flex items-center gap-1 h-[18px] px-1.5 rounded-full text-[11px] font-medium whitespace-nowrap"
          :class="x.color ? '' : 'bg-panel2 text-muted'"
          :style="tagStyle(x)" :title="x.name">{{ x.name }}</span>
    <span v-if="!list.length" class="text-faint">—</span>
  </span>`,
};

/* ---------- Filters popover + chips + saved views ---------- */
CM.components.CmOrgBar = {
  props: { orgx: Object },
  emits: ['manage'],
  setup(props) {
    const { ref, reactive, computed, nextTick } = Vue;
    const cur = ref('');          // selected view id
    const save = reactive({ open: false, name: '', busy: false });
    const nameInput = ref(null);
    const menu = useMenus({ filters: 316 });
    const pick = e => {
      cur.value = e.target.value;
      const v = CM.org.views.find(x => String(x.id) === cur.value);
      props.orgx.applyView(v || { query: {} });
    };
    const openSave = () => { menu.close(); save.open = true; save.name = CM.org.views.find(x => String(x.id) === cur.value)?.name || ''; nextTick(() => nameInput.value?.focus()); };
    async function doSave() {
      const name = save.name.trim(); if (!name || save.busy) return;
      save.busy = true;
      try {
        const v = await api('/api/views', { method: 'POST', body: JSON.stringify({ name, query: props.orgx.query() }) });
        await props.orgx.loadOrg();
        cur.value = String(v.id); save.open = false;
        toast(t('org.viewSaved', { name: v.name }));
      } catch (e) { toast(e.message, true); }
      save.busy = false;
    }
    async function del() {
      const v = CM.org.views.find(x => String(x.id) === cur.value); if (!v) return;
      try { await api('/api/views/' + v.id, { method: 'DELETE' }); await props.orgx.loadOrg(); cur.value = ''; toast(t('org.viewDeleted', { name: v.name })); }
      catch (e) { toast(e.message, true); }
    }
    // "Select all N matching": a filter is active and some of the rows it matched are still unchecked
    const selectAll = computed(() => props.orgx.chips.value.length > 0 && props.orgx.shown.value.length > 0 && !props.orgx.allChecked.value);
    return { cur, save, nameInput, OSES, pick, openSave, doSave, del, selectAll, OPEN, CMorg: CM.org, ...menu };
  },
  template: `<div class="flex flex-wrap items-center gap-2 mb-2.5">
    <button type="button" class="btn" :class="open === 'filters' ? OPEN : ''" :ref="refTo('filters', 'btn')" aria-haspopup="dialog" :aria-expanded="open === 'filters'" :title="t('org.filtersTitle')" @click="toggle('filters', $event)">
      <cm-icon name="filter" :size="14"/> {{ t('org.filters') }}
      <span v-if="orgx.chips.value.length" class="badge accent tabular-nums">{{ orgx.chips.value.length }}</span>
      <cm-icon name="chevron-down" :size="12" class="text-faint -ml-0.5"/>
    </button>
    <button v-for="c in orgx.chips.value" :key="c.k" type="button" class="chip !h-7 !pr-1.5 cursor-pointer hover:border-line2" :style="c.style" :title="t('org.filter.remove')" @click="c.clear()">
      <span class="text-muted">{{ c.label }}</span><span class="font-medium max-w-[180px] truncate" :class="c.style ? '' : 'text-ink'">{{ c.value }}</span><cm-icon name="x" :size="12"/>
    </button>
    <button v-if="orgx.chips.value.length" type="button" class="btn btn-plain btn-sm text-muted" @click="orgx.clearAll()"><cm-icon name="x" :size="13"/> {{ t('org.filter.clear') }}</button>
    <div class="flex-1"></div>
    <button v-if="selectAll" type="button" class="btn btn-plain btn-sm text-accent" @click="orgx.toggleAll()"><cm-icon name="check" :size="12"/> {{ t('org.selectAllMatching', { n: orgx.shown.value.length }) }}</button>
    <button class="btn btn-plain" @click="$emit('manage')"><cm-icon name="tag" :size="14"/> {{ t('org.manage') }}</button>

    <teleport to="body">
      <div v-if="open === 'filters'" :ref="refTo('filters', 'panel')" role="dialog" :aria-label="t('org.filtersTitle')" tabindex="-1"
           class="mat-popover fixed z-30 max-w-[calc(100vw-16px)] flex flex-col p-3 gap-2.5 border border-line rounded-m animate-pop outline-none"
           :style="style('filters')" @keydown.esc.prevent.stop="closeFocused">
        <div class="min-h-0 overflow-auto flex flex-col gap-2.5">
          <div class="flex flex-col gap-1.5">
            <span class="text-[12px] font-medium text-muted">{{ t('org.view') }}</span>
            <select class="input" :value="cur" @change="pick">
              <option value="">{{ t('org.viewNone') }}</option>
              <option v-for="v in CMorg.views" :key="v.id" :value="v.id">{{ v.name }}</option>
            </select>
            <div class="flex items-center gap-1.5">
              <button type="button" class="btn btn-sm" :title="t('org.viewSaveTitle')" @click="openSave"><cm-icon name="filter" :size="12"/> {{ t('org.viewSave') }}</button>
              <button v-if="cur" type="button" class="icon-btn danger" :title="t('org.viewDelete')" :aria-label="t('org.viewDelete')" @click="del"><cm-icon name="trash" :size="14"/></button>
            </div>
          </div>
          <span class="h-px bg-line"></span>
          <label class="grid grid-cols-[64px_1fr] items-center gap-2.5 text-[12px] font-medium text-muted"><span>{{ t('org.filter.tag') }}</span>
            <select class="input" v-model="orgx.of.tag">
              <option value="">{{ t('org.filter.anyTag') }}</option>
              <option v-for="x in CMorg.tags" :key="x.id" :value="String(x.id)">{{ x.name }}</option>
            </select></label>
          <label class="grid grid-cols-[64px_1fr] items-center gap-2.5 text-[12px] font-medium text-muted"><span>{{ t('org.filter.group') }}</span>
            <select class="input" v-model="orgx.of.group">
              <option value="">{{ t('org.filter.anyGroup') }}</option>
              <option value="none">{{ t('org.filter.noGroup') }}</option>
              <option v-for="g in CMorg.groups" :key="g.id" :value="String(g.id)">{{ g.name }}</option>
            </select></label>
          <label class="grid grid-cols-[64px_1fr] items-center gap-2.5 text-[12px] font-medium text-muted"><span>{{ t('org.filter.os') }}</span>
            <select class="input" v-model="orgx.of.os">
              <option value="">{{ t('org.filter.anyOs') }}</option>
              <option v-for="x in OSES" :key="x.k" :value="x.k">{{ x.t }}</option>
            </select></label>
        </div>
        <div class="text-[12px] text-faint tabular-nums pt-0.5 border-t border-line">{{ t('org.filter.matching', { n: orgx.shown.value.length, total: orgx.total.value }) }}</div>
      </div>
    </teleport>

    <cm-dialog :open="save.open" :title="t('org.viewSave')" icon="filter" :busy="save.busy" @close="save.open = false">
      <form id="save-view" @submit.prevent="doSave">
        <cm-field :label="t('org.viewName')"><input ref="nameInput" class="input" v-model="save.name" maxlength="60" autocomplete="off"></cm-field>
      </form>
      <template #footer>
        <button type="button" class="btn" @click="save.open = false">{{ t('common.cancel') }}</button>
        <button type="submit" form="save-view" class="btn btn-primary" :disabled="save.busy || !save.name.trim()">{{ t('common.save') }}</button>
      </template>
    </cm-dialog>
  </div>`,
};

/* ---------- bulk toolbar ---------- */

/* Proxy checks made from the bulk bar in this session: proxy id -> 'ok' | 'fail'. The API only keeps the last
   successful check, so a failed one is known here only. */
const proxyChecks = new Map();
/* The remembered answer of the pre-launch guard for this session: '' = ask, 'anyway' = start without asking,
   'check' = check the proxies first and start only what passes. */
let guardMode = '';

CM.components.CmOrgBulk = {
  props: { orgx: Object, profiles: Array, proxies: Array, providerAvailable: Boolean },
  emits: ['done'],
  setup(props, { emit }) {
    const { ref, reactive, computed, onUnmounted } = Vue;
    const busy = ref(''), pick = reactive({ proxy: '__', open: false, q: '' });
    const confirmDel = ref(false), confirmStart = ref(false), seqOpen = ref(false);
    const results = ref(null), undo = ref(null);
    const guard = reactive({ open: false, checking: false, list: [], rows: [], note: '', bad: false, mute: false }); // rows: [{ p, why }]; note/bad: result of the last check
    const check = reactive({ total: 0, done: 0, bad: 0, cancel: false });
    const menu = useMenus({ proxy: 232, tags: 216, add: 264, remove: 264, group: 240 });
    const ids = computed(() => props.orgx.checkedIds.value);
    const byId = computed(() => new Map(props.profiles.map(p => [p.id, p])));
    const nameOf = id => byId.value.get(id)?.name || id;
    const proxyName = id => props.proxies.find(x => x.id === id)?.name || '#' + id;
    const done = () => emit('done');
    const reason = r => t('org.bulk.reason.' + (r.reason || 'error'));
    let alive = true;

    /* ---- one bulk request, its toast, and an Undo for what it changed ---- */
    const bulk = (action, profileIds, extra = {}) => api('/api/bulk', { method: 'POST', body: JSON.stringify({ action, profileIds, ...extra }) });
    // what an undoable action is about to change, per profile: its proxy (proxy) or its group (group)
    const snapshot = action => ids.value.map(id => { const p = byId.value.get(id); return [id, action === 'group' ? CM.org.profileGroups[id] ?? null : p?.assigned?.id ?? null]; });
    // the inverse of a finished action for the profiles it changed; null when there is nothing to undo
    const inverse = (action, extra, r, before) => {
      const ok = new Set(r.results.filter(x => x.ok).map(x => x.profileId)), prev = before.filter(([id]) => ok.has(id));
      if (!prev.length) return null;
      if (action === 'tag' || action === 'untag') return () => bulk(action === 'tag' ? 'untag' : 'tag', prev.map(([id]) => id), { tagId: extra.tagId });
      // the previous proxy / group differs per profile: one request per distinct value (null = none)
      const groups = new Map();
      for (const [id, v] of prev) { if (!groups.has(v)) groups.set(v, []); groups.get(v).push(id); }
      const key = action === 'proxy' ? 'proxyId' : 'groupId';
      return async () => { let out; for (const [v, list] of groups) out = await bulk(action, list, { [key]: v }); return out; };
    };
    let undoTimer = null;
    const dropUndo = () => { clearTimeout(undoTimer); undo.value = null; };
    const offerUndo = (msg, restore) => { dropUndo(); undo.value = { msg, run: restore }; undoTimer = setTimeout(dropUndo, 6000); };
    async function undoNow() {
      const u = undo.value; if (!u || busy.value) return;
      dropUndo(); busy.value = 'undo';
      try {
        const r = await u.run();
        toast(r.failed ? t('org.bulk.done', { action: t('org.bulk.undo'), ok: r.ok, failed: r.failed }) : t('org.bulk.undone'), !!r.failed && !r.ok);
      } catch (e) { toast(t('org.bulk.undoFailed', { msg: e.message }), true); }
      busy.value = ''; done();
    }
    const UNDOABLE = { proxy: 1, group: 1, tag: 1, untag: 1 };
    async function run(action, extra = {}, profileIds = ids.value) {
      if (busy.value || !profileIds.length) return;
      const before = UNDOABLE[action] ? snapshot(action) : null;
      menu.close();
      busy.value = action;
      try {
        const r = await bulk(action, profileIds, extra);
        const label = t('org.bulk.action.' + action);
        const restore = before && !r.failed ? inverse(action, extra, r, before) : null;
        if (restore) offerUndo(t('org.bulk.allOk', { action: label, ok: r.ok }), restore);
        else toast(r.failed ? t('org.bulk.done', { action: label, ok: r.ok, failed: r.failed }) : t('org.bulk.allOk', { action: label, ok: r.ok }), !!r.failed && !r.ok);
        if (r.failed) results.value = { ...r, label };
        if (action === 'delete') props.orgx.clearChecked();
      } catch (e) { toast(e.message, true); }
      busy.value = ''; confirmDel.value = false;
      done();
    }

    /* ---- Proxy ▾ ---- */
    const applyProxy = () => { if (pick.proxy !== '__') run('proxy', { proxyId: pick.proxy === '' ? null : +pick.proxy }); };
    const chooseProxy = id => { menu.close(); pick.open = false; run('proxy', { proxyId: id }); };
    const openPick = () => { menu.close(); pick.q = ''; pick.open = true; };
    const openSeq = () => { menu.close(); seqOpen.value = true; };
    const stateOf = x => proxyChecks.get(x.id) === 'fail' ? 'fail' : proxyChecks.get(x.id) === 'ok' || x.geo ? 'ok' : 'none';
    const pickRows = computed(() => {
      const n = pick.q.trim().toLowerCase();
      return props.proxies.filter(x => !n || [x.name, x.label, x.geo?.country, x.geo?.countryCode, x.geo?.ip].some(v => (v || '').toLowerCase().includes(n)));
    });
    const removableTags = computed(() => CM.org.tags.filter(x => ids.value.some(id => (CM.org.profileTags[id] || []).includes(x.id))));

    /* ---- Start: count confirm, then the proxy guard ---- */
    // Why starting `p` may show the real IP: no proxy, a proxy that was never checked, or one whose last check failed.
    const riskOf = p => !p.assigned ? 'none' : proxyChecks.get(p.assigned.id) === 'fail' ? 'failed' : !p.assigned.geo && proxyChecks.get(p.assigned.id) !== 'ok' ? 'unchecked' : '';
    // the checked profiles that are not running (an open one has nothing left to guard), in table order
    const toStart = computed(() => {
      const idx = byId.value;
      return props.orgx.checkedInOrder.value.filter(id => !idx.get(id)?.running).map(id => idx.get(id) || { id, assigned: null });
    });
    const whyCount = k => guard.rows.filter(r => r.why === k).length;
    // "{n} profile{s}": English only; the Vietnamese messages ignore {s}
    const count = (key, n) => t(key, { n, s: n === 1 ? '' : 's' });
    const canCheck = computed(() => guard.rows.some(r => r.why !== 'none'));
    const progress = computed(() => (check.total ? Math.round(check.done * 100 / check.total) : 100) + '%');
    let startOk = false;          // "Start N profiles?" was answered for the selection about to start
    const startList = (l, skip) => { const s = new Set(skip); return run('start', {}, l.filter(p => !s.has(p.id)).map(p => p.id)); };
    // "Check and start": check the proxies, start what passed; what is still at risk goes back to `after`.
    async function checkThenStart(l, after, quiet) {
      const toCheck = [...new Set(l.filter(p => riskOf(p) && p.assigned).map(p => p.assigned.id))];
      Object.assign(check, { total: toCheck.length, done: 0, bad: 0, cancel: false });
      busy.value = 'check';
      if (!quiet) { guard.checking = true; guard.open = true; }
      for (const id of toCheck) {
        if (check.cancel) break;
        try { await api('/api/proxies/' + id + '/check', { method: 'POST' }); proxyChecks.set(id, 'ok'); }
        catch (_) { proxyChecks.set(id, 'fail'); check.bad++; }
        check.done++;
      }
      busy.value = ''; guard.checking = false;
      done(); // the proxy list shows the fresh checks
      if (!alive || check.cancel) { guard.open = false; return; }
      const rest = l.filter(p => riskOf(p));
      if (quiet && rest.length) toast(count('org.guard.skipped', rest.length), true);
      if (quiet || !rest.length) { guard.open = false; return after(rest.map(p => p.id)); }
      Object.assign(guard, { rows: rest.map(p => ({ p, why: riskOf(p) })), note: check.bad ? t('org.guard.afterCheck', { bad: check.bad, total: toCheck.length }) : t('org.guard.checkPassed'), bad: check.bad > 0 });
    }
    function startFlow() {
      if (busy.value) return;
      const l = toStart.value;
      if (!l.length) return;
      if (l.length > 5 && !startOk) { startOk = false; confirmStart.value = true; return; }
      startOk = false;
      const after = skip => startList(l, skip), rows = l.filter(p => riskOf(p));
      if (!rows.length || guardMode === 'anyway') return after([]);
      if (guardMode === 'check') return checkThenStart(l, after, true);
      Object.assign(guard, { open: true, checking: false, list: l, rows: rows.map(p => ({ p, why: riskOf(p) })), note: '', bad: false, mute: false });
    }
    const confirmGo = () => { startOk = true; confirmStart.value = false; startFlow(); };
    const guardCancel = () => { check.cancel = true; guard.open = false; };
    // "Check and start" (recheck) or "Start anyway"; the ticked box remembers this answer for the session.
    const guardAnswer = recheck => {
      if (guard.mute) guardMode = recheck ? 'check' : 'anyway';
      guard.open = false;
      return recheck ? checkThenStart(guard.list, skip => startList(guard.list, skip), false) : startList(guard.list, []);
    };

    onUnmounted(() => { alive = false; clearTimeout(undoTimer); });
    return { busy, pick, ids, toStart, confirmDel, confirmStart, results, undo, guard, check, progress, seqOpen, seqComp: CM.components.CmAssignSeq || null,
      run, undoNow, dropUndo, applyProxy, chooseProxy, openPick, openSeq, pickRows, removableTags, startFlow, confirmGo, guardCancel, guardAnswer, whyCount, canCheck, count,
      nameOf, proxyName, stateOf, reason, tagStyle, PANEL, ITEM, OPEN, fmt, CMorg: CM.org, ...menu };
  },
  template: `<div class="mat-panel flex flex-wrap items-center gap-2 mb-2.5 px-3 py-2 rounded-l border border-line text-[13px]">
    <span class="badge accent tabular-nums">{{ t('org.selected', { n: ids.length }) }}</span>
    <button type="button" class="icon-btn" :title="t('org.clear')" :aria-label="t('org.clear')" @click="orgx.clearChecked()"><cm-icon name="x" :size="14"/></button>
    <span class="w-px h-5 bg-line mx-0.5"></span>
    <button type="button" class="btn btn-primary !min-w-0" :disabled="!!busy || !providerAvailable" @click="startFlow"><span v-if="busy === 'start' || busy === 'check'" class="spin"></span><cm-icon v-else name="play" :size="13"/> {{ t('org.bulk.start') }}</button>
    <button type="button" class="btn" :disabled="!!busy" @click="run('stop')"><span v-if="busy === 'stop'" class="spin"></span><cm-icon v-else name="stop" :size="12"/> {{ t('org.bulk.stop') }}</button>
    <span class="w-px h-5 bg-line mx-0.5"></span>

    <button type="button" class="btn" :class="open === 'proxy' ? OPEN : ''" :ref="refTo('proxy', 'btn')" aria-haspopup="menu" :aria-expanded="open === 'proxy'" :disabled="!!busy" @click="toggle('proxy', $event)">
      <cm-icon name="network" :size="14"/> {{ t('org.bulk.proxy') }}<cm-icon name="chevron-down" :size="12" class="text-faint -ml-0.5"/></button>
    <!-- WP-C exports CM.components.CmAssignSeq (props: open, profileIds in pairing order; emits close, done).
         Until it lands the previous select + Apply pair stays beside the menu as the fallback. -->
    <template v-if="!seqComp">
      <select class="input max-w-[200px]" v-model="pick.proxy" :disabled="!!busy" :title="t('org.bulk.action.proxy')">
        <option value="__" disabled>{{ t('org.bulk.proxy') }}</option>
        <option value="">{{ t('org.bulk.noProxy') }}</option>
        <option v-for="x in proxies" :key="x.id" :value="String(x.id)">#{{ x.id }} {{ x.label }}</option>
      </select>
      <button type="button" class="btn" :disabled="!!busy || pick.proxy === '__'" @click="applyProxy">{{ t('org.bulk.apply') }}</button>
    </template>
    <button type="button" class="btn" :class="open === 'tags' ? OPEN : ''" :ref="refTo('tags', 'btn')" aria-haspopup="menu" :aria-expanded="open === 'tags'" :disabled="!!busy" @click="toggle('tags', $event)">
      <cm-icon name="tag" :size="14"/> {{ t('org.bulk.tag') }}<cm-icon name="chevron-down" :size="12" class="text-faint -ml-0.5"/></button>
    <button type="button" class="btn" :class="open === 'group' ? OPEN : ''" :ref="refTo('group', 'btn')" aria-haspopup="menu" :aria-expanded="open === 'group'" :disabled="!!busy" @click="toggle('group', $event)">
      <cm-icon name="folder" :size="14"/> {{ t('org.bulk.group') }}<cm-icon name="chevron-down" :size="12" class="text-faint -ml-0.5"/></button>

    <div class="flex-1"></div>
    <button type="button" class="btn btn-plain text-bad hover:bg-bad/10" :disabled="!!busy" @click="confirmDel = true"><cm-icon name="trash" :size="14"/> {{ t('org.bulk.delete') }}</button>

    <teleport to="body">
      <!-- Proxy ▾ -->
      <div v-if="open === 'proxy'" :ref="refTo('proxy', 'panel')" role="menu" :aria-label="t('org.bulk.proxy')" tabindex="-1" :class="PANEL" :style="style('proxy')" @keydown="keys">
        <div class="min-h-0 overflow-auto flex flex-col">
          <button type="button" role="menuitem" :class="ITEM" @click="openPick"><cm-icon name="list" :size="14" class="text-muted"/> {{ t('org.bulk.chooseProxy') }}</button>
          <button v-if="seqComp" type="button" role="menuitem" :class="ITEM" @click="openSeq"><cm-icon name="link" :size="14" class="text-muted"/> {{ t('org.bulk.assignOrder') }}</button>
          <span class="h-px bg-line my-1"></span>
          <button type="button" role="menuitem" :class="ITEM" @click="chooseProxy(null)"><cm-icon name="x" :size="14" class="text-muted"/> {{ t('org.bulk.removeProxy') }}</button>
        </div>
      </div>

      <!-- Tags ▾: add / remove open a sub-panel -->
      <div v-if="open === 'tags'" :ref="refTo('tags', 'panel')" role="menu" :aria-label="t('org.bulk.tag')" tabindex="-1" :class="PANEL" :style="style('tags')" @keydown="keys">
        <div class="min-h-0 overflow-auto flex flex-col">
          <button type="button" role="menuitem" aria-haspopup="menu" :aria-expanded="sub === 'add'" data-sub="add" :class="ITEM"
                  @mouseenter="openSub('add', $event.currentTarget, false)" @mouseleave="leaveSub" @click="openSub('add', $event.currentTarget, true)">
            <cm-icon name="plus" :size="14" class="text-muted"/> {{ t('org.bulk.addTag') }}<cm-icon name="chevron-right" :size="12" class="ml-auto text-faint"/></button>
          <button type="button" role="menuitem" aria-haspopup="menu" :aria-expanded="sub === 'remove'" data-sub="remove" :class="ITEM"
                  @mouseenter="openSub('remove', $event.currentTarget, false)" @mouseleave="leaveSub" @click="openSub('remove', $event.currentTarget, true)">
            <cm-icon name="minus" :size="14" class="text-muted"/> {{ t('org.bulk.removeTag') }}<cm-icon name="chevron-right" :size="12" class="ml-auto text-faint"/></button>
        </div>
      </div>
      <div v-if="open === 'tags' && sub === 'add'" :ref="refTo('add', 'panel')" role="menu" :aria-label="t('org.bulk.addTag')" tabindex="-1" :class="PANEL" :style="subStyle('add')" @keydown="keys" @mouseenter="cancelSubClose" @mouseleave="leaveSub">
        <div class="min-h-0 overflow-auto flex flex-col">
          <div v-if="!CMorg.tags.length" class="px-2.5 py-1.5 text-[12.5px] text-faint">{{ t('org.noTags') }}</div>
          <button v-for="x in CMorg.tags" :key="x.id" type="button" role="menuitem" :class="ITEM" @click="run('tag', { tagId: x.id })">
            <span class="inline-flex items-center h-[18px] px-1.5 rounded-full text-[11.5px] font-medium truncate" :class="x.color ? '' : 'bg-panel2 text-muted'" :style="tagStyle(x)">{{ x.name }}</span></button>
        </div>
      </div>
      <div v-if="open === 'tags' && sub === 'remove'" :ref="refTo('remove', 'panel')" role="menu" :aria-label="t('org.bulk.removeTag')" tabindex="-1" :class="PANEL" :style="subStyle('remove')" @keydown="keys" @mouseenter="cancelSubClose" @mouseleave="leaveSub">
        <div class="min-h-0 overflow-auto flex flex-col">
          <div v-if="!removableTags.length" class="px-2.5 py-1.5 text-[12.5px] text-faint">{{ t('org.bulk.noTagToRemove') }}</div>
          <button v-for="x in removableTags" :key="x.id" type="button" role="menuitem" :class="ITEM" @click="run('untag', { tagId: x.id })">
            <span class="inline-flex items-center h-[18px] px-1.5 rounded-full text-[11.5px] font-medium truncate" :class="x.color ? '' : 'bg-panel2 text-muted'" :style="tagStyle(x)">{{ x.name }}</span></button>
        </div>
      </div>

      <!-- Group ▾ -->
      <div v-if="open === 'group'" :ref="refTo('group', 'panel')" role="menu" :aria-label="t('org.bulk.group')" tabindex="-1" :class="PANEL" :style="style('group')" @keydown="keys">
        <div class="min-h-0 overflow-auto flex flex-col">
          <div v-if="!CMorg.groups.length" class="px-2.5 py-1.5 text-[12.5px] text-faint">{{ t('org.noGroups') }}</div>
          <template v-else>
            <button type="button" role="menuitem" :class="ITEM" @click="run('group', { groupId: null })"><cm-icon name="folder" :size="14" class="text-muted"/> {{ t('org.noGroup') }}</button>
            <button v-for="g in CMorg.groups" :key="g.id" type="button" role="menuitem" :class="ITEM" @click="run('group', { groupId: g.id })"><cm-icon name="folder" :size="14" class="text-muted"/> {{ g.name }}</button>
          </template>
        </div>
      </div>
    </teleport>

    <!-- "Assign in order": the preview dialog from pages/proxies.js (WP-C), pre-filled with the selected profiles -->
    <component v-if="seqComp" :is="seqComp" :open="seqOpen" :profile-ids="orgx.checkedInOrder.value" @close="seqOpen = false" @done="done" @changed="done"/>

    <!-- undo toast: 6 s, bottom left so it never covers the toasts -->
    <teleport to="body">
      <div v-if="undo" role="status" class="mat-popover fixed bottom-4 left-[76px] md:left-[236px] z-50 flex items-center gap-2.5 pl-3 pr-1.5 py-1.5 rounded-l border border-line max-w-[calc(100vw-100px)] animate-toast text-[13px] text-ink">
        <span class="size-5 rounded-full grid place-items-center shrink-0 text-white bg-ok"><cm-icon name="check" :size="12" :stroke="2.4"/></span>
        <span class="py-px">{{ undo.msg }}</span>
        <button type="button" class="btn btn-sm" :disabled="!!busy" @click="undoNow">{{ t('org.bulk.undo') }}</button>
        <button type="button" class="icon-btn !size-5" :aria-label="t('common.close')" @click="dropUndo"><cm-icon name="x" :size="12"/></button>
      </div>
    </teleport>

    <cm-dialog :open="pick.open" :title="t('org.bulk.pickTitle')" icon="network" :width="480" @close="pick.open = false">
      <p class="m-0 text-[12.5px] text-muted">{{ count('org.bulk.pickHint', ids.length) }}</p>
      <div class="search max-w-none"><cm-icon name="search" :size="14"/><input v-model="pick.q" :placeholder="t('org.bulk.pickSearch')" autocomplete="off" @keydown.enter.prevent="pickRows.length && chooseProxy(pickRows[0].id)"></div>
      <cm-empty v-if="!proxies.length" icon="network" :title="t('org.bulk.pickEmpty')" :body="t('org.bulk.pickEmptyBody')" class="!py-6">
        <a class="btn" href="#/proxies">{{ t('org.bulk.goProxies') }}</a>
      </cm-empty>
      <div v-else-if="!pickRows.length" class="text-[12.5px] text-faint text-center py-4">{{ t('org.bulk.pickNoMatch') }}</div>
      <div v-else class="kv max-h-[320px] overflow-auto">
        <button v-for="x in pickRows" :key="x.id" type="button" @click="chooseProxy(x.id)"
                class="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-left bg-transparent border-0 border-b border-line last:border-b-0 cursor-pointer hover:bg-hover">
          <span class="dot shrink-0" :class="stateOf(x) === 'fail' ? 'bg-bad' : stateOf(x) === 'ok' ? 'bg-ok' : ''"></span>
          <span v-if="x.name && x.name !== x.label" class="font-medium text-ink truncate">{{ x.name }}</span>
          <span class="font-mono text-[12px] text-muted truncate">{{ x.label }}</span>
          <span class="flex-1"></span>
          <span v-if="x.geo && stateOf(x) !== 'fail'" class="text-muted whitespace-nowrap"><span>{{ fmt.flag(x.geo.countryCode) }}</span> {{ x.geo.country }} <span class="font-mono text-[12px]">{{ x.geo.ip }}</span></span>
          <span v-else class="text-[12px] whitespace-nowrap" :class="stateOf(x) === 'fail' ? 'text-bad' : 'text-faint'">{{ t(stateOf(x) === 'fail' ? 'org.bulk.checkFailed' : 'org.bulk.notChecked') }}</span>
          <span class="badge tabular-nums gap-1" :class="x.usedBy ? 'accent' : ''" :title="count('org.bulk.usedBy', x.usedBy || 0)"><cm-icon name="users" :size="11"/>{{ x.usedBy || 0 }}</span>
        </button>
      </div>
      <template #footer><button type="button" class="btn" @click="pick.open = false">{{ t('common.cancel') }}</button></template>
    </cm-dialog>

    <cm-dialog :open="confirmStart" :title="count('org.bulk.startTitle', toStart.length)" icon="play" @close="confirmStart = false">
      <p class="m-0 text-[13px] text-muted">{{ t('org.bulk.startBody') }}</p>
      <template #footer>
        <button type="button" class="btn" @click="confirmStart = false">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" @click="confirmGo">{{ t('org.bulk.start') }}</button>
      </template>
    </cm-dialog>

    <cm-dialog :open="guard.open" :title="t('org.guard.title')" icon="alert" :width="600" @close="guardCancel">
      <div v-if="guard.checking" class="text-[13px]">
        <p class="m-0 mb-2">{{ t('org.guard.checking', { done: check.done, total: check.total }) }}</p>
        <div class="h-1.5 rounded-full bg-panel2 overflow-hidden"><div class="h-full bg-accent transition-[width] duration-200" :style="{ width: progress }"></div></div>
      </div>
      <template v-else>
        <div class="flex flex-col gap-1 text-[13px]">
          <p v-if="guard.note" class="m-0 font-medium" :class="guard.bad ? 'text-warn' : 'text-ok'">{{ guard.note }}</p>
          <p v-if="whyCount('none')" class="m-0">{{ count('org.guard.none', whyCount('none')) }}</p>
          <p v-if="whyCount('unchecked')" class="m-0">{{ count('org.guard.unchecked', whyCount('unchecked')) }}</p>
          <p v-if="whyCount('failed')" class="m-0">{{ count('org.guard.failed', whyCount('failed')) }}</p>
        </div>
        <div class="kv max-h-[240px] overflow-auto">
          <div v-for="r in guard.rows" :key="r.p.id" class="flex items-center gap-2.5 px-3.5 py-2 border-b border-line last:border-b-0 text-[13px]">
            <span class="font-semibold text-ink truncate">{{ r.p.name }}</span>
            <span v-if="r.p.assigned" class="text-muted truncate">{{ proxyName(r.p.assigned.id) }}</span>
            <span class="badge ml-auto shrink-0" :class="r.why === 'none' ? 'warn' : 'bad'">{{ t('org.guard.why.' + r.why) }}</span>
          </div>
        </div>
      </template>
      <template #footer>
        <cm-switch v-model="guard.mute" :label="t('org.guard.mute')" class="order-first mr-auto whitespace-nowrap"/>
        <button type="button" class="btn" @click="guardCancel">{{ t('common.cancel') }}</button>
        <button v-if="!guard.checking" type="button" class="btn" @click="guardAnswer(false)">{{ t('org.guard.anyway') }}</button>
        <button v-if="!guard.checking && canCheck" type="button" class="btn btn-primary" @click="guardAnswer(true)">{{ t('org.guard.checkStart') }}</button>
      </template>
    </cm-dialog>

    <cm-dialog :open="confirmDel" :title="t('org.bulk.deleteTitle', { n: ids.length })" icon="trash" :busy="busy === 'delete'" @close="confirmDel = false">
      <p class="m-0 text-[13px] text-muted">{{ t('org.bulk.deleteBody') }}</p>
      <template #footer>
        <button class="btn" :disabled="busy === 'delete'" @click="confirmDel = false">{{ t('common.cancel') }}</button>
        <button class="btn btn-danger" :disabled="busy === 'delete'" @click="run('delete')"><span v-if="busy === 'delete'" class="spin"></span><template v-else>{{ t('common.delete') }}</template></button>
      </template>
    </cm-dialog>

    <cm-dialog :open="!!results" :title="results ? t('org.bulk.resultsTitle', { action: results.label }) : ''" icon="list" :width="460" @close="results = null">
      <div v-if="results" class="kv max-h-[50vh] overflow-auto text-[13px]">
        <div v-for="r in results.results" :key="r.profileId" class="flex items-center gap-2.5 px-3.5 py-2 border-b border-line last:border-b-0">
          <cm-icon :name="r.ok ? 'check-circle' : 'x-circle'" :size="15" :class="r.ok ? 'text-ok' : 'text-bad'"/>
          <span class="font-semibold text-ink">{{ nameOf(r.profileId) }}</span>
          <span class="text-muted truncate flex-1 text-right" :title="r.error">{{ r.ok ? t('org.bulk.ok') : (r.error && r.error !== r.reason ? r.error : reason(r)) }}</span>
        </div>
      </div>
      <template #footer><button class="btn" @click="results = null">{{ t('common.close') }}</button></template>
    </cm-dialog>
  </div>`,
};

/* ---------- manage tags & groups ---------- */
CM.components.CmOrgManage = {
  props: { open: Boolean, orgx: Object },
  emits: ['close', 'changed'],
  setup(props, { emit }) {
    const { reactive, ref } = Vue;
    const nt = reactive({ name: '', color: '#6366f1', useColor: true }), ng = reactive({ name: '' });
    const arm = ref('');          // two-step delete: "tag:3" / "group:2"
    const editing = reactive({ id: null, name: '' });
    async function call(path, method, body) {
      try { const r = await api(path, { method, body: body && JSON.stringify(body) }); await props.orgx.loadOrg(); emit('changed'); return r; }
      catch (e) { toast(e.message, true); }
    }
    async function addTag() {
      if (!nt.name.trim()) return;
      if (await call('/api/tags', 'POST', { name: nt.name, color: nt.useColor ? nt.color : null })) nt.name = '';
    }
    async function addGroup() {
      if (!ng.name.trim()) return;
      if (await call('/api/groups', 'POST', { name: ng.name })) ng.name = '';
    }
    async function remove(kind, id) {
      const k = kind + ':' + id;
      if (arm.value !== k) { arm.value = k; return; }
      arm.value = '';
      await call(`/api/${kind === 'tag' ? 'tags' : 'groups'}/${id}`, 'DELETE');
    }
    async function rename(g) {
      if (editing.name.trim() && editing.name.trim() !== g.name) await call('/api/groups/' + g.id, 'PUT', { name: editing.name });
      editing.id = null;
    }
    return { nt, ng, arm, editing, addTag, addGroup, remove, rename, tagStyle, CMorg: CM.org };
  },
  template: `<cm-dialog :open="open" :title="t('org.manageTitle')" icon="tag" :width="460" @close="$emit('close')">
    <div class="flex flex-col gap-4 text-[13px] max-h-[68vh] overflow-auto">
      <section class="flex flex-col gap-2">
        <h3 class="section-title !mb-0">{{ t('org.tags') }}</h3>
        <div class="kv">
          <div v-if="!CMorg.tags.length" class="px-3.5 py-2.5 text-[12.5px] text-muted">{{ t('org.noTags') }}</div>
          <div v-for="x in CMorg.tags" :key="x.id" class="flex items-center gap-2.5 px-3.5 py-2 border-b border-line last:border-b-0">
            <span class="inline-flex items-center gap-1 h-[20px] px-2 rounded-full text-[11.5px] font-medium truncate"
                  :class="x.color ? '' : 'bg-panel2 text-muted'" :style="tagStyle(x)">{{ x.name }}</span>
            <div class="flex-1"></div>
            <button v-if="arm === 'tag:' + x.id" class="btn btn-danger btn-sm !min-w-0" :title="t('org.deleteTagHint')" @click="remove('tag', x.id)">{{ t('org.confirmDelete') }}</button>
            <button v-else class="icon-btn danger" :title="t('org.deleteTagHint')" @click="remove('tag', x.id)"><cm-icon name="trash" :size="15"/></button>
          </div>
        </div>
        <form class="flex items-center gap-2" @submit.prevent="addTag">
          <input type="color" v-model="nt.color" class="size-7 p-0.5 border border-line rounded-s bg-panel cursor-pointer shrink-0" :title="t('org.tagColor')">
          <input class="input flex-1" v-model="nt.name" maxlength="60" :placeholder="t('org.newTag')" autocomplete="off">
          <button class="btn" :disabled="!nt.name.trim()"><cm-icon name="plus" :size="14"/> {{ t('org.add') }}</button>
        </form>
      </section>
      <section class="flex flex-col gap-2">
        <h3 class="section-title !mb-0">{{ t('org.groups') }}</h3>
        <div class="kv">
          <div v-if="!CMorg.groups.length" class="px-3.5 py-2.5 text-[12.5px] text-muted">{{ t('org.noGroups') }}</div>
          <div v-for="g in CMorg.groups" :key="g.id" class="flex items-center gap-2 px-3.5 py-2 border-b border-line last:border-b-0">
            <input v-if="editing.id === g.id" class="input flex-1" v-model="editing.name" maxlength="60" @keydown.enter="rename(g)" @keydown.esc="editing.id = null" @blur="rename(g)" autofocus>
            <span v-else class="flex-1 truncate text-ink">{{ g.name }}</span>
            <button class="icon-btn" :title="t('org.rename')" @click="editing.id = g.id; editing.name = g.name"><cm-icon name="pencil" :size="15"/></button>
            <button v-if="arm === 'group:' + g.id" class="btn btn-danger btn-sm !min-w-0" :title="t('org.deleteGroupHint')" @click="remove('group', g.id)">{{ t('org.confirmDelete') }}</button>
            <button v-else class="icon-btn danger" :title="t('org.deleteGroupHint')" @click="remove('group', g.id)"><cm-icon name="trash" :size="15"/></button>
          </div>
        </div>
        <form class="flex items-center gap-2" @submit.prevent="addGroup">
          <input class="input flex-1" v-model="ng.name" maxlength="60" :placeholder="t('org.newGroup')" autocomplete="off">
          <button class="btn" :disabled="!ng.name.trim()"><cm-icon name="plus" :size="14"/> {{ t('org.add') }}</button>
        </form>
      </section>
    </div>
    <template #footer><button class="btn" @click="$emit('close')">{{ t('common.close') }}</button></template>
  </cm-dialog>`,
};

} // end file-local scope
