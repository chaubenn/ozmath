<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import TipTapEditor from '@/components/TipTapEditor.vue';
import { useRoute, useRouter } from 'vue-router';
import { useTestStore } from '@/stores/testStore';
import { methodsPremium } from '@/data/methodsPremium';
import type { Problem } from '@/types/problems';
import { gradeAnswer } from '@/services/openai';
import FormulaSheetModal from '@/components/FormulaSheetModal.vue';

// Formula sheet modal state
const showFormulaSheet = ref(false);

const prods: Record<number, Problem> = {};
(methodsPremium as Problem[]).forEach(problem => { prods[problem.id] = problem; });

const route = useRoute();
const router = useRouter();
const idParam = computed(() => Number(route.params.id));
const problem = computed(() => prods[idParam.value]);
const test = useTestStore();

const selected = ref<string | null>(null);
const writtenAnswers = ref<Record<string, string>>({});
const showSolution = ref(false);
const forceUpdate = ref(0);
const mcSubmitted = ref(false);
const mcCorrect = ref<boolean | null>(null);

// AI grading state
const isGrading = ref(false);
const aiGradingResult = ref<{ marks: number; totalMarks: number; feedback?: string; partMarks?: Record<string, number> } | null>(null);
const gradingError = ref<string | null>(null);

// Check subscription status
const loading = ref(false);

const isWritten = computed(() => problem.value?.type === 'written');
const isMultipleChoice = computed(() => problem.value?.type === 'multiple-choice');

const problemList = methodsPremium as Problem[];
const problemIndex = computed(() => problemList.findIndex(p => p.id === idParam.value));
const prevId = computed(() => { const idx = problemIndex.value; return idx > 0 ? problemList[idx - 1].id : null; });
const nextId = computed(() => { const idx = problemIndex.value; return idx >= 0 && idx < problemList.length - 1 ? problemList[idx + 1].id : null; });
function goPrev() { if (prevId.value) router.push(`/math-methods/extra-problems/${prevId.value}`); }
function goNext() { if (nextId.value) router.push(`/math-methods/extra-problems/${nextId.value}`); }

function addLatexTextSpacing(text: string): string {
  if (!text || typeof text !== 'string') return text;
  const textModeRegex = /\\text\{([^}]+)\}/g;
  return text.replace(textModeRegex, (match: string, textContent: string) => {
    if (textContent.includes('\\begin{array}') || textContent.includes('\\end{array}')) { return match; }
    const words = textContent.split(/\s+/).filter((word: string) => word.length > 0);
    return words.map((word: string) => `\\text{\\sf ${word}}\\;`).join('\\mathrel{\\vphantom{\\to}}\\mkern-8mu');
  });
}

const katexReady = ref(false);
onMounted(() => {
  const tryReady = () => {
    const katex = (window as any).katex;
    if (katex && typeof katex.renderToString === 'function') { katexReady.value = true; return true; }
    return false;
  };
  if (!tryReady()) {
    let attempts = 0;
    const id = window.setInterval(() => { attempts++; if (tryReady() || attempts > 50) { window.clearInterval(id); } }, 100);
  }
});

function katexHTML(src: string, display = false): string {
  katexReady.value; forceUpdate.value;
  try { const kx = (window as any).katex; if (kx?.renderToString) { const processed = addLatexTextSpacing(src); return kx.renderToString(processed, { displayMode: display, throwOnError: false, strict: 'ignore' }); } } catch {}
  return display ? `<div class="katex-fallback">${src}</div>` : `<span class="katex-fallback">${src}</span>`;
}

onMounted(() => { 
  if (!problem.value) router.replace('/math-methods/extra-problems');
});
watch(katexReady, async (newVal) => { if (newVal) { forceUpdate.value++; await nextTick(); } });

// Reset grading state when navigating between problems
function resetGradingState() {
  aiGradingResult.value = null;
  gradingError.value = null;
  isGrading.value = false;
}

