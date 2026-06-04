<script setup lang="ts">import { ref, computed, onMounted, watch, nextTick, onBeforeUnmount } from 'vue';
import TipTapEditor from '@/components/TipTapEditor.vue';
import { useRoute, useRouter } from 'vue-router';
import { methodsProblems } from '@/data/problems';
import type { Problem, Choice, Part } from '@/types/problems';
import { useTestStore } from '@/stores/testStore';
import { useTestResultsStore } from '@/stores/testResultsStore';
import TestNavigationModal from '@/components/TestNavigationModal.vue';
import FormulaSheetModal from '@/components/FormulaSheetModal.vue';
const navOpen = ref(false);

// Formula sheet modal state
const showFormulaSheet = ref(false);

// Convert array to object for lookup
const prods: Record<number, Problem> = {};
methodsProblems.forEach(problem => {
  prods[problem.id] = problem;
});

const route = useRoute();
const router = useRouter();
const idParam = computed(() => Number(route.params.id));
const problem = computed(() => prods[idParam.value]);

const selected = ref<string | null>(null);
const writtenAnswers = ref<Record<string, string>>({});
const showSolution = ref(false);
const forceUpdate = ref(0); // Add a reactive trigger for forcing updates
const mcSubmitted = ref(false);
const mcCorrect = ref<boolean | null>(null);

const loading = ref(false);

const isWritten = computed(() => problem.value?.type === 'written');
const isMultipleChoice = computed(() => problem.value?.type === 'multiple-choice');

// Test integration
const test = useTestStore();
const resultsStore = useTestResultsStore();
const isTestMode = computed(() => test.isTestMode);

// Prev/Next navigation ids
const problemIndex = computed(() => {
  if (isTestMode.value) return test.problemIds.findIndex((pid) => pid === idParam.value);
  return methodsProblems.findIndex(p => p.id === idParam.value);
});
const prevId = computed(() => {
  const idx = problemIndex.value;
  if (isTestMode.value) return idx > 0 ? test.problemIds[idx - 1] : null;
  return idx > 0 ? methodsProblems[idx - 1].id : null;
});
const nextId = computed(() => {
  const idx = problemIndex.value;
  if (isTestMode.value) return (idx >= 0 && idx < test.problemIds.length - 1) ? test.problemIds[idx + 1] : null;
  return idx >= 0 && idx < methodsProblems.length - 1 ? methodsProblems[idx + 1].id : null;
});
// Reset grading state when navigating
function resetGradingState() {
  aiGradingResult.value = null;
  gradingError.value = null;
  mcSubmitted.value = false;
  mcCorrect.value = null;
  selected.value = null;
  writtenAnswers.value = {};
}

function goPrev() {
  if (!prevId.value) return;
  resetGradingState();
  router.push(`/math-methods/qce-problems/${prevId.value}`);
}
function goNext() {
  if (!nextId.value) return;
  resetGradingState();
  router.push(`/math-methods/qce-problems/${nextId.value}`);
}

function backToList() {
  if (isTestMode.value && Object.keys(test.answers).length > 0) {
    // warn about losing progress
    const ok = window.confirm('You are currently taking a test. Leaving this page will not save your test results. Do you want to exit the test?');
    if (!ok) return;
    test.abort();
    resetGradingState();
  }
  router.push('/math-methods/qce-problems');
}

// --- KaTeX helpers (render-to-string like in references) ---
function addLatexTextSpacing(text: string): string {
  if (!text || typeof text !== 'string') return text;

  // Regular expression to match text mode content, but not inside array environments
  const textModeRegex = /\\text\{([^}]+)\}/g;
  let inArray = false;

  return text.replace(textModeRegex, (match: string, textContent: string) => {
    // Don't process text inside array environments
    if (textContent.includes('\\begin{array}') || textContent.includes('\\end{array}')) {
      return match;
    }

    // Split by spaces while preserving LaTeX commands
    const words = textContent.split(/\s+/).filter((word: string) => word.length > 0);
    
    // Add phantom spacing between text words and \; after each text block
    // Use \mkern-6mu for precise negative space (equivalent to \!\!)
    return words
      .map((word: string) => `\\text{\\sf ${word}}\\;`)
      .join('\\mathrel{\\vphantom{\\to}}\\mkern-8mu');
  });
}

