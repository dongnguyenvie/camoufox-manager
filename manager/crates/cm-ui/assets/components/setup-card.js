/* First-run setup card (UX plan item 2): guides new users through the three setup steps
   (install Camoufox, add proxies, create first profile). Mounted above the profiles table by
   pages/profiles.js as <cm-setup-card/> (or with optional :overview / @install / @create).
   Ticks off steps from /api/overview and hides when all three are done or once dismissed
   (stored in localStorage under "cm.setup.done"). */

I18N.add({
  en: {
    'setup.title': 'Get started',
    'setup.subtitle': 'Complete these steps to launch your first profile.',
    'setup.progress': '{done} of 3 done',
    'setup.dismiss': 'Dismiss setup guide',
    'setup.done': 'Done',
    'setup.step1.title': 'Install {name}',
    'setup.step1.body': 'Download the browser engine so profiles can start.',
    'setup.step1.action': 'Install {name}',
    'setup.step1.installing': 'Installing {name}…',
    'setup.step2.title': 'Add proxies',
    'setup.step2.body': 'Import or add proxies so each profile uses its own IP.',
    'setup.step2.action': 'Import proxies',
    'setup.step3.title': 'Create your first profile',
    'setup.step3.body': 'Each profile gets its own browser fingerprint and data.',
    'setup.step3.action': 'New profile',
    'setup.step3.needEngine': 'Install {name} first',
  },
  vi: {
    'setup.title': 'Bắt đầu nhanh',
    'setup.subtitle': 'Hoàn thành 3 bước sau để mở profile đầu tiên.',
    'setup.progress': 'Xong {done}/3',
    'setup.dismiss': 'Ẩn hướng dẫn thiết lập',
    'setup.done': 'Đã xong',
    'setup.step1.title': 'Cài {name}',
    'setup.step1.body': 'Tải trình duyệt để có thể khởi chạy profile.',
    'setup.step1.action': 'Cài {name}',
    'setup.step1.installing': 'Đang cài {name}…',
    'setup.step2.title': 'Thêm proxy',
    'setup.step2.body': 'Nhập danh sách proxy để mỗi profile dùng IP riêng.',
    'setup.step2.action': 'Nhập proxy',
    'setup.step3.title': 'Tạo profile đầu tiên',
    'setup.step3.body': 'Mỗi profile có fingerprint và dữ liệu trình duyệt riêng.',
    'setup.step3.action': 'Tạo profile',
    'setup.step3.needEngine': 'Hãy cài {name} trước',
  },
});

