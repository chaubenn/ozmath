<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTestResultsStore, type SavedTestResult } from '@/stores/testResultsStore';

const route = useRoute();
const router = useRouter();
const store = useTestResultsStore();
const loading = ref(true);
const result = ref<SavedTestResult | null>(null);

onMounted(() => {
  const id = route.params.id as string | undefined;
  loading.value = true;
  if (!id) {
    store.fetchAll();
    result.value = store.results[0] || null;
  } else {
    // Get from localStorage
    store.fetchAll();
    result.value = store.results.find(r => r.id === id) || null;
  }
  loading.value = false;
});

function viewReview() {
  if (!result.value) return;
  router.push(`/test-review/${result.value.id}`);
}
</script>

<template>
  <div class="pa-6">
    <h2 class="text-h5 mb-4">Test Summary</h2>
    <div v-if="loading" class="d-flex justify-center align-center" style="min-height:200px">
      <v-progress-circular indeterminate color="primary" />
    </div>
    <div v-else-if="!result">
      <v-alert type="info">No recent test found.</v-alert>
    </div>
    <div v-else>
      <div class="mb-3"><strong>Title:</strong> {{ result.title || 'Test' }}</div>
      <div class="mb-3"><strong>Subject:</strong> {{ result.subject === 'methods' ? 'Methods' : 'Specialist' }}</div>
      <div class="mb-3"><strong>Score:</strong> {{ result.total_marks }} / {{ result.max_marks }}</div>
      <v-btn color="primary" @click="viewReview">Review answers</v-btn>
    </div>
  </div>
</template>


