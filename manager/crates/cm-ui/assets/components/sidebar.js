/* Left sidebar: translucent source list (macOS vibrancy). Brand, section nav, appearance switch,
   language, server address. Props: nav = [{ key, icon, label }], current = active key.
   Emits `lang` with the chosen code. Appearance (auto/light/dark) is stored per browser in
   localStorage `cm.theme` and applied as <html data-theme>. */

I18N.add({
  en: { 'theme.title': 'Appearance', 'theme.auto': 'Auto', 'theme.light': 'Light', 'theme.dark': 'Dark' },
  vi: { 'theme.title': 'Giao diện', 'theme.auto': 'Tự động', 'theme.light': 'Sáng', 'theme.dark': 'Tối' },
});

CM.theme = (() => {
  let v = 'auto';
  try { v = localStorage.getItem('cm.theme') || 'auto'; } catch (_) { /* storage blocked */ }
  const cur = Vue.ref(v);
  const apply = x => { if (x === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = x; };
  apply(v);
  return { cur, set(x) { cur.value = x; apply(x); try { localStorage.setItem('cm.theme', x); } catch (_) {} } };
})();

CM.components.CmSidebar = {
  props: { nav: Array, current: String },
  emits: ['lang'],
  setup() {
    return { LANGS: I18N.LANGS, locale: I18N.locale, host: location.host, theme: CM.theme, THEMES: [['auto', 'auto'], ['light', 'sun'], ['dark', 'moon']] };
  },
  template: `<aside class="mat-sidebar w-[220px] shrink-0 flex flex-col border-r border-line max-md:w-[60px]">
    <div class="flex items-center gap-2.5 px-4 h-[52px]">
      <div class="size-7 rounded-[8px] grid place-items-center text-white shrink-0 shadow-soft" style="background:linear-gradient(145deg,#4c9dff,#0a5ad8 60%,#6a3df0)">
        <cm-icon name="fingerprint" :size="17" :stroke="1.8"/>
      </div>
      <div class="min-w-0 max-md:hidden text-[13px] font-semibold tracking-tight truncate">{{ t('app.name') }}</div>
    </div>
    <nav class="flex flex-col gap-px px-2.5 pt-1" :aria-label="t('app.name')">
      <a v-for="n in nav" :key="n.key" :href="'#/' + n.key"
         class="flex items-center gap-2.5 h-[30px] px-2 rounded-s text-[13px] no-underline transition-colors max-md:justify-center"
         :class="current === n.key ? 'bg-accent text-white font-medium shadow-soft' : 'text-ink hover:bg-hover'"
         :aria-current="current === n.key ? 'page' : null" :title="t(n.label)">
        <cm-icon :name="n.icon" :size="17" :class="current === n.key ? '' : 'text-accent'"/><span class="max-md:hidden">{{ t(n.label) }}</span>
      </a>
    </nav>
    <div class="flex-1"></div>
    <div class="p-3 flex flex-col gap-2.5 max-md:hidden">
      <div class="flex flex-col gap-1 text-[11px] font-medium text-muted">{{ t('theme.title') }}
        <div class="seg w-full" role="group" :aria-label="t('theme.title')">
          <button v-for="[k, ic] in THEMES" :key="k" class="flex-1 !px-0 inline-flex items-center justify-center" :class="{ on: theme.cur.value === k }"
                  :aria-pressed="theme.cur.value === k" :title="t('theme.' + k)" @click="theme.set(k)"><cm-icon :name="ic" :size="14"/></button>
        </div>
      </div>
      <label class="flex flex-col gap-1 text-[11px] font-medium text-muted">{{ t('common.language') }}
        <select class="input w-full" :value="locale" @change="$emit('lang', $event.target.value); $event.target.blur()">
          <option v-for="l in LANGS" :key="l.k" :value="l.k">{{ l.t }}</option>
        </select>
      </label>
      <div class="flex items-center gap-1.5 font-mono text-[10.5px] text-faint"><span class="dot bg-ok"></span>{{ host }}</div>
    </div>
  </aside>`,
};
