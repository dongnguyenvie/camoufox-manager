/* Page frame shared by every sidebar page: a translucent unified toolbar over the content.
   <cm-page :title="t('nav.x')" :count="n" :subtitle="optional">
     <template #tools>search / filters (left, after the title)</template>
     <template #actions>buttons (right)</template>
     body
   </cm-page>
   <cm-coming-soon icon="layers" :title="..."/> placeholder; <cm-empty icon title body> empty state. */

CM.components.CmPage = {
  props: { title: String, count: [Number, String], subtitle: String },
  template: `<section class="flex-1 min-h-0 flex flex-col bg-bg/70">
    <header class="mat-toolbar relative z-20 flex flex-wrap items-center gap-2.5 px-5 min-h-[52px] py-2 border-b border-line max-sm:px-4">
      <div class="flex items-baseline gap-2 min-w-0">
        <h1 class="m-0 text-[15px] font-semibold tracking-[-.01em] whitespace-nowrap">{{ title }}</h1>
        <span v-if="count !== undefined && count !== null" class="badge tabular-nums">{{ count }}</span>
        <span v-if="subtitle" class="text-[12px] text-faint truncate">{{ subtitle }}</span>
      </div>
      <slot name="tools"></slot>
      <div class="flex-1"></div>
      <slot name="actions"></slot>
      <cm-bell/>
    </header>
    <div class="flex-1 min-h-0 flex flex-col px-5 pt-4 pb-4 max-sm:px-4"><slot></slot></div>
  </section>`,
};

CM.components.CmEmpty = {
  props: { icon: String, title: String, body: String },
  template: `<div class="empty">
    <div class="empty-ico"><cm-icon :name="icon || 'folder'" :size="24"/></div>
    <h3 v-if="title">{{ title }}</h3>
    <p v-if="body">{{ body }}</p>
    <div v-if="$slots.default" class="mt-2 flex gap-2"><slot></slot></div>
  </div>`,
};

CM.components.CmComingSoon = {
  props: { icon: String, title: String, body: String },
  template: `<div class="flex-1 grid place-items-center">
    <div class="card max-w-[420px] p-2"><cm-empty :icon="icon || 'clock'" :title="title || t('common.comingSoon')" :body="body || t('common.comingSoonBody')"><slot></slot></cm-empty></div>
  </div>`,
};
