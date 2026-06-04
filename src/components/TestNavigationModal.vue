<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTestStore } from '@/stores/testStore';

const props = defineProps<{ modelValue?: boolean; showFab?: boolean }>();
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>();

const router = useRouter();
const route = useRoute();
const open = ref(!!props.modelValue);
watch(() => props.modelValue, v => { if (typeof v === 'boolean') open.value = v; });
watch(open, v => emit('update:modelValue', v));

const test = useTestStore();
const current = computed(() => test.currentIndex + 1);
const total = computed(() => test.problemIds.length);
const answers = computed(() => test.answers);
const ids = computed(() => test.problemIds);

function navigateTo(index: number) {
  test.navigateTo(index);
  const id = ids.value[index];
  if (route.path.startsWith('/math-methods')) {
    router.push(`/math-methods/qce-problems/${id}`);
  } else {
    router.push(`/specialist-maths/qce-problems/${id}`);
  }
  open.value = false;
}
function endTest() {
  open.value = false;
  const evt = new CustomEvent('oz-end-test');
  window.dispatchEvent(evt);
}
</script>

<template>
  <div>
    <v-btn v-if="props.showFab !== false" color="primary" class="nav-fab" @click="open = true">Navigate Test ({{ current }}/{{ total }})</v-btn>
    <v-dialog v-model="open" max-width="480">
      <v-card>
        <v-card-title>Test Navigation</v-card-title>
        <v-card-text>
          <div class="grid">
            <v-btn 
              v-for="(id, idx) in ids" 
              :key="id" 
              @click="navigateTo(idx)" 
              :color="answers[id] ? 'success' : undefined"
              :variant="answers[id] ? 'flat' : 'tonal'"
            >
              {{ idx+1 }}
              <v-icon v-if="answers[id]" size="x-small" class="ml-1">mdi-check</v-icon>
            </v-btn>
          </div>
        </v-card-text>
        <v-card-actions class="justify-space-between">
          <v-btn variant="tonal" @click="open = false">Continue Test</v-btn>
          <v-btn color="error" @click="endTest">End Test</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.nav-fab {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1000;
}
.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}
</style>


