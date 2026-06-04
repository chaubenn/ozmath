<script setup lang="ts">
import { SearchIcon, AdjustmentsHorizontalIcon, XIcon } from 'vue-tabler-icons';

const props = defineProps({
  closesearch: {
    type: Function,
    required: false
  },
  modelValue: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: 'Search'
  }
});

const emit = defineEmits(['update:modelValue', 'search']);

function onInput(val: string) {
  emit('update:modelValue', val);
}

function onEnter() {
  emit('search', props.modelValue);
}
</script>

<template>
  <!-- ---------------------------------------------- -->
  <!-- searchbar -->
  <!-- ---------------------------------------------- -->
  <v-text-field
    persistent-placeholder
    :placeholder="props.placeholder"
    color="primary"
    variant="outlined"
    hide-details
    autocomplete="off"
    autocapitalize="off"
    spellcheck="false"
    :model-value="props.modelValue"
    @update:modelValue="onInput"
    :disabled="props.disabled"
    @keydown.enter="onEnter"
  >
    <template #prepend-inner>
      <SearchIcon stroke-width="1.5" size="17" class="text-lightText SearchIcon" />
    </template>
    <template #append-inner>
      <v-btn color="lightsecondary" icon rounded="sm" variant="flat" size="small" class="text-secondary SearchSetting">
        <AdjustmentsHorizontalIcon stroke-width="1.5" size="20" />
      </v-btn>
      <v-btn
        color="lighterror"
        icon
        rounded="sm"
        variant="flat"
        size="small"
        class="text-error SearchSetting ms-3 d-block d-lg-none"
        @click="props.closesearch"
      >
        <XIcon stroke-width="1.5" size="20" />
      </v-btn>
    </template>
  </v-text-field>
</template>