const katexReady = ref(false);
onMounted(() => {
  const tryReady = () => {
    const katex = (window as any).katex;
    if (katex && typeof katex.renderToString === 'function') {
      katexReady.value = true;
      return true;
    }
    return false;
  };
  
  // Try immediately
  if (!tryReady()) {
    let attempts = 0;
    const id = window.setInterval(() => {
      attempts++;
      if (tryReady() || attempts > 50) { // Stop after 5 seconds
        window.clearInterval(id);
      }
    }, 100);
  }
});

function katexHTML(src: string, display = false): string {
  // touch reactivity so template re-renders once KaTeX is ready
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  katexReady.value;
  forceUpdate.value; // Also touch forceUpdate
  try {
    const kx = (window as any).katex;
    if (kx?.renderToString) {
      const processed = addLatexTextSpacing(src);
      const rendered = kx.renderToString(processed, { displayMode: display, throwOnError: false, strict: 'ignore' });
      return rendered;
    }
  } catch {}
  return display ? `<div class="katex-fallback">${src}</div>` : `<span class="katex-fallback">${src}</span>`; // fallback with class
}

// Event handlers defined outside onMounted to avoid lifecycle issues
const handleBeforeUnload = (e: BeforeUnloadEvent) => {
  if (isTestMode.value) { e.preventDefault(); e.returnValue = ''; }
};

const onEndTest = async () => { await endAndSaveTest(); };

// Lifecycle hooks must be registered at the top level
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload);
  window.removeEventListener('oz-end-test', onEndTest as any);
});

onMounted(() => {
  if (!problem.value) router.replace('/math-methods/qce-problems');
  
  // Add event listeners
  window.addEventListener('beforeunload', handleBeforeUnload);
  window.addEventListener('oz-end-test', onEndTest as any);
});

// Watch for problem changes to reset grading state and update test index
watch(idParam, () => {
  resetGradingState();
  
  // Update test currentIndex when navigating to a different problem in test mode
  if (test.isTestMode && idParam.value) {
    const idx = test.problemIds.findIndex(id => id === idParam.value);
    if (idx !== -1 && idx !== test.currentIndex) {
      test.navigateTo(idx);
    }
  }
});

// Force re-render when katex becomes ready
watch(katexReady, async (newVal) => {
  if (newVal) {
    // Force component update by incrementing a reactive value
    forceUpdate.value++;
    await nextTick();
  }
});

// --- Resizable panels (shadcn-like) ---
const wrapperRef = ref<HTMLDivElement | null>(null);
const leftPercent = ref(55);
let startX = 0;
let startLeft = 50;
const onMove = (e: MouseEvent) => {
  if (!wrapperRef.value) return;
  const rect = wrapperRef.value.getBoundingClientRect();
  const dx = e.clientX - startX;
  const pct = Math.min(80, Math.max(20, startLeft + (dx / rect.width) * 100));
  leftPercent.value = pct;
};
const stopDrag = () => {
  document.body.style.userSelect = ''; // re-enable text selection
  if (wrapperRef.value) {
    wrapperRef.value.classList.remove('dragging'); // Remove dragging class
  }
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mouseup', stopDrag);
};
const startDrag = (e: MouseEvent) => {
  if (!wrapperRef.value) return;
  e.preventDefault(); // prevent text selection
  startX = e.clientX;
  startLeft = leftPercent.value;
  document.body.style.userSelect = 'none'; // disable text selection
  wrapperRef.value.classList.add('dragging'); // Add dragging class
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', stopDrag);
};

