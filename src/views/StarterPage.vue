<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import { useTheme } from 'vuetify';
import { renderTipTapMathContent } from '@/utils/mathRenderer';

// Removed dashboard bar components

// localStorage utility functions
const getCachedData = (key: string, defaultValue: any) => {
  try {
    const cached = localStorage.getItem(`ozmath_${key}`);
    return cached ? JSON.parse(cached) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setCachedData = (key: string, value: any) => {
  try {
    localStorage.setItem(`ozmath_${key}`, JSON.stringify(value));
  } catch {
    // Ignore localStorage errors
  }
};

// Get problem attempts from localStorage
const getProblemAttempts = () => {
  return getCachedData('problem_attempts', []);
};

// Get test results from localStorage
const getTestResults = () => {
  return getCachedData('test_results', []);
};

const totalSubmitted = ref(0);
const totalCorrect = ref(0);
const totalIncorrect = ref(0);
const accuracy = ref(0);
const loading = ref(false);
const recentIncorrect = ref<Array<{ problem_id: string; last_attempt: string; subject: string }>>([]);
const history = ref<Array<{ 
  id: string; 
  problem_id?: string;
  test_id?: string;
  test_title?: string;
  test_filters?: string;
  subject: string; 
  correct: boolean; 
  selected: string | null; 
  written: Record<string, string> | null;
  ai_marks: number | null;
  ai_total: number | null;
  created_at: string;
  is_test?: boolean;
}>>([]);
const historyLoading = ref(false);
const tablePage = ref(1);
const testTablePage = ref(1);
const itemsPerPage = ref(10);

// Confirmation dialog states
const deleteConfirmDialog = ref(false);
const deleteConfirmType = ref<'attempt' | 'test' | 'all'>('attempt');
const deleteConfirmId = ref<string | null>(null);

const theme = useTheme();
const isDark = computed(() => theme.current.value.dark);

function fetchCounts() {
  const attempts = getProblemAttempts();
  const testResults = getTestResults();
  
  // Count individual attempts
  const attemptsCount = attempts.length;
  const correctAttempts = attempts.filter((a: any) => a.correct).length;
  const incorrectAttempts = attempts.filter((a: any) => !a.correct).length;
  
  // Calculate test statistics
  let testCorrect = 0;
  let testIncorrect = 0;
  let testTotal = 0;
  
  testResults.forEach((test: any) => {
    const answers = test.answers || {};
    const problems = test.problems || [];
    
    problems.forEach((problem: any) => {
      const answer = answers[problem.id];
      
      // Only count problems that were actually answered
      if (answer && (answer.answer !== undefined || answer.marks !== undefined)) {
        testTotal++;
        
        if (problem.type === 'written') {
          // For written problems, consider it correct if they got full marks
          if (answer.marks === problem.marks) {
            testCorrect++;
          } else {
            testIncorrect++;
          }
        } else {
          // For MC problems
          if (answer.answer === problem.solution) {
            testCorrect++;
          } else {
            testIncorrect++;
          }
        }
      }
    });
  });
  
  // Combine individual attempts and test results
  totalSubmitted.value = attemptsCount + testTotal;
  totalCorrect.value = correctAttempts + testCorrect;
  totalIncorrect.value = incorrectAttempts + testIncorrect;
  
  const denom = totalCorrect.value + totalIncorrect.value;
  accuracy.value = denom > 0 ? Math.round((totalCorrect.value / denom) * 100) : 0;
  
  // Cache the calculated data
  setCachedData('totalSubmitted', totalSubmitted.value);
  setCachedData('totalCorrect', totalCorrect.value);
  setCachedData('totalIncorrect', totalIncorrect.value);
  setCachedData('accuracy', accuracy.value);
}

function fetchRecentIncorrect() {
  const attempts = getProblemAttempts();
  const incorrect = attempts
    .filter((a: any) => !a.correct)
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  
  // Deduplicate by problem_id, keep latest
  const seen = new Set<string>();
  const rows: Array<{ problem_id: string; last_attempt: string; subject: string }> = [];
  incorrect.forEach((r: any) => {
    const pid = String(r.problem_id);
    if (!seen.has(pid)) {
      seen.add(pid);
      rows.push({ 
        problem_id: pid, 
        last_attempt: r.created_at, 
        subject: r.subject || 'math-methods' 
      });
    }
  });
  recentIncorrect.value = rows.slice(0, 10);
}

function loadDashboardData() {
  loading.value = true;
  try {
    fetchCounts();
    fetchHistory();
    fetchTestResultsForCharts();
    fetchRecentIncorrect();
  } catch (error) {
    console.error('Dashboard load error:', error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadDashboardData();
});

// Reset to first page whenever the dataset size changes
watch(() => history.value.length, () => {
  tablePage.value = 1;
});

// Note: Removed user ID watcher - token refreshes should not trigger data reloads
// Data is loaded on mount and refreshed manually when needed

function itemRaw(i: any) {
  return (i && (i as any).raw) ? (i as any).raw : i;
}

function renderAnswerHtml(html: string): string {
  return renderTipTapMathContent(html);
}

function redoLink(problemId: string, subject: string) {
  const idNum = Number(problemId);
  
  // Methods Extra: 2023301-2023399
  // Specialist Extra: 2023401-2023499
  // Regular problems: everything else
  
  if (subject === 'specialist-maths' || subject === 'specialist') {
    const isExtra = !Number.isNaN(idNum) && idNum >= 2023400 && idNum < 2023500;
    return isExtra ? `/specialist-maths/extra-problems/${problemId}` : `/specialist-maths/qce-problems/${problemId}`;
  } else {
    // Default to math-methods
    const isExtra = !Number.isNaN(idNum) && idNum >= 2023300 && idNum < 2023400;
    return isExtra ? `/math-methods/extra-problems/${problemId}` : `/math-methods/qce-problems/${problemId}`;
  }
}

function fetchHistory() {
  historyLoading.value = true;
  try {
    const attempts = getProblemAttempts();
    const tests = getTestResults();
    
    // Combine and sort by date
    const combined: any[] = [];
    
    // Add individual attempts
    attempts.forEach((a: any) => {
      combined.push({
        ...a,
        is_test: false
      });
    });
    
    // Add test results as single entries
    tests.forEach((t: any) => {
      // Extract filter information from problems
      let filterInfo = t.title || 'Practice Test';
      if (t.problems && t.problems.length > 0) {
        const years = new Set<number>();
        const modes = new Set<string>();
        const formats = new Set<string>();
        
        t.problems.forEach((p: any) => {
          // Extract year from problem ID (e.g., 2024xxx -> 2024)
          const year = Math.floor(p.id / 1000);
          if (year >= 2020 && year <= 2030) years.add(year);
          
          // Extract mode (TF/TA) from problem ID
          const modeDigit = Math.floor(p.id / 100) % 10;
          if (modeDigit === 1) modes.add('TF');
          else if (modeDigit === 0) modes.add('TA');
          
          // Extract format from problem type
          if (p.type === 'multiple-choice') formats.add('MC');
          else if (p.type === 'written') formats.add('Written');
        });
        
        // Build filter description
        const yearsList = Array.from(years).sort().join(', ');
        const modesList = Array.from(modes).sort().join('/');
        const formatsList = Array.from(formats).sort().join('/');
        
        filterInfo = `${yearsList ? yearsList + ' ' : ''}${modesList ? modesList + ' ' : ''}${formatsList ? formatsList : ''}`.trim();
        if (!filterInfo) filterInfo = t.title || 'Practice Test';
      }
      
      combined.push({
        id: t.id,
        test_id: t.id,
        test_title: t.title,
        test_filters: filterInfo,
        subject: t.subject === 'methods' ? 'math-methods' : 'specialist-maths',
        correct: t.total_marks === t.max_marks,
        selected: null,
        written: null,
        ai_marks: t.total_marks,
        ai_total: t.max_marks,
        created_at: t.completed_at,
        is_test: true
      });
    });
    
    // Sort by date
    combined.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    
    history.value = combined;
    // Cache the history data
    setCachedData('history', combined);
  } catch (error) {
    console.error('Error fetching history:', error);
    history.value = [];
  } finally {
    historyLoading.value = false;
  }
}

function confirmDeleteAttempt(id: string) {
  deleteConfirmType.value = 'attempt';
  deleteConfirmId.value = id;
  deleteConfirmDialog.value = true;
}

function confirmDeleteTest(testId: string) {
  deleteConfirmType.value = 'test';
  deleteConfirmId.value = testId;
  deleteConfirmDialog.value = true;
}

function confirmClearAll() {
  deleteConfirmType.value = 'all';
  deleteConfirmId.value = null;
  deleteConfirmDialog.value = true;
}

function executeDelete() {
  deleteConfirmDialog.value = false;
  
  if (deleteConfirmType.value === 'attempt' && deleteConfirmId.value) {
    const attempts = getProblemAttempts();
    const filtered = attempts.filter((a: any) => a.id !== deleteConfirmId.value);
    setCachedData('problem_attempts', filtered);
  } else if (deleteConfirmType.value === 'test' && deleteConfirmId.value) {
    const tests = getTestResults();
    const filtered = tests.filter((t: any) => t.id !== deleteConfirmId.value);
    setCachedData('test_results', filtered);
  } else if (deleteConfirmType.value === 'all') {
    // Clear both problem attempts and test results
    setCachedData('problem_attempts', []);
    setCachedData('test_results', []);
  }
  
  fetchCounts();
  fetchRecentIncorrect();
  fetchHistory();
  fetchTestResultsForCharts();
}

// Store test results data for chart calculations
const testResultsData = ref<any[]>([]);

function fetchTestResultsForCharts() {
  testResultsData.value = getTestResults();
}

// --- Simple line chart (last 30 days) ---
const daysWindow = 30;
const dailySeries = computed(() => {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (daysWindow - 1));
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const counts: Record<string, number> = {};
  for (let i = 0; i < daysWindow; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    counts[fmt(d)] = 0;
  }
  
  // Count individual problem attempts
  history.value.forEach((h) => {
    if (!h.is_test) {
      const d = new Date(h.created_at);
      const key = fmt(d);
      if (key in counts) {
        counts[key] += 1;
      }
    }
  });
  
  // Count answered problems from tests
  testResultsData.value.forEach((test) => {
    const d = new Date(test.completed_at);
    const key = fmt(d);
    if (key in counts) {
      const answers = test.answers || {};
      const problems = test.problems || [];
      let answeredCount = 0;
      
      problems.forEach((problem: any) => {
        const answer = answers[problem.id];
        // Only count if the problem was actually answered
        if (answer && (answer.answer !== undefined || answer.marks !== undefined)) {
          answeredCount++;
        }
      });
      
      counts[key] += answeredCount;
    }
  });
  
  const labels: string[] = Object.keys(counts);
  const values: number[] = labels.map((k) => counts[k]);
  return {
    options: {
      chart: { 
        type: 'line', 
        height: 260, 
        fontFamily: 'inherit', 
        foreColor: isDark.value ? 'rgba(255, 255, 255, 0.7)' : '#a1aab2', 
        toolbar: { show: false } 
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'straight', width: 3 },
      colors: [isDark.value ? 'rgba(96, 165, 250, 0.8)' : '#60a5fa'],
      grid: {
        borderColor: isDark.value ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.1)',
        xaxis: {
          lines: {
            show: true,
            color: isDark.value ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.1)'
          }
        },
        yaxis: {
          lines: {
            show: true,
            color: isDark.value ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.1)'
          }
        }
      },
      xaxis: { 
        categories: labels, 
        labels: { 
          show: false,
          style: {
            colors: isDark.value ? 'rgba(255, 255, 255, 0.7)' : '#a1aab2'
          }
        },
        title: {
          text: 'Date',
          style: {
            color: isDark.value ? 'rgba(255, 255, 255, 0.8)' : '#a1aab2',
            fontSize: '12px'
          }
        }
      },
      yaxis: { 
        labels: { 
          show: false,
          style: {
            colors: isDark.value ? 'rgba(255, 255, 255, 0.7)' : '#a1aab2'
          }
        },
        title: {
          text: 'Number of Submissions',
          style: {
            color: isDark.value ? 'rgba(255, 255, 255, 0.8)' : '#a1aab2',
            fontSize: '12px'
          }
        }
      },
      tooltip: { theme: isDark.value ? 'dark' : 'light', x: { show: true } }
    },
    series: [{ name: 'Submissions', data: values }]
  };
});

