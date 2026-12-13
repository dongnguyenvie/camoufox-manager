/* Proxies: the `useProxies(ctx)` composable used by the profile table (list, check, assign) and the
   Proxy library page (add / edit / delete, import a list, check, assign to profiles, assign a list in
   order). Passwords never reach the UI (the API only says hasPassword; the field is write-only). */

I18N.add({
  en: {
    'proxies.none': 'No proxy (machine IP)',
    'proxies.alive': 'Proxy OK: {ip} · {country} · {tz}',
    'proxies.failed': 'Proxy failed: {msg}',
    'proxies.assigned': 'Proxy assigned — applies at next Start',
    'proxies.cleared': 'Proxy removed — uses the machine IP',
    'proxies.intro': 'Proxies are stored on this machine and checked only when you ask. Stored passwords stay hidden.',
    'proxies.search': 'Search name, server or country',
    'proxies.col.name': 'Name',
    'proxies.col.connection': 'Connection',
    'proxies.col.credentials': 'Credentials',
    'proxies.col.lastCheck': 'Last check',
    'proxies.col.relay': 'Local port',
    'proxies.col.profiles': 'Profiles',
    'proxies.noUser': 'No username',
    'proxies.passwordStored': 'Password stored',
    'proxies.noPassword': 'No password',
    'proxies.notChecked': 'Not checked',
    'proxies.check': 'Check',
    'proxies.empty': 'No proxies yet.',
    'proxies.emptyBody': 'Add one manually or import a list. Profiles without a proxy use the machine IP.',
    'proxies.noMatch': 'No matching proxies',
    'proxies.noMatchBody': 'Try another search term.',
    'proxies.checkAll': 'Check all proxies',
    'proxies.checkAllDone': 'Checked {ok} of {total} proxies',
    'proxies.checkAllFailed': 'Checked {ok} of {total} proxies ({bad} failed)',
    'proxies.add': 'Add proxy',
    'proxies.edit': 'Edit',
    'proxies.editTitle': 'Edit proxy',
    'proxies.addTitle': 'Add proxy',
    'proxies.newOption': '+ New proxy…',
    'proxies.newLine': 'New proxy',
    'proxies.newLineHint': 'host:port, host:port:user:pass or scheme://user:pass@host:port. It is saved to the Proxy library.',
    'proxies.newDuplicate': 'This proxy is already in the library; choose it from the list.',
    'proxies.import': 'Import list',
    'proxies.importTitle': 'Import a list',
    'proxies.importHint': 'One proxy per line. Lines that are valid are saved; lines we cannot read come back so you can fix them.',
    'proxies.formats': 'Accepted formats',
    'proxies.formatsNote': 'Percent-encode special characters in credentials. Add an optional change-IP link at the end of a line in square brackets.',
    'proxies.formatsRotate': 'with a change-IP link',
    'proxies.resultSummary': 'Added {n}, skipped {s} duplicates, {r} lines not understood',
    'proxies.badLines': 'Lines not understood',
    'proxies.fixHint': 'Fix these lines and retry. Only the lines that failed are kept here.',
    'proxies.retry': 'Retry these lines',
    'proxies.done': 'Done',
    'proxies.autoCheck': 'Checking proxies {done}/{total}',
    'proxies.autoCheckDone': 'Checked {total} proxies: {ok} working, {bad} failed',
    'proxies.importFailed': 'Import failed: {msg}',
    'proxies.importDo': 'Import',
        'proxies.line': 'Line {n}',
    'proxies.f.name': 'Name',
    'proxies.f.nameHint': 'Optional — defaults to host:port',
    'proxies.f.scheme': 'Protocol',
    'proxies.f.schemeHint': 'How the manager talks to the proxy, not to the websites. Most providers: HTTP or SOCKS5.',
    'proxies.f.host': 'Server',
    'proxies.f.hostHint': 'Only host or [IPv6] here — full URLs belong in Import',
    'proxies.f.port': 'Port',
    'proxies.f.user': 'Username',
    'proxies.f.pass': 'Password',
    'proxies.f.passKeep': 'Unchanged (stored)',
    'proxies.f.passClear': 'Remove the stored password',
    'proxies.f.rotateUrl': 'Change-IP link',
    'proxies.f.rotateUrlHint': 'Optional. http(s) link of a rotating provider; opened directly (not through the proxy). It may contain a token — keep it private.',
    'proxies.f.rotateOnStart': 'Change IP before every start',
    'proxies.rotate': 'Change IP',
    'proxies.rotated': 'IP changed: {ip} · {country} · {tz}',
    'proxies.rotatedNoGeo': 'IP change requested, but the re-check failed: {msg}',
    'proxies.rotateFailed': 'Change IP failed: {msg}',
    'proxies.saved': 'Proxy saved',
    'proxies.deleteTitle': 'Delete proxy?',
    'proxies.deleteBody': '{name} will be removed and unassigned from the profiles that use it.',
    'proxies.deleted': 'Proxy deleted',
    'proxies.assign': 'Assign',
    'proxies.assignTitle': 'Assign {name} to profiles',
    'proxies.assignHint': 'Closed profiles only. The proxy applies at the next Start.',
    'proxies.assignDo': 'Assign to {n}',
    'proxies.assignDone': 'Assigned to {n} profiles',
    'proxies.assignSkipped': '{n} skipped: {why}',
    'proxies.noProfiles': 'No profiles yet.',
    'proxies.running': 'running',
    'proxies.selectAll': 'Select all closed',
    'proxies.seq': 'Assign proxy list',
    'proxies.seqTitle': 'Assign a proxy list in order',
    'proxies.seqHint': 'Click profiles and proxies in the order you want: the first profile gets the first proxy, and so on. No proxies selected = the whole library in order. Proxies whose exit IP or server another profile already uses are skipped.',
    'proxies.seqProfiles': 'Profiles',
    'proxies.seqProxies': 'Proxies',
    'proxies.seqPreview': 'Preview mapping',
    'proxies.seqApply': 'Apply',
    'proxies.seqNeed': 'Select at least one profile',
    'proxies.seqSkippedIp': '{n} proxies skipped (IP already in use)',
    'proxies.seqDone': 'Assigned {n} profiles',
    'proxies.seqClear': 'Clear selection',
    'proxies.why.not-found': 'not found',
    'proxies.why.running': 'running — stop it first',
    'proxies.why.no-proxy': 'no proxy left',
    'proxies.why.error': 'error',
    'proxies.err.bad-scheme': 'Unknown protocol (use http, https, socks4, socks4a, socks5 or socks5h)',
    'proxies.err.bad-port': 'Invalid port',
    'proxies.err.bad-host': 'Invalid server',
    'proxies.err.bad-format': 'Not host:port',
    'proxies.err.bad-credentials': 'Invalid credentials (percent-encoding, or SOCKS5 needs both, 1–255 bytes)',
    'proxies.err.creds-not-allowed': 'SOCKS4 does not take credentials',
    'proxies.err.has-path': 'Paths, queries and fragments are not accepted',
    'proxies.err.bad-name': 'Name too long',
  },
  vi: {
    'proxies.none': 'Không proxy (IP máy)',
    'proxies.alive': 'Proxy sống: {ip} · {country} · {tz}',
    'proxies.failed': 'Proxy lỗi: {msg}',
    'proxies.assigned': 'Đã gán proxy — áp dụng khi Start',
    'proxies.cleared': 'Đã bỏ proxy riêng — dùng IP máy',
    'proxies.intro': 'Proxy lưu ở máy này và chỉ được kiểm tra khi bạn yêu cầu. Mật khẩu đã lưu luôn được ẩn.',
    'proxies.search': 'Tìm theo tên, server, quốc gia',
    'proxies.col.name': 'Tên',
    'proxies.col.connection': 'Kết nối',
    'proxies.col.credentials': 'Đăng nhập',
    'proxies.col.lastCheck': 'Kiểm tra gần nhất',
    'proxies.col.relay': 'Cổng local',
    'proxies.col.profiles': 'Profile',
    'proxies.noUser': 'Không username',
    'proxies.passwordStored': 'Đã lưu mật khẩu',
    'proxies.noPassword': 'Không mật khẩu',
    'proxies.notChecked': 'Chưa kiểm tra',
    'proxies.check': 'Kiểm tra',
    'proxies.empty': 'Chưa có proxy nào.',
    'proxies.emptyBody': 'Thêm thủ công hoặc nhập cả danh sách. Profile không gán proxy sẽ dùng IP máy.',
    'proxies.noMatch': 'Không tìm thấy proxy phù hợp',
    'proxies.noMatchBody': 'Thử từ khoá tìm kiếm khác.',
    'proxies.checkAll': 'Kiểm tra tất cả proxy',
    'proxies.checkAllDone': 'Đã kiểm tra {ok}/{total} proxy',
    'proxies.checkAllFailed': 'Đã kiểm tra {ok}/{total} proxy ({bad} lỗi)',
    'proxies.add': 'Thêm proxy',
    'proxies.edit': 'Sửa',
    'proxies.editTitle': 'Sửa proxy',
    'proxies.addTitle': 'Thêm proxy',
    'proxies.newOption': '+ Proxy mới…',
    'proxies.newLine': 'Proxy mới',
    'proxies.newLineHint': 'host:port, host:port:user:pass hoặc scheme://user:pass@host:port. Proxy được lưu vào thư viện Proxy.',
    'proxies.newDuplicate': 'Proxy này đã có trong thư viện, hãy chọn nó trong danh sách.',
    'proxies.import': 'Nhập danh sách',
    'proxies.importTitle': 'Nhập danh sách proxy',
    'proxies.importHint': 'Mỗi dòng một proxy. Dòng hợp lệ được lưu ngay; dòng không đọc được sẽ hiện lại để bạn sửa.',
    'proxies.formats': 'Định dạng được hỗ trợ',
    'proxies.formatsNote': 'Ký tự đặc biệt trong tài khoản cần mã hoá phần trăm. Có thể thêm link đổi IP ở cuối dòng, đặt trong ngoặc vuông.',
    'proxies.formatsRotate': 'kèm link đổi IP',
    'proxies.resultSummary': 'Đã thêm {n}, bỏ qua {s} dòng trùng, {r} dòng không đọc được',
    'proxies.badLines': 'Các dòng không đọc được',
    'proxies.fixHint': 'Sửa các dòng này rồi thử lại. Chỉ còn lại những dòng bị lỗi.',
    'proxies.retry': 'Thử lại các dòng này',
    'proxies.done': 'Xong',
    'proxies.autoCheck': 'Đang kiểm tra proxy {done}/{total}',
    'proxies.autoCheckDone': 'Đã kiểm tra {total} proxy: {ok} dùng được, {bad} lỗi',
    'proxies.importFailed': 'Nhập thất bại: {msg}',
    'proxies.importDo': 'Nhập',
        'proxies.line': 'Dòng {n}',
    'proxies.f.name': 'Tên',
    'proxies.f.nameHint': 'Tuỳ chọn — mặc định là host:port',
    'proxies.f.scheme': 'Giao thức',
    'proxies.f.schemeHint': 'Cách ứng dụng nói chuyện với proxy, không phải với website. Đa số nhà cung cấp: HTTP hoặc SOCKS5.',
    'proxies.f.host': 'Server',
    'proxies.f.hostHint': 'Chỉ host hoặc [IPv6] — URL đầy đủ dùng ở phần Nhập danh sách',
    'proxies.f.port': 'Cổng',
    'proxies.f.user': 'Username',
    'proxies.f.pass': 'Mật khẩu',
    'proxies.f.passKeep': 'Giữ nguyên (đã lưu)',
    'proxies.f.passClear': 'Xoá mật khẩu đã lưu',
    'proxies.f.rotateUrl': 'Link đổi IP',
    'proxies.f.rotateUrlHint': 'Tuỳ chọn. Link http(s) của nhà cung cấp proxy xoay; được gọi trực tiếp (không qua proxy). Link có thể chứa token — hãy giữ kín.',
    'proxies.f.rotateOnStart': 'Đổi IP trước mỗi lần Start',
    'proxies.rotate': 'Đổi IP',
    'proxies.rotated': 'Đã đổi IP: {ip} · {country} · {tz}',
    'proxies.rotatedNoGeo': 'Đã gọi đổi IP nhưng kiểm tra lại lỗi: {msg}',
    'proxies.rotateFailed': 'Đổi IP lỗi: {msg}',
    'proxies.saved': 'Đã lưu proxy',
    'proxies.deleteTitle': 'Xoá proxy?',
    'proxies.deleteBody': '{name} sẽ bị xoá và gỡ khỏi các profile đang dùng.',
    'proxies.deleted': 'Đã xoá proxy',
    'proxies.assign': 'Gán',
    'proxies.assignTitle': 'Gán {name} cho profile',
    'proxies.assignHint': 'Chỉ profile đang đóng. Proxy áp dụng ở lần Start sau.',
    'proxies.assignDo': 'Gán cho {n}',
    'proxies.assignDone': 'Đã gán cho {n} profile',
    'proxies.assignSkipped': 'Bỏ qua {n}: {why}',
    'proxies.noProfiles': 'Chưa có profile nào.',
    'proxies.running': 'đang chạy',
    'proxies.selectAll': 'Chọn tất cả profile đang đóng',
    'proxies.seq': 'Gán danh sách proxy',
    'proxies.seqTitle': 'Gán danh sách proxy theo thứ tự',
    'proxies.seqHint': 'Bấm chọn profile và proxy theo thứ tự mong muốn: profile đầu nhận proxy đầu, và cứ thế. Không chọn proxy = cả thư viện theo thứ tự. Proxy có IP ra hoặc server mà profile khác đã dùng sẽ bị bỏ qua.',
    'proxies.seqProfiles': 'Profile',
    'proxies.seqProxies': 'Proxy',
    'proxies.seqPreview': 'Xem trước',
    'proxies.seqApply': 'Áp dụng',
    'proxies.seqNeed': 'Chọn ít nhất một profile',
    'proxies.seqSkippedIp': 'Bỏ qua {n} proxy (IP đã được dùng)',
    'proxies.seqDone': 'Đã gán cho {n} profile',
    'proxies.seqClear': 'Bỏ chọn',
    'proxies.why.not-found': 'không tìm thấy',
    'proxies.why.running': 'đang chạy — hãy dừng trước',
    'proxies.why.no-proxy': 'hết proxy',
    'proxies.why.error': 'lỗi',
    'proxies.err.bad-scheme': 'Giao thức lạ (dùng http, https, socks4, socks4a, socks5 hoặc socks5h)',
    'proxies.err.bad-port': 'Cổng không hợp lệ',
    'proxies.err.bad-host': 'Server không hợp lệ',
    'proxies.err.bad-format': 'Không phải host:port',
    'proxies.err.bad-credentials': 'Tài khoản không hợp lệ (mã hoá phần trăm, hoặc SOCKS5 cần cả hai, 1–255 byte)',
    'proxies.err.creds-not-allowed': 'SOCKS4 không dùng tài khoản',
    'proxies.err.has-path': 'Không nhận đường dẫn, query hay fragment',
    'proxies.err.bad-name': 'Tên quá dài',
  },
});