// Touch support for iPad/mobile
const onTouchMove = (e: TouchEvent) => {
  if (!wrapperRef.value) return;
  if (e.touches.length === 0) return;
  e.preventDefault();
  const rect = wrapperRef.value.getBoundingClientRect();
  const dx = e.touches[0].clientX - startX;
  const pct = Math.min(80, Math.max(20, startLeft + (dx / rect.width) * 100));
  leftPercent.value = pct;
};

const stopTouch = () => {
  document.body.style.userSelect = '';
  if (wrapperRef.value) {
    wrapperRef.value.classList.remove('dragging');
  }
  window.removeEventListener('touchmove', onTouchMove);
  window.removeEventListener('touchend', stopTouch);
};

const startTouch = (e: TouchEvent) => {
  if (!wrapperRef.value) return;
  if (e.touches.length === 0) return;
  startX = e.touches[0].clientX;
  startLeft = leftPercent.value;
  document.body.style.userSelect = 'none';
  wrapperRef.value.classList.add('dragging');
  // passive: false so preventDefault works and avoids page scroll while dragging
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', stopTouch);
};

const gridStyles = computed(() => ({ gridTemplateColumns: `${leftPercent.value}% 6px 1fr` }));

import { gradeAnswer } from '@/services/openai';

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

// AI grading state
const isGrading = ref(false);
const aiGradingResult = ref<{ marks: number; totalMarks: number; feedback?: string; partMarks?: Record<string, number> } | null>(null);
const gradingError = ref<string | null>(null);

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
  
  if (isTestMode.value && problem.value) {
    // In test mode, just record the answer without logging individual attempts
    test.recordAnswer(problem.value.id, { answer: selected.value || '', marks: mcCorrect.value ? 1 : 0 });
    // Show a brief confirmation
    showTestSubmitConfirm();
  } else {
    // Only log individual attempts when not in test mode
    logAttempt({ problem_id: problem.value!.id, correct: !!mcCorrect.value, subject: 'math-methods', selected: selected.value });
  }
}

function showTestSubmitConfirm() {
  // Show a brief visual confirmation that the answer was recorded
  const btn = document.querySelector('.submit-btn-mc') as HTMLElement;
  if (btn) {
    const originalText = btn.innerText;
    btn.innerText = 'Answer Recorded ✓';
    setTimeout(() => {
      if (btn) btn.innerText = originalText;
    }, 1500);
  }
}

function handleAbortTest() {
  const hasAnswers = Object.keys(test.answers).length > 0;
  if (hasAnswers && !confirm('You have answers recorded. Are you sure you want to exit the test? Your progress will be lost.')) {
    return;
  }
  test.abort();
  // Stay on the current problem, just exit test mode
  resetGradingState();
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
    
    // Only log attempts when not in test mode
    if (!isTestMode.value) {
      await logAttempt({ 
        problem_id: problem.value.id, 
        correct: false, 
        subject: 'math-methods', 
        written: writtenAnswers.value,
        ai_marks: 0,
        ai_total: totalAvailableMarks
      });
    }
    
    // In test mode, still record the empty answer
    if (isTestMode.value && problem.value) {
      test.recordAnswer(problem.value.id, { 
        answer: JSON.stringify(writtenAnswers.value || {}), 
        marks: 0, 
        partMarks: problem.value.parts ? 
          problem.value.parts.reduce((acc, part) => ({ ...acc, [part.id]: 0 }), {}) : 
          undefined,
        writtenAnswers: { ...writtenAnswers.value } 
      });
      showTestSubmitConfirm();
    }
    
    return;
  }
  
  isGrading.value = true;
  gradingError.value = null;
  aiGradingResult.value = null;
  
  // Set a safety timeout to prevent infinite loading - more aggressive for AI grading
  const gradingTimeout = setTimeout(() => {
    if (isGrading.value) {
      // AI grading timeout reached
      isGrading.value = false;
      gradingError.value = 'AI grading timed out. Please try again or refresh the page if the issue persists.';
    }
  }, 30000); // 30 seconds for AI grading
  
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
    if (isTestMode.value && problem.value) {
      test.recordAnswer(problem.value.id, { answer: JSON.stringify(writtenAnswers.value || {}), marks: totalMarks, partMarks: partResults, writtenAnswers: { ...writtenAnswers.value } });
      showTestSubmitConfirm();
    }
    
    // Only log individual attempts when not in test mode
    if (!isTestMode.value) {
      await logAttempt({ 
        problem_id: problem.value.id, 
        correct: totalMarks === maxMarks, 
        subject: 'math-methods', 
        written: writtenAnswers.value,
        ai_marks: totalMarks,
        ai_total: maxMarks
      });
    }
  } catch (error) {
    console.error('Error grading answer:', error);
    gradingError.value = error instanceof Error ? error.message : 'Failed to grade answer';
    
    // Only log attempts when not in test mode
    if (!isTestMode.value) {
      await logAttempt({ 
        problem_id: problem.value.id, 
        correct: false, 
        subject: 'math-methods', 
        written: writtenAnswers.value 
      });
    }
  } finally {
    clearTimeout(gradingTimeout);
    isGrading.value = false;
  }
}

