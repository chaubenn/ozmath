<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { methodsProblems } from '@/data/problems';
import type { Problem } from '@/types/problems';

type Tag = { label: string; color?: string; variant?: 'tonal' | 'flat' | 'elevated' | 'outlined' | 'text' };
type ProblemRow = { problem: string; title: string; tags: Tag[]; category: string };

const headers = ref([
  { title: 'Problem', key: 'problem', width: 120 },
  { title: 'Title', key: 'title', sortable: false },
  { title: 'Tags', key: 'tags', sortable: false, width: 180 },
  { title: 'Category', key: 'category', width: 160 }
]);

const searchQuery = ref('');

const items = computed<ProblemRow[]>(() => {
  const q = searchQuery.value.trim().toLowerCase();
  return methodsProblems
    .filter((p: Problem) => {
      if (!q) return true;
      if (p.id.toString().includes(q)) return true;
      if ((p.displayTitle || p.title || '').toLowerCase().includes(q)) return true;
      if ((p.equation || '').toLowerCase().includes(q)) return true;
      if (p.tags?.some((tag) => tag.toLowerCase().includes(q))) return true;
      return false;
    })
    .map((problem: Problem) => ({
      problem: problem.id.toString(),
      title: problem.displayTitle || problem.title || '',
      tags: [
        ...(problem.tags
          ?.filter((tag) => tag !== 'MC' && tag !== 'Written')
          .map((tag) => ({
            label: tag,
            color: tag === 'TF' || tag === 'TA' ? 'green' : 'secondary',
            variant: tag.match(/^\d{4}$/) ? ('tonal' as const) : undefined
          })) || [])
      ],
      category: problem.type === 'multiple-choice' ? 'Multiple Choice' : 'Written'
    }));
});

const tablePage = ref(1);
const itemsPerPage = ref(14);

const router = useRouter();
const route = useRoute();
function onRowClick(_e: MouseEvent, value: any) {
  const id = value?.item?.raw?.problem ?? value?.item?.problem ?? value?.raw?.problem ?? value?.problem;
  if (id) router.push(`/math-methods/qce-problems/${id}`);
}

onMounted(() => {
  searchQuery.value = (route.query.q as string | undefined) || '';
});

watch(
  () => route.query.q,
  (newQ) => {
    searchQuery.value = (newQ as string | undefined) || '';
  }
);
</script>

<template>
  <v-card variant="flat">
    <v-data-table
      :headers="headers"
      :items="items"
      item-value="problem"
      v-model:page="tablePage"
      :items-per-page="itemsPerPage"
      :items-per-page-options="[15, 25, 50, 100]"
      @click:row="onRowClick"
      hover
    >
      <template v-slot:item.tags="{ item }">
        <div class="d-flex ga-1 flex-wrap">
          <v-chip
            v-for="tag in item.tags"
            :key="tag.label"
            :color="tag.color"
            :variant="tag.variant || 'flat'"
            size="small"
            class="text-caption"
          >
            {{ tag.label }}
          </v-chip>
        </div>
      </template>
    </v-data-table>
  </v-card>
</template>