// Donut chart geometry for accuracy (correct vs incorrect)
const accuracyChartOptions = computed(() => ({
  chart: {
    type: 'donut',
    height: 240,
    fontFamily: 'inherit',
    foreColor: isDark.value ? 'rgba(255, 255, 255, 0.7)' : '#a1aab2'
  },
  colors: [
    isDark.value ? 'rgba(34, 197, 94, 0.8)' : '#22c55e', 
    isDark.value ? 'rgba(239, 68, 68, 0.8)' : '#ef4444'
  ],
  dataLabels: { enabled: false },
  labels: ['Correct', 'Incorrect'],
  tooltip: { theme: isDark.value ? 'dark' : 'light' },
  stroke: {
    width: 2,
    colors: isDark.value ? ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.3)'] : ['#ffffff', '#ffffff']
  },
  plotOptions: {
    pie: {
      donut: {
        labels: {
          show: false
        }
      }
    }
  },
  legend: {
    show: true,
    position: 'bottom',
    fontFamily: 'inherit',
    labels: { 
      colors: isDark.value ? 'rgba(255, 255, 255, 0.7)' : 'inherit' 
    },
    itemMargin: { horizontal: 10, vertical: 6 }
  }
}));
const accuracySeries = computed(() => [totalCorrect.value, totalIncorrect.value]);
</script>

