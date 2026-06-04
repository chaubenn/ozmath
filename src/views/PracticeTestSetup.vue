<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useTestStore, type Subject, type TestFilters } from '@/stores/testStore';
import { methodsProblems } from '@/data/problems';
import { specialistProblems } from '@/data/specialistProblems';

const router = useRouter();
const test = useTestStore();

const subject = ref<Subject>('methods');
const yearOptions = computed(() => Array.from(new Set((subject.value === 'methods' ? methodsProblems : specialistProblems).map(p => Math.floor(p.id / 1000)))).sort((a,b)=>b-a));
const selectedYears = ref<number[]>([]);
const selectedModes = ref<Array<'TF' | 'TA'>>([]);
const selectedFormats = ref<Array<'MC' | 'Written'>>([]);

function parseId(id: number) {
  const year = Math.floor(id / 1000);
  const modeDigit = Math.floor(id / 100) % 10;
  const q = id % 100;
  const mode = modeDigit === 1 ? 'TF' : 'TA';
  const format = q <= 10 ? 'MC' : 'Written';
  return { year, mode: mode as 'TF' | 'TA', format: format as 'MC' | 'Written' };
}

function filterProblemIds() {
  const list = subject.value === 'methods' ? methodsProblems : specialistProblems;
  return list
    .filter(p => {
      const m = parseId(p.id);
      const yOk = selectedYears.value.length === 0 || selectedYears.value.includes(m.year);
      const modeOk = selectedModes.value.length === 0 || selectedModes.value.includes(m.mode);
      const fmtOk = selectedFormats.value.length === 0 || selectedFormats.value.includes(m.format);
      return yOk && modeOk && fmtOk;
    })
    .map(p => p.id)
    .sort((a, b) => a - b);
}

function startTest() {
  const ids = filterProblemIds();
  const filters: TestFilters = { years: selectedYears.value, modes: selectedModes.value, formats: selectedFormats.value };
  test.startTest({ subject: subject.value, filters, problemIds: ids });
  const first = ids[0];
  if (subject.value === 'methods') router.push(`/math-methods/qce-problems/${first}`);
  else router.push(`/specialist-maths/qce-problems/${first}`);
}
</script>

<template>
  <div class="pa-6">
    <h2 class="text-h5 mb-4">Practice Test</h2>
    <div>
      <div class="d-flex flex-wrap gap-4 mb-6">
        <div>
          <div class="text-subtitle-2 mb-2">Subject</div>
          <v-btn-toggle v-model="subject" divided>
            <v-btn value="methods">Methods</v-btn>
            <v-btn value="specialist">Specialist</v-btn>
          </v-btn-toggle>
        </div>
        <div>
          <div class="text-subtitle-2 mb-2">Year</div>
          <div class="d-flex flex-wrap gap-2">
            <v-checkbox v-for="y in yearOptions" :key="y" :label="String(y)" :value="y" v-model="selectedYears" density="comfortable" hide-details />
          </div>
        </div>
        <div>
          <div class="text-subtitle-2 mb-2">Mode</div>
          <div class="d-flex gap-2">
            <v-checkbox label="Tech Free (TF)" value="TF" v-model="selectedModes" density="comfortable" hide-details />
            <v-checkbox label="Tech Active (TA)" value="TA" v-model="selectedModes" density="comfortable" hide-details />
          </div>
        </div>
        <div>
          <div class="text-subtitle-2 mb-2">Format</div>
          <div class="d-flex gap-2">
            <v-checkbox label="Multiple Choice" value="MC" v-model="selectedFormats" density="comfortable" hide-details />
            <v-checkbox label="Written" value="Written" v-model="selectedFormats" density="comfortable" hide-details />
          </div>
        </div>
      </div>

      <v-btn color="primary" :disabled="filterProblemIds().length === 0" @click="startTest">Start Test</v-btn>
      <div class="text-caption mt-2">{{ filterProblemIds().length }} questions selected</div>
    </div>
  </div>
</template>

<style scoped>
.gap-2 { gap: 8px; }
.gap-4 { gap: 16px; }
</style>