async function endAndSaveTest() {
  // compute totals using test.problemIds
  const ids = [...test.problemIds];
  if (ids.length === 0) { test.abort(); return; }
  let total = 0; let max = 0;
  const problems = ids.map((id) => methodsProblems.find(p => p.id === id)).filter(Boolean) as any[];
  for (const p of problems) {
    const ans = (test.answers as any)[p.id];
    if (p.type === 'written') {
      if (ans?.marks != null) total += ans.marks;
      max += p.marks || 0;
    } else {
      if (ans?.answer === p.solution) total += 1;
      max += 1;
    }
  }
  const saved = await resultsStore.saveTest({
    subject: 'methods',
    total_marks: total,
    max_marks: max,
    answers: test.answers as any,
    problems: problems
  });
  test.setSavedTestId(saved.id);
  test.endTest();
  router.push(`/test-summary/${saved.id}`);
}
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
          <v-btn variant="text" class="me-2 back-btn" density="comfortable" @click="backToList" :disabled="false" title="Back to list">
            <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </v-btn>
          <h4 :key="'title-' + katexReady" class="text-h6 ms-2 wrap-text" v-html="katexHTML(problem?.title || '', false)"></h4>
          <v-spacer />
          <v-btn variant="text" class="me-1" density="comfortable" @click="goPrev" :disabled="!prevId" title="Previous">
            <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </v-btn>
          <v-btn variant="text" class="me-2" density="comfortable" @click="goNext" :disabled="!nextId" title="Next">
            <svg width="20" height="20" viewBox="0 0 24 24" class="arrow-icon" xmlns="http://www.w3.org/2000/svg" style="transform: scaleX(-1)">
              <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </v-btn>
          <v-btn variant="text" class="formula-btn" @click="showFormulaSheet = true">Formula Sheet</v-btn>
        </div>
        <div :key="'eq-' + katexReady" class="katex-equation wrap-text" v-html="katexHTML(problem?.equation || '', true)"></div>
        <div v-if="problem?.pdfUrl" class="d-flex justify-center mt-4">
          <img :src="problem?.pdfUrl" alt="diagram" style="max-width:100%;height:auto;object-fit:contain" />
        </div>
        <!-- Solution section (desktop-like) -->
        <div v-if="showSolution" class="mt-8 solution-section">
          <h3 class="text-subtitle-1 mb-4">Solution</h3>
          <div class="prose wrap-text">
            <template v-if="isMultipleChoice">
              <v-alert type="info" class="mb-4">The correct answer is ({{ problem?.solution }})</v-alert>
            </template>
            <template v-else-if="isWritten && problem?.parts">
              <div class="mb-6" v-if="problem?.solutionImage">
                <img :src="problem?.solutionImage" alt="Solution diagram" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" />
              </div>
            </template>
            <template v-else-if="isWritten">
              <div class="mb-6" v-if="problem?.solutionImage">
                <img :src="problem?.solutionImage" alt="Solution diagram" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" />
              </div>
            </template>
            <template v-else-if="problem?.parts && !isWritten">
              <div class="mb-6" v-if="problem?.solutionImage">
                <img :src="problem?.solutionImage" alt="Solution diagram" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" />
              </div>
              <div v-for="pt in problem?.parts || []" :key="'sol-' + pt.id" class="mb-4">
                <div class="text-body-2 ltr-text wrap-text" v-html="katexHTML(pt.explanation || '', false)"></div>
              </div>
            </template>
            <template v-else>
              <div v-if="problem?.solutionImage" class="mb-6">
                <img :src="problem?.solutionImage" alt="Solution diagram" style="max-width:100%;height:auto;object-fit:contain;border-radius:8px" />
              </div>
              <div class="text-body-2 ltr-text wrap-text" v-if="problem?.explanation" v-html="katexHTML(problem?.explanation || '', false)"></div>
            </template>
          </div>
          <div v-if="problem?.videoUrl" class="mt-6">
            <v-btn variant="text" @click="showSolution = !showSolution" class="me-2" style="display:none"></v-btn>
            <!-- Placeholder for optional video player hook -->
          </div>
        </div>
        </div>
        <!-- Test Mode Controls -->
        <div v-if="isTestMode" class="test-controls mt-4 pa-4 d-flex align-center justify-space-between" style="position: sticky; bottom: 0; background: rgba(var(--v-theme-surface), 1); border-top: 1px solid rgba(var(--v-theme-borderLight), 0.3);">
          <div class="d-flex align-center" style="gap: 16px;">
            <v-icon size="small">mdi-clipboard-text-outline</v-icon>
            <span class="text-body-2 font-weight-medium">Test Mode Active</span>
            <v-chip size="small" variant="flat" color="info">
              Q{{ test.currentIndex + 1 }} of {{ test.problemIds.length }}
            </v-chip>
          </div>
          <div class="d-flex gap-2">
            <v-btn 
              size="small" 
              variant="text" 
              color="error"
              @click="handleAbortTest"
            >
              Cancel Test
            </v-btn>
            <v-btn 
              size="small" 
              color="success"
              @click="endAndSaveTest"
            >
              Finish Test
            </v-btn>
          </div>
        </div>
      </v-card>
    </div>
    <div class="divider" @mousedown="startDrag" @touchstart="startTouch">
      <div class="handle">
        <svg class="grip-icon" width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M9 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 20a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 20a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
        </svg>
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
                    <template v-if="c.imageUrl">
                      <img :src="c.imageUrl" alt="choice" class="choice-image" />
                    </template>
                    <template v-else>
                      <span class="choice-math" v-html="katexHTML(c.text || '', false)"></span>
                    </template>
                  </div>
                </template>
              </v-radio>
            </v-radio-group>
            <div v-if="mcSubmitted && !isTestMode" class="mt-4">
              <v-alert v-if="mcCorrect" type="success" variant="tonal">Correct</v-alert>
              <v-alert v-else type="error" variant="tonal">Incorrect</v-alert>
            </div>
          </div>
          <div class="d-flex mt-8 button-row">
            <v-btn color="primary" class="me-4 submit-btn-mc" :disabled="!selected" @click="submitMc()">Submit Answer</v-btn>
            <div class="d-inline-flex align-center">
              <v-btn v-if="!isTestMode" variant="outlined" @click="showSolution = !showSolution">{{ showSolution ? 'Hide Solution' : 'Show Solution' }}</v-btn>
              <v-btn v-else color="primary" variant="outlined" @click="() => { navOpen = true; }">Navigate Test ({{ (test.currentIndex+1) }} / {{ test.problemIds.length }})</v-btn>
            </div>
          </div>
        </template>
        <template v-else-if="isWritten">
          <div class="card-scroll">
            <div v-for="pt in problem?.parts || []" :key="pt.id" class="mb-6">
              <div class="d-flex align-center mb-2">
                <strong class="me-2">Part {{ pt.id.toUpperCase() }}</strong>
                <span class="text-caption">[{{ pt.marks }} {{ pt.marks === 1 ? 'mark' : 'marks' }}]</span>
              </div>
              <div :key="'part-' + pt.id + '-' + katexReady" class="mb-3 wrap-text" v-html="katexHTML(pt.question, false)"></div>
              <TipTapEditor :model-value="writtenAnswers[pt.id] || ''" @update:modelValue="(val:string)=> writtenAnswers[pt.id] = val" />
            </div>
          </div>
          <!-- AI Grading Results -->
          <v-card
            v-if="aiGradingResult && !isTestMode"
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
          
          <!-- Grading Error -->
          <v-alert
            v-if="gradingError"
            type="error"
            variant="tonal"
            class="mt-4"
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
              {{ isGrading ? 'Grading...' : aiGradingResult ? 'Re-grade' : 'Submit Answer' }}
            </v-btn>
            <div class="d-inline-flex align-center">
              <v-btn v-if="!isTestMode" variant="outlined" @click="showSolution = !showSolution">{{ showSolution ? 'Hide Solution' : 'Show Solution' }}</v-btn>
              <v-btn v-else color="primary" variant="outlined" @click="() => { navOpen = true; }">Navigate Test ({{ (test.currentIndex+1) }} / {{ test.problemIds.length }})</v-btn>
            </div>
          </div>
        </template>
      </v-card>
    </div>
  </div>
  

  <!-- Test Navigation -->
  <TestNavigationModal v-if="isTestMode" v-model="navOpen" :show-fab="false" />
  
  <!-- Formula Sheet Modal -->
  <FormulaSheetModal 
    v-model="showFormulaSheet"
    :pdf-url="'/snr_maths_methods_25_formula_book.pdf'"
    title="Mathematical Methods Formula Sheet"
  />
