/* <cm-dialog :open="x" :title="..." :busy="b" @close="x = false"> body <template #footer>buttons</template></cm-dialog>
   macOS sheet-style modal: frosted popover material over a light scrim, pops in.
   Esc / click outside closes unless `busy`. `width` in px. `icon` shows a leading symbol in the title.
   Focus moves into the dialog on open and returns to the opener on close. */

CM.components.CmDialog = {
  props: { open: Boolean, title: String, busy: Boolean, width: { type: Number, default: 400 }, icon: String },
  emits: ['close'],
  setup(props, { emit }) {
    const box = Vue.ref(null);
    let opener = null;
    const close = () => { if (!props.busy) emit('close'); };
    const onKey = e => { if (e.key === 'Escape' && props.open) close(); };
    Vue.watch(() => props.open, async v => {
      if (v) {
        opener = document.activeElement;
        await Vue.nextTick();
        if (box.value && !box.value.contains(document.activeElement)) {
          const f = box.value.querySelector('input:not([type=hidden]):not([disabled]), select, textarea, button:not([disabled])');
          (f || box.value).focus({ preventScroll: true });
        }
      } else if (opener && opener.focus) { opener.focus({ preventScroll: true }); opener = null; }
    }, { immediate: true });
    Vue.onMounted(() => document.addEventListener('keydown', onKey));
    Vue.onUnmounted(() => document.removeEventListener('keydown', onKey));
    return { close, box };
  },
  /* Teleported to <body>: backdrop-filter on the toolbar creates a containing block for fixed children. */
  template: `<teleport to="body"><div v-if="open" class="scrim fixed inset-0 z-40 grid place-items-center px-4 animate-fade" @mousedown.self="close">
    <div ref="box" tabindex="-1" role="dialog" aria-modal="true" :aria-label="title"
         class="mat-popover w-full border border-line rounded-xl p-5 flex flex-col gap-3.5 animate-pop outline-none max-h-[calc(100vh-48px)]" :style="{ maxWidth: width + 'px' }">
      <div v-if="title" class="flex items-center gap-2.5">
        <div v-if="icon" class="size-8 rounded-m grid place-items-center bg-accent2 text-accent shrink-0"><cm-icon :name="icon" :size="18"/></div>
        <h2 class="m-0 flex-1 text-[14.5px] font-semibold tracking-[-.01em]">{{ title }}</h2>
      </div>
      <slot></slot>
      <div v-if="$slots.footer" class="flex justify-end gap-2 pt-1"><slot name="footer"></slot></div>
    </div>
  </div></teleport>`,
};