watch(idParam, () => {
  resetGradingState();
  selected.value = null;
  writtenAnswers.value = {};
  mcSubmitted.value = false;
  mcCorrect.value = null;
  
  // Update test currentIndex when navigating to a different problem in test mode
  if (test.isTestMode && idParam.value) {
    const idx = test.problemIds.findIndex((id: number) => id === idParam.value);
    if (idx !== -1 && idx !== test.currentIndex) {
      test.navigateTo(idx);
    }
  }
});

// localStorage helper functions
function getProblemAttempts(): any[] {
  try {
    const cached = localStorage.getItem('ozmath_problem_attempts');
    return cached ? JSON.parse(cached) : [];
  } catch {
    return [];
  }
}

function saveProblemAttempts(attempts: any[]) {
  try {
    localStorage.setItem('ozmath_problem_attempts', JSON.stringify(attempts));
  } catch (error) {
    console.error('Error saving problem attempts:', error);
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function logAttempt(payload: { 
  problem_id: number; 
  correct: boolean; 
  subject: string; 
  selected?: string | null; 
  written?: Record<string, string>;
  ai_marks?: number;
  ai_total?: number;
}) {
  const attempts = getProblemAttempts();
  const attemptData = {
    id: generateId(),
    user_id: 'local',
    problem_id: String(payload.problem_id),
    subject: 'math-methods',
    correct: payload.correct,
    selected: payload.selected ?? null,
    written: payload.written ?? null,
    ai_marks: payload.ai_marks ?? null,
    ai_total: payload.ai_total ?? null,
    created_at: new Date().toISOString()
  };
  attempts.push(attemptData);
  saveProblemAttempts(attempts);
}

function submitMc() { 
  mcSubmitted.value = true; 
  mcCorrect.value = selected.value === problem.value?.solution; 
  logAttempt({ problem_id: problem.value!.id, correct: !!mcCorrect.value, subject: 'math-methods', selected: selected.value }); 
}

async function submitWritten() {
  if (!problem.value) return;
  
  // Check if any answer was provided
  const hasAnyAnswer = Object.values(writtenAnswers.value).some(answer => answer && answer.trim().length > 0);
  if (!hasAnyAnswer) {
    // Calculate total marks available
    let totalAvailableMarks = 0;
    if (problem.value.parts && problem.value.parts.length > 0) {
      totalAvailableMarks = problem.value.parts.reduce((sum, part) => sum + (part.marks || 0), 0);
    } else {
      totalAvailableMarks = problem.value.marks || 0;
    }
    
    aiGradingResult.value = {
      marks: 0,
      totalMarks: totalAvailableMarks,
      feedback: 'No answer provided',
      partMarks: problem.value.parts ? 
        problem.value.parts.reduce((acc, part) => ({ ...acc, [part.id]: 0 }), {}) : 
        undefined
    };
    
    // Still log the attempt even with no answer
    await logAttempt({ 
      problem_id: problem.value.id, 
      correct: false, 
      subject: 'math-methods', 
      written: writtenAnswers.value,
      ai_marks: 0,
      ai_total: totalAvailableMarks
    });
    
    return;
  }
  
  isGrading.value = true;
  gradingError.value = null;
  aiGradingResult.value = null;
  
  try {
    let totalMarks = 0;
    let maxMarks = 0;
    const partResults: Record<string, number> = {};
    
    // Grade each part if problem has parts
    if (problem.value.parts && problem.value.parts.length > 0) {
      for (const part of problem.value.parts) {
        const userAnswer = writtenAnswers.value[part.id] || '';
        // Always add the part's available marks to maxMarks
        maxMarks += part.marks || 0;
        
        if (!userAnswer.trim()) {
          partResults[part.id] = 0;
          continue;
        }
        
        const result = await gradeAnswer(
          userAnswer,
          part.solution || '',
          part.marks || 0,
          part.question || '',
          problem.value.solutionImage,
          problem.value.model as 'basic' | 'vision' | undefined
        );
        
        partResults[part.id] = result.marks;
        totalMarks += result.marks;
      }
    } else {
      // Single answer problem - ensure we have a key for the answer
      const answerKey = Object.keys(writtenAnswers.value)[0] || 'main';
      const userAnswer = writtenAnswers.value[answerKey] || '';
      
      if (userAnswer.trim()) {
        const result = await gradeAnswer(
          userAnswer,
          problem.value.solution || '',
          problem.value.marks || 0,
          problem.value.equation || problem.value.title,
          problem.value.solutionImage,
          problem.value.model as 'basic' | 'vision' | undefined
        );
        
        totalMarks = result.marks;
        maxMarks = problem.value.marks || 0;
        
        if (result.feedback) {
          aiGradingResult.value = {
            marks: totalMarks,
            totalMarks: maxMarks,
            feedback: result.feedback
          };
        }
      } else {
        // No answer for single problem
        maxMarks = problem.value.marks || 0;
      }
    }
    
    // Store the grading result with part marks
    aiGradingResult.value = {
      marks: totalMarks,
      totalMarks: maxMarks,
      partMarks: problem.value.parts ? partResults : undefined
    };
    
    // Log the attempt with AI grading results
    await logAttempt({ 
      problem_id: problem.value.id, 
      correct: totalMarks === maxMarks, 
      subject: 'math-methods', 
      written: writtenAnswers.value,
      ai_marks: totalMarks,
      ai_total: maxMarks
    });
  } catch (error) {
    console.error('Error grading answer:', error);
    gradingError.value = error instanceof Error ? error.message : 'Failed to grade answer';
  } finally {
    isGrading.value = false;
  }
}

// Resizable panels
const wrapperRef = ref<HTMLDivElement | null>(null);
const leftPercent = ref(56);
let startX = 0; let startLeft = 50;
const onMove = (e: MouseEvent) => { if (!wrapperRef.value) return; const rect = wrapperRef.value.getBoundingClientRect(); const dx = e.clientX - startX; const pct = Math.min(80, Math.max(20, startLeft + (dx / rect.width) * 100)); leftPercent.value = pct; };
const stopDrag = () => { document.body.style.userSelect = ''; if (wrapperRef.value) { wrapperRef.value.classList.remove('dragging'); } window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', stopDrag); };
const startDrag = (e: MouseEvent) => { if (!wrapperRef.value) return; e.preventDefault(); startX = e.clientX; startLeft = leftPercent.value; document.body.style.userSelect = 'none'; wrapperRef.value.classList.add('dragging'); window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', stopDrag); };
// Touch support
const onTouchMove = (e: TouchEvent) => { if (!wrapperRef.value) return; if (e.touches.length === 0) return; e.preventDefault(); const rect = wrapperRef.value.getBoundingClientRect(); const dx = e.touches[0].clientX - startX; const pct = Math.min(80, Math.max(20, startLeft + (dx / rect.width) * 100)); leftPercent.value = pct; };
const stopTouch = () => { document.body.style.userSelect = ''; if (wrapperRef.value) { wrapperRef.value.classList.remove('dragging'); } window.removeEventListener('touchmove', onTouchMove); window.removeEventListener('touchend', stopTouch); };
const startTouch = (e: TouchEvent) => { if (!wrapperRef.value) return; if (e.touches.length === 0) return; startX = e.touches[0].clientX; startLeft = leftPercent.value; document.body.style.userSelect = 'none'; wrapperRef.value.classList.add('dragging'); window.addEventListener('touchmove', onTouchMove, { passive: false }); window.addEventListener('touchend', stopTouch); };
const gridStyles = computed(() => ({ gridTemplateColumns: `${leftPercent.value}% 6px 1fr` }));
</script>

<template>
  <div v-if="loading" class="d-flex justify-center align-center" style="min-height: 400px;">
    <v-progress-circular indeterminate color="primary" size="64" />
  </div>
  
  <!-- Show content always, but with modal if no subscription -->
  <div v-else ref="wrapperRef" class="resizable-grid full-height ltr-force" :style="gridStyles">
    <div class="pane pa-4 pane-left">
      <v-card variant="flat" class="pa-6 fill-pane left-pane-card">
        <div class="card-scroll">
          <div class="card-header d-flex align-center mb-4">
            <v-btn variant="text" class="me-2 back-btn" density="comfortable" @click="$router.push('/math-methods/extra-problems')" :disabled="false" title="Back to list">
              <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </v-btn>
            <h4 :key="'title-' + katexReady" class="text-h6 ms-2 wrap-text" v-html="katexHTML(problem?.title || '', false)"></h4>
            <v-spacer />
            <v-btn variant="text" class="me-1" density="comfortable" @click="goPrev" :disabled="!prevId" title="Previous">
              <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </v-btn>
            <v-btn variant="text" class="me-2" density="comfortable" @click="goNext" :disabled="!nextId" title="Next">
              <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg" style="transform: scaleX(-1)"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </v-btn>
            <v-btn variant="text" class="formula-btn" @click="showFormulaSheet = true">Formula Sheet</v-btn>
          </div>
          <div :key="'eq-' + katexReady" class="katex-equation wrap-text" v-html="katexHTML(problem?.equation || '', true)"></div>
          <div v-if="problem?.pdfUrl" class="d-flex justify-center mt-4"><img :src="problem?.pdfUrl" alt="diagram" style="max-width:100%;height:auto;object-fit:contain" /></div>
          <div v-if="showSolution" class="mt-8 solution-section">
            <h3 class="text-subtitle-1 mb-4">Solution</h3>
            <div class="prose wrap-text">
              <template v-if="isMultipleChoice">
                <v-alert type="info" class="mb-4">The correct answer is ({{ problem?.solution }})</v-alert>
              </template>
              <template v-else>
                <div v-if="problem?.solutionImage" class="mb-6"><img :src="problem?.solutionImage" alt="Solution diagram" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" /></div>
                <div class="text-body-2 ltr-text wrap-text" v-if="problem?.explanation" v-html="katexHTML(problem?.explanation || '', false)"></div>
              </template>
            </div>
          </div>
        </div>
      </v-card>
    </div>
    <div class="divider" @mousedown="startDrag" @touchstart="startTouch">
      <div class="handle">
        <svg class="grip-icon" width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 20a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 20a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>
      </div>
    </div>
    <div class="pane pa-4 pane-right">
      <v-card variant="flat" class="pa-6 fill-pane right-pane-card">
        <template v-if="isMultipleChoice">
          <div class="card-scroll">
            <v-radio-group v-model="selected" class="choice-group">
              <v-radio v-for="c in problem?.choices || []" :key="c.id" :value="c.id" class="choice-item">
                <template #label>
                  <div class="choice-line">
                    <span class="choice-label">({{ c.id }})</span>
                    <template v-if="c.imageUrl"><img :src="c.imageUrl" alt="choice" class="choice-image" /></template>
                    <template v-else><span class="choice-math" v-html="katexHTML(c.text || '', false)"></span></template>
                  </div>
                </template>
              </v-radio>
            </v-radio-group>
            <div v-if="mcSubmitted" class="mt-4">
              <v-alert v-if="mcCorrect" type="success" variant="tonal">Correct</v-alert>
              <v-alert v-else type="error" variant="tonal">Incorrect</v-alert>
            </div>
          </div>
          <div class="d-flex mt-8 button-row">
            <v-btn color="primary" class="me-4" :disabled="!selected" @click="submitMc()">Submit Answer</v-btn>
            <v-btn variant="outlined" @click="showSolution = !showSolution">{{ showSolution ? 'Hide Solution' : 'Show Solution' }}</v-btn>
          </div>
        </template>
        <template v-else-if="isWritten">
          <div class="card-scroll">
            <div v-for="pt in problem?.parts || []" :key="pt.id" class="mb-6">
              <div class="d-flex align-center mb-2"><strong class="me-2">Part {{ pt.id.toUpperCase() }}</strong><span class="text-caption">[{{ pt.marks }} {{ pt.marks === 1 ? 'mark' : 'marks' }}]</span></div>
              <div :key="'part-' + pt.id + '-' + katexReady" class="mb-3 wrap-text" v-html="katexHTML(pt.question, false)"></div>
              <TipTapEditor :model-value="writtenAnswers[pt.id] || ''" @update:modelValue="(val:string)=> writtenAnswers[pt.id] = val" />
            </div>
          </div>
          <!-- AI Grading Results -->
          <v-card
            v-if="aiGradingResult"
            :color="aiGradingResult.marks === aiGradingResult.totalMarks ? 'success' : aiGradingResult.marks > 0 ? 'warning' : 'error'"
            variant="tonal"
            class="mt-4 pa-4"
          >
            <div class="d-flex justify-space-between align-center">
              <div class="flex-grow-1">
                <div class="text-h6 mb-2">
                  Score: {{ aiGradingResult.marks }} / {{ aiGradingResult.totalMarks }}
                  <v-chip 
                    :color="aiGradingResult.marks === aiGradingResult.totalMarks ? 'success' : aiGradingResult.marks > 0 ? 'warning' : 'error'"
                    size="small"
                    class="ml-2"
                  >
                    {{ aiGradingResult.marks === aiGradingResult.totalMarks ? 'Full Marks!' : 'Partial Credit' }}
                  </v-chip>
                </div>
                
                <!-- Show part marks if available -->
                <div v-if="aiGradingResult.partMarks && problem?.parts" class="mt-2">
                  <div v-for="part in problem.parts" :key="part.id" class="text-body-2">
                    Part {{ part.id.toUpperCase() }}: 
                    <strong>{{ aiGradingResult.partMarks[part.id] || 0 }} / {{ part.marks }}</strong>
                    <v-icon 
                      v-if="aiGradingResult.partMarks[part.id] === part.marks" 
                      size="small" 
                      color="success"
                      class="ml-1"
                    >
                      mdi-check-circle
                    </v-icon>
                  </div>
                </div>
                
                <div v-if="aiGradingResult.feedback" class="mt-2 text-body-2">
                  <strong>Feedback:</strong> {{ aiGradingResult.feedback }}
                </div>
              </div>
            </div>
          </v-card>
          
          <!-- Error Display -->
          <v-alert
            v-if="gradingError"
            type="error"
            class="mt-4"
            closable
            @click:close="gradingError = null"
          >
            {{ gradingError }}
          </v-alert>
          
          <div class="d-flex mt-8 button-row">
            <v-btn 
              color="primary" 
              class="me-4" 
              @click="submitWritten()"
              :loading="isGrading"
              :disabled="isGrading"
            >
              {{ isGrading ? 'Grading...' : 'Submit Answer' }}
            </v-btn>
            <v-btn variant="outlined" @click="showSolution = !showSolution">{{ showSolution ? 'Hide Solution' : 'Show Solution' }}</v-btn>
          </div>
        </template>
      </v-card>
    </div>
  </div>
  
  
  <!-- Formula Sheet Modal -->
  <FormulaSheetModal 
    v-model="showFormulaSheet"
    :pdf-url="'/snr_maths_methods_25_formula_book.pdf'"
    title="Mathematical Methods Formula Sheet"
  />
</template>

<style scoped>
.katex-equation { font-size: 20px; width: 100%; overflow-wrap: break-word; word-wrap: break-word; word-break: break-word; hyphens: auto; max-width: 100%; }
.card-header { align-items: center; width: 100%; flex-wrap: wrap; }
.card-header h4 { flex: 1 1 auto; min-width: 0; }
.formula-btn { white-space: nowrap; }
.back-btn :deep(.v-icon) { color: rgba(var(--v-theme-onSurface), 0.87); }
.ltr-force { direction: ltr !important; text-align: left !important; unicode-bidi: isolate-override !important; }
/* Apply LTR to direct children but not deep descendants to avoid breaking math */
.ltr-force > * { direction: ltr !important; text-align: left !important; unicode-bidi: isolate-override !important; }
/* But NOT to math elements - they need their own layout */
.ltr-force .katex, .ltr-force .mq-math-mode, .ltr-force .mq-editable-field { direction: initial !important; unicode-bidi: initial !important; }
.katex-fallback { color: red; font-family: monospace; }
.resizable-grid { display: grid; grid-template-columns: 56% 6px 1fr; height: calc(100vh - 120px); overflow: hidden; }
@media (max-width: 768px) { .resizable-grid { grid-template-columns: 56% 16px 1fr; } }
.pane { overflow-y: auto; overflow-x: hidden; }
.wrap-text { white-space: normal !important; word-break: break-word !important; overflow-wrap: anywhere !important; }
.divider { cursor: col-resize; width: 8px; background-color: transparent; display: flex; align-items: center; justify-content: center; user-select: none; position: relative; height: 100%; margin: 0; transition: background-color 0.2s ease; background-image: linear-gradient(to right, transparent 3px, rgba(var(--v-theme-borderLight), 0.3) 3px, rgba(var(--v-theme-borderLight), 0.3) 5px, transparent 5px); }
@media (max-width: 768px) { .divider { width: 16px; padding: 0 4px; } .divider .handle { height: 64px; width: 32px; } }
.divider .handle { z-index: 10; display: flex; height: 56px; width: 24px; align-items: center; justify-content: center; border-radius: 8px; border: 1px solid rgba(var(--v-theme-borderLight), 0.5); background: rgba(var(--v-theme-surface), 1); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08); transition: all 0.2s ease; }
.divider .grip-icon { color: rgba(var(--v-theme-onSurface), 0.4); transition: color 0.2s ease; }
.full-height { height: calc(100vh - 120px); }
.fill-pane { height: 100%; display: flex; flex-direction: column; }
.button-row { position: sticky; bottom: 0; padding-bottom: 8px; background: transparent; }
.choice-group { direction: ltr !important; }
.choice-item { align-items: center; margin-bottom: 18px; }
.choice-item:last-child { margin-bottom: 0; }
.choice-line { display: inline-flex; align-items: center; gap: 8px; direction: ltr !important; }
.choice-label { 
  white-space: nowrap; 
  margin-right: 8px;
  flex-shrink: 0;
}
.choice-image { max-width: 200px; max-height: 150px; object-fit: contain; }
.choice-math { display: inline-block; text-align: left !important; }
.pane-left, .pane-right { overflow: hidden; }
.left-pane-card, .right-pane-card { display: flex; flex-direction: column; }
.card-scroll { flex: 1 1 auto; overflow-y: auto; overflow-x: hidden; padding-bottom: 12px; scrollbar-width: thin; scrollbar-color: rgba(var(--v-theme-onSurface), 0.45) rgba(var(--v-theme-onSurface), 0.08); overscroll-behavior: contain; }
::deep(.card-scroll)::-webkit-scrollbar { width: 8px; height: 8px; }
::deep(.card-scroll)::-webkit-scrollbar-track { background: rgba(var(--v-theme-onSurface), 0.08); }
::deep(.card-scroll)::-webkit-scrollbar-thumb { background-color: rgba(var(--v-theme-onSurface), 0.45); border-radius: 6px; }
::deep(.card-scroll:hover)::-webkit-scrollbar-thumb { background-color: rgba(var(--v-theme-onSurface), 0.6); }
.card-scroll * { max-width: 100%; }
/* Fix MathQuill denominator alignment issue */
:deep(.mq-math-mode) .mq-denominator { text-align: center !important; }
:deep(.mq-math-mode) .mq-numerator { text-align: center !important; }
:deep(.mq-math-mode) .mq-fraction { text-align: center !important; }
/* Keep non-fraction math elements left-aligned */
:deep(.mq-math-mode) { text-align: left !important; }
/* But allow fractions to override with center */
:deep(.mq-math-mode) .mq-fraction * { text-align: center !important; }

/* Ensure KaTeX content in left pane is left-aligned by default */
.pane-left :deep(.katex) { text-align: left !important; }
/* But KaTeX fractions should still center their content */
.pane-left :deep(.katex) .mfrac > span,
.pane-left :deep(.katex) .dfrac > span,
.pane-left :deep(.katex) .tfrac > span,
.pane-left :deep(.katex) .cfrac > span { text-align: center !important; }
</style>
