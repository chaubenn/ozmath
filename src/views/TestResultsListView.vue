<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useTestResultsStore } from '@/stores/testResultsStore';

const store = useTestResultsStore();
const router = useRouter();
const editingId = ref<string | null>(null);
const newTitle = ref('');

onMounted(() => {
  store.fetchAll();
});

function view(id: string) {
  router.push(`/test-review/${id}`);
}
function remove(id: string) {
  store.deleteResult(id);
}
function startEdit(r: any) {
  editingId.value = r.id;
  newTitle.value = r.title || '';
}
async function saveEdit(r: any) {
  const title = newTitle.value.trim() || 'Untitled Test';
  await store.updateTitle(r.id, title);
  editingId.value = null;
}
function cancelEdit() { editingId.value = null; }
</script>

<template>
  <div class="pa-6">
    <h2 class="text-h5 mb-4">Test Results</h2>
    <div v-if="store.loading" class="d-flex justify-center align-center" style="min-height:200px">
      <v-progress-circular indeterminate color="primary" />
    </div>
    <div v-else-if="store.error">
      <v-alert type="error">{{ store.error }}</v-alert>
    </div>
    <div v-else-if="store.results.length === 0">
      <v-alert type="info">No test results yet.</v-alert>
    </div>
    <div v-else class="d-flex flex-column" style="gap: 12px;">
      <v-card v-for="r in store.results" :key="r.id" class="pa-4" elevation="1" style="margin-bottom: 8px;">
        <div class="d-flex align-center justify-space-between">
          <div class="min-w-0">
            <div v-if="editingId !== r.id" class="text-subtitle-1 d-inline-flex align-center gap-2">
              <span class="text-truncate" style="max-width: 420px;">{{ r.title || 'Test' }}</span>
              <v-btn size="x-small" variant="text" icon="mdi-pencil" @click="startEdit(r)" />
            </div>
            <div v-else class="d-flex align-center gap-2">
              <v-text-field
                v-model="newTitle"
                density="compact"
                hide-details
                label="Test name"
                style="max-width: 360px"
              />
              <v-btn size="x-small" color="primary" variant="tonal" @click="saveEdit(r)">Save</v-btn>
              <v-btn size="x-small" variant="text" @click="cancelEdit">Cancel</v-btn>
            </div>
            <div class="text-caption">{{ r.subject === 'methods' ? 'Methods' : 'Specialist' }} • {{ new Date(r.completed_at).toLocaleString() }}</div>
          </div>
          <div class="actions-row">
            <v-tooltip :text="`${Math.round((r.total_marks/Math.max(1,r.max_marks))*50)} / 50 • ${Math.round((r.total_marks/Math.max(1,r.max_marks))*100)}% • ${r.total_marks}/${r.max_marks}`" location="top" open-delay="100">
              <template #activator="{ props }">
                <v-chip v-bind="props"
                  :color="(() => { const p = Math.round((r.total_marks / Math.max(1, r.max_marks)) * 100); return p > 50 ? 'success' : 'error'; })()"
                  variant="tonal"
                  size="small"
                  class="justify-center"
                >
                  {{ Math.round((r.total_marks / Math.max(1, r.max_marks)) * 100) }}%
                </v-chip>
              </template>
            </v-tooltip>
            <v-btn size="small" color="primary" @click="view(r.id)" block>View</v-btn>
            <v-btn size="small" color="error" variant="tonal" @click="remove(r.id)" block>Delete</v-btn>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>


<style scoped>
.actions-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  align-items: center;
  width: 280px;
}
</style>