/* One pasted proxy line -> saved library proxy (via /api/proxies/import, same formats as Import list).
   Returns the proxy id; throws a translated message for a bad line. An exact duplicate already in the
   library is reused when it can be matched by host and port. */
async function proxyFromLine(line) {
  const text = line.trim();
  if (!text) throw new Error(t('proxies.err.bad-format'));
  if (text.includes('\n')) throw new Error(t('proxies.err.bad-format'));
  const r = await fetch('/api/proxies/import', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
  const j = await r.json().catch(() => ({}));
  if (j.rejected && j.rejected.length) throw new Error(t('proxies.err.' + j.rejected[0].code));
  if (!r.ok) throw new Error(j.error || r.statusText);
  if (j.created.length) return j.created[0].id;
  const all = (await api('/api/proxies')).proxies;
  const hit = all.filter(x => text.includes(x.host) && text.includes(':' + x.serverPort));
  if (hit.length === 1) return hit[0].id;
  throw new Error(t('proxies.newDuplicate'));
}

/* The "assign proxies in order" dialog, shared by the Proxies page and the profile bulk bar.
   Props: `open`, `profileIds` (profiles to pre-select, optional). Emits `close` and `done` (after
   the assignment was applied). It loads the profiles and the proxy library itself when it opens. */
CM.components.CmAssignSeq = {
  props: { open: Boolean, profileIds: { type: Array, default: () => [] } },
  emits: ['close', 'done'],
  setup(props, { emit }) {
    const profiles = Vue.ref([]), proxies = Vue.ref([]);
    const seq = Vue.reactive({ busy: false, profiles: [], proxies: [], result: null });
    const why = r => t('proxies.why.' + r);
    const closed = Vue.computed(() => profiles.value.filter(p => !p.running));
    async function open() {
      Object.assign(seq, { busy: false, profiles: [], proxies: [], result: null });
      try {
        const [ov, px] = await Promise.all([api('/api/overview'), api('/api/proxies')]);
        profiles.value = ov.profiles.map(p => ({ id: p.id, name: p.name, running: !!p.running }));
        proxies.value = px.proxies;
        const ok = new Set(profiles.value.filter(p => !p.running).map(p => p.id));
        seq.profiles = props.profileIds.filter(id => ok.has(id));
      } catch (e) { toast(t('common.loadFailed', { msg: e.message }), true); }
    }
    Vue.watch(() => props.open, v => { if (v) open(); }, { immediate: true });
    function pick(list, id) {
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.push(id);
      seq.result = null;
    }
    const nameOf = id => profiles.value.find(p => p.id === id)?.name || id;
    const proxyName = id => proxies.value.find(p => p.id === id)?.name || '#' + id;
    async function runSeq(dryRun) {
      seq.busy = true;
      try {
        const body = { profileIds: seq.profiles, proxyIds: seq.proxies.length ? seq.proxies : null, dryRun };
        const r = await api('/api/proxies/assign-sequence', { method: 'POST', body: JSON.stringify(body) });
        if (dryRun) seq.result = r;
        else { toast(t('proxies.seqDone', { n: r.pairs.filter(p => p.applied).length })); emit('close'); emit('done'); }
      } catch (e) { toast(e.message, true); }
      seq.busy = false;
    }
    return { seq, profiles, proxies, closed, why, pick, nameOf, proxyName, runSeq };
  },
  template: `<div>
    <cm-dialog :open="open" :title="t('proxies.seqTitle')" icon="link" :busy="seq.busy" :width="720" @close="$emit('close')">
      <p class="m-0 text-[12.5px] text-muted">{{ t('proxies.seqHint') }}</p>
      <div class="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <div>
          <div class="flex items-center justify-between mb-1.5 px-1">
            <span class="text-[12px] font-semibold text-muted">{{ t('proxies.seqProfiles') }} <span class="tabular-nums text-faint">({{ seq.profiles.length }})</span></span>
            <button v-if="seq.profiles.length" type="button" class="btn btn-plain btn-sm !h-5 !px-1.5 text-muted" @click="seq.profiles = []; seq.result = null">{{ t('proxies.seqClear') }}</button>
          </div>
          <div class="max-h-[220px] overflow-auto bg-panel border border-line rounded-m">
            <button v-for="p in closed" :key="p.id" type="button" @click="pick(seq.profiles, p.id)" class="w-full flex items-center gap-2.5 px-3 py-1.5 text-[13px] text-left bg-transparent border-0 border-b border-line last:border-0 cursor-pointer hover:bg-hover" :class="seq.profiles.includes(p.id) ? 'font-medium text-ink' : 'text-ink'">
              <span class="inline-grid place-items-center size-5 rounded-full text-[11px] tabular-nums shrink-0" :class="seq.profiles.includes(p.id) ? 'bg-accent text-white font-semibold' : 'border border-line2 text-faint'">{{ seq.profiles.includes(p.id) ? seq.profiles.indexOf(p.id) + 1 : '' }}</span>
              <span class="truncate">{{ p.name }}</span>
            </button>
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between mb-1.5 px-1">
            <span class="text-[12px] font-semibold text-muted">{{ t('proxies.seqProxies') }} <span class="tabular-nums text-faint">({{ seq.proxies.length || proxies.length }})</span></span>
            <button v-if="seq.proxies.length" type="button" class="btn btn-plain btn-sm !h-5 !px-1.5 text-muted" @click="seq.proxies = []; seq.result = null">{{ t('proxies.seqClear') }}</button>
          </div>
          <div class="max-h-[220px] overflow-auto bg-panel border border-line rounded-m">
            <button v-for="p in proxies" :key="p.id" type="button" @click="pick(seq.proxies, p.id)" class="w-full flex items-center gap-2.5 px-3 py-1.5 text-[13px] text-left bg-transparent border-0 border-b border-line last:border-0 cursor-pointer hover:bg-hover" :class="seq.proxies.includes(p.id) ? 'font-medium text-ink' : 'text-ink'">
              <span class="inline-grid place-items-center size-5 rounded-full text-[11px] tabular-nums shrink-0" :class="seq.proxies.includes(p.id) ? 'bg-accent text-white font-semibold' : 'border border-line2 text-faint'">{{ seq.proxies.includes(p.id) ? seq.proxies.indexOf(p.id) + 1 : '' }}</span>
              <span class="flex-1 truncate">{{ p.name }}</span>
              <span v-if="p.geo?.ip" class="font-mono text-faint text-[11.5px]">{{ p.geo.ip }}</span>
            </button>
          </div>
        </div>
      </div>
      <div v-if="seq.result" class="text-[12.5px] bg-panel border border-line rounded-m p-3 flex flex-col gap-1.5 max-h-[160px] overflow-auto">
        <div v-for="p in seq.result.pairs" :key="p.profileId" class="flex items-center gap-2">
          <span class="truncate">{{ nameOf(p.profileId) }}</span>
          <cm-icon name="arrow-right" :size="13" class="text-faint shrink-0"/>
          <span v-if="p.proxyId" class="font-medium text-ink truncate">{{ proxyName(p.proxyId) }}</span>
          <span v-else class="badge bad">{{ why(p.reason) }}</span>
        </div>
        <div v-if="seq.result.skippedProxies.length" class="text-faint text-[12px] pt-1 border-t border-line">{{ t('proxies.seqSkippedIp', { n: seq.result.skippedProxies.length }) }}</div>
      </div>
      <template #footer>
        <button class="btn" :disabled="seq.busy" @click="seq.open = false">{{ t('common.cancel') }}</button>
        <button class="btn" :disabled="seq.busy || !seq.profiles.length" :title="seq.profiles.length ? '' : t('proxies.seqNeed')" @click="runSeq(true)">{{ t('proxies.seqPreview') }}</button>
        <button class="btn btn-primary" :disabled="seq.busy || !seq.result" @click="runSeq(false)">
          <span v-if="seq.busy" class="spin"></span><template v-else>{{ t('proxies.seqApply') }}</template>
        </button>
      </template>
    </cm-dialog>
  </div>`,
};

/* ctx = { load } — reload callback of the page that uses it. */
function useProxies(ctx) {
  const proxies = Vue.ref([]), checking = Vue.ref(null);

  async function fetchProxies() {
    proxies.value = (await api('/api/proxies')).proxies;
  }

  async function check(id) {
    checking.value = id;
    try {
      const g = await api(`/api/proxies/${id}/check`, { method: 'POST' });
      toast(t('proxies.alive', { ip: g.ip, country: g.country, tz: g.timezone }));
    } catch (err) { toast(t('proxies.failed', { msg: err.message }), true); }
    checking.value = null; ctx.load && ctx.load();
  }

  async function rotate(id) {
    checking.value = id;
    try {
      const r = await api(`/api/proxies/${id}/rotate`, { method: 'POST' });
      if (!r.ok) toast(t('proxies.rotateFailed', { msg: r.error }), true);
      else if (r.geo) toast(t('proxies.rotated', { ip: r.geo.ip, country: r.geo.country, tz: r.geo.timezone }));
      else toast(t('proxies.rotatedNoGeo', { msg: r.error }), true);
    } catch (err) { toast(t('proxies.rotateFailed', { msg: err.message }), true); }
    checking.value = null; ctx.load && ctx.load();
  }

  async function assign(p, e) {
    const proxyId = e.target.value === '' ? null : Number(e.target.value);
    e.target.blur();
    try {
      await api(`/api/profiles/${p.id}/assign`, { method: 'POST', body: JSON.stringify({ proxyId }) });
      toast(t(proxyId === null ? 'proxies.cleared' : 'proxies.assigned'));
      if (proxyId !== null) await api(`/api/proxies/${proxyId}/check`, { method: 'POST' }).catch(err => toast(t('proxies.failed', { msg: err.message }), true));
    } catch (err) { toast(err.message, true); }
    ctx.load && ctx.load();
  }

  return { proxies, checking, fetchProxies, check, rotate, assign, noProxy: () => t('proxies.none') };
}

CM.pages.proxies = {
  setup() {
    const loaded = Vue.ref(false), q = Vue.ref(''), profiles = Vue.ref([]), checkingAll = Vue.ref(false);
    const px = useProxies({ load: () => load() });
    async function load() {
      try {
        const [ov] = await Promise.all([api('/api/overview'), px.fetchProxies()]);
        profiles.value = ov.profiles.map(p => ({ id: p.id, name: p.name, running: !!p.running }));
      } catch (e) { toast(t('common.loadFailed', { msg: e.message }), true); }
      loaded.value = true;
    }
    Vue.onMounted(load);

    async function checkAll() {
      if (checkingAll.value || !px.proxies.value.length) return;
      checkingAll.value = true;
      const ids = px.proxies.value.map(p => p.id);
      let ok = 0, bad = 0;
      for (const id of ids) {
        px.checking.value = id;
        try { await api(`/api/proxies/${id}/check`, { method: 'POST' }); ok++; }
        catch (_) { bad++; }
      }
      px.checking.value = null;
      checkingAll.value = false;
      await load();
      toast(t(bad ? 'proxies.checkAllFailed' : 'proxies.checkAllDone', { ok, total: ids.length, bad }), bad > 0);
    }

    const columns = Vue.computed(() => [
      { key: 'name', label: t('proxies.col.name') },
      { key: 'connection', label: t('proxies.col.connection') },
      { key: 'credentials', label: t('proxies.col.credentials') },
      { key: 'lastCheck', label: t('proxies.col.lastCheck') },
      { key: 'usedBy', label: t('proxies.col.profiles'), cls: 'tabular-nums' },
      { key: 'actions', label: '', cls: 'text-right whitespace-nowrap', hcls: 'text-right' },
    ]);
    const rows = Vue.computed(() => {
      const n = q.value.toLowerCase();
      return px.proxies.value.filter(p => !n || [p.name, p.label, p.scheme, p.geo?.country, p.geo?.countryCode, p.geo?.ip].some(v => (v || '').toLowerCase().includes(n)));
    });
    const schemes = ['http', 'https', 'socks4', 'socks4a', 'socks5', 'socks5h'];
    const why = r => t('proxies.why.' + r);
    /* ---- add / edit ---- */
    const form = Vue.reactive({ open: false, id: null, busy: false, name: '', scheme: 'http', host: '', port: '', username: '', password: '', hasPassword: false, clearPassword: false, rotateUrl: '', rotateOnStart: false });
    function openForm(p) {
      Object.assign(form, p
        ? { id: p.id, name: p.name, scheme: p.scheme, host: p.host, port: String(p.serverPort), username: p.username || '', password: '', hasPassword: p.hasPassword, rotateUrl: p.rotateUrl || '', rotateOnStart: !!p.rotateOnStart }
        : { id: null, name: '', scheme: 'http', host: '', port: '', username: '', password: '', hasPassword: false, rotateUrl: '', rotateOnStart: false },
        { open: true, clearPassword: false });
    }
    async function saveForm() {
      form.busy = true;
      try {
        const body = { name: form.name, scheme: form.scheme, host: form.host, port: Number(form.port), username: form.username || null, rotateUrl: form.rotateUrl.trim() || null, rotateOnStart: form.rotateOnStart && !!form.rotateUrl.trim() };
        if (form.password) body.password = form.password;
        if (form.clearPassword) body.clearPassword = true;
        await api(form.id ? `/api/proxies/${form.id}` : '/api/proxies', { method: form.id ? 'PUT' : 'POST', body: JSON.stringify(body) });
        form.open = false; form.password = '';
        toast(t('proxies.saved')); load();
      } catch (e) { toast(e.message, true); }
      form.busy = false;
    }

    /* ---- delete ---- */
    const del = Vue.reactive({ open: false, busy: false, p: null });
    async function doDelete() {
      del.busy = true;
      try { await api(`/api/proxies/${del.p.id}`, { method: 'DELETE' }); del.open = false; toast(t('proxies.deleted')); load(); }
      catch (e) { toast(e.message, true); }
      del.busy = false;
    }

    /* ---- import: valid lines are saved, bad lines come back to fix; new proxies are checked ---- */
    const imp = Vue.reactive({ open: false, busy: false, text: '', result: null, bad: [], fix: '', check: null });
    function openImport() { Object.assign(imp, { open: true, busy: false, text: '', result: null, bad: [], fix: '', check: null }); }
    const FORMATS = ['host:port', 'host:port:user:pass', 'user:pass@host:port', 'socks5://user:pass@host:port', 'socks5://[::1]:1080', 'host:port [https://example.com/change-ip?key=…]'];
    async function doImport(retry) {
      const text = retry ? imp.fix : imp.text;
      imp.busy = true;
      try {
        const r = await fetch('/api/proxies/import', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || r.statusText);
        const lines = text.split('\n');
        const prev = retry && imp.result ? imp.result : { added: 0, skipped: 0 };
        imp.result = { added: prev.added + j.created.length, skipped: prev.skipped + j.skipped.length };
        imp.bad = j.rejected.map(x => ({ line: x.line, code: x.code, text: (lines[x.line - 1] || '').trim() }));
        imp.fix = imp.bad.map(x => x.text).join('\n');
        load();
        if (j.created.length) autoCheck(j.created.map(p => p.id));
      } catch (e) { toast(t('proxies.importFailed', { msg: e.message }), true); }
      imp.busy = false;
    }
    async function autoCheck(ids) {
      const c = imp.check = { done: 0, total: ids.length, ok: 0, bad: 0, running: true };
      for (const id of ids) {
        try { await api(`/api/proxies/${id}/check`, { method: 'POST' }); c.ok++; } catch (_) { c.bad++; }
        c.done++;
      }
      c.running = false;
      load();
    }

    /* Deep link #/proxies/import (e.g. from the setup card) opens the import dialog, then the hash is reset
       to #/proxies so the link works again. */
    function routeImport() {
      if (location.hash.replace(/\/+$/, '') !== '#/proxies/import') return;
      history.replaceState(null, '', '#/proxies');
      openImport();
    }
    Vue.onMounted(() => { routeImport(); window.addEventListener('hashchange', routeImport); });
    Vue.onBeforeUnmount(() => window.removeEventListener('hashchange', routeImport));

    /* ---- assign one proxy to many profiles ---- */
    const asg = Vue.reactive({ open: false, busy: false, p: null, sel: [] });
    function openAssign(p) { Object.assign(asg, { open: true, p, sel: [] }); }
    const closed = Vue.computed(() => profiles.value.filter(p => !p.running));
    function toggleAll() { asg.sel = asg.sel.length === closed.value.length ? [] : closed.value.map(p => p.id); }
    async function doAssign() {
      asg.busy = true;
      try {
        const r = (await api(`/api/proxies/${asg.p.id}/assign`, { method: 'POST', body: JSON.stringify({ profileIds: asg.sel }) })).results;
        const bad = r.filter(x => !x.ok);
        toast(t('proxies.assignDone', { n: r.length - bad.length }) + (bad.length ? '\n' + t('proxies.assignSkipped', { n: bad.length, why: why(bad[0].reason) }) : ''), bad.length > 0);
        asg.open = false; load();
      } catch (e) { toast(e.message, true); }
      asg.busy = false;
    }

    /* ---- assign a list in order (dialog is CM.components.CmAssignSeq) ---- */
    const seq = Vue.reactive({ open: false });
    function openSeq() { seq.open = true; }

    return { ...px, loaded, q, checkingAll, checkAll, columns, rows, fmt, schemes, why, profiles, closed,
      form, openForm, saveForm, del, doDelete, imp, openImport, doImport, FORMATS, asg, openAssign, toggleAll, doAssign,
      seq, openSeq };
  },
  template: `<cm-page :title="t('nav.proxies')" :count="proxies.length">
    <template #tools>
      <div class="search">
        <cm-icon name="search" :size="14"/>
        <input v-model="q" :placeholder="t('proxies.search')" autocomplete="off">
        <button v-if="q" type="button" class="icon-btn !size-5" :title="t('common.close')" :aria-label="t('common.close')" @click="q = ''"><cm-icon name="x" :size="12"/></button>
      </div>
    </template>
    <template #actions>
      <button class="icon-btn" :disabled="checkingAll || !proxies.length" :title="t('proxies.checkAll')" :aria-label="t('proxies.checkAll')" @click="checkAll">
        <span v-if="checkingAll" class="spin"></span><cm-icon v-else name="refresh" :size="16"/>
      </button>
      <button class="btn" @click="openSeq()" :disabled="!proxies.length || !profiles.length"><cm-icon name="link" :size="14"/> {{ t('proxies.seq') }}</button>
      <button class="btn" @click="openImport()"><cm-icon name="upload" :size="14"/> {{ t('proxies.import') }}</button>
      <button class="btn btn-primary" @click="openForm()"><cm-icon name="plus" :size="14"/> {{ t('proxies.add') }}</button>
    </template>
    <p class="m-0 mb-3 text-[12.5px] text-muted">{{ t('proxies.intro') }}</p>
    <cm-table :columns="columns" :rows="rows" :loading="!loaded" empty-icon="network" :empty="t('proxies.empty')">
      <template #empty>
        <cm-empty v-if="!proxies.length" icon="network" :title="t('proxies.empty')" :body="t('proxies.emptyBody')">
          <button class="btn" @click="openImport()"><cm-icon name="upload" :size="14"/> {{ t('proxies.import') }}</button>
          <button class="btn btn-primary" @click="openForm()"><cm-icon name="plus" :size="14"/> {{ t('proxies.add') }}</button>
        </cm-empty>
        <cm-empty v-else icon="search" :title="t('proxies.noMatch')" :body="t('proxies.noMatchBody')"/>
      </template>
      <template #cell-name="{ row }">
        <div class="font-medium text-ink whitespace-nowrap">{{ row.name }}</div>
        <div v-if="row.geo" class="text-[11.5px] text-muted flex items-center gap-1 mt-0.5 whitespace-nowrap">
          <span>{{ fmt.flag(row.geo.countryCode) }}</span>
          <span>{{ row.geo.country || row.geo.countryCode }}</span>
        </div>
      </template>
      <template #cell-connection="{ row }">
        <div class="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span class="badge font-mono">{{ row.scheme }}</span>
          <span class="font-mono text-[12px] text-ink">{{ row.label }}</span>
          <span v-if="row.rotateUrl" class="badge accent" :title="t('proxies.rotate')"><cm-icon name="sync" :size="11"/></span>
        </div>
      </template>
      <template #cell-credentials="{ row }">
        <div class="text-[12.5px] whitespace-nowrap" :class="row.username ? 'text-ink font-mono' : 'text-faint'">{{ row.username || t('proxies.noUser') }}</div>
        <div class="inline-flex items-center gap-1 text-[11.5px] whitespace-nowrap" :class="row.hasPassword ? 'text-muted' : 'text-faint'">
          <cm-icon v-if="row.hasPassword" name="lock" :size="11"/>{{ row.hasPassword ? t('proxies.passwordStored') : t('proxies.noPassword') }}
        </div>
      </template>
      <template #cell-lastCheck="{ row }">
        <template v-if="row.geo">
          <div class="inline-flex items-center gap-1.5">
            <span class="dot bg-ok"></span>
            <span class="font-mono text-[12px] text-ink">{{ row.geo.ip }}</span>
            <span v-if="row.geo.latencyMs != null" class="badge ok tabular-nums">{{ row.geo.latencyMs }} ms</span>
          </div>
          <div class="text-[11.5px] text-faint mt-0.5">{{ [row.geo.city, row.geo.timezone, fmt.ago(row.geo.checkedAt)].filter(Boolean).join(' · ') }}</div>
        </template>
        <span v-else class="inline-flex items-center gap-1.5 text-faint text-[12.5px]"><span class="dot"></span>{{ t('proxies.notChecked') }}</span>
      </template>
      <template #cell-usedBy="{ row }">
        <span class="badge tabular-nums" :class="(row.usedBy ?? 0) > 0 ? 'accent' : ''">{{ row.usedBy ?? 0 }}</span>
      </template>
      <template #cell-actions="{ row }">
        <span class="row-acts">
          <button class="icon-btn" :disabled="checking === row.id || checkingAll" :title="t('proxies.check')" :aria-label="t('proxies.check')" @click="check(row.id)">
            <span v-if="checking === row.id" class="spin"></span><cm-icon v-else name="refresh" :size="15"/>
          </button>
          <button v-if="row.rotateUrl" class="icon-btn" :disabled="checking === row.id || checkingAll" :title="t('proxies.rotate')" :aria-label="t('proxies.rotate')" @click="rotate(row.id)">
            <cm-icon name="sync" :size="15"/>
          </button>
          <button class="icon-btn" :title="t('proxies.assign')" :aria-label="t('proxies.assign')" @click="openAssign(row)">
            <cm-icon name="users" :size="15"/>
          </button>
          <button class="icon-btn" :title="t('proxies.edit')" :aria-label="t('proxies.edit')" @click="openForm(row)">
            <cm-icon name="pencil" :size="15"/>
          </button>
          <span class="sep"></span>
          <button class="icon-btn danger" :title="t('common.delete')" :aria-label="t('common.delete')" @click="del.p = row; del.open = true">
            <cm-icon name="trash" :size="15"/>
          </button>
        </span>
      </template>
    </cm-table>

    <cm-dialog :open="form.open" :title="form.id ? t('proxies.editTitle') : t('proxies.addTitle')" :icon="form.id ? 'pencil' : 'network'" :busy="form.busy" :width="460" @close="form.open = false">
      <form id="proxy-form" class="flex flex-col gap-3 max-h-[68vh] overflow-auto -mx-1 px-1 py-0.5" @submit.prevent="saveForm">
        <cm-field :label="t('proxies.f.name')" :hint="t('proxies.f.nameHint')"><input class="input" v-model="form.name" autocomplete="off"></cm-field>
        <cm-field :label="t('proxies.f.scheme')" :hint="t('proxies.f.schemeHint')">
          <select class="input" v-model="form.scheme"><option v-for="s in schemes" :key="s" :value="s">{{ s.toUpperCase() }}</option></select>
        </cm-field>
        <div class="grid grid-cols-[1fr_96px] gap-2.5">
          <cm-field :label="t('proxies.f.host')" :hint="t('proxies.f.hostHint')"><input class="input mono" v-model="form.host" autocomplete="off" spellcheck="false"></cm-field>
          <cm-field :label="t('proxies.f.port')"><input class="input mono" v-model="form.port" inputmode="numeric" autocomplete="off"></cm-field>
        </div>
        <cm-field :label="t('proxies.f.user')"><input class="input mono" v-model="form.username" autocomplete="off" spellcheck="false"></cm-field>
        <cm-field :label="t('proxies.f.pass')">
          <input class="input" type="password" v-model="form.password" autocomplete="new-password" :placeholder="form.hasPassword ? t('proxies.f.passKeep') : ''" :disabled="form.clearPassword">
        </cm-field>
        <cm-switch v-if="form.id && form.hasPassword" v-model="form.clearPassword" :label="t('proxies.f.passClear')"/>
        <cm-field :label="t('proxies.f.rotateUrl')" :hint="t('proxies.f.rotateUrlHint')"><input class="input mono" v-model="form.rotateUrl" autocomplete="off" spellcheck="false" placeholder="https://"></cm-field>
        <cm-switch v-if="form.rotateUrl.trim()" v-model="form.rotateOnStart" :label="t('proxies.f.rotateOnStart')"/>
      </form>
      <template #footer>
        <button type="button" class="btn" :disabled="form.busy" @click="form.open = false">{{ t('common.cancel') }}</button>
        <button type="submit" form="proxy-form" class="btn btn-primary" :disabled="form.busy || !form.host || !form.port">
          <span v-if="form.busy" class="spin"></span><template v-else>{{ t('common.save') }}</template>
        </button>
      </template>
    </cm-dialog>

    <cm-dialog :open="del.open" :title="t('proxies.deleteTitle')" icon="trash" :busy="del.busy" @close="del.open = false">
      <p class="m-0 text-[13px] text-muted">{{ t('proxies.deleteBody', { name: del.p?.name }) }}</p>
      <template #footer>
        <button class="btn" :disabled="del.busy" @click="del.open = false">{{ t('common.cancel') }}</button>
        <button class="btn btn-danger" :disabled="del.busy" @click="doDelete">
          <span v-if="del.busy" class="spin"></span><template v-else>{{ t('common.delete') }}</template>
        </button>
      </template>
    </cm-dialog>

    <cm-dialog :open="imp.open" :title="t('proxies.importTitle')" icon="upload" :busy="imp.busy" :width="560" @close="imp.open = false">
      <template v-if="!imp.result">
        <p class="m-0 text-[12.5px] text-muted">{{ t('proxies.importHint') }}</p>
        <details class="text-[12.5px] bg-panel border border-line rounded-m px-3 py-2">
          <summary class="cursor-pointer font-medium text-ink">{{ t('proxies.formats') }}</summary>
          <ul class="m-0 mt-2 pl-4 flex flex-col gap-0.5 font-mono text-[12px] text-ink break-all"><li v-for="f in FORMATS" :key="f">{{ f }}</li></ul>
          <p class="m-0 mt-2 text-muted">{{ t('proxies.formatsNote') }}</p>
        </details>
        <textarea class="input mono min-h-[150px] w-full" v-model="imp.text" spellcheck="false" autocomplete="off" placeholder="proxy.example:8080&#10;socks5://user:password@proxy.example:1080"></textarea>
      </template>
      <template v-else>
        <div class="banner" :class="imp.bad.length ? '' : 'info'">
          <cm-icon :name="imp.bad.length ? 'alert' : 'check-circle'" :size="16" class="shrink-0 mt-0.5"/>
          <div class="text-[12.5px] font-semibold">{{ t('proxies.resultSummary', { n: imp.result.added, s: imp.result.skipped, r: imp.bad.length }) }}</div>
        </div>
        <div v-if="imp.check" class="flex items-center gap-2 text-[12.5px] text-muted" role="status">
          <span v-if="imp.check.running" class="spin"></span><cm-icon v-else name="check" :size="14"/>
          <span v-if="imp.check.running" class="tabular-nums">{{ t('proxies.autoCheck', { done: imp.check.done, total: imp.check.total }) }}</span>
          <span v-else>{{ t('proxies.autoCheckDone', { total: imp.check.total, ok: imp.check.ok, bad: imp.check.bad }) }}</span>
        </div>
        <template v-if="imp.bad.length">
          <div class="text-[12px] font-semibold text-muted">{{ t('proxies.badLines') }}</div>
          <div class="max-h-[110px] overflow-auto bg-panel border border-line rounded-m text-[12.5px]">
            <div v-for="r in imp.bad" :key="r.line" class="px-3 py-1.5 border-b border-line last:border-0 flex gap-2">
              <span class="text-faint tabular-nums shrink-0">{{ t('proxies.line', { n: r.line }) }}</span>
              <span class="text-bad">{{ t('proxies.err.' + r.code) }}</span>
            </div>
          </div>
          <p class="m-0 text-[12.5px] text-muted">{{ t('proxies.fixHint') }}</p>
          <textarea class="input mono min-h-[110px] w-full" v-model="imp.fix" spellcheck="false" autocomplete="off" :aria-label="t('proxies.badLines')"></textarea>
        </template>
      </template>
      <template #footer>
        <button class="btn" :disabled="imp.busy" @click="imp.open = false">{{ imp.result ? t('proxies.done') : t('common.cancel') }}</button>
        <button v-if="!imp.result" class="btn btn-primary" :disabled="imp.busy || !imp.text.trim()" @click="doImport(false)">
          <span v-if="imp.busy" class="spin"></span><template v-else>{{ t('proxies.importDo') }}</template>
        </button>
        <button v-else-if="imp.bad.length" class="btn btn-primary" :disabled="imp.busy || !imp.fix.trim()" @click="doImport(true)">
          <span v-if="imp.busy" class="spin"></span><template v-else>{{ t('proxies.retry') }}</template>
        </button>
      </template>
    </cm-dialog>

    <cm-dialog :open="asg.open" :title="t('proxies.assignTitle', { name: asg.p?.name })" icon="users" :busy="asg.busy" :width="440" @close="asg.open = false">
      <p class="m-0 text-[12.5px] text-muted">{{ t('proxies.assignHint') }}</p>
      <div v-if="!profiles.length" class="text-muted text-[13px]">{{ t('proxies.noProfiles') }}</div>
      <template v-else>
        <button class="btn btn-sm self-start" @click="toggleAll">{{ t('proxies.selectAll') }}</button>
        <div class="max-h-[260px] overflow-auto bg-panel border border-line rounded-m">
          <label v-for="p in profiles" :key="p.id" class="flex items-center gap-2.5 px-3 py-2 text-[13px] border-b border-line last:border-0 transition-colors" :class="p.running ? 'opacity-50' : 'cursor-pointer hover:bg-hover'">
            <input type="checkbox" :value="p.id" v-model="asg.sel" :disabled="p.running">
            <span class="flex-1 truncate">{{ p.name }}</span>
            <span v-if="p.running" class="badge">{{ t('proxies.running') }}</span>
          </label>
        </div>
      </template>
      <template #footer>
        <button class="btn" :disabled="asg.busy" @click="asg.open = false">{{ t('common.cancel') }}</button>
        <button class="btn btn-primary" :disabled="asg.busy || !asg.sel.length" @click="doAssign">
          <span v-if="asg.busy" class="spin"></span><template v-else>{{ t('proxies.assignDo', { n: asg.sel.length }) }}</template>
        </button>
      </template>
    </cm-dialog>

    <cm-assign-seq :open="seq.open" @close="seq.open = false" @done="load"/>
  </cm-page>`,
};