{ // file-local scope: classic scripts share one global scope
const STORAGE_KEY = 'cm.setup.done';

function isDismissed() {
  try { return !!localStorage.getItem(STORAGE_KEY); } catch (_) { return false; }
}

CM.components.CmSetupCard = {
  props: {
    overview: { type: Object, default: null },
  },
  emits: ['install', 'create', 'dismiss'],
  setup(props, { emit, attrs }) {
    const { ref, computed, onMounted, onUnmounted } = Vue;
    const dismissed = ref(isDismissed());
    const localOv = ref(null);
    let timer = null;

    async function fetchOverview() {
      if (props.overview || dismissed.value) return;
      try { localOv.value = await api('/api/overview'); } catch (_) { /* keep last state */ }
    }

    onMounted(() => {
      if (!props.overview && !dismissed.value) {
        fetchOverview();
        timer = setInterval(fetchOverview, 5000);
      }
    });
    onUnmounted(() => {
      if (timer) { clearInterval(timer); timer = null; }
    });

    const ov = computed(() => props.overview || localOv.value);
    const providerName = computed(() => ov.value?.provider || 'Camoufox');
    const engineReady = computed(() => !!ov.value?.providerAvailable);
    const engineInstalling = computed(() => !!ov.value?.providerInstalling);
    const hasProxies = computed(() => (ov.value?.proxyCount || 0) > 0);
    const hasProfiles = computed(() => (ov.value?.profiles?.length || 0) > 0);
    const doneCount = computed(() => (engineReady.value ? 1 : 0) + (hasProxies.value ? 1 : 0) + (hasProfiles.value ? 1 : 0));
    const currentStep = computed(() => (!engineReady.value ? 1 : !hasProxies.value ? 2 : !hasProfiles.value ? 3 : 0));
    const visible = computed(() => !dismissed.value && !!ov.value && (!engineReady.value || !hasProxies.value || !hasProfiles.value));

    function dismiss() {
      dismissed.value = true;
      if (timer) { clearInterval(timer); timer = null; }
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) { /* storage unavailable */ }
      emit('dismiss');
    }

    function goInstall() {
      if (attrs.onInstall) emit('install');
      else location.hash = '#/settings/install';
    }

    function goLog() {
      location.hash = '#/settings';
    }

    function onCreate() {
      if (!engineReady.value) return;
      if (attrs.onCreate) emit('create');
      else document.querySelector('main header .btn-primary:not(:disabled)')?.click();
    }

    const stepNumCls = (n, done) => done
      ? 'bg-ok/15 text-ok'
      : currentStep.value === n
        ? 'bg-accent text-white'
        : 'bg-panel border border-line2 text-muted';

    return {
      visible, providerName, engineReady, engineInstalling, hasProxies, hasProfiles,
      doneCount, currentStep, dismiss, goInstall, goLog, onCreate, stepNumCls,
    };
  },
  template: `<div v-if="visible" class="card mb-3 px-4 py-3.5" role="region" :aria-label="t('setup.title')">
    <div class="flex items-start justify-between gap-3 mb-3">
      <div class="min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="m-0 text-[13.5px] font-semibold text-ink">{{ t('setup.title') }}</h2>
          <span class="badge tabular-nums">{{ t('setup.progress', { done: doneCount }) }}</span>
        </div>
        <p class="m-0 mt-0.5 text-[12px] text-muted">{{ t('setup.subtitle') }}</p>
      </div>
      <button type="button" class="icon-btn shrink-0" :title="t('setup.dismiss')" :aria-label="t('setup.dismiss')" @click="dismiss">
        <cm-icon name="x" :size="14"/>
      </button>
    </div>
    <ol class="m-0 p-0 list-none grid grid-cols-3 gap-2.5 max-md:grid-cols-1">
      <li class="rounded-m border border-line bg-panel2 px-3 py-2.5 flex flex-col justify-between gap-2.5">
        <div class="flex items-start gap-2.5 min-w-0">
          <span class="size-5 rounded-full inline-flex items-center justify-center text-[11px] font-semibold tabular-nums shrink-0 mt-0.5" :class="stepNumCls(1, engineReady)">
            <cm-icon v-if="engineReady" name="check" :size="12" :stroke="2.2"/>
            <template v-else>1</template>
          </span>
          <div class="min-w-0">
            <div class="text-[13px] font-medium leading-snug" :class="engineReady ? 'text-muted line-through' : 'text-ink'">{{ t('setup.step1.title', { name: providerName }) }}</div>
            <p class="m-0 mt-0.5 text-[12px] text-muted leading-snug">{{ t('setup.step1.body') }}</p>
          </div>
        </div>
        <div class="pl-7">
          <span v-if="engineReady" class="inline-flex items-center gap-1 text-[12px] font-medium text-ok">
            <cm-icon name="check-circle" :size="13"/> {{ t('setup.done') }}
          </span>
          <button v-else-if="engineInstalling" type="button" class="btn btn-sm" @click="goLog">
            <span class="spin"></span> {{ t('setup.step1.installing', { name: providerName }) }}
          </button>
          <button v-else type="button" class="btn btn-sm" @click="goInstall">
            <cm-icon name="download" :size="13"/> {{ t('setup.step1.action', { name: providerName }) }}
          </button>
        </div>
      </li>

      <li class="rounded-m border border-line bg-panel2 px-3 py-2.5 flex flex-col justify-between gap-2.5">
        <div class="flex items-start gap-2.5 min-w-0">
          <span class="size-5 rounded-full inline-flex items-center justify-center text-[11px] font-semibold tabular-nums shrink-0 mt-0.5" :class="stepNumCls(2, hasProxies)">
            <cm-icon v-if="hasProxies" name="check" :size="12" :stroke="2.2"/>
            <template v-else>2</template>
          </span>
          <div class="min-w-0">
            <div class="text-[13px] font-medium leading-snug" :class="hasProxies ? 'text-muted line-through' : 'text-ink'">{{ t('setup.step2.title') }}</div>
            <p class="m-0 mt-0.5 text-[12px] text-muted leading-snug">{{ t('setup.step2.body') }}</p>
          </div>
        </div>
        <div class="pl-7">
          <span v-if="hasProxies" class="inline-flex items-center gap-1 text-[12px] font-medium text-ok">
            <cm-icon name="check-circle" :size="13"/> {{ t('setup.done') }}
          </span>
          <a v-else href="#/proxies/import" class="btn btn-sm no-underline">
            <cm-icon name="network" :size="13"/> {{ t('setup.step2.action') }}
          </a>
        </div>
      </li>

      <li class="rounded-m border border-line bg-panel2 px-3 py-2.5 flex flex-col justify-between gap-2.5">
        <div class="flex items-start gap-2.5 min-w-0">
          <span class="size-5 rounded-full inline-flex items-center justify-center text-[11px] font-semibold tabular-nums shrink-0 mt-0.5" :class="stepNumCls(3, hasProfiles)">
            <cm-icon v-if="hasProfiles" name="check" :size="12" :stroke="2.2"/>
            <template v-else>3</template>
          </span>
          <div class="min-w-0">
            <div class="text-[13px] font-medium leading-snug" :class="hasProfiles ? 'text-muted line-through' : 'text-ink'">{{ t('setup.step3.title') }}</div>
            <p class="m-0 mt-0.5 text-[12px] text-muted leading-snug">{{ t('setup.step3.body') }}</p>
          </div>
        </div>
        <div class="pl-7">
          <span v-if="hasProfiles" class="inline-flex items-center gap-1 text-[12px] font-medium text-ok">
            <cm-icon name="check-circle" :size="13"/> {{ t('setup.done') }}
          </span>
          <button v-else type="button" class="btn btn-sm" :disabled="!engineReady" :title="engineReady ? t('setup.step3.action') : t('setup.step3.needEngine', { name: providerName })" @click="onCreate">
            <cm-icon name="plus" :size="13"/> {{ t('setup.step3.action') }}
          </button>
        </div>
      </li>
    </ol>
  </div>`,
};
}
