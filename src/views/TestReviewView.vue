<script setup lang="ts">
import { onMounted, ref, computed, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTestResultsStore } from '@/stores/testResultsStore';
import { renderTipTapMathContent } from '@/utils/mathRenderer';

interface Problem {
  id: number;
  type: 'multiple-choice' | 'written';
  equation?: string;
  title: string;
  choices?: Array<{ id: string; text?: string; imageUrl?: string }>;
  solution?: string;
  marks?: number;
  parts?: Array<{ id: string; marks: number; question?: string; solution?: string }>;
  solutionImage?: string;
}

const route = useRoute();
const router = useRouter();
const store = useTestResultsStore();
const loading = ref(true);
const problems = ref<Problem[]>([]);
const answers = ref<Record<string, any>>({});
const testId = ref<string>('');
const testTitle = ref<string>('');
const totalMarks = ref<number>(0);
const maxMarks = ref<number>(0);
const katexReady = ref(false);
const solutionDialog = ref<{ open: boolean; src: string | null }>({ open: false, src: null });
const gradeEditor = ref<{ open: boolean; problem: Problem | null }>({ open: false, problem: null });
const gradeEditorValues = ref<Record<string, number>>({});

// Overall metrics
const scoreOutOf50 = computed(() => {
  return maxMarks.value > 0 ? Math.round((totalMarks.value / maxMarks.value) * 50) : 0;
});
const scorePercent = computed(() => {
  return maxMarks.value > 0 ? Math.round((totalMarks.value / maxMarks.value) * 100) : 0;
});

function addLatexTextSpacing(text: string): string {
  if (!text || typeof text !== 'string') return text as any;
  const textModeRegex = /\\text\{([^}]+)\}/g;
  return text.replace(textModeRegex, (match: string, textContent: string) => {
    if (textContent.includes('\\begin{array}') || textContent.includes('\\end{array}')) return match;
    const words = textContent.split(/\s+/).filter((word: string) => word.length > 0);
    return words.map((word: string) => `\\text{\\sf ${word}}\\;`).join('\\mathrel{\\vphantom{\\to}}\\mkern-8mu');
  });
}

function katexHTML(src: string, display = false): string {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  katexReady.value;
  try {
    const kx = (window as any).katex;
    if (kx?.renderToString) {
      const processed = addLatexTextSpacing(src);
      return kx.renderToString(processed, { displayMode: display, throwOnError: false, strict: 'ignore' });
    }
  } catch {}
  return display ? `<div class="katex-fallback">${src}</div>` : `<span class="katex-fallback">${src}</span>`;
}

// Render TipTap HTML with embedded LaTeX using unified math renderer
function renderAnswerHtml(html: string): string {
  return renderTipTapMathContent(html);
}

// Safely extract user's written answer text
function getWrittenAnswer(p: Problem, partId?: string): string {
  const a: any = (answers.value as any)[p.id] || {};
  if (p.type !== 'written') return '';
  const written = a.writtenAnswers || (() => {
    // Fallback: some records stored JSON in a.answer
    try {
      if (typeof a.answer === 'string') return JSON.parse(a.answer);
    } catch {}
    return {} as Record<string, string>;
  })();
  if (partId) return written?.[partId] || '';
  const firstKey = written && Object.keys(written)[0];
  if (firstKey) return written[firstKey] || '';
  return '';
}

onMounted(() => {
  const id = route.params.id as string;
  testId.value = id;
  loading.value = true;
  
  // Get from localStorage via store
  store.fetchAll();
  const testResult = store.results.find(r => r.id === id);
  
  if (testResult) {
    problems.value = testResult.problems as Problem[];
    answers.value = testResult.answers || {};
    testTitle.value = testResult.title || 'Practice Test';
    totalMarks.value = testResult.total_marks || 0;
    maxMarks.value = testResult.max_marks || 0;
  }
  
  loading.value = false;
  // init katex
  const tryReady = () => {
    const kx = (window as any).katex;
    if (kx && typeof kx.renderToString === 'function') { katexReady.value = true; return true; }
    return false;
  };
  if (!tryReady()) {
    let attempts = 0;
    const idTimer = window.setInterval(() => { attempts++; if (tryReady() || attempts > 50) window.clearInterval(idTimer); }, 100);
  }
});

