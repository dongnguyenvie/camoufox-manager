/* <cm-table :columns="[{ key, label, cls (cell class), hcls (header class), w }]" :rows="rows" row-key="id" :empty="t('...')"
             empty-icon="network" :loading="b" :plain="false">
     <template #cell-name="{ row }">…</template>     (optional per-column slot, default = row[key])
     <template #empty>custom empty state</template>
   </cm-table>
   List table inside a card: translucent sticky header, zebra rows, hover. `plain` drops the card frame.
   The profile list keeps its own spreadsheet table (pages/profiles.js, .grid-tbl). */

CM.components.CmTable = {
  props: { columns: Array, rows: Array, rowKey: { type: String, default: 'id' }, empty: String, emptyIcon: String, loading: Boolean, plain: Boolean },
  template: `<div class="min-h-0 overflow-auto" :class="plain ? '' : 'card'">
    <table class="list-tbl">
      <thead><tr>
        <th v-for="c in columns" :key="c.key" :class="c.hcls" :style="c.w ? { width: c.w + 'px' } : null">{{ c.label }}</th>
      </tr></thead>
      <tbody>
        <template v-if="loading">
          <tr v-for="i in 3" :key="'s' + i"><td v-for="c in columns" :key="c.key"><div class="skel" :style="{ width: (40 + (i * 17) % 45) + '%' }"></div></td></tr>
        </template>
        <tr v-else-if="!rows || !rows.length"><td :colspan="columns.length" class="!p-0 !bg-transparent">
          <slot name="empty"><cm-empty :icon="emptyIcon || 'list'" :title="empty || t('common.empty')"/></slot>
        </td></tr>
        <tr v-else v-for="r in rows" :key="r[rowKey]">
          <td v-for="c in columns" :key="c.key" :class="c.cls">
            <slot :name="'cell-' + c.key" :row="r">{{ r[c.key] ?? '—' }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>`,
};