</template>

<style scoped>
.katex-equation { 
  font-size: 20px; 
  width: 100%;
  overflow-wrap: break-word;
  word-wrap: break-word;
  word-break: break-word;
  hyphens: auto;
  max-width: 100%;
}

/* Make KaTeX equations wrap properly - from ozmathrealas */
.katex-equation .katex-display {
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  max-width: 100%;
  margin: 1em 0;
}

.card-scroll :deep(.katex-html) {
  overflow-x: hidden;
  max-width: 100%;
}

/* Ensure all text content in left pane wraps */
.left-pane-card :deep(.katex-display) {
  overflow-wrap: break-word;
  word-wrap: break-word;
  max-width: 100%;
}
.card-header { 
  align-items: center; 
  width: 100%;
  flex-wrap: wrap;
}
.card-header h4 {
  flex: 1 1 auto;
  min-width: 0; /* Allow flexbox to shrink below content width */
}
.formula-btn { white-space: nowrap; }
.back-btn :deep(.v-icon) { color: rgba(var(--v-theme-onSurface), 0.87); }
/* Force LTR */
.ltr-force {
  direction: ltr !important;
  text-align: left !important;
  unicode-bidi: isolate-override !important;
}
/* Apply LTR to direct children but not deep descendants to avoid breaking math */
.ltr-force > * {
  direction: ltr !important;
  text-align: left !important;
  unicode-bidi: isolate-override !important;
}