function isCorrect(p: Problem, a: any): boolean {
  if (!a) return false;
  if (p.type === 'written') return (a?.marks || 0) === (p.marks || 0);
  return a?.answer === p.solution;
}

async function overridePart(p: Problem, partId: string, value: number) {
  // Determine max marks for this part (or whole question if single)
  let maxForThis = 0;
  if (p.parts && partId !== 'main') {
    const pt = p.parts.find(pt => String(pt.id).toLowerCase() === String(partId).toLowerCase());
    maxForThis = pt?.marks || 0;
  } else {
    maxForThis = p.marks || 0;
  }
  const clamped = Math.max(0, Math.min(Math.floor(Number(value) || 0), maxForThis));

  const existing = answers.value[p.id] || {};
  const nextPart = { ...(existing.partMarks || {}), [partId]: clamped };
  const newTotal = Object.values(nextPart).reduce((s: number, v: any) => s + (Number(v) || 0), 0);
  answers.value[p.id] = { ...existing, partMarks: nextPart, marks: newTotal };
  
  // Recalculate total marks
  let newTotalMarks = 0;
  problems.value.forEach(prob => {
    const ans = answers.value[prob.id];
    if (ans) {
      if (prob.type === 'multiple-choice') {
        newTotalMarks += ans.answer === prob.solution ? 1 : 0;
      } else {
        newTotalMarks += ans.marks || 0;
      }
    }
  });
  totalMarks.value = newTotalMarks;
  
  await store.applyWrittenOverride(testId.value, p.id, { marks: newTotal, partMarks: nextPart });
}

function viewProblem(p: Problem) {
  // Navigate to the problem page in review mode; solutions are always shown there
  if ((route.query as any).subject === 'specialist' || (p as any).tags?.includes('Specialist')) {
    router.push(`/specialist-maths/qce-problems/${p.id}`);
  } else {
    router.push(`/math-methods/qce-problems/${p.id}`);
  }
}

function getScoreColor(p: Problem, a: any): string {
  if (!a) return 'grey';
  if (p.type === 'multiple-choice') {
    return a.answer === p.solution ? 'success' : 'error';
  } else {
    const marks = a.marks || 0;
    const total = p.marks || 0;
    if (marks === total) return 'success';
    if (marks === 0) return 'error';
    return 'warning';
  }
}

function getOverallColor(): string {
  const percentage = maxMarks.value > 0 ? totalMarks.value / maxMarks.value : 0;
  if (percentage > 0.5) return 'success';
  return 'error';
}

function getOverallIcon(): string {
  const percentage = maxMarks.value > 0 ? totalMarks.value / maxMarks.value : 0;
  if (percentage > 0.5) return 'mdi-check-circle';
  return 'mdi-alert-circle';
}

function openSolution(p: Problem) {
  if (p.type === 'written' && p.solutionImage) {
    solutionDialog.value.open = true;
    solutionDialog.value.src = p.solutionImage;
  }
}
function closeSolution() {
  solutionDialog.value.open = false;
  solutionDialog.value.src = null;
}

function openGradeEditor(p: Problem) {
  gradeEditor.value.open = true;
  gradeEditor.value.problem = p;
  
  // Initialize values for all parts or the main value
  gradeEditorValues.value = {};
  if (p.parts?.length) {
    p.parts.forEach(part => {
      gradeEditorValues.value[part.id] = (answers.value[p.id]?.partMarks || {})[part.id] || 0;
    });
  } else {
    gradeEditorValues.value['main'] = answers.value[p.id]?.marks || 0;
  }
}

function closeGradeEditor() {
  gradeEditor.value.open = false;
  gradeEditor.value.problem = null;
  gradeEditorValues.value = {};
}