<style>
@import 'katex/dist/katex.min.css';
</style>

<template>
  <v-row>
    <v-col cols="12" md="8">
      <v-card class="pa-4">
        <div class="text-subtitle-1 mb-2">Submissions per Day (last 30 days)</div>
        <apexchart type="line" height="260" :options="dailySeries.options" :series="dailySeries.series" />
      </v-card>
    </v-col>
    <v-col cols="12" md="4">
      <v-card class="pa-6 d-flex flex-column align-center justify-center text-center">
        <div class="text-subtitle-1 mb-2">Accuracy</div>
        <apexchart type="donut" width="100%" height="240" :options="accuracyChartOptions" :series="accuracySeries" />
        <div class="text-caption mt-1">Total solved: {{ totalSubmitted }}</div>
      </v-card>
    </v-col>
  </v-row>

  <!-- removed middle row: redo incorrect + breakdown -->

  <!-- Individual Problems Table -->
  <v-row class="mt-4">
    <v-col cols="12">
      <v-card class="pa-4">
        <div class="d-flex align-center justify-space-between mb-2">
          <div class="text-subtitle-1">Individual Problem Submissions</div>
          <div>
            <v-btn class="me-2" size="small" variant="text" color="error" @click="confirmClearAll">Clear All</v-btn>
            <v-btn size="small" variant="text" color="primary" @click="fetchHistory">Refresh</v-btn>
          </div>
        </div>
        <v-divider class="mb-2" />
        <v-data-table
          :headers="[
            { title: 'When', key: 'created_at', width: 180 },
            { title: 'Problem', key: 'problem_id', width: 100 },
            { title: 'Subject', key: 'subject', width: 140 },
            { title: 'Score', key: 'score', width: 100 },
            { title: 'Answer', key: 'answer' },
            { title: '', key: 'actions', width: 170 }
          ]"
          :items="history.filter(h => !h.is_test)"
          :loading="historyLoading"
          item-key="id"
          density="comfortable"
          v-model:page="tablePage"
          :items-per-page="itemsPerPage"
          :items-per-page-options="[5,10,25,50]"
        >
          <template #item.created_at="{ item, value }">
            {{ (() => {
              const d = new Date(value);
              const day = d.getDate();
              const month = d.getMonth() + 1;
              const year = d.getFullYear() % 100;
              const hours = d.getHours();
              const minutes = d.getMinutes().toString().padStart(2, '0');
              const ampm = hours >= 12 ? 'PM' : 'AM';
              const displayHours = hours % 12 || 12;
              return `${day}/${month}/${year}, ${displayHours}:${minutes} ${ampm}`;
            })() }}
          </template>
          <template #item.problem_id="{ item, value }">
            {{ value }}
          </template>
          <template #item.subject="{ item, value }">
            {{ value === 'math-methods' ? 'Methods' : value === 'specialist-maths' || value === 'specialist' ? 'Specialist' : value }}
          </template>
          <template #item.score="{ item }">
            <div v-if="itemRaw(item).ai_marks !== null && itemRaw(item).ai_total !== null">
              <v-chip 
                :color="itemRaw(item).ai_marks === itemRaw(item).ai_total ? 'success' : itemRaw(item).ai_marks > 0 ? 'warning' : 'error'" 
                size="small" 
                variant="tonal"
              >
                {{ itemRaw(item).ai_marks }}/{{ itemRaw(item).ai_total }}
              </v-chip>
            </div>
            <div v-else>
              <v-chip :color="itemRaw(item).correct ? 'success' : 'error'" size="small" variant="tonal">
                {{ itemRaw(item).correct ? '✓' : '✗' }}
              </v-chip>
            </div>
          </template>
          <template #item.answer="{ item }">
            <div v-if="itemRaw(item).written" class="text-truncate" style="max-width: 300px;">
              <v-dialog max-width="600">
                <template v-slot:activator="{ props }">
                  <v-btn v-bind="props" size="small" variant="text" color="primary">
                    View Written Answer
                  </v-btn>
                </template>
                <template v-slot:default="{ isActive }">
                  <v-card>
                    <v-card-title>Your Written Answer</v-card-title>
                    <v-card-text>
                      <div v-for="(answer, partId) in itemRaw(item).written" :key="partId" class="mb-3">
                        <strong v-if="Object.keys(itemRaw(item).written).length > 1" class="text-subtitle-2 mb-2 d-block">
                          Part {{ String(partId).toUpperCase() }}:
                        </strong>
                        <div 
                          class="mt-1 pa-3 bg-grey-lighten-4 math-content" 
                          style="line-height: 1.8; font-size: 16px;"
                          v-html="renderAnswerHtml(answer) || '<span class=\'text-medium-emphasis\'>(No answer provided)</span>'"
                        ></div>
                      </div>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="primary" variant="text" @click="isActive.value = false">Close</v-btn>
                    </v-card-actions>
                  </v-card>
                </template>
              </v-dialog>
            </div>
            <div v-else-if="itemRaw(item).selected" class="text-truncate" style="max-width: 300px;">
              {{ itemRaw(item).selected }}
            </div>
            <div v-else class="text-medium-emphasis">
              -
            </div>
          </template>
          <template #item.actions="{ item }">
            <v-btn size="small" class="me-2" variant="text" color="primary" :to="redoLink(itemRaw(item).problem_id, itemRaw(item).subject)">Redo</v-btn>
            <v-btn size="small" variant="text" color="error" @click="confirmDeleteAttempt(itemRaw(item).id)">Delete</v-btn>
          </template>
          <template #no-data>
            <div class="text-center text-medium-emphasis py-6">No individual problem submissions yet.</div>
          </template>
        </v-data-table>
      </v-card>
    </v-col>
  </v-row>

  <!-- Tests Table -->
  <v-row class="mt-4">
    <v-col cols="12">
      <v-card class="pa-4">
        <div class="d-flex align-center justify-space-between mb-2">
          <div class="text-subtitle-1">Test Results</div>
          <div>
            <v-btn size="small" variant="text" color="primary" @click="fetchHistory">Refresh</v-btn>
          </div>
        </div>
        <v-divider class="mb-2" />
        <v-data-table
          :headers="[
            { title: 'When', key: 'created_at', width: 200 },
            { title: 'Problems', key: 'test_filters', width: 300 },
            { title: 'Score', key: 'score', width: 150 },
            { title: '', key: 'actions', width: 200, align: 'end' }
          ]"
          :items="history.filter(h => h.is_test)"
          :loading="historyLoading"
          item-key="id"
          density="comfortable"
          v-model:page="testTablePage"
          :items-per-page="10"
          :items-per-page-options="[5,10,25,50]"
        >
          <template #item.created_at="{ item, value }">
            {{ (() => {
              const d = new Date(value);
              const day = d.getDate();
              const month = d.getMonth() + 1;
              const year = d.getFullYear() % 100;
              const hours = d.getHours();
              const minutes = d.getMinutes().toString().padStart(2, '0');
              const ampm = hours >= 12 ? 'PM' : 'AM';
              const displayHours = hours % 12 || 12;
              return `${day}/${month}/${year}, ${displayHours}:${minutes} ${ampm}`;
            })() }}
          </template>
          <template #item.test_filters="{ item, value }">
            <span>{{ value || 'Practice Test' }}</span>
          </template>
          <template #item.score="{ item }">
            <div v-if="itemRaw(item).ai_marks !== null && itemRaw(item).ai_total !== null">
              <v-chip 
                :color="(() => { const p = (itemRaw(item).ai_marks / Math.max(1, itemRaw(item).ai_total)) * 100; return p >= 80 ? 'success' : p >= 50 ? 'warning' : 'error'; })()"
                size="small" 
                variant="tonal"
              >
                {{ Math.round((itemRaw(item).ai_marks / Math.max(1, itemRaw(item).ai_total)) * 50) }}/50
              </v-chip>
            </div>
            <div v-else>
              <v-chip :color="itemRaw(item).correct ? 'success' : 'error'" size="small" variant="tonal">
                {{ itemRaw(item).correct ? '✓' : '✗' }}
              </v-chip>
            </div>
          </template>
          <template #item.actions="{ item }">
            <v-btn size="small" class="me-2" variant="tonal" color="primary" :to="`/test-review/${itemRaw(item).test_id}`">
              View Test Result
            </v-btn>
            <v-btn size="small" variant="text" color="error" @click="confirmDeleteTest(itemRaw(item).test_id)">Delete</v-btn>
          </template>
          <template #no-data>
            <div class="text-center text-medium-emphasis py-6">No test results yet.</div>
          </template>
        </v-data-table>
      </v-card>
    </v-col>
  </v-row>
  
  <!-- Delete Confirmation Dialog -->
  <v-dialog v-model="deleteConfirmDialog" max-width="500">
    <v-card>
      <v-card-title class="text-h6">
        {{ deleteConfirmType === 'all' ? 'Clear All History' : deleteConfirmType === 'test' ? 'Delete Test Result' : 'Delete Submission' }}
      </v-card-title>
      <v-card-text>
        <v-alert type="warning" variant="tonal" class="mb-3">
          <strong>This action cannot be undone!</strong>
        </v-alert>
        <p v-if="deleteConfirmType === 'all'">
          Are you sure you want to permanently delete ALL submission history and test results? This will remove all records of your practice and cannot be recovered.
        </p>
        <p v-else-if="deleteConfirmType === 'test'">
          Are you sure you want to permanently delete this test result? This will remove the test and all associated answers. This action cannot be undone.
        </p>
        <p v-else>
          Are you sure you want to permanently delete this submission? This action cannot be undone.
        </p>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="deleteConfirmDialog = false">Cancel</v-btn>
        <v-btn color="error" variant="flat" @click="executeDelete">
          {{ deleteConfirmType === 'all' ? 'Clear All' : 'Delete' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.text-success { color: rgba(var(--v-theme-success), 1); }
</style>
