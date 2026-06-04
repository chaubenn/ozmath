import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export type Subject = 'methods' | 'specialist';

export interface TestFilters {
  years: number[];           // e.g., [2024, 2023]
  modes: Array<'TF' | 'TA'>; // tech free / tech active
  formats: Array<'MC' | 'Written'>;
}

export interface TestAnswer {
  answer: string; // choice id for MC, LaTeX or JSON for written
  marks?: number; // total marks for written
  partMarks?: Record<string, number>; // written per part
  writtenAnswers?: Record<string, string>; // user raw answers for written
}

export interface TestStatePersist {
  subject: Subject;
  filters: TestFilters;
  isTestMode: boolean;
  currentIndex: number;
  problemIds: number[];
  answers: Record<number, TestAnswer>;
}

export const useTestStore = defineStore('test', () => {
  const subject = ref<Subject>('methods');
  const filters = ref<TestFilters>({ years: [], modes: [], formats: [] });
  const isTestMode = ref(false);
  const problemIds = ref<number[]>([]);
  const currentIndex = ref(0);
  const answers = ref<Record<number, TestAnswer>>({});
  const savedTestId = ref<string | null>(null);

  const totalProblems = computed(() => problemIds.value.length);
  const currentProblemId = computed(() => problemIds.value[currentIndex.value]);

  function startTest(payload: { subject: Subject; filters: TestFilters; problemIds: number[] }) {
    subject.value = payload.subject;
    filters.value = payload.filters;
    problemIds.value = payload.problemIds;
    currentIndex.value = 0;
    answers.value = {};
    savedTestId.value = null;
    isTestMode.value = true;
    persist();
  }

  function recordAnswer(problemId: number, answer: TestAnswer) {
    answers.value = { ...answers.value, [problemId]: answer };
    persist();
  }

  function updatePartMark(problemId: number, partId: string, mark: number) {
    const existing = answers.value[problemId];
    if (!existing) return;
    const nextPartMarks = { ...(existing.partMarks || {}), [partId]: mark };
    const newTotal = Object.values(nextPartMarks).reduce((s, v) => s + (v || 0), 0);
    answers.value = {
      ...answers.value,
      [problemId]: { ...existing, marks: newTotal, partMarks: nextPartMarks }
    };
    persist();
  }

  function navigateTo(index: number) {
    if (index >= 0 && index < problemIds.value.length) {
      currentIndex.value = index;
      persist();
    }
  }

  function next() {
    if (currentIndex.value < problemIds.value.length - 1) {
      currentIndex.value += 1;
      persist();
    }
  }

  function prev() {
    if (currentIndex.value > 0) {
      currentIndex.value -= 1;
      persist();
    }
  }

  function abort() {
    isTestMode.value = false;
    problemIds.value = [];
    currentIndex.value = 0;
    answers.value = {};
    savedTestId.value = null;
    clearPersist();
  }

  function endTest() {
    // Caller will save the record and then route to summary; we just flip mode
    isTestMode.value = false;
    persist();
  }

  function setSavedTestId(id: string | null) {
    savedTestId.value = id;
    persist();
  }

  function persist() {
    try {
      const blob: TestStatePersist = {
        subject: subject.value,
        filters: filters.value,
        isTestMode: isTestMode.value,
        currentIndex: currentIndex.value,
        problemIds: problemIds.value,
        answers: answers.value
      };
      sessionStorage.setItem('ozmath_test_state', JSON.stringify(blob));
    } catch {}
  }

  function clearPersist() {
    try { sessionStorage.removeItem('ozmath_test_state'); } catch {}
  }

  function resumeFromSession() {
    try {
      const raw = sessionStorage.getItem('ozmath_test_state');
      if (!raw) return false;
      const blob = JSON.parse(raw) as TestStatePersist;
      subject.value = blob.subject;
      filters.value = blob.filters;
      isTestMode.value = blob.isTestMode;
      currentIndex.value = blob.currentIndex;
      problemIds.value = blob.problemIds || [];
      answers.value = blob.answers || {};
      return true;
    } catch {
      return false;
    }
  }

  return {
    subject,
    filters,
    isTestMode,
    problemIds,
    currentIndex,
    answers,
    savedTestId,
    totalProblems,
    currentProblemId,
    startTest,
    recordAnswer,
    updatePartMark,
    navigateTo,
    next,
    prev,
    endTest,
    abort,
    setSavedTestId,
    resumeFromSession,
    clearPersist
  };
});