/* But NOT to math elements - they need their own layout */
.ltr-force .katex,
.ltr-force .mq-math-mode,
.ltr-force .mq-editable-field {
  /* Math elements should not inherit forced direction */
  direction: initial !important;
  unicode-bidi: initial !important;
}
.katex-fallback {
  color: red;
  font-family: monospace;
}
.resizable-grid {
  display: grid;
  grid-template-columns: 56% 6px 1fr;
  height: calc(100vh - 120px);
  overflow: hidden; /* prevent page-level scroll */
}

@media (max-width: 768px) {
  .resizable-grid {
    grid-template-columns: 56% 16px 1fr;
  }
}
.pane { 
  overflow-y: auto;
  overflow-x: hidden;
}
/* Wrap general text content to respect theme font sizing */
.wrap-text {
  white-space: normal !important;
  word-break: break-word !important;
  overflow-wrap: anywhere !important;
}
/* Prevent text selection when dragging */
.resizable-grid.dragging .pane {
  user-select: none !important;
  -webkit-user-select: none !important;
  -moz-user-select: none !important;
  -ms-user-select: none !important;
  pointer-events: none !important;
}
.resizable-grid.dragging {
  cursor: col-resize !important;
}
.resizable-grid.dragging .divider {
  background-image: linear-gradient(to right, transparent 3px, rgba(var(--v-theme-primary), 0.3) 3px, rgba(var(--v-theme-primary), 0.3) 5px, transparent 5px);
}
.resizable-grid.dragging .divider .handle {
  background: rgba(var(--v-theme-primary), 0.9);
  border-color: rgba(var(--v-theme-primary), 0.5);
}
.resizable-grid.dragging .divider .grip-icon {
  color: white;
}
.divider {
  cursor: col-resize;
  width: 8px;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  position: relative;
  /* Full height for better touch accessibility on mobile */
  height: 100%;
  margin: 0;
  transition: background-color 0.2s ease;
  /* Add subtle line effect */
  background-image: linear-gradient(to right, transparent 3px, rgba(var(--v-theme-borderLight), 0.3) 3px, rgba(var(--v-theme-borderLight), 0.3) 5px, transparent 5px);
}

