/* Excel/CSV export + import (phase 11).
   <cm-sheets @changed="reload"/> renders two toolbar buttons (Export, Import sheet) and their dialogs.
   Export downloads every profile as .xlsx or .csv (proxy = library name, never credentials).
   Import: choose an edited .xlsx/.csv, a dry run lists what would be created / updated / rejected
   (with sheet row numbers), Apply writes it using the same uploaded file (token). `changed` fires
   after an apply. Columns missing from the file are left alone; blank cells clear a field. */

I18N.add({
  en: {
    'sheets.export': 'Export',
    'sheets.exportTitle': 'Export profiles to a spreadsheet',
    'sheets.exportDlg': 'Export profiles',
    'sheets.exportBody': 'One row per profile: id, name, notes, OS, group, tags, proxy, timezone, locale, WebRTC, window, start URL and status. The proxy column is the library name only, never credentials.',
    'sheets.exportXlsx': 'Download .xlsx',
    'sheets.exportCsv': 'Download .csv',
    'sheets.import': 'Import sheet',
    'sheets.importTitle': 'Edit many profiles from a spreadsheet',
    'sheets.importDlg': 'Import a spreadsheet',
    'sheets.importBody': 'Use an exported .xlsx or .csv. Rows are matched by id; a blank id creates a new profile with a new machine. Nothing is written until you press Apply.',
    'sheets.file': 'Spreadsheet file',
    'sheets.createMissing': 'Create groups and tags that do not exist yet',
    'sheets.createMissingHint': 'Off: an unknown group or tag is an error on that row. Unknown proxies are always an error (add them in Proxies first).',
    'sheets.check': 'Check file',
    'sheets.checking': 'Checking…',
    'sheets.noFile': 'Choose a .xlsx or .csv file first',
    'sheets.summary': '{create} to create · {update} to update · {unchanged} unchanged · {errors} with errors',
    'sheets.col.row': 'Row',
    'sheets.col.action': 'Action',
    'sheets.col.profile': 'Profile',
    'sheets.col.changes': 'Changes',
    'sheets.action.create': 'Create',
    'sheets.action.update': 'Update',
    'sheets.action.unchanged': 'Unchanged',
    'sheets.action.error': 'Error',
    'sheets.showUnchanged': 'Show unchanged rows',
    'sheets.newGroups': 'Groups to create: {list}',
    'sheets.newTags': 'Tags to create: {list}',
    'sheets.ignored': 'Ignored columns: {list}',
    'sheets.skipNote': 'Rows with errors are skipped; the rest is applied.',
    'sheets.newMachine': 'New profile: a new machine is pinned',
    'sheets.warn.os-regenerate': 'The OS changes: a new machine (fingerprint) is pinned',
    'sheets.empty': '(empty)',
    'sheets.apply': 'Apply',
    'sheets.applying': 'Applying…',
    'sheets.applied': 'Created {created}, updated {updated}, skipped {skipped}',
    'sheets.failedRows': 'Failed while writing:',
    'sheets.back': 'Choose another file',
    'sheets.nothing': 'Nothing to apply',
    'sheets.f.name': 'name',
    'sheets.f.notes': 'notes',
    'sheets.f.os': 'OS',
    'sheets.f.group': 'group',
    'sheets.f.tags': 'tags',
    'sheets.f.proxy': 'proxy',
    'sheets.f.timezone': 'timezone',
    'sheets.f.locale': 'locale',
    'sheets.f.webrtc': 'WebRTC',
    'sheets.f.window': 'window',
    'sheets.f.start_url': 'start URL',
    'sheets.f.id': 'id',
  },
  vi: {
    'sheets.export': 'Xuất bảng',
    'sheets.exportTitle': 'Xuất profile ra bảng tính',
    'sheets.exportDlg': 'Xuất profile',
    'sheets.exportBody': 'Mỗi profile một dòng: id, tên, ghi chú, HĐH, nhóm, thẻ, proxy, múi giờ, ngôn ngữ, WebRTC, cửa sổ, URL khởi động và trạng thái. Cột proxy chỉ là tên trong thư viện, không bao giờ có thông tin đăng nhập.',
    'sheets.exportXlsx': 'Tải .xlsx',
    'sheets.exportCsv': 'Tải .csv',
    'sheets.import': 'Nhập bảng',
    'sheets.importTitle': 'Sửa nhiều profile từ bảng tính',
    'sheets.importDlg': 'Nhập bảng tính',
    'sheets.importBody': 'Dùng file .xlsx hoặc .csv đã xuất. Dòng được khớp theo id; id trống sẽ tạo profile mới với máy mới. Không có gì được ghi cho đến khi bạn bấm Áp dụng.',
    'sheets.file': 'File bảng tính',
    'sheets.createMissing': 'Tạo nhóm và thẻ chưa tồn tại',
    'sheets.createMissingHint': 'Tắt: nhóm hoặc thẻ lạ là lỗi ở dòng đó. Proxy lạ luôn là lỗi (hãy thêm ở mục Proxy trước).',
    'sheets.check': 'Kiểm tra file',
    'sheets.checking': 'Đang kiểm tra…',
    'sheets.noFile': 'Hãy chọn file .xlsx hoặc .csv trước',
    'sheets.summary': '{create} tạo mới · {update} cập nhật · {unchanged} không đổi · {errors} lỗi',
    'sheets.col.row': 'Dòng',
    'sheets.col.action': 'Thao tác',
    'sheets.col.profile': 'Profile',
    'sheets.col.changes': 'Thay đổi',
    'sheets.action.create': 'Tạo',
    'sheets.action.update': 'Cập nhật',
    'sheets.action.unchanged': 'Không đổi',
    'sheets.action.error': 'Lỗi',
    'sheets.showUnchanged': 'Hiện các dòng không đổi',
    'sheets.newGroups': 'Nhóm sẽ được tạo: {list}',
    'sheets.newTags': 'Thẻ sẽ được tạo: {list}',
    'sheets.ignored': 'Cột bị bỏ qua: {list}',
    'sheets.skipNote': 'Dòng có lỗi sẽ bị bỏ qua; phần còn lại vẫn được áp dụng.',
    'sheets.newMachine': 'Profile mới: ghim một máy mới',
    'sheets.warn.os-regenerate': 'HĐH đổi: sẽ ghim máy (vân tay) mới',
    'sheets.empty': '(trống)',
    'sheets.apply': 'Áp dụng',
    'sheets.applying': 'Đang áp dụng…',
    'sheets.applied': 'Đã tạo {created}, cập nhật {updated}, bỏ qua {skipped}',
    'sheets.failedRows': 'Lỗi khi ghi:',
    'sheets.back': 'Chọn file khác',
    'sheets.nothing': 'Không có gì để áp dụng',
    'sheets.f.name': 'tên',
    'sheets.f.notes': 'ghi chú',
    'sheets.f.os': 'HĐH',
    'sheets.f.group': 'nhóm',
    'sheets.f.tags': 'thẻ',
    'sheets.f.proxy': 'proxy',
    'sheets.f.timezone': 'múi giờ',
    'sheets.f.locale': 'ngôn ngữ',
    'sheets.f.webrtc': 'WebRTC',
    'sheets.f.window': 'cửa sổ',
    'sheets.f.start_url': 'URL khởi động',
    'sheets.f.id': 'id',
  },
});

