<template>
  <div class="equation-input">
    <textarea
      :value="modelValue"
      @input="onInput"
      class="equation-textarea"
      rows="6"
      spellcheck="false"
    />
  </div>
 </template>

<script setup lang="ts">
interface Props {
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.equation-input {
  border: 1px solid rgba(var(--v-theme-outline), 0.3);
  border-radius: 8px;
  overflow: hidden;
  background: rgba(var(--v-theme-surface), 1);
}

.equation-textarea {
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: none;
  resize: vertical;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  background: transparent;
  color: rgba(var(--v-theme-onSurface), 0.87);
  outline: none;
}
</style>