/* Improve touch area on mobile devices */
@media (max-width: 768px) {
  .divider {
    width: 16px;
    /* Extend touch area beyond visual width */
    padding: 0 4px;
  }
  
  .divider .handle {
    height: 64px;
    width: 32px;
  }
}
.divider:hover {
  background-image: linear-gradient(to right, transparent 3px, rgba(var(--v-theme-borderLight), 0.5) 3px, rgba(var(--v-theme-borderLight), 0.5) 5px, transparent 5px);
}
.divider .handle {
  z-index: 10;
  display: flex;
  height: 56px;
  width: 24px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid rgba(var(--v-theme-borderLight), 0.5);
  background: rgba(var(--v-theme-surface), 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
}
.divider:hover .handle {
  background: rgba(var(--v-theme-surface), 1);
  border-color: rgba(var(--v-theme-borderLight), 0.7);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: scale(1.08);
}
.divider .grip-icon {
  color: rgba(var(--v-theme-onSurface), 0.4);
  transition: color 0.2s ease;
}
.divider:hover .grip-icon {
  color: rgba(var(--v-theme-onSurface), 0.6);
}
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
/* Make only the card content scroll, not the entire pane */
.pane-left, .pane-right { overflow: hidden; }
.left-pane-card, .right-pane-card { display: flex; flex-direction: column; }
.card-scroll {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: hidden; /* never allow horizontal scrolling */
  padding-bottom: 12px;
  scrollbar-width: thin; /* firefox */
  scrollbar-color: rgba(var(--v-theme-onSurface), 0.45) rgba(var(--v-theme-onSurface), 0.08); /* firefox visible */
  overscroll-behavior: contain;
}
/* minimal scrollbar (webkit) - visible but subtle */
:deep(.card-scroll)::-webkit-scrollbar { width: 8px; height: 8px; }
:deep(.card-scroll)::-webkit-scrollbar-track { background: rgba(var(--v-theme-onSurface), 0.08); }
:deep(.card-scroll)::-webkit-scrollbar-thumb {
  background-color: rgba(var(--v-theme-onSurface), 0.45);
  border-radius: 6px;
}
:deep(.card-scroll:hover)::-webkit-scrollbar-thumb { background-color: rgba(var(--v-theme-onSurface), 0.6); }
/* ensure children never force horizontal overflow */
.card-scroll * { max-width: 100%; }
/* ensure children never force horizontal overflow */
.card-scroll * { max-width: 100%; }

/* Comprehensive KaTeX fraction centering fix */
.ltr .katex .mfrac,
.ltr .katex .dfrac,
.ltr .katex .tfrac,
.ltr .katex .cfrac {
  text-align: center !important;
}

/* Target all fraction components */
.ltr .katex .mfrac > .vlist-t,
.ltr .katex .dfrac > .vlist-t,
.ltr .katex .mfrac .vlist-t > .vlist-r,
.ltr .katex .dfrac .vlist-t > .vlist-r,
.ltr .katex .mfrac .vlist-t > .vlist-r > .vlist,
.ltr .katex .dfrac .vlist-t > .vlist-r > .vlist {
  text-align: center !important;
}

/* Target fraction line and numerator/denominator */
.ltr .katex .frac-line,
.ltr .katex .mfrac .frac-line,
.ltr .katex .dfrac .frac-line {
  text-align: center !important;
}

/* Target the actual fraction content */
.ltr .katex .mfrac .mord,
.ltr .katex .dfrac .mord,
.ltr .katex .mfrac .mbin,
.ltr .katex .dfrac .mbin,
.ltr .katex .mfrac .mrel,
.ltr .katex .dfrac .mrel,
.ltr .katex .mfrac .mopen,
.ltr .katex .dfrac .mopen,
.ltr .katex .mfrac .mclose,
.ltr .katex .dfrac .mclose {
  text-align: center !important;
}

/* Override any inherited left alignment within fractions */
.ltr .katex .mfrac *,
.ltr .katex .dfrac * {
  text-align: center !important;
}

/* Ensure fraction containers are centered */
.ltr .katex .mord.mfrac,
.ltr .katex .mord.dfrac {
  text-align: center !important;
  display: inline-block !important;
}

.ltr-text {
  direction: ltr !important;
  text-align: left !important;
}

.ltr-text .katex {
  text-align: center !important;
}

/* Left pane must allow children to shrink so they can wrap */
.left-pane-card .card-scroll { min-width: 0; }

/* Ensure v-html math and text inside the left pane can wrap */
.left-pane-card :deep(.wrap-text),
.left-pane-card :deep(.katex),
.left-pane-card :deep(.katex-html),
.left-pane-card :deep(p),
.left-pane-card :deep(div) {
  white-space: normal !important;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
  max-width: 100%;
}

/* Sitewide guard so parent alignment never forces LTR inside fractions */
.katex .mfrac > span > span { text-align: center !important; }
/* Fix MathQuill denominator alignment issue caused by float:right + forced LTR */
:deep(.mq-math-mode) .mq-denominator {
  text-align: center !important;
}

:deep(.mq-math-mode) .mq-numerator {
  text-align: center !important;
}

/* Ensure MathQuill fraction container centers properly */
:deep(.mq-math-mode) .mq-fraction {
  text-align: center !important;
}

/* Keep non-fraction math elements left-aligned */
:deep(.mq-math-mode) {
  text-align: left !important;
}

/* But allow fractions to override with center */
:deep(.mq-math-mode) .mq-fraction * {
  text-align: center !important;
}

/* Ensure KaTeX content in left pane is left-aligned by default */
.pane-left :deep(.katex) {
  text-align: left !important;
}

/* But KaTeX fractions should still center their content */
.pane-left :deep(.katex) .mfrac > span,
.pane-left :deep(.katex) .dfrac > span,
.pane-left :deep(.katex) .tfrac > span,
.pane-left :deep(.katex) .cfrac > span {
  text-align: center !important;
}
</style>