{
  CM.components.CmSheets = {
    emits: ['changed'],
    setup(props, { emit }) {
      const { reactive, computed } = Vue;

      const ex = reactive({ open: false });

      const im = reactive({ open: false, busy: false, file: null, createMissing: false, error: '', preview: null, result: null, showUnchanged: false });
      function openImport() {
        Object.assign(im, { open: true, busy: false, file: null, createMissing: false, error: '', preview: null, result: null, showUnchanged: false });
      }
      const rows = computed(() => (im.preview ? im.preview.rows.filter(r => im.showUnchanged || r.action !== 'unchanged') : []));
      const actionable = computed(() => (im.preview ? im.preview.summary.create + im.preview.summary.update : 0));
      const fieldName = f => t('sheets.f.' + f);
      const val = v => (v == null || v === '' ? t('sheets.empty') : v);
      const cls = a => ({ create: 'ok', update: 'accent', unchanged: '', error: 'bad' }[a] || '');

      async function check() {
        if (!im.file) { im.error = t('sheets.noFile'); return; }
        im.busy = true; im.error = ''; im.preview = null;
        try {
          const q = new URLSearchParams({ createMissing: im.createMissing ? 'true' : 'false' });
          // The file itself is the body (format detected on the server).
          const r = await fetch('/api/sheets/import/preview?' + q, { method: 'POST', body: im.file });
          const j = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(j.error || r.statusText);
          im.preview = j;
        } catch (e) { im.error = e.message; }
        im.busy = false;
      }
      // Changing the option changes what is valid: re-check with the same file.
      Vue.watch(() => im.createMissing, () => { if (im.preview && im.file) check(); });

      async function apply() {
        im.busy = true; im.error = '';
        try {
          im.result = await api('/api/sheets/import/apply', { method: 'POST', body: JSON.stringify({ token: im.preview.token, createMissing: im.createMissing }) });
          toast(t('sheets.applied', im.result));
          emit('changed');
        } catch (e) { im.error = e.message; }
        im.busy = false;
      }

      return { ex, im, openImport, rows, actionable, fieldName, val, cls, check, apply };
    },
    template: `      <button class="btn" :title="t('sheets.exportTitle')" @click="ex.open = true"><cm-icon name="download" :size="15"/> {{ t('sheets.export') }}</button>
      <button class="btn" :title="t('sheets.importTitle')" @click="openImport"><cm-icon name="upload" :size="15"/> {{ t('sheets.import') }}</button>

      <!-- export -->
      <cm-dialog :open="ex.open" :title="t('sheets.exportDlg')" icon="download" :width="440" @close="ex.open = false">
        <p class="m-0 text-[13px] text-muted">{{ t('sheets.exportBody') }}</p>
        <div class="flex flex-wrap gap-2">
          <a class="btn btn-primary no-underline" href="/api/sheets/export?format=xlsx" download><cm-icon name="download" :size="14"/> {{ t('sheets.exportXlsx') }}</a>
          <a class="btn no-underline" href="/api/sheets/export?format=csv" download><cm-icon name="download" :size="14"/> {{ t('sheets.exportCsv') }}</a>
        </div>
        <template #footer><button class="btn" @click="ex.open = false">{{ t('common.close') }}</button></template>
      </cm-dialog>

      <!-- import -->
      <cm-dialog :open="im.open" :title="t('sheets.importDlg')" icon="upload" :busy="im.busy" :width="860" @close="im.open = false">
        <p v-if="!im.preview && !im.result" class="m-0 text-[13px] text-muted">{{ t('sheets.importBody') }}</p>
        <template v-if="!im.result">
          <cm-field :label="t('sheets.file')">
            <input type="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" class="input !h-auto py-1 text-[12.5px]" :disabled="im.busy" @change="im.file = $event.target.files[0] || null; im.preview = null; im.error = ''">
          </cm-field>
          <div>
            <cm-switch v-model="im.createMissing" :label="t('sheets.createMissing')"/>
            <div class="text-[11.5px] text-faint mt-1">{{ t('sheets.createMissingHint') }}</div>
          </div>
        </template>
        <div v-if="im.error" class="banner bad !mb-0"><cm-icon name="x-circle" :size="16" class="mt-0.5"/><span class="break-words">{{ im.error }}</span></div>

        <template v-if="im.preview && !im.result">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-[13px] font-semibold tabular-nums">{{ t('sheets.summary', im.preview.summary) }}</div>
            <cm-switch v-model="im.showUnchanged" :label="t('sheets.showUnchanged')"/>
          </div>
          <div v-if="im.preview.newGroups.length || im.preview.newTags.length || im.preview.ignoredColumns.length" class="flex flex-col gap-0.5 text-[12px]">
            <div v-if="im.preview.newGroups.length" class="text-muted">{{ t('sheets.newGroups', { list: im.preview.newGroups.join(', ') }) }}</div>
            <div v-if="im.preview.newTags.length" class="text-muted">{{ t('sheets.newTags', { list: im.preview.newTags.join(', ') }) }}</div>
            <div v-if="im.preview.ignoredColumns.length" class="text-faint">{{ t('sheets.ignored', { list: im.preview.ignoredColumns.join(', ') }) }}</div>
          </div>
          <div v-if="im.preview.summary.errors" class="banner !mb-0"><cm-icon name="alert" :size="16" class="mt-0.5"/><span>{{ t('sheets.skipNote') }}</span></div>
          <div class="card overflow-auto" style="max-height: 46vh">
            <table class="list-tbl">
              <thead>
                <tr>
                  <th class="w-16">{{ t('sheets.col.row') }}</th>
                  <th class="w-28">{{ t('sheets.col.action') }}</th>
                  <th class="w-48">{{ t('sheets.col.profile') }}</th>
                  <th>{{ t('sheets.col.changes') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in rows" :key="r.row" class="align-top">
                  <td class="font-mono text-[11.5px] text-faint tabular-nums">{{ r.row }}</td>
                  <td><span class="badge" :class="cls(r.action)">{{ t('sheets.action.' + r.action) }}</span></td>
                  <td class="break-words font-medium">{{ r.name || '—' }}<div v-if="r.profileId" class="font-mono text-faint text-[11px] font-normal">{{ r.profileId }}</div></td>
                  <td class="text-[12.5px]">
                    <div v-if="r.action === 'create'" class="text-muted">{{ t('sheets.newMachine') }}</div>
                    <div v-for="c in r.changes" :key="c.field"><span class="text-muted">{{ fieldName(c.field) }}:</span> <template v-if="r.action !== 'create'"><span class="text-muted">{{ val(c.before) }}</span><cm-icon name="arrow-right" :size="12" class="inline align-[-2px] mx-1 text-faint"/></template><span class="font-semibold text-ink">{{ val(c.after) }}</span></div>
                    <div v-for="(msg, f) in r.errors" :key="'e' + f" class="text-bad"><span class="font-medium">{{ fieldName(f) }}:</span> {{ msg }}</div>
                    <div v-for="w in r.warnings" :key="w" class="text-warn">{{ t('sheets.warn.' + w) }}</div>
                  </td>
                </tr>
                <tr v-if="!rows.length"><td colspan="4" class="text-center text-muted py-6">{{ t('sheets.nothing') }}</td></tr>
              </tbody>
            </table>
          </div>
        </template>

        <div v-if="im.result" class="flex flex-col gap-2 text-[13px]">
          <div class="flex items-center gap-2 text-ok font-semibold"><cm-icon name="check-circle" :size="16"/><span>{{ t('sheets.applied', im.result) }}</span></div>
          <div v-if="im.result.failed.length" class="banner bad !mb-0">
            <cm-icon name="x-circle" :size="16" class="mt-0.5"/>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-semibold">{{ t('sheets.failedRows') }}</span>
              <span v-for="f in im.result.failed" :key="f.row" class="text-[12.5px] break-words">{{ t('sheets.col.row') }} {{ f.row }}: {{ f.error }}</span>
            </div>
          </div>
        </div>

        <template #footer>
          <button class="btn" :disabled="im.busy" @click="im.open = false">{{ t('common.close') }}</button>
          <template v-if="!im.result">
            <button class="btn" :disabled="im.busy || !im.file" @click="check">
              <template v-if="im.busy && !im.preview"><span class="spin"></span> {{ t('sheets.checking') }}</template><template v-else><cm-icon name="search" :size="14"/> {{ t('sheets.check') }}</template>
            </button>
            <button class="btn btn-primary" :disabled="im.busy || !im.preview || !actionable" @click="apply">
              <template v-if="im.busy && im.preview"><span class="spin"></span> {{ t('sheets.applying') }}</template><template v-else><cm-icon name="check" :size="14"/> {{ t('sheets.apply') }}</template>
            </button>
          </template>
        </template>
      </cm-dialog>
    `,
  };
}
