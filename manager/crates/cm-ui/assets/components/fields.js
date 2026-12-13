/* Form fields.
   <cm-field :label="t('x')" :hint="..." :error="..."> <input class="input" v-model="..."> </cm-field>
   Inputs/selects/textareas use the `.input` class (app.css). <cm-switch v-model="b" :label="..."/> for booleans.
   <cm-segmented v-model="v" :options="[{ k, t, icon? }]"/> for 2–5 exclusive choices. */

CM.components.CmField = {
  props: { label: String, hint: String, error: String },
  template: `<label class="flex flex-col gap-1.5 text-[12px] font-medium text-muted">
    <span v-if="label">{{ label }}</span>
    <slot></slot>
    <span v-if="error" class="text-bad font-normal text-[11.5px]">{{ error }}</span>
    <span v-else-if="hint" class="text-faint font-normal text-[11.5px] leading-snug">{{ hint }}</span>
  </label>`,
};

CM.components.CmSwitch = {
  props: { modelValue: Boolean, label: String, disabled: Boolean },
  emits: ['update:modelValue'],
  template: `<label class="inline-flex items-center gap-2 text-[13px] cursor-pointer select-none" :class="{ 'opacity-50 cursor-default': disabled }">
    <button type="button" role="switch" :aria-checked="modelValue" :disabled="disabled" @click="$emit('update:modelValue', !modelValue)"
            class="relative w-[30px] h-[18px] rounded-full border-0 transition-colors duration-200 shrink-0 cursor-[inherit]" :class="modelValue ? 'bg-accent' : 'bg-line2'">
      <span class="absolute top-[2px] size-[14px] rounded-full bg-white transition-all duration-200" style="box-shadow:0 1px 2px rgb(0 0 0/.25),0 0 0 .5px rgb(0 0 0/.06)" :class="modelValue ? 'left-[14px]' : 'left-[2px]'"></span>
    </button>
    <span v-if="label">{{ label }}</span>
  </label>`,
};

CM.components.CmSegmented = {
  props: { modelValue: [String, Number, Boolean], options: Array, label: String },
  emits: ['update:modelValue'],
  template: `<div class="seg" role="group" :aria-label="label">
    <button v-for="o in options" :key="o.k" type="button" :class="{ on: modelValue === o.k }" :aria-pressed="modelValue === o.k"
            class="inline-flex items-center gap-1.5" @click="$emit('update:modelValue', o.k)"><cm-icon v-if="o.icon" :name="o.icon" :size="13"/>{{ o.t }}</button>
  </div>`,
};
