/* Toasts: call toast(message) or toast(message, true) for an error from anywhere;
   <cm-toasts/> (mounted once by app.js) renders them bottom-right as frosted HUD notifications. */

const toasts = Vue.reactive([]);
let toastSeq = 0;

function toast(msg, err) {
  const item = { id: ++toastSeq, msg, err: !!err };
  toasts.push(item);
  setTimeout(() => { const i = toasts.indexOf(item); if (i >= 0) toasts.splice(i, 1); }, err ? 6500 : 3000);
}

CM.components.CmToasts = {
  setup: () => ({ toasts, drop: x => { const i = toasts.indexOf(x); if (i >= 0) toasts.splice(i, 1); } }),
  template: `<div class="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2" role="status" aria-live="polite">
    <div v-for="x in toasts" :key="x.id" class="mat-popover flex items-start gap-2.5 pl-3 pr-1.5 py-2 rounded-l border border-line max-w-[380px] animate-toast text-[13px] text-ink">
      <span class="mt-px size-5 rounded-full grid place-items-center shrink-0 text-white" :class="x.err ? 'bg-bad' : 'bg-ok'"><cm-icon :name="x.err ? 'x' : 'check'" :size="12" :stroke="2.4"/></span>
      <span class="flex-1 py-px whitespace-pre-line">{{ x.msg }}</span>
      <button class="icon-btn !size-5" @click="drop(x)" :aria-label="t('common.close')"><cm-icon name="x" :size="12"/></button>
    </div>
  </div>`,
};