function saveGrade() {
  if (!gradeEditor.value.problem) return;
  
  const p = gradeEditor.value.problem;
  
  // Save all parts or the main value
  if (p.parts?.length) {
    p.parts.forEach(part => {
      const value = gradeEditorValues.value[part.id];
      if (value !== undefined) {
        overridePart(p, part.id, value);
      }
    });
  } else {
    const value = gradeEditorValues.value['main'];
    if (value !== undefined) {
      overridePart(p, 'main', value);
    }
  }
  
  closeGradeEditor();
}
</script>

<template>
  <!-- Match ProblemView left container behaviours: constrained width, LTR, scrollable card content -->
  <div class="pa-6 ltr-force">
    <div class="d-flex align-center justify-space-between mb-4">
      <h2 class="text-h5">Test Review: {{ testTitle }}</h2>
      <v-btn variant="text" color="primary" to="/test-results">
        <v-icon start>mdi-arrow-left</v-icon>
        Back to Results
      </v-btn>
    </div>
    
    <!-- Test Summary Card -->
    <v-card v-if="!loading" class="mb-4" variant="tonal" :color="getOverallColor()" density="compact">
      <v-card-text class="py-3">
        <div class="d-flex align-center justify-space-between">
          <div class="w-100">
            <div class="text-body-1 font-weight-medium">Overall Score</div>
            <div class="metrics-grid mt-1">
              <div class="metric">
                <span class="text-h6">{{ scoreOutOf50 }}</span>
                <span class="text-caption">/ 50</span>
              </div>
              <div class="metric">
                <span class="text-body-1 font-weight-medium">{{ scorePercent }}%</span>
              </div>
              <div class="metric">
                <span class="text-caption">{{ totalMarks }} / {{ maxMarks }}</span>
              </div>
            </div>
          </div>
          <v-icon size="40" :color="getOverallColor()">
            {{ getOverallIcon() }}
          </v-icon>
        </div>
      </v-card-text>
    </v-card>
    
    <div v-if="loading" class="d-flex justify-center align-center" style="min-height:200px">
      <v-progress-circular indeterminate color="primary" />
    </div>
    <div v-else class="d-flex flex-column left-pane-like">
      <template v-for="(p, index) in problems" :key="p.id">
        <v-card class="pa-5 mb-4 left-pane-card" elevation="2">
        <div class="d-flex align-start justify-space-between card-scroll">
          <div class="flex-1 min-w-0">
            <div class="d-flex align-center gap-2 mb-2">
              <span class="text-subtitle-2">Q{{ p.id % 100 }} • {{ p.type === 'written' ? 'Written' : 'MC' }}</span>
              <!-- Correctness indicator -->
              <v-chip 
                v-if="answers[p.id]"
                :color="getScoreColor(p, answers[p.id])" 
                size="small" 
                variant="tonal"
              >
                <template v-if="p.type === 'multiple-choice'">
                  {{ answers[p.id]?.answer === p.solution ? 'Correct' : 'Incorrect' }}
                </template>
                <template v-else>
                  {{ (answers[p.id]?.marks || 0) }} / {{ p.marks || 0 }}
                </template>
              </v-chip>
            </div>
            <div class="text-body-2 wrap-text" v-html="katexHTML(p.title, false)" />
            <div v-if="p.equation" class="text-body-2 mt-1 wrap-text" v-html="katexHTML(p.equation, true)" />
            <div v-if="answers[p.id]" class="mt-3">
              <div class="text-caption mb-1">Your Response:</div>
              <div v-if="p.type === 'multiple-choice'">
                <span>({{ answers[p.id].answer }})</span>
                <span v-if="p.solution" class="ml-2 text-caption">
                  <template v-if="answers[p.id].answer !== p.solution">
                    • Correct answer: ({{ p.solution }})
                  </template>
                </span>
              </div>
              <div v-else class="wrap-text">
                <div v-if="p.parts?.length">
                  <div v-for="part in p.parts" :key="part.id" class="mb-3">
                    <div class="mb-2 d-flex align-center justify-space-between">
                      <div>Part {{ part.id.toUpperCase() }} —
                        <span class="ltr-text" v-html="renderAnswerHtml(getWrittenAnswer(p, part.id)) || '—'" />
                      </div>
                      <div class="text-body-2 font-weight-medium">
                        {{ (answers[p.id]?.partMarks || {})[part.id] || 0 }} / {{ part.marks }}
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else>
                  <div class="mb-2 d-flex align-center justify-space-between">
                    <div class="ltr-text" v-html="renderAnswerHtml(getWrittenAnswer(p)) || '—'" />
                    <div class="text-body-2 font-weight-medium">
                      {{ answers[p.id]?.marks || 0 }} / {{ p.marks }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="ml-4 d-flex flex-column align-end" style="flex:0 0 auto;">
            <v-btn size="small" variant="tonal" @click="viewProblem(p)" class="mb-2">Redo Question</v-btn>
            <v-btn v-if="p.type === 'written'" size="small" variant="tonal" @click="openGradeEditor(p)" class="mb-2">Manually Edit Grade</v-btn>
            <v-btn v-if="p.type === 'written' && p.solutionImage" size="small" variant="tonal" @click="openSolution(p)">View Solution</v-btn>
          </div>
        </div>
      </v-card>
      <v-divider v-if="index < problems.length - 1" class="mb-4" />
      </template>
    </div>
  </div>
  
  <!-- Solution Image Dialog -->
  <v-dialog v-model="solutionDialog.open" max-width="900">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <span>Solution</span>
        <v-btn icon="mdi-close" variant="text" @click="closeSolution" />
      </v-card-title>
      <v-card-text>
        <div class="d-flex justify-center">
          <img v-if="solutionDialog.src" :src="solutionDialog.src" alt="Solution" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" />
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="closeSolution">Close</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- Grade Editor Dialog -->
  <v-dialog v-model="gradeEditor.open" max-width="400">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <span>Edit Grade</span>
        <v-btn icon="mdi-close" variant="text" @click="closeGradeEditor" />
      </v-card-title>
      <v-card-text>
        <div v-if="gradeEditor.problem">
          <div class="text-body-2 mb-3 wrap-text" v-html="katexHTML(gradeEditor.problem.title, false)" />
          
          <div v-if="gradeEditor.problem.parts?.length">
            <div v-for="part in gradeEditor.problem.parts" :key="part.id" class="mb-3">
              <v-text-field
                v-model="gradeEditorValues[part.id]"
                type="number"
                :label="`Part ${part.id.toUpperCase()}`"
                :min="0"
                :max="part.marks || 0"
                :suffix="`/ ${part.marks}`"
                variant="outlined"
                density="comfortable"
              />
            </div>
          </div>
          <div v-else>
            <v-text-field
              v-model="gradeEditorValues['main']"
              type="number"
              label="Marks"
              :min="0"
              :max="gradeEditor.problem.marks || 0"
              :suffix="`/ ${gradeEditor.problem.marks}`"
              variant="outlined"
              density="comfortable"
            />
          </div>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="closeGradeEditor">Cancel</v-btn>
        <v-btn variant="tonal" @click="saveGrade">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.wrap-text { white-space: normal !important; word-break: break-word !important; overflow-wrap: anywhere !important; }
.ltr-force { direction: ltr !important; text-align: left !important; unicode-bidi: isolate-override !important; }
.left-pane-like > * { min-width: 0; }
.left-pane-card { display: flex; flex-direction: column; }
.card-scroll { flex: 1 1 auto; overflow-y: auto; overflow-x: hidden; }
.left-pane-card :deep(.katex-display),
.left-pane-card :deep(.katex-html),
.left-pane-card :deep(.katex),
.left-pane-card :deep(p),
.left-pane-card :deep(div) { max-width: 100%; white-space: normal !important; overflow-wrap: anywhere !important; word-break: break-word !important; }
.min-w-0 { min-width: 0; }
.metrics-grid {
  display: flex;
  gap: 24px;
  align-items: end;
}
.metric { display: inline-flex; align-items: baseline; gap: 6px; }
</style>